import { slugify } from "@/lib/slug";

// Shared direct-to-Cloudinary upload used by the media uploader and the in-app recorder.
// Two hardening measures for the current (100MB-cap) Cloudinary plan:
//  1. a size guard that rejects anything ≥ the plan cap BEFORE a doomed multi-minute upload;
//  2. chunked upload (Content-Range + X-Unique-Upload-Id) so large-but-allowed files go up in
//     small ~6MB requests — far more reliable over the flaky connections the offline recorder
//     is built for, and resumable-friendly.

/** Just under the current Cloudinary plan's 100MB per-asset cap. */
export const MAX_UPLOAD_BYTES = 99 * 1024 * 1024;
/** Cloudinary requires each non-final chunk to be ≥ 5MB; 6MB keeps requests small + valid. */
const CHUNK_BYTES = 6 * 1024 * 1024;

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Build a human-readable Cloudinary public_id (path) from parts, so assets are findable by name
 *  ("witus/recordings/faa-part-107/intro") instead of a random id. Each part is slugified; empty
 *  parts are dropped; slashes separate Cloudinary folders. Returns undefined if nothing usable. */
export function buildPublicId(...parts: (string | null | undefined)[]): string | undefined {
  const path = parts
    .flatMap((p) => (p ?? "").split("/"))
    .map((seg) => slugify(seg))
    .filter((seg) => seg && seg !== "untitled")
    .join("/");
  return path || undefined;
}

/** Thrown when a file is too big for the plan — the caller shows a clear "split it" message. */
export class UploadTooLargeError extends Error {
  constructor(public readonly size: number) {
    super(
      `This recording is ${formatBytes(size)}, larger than the ${formatBytes(MAX_UPLOAD_BYTES)} limit on the current Cloudinary plan. ` +
        `Record shorter, per-lesson takes (or upgrade the plan).`,
    );
    this.name = "UploadTooLargeError";
  }
}

interface CloudinaryConfig {
  cloudName: string;
  uploadPreset: string;
}

async function getConfig(): Promise<CloudinaryConfig> {
  const res = await fetch("/api/upload/cloudinary");
  if (!res.ok) {
    throw new Error(res.status === 503 ? "Media uploads aren't configured yet." : "You can't upload here.");
  }
  return (await res.json()) as CloudinaryConfig;
}

/** Where one upload goes: Cloudinary's upload endpoint, and the form fields every request (and every chunk) carries:
 *  the unsigned preset for public media, or the server-signed fields for a private file (plan 108). */
export interface UploadTarget {
  url: string;
  fields: Record<string, string>;
}

/** The fields of Cloudinary's final upload response this app reads. */
export interface CloudinaryUploadResult {
  secure_url?: string;
  public_id?: string;
  version?: number;
  signature?: string;
  format?: string;
  bytes?: number;
  type?: string;
  done?: boolean;
}

// A single (possibly ranged) POST to Cloudinary. Resolves the response body on the final chunk, null before it.
function postChunk(
  url: string,
  form: FormData,
  headers: Record<string, string>,
  onLoaded: (loaded: number) => void,
): Promise<CloudinaryUploadResult | null> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    for (const [k, v] of Object.entries(headers)) xhr.setRequestHeader(k, v);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onLoaded(e.loaded);
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const body = JSON.parse(xhr.responseText) as CloudinaryUploadResult;
          // A non-final chunk answers without a URL (and "done": false); the final one is the full response.
          resolve(body.secure_url || body.done === true ? body : null);
        } catch {
          reject(new Error("Unexpected upload response."));
        }
      } else {
        // Surface Cloudinary's actual reason (e.g. "Upload preset must be whitelisted for unsigned
        // uploads", "Invalid upload preset") instead of a generic failure — that's usually a config
        // fix (see user-task: verify the preset is Unsigned + env vars set), not a code bug.
        let msg = `Upload failed (HTTP ${xhr.status}).`;
        try {
          const body = JSON.parse(xhr.responseText) as { error?: { message?: string } };
          if (body?.error?.message) msg = `Cloudinary: ${body.error.message}`;
        } catch {
          /* non-JSON error body — keep the status message */
        }
        reject(new Error(msg));
      }
    };
    xhr.onerror = () => reject(new Error("Upload failed, check your connection (or a CORS/preset issue)."));
    xhr.send(form);
  });
}

/** Send a file to a Cloudinary upload target: one request up to CHUNK_BYTES, a chunked upload above it (same
 *  X-Unique-Upload-Id on every chunk, a Content-Range on each, the same fields on each). Resolves the final response.
 *  Rejects (UploadTooLargeError) above the plan cap. `onProgress` reports 0-100 across the whole file. */
async function sendToCloudinary(
  file: Blob,
  filename: string,
  target: UploadTarget,
  onProgress?: (percent: number) => void,
): Promise<CloudinaryUploadResult> {
  if (file.size > MAX_UPLOAD_BYTES) throw new UploadTooLargeError(file.size);
  const total = file.size;
  const formFor = (blob: Blob) => {
    const form = new FormData();
    form.append("file", new File([blob], filename, { type: file.type || "application/octet-stream" }));
    for (const [k, v] of Object.entries(target.fields)) form.append(k, v);
    return form;
  };

  // Small file → one request (existing behaviour).
  if (total <= CHUNK_BYTES) {
    const body = await postChunk(target.url, formFor(file), {}, (loaded) =>
      onProgress?.(Math.round((loaded / total) * 100)),
    );
    if (!body) throw new Error("Upload finished without a URL.");
    return body;
  }

  // Large file → chunked upload. Same X-Unique-Upload-Id across all chunks; Content-Range per chunk.
  const uploadId = `witus-${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
  let uploaded = 0;
  let final: CloudinaryUploadResult | null = null;

  for (let start = 0; start < total; start += CHUNK_BYTES) {
    const end = Math.min(start + CHUNK_BYTES, total);
    const base = uploaded;
    const body = await postChunk(
      target.url,
      formFor(file.slice(start, end)),
      { "X-Unique-Upload-Id": uploadId, "Content-Range": `bytes ${start}-${end - 1}/${total}` },
      (loaded) => onProgress?.(Math.round(((base + loaded) / total) * 100)),
    );
    uploaded = end;
    if (body) final = body;
  }

  if (!final) throw new Error("Upload finished without a URL.");
  return final;
}

/**
 * Upload a file/blob to Cloudinary as PUBLIC media (the unsigned preset) and return its secure URL.
 * Rejects (UploadTooLargeError) if it exceeds the plan cap. Uses chunked upload above CHUNK_BYTES.
 * `onProgress` reports 0–100 across the whole file.
 * `publicId` (optional) sets a human-readable Cloudinary public_id (path) so the asset is findable
 * by name instead of a random id — build it with buildPublicId(). Unsigned uploads accept public_id;
 * on a re-upload Cloudinary keeps the readable prefix (it may add a short suffix for uniqueness).
 */
export async function uploadToCloudinary(
  file: Blob,
  filename: string,
  onProgress?: (percent: number) => void,
  publicId?: string,
): Promise<string> {
  if (file.size > MAX_UPLOAD_BYTES) throw new UploadTooLargeError(file.size);
  const { cloudName, uploadPreset } = await getConfig();
  const cleanId = publicId ? buildPublicId(publicId) : undefined;
  const body = await sendToCloudinary(
    file,
    filename,
    {
      url: `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
      fields: { upload_preset: uploadPreset, ...(cleanId ? { public_id: cleanId } : {}) },
    },
    onProgress,
  );
  if (!body.secure_url) throw new Error("Upload finished without a URL.");
  return body.secure_url;
}

/** Upload to a target the SERVER signed (a private file, plan 108) and return Cloudinary's full response, which the
 *  server then checks against the response signature. */
export function uploadSignedToCloudinary(
  file: Blob,
  filename: string,
  target: UploadTarget,
  onProgress?: (percent: number) => void,
): Promise<CloudinaryUploadResult> {
  return sendToCloudinary(file, filename, target, onProgress);
}

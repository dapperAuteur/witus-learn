import { savePending, type PendingRecording } from "@/lib/recording-store";
import { downloadExtension, modeFromMime } from "@/lib/recording-media";
import { uploadSignedToCloudinary, type UploadTarget } from "@/lib/cloudinary-upload";

// The tasting recorder's upload step (plan 108), run in the owner's browser by the shared TakeRecorder:
//  1. start the recording on the server (once; its id is saved with the take, so a retry continues it);
//  2. for each part, ask the server to sign a PRIVATE upload under a name the server picks;
//  3. upload the part straight to Cloudinary (chunked above 6 MB, like every upload here);
//  4. hand Cloudinary's response back, so the server can check its signature and file the part.
// A part the server already has is skipped, so a retry after a dropped connection sends only what is missing.

/** The IndexedDB key of an entry's pending take. */
export function tastingStoreKey(entryId: string): string {
  return `tasting:${entryId}`;
}

export const TASTING_STORE_GROUP = "tasting-journal";

async function postJson(url: string, body: unknown): Promise<{ ok: boolean; status: number; data: Record<string, unknown> | null }> {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;
  return { ok: res.ok, status: res.status, data };
}

function serverError(data: Record<string, unknown> | null, fallback: string): Error {
  return new Error(typeof data?.error === "string" ? data.error : fallback);
}

export async function uploadTastingTake(
  entryId: string,
  rec: PendingRecording,
  onProgress: (percent: number) => void,
): Promise<void> {
  const n = rec.parts.length;
  if (n === 0) throw new Error("This take is empty. Discard it and record again.");
  const mode = rec.mode ?? modeFromMime(rec.mime);
  const ext = downloadExtension(rec.mime, mode);

  if (!rec.uploadId) {
    const started = await postJson(`/api/journal/entries/${entryId}/recordings`, {
      kind: mode,
      partCount: n,
      durationSeconds: Math.round(rec.durationSeconds) || null,
    });
    if (!started.ok || typeof started.data?.id !== "string") throw serverError(started.data, "Couldn't start the recording on the server.");
    rec.uploadId = started.data.id;
    await savePending(rec);
  }
  const id = rec.uploadId;

  for (let i = 0; i < n; i++) {
    const part = i + 1;
    const sign = await postJson(`/api/journal/recordings/${id}/sign`, { part });
    if (sign.status === 404) {
      // The server's recording is gone (deleted from another device): the next try starts a new one.
      rec.uploadId = undefined;
      await savePending(rec);
      throw new Error("That recording was deleted on the server. Try again to upload this take as a new recording, or discard it.");
    }
    if (!sign.ok || !sign.data) throw serverError(sign.data, "Couldn't prepare the upload.");
    if (sign.data.done === true) {
      onProgress(Math.round((part / n) * 100));
      continue;
    }
    const target = { url: sign.data.url, fields: sign.data.fields } as UploadTarget;
    const result = await uploadSignedToCloudinary(rec.parts[i], `tasting-part${part}.${ext}`, target, (p) =>
      onProgress(Math.round(((i + p / 100) / n) * 100)),
    );
    // Cloudinary's reply for an authenticated file carries a secure_url that is ALREADY SIGNED (seen 2026-12-22), so
    // it would play for anyone who had it. It is dropped here: never sent to the server, never stored.
    const filed = await postJson(`/api/journal/recordings/${id}/parts`, {
      part,
      publicId: result.public_id,
      version: result.version,
      signature: result.signature,
      format: result.format ?? ext,
      bytes: result.bytes ?? rec.parts[i].size,
      type: result.type,
    });
    if (!filed.ok) throw serverError(filed.data, "Uploaded, but couldn't file it with the entry.");
  }
}

import "server-only";
import { apiContext, errorJson, type ApiContext } from "@/lib/api";
import { env, hasCloudinarySigning } from "@/lib/env";
import { isPlatformOwner } from "@/lib/session";
import { journalAccess } from "@/lib/tasting-journal-access";
import { canUseJournalSubject, isJournalSubjectId } from "@/lib/tasting-journal-entry";
import { journalSubject } from "@/lib/tasters-journal";
import { signParams, signedDeliveryUrl, verifyUploadResponse } from "@/lib/cloudinary-signing";
import { recordingPartPublicId, type UploadedPart } from "@/lib/tasting-recordings";
import { getJournalEntry } from "@/db/queries/tasting-journal";
import { getRecording } from "@/db/queries/tasting-journal-recordings";
import type { TastingJournalEntry, TastingJournalRecording, TastingRecordingPart } from "@/db/schema/tasting-journal";

// The server half of the owner's tasting recordings (plan 108): who may touch them, and the three signed Cloudinary
// calls (upload, play, delete). Every file is uploaded as type "authenticated", so its plain URL is refused and it
// plays only through a link signed here.

const CLOUDINARY_API = "https://api.cloudinary.com/v1_1";
const DESTROY_TIMEOUT_MS = 20_000;

function signing() {
  if (!hasCloudinarySigning) return null;
  return {
    cloudName: env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!,
    apiKey: env.CLOUDINARY_API_KEY!,
    apiSecret: env.CLOUDINARY_API_SECRET!,
  };
}

export const NOT_CONFIGURED = "Recording is not set up: the server needs a Cloudinary API key and secret that may upload and delete.";

/** The signed form fields for uploading one part privately. The signature covers the public id, the timestamp and
 *  the type, so the browser can upload exactly this file name, as a private file, within the hour. */
export function signedUploadTarget(publicId: string, now = Date.now()): { url: string; fields: Record<string, string> } | null {
  const c = signing();
  if (!c) return null;
  const params = { public_id: publicId, timestamp: String(Math.floor(now / 1000)), type: "authenticated" };
  return {
    url: `${CLOUDINARY_API}/${c.cloudName}/video/upload`,
    fields: { ...params, api_key: c.apiKey, signature: signParams(params, c.apiSecret) },
  };
}

/** Why an uploaded part may not be filed, or null when Cloudinary's own signature proves the upload. */
export function uploadedPartProblem(
  input: UploadedPart,
  expected: { entryId: string; recordingId: string },
): string | null {
  const c = signing();
  if (!c) return NOT_CONFIGURED;
  if (input.publicId !== recordingPartPublicId(expected.entryId, expected.recordingId, input.part)) {
    return "That file name does not belong to this recording.";
  }
  if (!verifyUploadResponse({ publicId: input.publicId, version: input.version, signature: input.signature }, c.apiSecret)) {
    return "Cloudinary's signature on that upload did not check out.";
  }
  if (input.type !== "authenticated") {
    return `Cloudinary stored this part as "${input.type}", not private, so it was not saved here. Delete it in the Cloudinary console.`;
  }
  return null;
}

/** A playable link for one part. It does not expire (standard plan), so it is only ever sent as a redirect to the
 *  owner's own player, never printed in a page. */
export function partPlaybackUrl(part: TastingRecordingPart): string | null {
  const c = signing();
  if (!c) return null;
  return signedDeliveryUrl({ cloudName: c.cloudName, resourceType: "video", publicId: part.publicId, format: part.format }, c.apiSecret);
}

/** Destroy one private file. Resolves when it is gone (Cloudinary answers "ok", or "not found" when it never
 *  uploaded or was already removed: a real answer seen 2026-12-22); throws otherwise, so the row is kept. */
export async function destroyPrivateFile(publicId: string): Promise<void> {
  const c = signing();
  if (!c) throw new Error(NOT_CONFIGURED);
  const params = { public_id: publicId, timestamp: String(Math.floor(Date.now() / 1000)), type: "authenticated", invalidate: "true" };
  const form = new FormData();
  for (const [k, v] of Object.entries(params)) form.append(k, v);
  form.append("api_key", c.apiKey);
  form.append("signature", signParams(params, c.apiSecret));
  const res = await fetch(`${CLOUDINARY_API}/${c.cloudName}/video/destroy`, {
    method: "POST",
    body: form,
    signal: AbortSignal.timeout(DESTROY_TIMEOUT_MS),
  });
  const body = (await res.json().catch(() => null)) as { result?: string; error?: { message?: string } } | null;
  if (res.ok && (body?.result === "ok" || body?.result === "not found")) return;
  throw new Error(`Cloudinary did not delete the file: ${body?.error?.message ?? body?.result ?? `HTTP ${res.status}`}`);
}

/**
 * Destroy every file a take may have: each part number up to its part count, by the name the server would have
 * signed for it. That covers a part that uploaded but was never filed (the browser lost the connection between the
 * upload and the report), so deleting a recording never leaves a file behind.
 */
export async function destroyRecordingFiles(recording: Pick<TastingJournalRecording, "id" | "entryId" | "partCount">): Promise<void> {
  for (let part = 1; part <= recording.partCount; part++) {
    await destroyPrivateFile(recordingPartPublicId(recording.entryId, recording.id, part));
  }
}

type Guarded<T> = ({ ok: true } & T) | { ok: false; response: Response };

/** The owner, signed in, on a school with the journal on. Everyone else gets a 404 (a 401 when signed out), so
 *  the feature does not show itself to anybody else. */
export async function ownerJournalContext(): Promise<Guarded<{ ctx: ApiContext & { session: NonNullable<ApiContext["session"]> }; confirmed21: boolean }>> {
  const ctx = await apiContext();
  const access = await journalAccess(ctx.sdb.tenant);
  if (!access.enabled) return { ok: false, response: errorJson("Not found", 404) };
  if (!ctx.session) return { ok: false, response: errorJson("Unauthorized", 401) };
  if (!(await isPlatformOwner(ctx.session.user.id))) return { ok: false, response: errorJson("Not found", 404) };
  return { ok: true, ctx: { ...ctx, session: ctx.session }, confirmed21: access.confirmed21 };
}

async function readableEntry(tenantId: string, userId: string, entryId: string, confirmed21: boolean): Promise<TastingJournalEntry | null> {
  const entry = await getJournalEntry(tenantId, userId, entryId);
  if (!entry || !isJournalSubjectId(entry.subject)) return null;
  return canUseJournalSubject(journalSubject(entry.subject), confirmed21) ? entry : null;
}

/** The owner's own entry (the same wine rule as the entry page), or a 404. */
export async function ownerEntry(entryId: string): Promise<Guarded<{ tenantId: string; userId: string; entry: TastingJournalEntry }>> {
  const g = await ownerJournalContext();
  if (!g.ok) return g;
  const { tenantId } = g.ctx.sdb;
  const userId = g.ctx.session.user.id;
  const entry = await readableEntry(tenantId, userId, entryId, g.confirmed21);
  if (!entry) return { ok: false, response: errorJson("Not found", 404) };
  return { ok: true, tenantId, userId, entry };
}

/** The owner's own recording, on an entry the owner can open, or a 404. */
export async function ownerRecording(recordingId: string): Promise<Guarded<{ tenantId: string; userId: string; recording: TastingJournalRecording }>> {
  const g = await ownerJournalContext();
  if (!g.ok) return g;
  const { tenantId } = g.ctx.sdb;
  const userId = g.ctx.session.user.id;
  const recording = await getRecording(tenantId, userId, recordingId);
  if (!recording || !(await readableEntry(tenantId, userId, recording.entryId, g.confirmed21))) {
    return { ok: false, response: errorJson("Not found", 404) };
  }
  return { ok: true, tenantId, userId, recording };
}

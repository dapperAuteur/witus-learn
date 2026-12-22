import { z } from "zod";
import type { TastingRecordingPart } from "@/db/schema/tasting-journal";

// Recording tastings, audio or video, for the platform owner only (plan 108, answered by BAM 2026-12-22: "yes to
// all six"). The pure rules: where a part lives on Cloudinary, what the routes accept, and when a take is complete.
// The Cloudinary calls are in tasting-recordings-server.ts; the signing in cloudinary-signing.ts.

/** Cloudinary folder for every recording. Private ("authenticated") files only: nothing here is public. */
export const RECORDINGS_FOLDER = "witus/journal-recordings";

/** A take may be split into at most this many parts (the recorder rolls a part over just under 99 MB). */
export const MAX_RECORDING_PARTS = 100;

/** Each part stays under the current plan's 100 MB per-file cap (MAX_UPLOAD_BYTES in cloudinary-upload.ts). */
const MAX_PART_BYTES = 100 * 1024 * 1024;

/**
 * Where one part of a take lives: under the entry's folder, named by the recording's id. Both ids are random UUIDs,
 * so the name says nothing about the tasting; the file is private regardless. The server builds it, never the
 * browser, and the upload signature binds the browser to exactly this name.
 */
export function recordingPartPublicId(entryId: string, recordingId: string, part: number): string {
  return `${RECORDINGS_FOLDER}/${entryId}/${recordingId}-part${part}`;
}

/** The part numbers a take still needs, 1-based, in order. */
export function missingParts(recording: { partCount: number; parts: Pick<TastingRecordingPart, "part">[] }): number[] {
  const have = new Set(recording.parts.map((p) => p.part));
  const missing: number[] = [];
  for (let n = 1; n <= recording.partCount; n++) if (!have.has(n)) missing.push(n);
  return missing;
}

/** True once every part of the take has a verified upload. */
export function isRecordingComplete(recording: { partCount: number; parts: Pick<TastingRecordingPart, "part">[] }): boolean {
  return missingParts(recording).length === 0;
}

/** Add or replace one part, keeping the list in part order. Re-sending a part (a retried upload) replaces it. */
export function withPart(parts: TastingRecordingPart[], next: TastingRecordingPart): TastingRecordingPart[] {
  return [...parts.filter((p) => p.part !== next.part), next].sort((a, b) => a.part - b.part);
}

export const CreateRecordingSchema = z.object({
  kind: z.enum(["audio", "video"]),
  partCount: z.number().int().min(1).max(MAX_RECORDING_PARTS),
  durationSeconds: z.number().int().min(0).max(24 * 60 * 60).nullish(),
});

export const SignPartSchema = z.object({
  part: z.number().int().min(1).max(MAX_RECORDING_PARTS),
});

/** What the browser reports after a part uploads: Cloudinary's own response fields, checked on the server against
 *  the response signature before anything is stored. */
export const UploadedPartSchema = z.object({
  part: z.number().int().min(1).max(MAX_RECORDING_PARTS),
  publicId: z.string().min(1).max(300),
  version: z.number().int().positive(),
  signature: z.string().min(20).max(100),
  format: z.string().regex(/^[a-z0-9]{1,10}$/),
  bytes: z.number().int().min(0).max(MAX_PART_BYTES),
  /** Cloudinary's delivery type for the stored file. The upload is signed with "authenticated", so anything else
   *  means the file is public and must not be filed as private. */
  type: z.string(),
});
export type UploadedPart = z.infer<typeof UploadedPartSchema>;

/** The recordings panel's view of one take: no file name, no link, only what the page needs to draw it. */
export interface RecordingView {
  id: string;
  kind: "audio" | "video";
  durationSeconds: number | null;
  createdAt: string;
  partCount: number;
  /** Part numbers uploaded so far, in order. */
  parts: number[];
  complete: boolean;
}

export function toRecordingView(row: {
  id: string;
  kind: string;
  durationSeconds: number | null;
  createdAt: Date;
  partCount: number;
  parts: TastingRecordingPart[];
}): RecordingView {
  return {
    id: row.id,
    kind: row.kind === "video" ? "video" : "audio",
    durationSeconds: row.durationSeconds,
    createdAt: row.createdAt.toISOString(),
    partCount: row.partCount,
    parts: row.parts.map((p) => p.part).sort((a, b) => a - b),
    complete: isRecordingComplete(row),
  };
}

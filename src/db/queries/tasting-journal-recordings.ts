import "server-only";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  tastingJournalRecordings,
  type TastingJournalRecording,
  type TastingRecordingPart,
} from "@/db/schema/tasting-journal";
import { withPart } from "@/lib/tasting-recordings";

// Recordings of a tasting (plan 108). Like the entries, every query takes the tenant AND the user and filters on
// both, and a read by id that misses either returns null (answered 404). These rows hold Cloudinary public ids,
// never URLs; deleting a row does NOT delete its files, so callers destroy the files first
// (destroyRecordingFiles in src/lib/tasting-recordings-server.ts).

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function own(tenantId: string, userId: string) {
  return and(eq(tastingJournalRecordings.tenantId, tenantId), eq(tastingJournalRecordings.userId, userId));
}

/** The writer's recordings of one entry, oldest first. */
export async function listEntryRecordings(tenantId: string, userId: string, entryId: string): Promise<TastingJournalRecording[]> {
  if (!UUID_RE.test(entryId)) return [];
  return db
    .select()
    .from(tastingJournalRecordings)
    .where(and(own(tenantId, userId), eq(tastingJournalRecordings.entryId, entryId)))
    .orderBy(asc(tastingJournalRecordings.createdAt));
}

export async function getRecording(tenantId: string, userId: string, id: string): Promise<TastingJournalRecording | null> {
  if (!UUID_RE.test(id)) return null;
  const [row] = await db
    .select()
    .from(tastingJournalRecordings)
    .where(and(own(tenantId, userId), eq(tastingJournalRecordings.id, id)))
    .limit(1);
  return row ?? null;
}

/** Start a take: the row exists before any file, so every part uploaded afterwards is known and deletable. The
 *  caller has already checked that the entry is the writer's own. */
export async function createRecording(input: {
  tenantId: string;
  userId: string;
  entryId: string;
  kind: "audio" | "video";
  partCount: number;
  durationSeconds: number | null;
}): Promise<TastingJournalRecording> {
  const [row] = await db.insert(tastingJournalRecordings).values(input).returning();
  return row;
}

/** Record one uploaded part (after its upload signature was verified). Re-recording a part replaces it. */
export async function addRecordingPart(
  tenantId: string,
  userId: string,
  id: string,
  part: TastingRecordingPart,
): Promise<TastingJournalRecording | null> {
  const current = await getRecording(tenantId, userId, id);
  if (!current) return null;
  const [row] = await db
    .update(tastingJournalRecordings)
    .set({ parts: withPart(current.parts, part) })
    .where(and(own(tenantId, userId), eq(tastingJournalRecordings.id, id)))
    .returning();
  return row ?? null;
}

/** Remove the row. Its files must already be destroyed. */
export async function deleteRecordingRow(tenantId: string, userId: string, id: string): Promise<boolean> {
  if (!UUID_RE.test(id)) return false;
  const rows = await db
    .delete(tastingJournalRecordings)
    .where(and(own(tenantId, userId), eq(tastingJournalRecordings.id, id)))
    .returning({ id: tastingJournalRecordings.id });
  return rows.length > 0;
}

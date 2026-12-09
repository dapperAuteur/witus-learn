import "server-only";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { rebuildRoadmapNotes, type RebuildRoadmapNote } from "@/db/schema";

// The owner's notes on /admin/rebuild rows (src/db/schema/rebuild-notes.ts). Platform-level, so these
// take no tenant: every caller must already have checked the platform owner.

export async function rebuildNotesByKey(): Promise<Map<string, RebuildRoadmapNote>> {
  const rows = await db.select().from(rebuildRoadmapNotes).orderBy(asc(rebuildRoadmapNotes.rowKey));
  return new Map(rows.map((r) => [r.rowKey, r]));
}

/** Save the note for a row; an empty note deletes it. Returns the saved row, or null when cleared. */
export async function saveRebuildNote(v: { rowKey: string; note: string; updatedBy: string }): Promise<RebuildRoadmapNote | null> {
  const note = v.note.trim();
  if (!note) {
    await db.delete(rebuildRoadmapNotes).where(eq(rebuildRoadmapNotes.rowKey, v.rowKey));
    return null;
  }
  const [row] = await db
    .insert(rebuildRoadmapNotes)
    .values({ rowKey: v.rowKey, note, updatedBy: v.updatedBy })
    .onConflictDoUpdate({
      target: rebuildRoadmapNotes.rowKey,
      set: { note, updatedBy: v.updatedBy, updatedAt: new Date() },
    })
    .returning();
  return row;
}

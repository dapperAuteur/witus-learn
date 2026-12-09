import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./auth";

// BAM's notes on the course rebuild roadmap (/admin/rebuild): one editable note per row (a course, a
// series or a wave), for himself later and for the Claude sessions that read them with
// `pnpm rebuild:notes` (BAM, 2026-12-09: "an editable field for each row for me to make comments and
// notes that I want to share with you and my future self").
//
// PLATFORM-LEVEL, like library_documents: the roadmap spans every school, so there is no tenant_id.
// Every read and write sits behind the platform-owner check and goes through
// src/db/queries/rebuild-notes.ts, never the tenant-scoped DAL, and nothing public reaches it.
//
// The rows a note may attach to are defined in committed code (src/lib/rebuild-roadmap.ts,
// rebuildRowKeys); the API refuses any other key. A note is the owner's own working note on his own
// roadmap row, not a message to anyone: no recipient, no reply, no read state (the no-inbox rule).
// Saving an empty note deletes the row.
export const rebuildRoadmapNotes = pgTable("rebuild_roadmap_notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  /** courseRowKey / seriesRowKey / waveRowKey from src/lib/rebuild-roadmap.ts. Never rename a key. */
  rowKey: text("row_key").notNull().unique(),
  note: text("note").notNull(),
  updatedBy: text("updated_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type RebuildRoadmapNote = typeof rebuildRoadmapNotes.$inferSelect;

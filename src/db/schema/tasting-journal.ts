import { sql } from "drizzle-orm";
import { check, foreignKey, index, integer, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./auth";
import { tenants } from "./tenancy";

// "My Tasting Journal" (plan 107 section 4): one row is one tasting, written by one learner, on one school.
//
// PRIVATE TO ITS WRITER. An entry is addressed to nobody and shown to nobody else: no sharing column, no
// reviewer, no comment, so the no-inbox rule is not touched. Every read filters tenant AND user, and a
// read by id answers 404 when either does not match (tests/isolation/tasting-journal.db.test.ts).
//
// THE BOXES ARE THE JOURNAL LAYOUT'S. `values` holds one value per field key of the subject's layout
// (src/lib/tasters-journal.ts), checked by validateJournalValues (src/lib/tasting-journal-entry.ts)
// before every write. The printable ebook prints the same boxes blank, so the two never disagree.

/** One field's answer. Text is a string, a scale a whole number, a choice the options picked (with its
 *  side note when the field has one), and the five tastes one 0-to-max intensity each. */
export type TastingJournalValue = string | number | { picked: string[]; text?: string } | Record<string, number>;

export const tastingJournalEntries = pgTable(
  "tasting_journal_entries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** Which grid the entry uses: a JournalSubjectId. Wine is shown and written only past the 21+ gate. */
    subject: text("subject").notNull(),
    values: jsonb("values").$type<Record<string, TastingJournalValue>>().notNull().default({}),
    /** A link to the learner's own photo (of the label, the cup, the bar). LINK-ONLY, like the Field Log:
     *  we never host it, because a photo on a public CDN is not private. */
    photoUrl: text("photo_url"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("tasting_journal_entries_tenant_user_idx").on(t.tenantId, t.userId, t.createdAt),
    check("tasting_journal_entries_subject_chk", sql`${t.subject} in ('anything','coffee','chocolate','wine')`),
  ],
);

export type TastingJournalEntry = typeof tastingJournalEntries.$inferSelect;

// Recordings of a tasting, audio or video (plan 108). OWNER ONLY: the routes and the entry page offer them to the
// platform owner and nobody else (BAM, 2026-12-21: "only I, admin, should have that feature"). Every read still
// filters tenant AND user, like the entries.
//
// PRIVATE FILES. Each part is a Cloudinary asset uploaded as type "authenticated": its plain URL is refused, and it
// plays only through a link the server signs (src/lib/cloudinary-signing.ts). No URL is stored here, only the public
// id, so the row can never leak a playable link. Deleting a recording or its entry destroys the files first
// (src/lib/tasting-recordings-server.ts); the cascade below removes rows, never files.
//
// ONE ROW PER TAKE. A long take is split into parts under the upload cap at record time (the lesson recorder's
// rule); `parts` fills in as each upload's signature is verified, so a take is complete when it holds
// `partCount` parts. Registering parts one by one means an interrupted upload still leaves every uploaded file
// known to the app, and deletable.

/** One uploaded part of a take: its Cloudinary public id, the format and size Cloudinary reported, and the
 *  version from the verified upload response. */
export interface TastingRecordingPart {
  part: number;
  publicId: string;
  format: string;
  bytes: number;
  version: number;
}

export const tastingJournalRecordings = pgTable(
  "tasting_journal_recordings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** The entry it belongs to (cascade; the foreign key is named below, since Drizzle's default name runs past
     *  Postgres's 63-character limit). */
    entryId: uuid("entry_id").notNull(),
    /** "audio" or "video". Both upload as Cloudinary's video resource type, which covers audio. */
    kind: text("kind").notNull(),
    /** How many parts the take was split into on the device. */
    partCount: integer("part_count").notNull(),
    /** Active seconds recorded (paused stretches excluded), as the recorder counted them. */
    durationSeconds: integer("duration_seconds"),
    parts: jsonb("parts").$type<TastingRecordingPart[]>().notNull().default([]),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    foreignKey({
      name: "tasting_journal_recordings_entry_fk",
      columns: [t.entryId],
      foreignColumns: [tastingJournalEntries.id],
    }).onDelete("cascade"),
    index("tasting_journal_recordings_entry_idx").on(t.tenantId, t.userId, t.entryId, t.createdAt),
    check("tasting_journal_recordings_kind_chk", sql`${t.kind} in ('audio','video')`),
    check("tasting_journal_recordings_part_count_chk", sql`${t.partCount} between 1 and 100`),
  ],
);

export type TastingJournalRecording = typeof tastingJournalRecordings.$inferSelect;

import { sql } from "drizzle-orm";
import { check, index, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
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

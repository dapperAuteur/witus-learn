import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { tenants } from "./tenancy";
import { users } from "./auth";
import { courses } from "./courses";

// Record of every vetting change (BAM, 2026-12-25: "yes" to recording who vetted or unvetted a course, when and why).
// It exists because four courses carried a vetted stamp from 2026-08-18 and nothing could say who set it.
// One row per change that actually changed `courses.vetted_at` (vetted to unvetted or back; re-vetting a vetted
// course keeps its date and writes nothing). Written in the same transaction as the change by the course PATCH
// (src/db/queries/course-vetting.ts), by the Better Vice Club seeder when it closes a shared copy, and by
// migration 0093. Append-only: nothing updates or deletes these rows (the course cascade aside).
export const courseVettingChanges = pgTable(
  "course_vetting_changes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" }),
    courseId: uuid("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    /** Who clicked; null for a seed or a migration, and if the account is ever removed. */
    actorUserId: text("actor_user_id").references(() => users.id, { onDelete: "set null" }),
    /** VettingActorRole: "platform_owner", "brand_admin", "seed" or "migration" (src/lib/vetting-changes.ts). */
    actorRole: text("actor_role").notNull(),
    /** vetted_at before and after: null means unvetted. */
    fromVettedAt: timestamp("from_vetted_at", { withTimezone: true }),
    toVettedAt: timestamp("to_vetted_at", { withTimezone: true }),
    /** Why, when the actor gave a reason (optional from the course page; the seed and migration always give one). */
    reason: text("reason"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("course_vetting_changes_course_idx").on(t.courseId, t.createdAt)],
);

export type CourseVettingChange = typeof courseVettingChanges.$inferSelect;

import { index, jsonb, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { users } from "./auth";
import { tenants } from "./tenancy";
// Relative, not "@/": drizzle-kit loads this file without the app's path alias (as courses.ts does).
import type { PathCertificateCourse } from "../../lib/path-certificates";

// A path certificate: the stored record that one learner finished every course of one named set
// (src/lib/specializations.ts) in one school. The rules for what it is and when it is, or is
// not, deleted are written at the top of src/lib/path-certificates.ts.
//
// TENANT-SCOPED BY COLUMN, unlike course_completions (which reaches its tenant through the
// course): a set is a list of slugs, not a row, so there is no course to join through. Every
// read filters tenant_id, and the public page looks a token up WITH the tenant, so a certificate
// from one school is a 404 on another school's domain.
//
// The course list is a snapshot (jsonb), not a join: a certificate must still say what was
// finished after a course is renamed, unpublished or archived.
export const pathCertificates = pgTable(
  "path_certificates",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** The set's slug in src/lib/specializations.ts. Not a foreign key: the rule file is code. */
    specializationSlug: text("specialization_slug").notNull(),
    /** The set's title on the day it was earned. */
    title: text("title").notNull(),
    /** The set's emoji face on that day, when it had one. */
    badgeIcon: text("badge_icon"),
    badgeLabel: text("badge_label"),
    courses: jsonb("courses").$type<PathCertificateCourse[]>().notNull(),
    /** When the LAST course of the set was completed. */
    earnedAt: timestamp("earned_at", { withTimezone: true }).notNull(),
    // 16-byte hex token generated in app code, like course_completions.verification_token.
    verificationToken: text("verification_token").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    unique("path_certificates_tenant_user_spec_uq").on(t.tenantId, t.userId, t.specializationSlug),
    index("path_certificates_tenant_user_idx").on(t.tenantId, t.userId),
  ],
);

export type PathCertificate = typeof pathCertificates.$inferSelect;

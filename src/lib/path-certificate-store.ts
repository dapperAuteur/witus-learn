// The database half of sets and path certificates that BOTH the app and a tsx script run: which
// sets a learner has earned in a school, and storing the certificate for each. Rules:
// src/lib/path-certificates.ts. Definitions: src/lib/specializations.ts.
//
// Runs from the app and from scripts alike, like src/lib/rag/index-course.ts: no `server-only`
// import and no database client at module load. The caller passes `db`: the app passes the client
// from "@/db/client" (src/db/queries/dashboard.ts and src/db/queries/path-certificates.ts are the
// only app callers), scripts/backfill-path-certificates.ts passes its own neon-serverless instance.
// One implementation, so the dashboard, the completion route and the backfill cannot disagree
// about who has earned what.
//
// TENANT SCOPING: every query here filters courses.tenant_id or path_certificates.tenant_id on the
// tenant id it was given. Nothing here resolves a tenant; the caller already has.

import { randomBytes } from "node:crypto";
import { and, eq, inArray, ne } from "drizzle-orm";
import type { NeonDatabase } from "drizzle-orm/neon-serverless";
import * as schema from "@/db/schema";
import { certificateSnapshot, certificatesToMint } from "./path-certificates";
import {
  computeSpecializations,
  specializationCourseSlugs,
  specializationsForDose,
  type CompletionRef,
  type GamificationDose,
  type PublishedCourseRef,
  type SpecializationStatus,
} from "./specializations";

export type PathDb = NeonDatabase<typeof schema>;

const { courseCompletions, courses, pathCertificates } = schema;

/**
 * Every set that exists in this school at this dose, with this learner's progress in it, computed
 * at read time from course_completions. Both the published-course lookup and the completions join
 * filter courses.tenant_id, so a set resolves only against this tenant's own published catalog and
 * another brand's completion of an identically-slugged course can never count here.
 */
export async function loadSpecializationStatuses(
  db: PathDb,
  tenantId: string,
  userId: string,
  dose: GamificationDose,
): Promise<SpecializationStatus[]> {
  const defs = specializationsForDose(dose);
  const slugs = specializationCourseSlugs(defs);
  if (slugs.length === 0) return [];

  const courseRows = await db
    .select({ id: courses.id, slug: courses.slug, title: courses.title })
    .from(courses)
    .where(
      and(
        eq(courses.tenantId, tenantId),
        inArray(courses.slug, slugs),
        eq(courses.isPublished, true),
        // Defense in depth (plans/67): a private course can never be a leg, so a program is
        // invisible until its public flip even if a def names it early.
        ne(courses.visibility, "private"),
      ),
    );

  const published = new Map<string, PublishedCourseRef>();
  const idBySlug = new Map<string, string>();
  for (const row of courseRows) {
    if (!row.slug || published.has(row.slug)) continue; // first match wins on a duplicate slug
    published.set(row.slug, { title: row.title });
    idBySlug.set(row.slug, row.id);
  }
  if (published.size === 0) return [];

  const completionRows = await db
    .select({
      slug: courses.slug,
      completedAt: courseCompletions.completedAt,
      verificationToken: courseCompletions.verificationToken,
    })
    .from(courseCompletions)
    .innerJoin(courses, eq(courses.id, courseCompletions.courseId))
    .where(
      and(
        eq(courseCompletions.userId, userId),
        eq(courses.tenantId, tenantId),
        inArray(courses.id, [...idBySlug.values()]),
      ),
    );

  const completions = new Map<string, CompletionRef>();
  for (const row of completionRows) {
    if (!row.slug) continue;
    completions.set(row.slug, { completedAt: row.completedAt, verificationToken: row.verificationToken });
  }

  return computeSpecializations(defs, published, completions);
}

/**
 * Store a certificate for every set this learner has earned in this school and has none for yet.
 * Idempotent: the unique (tenant, user, set) constraint plus ON CONFLICT DO NOTHING means two
 * racing callers mint one row, and only the caller that inserted it gets it back. Returns ONLY the
 * rows this call created, so a caller that emails sends each email exactly once.
 *
 * "Earned" is whatever loadSpecializationStatuses computes for this tenant at this dose, so a set
 * with an unpublished or private leg, or a badge-faced set on a school set to "off", is never
 * minted.
 */
export async function mintPathCertificatesWith(
  db: PathDb,
  tenantId: string,
  userId: string,
  dose: GamificationDose,
): Promise<schema.PathCertificate[]> {
  const statuses = await loadSpecializationStatuses(db, tenantId, userId, dose);
  if (!statuses.some((s) => s.earned)) return [];

  const existing = await db
    .select({ slug: pathCertificates.specializationSlug })
    .from(pathCertificates)
    .where(and(eq(pathCertificates.tenantId, tenantId), eq(pathCertificates.userId, userId)));
  const toMint = certificatesToMint(statuses, new Set(existing.map((r) => r.slug)));

  const created: schema.PathCertificate[] = [];
  for (const status of toMint) {
    const [row] = await db
      .insert(pathCertificates)
      .values({
        tenantId,
        userId,
        specializationSlug: status.slug,
        title: status.title,
        badgeIcon: status.badge?.icon ?? null,
        badgeLabel: status.badge?.label ?? null,
        courses: certificateSnapshot(status),
        earnedAt: status.earnedAt as Date,
        verificationToken: randomBytes(16).toString("hex"),
      })
      .onConflictDoNothing({
        target: [pathCertificates.tenantId, pathCertificates.userId, pathCertificates.specializationSlug],
      })
      .returning();
    if (row) created.push(row);
  }
  return created;
}

/**
 * The learners in this school who have completed at least one course of any set that exists here
 * at this dose: the only people a backfill needs to look at. Returns user ids, nothing else.
 */
export async function listSetCandidateUserIds(
  db: PathDb,
  tenantId: string,
  dose: GamificationDose,
): Promise<string[]> {
  const slugs = specializationCourseSlugs(specializationsForDose(dose));
  if (slugs.length === 0) return [];
  const rows = await db
    .selectDistinct({ userId: courseCompletions.userId })
    .from(courseCompletions)
    .innerJoin(courses, eq(courses.id, courseCompletions.courseId))
    .where(and(eq(courses.tenantId, tenantId), inArray(courses.slug, slugs)));
  return rows.map((r) => r.userId);
}

import "server-only";
import { randomBytes } from "node:crypto";
import { and, desc, eq, inArray, ne } from "drizzle-orm";
import { db } from "@/db/client";
import { courseCompletions, courses, pathCertificates, userProfiles, type PathCertificate } from "@/db/schema";
import { getSpecializations } from "@/db/queries/dashboard";
import { certificateSnapshot, certificatesToMint } from "@/lib/path-certificates";
import {
  legsOf,
  specializationsForDose,
  type GamificationDose,
  type SpecializationBadge,
} from "@/lib/specializations";

// Path certificates, the stored half (rules: src/lib/path-certificates.ts). EVERY function here
// takes the tenant id and filters on it: path_certificates.tenant_id for the certificate itself,
// courses.tenant_id for anything read through a course. Nothing here accepts a tenant from a
// client; callers pass the server-resolved one.

/** A learner's stored certificates in this school, newest first. */
export async function listPathCertificates(tenantId: string, userId: string): Promise<PathCertificate[]> {
  return db
    .select()
    .from(pathCertificates)
    .where(and(eq(pathCertificates.tenantId, tenantId), eq(pathCertificates.userId, userId)))
    .orderBy(desc(pathCertificates.earnedAt));
}

/**
 * Store a certificate for every set this learner has earned in this school and has none for yet.
 * Idempotent: the unique (tenant, user, set) constraint plus ON CONFLICT DO NOTHING means two
 * racing requests mint one row, and only the request that inserted it gets it back. Returns ONLY
 * the rows this call created, so the caller sends each email exactly once.
 *
 * "Earned" is whatever getSpecializations computes for this tenant at this dose, so a set with an
 * unpublished or private leg, or a badge-faced set on a school set to "off", is never minted.
 */
export async function mintPathCertificates(
  tenantId: string,
  userId: string,
  dose: GamificationDose,
): Promise<PathCertificate[]> {
  const statuses = await getSpecializations(tenantId, userId, dose);
  if (!statuses.some((s) => s.earned)) return [];

  const existing = await db
    .select({ slug: pathCertificates.specializationSlug })
    .from(pathCertificates)
    .where(and(eq(pathCertificates.tenantId, tenantId), eq(pathCertificates.userId, userId)));
  const toMint = certificatesToMint(statuses, new Set(existing.map((r) => r.slug)));

  const created: PathCertificate[] = [];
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

export interface VerifiedPathCertificate {
  certificate: PathCertificate;
  studentName: string | null;
  /** Course slug -> that course's own certificate token, for the courses whose completion still
   *  exists in this school. A course with no entry is shown by title, without a link. */
  courseTokens: Map<string, string>;
}

/** Verify a path certificate by token, SCOPED to the current tenant: a token minted by another
 *  school does not verify on this host (the page answers 404, never a redirect). */
export async function getPathCertificateByToken(
  tenantId: string,
  token: string,
): Promise<VerifiedPathCertificate | null> {
  const rows = await db
    .select({ certificate: pathCertificates, studentName: userProfiles.displayName })
    .from(pathCertificates)
    .leftJoin(userProfiles, eq(userProfiles.userId, pathCertificates.userId))
    .where(and(eq(pathCertificates.verificationToken, token), eq(pathCertificates.tenantId, tenantId)))
    .limit(1);
  const row = rows[0];
  if (!row) return null;

  const slugs = row.certificate.courses.map((c) => c.slug);
  const courseTokens = new Map<string, string>();
  if (slugs.length > 0) {
    const completionRows = await db
      .select({ slug: courses.slug, token: courseCompletions.verificationToken })
      .from(courseCompletions)
      .innerJoin(courses, eq(courses.id, courseCompletions.courseId))
      .where(
        and(
          eq(courseCompletions.userId, row.certificate.userId),
          eq(courses.tenantId, tenantId),
          inArray(courses.slug, slugs),
        ),
      );
    for (const c of completionRows) {
      if (c.slug && !courseTokens.has(c.slug)) courseTokens.set(c.slug, c.token);
    }
  }
  return { certificate: row.certificate, studentName: row.studentName, courseTokens };
}

export interface CourseBadgeSet {
  slug: string;
  title: string;
  badge: SpecializationBadge;
  /** Every course of the set, in order, with what a link needs. */
  courses: { id: string; slug: string; title: string; username: string | null }[];
}

/**
 * The badge-faced sets this course belongs to that are LIVE in this school, for the one line on
 * the course page ("finish all three to earn the badge"). A set with any course unpublished or
 * private here is not returned, by the same rule that hides it on the dashboard, so the line can
 * never promise a badge nobody can earn. Runs no query for a course in no set, which is nearly
 * every course.
 */
export async function listBadgeSetsForCourse(
  tenantId: string,
  courseSlug: string | null,
  dose: GamificationDose,
): Promise<CourseBadgeSet[]> {
  if (!courseSlug) return [];
  const defs = specializationsForDose(dose).filter(
    (d) => d.badge && legsOf(d).some((l) => l.courseSlug === courseSlug),
  );
  if (defs.length === 0) return [];

  const slugs = [...new Set(defs.flatMap((d) => legsOf(d).map((l) => l.courseSlug)))];
  const rows = await db
    .select({ id: courses.id, slug: courses.slug, title: courses.title, username: userProfiles.username })
    .from(courses)
    .leftJoin(userProfiles, eq(userProfiles.userId, courses.instructorId))
    .where(
      and(
        eq(courses.tenantId, tenantId),
        inArray(courses.slug, slugs),
        eq(courses.isPublished, true),
        ne(courses.visibility, "private"),
      ),
    );
  const bySlug = new Map<string, (typeof rows)[number]>();
  for (const r of rows) if (r.slug && !bySlug.has(r.slug)) bySlug.set(r.slug, r);

  const out: CourseBadgeSet[] = [];
  for (const def of defs) {
    const legs = legsOf(def);
    if (!def.badge || !legs.every((l) => bySlug.has(l.courseSlug))) continue;
    out.push({
      slug: def.slug,
      title: def.title,
      badge: def.badge,
      courses: legs.map((l) => {
        const c = bySlug.get(l.courseSlug)!;
        return { id: c.id, slug: l.courseSlug, title: c.title, username: c.username };
      }),
    });
  }
  return out;
}

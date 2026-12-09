import "server-only";
import { and, desc, eq, inArray, ne } from "drizzle-orm";
import { db } from "@/db/client";
import { courseCompletions, courses, pathCertificates, userProfiles, type PathCertificate } from "@/db/schema";
import { mintPathCertificatesWith } from "@/lib/path-certificate-store";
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
 * Store a certificate for every set this learner has earned in this school and has none for yet,
 * and return ONLY the rows this call created (so the caller sends each email exactly once). The
 * implementation is shared with the backfill script: src/lib/path-certificate-store.ts.
 */
export async function mintPathCertificates(
  tenantId: string,
  userId: string,
  dose: GamificationDose,
): Promise<PathCertificate[]> {
  return mintPathCertificatesWith(db, tenantId, userId, dose);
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
  return courseSlug ? listBadgeSetsForCourses(tenantId, [courseSlug], dose) : [];
}

/**
 * The same, for any of several courses: the series page asks for every course it lists, and gets
 * each live set that holds at least one of them, once.
 */
export async function listBadgeSetsForCourses(
  tenantId: string,
  courseSlugs: readonly (string | null)[],
  dose: GamificationDose,
): Promise<CourseBadgeSet[]> {
  const wanted = new Set(courseSlugs.filter((s): s is string => Boolean(s)));
  if (wanted.size === 0) return [];
  const defs = specializationsForDose(dose).filter(
    (d) => d.badge && legsOf(d).some((l) => wanted.has(l.courseSlug)),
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

/**
 * Which of these courses this learner has finished. The course ids come from a tenant-scoped
 * read (listBadgeSetsForCourses), and course_completions has no tenant column of its own, so the
 * ids are what keep this to one school.
 */
export async function completedCourseIdsAmong(userId: string, courseIds: readonly string[]): Promise<Set<string>> {
  if (courseIds.length === 0) return new Set();
  const rows = await db
    .select({ courseId: courseCompletions.courseId })
    .from(courseCompletions)
    .where(and(eq(courseCompletions.userId, userId), inArray(courseCompletions.courseId, [...courseIds])));
  return new Set(rows.map((r) => r.courseId));
}

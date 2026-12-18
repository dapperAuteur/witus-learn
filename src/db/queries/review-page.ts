import { and, eq, isNull, ne } from "drizzle-orm";
import { db } from "@/db/client";
import { courses, userProfiles } from "@/db/schema";
import { coursePagePath } from "@/lib/course-href";
import { isAwaitingReview, reviewerNeeded, type ReviewRow } from "@/lib/review-page";

// The volunteer reviewer page's one read (src/app/(tenant)/review/page.tsx). Tenant-scoped like every
// catalog query: the tenant id is baked into the WHERE and there is no unscoped variant, so a school
// lists only its own courses (tests/isolation/review-page.test.ts). Free of next/headers so the
// isolation suite can call it directly.
//
// The SQL narrows to published, unvetted, current courses; isAwaitingReview (src/lib/review-page.ts)
// then applies the full rule, holds included, so the page and the tests read one definition. The row it
// returns carries only what the public Coming soon face already shows (title, description, category,
// link): never a lesson, a price or a hold's text.
export async function listCoursesAwaitingReview(tenantId: string): Promise<ReviewRow[]> {
  const rows = await db
    .select({
      id: courses.id,
      slug: courses.slug,
      title: courses.title,
      description: courses.description,
      category: courses.category,
      isPublished: courses.isPublished,
      visibility: courses.visibility,
      archivedAt: courses.archivedAt,
      ownerOnly: courses.ownerOnly,
      vettedAt: courses.vettedAt,
      allowUnvettedPublic: courses.allowUnvettedPublic,
      publishHoldReason: courses.publishHoldReason,
      username: userProfiles.username,
    })
    .from(courses)
    .leftJoin(userProfiles, eq(userProfiles.userId, courses.instructorId))
    .where(
      and(
        eq(courses.tenantId, tenantId),
        eq(courses.isPublished, true),
        ne(courses.visibility, "private"),
        isNull(courses.vettedAt),
        isNull(courses.archivedAt),
      ),
    );

  return rows.filter(isAwaitingReview).map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description,
    category: r.category,
    href: coursePagePath({ id: r.id, slug: r.slug }, r.username),
    reviewerNeeded: reviewerNeeded(r.slug),
  }));
}

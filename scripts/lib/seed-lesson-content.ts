// The content a seed writes for one authored lesson, and its seed hash, in ONE place.
//
// seedAuthoredCourse (scripts/lib/seed-authored-course.ts) builds every lesson row from this, and
// `pnpm seed status` (plans/106) hashes the course files with it to compare them with a database. If
// the two built the row separately, a one-character difference between them would report every
// lesson in the catalog as "behind" (or, worse, none of them), so neither may build it any other way.

import type { AuthoredCourse, AuthoredLesson } from "../data/authored-course";
import { parseReleaseMarkers } from "../../src/lib/lesson-review";
import { seedContentHash } from "../../src/lib/seed-drift";

/** The fields of a lesson row that come from the authored lesson's content. */
export function authoredLessonContent(l: AuthoredLesson) {
  // Reviewer sign-off (plans/93 section 1): the "> **Before release:**" lines become
  // `review_needs` and leave the stored text, and the lesson page draws them back as a box that
  // still begins "Before release". A body with no marker is returned unchanged. An explicit
  // `reviewNeeds` on the lesson wins over the parse (an empty list means "none").
  const parsed = parseReleaseMarkers(l.body);
  return {
    title: l.title,
    textContent: l.body == null ? null : parsed.body,
    contentUrl: l.contentUrl ?? null,
    quizContent: l.quiz ?? null,
    exerciseContent: l.exercise ?? null,
    mapContent: l.mapContent ?? null,
    recallContent: l.recallContent ?? null,
    reviewNeeds: l.reviewNeeds ?? parsed.needs,
  };
}

/** Every lesson of a course file with the seed hash a seed would record for it, in file order. */
export function authoredLessonHashes(course: AuthoredCourse): { slug: string; hash: string }[] {
  return course.lessons.map((l) => ({ slug: l.slug, hash: seedContentHash(authoredLessonContent(l)) }));
}

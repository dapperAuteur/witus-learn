// Shared shape for an authored course delivered as a committed data module.
// Any course (languages, FAA, cyber, Ed.L.D.) authored against the content/writing
// standard can be expressed this way and fed to the re-seedable seeder, which
// upserts lessons by (courseId, slug) so IDs — and thus embeddings/progress — survive.

import type { QuizContent } from "../../src/lib/quiz";
import type { ExerciseContent } from "../../src/lib/exercise";
import type { ReviewNeed } from "../../src/lib/lesson-review";
import type { LessonObjective } from "../../src/lib/lesson-objectives";

export interface AuthoredLesson {
  slug: string;
  title: string;
  /** Section/module this lesson belongs to (e.g. "Chapter 1: …"). Lessons sharing a
   *  section are grouped into one course module — collapsible on the course page, and
   *  the section's quiz covers just that section. Lessons with no section stay flat. */
  section?: string;
  /** Markdown body (tables + examples + a production/conversation challenge). */
  body?: string;
  /** When set, this lesson is a QUIZ. Every question must carry `explanation` +
   *  `sourceLessonSlug` (the lesson that teaches the answer) — the standard. */
  quiz?: QuizContent;
  /** When set, this lesson is an EXERCISE (fill-in production drill); body is intro context. */
  exercise?: ExerciseContent;
  /** When set, this lesson is a MAP (markers/lines/polygons); body becomes context text. */
  mapContent?: unknown;
  /** Active-recall cards shown in the lesson (click-to-reveal + self-grade). Use these
   *  instead of spelling a recall answer out in the body — the answer stays hidden until
   *  the learner reveals it. Renders via <RecallPlayer>; grades feed the teacher's
   *  recall-accuracy panel. Pairs with a `body` (a recall lesson is still a text lesson). */
  recallContent?: { prompt: string; answer: string }[];
  /**
   * The lesson's type, when it cannot be inferred from which content field is set.
   *
   * The seeder infers `quiz` / `exercise` / `map` / `text` from `quiz`, `exercise` and
   * `mapContent`, which covers every authored course written before media lessons existed. It
   * cannot infer the MEDIA types, because those carry their payload in `contentUrl` rather than in
   * a distinct field: an audio lesson and a 360 tour are both "a url plus a body".
   *
   * Set this to author a media lesson in a committed data module. Must be one of the values the
   * `lessons_type_chk` constraint allows (src/db/schema/courses.ts).
   */
  lessonType?:
    | "text"
    | "video"
    | "audio"
    | "slides"
    | "quiz"
    | "360video"
    | "photo_360"
    | "virtual_tour"
    | "map"
    | "assignment"
    | "exercise";
  /**
   * The media URL this lesson plays or embeds: an audio/video file, or a **Wanderlearn tour embed
   * URL** for `virtual_tour` / `photo_360` / `360video`.
   *
   * Per `plans/future/04-wanderlearn-360-boundary.md` this LMS embeds Wanderlearn and never owns a
   * tour engine, so a 360 lesson is exactly "lessonType + contentUrl + a body of context". The
   * lesson player already iframes it.
   *
   * A tour URL is authoritative external data: read it from Wanderlearn, never guess it.
   */
  contentUrl?: string;
  /**
   * Who must act before this lesson is released (reviewer sign-off, plans/93 section 1).
   *
   * Normally LEAVE THIS UNSET and write the need as the body's first line instead:
   *
   *   > **Before release:** needs a qualified reviewer (QR): a large-animal veterinarian.
   *
   * The seeder parses every such line (`parseReleaseMarkers`, src/lib/lesson-review.ts) into
   * `lessons.review_needs` and strips it from the stored text; the lesson page draws it back as a
   * box that begins "Before release". The recognised wordings are "a qualified reviewer (QR)",
   * "a practitioner", "a practitioner or BAM's demonstration" and "BAM's decision (brief question
   * N)", and one line may carry two needs joined by "; and needs ...". A line in any other wording
   * still holds the course: it is stored as a decision, which no verdict can clear, and
   * tests/lesson-review-markers.test.ts fails on any such decision without a brief question number,
   * so a misparsed marker cannot ship silently (plans/97 v2 G1).
   *
   * Two DIFFERENT reviewers on one lesson: tag the need with the reviewer before the colon,
   * "needs a qualified reviewer (QR) [native-reviewer]: a Native reviewer, to be named, ...". Each
   * (kind, tag) is its own sign-off (migration 0075) and only a grant set to that tag clears it, so a
   * surveyor's verdict never clears a Native reviewer's need. Untagged needs of one kind on one
   * lesson are still ONE sign-off (the same reviewer). A tag is lowercase words joined by hyphens;
   * a malformed tag, or a tag on a decision, fails closed like any unreadable marker. Never write a
   * reviewer need as a decision: the marker test fails on a decision that reads like one.
   *
   * Set this only to override the parse; an empty list means "no needs" even if the body has
   * marker lines.
   */
  reviewNeeds?: ReviewNeed[];
  /**
   * One to three learning objectives (course-creation rubric v1.7, gate D10): each finishes the
   * sentence "After this lesson you can ...", and names the standard code it serves (gate D6) when
   * the course claims one. The lesson page shows them above the lesson. Required on every lesson of
   * a course briefed on or after 2026-11-16 (`pnpm check:objectives`); optional on the earlier
   * catalog until it is brought up to the gate. Stored in `lessons.objectives` (src/lib/lesson-objectives.ts).
   */
  objectives?: LessonObjective[];
  /** What the lesson's quiz, exercise or project checks, so a learner knows when they have it (gate D10). */
  successCriteria?: string[];
}

/** One course glossary row (rubric D2a): shown on the course page, read by the AI tutor, and sent to
 *  FlashLearn in sets. Written by the shared seeder to `course_glossary_terms`, upserted by (course, term). */
export interface AuthoredGlossaryTerm {
  term: string;
  /** Markdown, one or two sentences, in the course's own words. */
  definition: string;
  /** Optional pronunciation guide. */
  phonetic?: string;
  /** The lesson that teaches the term; must be a slug in the same course. */
  lessonSlug?: string;
}

export interface AuthoredCourse {
  title: string;
  description: string;
  lessons: AuthoredLesson[];
  /** Optional course glossary (rubric D2a), in display order. Monodrama I (2026-12-26) is the first
   *  authored course to use it; the Taster courses write theirs in scripts/seed-sommelier.ts. */
  glossary?: AuthoredGlossaryTerm[];
}

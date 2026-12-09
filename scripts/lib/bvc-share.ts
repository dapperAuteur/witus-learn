// The Season 1 share (scripts/seed-bvc-real.ts): what a copy of a Better Vice Club episode looks like
// on another school, and how open the copy may be. Pure (no db, no env) so tests/bvc-share.test.ts
// runs offline.
//
// Two rules live here, both from the ElementaryMBA coffee finding of 2026-12-08 (witus-learn task 440):
//
//   1. A COPY IS NEVER MORE OPEN THAN ITS ORIGINAL (copyVettingPatch). ElementaryMBA's copy of the
//      coffee episode had `vetted_at` stamped on 2026-11-10 while the Better Vice Club original was
//      still unvetted, so the copy served all 17 lessons to anyone while the same episode showed
//      "Coming soon" on bettervice.club and learn.witus.online. The review gate itself was fine
//      (src/lib/vetting.ts reads `vetted_at` on every path); the copy's own row said it was reviewed.
//      Vetting is a claim that someone checked THIS content, and the copy's lessons are rewritten from
//      the original's CSV on every seed run, so a copy's stamp cannot outlive an unvetted original.
//      The seeder only ever CLOSES here: it never stamps `vetted_at`, never sets
//      `allow_unvetted_public`, and never touches visibility or publishing.
//
//   2. A WHITE-LABEL COPY DOES NOT NAME THE CLUB (whiteLabelCourse). The seeder already dropped
//      "BVC: " from the title and "Better Vice Club" from the description, but the lesson text kept
//      "this is Better Vice Club", which tells an ElementaryMBA learner about a sibling school that
//      brand is meant to stand apart from. Citations are left exactly as written: a `## Sources` (or
//      References) section, a "Reference:" line, a blockquote, code and every URL are protected, and a
//      mention found inside one is counted so the seeder can say so instead of silently rewriting a
//      citation.

import type { AuthoredCourse, AuthoredLesson } from "../data/authored-course";
import type { QuizContent } from "../../src/lib/quiz";

/** One school that receives the Season 1 episodes. */
export interface ShareTarget {
  /** Tenant slug (scripts/seed-tenants.ts). */
  slug: string;
  /** The catalog collection the copies list under on that school. */
  collection: string;
  /** Learn.WitUS keeps the club's name; a white-label school does not. */
  keepBvcBranding: boolean;
  /** What a white-label copy calls the series where the lesson text names the club. Required when
   *  keepBvcBranding is false. */
  seriesName?: string;
  /** The series the copies join on that school (rubric gate D7): slug, title and course-code prefix.
   *  A white-label school gets a neutral code, never BVC, because the badge shows on every card. */
  series: { slug: string; title: string; code: string };
}

// A NAMED EXCEPTION to the sharing rule (scripts/lib/seed-registry.ts, schoolShareViolations: a course
// reaches a second school only as its series' position-01 preview). BAM, 2026-12-09 (task 447 question 3,
// closing task 355): all seven Season 1 episodes stay on ElementaryMBA, for GRADES 9-12, the band the
// standards Season 1 claims already name (src/lib/standards/claims.ts). Each Season 1 brief names that
// band, shows a sample quiz question and project judged against a 9-12 standard, and a 9-12 teacher
// confirms the level (rubric A9). Kava's health facts are written for that band from current agency
// sources, or kava leaves the ElementaryMBA copy if its community reviewer prefers. The registry cannot
// see these copies (the episodes are seeded from CSVs in a loop), so no test enforces the exception;
// this comment and the one beside the rule are its record.
export const S1_SHARES: ShareTarget[] = [
  {
    slug: "learn-witus",
    collection: "Better Vice Club: Origin Stories",
    keepBvcBranding: true,
    series: { slug: "better-vice-club", title: "Better Vice Club", code: "BVC" },
  },
  {
    slug: "elementary-mba",
    collection: "Commodity: Origin Stories. Canon Events.",
    keepBvcBranding: false,
    // Taken from the collection name above, so the lesson text and the catalog agree.
    seriesName: "Origin Stories",
    series: { slug: "origin-stories", title: "Origin Stories", code: "ORIGIN" },
  },
];

// ── Rule 1: vetting ──────────────────────────────────────────────────────────────────────────────

export interface VettingState {
  vettedAt: Date | null;
  allowUnvettedPublic: boolean;
}

/**
 * The write that keeps a copy no more open than its original, or null when the copy is already fine.
 *
 *   - Original vetted: null. The copy's own school decides about the copy; nothing is opened here.
 *   - Original unvetted (or missing): the copy loses any `vetted_at`, and keeps
 *     `allow_unvetted_public` only if the original has it too.
 *
 * Never returns a write that opens anything: `vettedAt` is only ever set to null, and
 * `allowUnvettedPublic` only ever goes from true to false.
 */
export function copyVettingPatch(
  original: VettingState | null,
  copy: VettingState,
): { vettedAt: null; allowUnvettedPublic: boolean } | null {
  if (original?.vettedAt != null) return null;
  const allowUnvettedPublic = copy.allowUnvettedPublic && (original?.allowUnvettedPublic ?? false);
  if (copy.vettedAt == null && allowUnvettedPublic === copy.allowUnvettedPublic) return null;
  return { vettedAt: null, allowUnvettedPublic };
}

// ── Rule 2: the club's name in a white-label copy ────────────────────────────────────────────────

/** "Better Vice Club", its possessive, and the "BVC" abbreviation as a whole word. */
const BRAND = /Better Vice Club(?:'s|’s)?|\bBVC\b(?:'s|’s)?/g;
/** The club's web address in prose. Never rewritten (a link has to keep working); only counted. */
const BRAND_DOMAIN = /bettervice\.club/gi;
/** Inline spans that are never rewritten: code, markdown link targets, bare URLs. */
const INLINE_PROTECTED = /`[^`\n]*`|\]\([^)\n]*\)|https?:\/\/[^\s)>\]]+/g;
/** A heading that opens a citation section, protected down to the next heading of its level or above. */
const CITATION_HEADING = /^(#{1,6})\s*(sources|references|bibliography|works cited|further reading)\b/i;
/** A line that is itself a citation (convertCentosQuiz folds a quiz citation in as "Reference: ..."). */
const CITATION_LINE = /^\s*(?:[-*]\s+)?(?:references?|sources?|citation)\s*:/i;

function countMatches(text: string, re: RegExp): number {
  return (text.match(new RegExp(re.source, re.flags.includes("g") ? re.flags : `${re.flags}g`)) ?? []).length;
}

function replaceBrand(segment: string, seriesName: string): string {
  return segment.replace(BRAND, (m) => {
    if (/(?:'s|’s)$/.test(m)) return /s$/i.test(seriesName) ? `${seriesName}'` : `${seriesName}'s`;
    return seriesName;
  });
}

/** Rewrite one unprotected line, leaving its inline code, link targets and URLs untouched. */
function rewriteLine(line: string, seriesName: string): { line: string; protectedHits: number } {
  let out = "";
  let protectedHits = 0;
  let last = 0;
  for (const m of line.matchAll(INLINE_PROTECTED)) {
    out += replaceBrand(line.slice(last, m.index), seriesName);
    protectedHits += countMatches(m[0], BRAND) + countMatches(m[0], BRAND_DOMAIN);
    out += m[0];
    last = (m.index ?? 0) + m[0].length;
  }
  const tail = line.slice(last);
  out += replaceBrand(tail, seriesName);
  // A bare domain left in prose still names the club; it is not rewritten, so it is reported.
  protectedHits += countMatches(tail, BRAND_DOMAIN);
  return { line: out, protectedHits };
}

/**
 * Replace the club's name with `seriesName` in lesson prose. Returns the text and how many mentions
 * were left alone because they sit in a citation, a quotation, code or a link.
 */
export function whiteLabelText(text: string, seriesName: string): { text: string; protectedHits: number } {
  if (!text) return { text, protectedHits: 0 };
  const lines = text.split("\n");
  let fence: string | null = null;
  let citationLevel = 0; // > 0 while inside a citation section opened by a heading of this level
  let protectedHits = 0;
  const out = lines.map((line) => {
    const fenceMark = line.match(/^\s*(```|~~~)/)?.[1];
    if (fence) {
      if (fenceMark === fence) fence = null;
      protectedHits += countMatches(line, BRAND) + countMatches(line, BRAND_DOMAIN);
      return line;
    }
    if (fenceMark) {
      fence = fenceMark;
      protectedHits += countMatches(line, BRAND) + countMatches(line, BRAND_DOMAIN);
      return line;
    }
    const heading = line.match(/^(#{1,6})\s/);
    if (heading) {
      const level = heading[1].length;
      if (citationLevel > 0 && level <= citationLevel) citationLevel = 0;
      const cite = line.match(CITATION_HEADING);
      if (cite) {
        citationLevel = cite[1].length;
        return line;
      }
    }
    if (citationLevel > 0 || CITATION_LINE.test(line) || /^\s*>/.test(line)) {
      protectedHits += countMatches(line, BRAND) + countMatches(line, BRAND_DOMAIN);
      return line;
    }
    const r = rewriteLine(line, seriesName);
    protectedHits += r.protectedHits;
    return r.line;
  });
  return { text: out.join("\n"), protectedHits };
}

/** Quiz text a learner reads after answering. Prompts are NOT rewritten: questionKey hashes the
 *  prompt, so a reworded prompt would reset every learner's per-question history (CLAUDE.md,
 *  Quiz-integrity rule). A prompt that names the club is counted instead. */
function whiteLabelQuiz(quiz: QuizContent, seriesName: string): { quiz: QuizContent; protectedHits: number } {
  let protectedHits = 0;
  const questions = quiz.questions.map((q) => {
    protectedHits += countMatches(q.prompt, BRAND);
    const options = q.options.map((o) => {
      const r = whiteLabelText(o, seriesName);
      protectedHits += r.protectedHits;
      return r.text;
    });
    let explanation = q.explanation;
    if (explanation != null) {
      const r = whiteLabelText(explanation, seriesName);
      protectedHits += r.protectedHits;
      explanation = r.text;
    }
    return { ...q, options, explanation };
  });
  return { quiz: { ...quiz, questions }, protectedHits };
}

export interface WhiteLabelReport {
  /** Lessons where a mention was left in place (a citation, quotation, code, link or quiz prompt). */
  protectedHits: { lessonSlug: string; count: number }[];
}

/**
 * The episode as a white-label school receives it: no "BVC: " title prefix, the description's
 * "Better Vice Club: a cited" opening made neutral, and the club's name replaced with `seriesName`
 * in lesson titles, bodies and quiz options and explanations. Everything else is passed through.
 */
export function whiteLabelCourse(
  course: AuthoredCourse,
  seriesName: string,
): { course: AuthoredCourse; report: WhiteLabelReport } {
  const protectedHits: WhiteLabelReport["protectedHits"] = [];
  const lessons: AuthoredLesson[] = course.lessons.map((l) => {
    let hits = 0;
    const title = whiteLabelText(l.title, seriesName);
    hits += title.protectedHits;
    const next: AuthoredLesson = { ...l, title: title.text };
    if (l.body != null) {
      const body = whiteLabelText(l.body, seriesName);
      hits += body.protectedHits;
      next.body = body.text;
    }
    if (l.quiz) {
      const quiz = whiteLabelQuiz(l.quiz, seriesName);
      hits += quiz.protectedHits;
      next.quiz = quiz.quiz;
    }
    // Map JSON (producer markers, routes) is data, not prose: never rewritten, only reported.
    if (l.mapContent != null) {
      const json = JSON.stringify(l.mapContent);
      hits += countMatches(json, BRAND) + countMatches(json, BRAND_DOMAIN);
    }
    if (hits > 0) protectedHits.push({ lessonSlug: l.slug, count: hits });
    return next;
  });
  const description = whiteLabelText(course.description.replace(/^Better Vice Club: a cited/, "A cited"), seriesName);
  return {
    course: {
      ...course,
      title: course.title.replace(/^BVC[:—-]\s*/, ""),
      description: description.text,
      lessons,
    },
    report: { protectedHits },
  };
}

/** The course a share target receives: unchanged for a school that keeps the club's name. */
export function framedForShare(
  course: AuthoredCourse,
  share: ShareTarget,
): { course: AuthoredCourse; report: WhiteLabelReport } {
  if (share.keepBvcBranding) return { course, report: { protectedHits: [] } };
  if (!share.seriesName) throw new Error(`Share "${share.slug}" drops the club's name but sets no seriesName.`);
  return whiteLabelCourse(course, share.seriesName);
}

// The 21 Better Vice Club episode courses: their registration, and how one episode CSV becomes a course.
// Pure (no db, no env) so the seeder (scripts/seed-bvc-real.ts), the local lint
// (scripts/check-bvc-episodes.ts) and tests/bvc-episodes.test.ts all build an episode the same way.
//
// WHY A REGISTRATION TABLE IN GIT WHEN THE CONTENT IS NOT. The lesson text lives in gitignored CSVs in
// content/bvc/ (BAM's machine only). Everything ABOUT each episode that a reviewer or another session
// needs to see lives here instead: the title, the season, the series code, the rebuild wave and the hold
// reason. Before 2026-12-08 the course title was read from the CSV's module_title, so the 21 titles
// carried an em dash nobody could see in a diff, and the episodes had no series code and no hold reason
// (the BVC audit of 2026-12-08, gate D7). The handoff is plans/handoffs/2026-12-08-bvc-rewrite-handoff.md.

import { parse } from "csv-parse/sync";
import { PRE_METHOD_HOLD_PREFIX } from "../../src/lib/course-holds";
import type { AuthoredCourse, AuthoredLesson } from "../data/authored-course";
import { withFigures } from "../../src/lib/course-figures";
import { cleanLessonMarkdown, convertCentosQuiz, type CentosQuiz } from "./centos-content";

/** content/bvc/bvc-episode-<n>-<slug>-lessons.csv */
export const EPISODE_CSV = /^bvc-episode-(\d+)-(.+)-lessons\.csv$/;

/** The series every episode belongs to on Better Vice Club (and on Learn.WitUS, which keeps the name). */
export const BVC_SERIES = { slug: "better-vice-club", title: "Better Vice Club", code: "BVC" } as const;

export interface EpisodeRegistration {
  episode: number;
  /** The course slug on every school, and the slug in the CSV's file name. */
  slug: string;
  /** The course title as learners read it: the CSV's module_title with "Episode N: " dropped and its
   *  em dash made a colon (gate D4). The series badge (BVC-01) carries the club's name, so the title
   *  no longer starts with "BVC: ", which would have made a double colon. */
  title: string;
  /** The community whose practice the episode teaches, when one must review it before release
   *  (rubric gate E3, from the 2026-12-08 audit). Named in the hold reason. */
  communityReview?: string;
}

/** Every episode, in broadcast order. A CSV with no line here fails the seeder and the lint. */
export const BVC_EPISODES: readonly EpisodeRegistration[] = [
  { episode: 1, slug: "coffee", title: "Coffee: The Daily Global Connection", communityReview: "lesson 12, the Ethiopian coffee ceremony" },
  { episode: 2, slug: "tea", title: "Tea: The Way of Tea" },
  { episode: 3, slug: "chocolate", title: "Chocolate: Food of the Gods", communityReview: "lessons 6 and 12, Maya and Aztec cacao practice" },
  { episode: 4, slug: "sugar", title: "Sugar: The Sweet Revolution" },
  { episode: 5, slug: "forest-wisdom", title: "Guayusa & Kola Nut: Forest Wisdom", communityReview: "the Achuar guayusa practice and the West African kola tradition" },
  { episode: 6, slug: "kava", title: "Kava: The Root of Peace", communityReview: "the kava traditions of Fiji, Tonga, Vanuatu and Samoa" },
  { episode: 7, slug: "synthesis", title: "My Daily Altar: Season Synthesis" },
  { episode: 8, slug: "beer", title: "Beer: Liquid Bread" },
  { episode: 9, slug: "wine", title: "Wine: Blood of the Earth" },
  { episode: 10, slug: "whiskey", title: "Whiskey: Fire Water" },
  { episode: 11, slug: "rum", title: "Rum: Sweet Poison" },
  { episode: 12, slug: "tequila-mezcal", title: "Tequila & Mezcal: Heart of the Agave" },
  { episode: 13, slug: "sake", title: "Sake: The Koji Path" },
  { episode: 14, slug: "the-toast", title: "The Toast: Season Synthesis" },
  { episode: 15, slug: "tobacco", title: "Tobacco: Sacred Smoke", communityReview: "the Lakota pipe material" },
  { episode: 16, slug: "cannabis", title: "Cannabis: The Green Revolution" },
  { episode: 17, slug: "opioids", title: "Opioids: The Poppy's Promise" },
  { episode: 18, slug: "coca", title: "Coca: White Lines", communityReview: "Andean coca-leaf practice in Bolivia and Peru" },
  { episode: 19, slug: "psychedelics", title: "Psychedelics: The Mushroom's Message", communityReview: "the Mazatec mushroom ceremony and Native American Church peyote practice" },
  { episode: 20, slug: "khat", title: "Khat: The Afternoon Leaf", communityReview: "the khat traditions of Yemen, Ethiopia, Somalia and Kenya" },
  { episode: 21, slug: "full-spectrum", title: "The Full Spectrum: Who Draws the Line?" },
];

/** Episodes 1-7 are Season 1 (open, shared with Learn.WitUS and ElementaryMBA), 8-14 Season 2, 15-21 Season 3. */
export const seasonOfEpisode = (episode: number): number => Math.ceil(episode / 7);

/** Seasons 2 and 3 (alcohol, then tobacco and drugs) sit behind the 21+ age gate. */
export const isAgeGated = (episode: number): boolean => seasonOfEpisode(episode) >= 2;

/** The series position: the episode number, two digits (BVC-01 is Episode 1, Coffee). */
export const seriesPositionOf = (episode: number): string => String(episode).padStart(2, "0");

/** Plan 101 section 4b, approved by BAM 2026-12-08: one rebuild wave per season. */
export const rebuildWaveOf = (episode: number): string => `BVC-${seasonOfEpisode(episode)}`;

/**
 * The publish hold every episode carries until its rebuilt edition replaces it. Insert-only in the
 * seeder (a re-seed never rewrites a hold the owner changed or cleared); existing rows get it from
 * plans/sql/2026-12-08-bvc-episode-holds/. Shown to editors on the course page and /teach.
 */
export function holdReasonFor(reg: EpisodeRegistration, opts: { whiteLabel?: boolean } = {}): string {
  // A white-label school's editors read this too, so its copy never names the club (bvc-share.ts rule 2).
  return preMethodHoldReason(opts.whiteLabel ? null : rebuildWaveOf(reg.episode), reg.communityReview);
}

/**
 * The hold text itself, shared with the three BVC Tasters (scripts/seed-sommelier.ts), which the same
 * audit found and which ride in the same waves (Taster Coffee and Chocolate in BVC-1, Wine in BVC-2).
 * `wave` null leaves the wave out (a white-label copy).
 */
export function preMethodHoldReason(wave: string | null, communityReview?: string): string {
  // The opening is shared with src/lib/course-holds.ts, which keeps these editions off the public review page.
  const base =
    `${PRE_METHOD_HOLD_PREFIX} (plan 101${wave ? `, wave ${wave}` : ""}). ` +
    "The 2026-12-08 audit found that it meets none of the course rubric v1.7 gates. Do not vet or " +
    "publish this edition: the edition rebuilt from an approved sources packet replaces it.";
  return communityReview
    ? `${base} Before release, a reviewer from the community concerned signs off on ${communityReview} (rubric E3).`
    : base;
}

export function registrationFor(slug: string): EpisodeRegistration | undefined {
  return BVC_EPISODES.find((e) => e.slug === slug);
}

export interface EpisodeCsvFile {
  file: string;
  episode: number;
  slug: string;
}

/** Parse a CSV file name; null for anything that is not an episode CSV (backups included). */
export function episodeCsvFile(file: string): EpisodeCsvFile | null {
  const m = file.match(EPISODE_CSV);
  return m ? { file, episode: Number(m[1]), slug: m[2] } : null;
}

/** CSV file names on disk that have no registration, and registrations whose number disagrees. */
export function registrationProblems(files: readonly EpisodeCsvFile[]): string[] {
  const problems: string[] = [];
  for (const f of files) {
    const reg = registrationFor(f.slug);
    if (!reg) problems.push(`${f.file}: no registration in BVC_EPISODES (scripts/lib/bvc-episodes.ts)`);
    else if (reg.episode !== f.episode) {
      problems.push(`${f.file}: registered as episode ${reg.episode}, but the file says ${f.episode}`);
    }
  }
  return problems;
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 50);
}

/**
 * The lesson slug, unchanged since the episodes were first seeded on 2026-06-29: production's lesson
 * rows are keyed on it, and the seeder now UPSERTS by it instead of deleting every lesson. Because the
 * order is part of it, inserting a lesson mid-episode or rewording a title renames lessons; the
 * seeder's retire check stops before any such run unless it is told the rename is intended.
 */
export function lessonSlugFor(lessonOrder: string | number, title: string): string {
  return `l${lessonOrder}-${slugify(title)}`.slice(0, 90);
}

export const quizSlugFor = (lessonOrder: string | number): string => `quiz-${lessonOrder}`;

interface Row {
  module_title: string;
  lesson_order: string;
  title: string;
  lesson_type: string;
  text_content: string;
  quiz_content: string;
  map_content: string;
}

/**
 * One episode as an AuthoredCourse, exactly as the seeder stores it on Better Vice Club. `assignment`
 * is the text of content/bvc/<slug>-ASSIGNMENT.md when one exists. Null for an empty CSV.
 *
 * `figures: false` leaves out the figure blocks src/lib/course-figures.ts inserts. The local lint
 * measures the CSV's own words that way: the figures and their verbatim credits are tracked, and
 * check-em-dashes.ts already reads them (a Köhler file name really contains an en dash).
 */
export function buildEpisodeFromCsv(
  csvText: string,
  reg: EpisodeRegistration,
  assignment: string | null = null,
  opts: { figures?: boolean } = {},
): AuthoredCourse | null {
  const figures = opts.figures ?? true;
  const rows = parse(csvText, { columns: true, skip_empty_lines: true, relax_column_count: true }) as Row[];
  if (rows.length === 0) return null;

  const ordered = [...rows].sort((a, b) => Number(a.lesson_order) - Number(b.lesson_order));
  const lessons: AuthoredLesson[] = ordered.map((r) => {
    if (r.lesson_type === "quiz" && r.quiz_content?.trim()) {
      return {
        slug: quizSlugFor(r.lesson_order),
        title: r.title || "Knowledge Check",
        quiz: convertCentosQuiz(JSON.parse(r.quiz_content) as CentosQuiz),
      };
    }
    // Figures for these lessons are declared in src/lib/course-figures.ts rather than inline,
    // because the body comes from a gitignored CSV and a credit written there would never reach
    // git. See that file's header and plans/63 §4c.
    const slug = lessonSlugFor(r.lesson_order, r.title);
    const base: AuthoredLesson = {
      slug,
      title: r.title,
      body: figures ? withFigures(reg.slug, slug, cleanLessonMarkdown(r.text_content)) : cleanLessonMarkdown(r.text_content),
    };
    // A lesson with map_content becomes a MAP lesson (producer markers + trade-route
    // lines + production polygons), keeping its script as the context text.
    if (r.map_content?.trim()) {
      try {
        return { ...base, mapContent: JSON.parse(r.map_content) };
      } catch {
        return base;
      }
    }
    return base;
  });

  if (assignment != null) lessons.push({ slug: "assignment", title: "Assignment", body: assignment });

  return {
    title: reg.title,
    description: `Better Vice Club: a cited, audio-first history of ${reg.title}.`,
    lessons,
  };
}

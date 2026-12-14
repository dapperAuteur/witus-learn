// Does a database hold what the course files say? The pure half of `pnpm seed status` (plans/106);
// scripts/seed.ts reads the database and prints. Kept free of I/O so tests/seed-status.test.ts can
// pin every case.
//
// It answers with the seeder's own rule (decideSeedAction, src/lib/seed-drift.ts): a lesson is BEHIND
// when the next seed would write it, and EDITED when the next seed would leave it alone because a
// teacher changed it in the app. So "up to date" means exactly "running the seeder would change
// nothing", and a seed run that landed always ends up to date or edited, never behind.
//
// It compares lesson CONTENT only (title, text, media link, quiz, exercise, map, recall cards: the
// fields of seedContentHash). Course-level fields (description, category, series code) and a lesson's
// order, section and objectives are not compared.

import { seedContentHash, type SeedContent } from "../../src/lib/seed-drift";

/** One lesson row as the database holds it. */
export interface DbLesson extends SeedContent {
  slug: string | null;
  seedHash: string | null;
  isPublished: boolean;
}

export type LessonState = "current" | "behind" | "new" | "edited";

/** What the next seed would do to one file lesson, given its row (undefined: no row yet). */
export function lessonState(fileHash: string, row: { appHash: string; seedHash: string | null } | undefined): LessonState {
  if (!row) return "new";
  if (row.appHash === fileHash) return "current";
  if (row.seedHash == null) return "behind"; // never hashed: the seeder writes the file, as seeds always did
  if (row.appHash === row.seedHash) return "behind"; // untouched since the last seed; the file moved on
  return "edited"; // changed in the app since the last seed: the seeder keeps it and reports drift
}

export type CourseState = "up to date" | "behind" | "edited in the app" | "not seeded" | "unreadable here";

export interface CourseStatus {
  key: string;
  state: CourseState;
  /** Lessons in the file. */
  lessons: number;
  behind: number;
  /** Of `behind`, rows with no seed hash (last written before migration 0074). The seeder overwrites
   *  them, and an app edit made before then cannot be told apart from an old file. */
  unhashed: number;
  /** File lessons with no row yet. */
  added: number;
  edited: number;
  /** Published rows whose slug the file no longer has (a lesson cut or renamed). The seeder leaves
   *  these alone, so they stay visible until something unpublishes them (plans/106 step 3). */
  stale: number;
  unreadable?: string;
}

export function compareCourse(
  key: string,
  file: readonly { slug: string; hash: string }[] | null,
  rows: readonly DbLesson[] | null,
  unreadable?: string,
): CourseStatus {
  const empty = { key, lessons: file?.length ?? 0, behind: 0, unhashed: 0, added: 0, edited: 0, stale: 0 };
  if (!file) return { ...empty, state: "unreadable here", unreadable: unreadable ?? "the course file could not be read" };
  if (!rows) return { ...empty, state: "not seeded", added: file.length };
  const bySlug = new Map<string, DbLesson>();
  for (const r of rows) if (r.slug) bySlug.set(r.slug, r);
  const s = { ...empty };
  for (const f of file) {
    const r = bySlug.get(f.slug);
    const st = lessonState(f.hash, r ? { appHash: seedContentHash(r), seedHash: r.seedHash } : undefined);
    if (st === "new") s.added++;
    else if (st === "behind") {
      s.behind++;
      if (r!.seedHash == null) s.unhashed++;
    }
    else if (st === "edited") s.edited++;
  }
  const inFile = new Set(file.map((f) => f.slug));
  s.stale = rows.filter((r) => r.isPublished && r.slug && !inFile.has(r.slug)).length;
  const state: CourseState = s.behind + s.added > 0 ? "behind" : s.edited > 0 ? "edited in the app" : "up to date";
  return { ...s, state };
}

/** One line for a course, e.g. "2 of 26 lessons behind the file, 1 new". */
export function describe(c: CourseStatus): string {
  const parts: string[] = [];
  if (c.state === "unreadable here") return `cannot compare: ${c.unreadable}`;
  if (c.state === "not seeded") return `not seeded (${c.lessons} lessons in the file)`;
  if (c.behind) {
    parts.push(`${c.behind} of ${c.lessons} lessons behind the file`);
    if (c.unhashed) parts.push(`${c.unhashed === c.behind ? "all" : c.unhashed} last written before seed hashes, so an app edit there would be overwritten`);
  }
  if (c.added) parts.push(`${c.added} new lesson${c.added === 1 ? "" : "s"} not seeded yet`);
  if (c.edited) parts.push(`${c.edited} edited in the app (kept by the seeder)`);
  if (!parts.length) parts.push(`up to date (${c.lessons} lessons)`);
  if (c.stale) parts.push(`${c.stale} published lesson${c.stale === 1 ? "" : "s"} the file no longer has`);
  return parts.join("; ");
}

/** True when running the course's seeder would change it: the thing a seed run must clear. */
export const needsSeed = (c: CourseStatus): boolean => c.state === "behind" || c.state === "not seeded";

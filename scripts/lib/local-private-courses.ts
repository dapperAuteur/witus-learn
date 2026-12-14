// The local private courses as files: content/private-courses/*.json, gitignored by its parent
// directory so a course built from a book BAM owns never reaches GitHub (scripts/seed-local-private.ts
// says why). Shared by that seeder and by `pnpm seed status` (plans/106), so both read and validate
// the files the same way. Reading them here never writes or prints any of their text.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import type { AuthoredCourse } from "../data/authored-course";

export const DIR = join(import.meta.dirname, "..", "..", "content", "private-courses");

/** One local course file: the course itself plus the few registration fields it is allowed to set. */
export interface LocalPrivateCourse {
  slug: string;
  category: string;
  additionalCategories?: string[];
  /** Must be "private". Present in the file so the intent is visible where the text is. */
  visibility: "private";
  /** Must be present and honest: it is what the owner reads on the course page. */
  publishHoldReason: string;
  price?: number;
  priceType?: "free";
  seriesSlug?: string;
  seriesTitle?: string;
  seriesOrder?: number;
  navigationMode?: "linear" | "cyoa";
  course: AuthoredCourse;
}

export function load(file: string): LocalPrivateCourse {
  const raw = JSON.parse(readFileSync(join(DIR, file), "utf-8")) as LocalPrivateCourse;
  const fail = (why: string): never => {
    throw new Error(`${file}: ${why}. Nothing was seeded.`);
  };
  if (raw.visibility !== "private") fail('visibility must be "private"');
  if (!raw.publishHoldReason?.trim()) fail("publishHoldReason is required and must say why");
  if (raw.price != null && raw.price !== 0) fail("a local private course is free");
  if (raw.priceType != null && raw.priceType !== "free") fail("a local private course is free");
  if (!raw.slug || !raw.category || !raw.course?.lessons?.length) fail("slug, category and lessons are required");
  return raw;
}

/** The course files on this machine (none on a fresh clone or in CI). */
export function localPrivateFiles(): string[] {
  if (!existsSync(DIR)) return [];
  return readdirSync(DIR).filter((f) => f.endsWith(".json"));
}

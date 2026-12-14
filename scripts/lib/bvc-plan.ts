// The Better Vice Club episodes as their seeder builds them, from the gitignored CSVs in content/bvc/:
// each registered episode on Better Vice Club, and each Season 1 episode again on every school in
// S1_SHARES, framed for that school. scripts/seed-bvc-real.ts builds every episode through
// buildBvcEpisode, and `pnpm seed status` (plans/106) uses bvcPlannedCourses to compare the CSVs with
// a database, so the two cannot build an episode differently.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { AuthoredCourse } from "../data/authored-course";
import {
  BVC_EPISODES,
  buildEpisodeFromCsv,
  episodeCsvFile,
  registrationFor,
  seasonOfEpisode,
  type EpisodeCsvFile,
  type EpisodeRegistration,
} from "./bvc-episodes";
import { framedForShare, S1_SHARES } from "./bvc-share";

export const BVC_CONTENT_DIR = join(process.cwd(), "content", "bvc");
export const BVC_SCHOOL = "better-vice-club";

/** The episode CSVs in `dir`, in episode order (unregistered files included: the seeder reports them). */
export function bvcEpisodeFiles(dir: string = BVC_CONTENT_DIR): EpisodeCsvFile[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .map(episodeCsvFile)
    .filter((f): f is EpisodeCsvFile => f !== null)
    .sort((a, b) => a.episode - b.episode);
}

/** One episode's course from its CSV and its optional `<slug>-ASSIGNMENT.md`. Null when the
 *  registration is missing or the CSV holds no lessons. */
export function buildBvcEpisode(
  f: EpisodeCsvFile,
  dir: string = BVC_CONTENT_DIR,
): { reg: EpisodeRegistration; course: AuthoredCourse | null } | null {
  const reg = registrationFor(f.slug);
  if (!reg) return null;
  const assignFile = join(dir, `${reg.slug}-ASSIGNMENT.md`);
  const assignment = existsSync(assignFile) ? readFileSync(assignFile, "utf-8") : null;
  return { reg, course: buildEpisodeFromCsv(readFileSync(join(dir, f.file), "utf-8"), reg, assignment) };
}

export interface BvcPlanned {
  school: string;
  slug: string;
  /** Null when the CSV is not on this machine. */
  course: AuthoredCourse | null;
}

/** Every course the BVC seeder writes. Without the CSVs (a fresh clone, CI) it still lists every
 *  registered episode and Season 1 copy, with no course, so a status check can say what it cannot read. */
export function bvcPlannedCourses(dir: string = BVC_CONTENT_DIR): BvcPlanned[] {
  const built = new Map<string, AuthoredCourse | null>();
  for (const f of bvcEpisodeFiles(dir)) {
    const b = buildBvcEpisode(f, dir);
    if (b) built.set(b.reg.slug, b.course);
  }
  const out: BvcPlanned[] = [];
  for (const reg of BVC_EPISODES) {
    const course = built.get(reg.slug) ?? null;
    out.push({ school: BVC_SCHOOL, slug: reg.slug, course });
    if (seasonOfEpisode(reg.episode) !== 1) continue;
    for (const share of S1_SHARES) {
      out.push({ school: share.slug, slug: reg.slug, course: course ? framedForShare(course, share).course : null });
    }
  }
  return out;
}

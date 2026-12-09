/**
 * `pnpm set:draft <series-slug>`: the pure half. Builds a ready-to-paste badge-set definition
 * (ProgramSpecializationDef, src/lib/specializations.ts) from a series' registered courses, plus the
 * warnings a person should read before pasting it.
 *
 * Follow-ups idea 1A (plans/app-improvements/path-certificate-follow-ups-3-ideas.md, BAM 2026-12-09
 * "build the recommendations"): sets stay in code, and adding one becomes a five-minute job. The
 * existing tests in tests/specializations.test.ts then guard the pasted set (distinct slug, 3 or
 * more distinct legs, every leg a registered course).
 *
 * It reads the seed registry, never the database, like the other registry tools: it runs on a fresh
 * clone with no DATABASE_URL. So it cannot know whether a course is PUBLISHED; it says so, because a
 * set with any unpublished or private leg is hidden everywhere (listBadgeSetsForCourses) until the
 * last one goes live.
 */

import { positionSortKey } from "../../src/lib/series-code";
import { legsOf, type AnySpecializationDef } from "../../src/lib/specializations";

export interface DraftCourse {
  slug: string;
  title: string;
  school: string | null;
  seriesTitle: string | null;
  seriesPosition: string | null;
  seriesTrack: string | null;
  visibility: string | null;
}

export interface SetDraft {
  /** The definition to paste into SPECIALIZATIONS, as TypeScript source. */
  snippet: string;
  /** Things to settle before pasting. Empty when there is nothing to say. */
  warnings: string[];
}

/** A badge label is shown under the emoji; specializations.ts asks for about 16 characters. */
export const BADGE_LABEL_MAX = 16;

function titleFromSlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

/** "From Fiber to Fabric" -> "Fiber to Fabric": drop a leading "From " or "The ", then cut to length. */
export function suggestBadgeLabel(seriesTitle: string): string {
  const bare = seriesTitle.replace(/^(?:from|the)\s+/i, "").trim();
  if (bare.length <= BADGE_LABEL_MAX) return bare;
  const words = bare.split(/\s+/);
  let out = "";
  for (const w of words) {
    const next = out ? `${out} ${w}` : w;
    if (next.length > BADGE_LABEL_MAX) break;
    out = next;
  }
  return out || bare.slice(0, BADGE_LABEL_MAX);
}

/** Courses in series order: start, steps, tracks by letter, capstone; slug breaks ties. */
export function orderSeries(courses: readonly DraftCourse[]): DraftCourse[] {
  return [...courses].sort((a, b) => {
    const ka = positionSortKey(a.seriesPosition);
    const kb = positionSortKey(b.seriesPosition);
    for (let i = 0; i < 3; i++) {
      if (ka[i] < kb[i]) return -1;
      if (ka[i] > kb[i]) return 1;
    }
    return a.slug.localeCompare(b.slug);
  });
}

const q = (s: string) => JSON.stringify(s);

export function draftSet(
  seriesSlug: string,
  courses: readonly DraftCourse[],
  existing: readonly AnySpecializationDef[],
): SetDraft {
  const warnings: string[] = [];
  const ordered = orderSeries(courses);
  const seriesTitle = ordered.find((c) => c.seriesTitle)?.seriesTitle ?? null;
  const title = seriesTitle ?? titleFromSlug(seriesSlug);
  if (!seriesTitle) {
    warnings.push(`No seriesTitle is readable in the seed scripts, so the title "${title}" is made from the slug. Check it.`);
  }

  if (ordered.length < 3) {
    warnings.push(
      `The series has ${ordered.length} registered ${ordered.length === 1 ? "course" : "courses"}; a set needs 3 or more (tests/specializations.test.ts).`,
    );
  }

  const schools = [...new Set(ordered.map((c) => c.school ?? "unknown"))];
  if (schools.length > 1) {
    warnings.push(
      `The courses are seeded on more than one school (${schools.join(", ")}). A set is earned per school, so it shows only where every leg is published.`,
    );
  }

  const privateLegs = ordered.filter((c) => c.visibility === "private").map((c) => c.slug);
  if (privateLegs.length > 0) {
    warnings.push(
      `Private ${privateLegs.length === 1 ? "course" : "courses"} (${privateLegs.join(", ")}): a set with a private leg is never shown to anyone. Leave ${privateLegs.length === 1 ? "it" : "them"} out or wait.`,
    );
  }

  const tracked = ordered.filter((c) => c.seriesTrack || /^[A-Z]{3}\d/.test(c.seriesPosition ?? ""));
  if (tracked.length > 0) {
    warnings.push(
      `This series forks into tracks (${tracked.map((c) => c.slug).join(", ")}). The series page tells a learner they need not take every track, so one set of every course contradicts it: consider one set per track instead (start + one track + capstone).`,
    );
  }

  const unplaced = ordered.filter((c) => !c.seriesPosition).map((c) => c.slug);
  if (unplaced.length > 0) {
    warnings.push(`No series position for ${unplaced.join(", ")}: they are listed last. Check the order of the legs.`);
  }

  const wanted = new Set(ordered.map((c) => c.slug));
  let slug = seriesSlug;
  if (existing.some((d) => d.slug === slug)) {
    slug = `${seriesSlug}-all-${ordered.length}`;
    warnings.push(
      `A set with slug "${seriesSlug}" already exists. Add, never rewrite (src/lib/specializations.ts): the draft uses "${slug}", and the old set stays as earned.`,
    );
  }
  for (const def of existing) {
    const legs = legsOf(def).map((l) => l.courseSlug);
    if (legs.length === wanted.size && legs.every((s) => wanted.has(s))) {
      warnings.push(`Set "${def.slug}" already covers exactly these courses. Nothing to add.`);
    }
  }

  const label = suggestBadgeLabel(title);
  const legLines = ordered.map((c) => `      { label: ${q(c.title)}, courseSlug: ${q(c.slug)} },`);
  const snippet = [
    "  {",
    `    slug: ${q(slug)},`,
    `    title: ${q(title)},`,
    "    description:",
    `      ${q(`${ordered.map((c) => c.title).join(", ")}: the ${ordered.length} courses of the series.`)},`,
    "    legs: [",
    ...legLines,
    "    ],",
    `    badge: { icon: "PICK AN EMOJI", label: ${q(label)} },`,
    "  },",
  ].join("\n");
  warnings.push(
    'Fill in the badge icon (one emoji, like the seven badges) and rewrite the description in plain words: no efficacy claims, no external-credential language.',
  );

  return { snippet, warnings };
}

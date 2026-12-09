/**
 * `pnpm set:draft <series-slug>` prints a badge-set definition for a series, ready to paste into
 * SPECIALIZATIONS in src/lib/specializations.ts, followed by what to check first. Reads the seed
 * registry only (no database), so it runs anywhere. The pure half and its reasons:
 * scripts/lib/set-draft.ts.
 *
 *   pnpm set:draft from-fiber-to-fabric
 *   pnpm set:draft the-calorie-loop --school learn-witus
 */

import { allSeedEntries, loadCourse } from "./lib/seed-registry";
import { draftSet, type DraftCourse } from "./lib/set-draft";
import { SPECIALIZATIONS } from "../src/lib/specializations";

async function main() {
  const args = process.argv.slice(2);
  const seriesSlug = args.find((a) => !a.startsWith("--"));
  const schoolAt = args.indexOf("--school");
  const school = schoolAt >= 0 ? args[schoolAt + 1] : null;
  if (!seriesSlug) {
    console.error("Usage: pnpm set:draft <series-slug> [--school <tenant-slug>]");
    process.exit(2);
  }

  const entries = allSeedEntries().filter(
    (e) => e.seriesSlug === seriesSlug && (!school || e.school === school),
  );
  if (entries.length === 0) {
    const known = [...new Set(allSeedEntries().map((e) => e.seriesSlug).filter(Boolean))].sort();
    console.error(`No registered course has seriesSlug "${seriesSlug}"${school ? ` on ${school}` : ""}.`);
    console.error(`Series in the seed scripts: ${known.join(", ")}`);
    process.exit(1);
  }

  // A preview copy of a series' first course on a second school is the same course; list it once.
  const seen = new Set<string>();
  const courses: DraftCourse[] = [];
  for (const e of entries) {
    if (seen.has(e.slug)) continue;
    seen.add(e.slug);
    const course = await loadCourse(e);
    courses.push({
      slug: e.slug,
      title: course?.title ?? e.slug,
      school: e.school,
      seriesTitle: e.seriesTitle,
      seriesPosition: e.seriesPosition,
      seriesTrack: e.seriesTrack,
      visibility: e.visibility,
    });
  }

  const { snippet, warnings } = draftSet(seriesSlug, courses, SPECIALIZATIONS);
  console.log("// Paste into SPECIALIZATIONS in src/lib/specializations.ts, then run");
  console.log("// pnpm exec vitest run tests/specializations.test.ts tests/path-certificates.test.ts\n");
  console.log(snippet);
  console.log("\nBefore pasting:");
  for (const w of warnings) console.log(`- ${w}`);
  console.log(
    "- The set shows only when every leg is published and not private in that school; this script cannot see the database.",
  );
  console.log(
    "- Merging it runs backfill-path-certificates.yml, which mints the set for everyone who already finished every leg (no email).",
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

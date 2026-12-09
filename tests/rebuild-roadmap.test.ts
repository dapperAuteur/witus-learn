import { describe, expect, it } from "vitest";
import { allSeedEntries } from "../scripts/lib/seed-registry";
import { BVC_EPISODES } from "../scripts/lib/bvc-episodes";
import {
  REBUILD_STAGES,
  REBUILD_STAGE_LABEL,
  REBUILD_WAVES,
  rebuildCourseTotal,
  rebuildStageCounts,
} from "@/lib/rebuild-roadmap";

// The rebuild roadmap renders at /admin/rebuild from committed data. These keep it honest: every
// course it names exists on the school it names, nothing is listed twice, and the state civics
// count matches the registry, so the page cannot drift from the catalog unnoticed.

const registered = allSeedEntries();
const episodeSlugs = new Set(BVC_EPISODES.map((e) => e.slug));

describe("the rebuild roadmap", () => {
  it("names only registered courses, on the school that registers them", () => {
    for (const wave of REBUILD_WAVES) {
      for (const c of wave.courses) {
        if (c.csvEpisode) {
          expect(episodeSlugs.has(c.slug), `${wave.id}: ${c.slug}`).toBe(true);
          expect(c.school, c.slug).toBe("better-vice-club");
        } else {
          const hit = registered.find((e) => e.slug === c.slug && e.school === c.school);
          expect(hit, `${wave.id}: ${c.school}/${c.slug}`).toBeDefined();
        }
      }
    }
  });

  it("lists each course once, and every BVC episode exactly once", () => {
    const keys = REBUILD_WAVES.flatMap((w) => w.courses.map((c) => `${c.school}/${c.slug}`));
    expect(new Set(keys).size).toBe(keys.length);
    const episodes = REBUILD_WAVES.flatMap((w) => w.courses.filter((c) => c.csvEpisode).map((c) => c.slug));
    expect(new Set(episodes)).toEqual(episodeSlugs);
  });

  it("counts the state civics series as the registry does", () => {
    for (const wave of REBUILD_WAVES) {
      if (!wave.series) continue;
      const inRegistry = registered.filter(
        (e) => e.slug.startsWith(wave.series!.slugPrefix) && e.school === wave.series!.school,
      ).length;
      expect(wave.series.count, wave.id).toBe(inRegistry);
    }
  });

  it("labels every stage and counts every listed course", () => {
    for (const s of REBUILD_STAGES) expect(REBUILD_STAGE_LABEL[s].length).toBeGreaterThan(0);
    const listed = REBUILD_WAVES.reduce((n, w) => n + w.courses.length + (w.series?.count ?? 0), 0);
    expect(rebuildCourseTotal()).toBe(listed);
    expect(Object.values(rebuildStageCounts()).every((n) => n >= 0)).toBe(true);
  });

  it("gives every wave a title, a status and a reason", () => {
    for (const w of REBUILD_WAVES) {
      expect(w.title.trim(), w.id).not.toBe("");
      expect(w.status.trim(), w.id).not.toBe("");
      expect(w.why.trim(), w.id).not.toBe("");
    }
  });
});

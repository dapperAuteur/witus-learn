import { describe, expect, it } from "vitest";
import { allSeedEntries } from "../scripts/lib/seed-registry";
import { BVC_EPISODES } from "../scripts/lib/bvc-episodes";
import {
  REBUILD_STAGES,
  REBUILD_STAGE_LABEL,
  REBUILD_WAVES,
  WAITING_ON_LABEL,
  courseRowKey,
  rebuildCourseTotal,
  rebuildRowKeys,
  rebuildStageCounts,
  rowActions,
  seriesRowKey,
  stageActions,
  waveRowKey,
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

  it("gives every row a unique note key, and the API accepts exactly those", () => {
    const keys = REBUILD_WAVES.flatMap((w) => [
      waveRowKey(w.id),
      ...w.courses.map(courseRowKey),
      ...(w.series ? [seriesRowKey(w.series.slugPrefix)] : []),
    ]);
    expect(new Set(keys).size).toBe(keys.length);
    expect(rebuildRowKeys()).toEqual(new Set(keys));
    expect(rebuildRowKeys().has("course:nowhere/not-a-course")).toBe(false);
  });

  it("says what each side does next and who waits, on every row", () => {
    const rows = REBUILD_WAVES.flatMap((w) => [...w.courses, ...(w.series ? [w.series] : [])]);
    for (const r of rows) {
      const a = rowActions(r);
      expect(a.bam.trim()).not.toBe("");
      expect(a.claude.trim()).not.toBe("");
      expect(WAITING_ON_LABEL[a.waitingOn]).toBeDefined();
    }
    for (const s of REBUILD_STAGES) expect(WAITING_ON_LABEL[stageActions(s).waitingOn]).toBeDefined();
  });

  it("lets a row override its stage's defaults, field by field", () => {
    const d = stageActions("packet-sent", "task 449");
    expect(d.bam).toContain("task 449");
    expect(d.waitingOn).toBe("bam");
    const a = rowActions({ stage: "packet-sent", task: "task 449", claude: "Open 13 rows" });
    expect(a.claude).toBe("Open 13 rows");
    expect(a.bam).toBe(d.bam);
    expect(a.dependsOn).toBeNull();
  });

  it("numbers the waves in BAM's order: BVC 1 to 3, Monodrama I (moved up 2026-12-25), the Wine Taster, Two Racetracks, then the entity wave", () => {
    const ordered = REBUILD_WAVES.filter((w) => w.priority).sort((a, b) => a.priority! - b.priority!);
    expect(ordered.map((w) => w.priority)).toEqual(ordered.map((_, i) => i + 1));
    expect(ordered.slice(0, 7).map((w) => w.id)).toEqual(["bvc-1", "bvc-2", "bvc-3", "monodrama", "sommelier", "two-racetracks", "entity"]);
    expect(REBUILD_WAVES.find((w) => w.id === "monodrama")!.courses.map((c) => c.slug)).toEqual(["monodrama-writing"]);
  });

  it("leaves the Speedway pilot and the tasting backlog outside the numbered order", () => {
    expect(REBUILD_WAVES.filter((w) => !w.priority).map((w) => w.id)).toEqual(["pilot", "tasting-backlog"]);
    const backlog = REBUILD_WAVES.find((w) => w.id === "tasting-backlog")!;
    expect(backlog.courses.map((c) => c.slug).sort()).toEqual(["bvc-taster-chocolate", "bvc-taster-coffee", "bvc-taster-how-to-taste"]);
    expect(REBUILD_WAVES.find((w) => w.id === "sommelier")!.courses.map((c) => c.slug)).toEqual(["bvc-taster-wine"]);
  });

  it("Two Racetracks waits on no Speedway pilot (BAM, 2026-12-10)", () => {
    const racetracks = REBUILD_WAVES.find((w) => w.id === "two-racetracks")!;
    for (const c of racetracks.courses) expect(c.dependsOn ?? "").not.toMatch(/speedway/i);
    expect(racetracks.status).not.toMatch(/speedway|2027/i);
  });

  it("builds How to Taste Anything first, then the Coffee Taster; Chocolate still waits on Two Racetracks (BAM, 2026-12-16)", () => {
    const backlog = REBUILD_WAVES.find((w) => w.id === "tasting-backlog")!;
    expect(backlog.status).toMatch(/How to Taste Anything is built first/);
    const byslug = Object.fromEntries(backlog.courses.map((c) => [c.slug, c]));
    expect(byslug["bvc-taster-coffee"].dependsOn).toMatch(/^How to Taste Anything/);
    expect(byslug["bvc-taster-chocolate"].dependsOn).toMatch(/^Two Racetracks/);
    // Registered 2026-12-17, so it is a row now, and it waits on nothing else. All six modules merged the same
    // day (task 476), so it moved on to review while the Coffee Taster is rebuilt on it.
    expect(byslug["bvc-taster-how-to-taste"].stage).toBe("in-review");
    expect(byslug["bvc-taster-coffee"].stage).toBe("in-review"); // read through and approved 2026-12-21 (task 477)
    expect(byslug["bvc-taster-how-to-taste"].dependsOn).toBeUndefined();
  });
});

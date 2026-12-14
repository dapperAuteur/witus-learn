import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { allPlannedCourses, courseKey, resolveTargets, SEEDERS, seederByName } from "../scripts/lib/seed-catalog";
import { seedScriptFiles } from "../scripts/lib/seed-registry";
import { loadCourse as loadLangchainCourse } from "../scripts/lib/langchain-courses";

// The catalog behind `pnpm seed` (plans/106) is only useful if it is complete: a seed script it does
// not know is exactly how 2026-12-13's wrong command happened.

const pkg = JSON.parse(readFileSync("package.json", "utf8")) as { scripts: Record<string, string> };

describe("SEEDERS", () => {
  it("lists every scripts/seed-*.ts, and nothing else", () => {
    expect(SEEDERS.map((s) => s.script).sort()).toEqual(seedScriptFiles().filter((f) => f !== "scripts/seed.ts").sort());
  });

  it("names unique seeders", () => {
    expect(new Set(SEEDERS.map((s) => s.name)).size).toBe(SEEDERS.length);
  });

  it("matches each old package.json command, local and :prod, to the script it runs", () => {
    for (const s of SEEDERS) {
      expect(pkg.scripts[s.command], s.command).toBe(`tsx --env-file=.env.local ${s.script}`);
      expect(pkg.scripts[`${s.command}:prod`], `${s.command}:prod`).toBe(`tsx --env-file=.env.prod ${s.script}`);
    }
  });

  it("has a package.json entry point that loads no env file itself (the --prod flag picks one)", () => {
    expect(pkg.scripts.seed).toBe("tsx scripts/seed.ts");
  });

  it("marks only the main catalog as seeded by the post-merge workflow", () => {
    const wf = readFileSync(".github/workflows/seed-production.yml", "utf8");
    for (const s of SEEDERS) {
      if (s.automatic) expect(wf, s.script).toContain(s.script);
    }
    expect(SEEDERS.filter((s) => s.automatic).map((s) => s.name)).toEqual(["courses"]);
  });
});

describe("resolveTargets", () => {
  it("finds a course's seeder from its slug, every seeder when two schools carry it, one with a school", async () => {
    const planned = await allPlannedCourses({ load: false });
    expect(resolveTargets(["speedway"], planned).seeders.map((s) => s.name)).toEqual(["speedway"]);
    const both = resolveTargets(["cooperatives"], planned);
    expect(both.seeders.map((s) => s.name)).toEqual(["courses", "speedway"]);
    expect(both.courses).toEqual(expect.arrayContaining(["learn-witus/cooperatives", "elementary-mba/cooperatives"]));
    expect(resolveTargets(["elementary-mba/cooperatives"], planned).seeders.map((s) => s.name)).toEqual(["speedway"]);
    expect(resolveTargets(["tenants"], planned).seeders).toEqual([seederByName("tenants")]);
    expect(resolveTargets(["no-such-course"], planned).unknown).toEqual(["no-such-course"]);
  });

  it("knows the BVC episodes and their Season 1 copies without the CSVs", async () => {
    const planned = await allPlannedCourses({ load: false });
    const bvc = planned.filter((p) => p.seeder.name === "bvc-real").map(courseKey);
    expect(bvc).toContain("better-vice-club/coffee");
    expect(bvc).toContain("elementary-mba/coffee");
    expect(bvc).toContain("learn-witus/coffee");
  });
});

describe("the LangChain course files", () => {
  it("carry a lesson recorded in the app, so a seed keeps the recording (2026-12-14)", () => {
    const { course } = loadLangchainCourse("witus-triage-agent");
    const l = course.lessons.find((x) => x.slug === "m1-l1-chain-to-graph")!;
    expect(l.lessonType).toBe("audio");
    expect(l.contentUrl).toMatch(/^https:\/\/res\.cloudinary\.com\/.+\.webm$/);
    expect(l.body).toContain("The 'classifyChain' function is easy to read");
  });
});

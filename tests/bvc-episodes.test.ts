import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  BVC_EPISODES,
  BVC_SERIES,
  buildEpisodeFromCsv,
  episodeCsvFile,
  holdReasonFor,
  isAgeGated,
  lessonSlugFor,
  rebuildWaveOf,
  registrationFor,
  registrationProblems,
  seasonOfEpisode,
  seriesPositionOf,
} from "../scripts/lib/bvc-episodes";
import { S1_SHARES } from "../scripts/lib/bvc-share";
import { formatCourseCode, isValidSeriesCode, parseSeriesPosition } from "@/lib/series-code";

// The BVC episode registration and builder (scripts/lib/bvc-episodes.ts), from the 2026-12-08 audit:
// the episodes had no series code or hold reason, their titles carried an em dash nobody could see in a
// diff, and every re-seed deleted their lessons. Offline: the CSVs are gitignored, so the builder is fed
// a small CSV written here.

describe("the registration", () => {
  it("has episodes 1 to 21 once each, with unique slugs", () => {
    expect(BVC_EPISODES.map((e) => e.episode)).toEqual(Array.from({ length: 21 }, (_, i) => i + 1));
    expect(new Set(BVC_EPISODES.map((e) => e.slug)).size).toBe(21);
  });

  it("has no em or en dash in any title, and no leftover brand prefix", () => {
    for (const e of BVC_EPISODES) {
      expect(e.title, e.slug).not.toMatch(/[—–]/);
      expect(e.title, e.slug).not.toMatch(/^BVC/);
    }
  });

  it("codes each episode by its number: BVC-01 is coffee, BVC-21 the full spectrum", () => {
    expect(isValidSeriesCode(BVC_SERIES.code)).toBe(true);
    for (const e of BVC_EPISODES) expect(parseSeriesPosition(seriesPositionOf(e.episode)), e.slug).not.toBeNull();
    expect(formatCourseCode(BVC_SERIES.code, seriesPositionOf(registrationFor("coffee")!.episode))).toBe("BVC-01");
    expect(formatCourseCode(BVC_SERIES.code, seriesPositionOf(registrationFor("full-spectrum")!.episode))).toBe("BVC-21");
  });

  it("puts episodes 1-7 in Season 1 (open) and 8-21 behind the age gate, one rebuild wave per season", () => {
    expect([1, 7, 8, 14, 15, 21].map(seasonOfEpisode)).toEqual([1, 1, 2, 2, 3, 3]);
    expect([1, 7].map(isAgeGated)).toEqual([false, false]);
    expect([8, 21].map(isAgeGated)).toEqual([true, true]);
    expect([1, 8, 15].map(rebuildWaveOf)).toEqual(["BVC-1", "BVC-2", "BVC-3"]);
  });
});

describe("the hold reason", () => {
  it("names the rebuild wave and forbids vetting this edition", () => {
    const r = holdReasonFor(registrationFor("beer")!);
    expect(r).toContain("wave BVC-2");
    expect(r).toMatch(/Do not vet or publish this edition/);
  });

  it("names the community review where the audit asked for one (E3), and only there", () => {
    expect(holdReasonFor(registrationFor("kava")!)).toMatch(/rubric E3/);
    expect(holdReasonFor(registrationFor("tobacco")!)).toMatch(/Lakota/);
    expect(holdReasonFor(registrationFor("sugar")!)).not.toMatch(/E3/);
  });

  it("never names the club on a white-label school", () => {
    for (const e of BVC_EPISODES) {
      expect(holdReasonFor(e, { whiteLabel: true }), e.slug).not.toMatch(/\b(BVC|Better Vice Club)\b/);
    }
  });
});

describe("the share series", () => {
  it("gives a white-label school a neutral code, and Learn.WitUS the club's", () => {
    for (const s of S1_SHARES) {
      expect(isValidSeriesCode(s.series.code), s.slug).toBe(true);
      if (!s.keepBvcBranding) expect(`${s.series.code} ${s.series.title}`, s.slug).not.toMatch(/BVC|Better Vice/);
    }
    expect(S1_SHARES.find((s) => s.slug === "learn-witus")!.series.code).toBe(BVC_SERIES.code);
  });
});

describe("CSV files", () => {
  it("reads an episode file name and ignores a backup beside it", () => {
    expect(episodeCsvFile("bvc-episode-1-coffee-lessons.csv")).toEqual({
      file: "bvc-episode-1-coffee-lessons.csv",
      episode: 1,
      slug: "coffee",
    });
    expect(episodeCsvFile("bvc-episode-1-coffee-lessons.bak-2026-11-09.csv")).toBeNull();
  });

  it("reports an unregistered file and a number that disagrees", () => {
    const problems = registrationProblems([
      { file: "bvc-episode-22-mate-lessons.csv", episode: 22, slug: "mate" },
      { file: "bvc-episode-3-coffee-lessons.csv", episode: 3, slug: "coffee" },
    ]);
    expect(problems).toHaveLength(2);
    expect(problems[0]).toMatch(/no registration/);
    expect(problems[1]).toMatch(/registered as episode 1/);
  });
});

describe("building an episode", () => {
  const quiz = JSON.stringify({
    questions: [{ question: "Where did coffee begin?", options: ["Ethiopia", "Brazil"], correctIndex: 0, explanation: "Ethiopia." }],
  });
  const csv = [
    "module_title,module_order,lesson_order,title,lesson_type,text_content,quiz_content,map_content",
    `"Episode 1: Coffee — The Daily Global Connection",1,3,"The Coffee Belt: Where Coffee Grows",text,"Second.",,`,
    `"Episode 1: Coffee — The Daily Global Connection",1,2,"Coffee, and Why a Cup Is a Classroom",text,"First.",,`,
    `"Episode 1: Coffee — The Daily Global Connection",1,4,"Knowledge Check: Coffee",quiz,,"${quiz.replace(/"/g, '""')}",`,
  ].join("\n");

  it("takes the title from the registration, not the CSV's dashed module title", () => {
    const c = buildEpisodeFromCsv(csv, registrationFor("coffee")!)!;
    expect(c.title).toBe("Coffee: The Daily Global Connection");
    expect(c.description).not.toMatch(/[—–]/);
  });

  it("keeps the lesson slugs production already holds, in lesson order", () => {
    const c = buildEpisodeFromCsv(csv, registrationFor("coffee")!)!;
    expect(c.lessons.map((l) => l.slug)).toEqual([
      "l2-coffee-and-why-a-cup-is-a-classroom",
      "l3-the-coffee-belt-where-coffee-grows",
      "quiz-4",
    ]);
    // An em dash and a colon slug the same way, so fixing a dash in a lesson title keeps its row.
    expect(lessonSlugFor(5, "Coffee — Origins")).toBe(lessonSlugFor(5, "Coffee: Origins"));
  });

  it("appends the assignment when there is one", () => {
    const c = buildEpisodeFromCsv(csv, registrationFor("coffee")!, "# Assignment")!;
    expect(c.lessons.at(-1)).toMatchObject({ slug: "assignment", title: "Assignment", body: "# Assignment" });
  });
});

describe("the seeder", () => {
  const src = readFileSync("scripts/seed-bvc-real.ts", "utf-8");

  it("upserts lessons by slug: it never deletes them on a re-seed", () => {
    expect(src).not.toMatch(/^\s+replaceLessons:/m);
  });

  it("stops before writing when a published lesson would be left over, unless told to retire it", () => {
    expect(src).toMatch(/--allow-retire/);
    expect(src).toMatch(/isPublished: false/);
    expect(src).not.toMatch(/delete\(schema\.lessons\)/);
  });

  it("registers the series code and the hold reason from scripts/lib/bvc-episodes.ts", () => {
    expect(src).toMatch(/seriesCode: p\.series\.code/);
    expect(src).toMatch(/publishHoldReason: holdReasonFor\(/);
  });
});

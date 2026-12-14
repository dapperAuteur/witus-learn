import { describe, expect, it } from "vitest";
import { compareCourse, describe as describeStatus, lessonState, needsSeed, type DbLesson } from "../scripts/lib/seed-status";
import { authoredLessonContent, authoredLessonHashes } from "../scripts/lib/seed-lesson-content";
import { cutLessons, decideSeedAction, seedContentHash } from "@/lib/seed-drift";
import { readFileSync, readdirSync } from "node:fs";
import type { AuthoredCourse, AuthoredLesson } from "../scripts/data/authored-course";

// `pnpm seed status` (plans/106): a lesson is BEHIND when the next seed would write it and EDITED when
// the next seed would keep it, by the seeder's own rule. These tests hold the two to each other.

const lesson = (slug: string, body: string): AuthoredLesson => ({ slug, title: slug.toUpperCase(), body });
const course = (...lessons: AuthoredLesson[]): AuthoredCourse => ({ title: "T", description: "D", lessons });
/** The row a seed of `l` leaves behind. */
const seeded = (l: AuthoredLesson, over: Partial<DbLesson> = {}): DbLesson => {
  const c = authoredLessonContent(l);
  return { slug: l.slug, ...c, seedHash: seedContentHash(c), isPublished: true, ...over };
};

describe("lessonState agrees with the seeder (decideSeedAction)", () => {
  const cases: { name: string; appHash: string; seedHash: string | null; fileHash: string }[] = [
    { name: "untouched and unchanged", appHash: "a", seedHash: "a", fileHash: "a" },
    { name: "file moved on", appHash: "a", seedHash: "a", fileHash: "b" },
    { name: "never hashed", appHash: "a", seedHash: null, fileHash: "b" },
    { name: "edited in the app", appHash: "x", seedHash: "a", fileHash: "a" },
    { name: "edited in the app, file moved on too", appHash: "x", seedHash: "a", fileHash: "b" },
    { name: "edited to exactly the file", appHash: "b", seedHash: "a", fileHash: "b" },
  ];
  for (const c of cases) {
    it(c.name, () => {
      const st = lessonState(c.fileHash, { appHash: c.appHash, seedHash: c.seedHash });
      const action = decideSeedAction({ seedHash: c.seedHash, appHash: c.appHash, fileHash: c.fileHash, drift: null });
      // The seeder writes exactly the lessons status calls behind (or current: rewriting the same text).
      if (st === "behind") expect(action).toBe("write");
      if (st === "edited") expect(action).toBe("skip_report");
      if (st === "current") expect(c.appHash).toBe(c.fileHash);
    });
  }
  it("a lesson with no row is new", () => {
    expect(lessonState("a", undefined)).toBe("new");
  });
});

describe("compareCourse", () => {
  const a = lesson("a", "Alpha");
  const b = lesson("b", "Beta");
  const file = authoredLessonHashes(course(a, b));

  it("is up to date right after a seed", () => {
    const s = compareCourse("learn-witus/x", file, [seeded(a), seeded(b)]);
    expect(s.state).toBe("up to date");
    expect(needsSeed(s)).toBe(false);
  });

  it("is behind when the file changed after the seed, and says how many", () => {
    const fileNow = authoredLessonHashes(course(lesson("a", "Alpha, revised"), b));
    const s = compareCourse("learn-witus/x", fileNow, [seeded(a), seeded(b)]);
    expect(s).toMatchObject({ state: "behind", behind: 1, unhashed: 0 });
    expect(describeStatus(s)).toBe("1 of 2 lessons behind the file");
  });

  it("warns when a behind lesson was last written before seed hashes", () => {
    const fileNow = authoredLessonHashes(course(lesson("a", "Alpha, revised"), b));
    const s = compareCourse("learn-witus/x", fileNow, [seeded(a, { seedHash: null }), seeded(b)]);
    expect(s.unhashed).toBe(1);
    expect(describeStatus(s)).toMatch(/all last written before seed hashes/);
  });

  it("counts a lesson added to the file as behind", () => {
    const s = compareCourse("learn-witus/x", file, [seeded(a)]);
    expect(s).toMatchObject({ state: "behind", added: 1 });
  });

  it("is not behind when a teacher edited a lesson in the app (the seeder keeps it)", () => {
    const s = compareCourse("learn-witus/x", file, [seeded(a, { textContent: "Alpha, as the teacher wrote it" }), seeded(b)]);
    expect(s.state).toBe("edited in the app");
    expect(needsSeed(s)).toBe(false);
  });

  it("counts a cut lesson a seed wrote as behind: the next seed unpublishes it", () => {
    const s = compareCourse("learn-witus/x", file, [seeded(a), seeded(b), seeded(lesson("cut", "Gone"))]);
    expect(s).toMatchObject({ state: "behind", retire: 1, unclaimed: 0 });
    expect(describeStatus(s)).toMatch(/the next seed unpublishes it/);
    const hidden = compareCourse("learn-witus/x", file, [seeded(a), seeded(b), seeded(lesson("cut", "Gone"), { isPublished: false })]);
    expect(hidden).toMatchObject({ state: "up to date", retire: 0 });
  });

  it("only reports a published lesson no seed wrote (maybe a teacher's own), and does not call it behind", () => {
    const s = compareCourse("learn-witus/x", file, [seeded(a), seeded(b), seeded(lesson("teachers", "Mine"), { seedHash: null })]);
    expect(s).toMatchObject({ state: "up to date", retire: 0, unclaimed: 1 });
    expect(needsSeed(s)).toBe(false);
  });

  it("says not seeded when the database has no such course, and unreadable when the file is missing", () => {
    expect(compareCourse("k", file, null).state).toBe("not seeded");
    expect(needsSeed(compareCourse("k", file, null))).toBe(true);
    const u = compareCourse("k", null, [], "gone");
    expect(u.state).toBe("unreadable here");
    expect(needsSeed(u)).toBe(false);
  });
});

describe("authoredLessonContent", () => {
  it("moves a Before release marker into reviewNeeds and out of the stored text", () => {
    const c = authoredLessonContent(lesson("a", "Text.\n\n> **Before release:** check the date.\n\nMore."));
    expect(c.textContent).not.toContain("Before release");
    expect(c.reviewNeeds.length).toBe(1);
  });
  it("hashes a lesson the way the drift check hashes its row", () => {
    const l = lesson("a", "Alpha");
    expect(authoredLessonHashes(course(l))[0].hash).toBe(seedContentHash(seeded(l)));
  });
});

describe("cutLessons (plans/106 step 3)", () => {
  const row = (slug: string, seedHash: string | null, isPublished = true) => ({ slug, seedHash, isPublished });
  it("retires a published lesson a seed wrote, reports one no seed hashed, ignores the rest", () => {
    const { retire, unclaimed } = cutLessons(["a"], [row("a", "h"), row("cut", "h"), row("hidden", "h", false), row("teacher", null), row("x", null, false)]);
    expect(retire.map((r) => r.slug)).toEqual(["cut"]);
    expect(unclaimed.map((r) => r.slug)).toEqual(["teacher"]);
  });
});

describe("no seed deletes a lesson (plans/106 step 3)", () => {
  it("the shared seeder has no lesson delete and no replaceLessons option", () => {
    const seeder = readFileSync("scripts/lib/seed-authored-course.ts", "utf8");
    expect(seeder).not.toMatch(/delete\(schema\.lessons\)/);
    expect(seeder).not.toMatch(/replaceLessons/);
    expect(seeder).toContain("cutLessons(course.lessons.map((l) => l.slug), existingRows)");
  });
  it("no seed script passes replaceLessons or deletes lessons itself", () => {
    for (const f of readdirSync("scripts").filter((n) => /^seed(-.*)?\.ts$/.test(n))) {
      const src = readFileSync(`scripts/${f}`, "utf8");
      expect(src, f).not.toMatch(/^\s+replaceLessons:/m);
      expect(src, f).not.toMatch(/delete\(schema\.lessons\)/);
    }
  });
});

import { describe, expect, it } from "vitest";
import { compareCourse, describe as describeStatus, lessonState, needsSeed, type DbLesson } from "../scripts/lib/seed-status";
import { authoredLessonContent, authoredLessonHashes } from "../scripts/lib/seed-lesson-content";
import { decideSeedAction, seedContentHash } from "@/lib/seed-drift";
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

  it("reports a published lesson the file no longer has, without calling the course behind", () => {
    const s = compareCourse("learn-witus/x", file, [seeded(a), seeded(b), seeded(lesson("cut", "Gone"))]);
    expect(s).toMatchObject({ state: "up to date", stale: 1 });
    const hidden = compareCourse("learn-witus/x", file, [seeded(a), seeded(b), seeded(lesson("cut", "Gone"), { isPublished: false })]);
    expect(hidden.stale).toBe(0);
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

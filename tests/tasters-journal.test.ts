import { describe, expect, it } from "vitest";
import {
  ENTRY_FOOTER,
  ENTRY_HEADER,
  JOURNAL_SUBJECTS,
  journalSubject,
  journalSubjectsFor,
  journalText,
} from "@/lib/tasters-journal";
import { HIGH, LOW, MED } from "../scripts/lib/ai-writing-tells";
import { BVC_SOMMELIER_CHOCOLATE_COURSE, CHOCOLATE_FLIGHTS } from "../scripts/data/bvc-sommelier-chocolate-course";
import { BVC_SOMMELIER_COFFEE_COURSE, COFFEE_FLIGHTS } from "../scripts/data/bvc-sommelier-coffee-course";
import { BVC_SOMMELIER_WINE_COURSE, WINE_FLIGHTS } from "../scripts/data/bvc-sommelier-wine-course";
import { BVC_TASTER_HOW_TO_TASTE_COURSE, HOW_TO_TASTE_FLIGHTS } from "../scripts/data/bvc-taster-how-to-taste-course";
import type { AuthoredCourse } from "../scripts/data/authored-course";

// The Taster's Journal (plan 107 section 4): the journal teaches nothing the courses do not. These tests pin
// each subject to the lesson its grid is copied from, so a lesson that changes its grid fails here until
// src/lib/tasters-journal.ts and the ebook (pnpm journal:build) are brought along.

const COURSES: Record<string, AuthoredCourse> = {
  "bvc-taster-how-to-taste": BVC_TASTER_HOW_TO_TASTE_COURSE,
  "bvc-taster-coffee": BVC_SOMMELIER_COFFEE_COURSE,
  "bvc-taster-chocolate": BVC_SOMMELIER_CHOCOLATE_COURSE,
  "bvc-taster-wine": BVC_SOMMELIER_WINE_COURSE,
};

function lessonBody(courseSlug: string, lessonSlug: string): string {
  const lesson = COURSES[courseSlug]?.lessons.find((l) => l.slug === lessonSlug);
  expect(lesson, `${courseSlug}/${lessonSlug}`).toBeDefined();
  return lesson!.body ?? "";
}

describe("the four subjects BAM chose (plan 107 questions 7 and 10)", () => {
  it("are Anything else, Coffee, Chocolate and Wine, and only Wine is age-gated, at 21", () => {
    expect(JOURNAL_SUBJECTS.map((s) => s.id)).toEqual(["anything", "coffee", "chocolate", "wine"]);
    expect(JOURNAL_SUBJECTS.filter((s) => s.minAge).map((s) => [s.id, s.minAge])).toEqual([["wine", 21]]);
  });

  it("show Wine only to a reader known to be 21 or older", () => {
    expect(journalSubjectsFor(null).map((s) => s.id)).not.toContain("wine");
    expect(journalSubjectsFor(20).map((s) => s.id)).not.toContain("wine");
    expect(journalSubjectsFor(21).map((s) => s.id)).toContain("wine");
  });

  it("each name a course and a lesson that exist, with the lesson's own title", () => {
    for (const s of JOURNAL_SUBJECTS) {
      const course = COURSES[s.course.slug];
      expect(course, s.course.slug).toBeDefined();
      expect(course!.title).toBe(s.course.title);
      const lesson = course!.lessons.find((l) => l.slug === s.lesson.slug);
      expect(lesson?.title, s.lesson.slug).toBe(s.lesson.title);
    }
  });
});

describe("each grid is the lesson's grid, in the lesson's order", () => {
  it("Anything else: How to Taste Anything lesson 10's seven steps", () => {
    const body = lessonBody("bvc-taster-how-to-taste", "taste-grid-note-and-triangle");
    const steps = journalSubject("anything").steps;
    expect(steps.map((s) => s.label)).toEqual(["Look", "Sniff", "Taste", "Breathe out", "Feel", "Finish", "Conclude"]);
    let at = -1;
    for (const s of steps) {
      const i = body.indexOf(`| **${s.label}** |`);
      expect(i, s.label).toBeGreaterThan(at);
      at = i;
    }
  });

  it("Coffee: the descriptive form's sections from lesson 6, then the 1-to-9 impression of quality", () => {
    const body = lessonBody("bvc-taster-coffee", "coffee-scoring-the-cup");
    const sections = ["Fragrance", "Aroma", "Flavor", "Aftertaste", "Acidity", "Sweetness", "Mouthfeel"];
    expect(journalSubject("coffee").steps.slice(0, 7).map((s) => s.label)).toEqual(sections);
    for (const s of sections) expect(body).toContain(`| **${s}** |`);
    for (const box of ["Metallic", "Rough", "Oily", "Smooth", "Mouth-Drying"]) expect(body).toContain(`*${box}*`);
    expect(body).toContain("**two main tastes**");
    expect(body).toMatch(/from 1 \("Extremely low"\) through 5 \("Neither high nor low"\) to 9 \("Extremely high"\)/);
  });

  it("Chocolate: lesson 3's six stages, in order", () => {
    const body = lessonBody("bvc-taster-chocolate", "choc-the-grid");
    const stages = ["Appearance", "Snap", "Aroma", "Melt", "Flavor and structure", "Finish"];
    expect(journalSubject("chocolate").steps.slice(0, 6).map((s) => s.label)).toEqual(stages);
    stages.forEach((s, i) => expect(body).toContain(`**${i + 1}. ${s}.**`));
  });

  it("Wine: lesson 5's blank, line by line, with its scales", () => {
    const body = lessonBody("bvc-taster-wine", "somm-the-grid");
    const lines = ["Sight", "Nose", "Sweetness", "Acidity", "Tannin", "Alcohol", "Body", "Finish", "Conclusion"];
    expect(journalSubject("wine").steps.map((s) => s.label)).toEqual(lines);
    for (const l of lines) expect(body).toContain(`| ${l} |`);
    expect(body).toContain("| Acidity | Low, medium minus, medium, medium plus, high |");
    expect(body).toContain("| Sweetness | Dry, off dry, medium, sweet |");
  });
});

describe("the flights the ebook prints", () => {
  it("come from each course, numbered as the course numbers them", () => {
    expect(HOW_TO_TASTE_FLIGHTS.map((f) => f.n)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(COFFEE_FLIGHTS.map((f) => f.n)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(CHOCOLATE_FLIGHTS.map((f) => f.n)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(WINE_FLIGHTS.map((f) => f.n)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });
});

describe("the journal's own copy", () => {
  const text = journalText();

  it("has no em or en dashes and no AI-tell phrases (rubric gate D4)", () => {
    for (const t of text) {
      expect(t).not.toMatch(/[\u2013\u2014]/);
      const lower = t.toLowerCase();
      for (const phrase of [...HIGH, ...MED, ...LOW]) {
        const re = new RegExp(`(?<![a-z])${phrase.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![a-z])`);
        expect(re.test(lower), `"${phrase}" in "${t}"`).toBe(false);
      }
    }
  });

  it("never mentions money, membership or a co-op beyond the price the taster paid", () => {
    for (const t of text) expect(t).not.toMatch(/\$|membership|co-?op\b|cooperative/i);
  });

  it("opens and closes every entry the same way, whatever the subject", () => {
    expect(ENTRY_HEADER.map((f) => f.key)).toEqual(["date", "place", "product", "maker", "origin", "price", "flight", "code"]);
    expect(ENTRY_FOOTER.map((f) => f.key)).toEqual(["buyAgain", "notes"]);
  });

  it("keeps description apart from judgment: every grid ends with a description, then a score", () => {
    for (const s of JOURNAL_SUBJECTS) {
      const last = s.steps[s.steps.length - 1]!;
      const kinds = last.fields.map((f) => f.kind);
      expect(kinds[0], s.id).toBe("text");
      expect(kinds[kinds.length - 1], s.id).toBe("scale");
    }
  });
});

import { describe, expect, it } from "vitest";
import { glossaryProblems, glossaryRows } from "../scripts/lib/authored-glossary";

const lessons = [{ slug: "a", title: "A" }, { slug: "b", title: "B" }];

describe("authored course glossary (rubric D2a)", () => {
  it("builds rows in order, linking lessons by slug", () => {
    const rows = glossaryRows(
      "c1",
      { lessons, glossary: [{ term: " The change ", definition: "What is different.", lessonSlug: "b" }, { term: "Beat", definition: "A unit." }] },
      new Map([["b", "lesson-b"]]),
    );
    expect(rows).toEqual([
      { courseId: "c1", lessonId: "lesson-b", term: "The change", phonetic: null, definition: "What is different.", sortOrder: 0 },
      { courseId: "c1", lessonId: null, term: "Beat", phonetic: null, definition: "A unit.", sortOrder: 1 },
    ]);
  });

  it("refuses a duplicate term, an empty definition and an unknown lesson", () => {
    const problems = glossaryProblems({
      lessons,
      glossary: [
        { term: "Turn", definition: "x" },
        { term: "turn", definition: "y" },
        { term: "Owner", definition: " " },
        { term: "Scene", definition: "z", lessonSlug: "nope" },
      ],
    });
    expect(problems).toHaveLength(3);
    expect(() => glossaryRows("c1", { lessons, glossary: [{ term: "Owner", definition: "" }] }, new Map())).toThrow(/no definition/);
  });

  it("is empty for a course with no glossary", () => {
    expect(glossaryRows("c1", { lessons }, new Map())).toEqual([]);
  });
});

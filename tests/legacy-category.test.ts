import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { planLegacyCategory, type LegacyCategoryState } from "../scripts/lib/legacy-category";
import { courseCategoryNames } from "@/lib/course-categories";

// The BVC Taster track label (scripts/seed-sommelier.ts, scripts/lib/legacy-category.ts). Production on
// 2026-12-08: two category rows, "BVC Sommelier" counting the three Taster courses and "BVC Taster"
// counting none, because a course's category is insert-only and the 2026-08-03 rename only changed the
// seeder's constant. These fail on the seeder as it was, which never touched the old name.

const LEGACY = "BVC Sommelier";
const CURRENT = "BVC Taster";

// The production state, as read on 2026-12-08.
const production: LegacyCategoryState = {
  categoryRows: [
    { id: "8a7e1de1-1e70-44bc-b8ff-6fbe51063243", name: "BVC Sommelier" },
    { id: "10230bec-b92c-4b1a-861f-eba6817f3788", name: "BVC Taster" },
    { id: "d157cae7-d1e4-4fb6-a780-760824991b2d", name: "Daily Rituals" },
  ],
  courses: [
    { id: "wine", category: LEGACY, additionalCategories: [] },
    { id: "coffee", category: LEGACY, additionalCategories: [] },
    { id: "chocolate", category: LEGACY, additionalCategories: [] },
  ],
};

/** What the home page's "Browse by track" shows: each category row with the courses it counts. */
function trackCards(state: LegacyCategoryState): string[] {
  return state.categoryRows.map((r) => {
    const n = state.courses.filter((c) => courseCategoryNames(c).includes(r.name)).length;
    return `${r.name} (${n})`;
  });
}

function apply(state: LegacyCategoryState): LegacyCategoryState {
  const plan = planLegacyCategory(state, LEGACY, CURRENT);
  const courses = state.courses.map((c) => ({
    ...c,
    category: plan.movePrimary.includes(c.id) ? CURRENT : c.category,
    additionalCategories: plan.rewriteAdditional.find((r) => r.id === c.id)?.additionalCategories ?? c.additionalCategories,
  }));
  const row = plan.categoryRow;
  const categoryRows =
    row.action === "delete"
      ? state.categoryRows.filter((r) => r.id !== row.id)
      : row.action === "rename"
        ? state.categoryRows.map((r) => (r.id === row.id ? { ...r, name: CURRENT } : r))
        : state.categoryRows;
  return { categoryRows, courses };
}

describe("planLegacyCategory: the Taster courses leave the old Sommelier track", () => {
  it("turns production's two cards into one Taster card counting the three courses", () => {
    expect(trackCards(production)).toEqual(["BVC Sommelier (3)", "BVC Taster (0)", "Daily Rituals (0)"]);
    expect(trackCards(apply(production))).toEqual(["BVC Taster (3)", "Daily Rituals (0)"]);
  });

  it("deletes the old row when a Taster row already exists", () => {
    expect(planLegacyCategory(production, LEGACY, CURRENT).categoryRow).toEqual({
      action: "delete",
      id: "8a7e1de1-1e70-44bc-b8ff-6fbe51063243",
    });
  });

  it("renames the old row when there is no Taster row yet, so the cards keep their place", () => {
    const state = { ...production, categoryRows: production.categoryRows.filter((r) => r.name !== CURRENT) };
    expect(planLegacyCategory(state, LEGACY, CURRENT).categoryRow).toEqual({
      action: "rename",
      id: "8a7e1de1-1e70-44bc-b8ff-6fbe51063243",
    });
    expect(trackCards(apply(state))).toEqual(["BVC Taster (3)", "Daily Rituals (0)"]);
  });

  it("is a no-op once done, so every later seed run changes nothing", () => {
    const done = apply(production);
    expect(planLegacyCategory(done, LEGACY, CURRENT)).toEqual({ movePrimary: [], rewriteAdditional: [], categoryRow: { action: "none" } });
  });

  it("never moves a course the owner filed somewhere else by hand", () => {
    const state = { ...production, courses: [{ id: "x", category: "Daily Rituals", additionalCategories: [] }] };
    expect(planLegacyCategory(state, LEGACY, CURRENT).movePrimary).toEqual([]);
  });

  it("moves an additional listing too, without leaving a duplicate or listing the primary twice", () => {
    const state = {
      ...production,
      courses: [
        { id: "a", category: "Daily Rituals", additionalCategories: [LEGACY] },
        { id: "b", category: "Daily Rituals", additionalCategories: [LEGACY, CURRENT] },
        { id: "c", category: LEGACY, additionalCategories: [CURRENT, "Daily Rituals"] },
      ],
    };
    const plan = planLegacyCategory(state, LEGACY, CURRENT);
    expect(plan.movePrimary).toEqual(["c"]);
    expect(plan.rewriteAdditional).toEqual([
      { id: "a", additionalCategories: [CURRENT] },
      { id: "b", additionalCategories: [CURRENT] },
      { id: "c", additionalCategories: ["Daily Rituals"] },
    ]);
  });
});

describe("the Taster seeder", () => {
  const src = readFileSync("scripts/seed-sommelier.ts", "utf-8");

  it("files the courses under BVC Taster and retires the old name before it seeds", () => {
    expect(src).toMatch(/const CATEGORY = "BVC Taster";/);
    expect(src).toMatch(/const SERIES_TITLE = "BVC Taster";/);
    const retire = src.indexOf("await retireLegacyCategory(bvc);");
    const insert = src.indexOf("insert(schema.courseCategories)");
    expect(retire).toBeGreaterThan(-1);
    expect(retire).toBeLessThan(insert);
  });

  it("never creates a BVC Sommelier track: the old name appears only as the constant it retires", () => {
    const code = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    expect(code.match(/"BVC Sommelier"/g) ?? []).toHaveLength(1);
    expect(code).toMatch(/const LEGACY_CATEGORY = "BVC Sommelier";/);
    expect(code).not.toMatch(/name:\s*LEGACY_CATEGORY/);
    expect(code).not.toMatch(/category:\s*LEGACY_CATEGORY/);
  });
});

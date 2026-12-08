// Retire a category a seeder used to create, moving its courses onto the name the seeder uses now.
// Pure (no db) so tests/legacy-category.test.ts runs offline; scripts/seed-sommelier.ts applies it.
//
// Why it exists. The BVC Taster series was renamed from "Sommelier" on 2026-08-03, and the seeder's
// CATEGORY constant changed with it. But a course's `category` is written on FIRST INSERT ONLY
// (seedAuthoredCourse: after that it is the owner's to edit), so the three courses kept
// "BVC Sommelier", and the seeder inserted a new, empty "BVC Taster" category row beside the old one.
// The Better Vice Club home page lists category rows as its "Browse by track" cards, so from
// 2026-08-03 to 2026-12-08 it showed "BVC Sommelier (3 courses)" and "BVC Taster (0 courses)"
// (production read, 2026-12-08). Nothing removed the old row because nothing knew the old name.
//
// The move is exactly an admin rename (src/db/queries/categories-admin.ts, renameCategory): only a
// course whose category is EXACTLY the legacy name moves, so a category the owner chose by hand is
// never touched; additional categories go through normalizeAdditionalCategories, the helper every
// writer of that list uses, so the move cannot leave a duplicate or list the primary twice.

import { normalizeAdditionalCategories } from "../../src/lib/course-categories";

export interface LegacyCategoryState {
  /** The school's course_categories rows. */
  categoryRows: { id: string; name: string }[];
  /** The school's courses that mention the legacy name as primary or additional category. */
  courses: { id: string; category: string | null; additionalCategories: string[] }[];
}

export interface LegacyCategoryPlan {
  /** Courses whose primary category moves from the legacy name to the current one. */
  movePrimary: string[];
  /** Courses whose additional-category list changes, with the list to write. */
  rewriteAdditional: { id: string; additionalCategories: string[] }[];
  /** The legacy category row: renamed when the current name has no row yet, deleted when it has. */
  categoryRow: { action: "rename"; id: string } | { action: "delete"; id: string } | { action: "none" };
}

export function planLegacyCategory(state: LegacyCategoryState, legacy: string, current: string): LegacyCategoryPlan {
  const movePrimary: string[] = [];
  const rewriteAdditional: LegacyCategoryPlan["rewriteAdditional"] = [];
  for (const c of state.courses) {
    const primary = c.category === legacy ? current : c.category;
    if (c.category === legacy) movePrimary.push(c.id);
    const next = normalizeAdditionalCategories(
      primary,
      c.additionalCategories.map((n) => (n === legacy ? current : n)),
    );
    const same = next.length === c.additionalCategories.length && next.every((n, i) => n === c.additionalCategories[i]);
    if (!same) rewriteAdditional.push({ id: c.id, additionalCategories: next });
  }
  const legacyRow = state.categoryRows.find((r) => r.name === legacy);
  const currentRow = state.categoryRows.find((r) => r.name === current);
  const categoryRow: LegacyCategoryPlan["categoryRow"] = !legacyRow
    ? { action: "none" }
    : currentRow
      ? { action: "delete", id: legacyRow.id }
      : { action: "rename", id: legacyRow.id };
  return { movePrimary, rewriteAdditional, categoryRow };
}

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { filterChipClass } from "@/lib/filter-chip";

/**
 * The chosen filter chip must LOOK chosen. BAM, 2026-12-05: on the catalog "its hard to see because
 * the pill looks like all others after being chosen". The cause was a chosen state that differed by
 * font weight alone. These tests hold the fix in place.
 */

const classes = (chosen: boolean) => filterChipClass(chosen).split(/\s+/).filter(Boolean);
/** Classes that apply at rest: none of the variants before the utility is a pointer or focus state. */
const STATE_VARIANTS = ["hover", "focus", "focus-visible", "active"];
const atRest = (list: string[]) =>
  list.filter((c) => !c.split(":").slice(0, -1).some((variant) => STATE_VARIANTS.includes(variant)));

describe("filterChipClass", () => {
  it("fills the chosen chip in light and in dark mode", () => {
    const chosen = classes(true);
    expect(chosen).toContain("bg-neutral-900");
    expect(chosen).toContain("text-white");
    expect(chosen).toContain("dark:bg-neutral-100");
    expect(chosen).toContain("dark:text-neutral-900");
  });

  it("leaves an idle chip unfilled at rest", () => {
    const idle = atRest(classes(false));
    expect(idle.some((c) => /(^|:)bg-/.test(c))).toBe(false);
  });

  it("separates chosen from idle by more than font weight", () => {
    const idle = new Set(classes(false));
    const onlyChosen = classes(true).filter((c) => !idle.has(c));
    expect(onlyChosen).toContain("font-semibold");
    expect(onlyChosen.filter((c) => c !== "font-semibold").length).toBeGreaterThanOrEqual(4);
  });

  it("uses a neutral fill, never the tenant accent, so contrast does not depend on a tenant's color", () => {
    expect(filterChipClass(true)).not.toMatch(/accent/);
    expect(filterChipClass(false)).not.toMatch(/accent/);
  });

  it("keeps a 44px touch target and a focus outline with its own color in both states", () => {
    for (const chosen of [true, false]) {
      const list = classes(chosen);
      expect(list).toContain("pointer-coarse:min-h-11");
      expect(list).toContain("focus-visible:outline-2");
      expect(list).toContain("focus-visible:outline-neutral-900");
      expect(list).toContain("dark:focus-visible:outline-neutral-100");
    }
  });
});

describe("the pages that show filter chips", () => {
  const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");
  const catalog = read("src/app/(tenant)/courses/page.tsx");
  const teacher = read("src/components/teacher-catalog.tsx");

  it("the catalog styles all three kinds of chip through the shared helper", () => {
    expect(catalog.match(/className=\{filterChipClass\(/g)?.length).toBe(3);
  });

  it("the catalog still announces the chosen chip and adds the check mark to each", () => {
    expect(catalog.match(/aria-current=\{/g)?.length).toBe(3);
    expect(catalog.match(/<ChosenMark \/>/g)?.length).toBe(3);
  });

  it("the teacher catalog's status chips use the helper, the mark and aria-pressed", () => {
    expect(teacher).toContain("filterChipClass(status === s)");
    expect(teacher).toContain("aria-pressed={status === s}");
    expect(teacher).toContain("<ChosenMark />");
  });

  it("neither page marks a chosen chip by font weight alone", () => {
    for (const source of [catalog, teacher]) {
      expect(source).not.toMatch(/\$\{chip\}[^`]*\? "font-semibold" : ""/);
    }
  });
});

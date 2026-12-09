import { describe, expect, it } from "vitest";
import { draftSet, orderSeries, suggestBadgeLabel, type DraftCourse } from "../scripts/lib/set-draft";
import type { AnySpecializationDef } from "@/lib/specializations";

// `pnpm set:draft` (follow-ups idea 1A, 2026-12-09): a set definition drafted from a series.
const course = (slug: string, over: Partial<DraftCourse> = {}): DraftCourse => ({
  slug,
  title: slug.toUpperCase(),
  school: "learn-witus",
  seriesTitle: "From Wool to Wear",
  seriesPosition: null,
  seriesTrack: null,
  visibility: null,
  ...over,
});

describe("set:draft", () => {
  it("orders the legs start, steps, tracks, capstone, whatever order the registry gave", () => {
    const got = orderSeries([
      course("cap", { seriesPosition: "99" }),
      course("two", { seriesPosition: "02" }),
      course("start", { seriesPosition: "00" }),
      course("one", { seriesPosition: "01" }),
    ]).map((c) => c.slug);
    expect(got).toEqual(["start", "one", "two", "cap"]);
  });

  it("drafts a paste-ready definition with the series title and a short badge label", () => {
    const { snippet, warnings } = draftSet(
      "wool-to-wear",
      [course("b", { seriesPosition: "01" }), course("a", { seriesPosition: "00" }), course("c", { seriesPosition: "02" })],
      [],
    );
    expect(snippet).toContain('slug: "wool-to-wear",');
    expect(snippet).toContain('title: "From Wool to Wear",');
    expect(snippet.indexOf('courseSlug: "a"')).toBeLessThan(snippet.indexOf('courseSlug: "b"'));
    expect(snippet).toContain('badge: { icon: "PICK AN EMOJI", label: "Wool to Wear" }');
    // Only the always-present reminder to fill in the emoji.
    expect(warnings).toHaveLength(1);
  });

  it("never reuses a live set's slug, and says when a set already covers the same courses", () => {
    const existing: AnySpecializationDef[] = [
      {
        slug: "wool-to-wear",
        title: "From Wool to Wear",
        description: "x",
        legs: [
          { label: "A", courseSlug: "a" },
          { label: "B", courseSlug: "b" },
          { label: "C", courseSlug: "c" },
        ],
      },
    ];
    const { snippet, warnings } = draftSet(
      "wool-to-wear",
      [course("a", { seriesPosition: "00" }), course("b", { seriesPosition: "01" }), course("c", { seriesPosition: "02" }), course("d", { seriesPosition: "03" })],
      existing,
    );
    expect(snippet).toContain('slug: "wool-to-wear-all-4",');
    expect(warnings.join("\n")).toMatch(/Add, never rewrite/);
    expect(warnings.join("\n")).not.toMatch(/already covers exactly/);
  });

  it("warns on too few courses, a private leg, tracks and two schools", () => {
    const w = draftSet(
      "s",
      [
        course("a", { seriesPosition: "00", visibility: "private" }),
        course("b", { seriesPosition: "TRU1", seriesTrack: "True", school: "elementary-mba" }),
      ],
      [],
    ).warnings.join("\n");
    expect(w).toMatch(/2 registered courses; a set needs 3 or more/);
    expect(w).toMatch(/Private course \(a\)/);
    expect(w).toMatch(/forks into tracks \(b\)/);
    expect(w).toMatch(/more than one school/);
  });

  it("keeps a badge label to about 16 characters on a word boundary", () => {
    expect(suggestBadgeLabel("From Fiber to Fabric")).toBe("Fiber to Fabric");
    expect(suggestBadgeLabel("The Calorie Loop")).toBe("Calorie Loop");
    expect(suggestBadgeLabel("Documentary and Public History").length).toBeLessThanOrEqual(16);
  });
});

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  AGE_GATE_MIN_AGES,
  ageGateBadge,
  confirmedAgeFromCookie,
  isAgeGateMinAge,
  meetsAgeGate,
  nextConsentValue,
  toAgeGateMinAge,
} from "@/lib/age-gate-rules";

// BAM, 2026-12-14: a minimum age per course (plans/bugs/2026-12-14-age-gate-says-18-for-21-plus-courses.md).
// Before this, the only gate said "18 or older" while the series page badged every gated course "21+",
// and one consent cookie let an 18-year-old into a Taster that has its learner buy and taste wine.

describe("the minimum ages a gate can ask for", () => {
  it("is 18 or 21, nothing else", () => {
    expect([...AGE_GATE_MIN_AGES]).toEqual([18, 21]);
    expect(isAgeGateMinAge(18)).toBe(true);
    expect(isAgeGateMinAge(21)).toBe(true);
    expect(isAgeGateMinAge(19)).toBe(false);
    expect(isAgeGateMinAge("21")).toBe(false);
  });

  it("reads a missing column as 18 and an unexpected one as the strictest, 21", () => {
    expect(toAgeGateMinAge(null)).toBe(18);
    expect(toAgeGateMinAge(undefined)).toBe(18);
    expect(toAgeGateMinAge(18)).toBe(18);
    expect(toAgeGateMinAge(21)).toBe(21);
    expect(toAgeGateMinAge(25)).toBe(21);
  });

  it("badges a course with the age its gate actually asks for", () => {
    expect(ageGateBadge(18)).toBe("18+");
    expect(ageGateBadge(21)).toBe("21+");
  });
});

describe("the consent cookie", () => {
  it("still honors a cookie written before the minimum age existed, as 18", () => {
    expect(confirmedAgeFromCookie("1")).toBe(18);
    expect(meetsAgeGate("1", 18)).toBe(true);
    expect(meetsAgeGate("1", 21)).toBe(false);
  });

  it("lets a 21 confirmation through both gates and an 18 confirmation through only the 18 gate", () => {
    expect(meetsAgeGate("21", 21)).toBe(true);
    expect(meetsAgeGate("21", 18)).toBe(true);
    expect(meetsAgeGate("18", 18)).toBe(true);
    expect(meetsAgeGate("18", 21)).toBe(false);
  });

  it("lets nothing through without a readable cookie", () => {
    for (const value of [undefined, null, "", "0", "yes", "20"]) {
      expect(meetsAgeGate(value, 18)).toBe(false);
    }
  });

  it("records the highest age confirmed, so confirming 18 later never lowers a 21", () => {
    expect(nextConsentValue(undefined, 18)).toBe("18");
    expect(nextConsentValue(undefined, 21)).toBe("21");
    expect(nextConsentValue("1", 21)).toBe("21");
    expect(nextConsentValue("18", 21)).toBe("21");
    expect(nextConsentValue("21", 18)).toBe("21");
  });
});

describe("the Tasters that have a learner buy and taste alcohol", () => {
  const seed = readFileSync(join(process.cwd(), "scripts/seed-sommelier.ts"), "utf8");

  it("gate at 21 wherever the seed turns the gate on", () => {
    const calls = seed.split("await seedAuthoredCourse(").slice(1);
    const gated = calls.filter((c) => /requiresAgeGate:\s*true/.test(c));
    expect(gated.length).toBeGreaterThan(0);
    for (const call of gated) {
      const slug = call.match(/slug:\s*"([^"]+)"/)?.[1];
      expect({ slug, age21: /ageGateMinAge:\s*21\b/.test(call) }).toEqual({ slug, age21: true });
    }
  });
});

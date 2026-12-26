import { describe, expect, it } from "vitest";
import {
  MAX_VETTING_REASON,
  VETTING_RECORD_SINCE,
  describeVettingRecord,
  normalizeVettingReason,
  vettingChange,
} from "@/lib/vetting-changes";

// The vetting record's pure rules (src/lib/vetting-changes.ts; BAM, 2026-12-25).
describe("vettingChange", () => {
  const a = new Date("2026-08-18T18:42:10Z");
  const b = new Date("2026-12-25T00:00:00Z");
  it("names a real change", () => {
    expect(vettingChange(null, a)).toBe("vetted");
    expect(vettingChange(a, null)).toBe("unvetted");
  });
  it("is null when nothing changed, including a re-vet that keeps or moves the date", () => {
    expect(vettingChange(null, null)).toBeNull();
    expect(vettingChange(a, a)).toBeNull();
    expect(vettingChange(a, b)).toBeNull();
  });
});

describe("normalizeVettingReason", () => {
  it("trims, empties to null and cuts long input", () => {
    expect(normalizeVettingReason("  Read every lesson  ")).toBe("Read every lesson");
    expect(normalizeVettingReason("   ")).toBeNull();
    expect(normalizeVettingReason(undefined)).toBeNull();
    expect(normalizeVettingReason("x".repeat(MAX_VETTING_REASON + 50))).toHaveLength(MAX_VETTING_REASON);
  });
});

describe("describeVettingRecord", () => {
  const stamp = new Date("2026-08-18T18:42:10Z");
  it("explains an old stamp with no record instead of leaving it unexplained", () => {
    expect(describeVettingRecord(stamp, null)).toBe(
      `Vetted on 2026-08-18. Who vetted it was not recorded: vetting changes are recorded from ${VETTING_RECORD_SINCE}.`,
    );
  });
  it("says nothing for a course that was never vetted", () => {
    expect(describeVettingRecord(null, null)).toBeNull();
  });
  it("names the person, their role and the reason", () => {
    expect(
      describeVettingRecord(null, {
        toVettedAt: null,
        createdAt: new Date("2026-12-25T15:00:00Z"),
        actorRole: "platform_owner",
        actorName: "Anthony McDonald",
        reason: "To be rebuilt first",
      }),
    ).toBe("Marked unvetted on 2026-12-25 by Anthony McDonald (platform owner): To be rebuilt first");
  });
  it("names code by its role when no person clicked", () => {
    expect(
      describeVettingRecord(null, { toVettedAt: null, createdAt: new Date("2026-12-26T00:00:00Z"), actorRole: "migration", actorName: null, reason: null }),
    ).toBe("Marked unvetted on 2026-12-26 by the database migration.");
  });
});

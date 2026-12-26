import { describe, expect, it } from "vitest";
import { arrivedForFeedback, feedbackShareBlocker, feedbackSharePath } from "@/lib/feedback-share";

// Share for feedback (src/lib/feedback-share.ts; BAM, 2026-12-25). The link is offered only for a course a stranger
// can already read, so the note it shows never points at a locked door.
const live = {
  visibility: "public",
  isPublished: true,
  publishHoldReason: null,
  vettedAt: new Date("2026-12-25T00:00:00Z"),
  allowUnvettedPublic: false,
  archivedAt: null,
  ownerOnly: false,
  priceType: "free",
  price: "0",
} as const;

describe("feedbackShareBlocker", () => {
  it("allows a public, published, vetted, free course", () => {
    expect(feedbackShareBlocker(live)).toBeNull();
  });
  it("allows an unvetted course the owner opened while unvetted", () => {
    expect(feedbackShareBlocker({ ...live, vettedAt: null, allowUnvettedPublic: true })).toBeNull();
  });
  it("refuses an unvetted course and points at review invites", () => {
    expect(feedbackShareBlocker({ ...live, vettedAt: null })).toMatch(/not vetted.*review invite/i);
  });
  it("refuses private, unpublished, held, archived, owner-only and paid courses", () => {
    expect(feedbackShareBlocker({ ...live, visibility: "private" })).toMatch(/not public/);
    expect(feedbackShareBlocker({ ...live, isPublished: false })).toMatch(/not public/);
    expect(feedbackShareBlocker({ ...live, publishHoldReason: "Held for its rebuild" })).toMatch(/on hold/);
    expect(feedbackShareBlocker({ ...live, archivedAt: new Date() })).toMatch(/archived/);
    expect(feedbackShareBlocker({ ...live, ownerOnly: true })).toMatch(/owner only/);
    expect(feedbackShareBlocker({ ...live, priceType: "one_time", price: "25.00" })).toMatch(/paid/);
  });
});

describe("feedbackSharePath and arrivedForFeedback", () => {
  it("marks the course page, keeping any query it already has", () => {
    expect(feedbackSharePath("/bam/monodrama-writing")).toBe("/bam/monodrama-writing?feedback=1");
    expect(feedbackSharePath("/course/abc?x=1")).toBe("/course/abc?x=1&feedback=1");
  });
  it("reads only the exact marker", () => {
    expect(arrivedForFeedback("1")).toBe(true);
    expect(arrivedForFeedback(["1", "0"])).toBe(true);
    expect(arrivedForFeedback("yes")).toBe(false);
    expect(arrivedForFeedback(undefined)).toBe(false);
  });
});

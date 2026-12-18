import { describe, expect, it } from "vitest";
import { holdForbidsReview, PRE_METHOD_HOLD_PREFIX } from "@/lib/course-holds";
import {
  OFFER_ANCHOR,
  REVIEWER_NEEDED,
  REVIEW_PAGE_DESCRIPTION,
  REVIEW_PAGE_TITLE,
  groupReviewRows,
  isAwaitingReview,
  reviewOfferHref,
  reviewPageEnabled,
  reviewerNeeded,
  type ReviewCandidate,
  type ReviewRow,
} from "@/lib/review-page";
import { BVC_EPISODES, holdReasonFor, preMethodHoldReason } from "../scripts/lib/bvc-episodes";

// The volunteer reviewer page's rule (plan 107 section 2). The DB half, tenant scoping, is
// tests/isolation/review-page.db.test.ts.

const WAITING: ReviewCandidate = {
  isPublished: true,
  visibility: "public",
  archivedAt: null,
  ownerOnly: false,
  vettedAt: null,
  allowUnvettedPublic: false,
  publishHoldReason: null,
};

describe("isAwaitingReview", () => {
  it("lists a published, public, unvetted course", () => {
    expect(isAwaitingReview(WAITING)).toBe(true);
  });

  it("lists a course held for a reviewer, since a reviewer is what it waits on", () => {
    expect(isAwaitingReview({ ...WAITING, publishHoldReason: "Held until a licensed land surveyor has read it." })).toBe(
      true,
    );
  });

  it("leaves out every course the offer form would refuse, and every course public lists hide", () => {
    expect(isAwaitingReview({ ...WAITING, isPublished: false })).toBe(false);
    expect(isAwaitingReview({ ...WAITING, visibility: "private" })).toBe(false);
    expect(isAwaitingReview({ ...WAITING, vettedAt: new Date() })).toBe(false);
    expect(isAwaitingReview({ ...WAITING, allowUnvettedPublic: true })).toBe(false);
    expect(isAwaitingReview({ ...WAITING, archivedAt: new Date() })).toBe(false);
    expect(isAwaitingReview({ ...WAITING, ownerOnly: true })).toBe(false);
  });

  it("leaves out a pre-method edition, whose hold says not to vet it", () => {
    expect(isAwaitingReview({ ...WAITING, publishHoldReason: preMethodHoldReason("BVC-1") })).toBe(false);
  });
});

describe("the pre-method hold", () => {
  it("every BVC episode's hold, club copy and white-label copy, is one the page leaves out", () => {
    for (const reg of BVC_EPISODES) {
      expect(holdForbidsReview(holdReasonFor(reg))).toBe(true);
      expect(holdForbidsReview(holdReasonFor(reg, { whiteLabel: true }))).toBe(true);
    }
  });

  it("keeps its wording: the prefix is the start of the text the seeders write", () => {
    expect(preMethodHoldReason(null).startsWith(`${PRE_METHOD_HOLD_PREFIX} (plan 101). `)).toBe(true);
    expect(preMethodHoldReason("BVC-2").startsWith(`${PRE_METHOD_HOLD_PREFIX} (plan 101, wave BVC-2). `)).toBe(true);
  });

  it("does not catch other holds", () => {
    expect(holdForbidsReview(null)).toBe(false);
    expect(holdForbidsReview("New course built to the method. Held while it is read through; not yet vetted.")).toBe(
      false,
    );
  });
});

describe("public copy", () => {
  const PUBLIC_TEXT = [REVIEW_PAGE_TITLE, REVIEW_PAGE_DESCRIPTION, ...Object.values(REVIEWER_NEEDED)];

  it("never mentions money, membership or a co-op", () => {
    for (const text of PUBLIC_TEXT) {
      expect(text).not.toMatch(/\$|\bpaid\b|\bpay(ment)?\b|membership|co-?op\b|cooperative/i);
    }
  });

  it("never carries an editor's note: no owner's name, plan number, research tier or QR marker", () => {
    for (const text of PUBLIC_TEXT) {
      expect(text).not.toMatch(/\bBAM\b|\bplan \d|research tier|\bQR\b|to be named/i);
    }
  });

  it("has no em or en dashes, and every reviewer line is a sentence", () => {
    for (const text of PUBLIC_TEXT) expect(text).not.toMatch(/[\u2013\u2014]/);
    for (const line of Object.values(REVIEWER_NEEDED)) expect(line).toMatch(/^[A-Z].*\.$/);
  });

  it("looks up a reviewer line by course slug", () => {
    expect(reviewerNeeded("manure-and-compost")).toBe("A Master Gardener or an extension educator.");
    expect(reviewerNeeded("not-a-course")).toBeNull();
    expect(reviewerNeeded(null)).toBeNull();
  });
});

describe("page helpers", () => {
  it("is on for every school unless switched off", () => {
    expect(reviewPageEnabled({})).toBe(true);
    expect(reviewPageEnabled({ reviewPage: true })).toBe(true);
    expect(reviewPageEnabled({ reviewPage: false })).toBe(false);
  });

  it("links each row to the course's own offer form", () => {
    expect(reviewOfferHref("/bam/coffee")).toBe(`/bam/coffee#${OFFER_ANCHOR}`);
  });

  it("groups by category A to Z, uncategorized last, titles A to Z inside", () => {
    const row = (title: string, category: string | null): ReviewRow => ({
      id: title,
      title,
      description: null,
      category,
      href: `/x/${title}`,
      reviewerNeeded: null,
    });
    const groups = groupReviewRows([
      row("Zinc", "Science"),
      row("Loose", null),
      row("Apple", "Science"),
      row("Brass", "Arts"),
    ]);
    expect(groups.map((g) => g.category)).toEqual(["Arts", "Science", "Other courses"]);
    expect(groups[1]!.rows.map((r) => r.title)).toEqual(["Apple", "Zinc"]);
  });
});

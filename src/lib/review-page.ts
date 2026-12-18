// The volunteer reviewer page, /review ("Help review a course"), plan 107 section 2. PURE: no db, no env,
// so the page, the scoped query and the tests share one definition of "waiting for review".
//
// WHAT THE PAGE IS. A school's own list of courses that are published but not yet vetted ("Coming soon"),
// each linking to the course's own Coming soon page, where the offer form already lives
// (src/components/course-interest-form.tsx). The page adds no form, no table and no list of requests: a
// volunteer's offer goes through the existing form and lands on the instructor's existing panel, so the
// no-inbox rule is untouched.
//
// NO MONEY, NO MEMBERSHIP. The page asks for reviewers and says what reviewing involves. It never mentions
// payment, a membership or a co-op.

import type { TenantFlags } from "@/db/schema/tenancy";
import { holdForbidsReview } from "@/lib/course-holds";
import { isVettingLocked } from "@/lib/vetting";

export const REVIEW_PAGE_PATH = "/review";
export const REVIEW_PAGE_TITLE = "Help review a course";
export const REVIEW_PAGE_DESCRIPTION =
  "Courses waiting for review before they open. Read one course early, check its claims against the sources it cites, and send the instructor your notes.";

/** The anchor on a Coming soon page's offer panel. A link carrying it opens the panel with "vet it" picked. */
export const OFFER_ANCHOR = "offer-to-review";

/** On for every school unless its admin turned it off (Admin, Brand settings). */
export function reviewPageEnabled(flags: Pick<TenantFlags, "reviewPage">): boolean {
  return flags.reviewPage !== false;
}

/** The fields "waiting for review" is decided on. */
export interface ReviewCandidate {
  isPublished: boolean;
  visibility: string;
  archivedAt: Date | null;
  ownerOnly: boolean;
  vettedAt: Date | null;
  allowUnvettedPublic: boolean;
  publishHoldReason: string | null;
}

/**
 * Is this course waiting for review, and may the public be asked to review it?
 *
 * The first five tests are exactly the ones POST /api/course-interest applies before it accepts an offer
 * (published, not private, content closed for lack of vetting), plus the two that keep a course out of
 * every public list (archived, owner only). A course this lists is therefore always one whose offer form
 * works. The last test leaves out an edition whose hold says not to vet it (src/lib/course-holds.ts).
 */
export function isAwaitingReview(c: ReviewCandidate): boolean {
  if (!c.isPublished) return false;
  if (c.visibility === "private") return false;
  if (c.archivedAt != null) return false;
  if (c.ownerOnly) return false;
  if (!isVettingLocked(c)) return false;
  return !holdForbidsReview(c.publishHoldReason);
}

/**
 * Who a course needs, written for the public (plan 107 question 3: "may a row say what kind of reviewer a
 * course needs"; BAM, 2026-12-17: "go with recommendation").
 *
 * WHY A COMMITTED MAP AND NOT THE HOLD'S TEXT. A hold is an editor's note: it names the owner, people being
 * contacted, plan numbers and research tiers, so it never appears on a public page. Each line below is the
 * reviewer that course's hold asks for, rewritten for a visitor. Keyed by course slug, because a course
 * copied to another school needs the same reviewer. Delete a line when the course is vetted; add one when
 * a hold names a reviewer the school is still looking for (a hold that names someone already found gets no
 * line).
 */
export const REVIEWER_NEEDED: Readonly<Record<string, string>> = {
  "arena-transmission": "A broadcast network engineer, or a league or truck engineer in charge.",
  "cables-and-connectors": "A broadcast engineer, and a stage electrician for the power section.",
  "cinema-look-camera-rig": "A broadcast engineer in charge, or an RF and camera specialist.",
  "light-on-set": "A licensed electrician or a stage lighting professional.",
  "manure-and-compost": "A Master Gardener or an extension educator.",
  "map-and-compass": "A search-and-rescue member, or a wilderness or land-navigation instructor.",
  "raising-animals-for-yarn": "A shepherd or fiber farmer, for the lessons on keeping the animals.",
  "reading-a-land-description":
    "A licensed land surveyor, and a Native reviewer for the three lessons on how the survey grid followed treaty cessions.",
  "renting-out-production-gear":
    "A rental house owner, with an attorney, an insurance agent and a CPA or enrolled agent for the lessons on contracts, insurance and taxes.",
  "sideline-systems":
    "A tracking or replay systems technician, and a certified athletic trainer for the medical-review section.",
  "sound-craft": "Someone qualified to check the hearing-safety lessons and the build lists.",
  "stage-and-broadcast-rigging": "A qualified rigger, for example one certified by ETCP.",
  "surveying-how-land-gets-measured": "A licensed land surveyor.",
  "the-show-crew":
    "A sports broadcast crew member who has worked as an A1, a V1, a replay operator or a technical director.",
};

export function reviewerNeeded(slug: string | null | undefined): string | null {
  return slug ? (REVIEWER_NEEDED[slug] ?? null) : null;
}

/** One row on the page: what a visitor sees, and nothing a closed course must keep to itself. */
export interface ReviewRow {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  /** The course's own page, /{username}/{slug} or /course/{id}. */
  href: string;
  reviewerNeeded: string | null;
}

/** The link a row's button follows: the Coming soon page, opened at the offer form with "vet it" picked. */
export function reviewOfferHref(coursePath: string): string {
  return `${coursePath}#${OFFER_ANCHOR}`;
}

export interface ReviewGroup {
  category: string;
  rows: ReviewRow[];
}

/** Rows grouped by category, categories A to Z with uncategorized last, titles A to Z inside each. */
export function groupReviewRows(rows: readonly ReviewRow[], otherLabel = "Other courses"): ReviewGroup[] {
  const by = new Map<string, ReviewRow[]>();
  for (const r of rows) {
    const key = r.category?.trim() || otherLabel;
    const list = by.get(key);
    if (list) list.push(r);
    else by.set(key, [r]);
  }
  return [...by.entries()]
    .sort(([a], [b]) => (a === otherLabel ? 1 : b === otherLabel ? -1 : a.localeCompare(b)))
    .map(([category, list]) => ({
      category,
      rows: [...list].sort((x, y) => x.title.localeCompare(y.title)),
    }));
}

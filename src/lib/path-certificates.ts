// Path certificates: the stored record that a learner finished every course of a named set
// (plans/app-improvements/path-completion-badge-3-options.md, option C on option A; BAM,
// 2026-12-06: "public page and an email").
//
// WHERE A SET COMES FROM: only src/lib/specializations.ts. This file never defines a set of
// courses, and whether a set is earned is still computed there from course_completions. What is
// stored here is the EVENT of earning: who, which set, when, and the course list as it stood that
// day, with a token for the public page /verify/path/[token]. One rule file, one record of the
// earning, so the two cannot grow into rival credential systems.
//
// THE WRITTEN RULES for a stored award (a computed credential needs none of these; a stored one
// does, and they are decided here once):
//
// 1. A certificate is a record of the day it was earned. It is NOT withdrawn when a course in it
//    is later unpublished, archived, made private or cut from the set. The page keeps the course
//    titles as they stood (the `courses` snapshot) and links a course to its own certificate only
//    while that completion still exists in this school.
// 2. It is deleted with the account (user_id cascades) and with the school (tenant_id cascades).
//    Nothing else deletes it. There is no admin "revoke": a wrong award is a bug to fix in code
//    and data, not a button.
// 3. A set is never edited after someone has earned it (the add-never-rewrite rule in the rule
//    file). A larger version is a new slug and a new certificate; the old one stands.
// 4. A managed child earns it under the child's own account, as course certificates are. The
//    email goes to the signed-in adult, because a managed child's address is a placeholder.
// 5. A badge-faced set follows the school's gamification dose: on "off" it is neither shown nor
//    minted. A certificate minted before a school turned the dose off still verifies, without its
//    emoji.
// 6. One email, on the day it is earned, from the completion route. The backfill mints without
//    email, and nothing lists certificates as a feed: they show on the dashboard rows that
//    already exist (the no-inbox rule).
//
// HONESTY, as in the rule file: an internal record of this site, never an external
// certification or a license. The page and the email both say so.

import type { GamificationDose, SpecializationBadge, SpecializationStatus } from "./specializations";

/** One course of the set, as it stood on the day the certificate was minted. */
export interface PathCertificateCourse {
  slug: string;
  /** The leg's label in the rule file ("Making String", or "core" for a triple). */
  label: string;
  /** The course title on that day. */
  title: string;
  /** ISO timestamp of the learner's completion of this course. */
  completedAt: string;
}

/** The course list to store: every leg, in the rule file's order. Only call on an earned set. */
export function certificateSnapshot(status: SpecializationStatus): PathCertificateCourse[] {
  return status.courses.map((c) => ({
    slug: c.courseSlug,
    label: c.role,
    title: c.title,
    completedAt: (c.completedAt ?? status.earnedAt ?? new Date(0)).toISOString(),
  }));
}

/** The sets that are earned and have no stored certificate yet. Pure, so the rule is testable
 *  without a database: never mint an unearned set, never mint the same set twice. */
export function certificatesToMint(
  statuses: readonly SpecializationStatus[],
  alreadyMinted: ReadonlySet<string>,
): SpecializationStatus[] {
  return statuses.filter((s) => s.earned && s.earnedAt !== null && !alreadyMinted.has(s.slug));
}

/** The emoji a page may show for a stored certificate. A school on "off" shows none, even for a
 *  certificate minted while the dose was higher (rule 5 above). */
export function badgeForDose(
  badge: SpecializationBadge | null,
  dose: GamificationDose,
): SpecializationBadge | null {
  return dose === "off" ? null : badge;
}

/** "Making String, Knot-Tying and Crocheting": the course list in a sentence, for the email and
 *  the page description. American serial style without the Oxford comma, as the catalog writes. */
export function joinTitles(titles: readonly string[]): string {
  if (titles.length <= 1) return titles[0] ?? "";
  return `${titles.slice(0, -1).join(", ")} and ${titles[titles.length - 1]}`;
}

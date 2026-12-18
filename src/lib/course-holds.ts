// What a publish hold (courses.publish_hold_reason) means to a PUBLIC surface. PURE: no db, no env, so the
// review page, the BVC episode registry (scripts/lib/bvc-episodes.ts) and the tests share one definition.
//
// A hold's TEXT is an editor's note. It is shown to the course's editors on the course page and on /teach,
// and it is written for them: it names people, open contacts, plan numbers and research tiers. So no public
// page ever renders a hold's text. Public pages ask a narrower question, answered here: does this hold
// say the course must NOT be reviewed as it stands?

/**
 * The opening every pre-method hold carries (scripts/lib/bvc-episodes.ts `preMethodHoldReason`, which builds
 * its text from this constant). Those holds read "Do not vet or publish this edition: the edition rebuilt from
 * an approved sources packet replaces it", so a page recruiting reviewers must leave the course out: a
 * volunteer's time would go into checking text that is about to be replaced.
 */
export const PRE_METHOD_HOLD_PREFIX = "Pre-method edition, held for its rebuild";

/** True when the hold says this edition must not be reviewed (today: the pre-method holds). */
export function holdForbidsReview(reason: string | null | undefined): boolean {
  return typeof reason === "string" && reason.trimStart().startsWith(PRE_METHOD_HOLD_PREFIX);
}

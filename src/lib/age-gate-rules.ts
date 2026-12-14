/**
 * The ages an age gate can ask a visitor to confirm, and how the consent cookie records them.
 *
 * A gated course asks for 18 or 21 (`courses.age_gate_min_age`). The school-wide gate
 * (`tenants.requires_age_gate`) always asks for 18. The consent cookie is one per school and holds
 * the HIGHEST age the visitor has confirmed there ("18" or "21"), so a 21 course asks again of
 * someone who confirmed only 18, and confirming 18 later never lowers a 21. A cookie written before
 * the minimum age existed holds "1", which meant "18 or older" and still does.
 *
 * Pure (no server-only import) so the client gate, the server pages and the tests share it.
 * BAM chose a minimum age per course on 2026-12-14 (plans/bugs/2026-12-14-age-gate-says-18-for-21-plus-courses.md).
 */

export const AGE_GATE_MIN_AGES = [18, 21] as const;
export type AgeGateMinAge = (typeof AGE_GATE_MIN_AGES)[number];

/** The age the school-wide gate asks for, and the default for a gated course. */
export const DEFAULT_AGE_GATE_MIN_AGE: AgeGateMinAge = 18;

export function isAgeGateMinAge(value: unknown): value is AgeGateMinAge {
  return typeof value === "number" && (AGE_GATE_MIN_AGES as readonly number[]).includes(value);
}

/** A stored column value as a minimum age. Anything unexpected falls back to the strictest, 21,
 *  because a gate that asks too much fails safe and one that asks too little does not. */
export function toAgeGateMinAge(value: unknown): AgeGateMinAge {
  if (value == null) return DEFAULT_AGE_GATE_MIN_AGE;
  return isAgeGateMinAge(value) ? value : 21;
}

/** The age a consent cookie value confirms, or null for no (or an unreadable) cookie. */
export function confirmedAgeFromCookie(value: string | undefined | null): AgeGateMinAge | null {
  if (value === "1" || value === "18") return 18;
  if (value === "21") return 21;
  return null;
}

/** Whether the cookie value lets a visitor through a gate that asks for `minAge`. */
export function meetsAgeGate(value: string | undefined | null, minAge: AgeGateMinAge): boolean {
  const confirmed = confirmedAgeFromCookie(value);
  return confirmed !== null && confirmed >= minAge;
}

/** The cookie value to store after the visitor confirms `minAge`: never lower than what it already holds. */
export function nextConsentValue(existing: string | undefined | null, minAge: AgeGateMinAge): string {
  const confirmed = confirmedAgeFromCookie(existing);
  return String(confirmed !== null && confirmed > minAge ? confirmed : minAge);
}

/** The short label for a gated course, as the series page's badge shows it. */
export function ageGateBadge(minAge: AgeGateMinAge): string {
  return `${minAge}+`;
}

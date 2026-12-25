// The vetting record (course_vetting_changes; BAM, 2026-12-25: record who vetted or unvetted a course, when and why).
// PURE (no db, no next/headers) so the rules are tested offline. The writes live in src/db/queries/course-vetting.ts.

/** The role a vetting change was made in. The first two are people; the last two are code acting on a decision. */
export type VettingActorRole = "platform_owner" | "brand_admin" | "seed" | "migration";

export const VETTING_ROLE_LABEL: Record<VettingActorRole, string> = {
  platform_owner: "platform owner",
  brand_admin: "school admin",
  seed: "seed script",
  migration: "database migration",
};

/** The day the record starts. A stamp older than this has no record of who set it. */
export const VETTING_RECORD_SINCE = "2026-12-25";

/** The longest reason kept. Longer input is cut, not refused: a reason is a note, never a gate. */
export const MAX_VETTING_REASON = 1000;

/**
 * Did vetted_at actually change? "vetted" for unvetted to vetted, "unvetted" for vetted to unvetted, null when it
 * did not (both unvetted, or both vetted: re-vetting keeps the first date, so it is not a change).
 */
export function vettingChange(from: Date | null, to: Date | null): "vetted" | "unvetted" | null {
  if (from == null && to != null) return "vetted";
  if (from != null && to == null) return "unvetted";
  return null;
}

/** A reason as stored: trimmed, cut to MAX_VETTING_REASON, and null when empty. */
export function normalizeVettingReason(reason: string | null | undefined): string | null {
  const r = (reason ?? "").trim().slice(0, MAX_VETTING_REASON).trim();
  return r ? r : null;
}

export function isVettingActorRole(role: string): role is VettingActorRole {
  return role in VETTING_ROLE_LABEL;
}

export interface VettingRecordLine {
  toVettedAt: Date | null;
  createdAt: Date;
  actorRole: string;
  actorName: string | null;
  reason: string | null;
}

const day = (d: Date) => d.toISOString().slice(0, 10);

/**
 * The one line the course workspace shows about who last changed the course's vetting. `last` is the newest
 * course_vetting_changes row, if any. A vetted course with no row was stamped before the record began, and the
 * line says so plainly rather than leaving the stamp unexplained (the Monodrama I question of 2026-12-22).
 * An unvetted course with no row returns null: it has never been vetted, so there is nothing to explain.
 */
export function describeVettingRecord(vettedAt: Date | null, last: VettingRecordLine | null): string | null {
  if (!last) {
    return vettedAt
      ? `Vetted on ${day(vettedAt)}. Who vetted it was not recorded: vetting changes are recorded from ${VETTING_RECORD_SINCE}.`
      : null;
  }
  const what = last.toVettedAt ? "Vetted" : "Marked unvetted";
  const role = isVettingActorRole(last.actorRole) ? VETTING_ROLE_LABEL[last.actorRole] : last.actorRole;
  const who = last.actorName?.trim() ? `${last.actorName.trim()} (${role})` : `the ${role}`;
  return `${what} on ${day(last.createdAt)} by ${who}${last.reason ? `: ${last.reason}` : "."}`;
}

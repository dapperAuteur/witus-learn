import { z } from "zod";

// The Field Log contact log: the shape the API accepts, and the follow-up rules the page and the
// project list share. Pure, so the rules are tested without a database. See the schema's comment for
// what this is not (messaging).

export const CONTACT_METHODS = [
  { v: "email", label: "Email" },
  { v: "phone", label: "Phone call" },
  { v: "visit", label: "Visit" },
  { v: "video-call", label: "Video call" },
  { v: "event", label: "Event" },
  { v: "social", label: "Social media" },
  { v: "other", label: "Other" },
] as const;

const METHOD_VALUES = CONTACT_METHODS.map((m) => m.v) as [string, ...string[]];

export function methodLabel(method: string): string {
  return CONTACT_METHODS.find((m) => m.v === method)?.label ?? "Contact";
}

export const CONTACT_NOTE_MAX = 2000;
export const CONTACT_NEXT_STEP_MAX = 300;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((v) => v || null);

export const ContactSchema = z
  .object({
    /** The browser's own id for the entry, so a resend after a lost connection is stored once. */
    id: z.uuid().optional(),
    method: z.enum(METHOD_VALUES),
    contactedOn: z.iso.date(),
    note: z.string().trim().min(1).max(CONTACT_NOTE_MAX),
    nextStep: optionalText(CONTACT_NEXT_STEP_MAX),
    followUpOn: z.iso.date().nullish().transform((v) => v ?? null),
    /** Logging this contact finishes the stop's earlier follow-ups. On unless the writer unticks it. */
    finishesFollowUps: z.boolean().default(true),
  })
  .refine((c) => !c.followUpOn || c.followUpOn >= c.contactedOn, "The follow-up date is before the contact");

export type ContactInput = z.infer<typeof ContactSchema>;

/** An edit: move the follow-up date, or mark it done (or not done). */
export const ContactPatchSchema = z
  .object({ followUpOn: z.iso.date(), followUpDone: z.boolean() })
  .partial()
  .refine((p) => Object.keys(p).length > 0, "Nothing to update");

// ── Dates ─────────────────────────────────────────────────────────────────────
// Every date here is a plain YYYY-MM-DD in the reader's own time zone, compared as text. A server clock
// runs on UTC, where "today" starts in the evening in Indiana, so due dates are judged in the browser.

/** A Date as YYYY-MM-DD in the local time zone. */
export function localDate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function parts(iso: string): [number, number, number] {
  const [y, m, d] = iso.split("-").map(Number);
  return [y, m - 1, d];
}

/** `iso` plus `days` days. Noon avoids the hour a daylight-saving change removes. */
export function addDays(iso: string, days: number): string {
  const [y, m, d] = parts(iso);
  return localDate(new Date(y, m, d + days, 12));
}

/** "Dec 22, 2026", from the date's own numbers, never shifted by a time zone. */
export function formatDay(iso: string): string {
  const [y, m, d] = parts(iso);
  return new Date(y, m, d, 12).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export type FollowUpState = "overdue" | "today" | "upcoming";

export function followUpState(followUpOn: string, today: string): FollowUpState {
  if (followUpOn < today) return "overdue";
  return followUpOn === today ? "today" : "upcoming";
}

export function followUpLabel(followUpOn: string, today: string): string {
  const state = followUpState(followUpOn, today);
  if (state === "today") return "Follow up today";
  return state === "overdue" ? `Follow-up was due ${formatDay(followUpOn)}` : `Follow up ${formatDay(followUpOn)}`;
}

/** Due today or earlier. */
export function countDue(dates: string[], today: string): number {
  return dates.filter((d) => d <= today).length;
}

// ── Entries ───────────────────────────────────────────────────────────────────

type Entry = { id: string; contactedOn: string; createdAt: Date | string; followUpOn: string | null; followUpDoneAt: Date | string | null };

/** Newest contact first; two on one day keep the order they were logged in, newest first. */
export function sortContacts<T extends Entry>(contacts: T[]): T[] {
  return [...contacts].sort(
    (a, b) => b.contactedOn.localeCompare(a.contactedOn) || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/** Entries whose follow-up is still to do, soonest first. */
export function openFollowUps<T extends Entry>(contacts: T[]): (T & { followUpOn: string })[] {
  return contacts
    .filter((c): c is T & { followUpOn: string } => c.followUpOn !== null && !c.followUpDoneAt)
    .sort((a, b) => a.followUpOn.localeCompare(b.followUpOn));
}

// "My Tasting Journal" in the app (plan 107 section 4): what an entry may hold, and how it reads back.
// PURE: no db, no env, no React. The pages, the API and the tests share it.
//
// The boxes are the journal layout's (src/lib/tasters-journal.ts), the same layout the printable ebook prints
// blank, so a learner who starts on paper finds the same boxes in the same order here. An entry stores one
// value per field key; validateJournalValues accepts only keys the subject's layout has, in the shape its kind
// asks for, and drops empty answers, so a half-filled entry saves and nothing invented does.

import type { TastingJournalValue } from "@/db/schema/tasting-journal";
import type { TenantFlags } from "@/db/schema/tenancy";
import {
  ENTRY_FOOTER,
  ENTRY_HEADER,
  FIVE_TASTES,
  JOURNAL_SUBJECTS,
  type JournalField,
  type JournalSubject,
  type JournalSubjectId,
} from "./tasters-journal";

export const JOURNAL_PATH = "/journal";
export const JOURNAL_TITLE = "My Tasting Journal";

/** The longest answer one line of a text box may hold. A box of N lines holds N times this. */
export const CHARS_PER_LINE = 280;

/** Whether this school shows the journal. Off unless an admin (or migration 0091, for BVC) turned it on. */
export function journalEnabled(flags: TenantFlags | null | undefined): boolean {
  return flags?.tastersJournal === true;
}

export function isJournalSubjectId(value: unknown): value is JournalSubjectId {
  return typeof value === "string" && JOURNAL_SUBJECTS.some((s) => s.id === value);
}

/** The subjects a visitor may see and write: Wine only once they have confirmed 21 on this school. */
export function visibleJournalSubjects(confirmed21: boolean): JournalSubject[] {
  return JOURNAL_SUBJECTS.filter((s) => s.minAge == null || confirmed21);
}

/** Whether a visitor may see or write entries on this subject. */
export function canUseJournalSubject(subject: JournalSubject, confirmed21: boolean): boolean {
  return subject.minAge == null || confirmed21;
}

/** Every box of an entry on this subject, in the order the page and the book show them. */
export function entryFields(subject: JournalSubject): JournalField[] {
  return [...ENTRY_HEADER, ...subject.steps.flatMap((s) => s.fields), ...ENTRY_FOOTER];
}

export type JournalValues = Record<string, TastingJournalValue>;

export type ValidationResult = { ok: true; values: JournalValues } | { ok: false; errors: string[] };

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** One field's answer: cleaned, empty, or an error saying what is wrong with it. */
type Cleaned = { kind: "empty" } | { kind: "ok"; value: TastingJournalValue } | { kind: "error"; error: string };

const EMPTY: Cleaned = { kind: "empty" };
const bad = (error: string): Cleaned => ({ kind: "error", error });
const ok = (value: TastingJournalValue): Cleaned => ({ kind: "ok", value });

function cleanValue(field: JournalField, raw: unknown): Cleaned {
  if (raw === undefined || raw === null || raw === "") return EMPTY;
  switch (field.kind) {
    case "text": {
      if (typeof raw !== "string") return bad(`${field.label}: expected text`);
      const text = raw.trim();
      if (!text) return EMPTY;
      if (field.key === "date" && !DATE_RE.test(text)) return bad(`${field.label}: expected a date`);
      if (text.length > field.lines * CHARS_PER_LINE) {
        return bad(`${field.label}: at most ${field.lines * CHARS_PER_LINE} characters`);
      }
      return ok(text);
    }
    case "scale": {
      const n = typeof raw === "string" ? Number(raw) : raw;
      if (typeof n !== "number" || !Number.isInteger(n) || n < field.min || n > field.max) {
        return bad(`${field.label}: a whole number from ${field.min} to ${field.max}`);
      }
      return ok(n);
    }
    case "choice": {
      if (typeof raw !== "object" || Array.isArray(raw)) return bad(`${field.label}: expected a choice`);
      const r = raw as { picked?: unknown; text?: unknown };
      const picked = Array.isArray(r.picked) ? r.picked : [];
      if (!picked.every((p) => typeof p === "string" && field.options.includes(p))) {
        return bad(`${field.label}: not one of its options`);
      }
      const unique = [...new Set(picked as string[])];
      if (!field.multiple && unique.length > 1) return bad(`${field.label}: pick one`);
      let text: string | undefined;
      if (r.text !== undefined && r.text !== null && r.text !== "") {
        if (!field.withText) return bad(`${field.label}: takes no note`);
        if (typeof r.text !== "string") return bad(`${field.label}: expected text`);
        text = r.text.trim() || undefined;
        if (text && text.length > CHARS_PER_LINE) return bad(`${field.withText}: at most ${CHARS_PER_LINE} characters`);
      }
      // Keep the options in the layout's order, whatever order they were clicked in.
      const ordered = field.options.filter((o) => unique.includes(o));
      if (!ordered.length && !text) return EMPTY;
      return ok(text ? { picked: ordered, text } : { picked: ordered });
    }
    case "tastes": {
      if (typeof raw !== "object" || Array.isArray(raw)) return bad(`${field.label}: expected the five tastes`);
      const out: Record<string, number> = {};
      for (const [taste, v] of Object.entries(raw as Record<string, unknown>)) {
        if (!(FIVE_TASTES as readonly string[]).includes(taste)) return bad(`${field.label}: unknown taste "${taste}"`);
        if (v === undefined || v === null || v === "") continue;
        const n = typeof v === "string" ? Number(v) : v;
        if (typeof n !== "number" || !Number.isInteger(n) || n < 0 || n > field.max) {
          return bad(`${field.label}: ${taste} is a whole number from 0 to ${field.max}`);
        }
        out[taste] = n;
      }
      return Object.keys(out).length ? ok(out) : EMPTY;
    }
  }
}

/** Check an entry's answers against its subject's layout. Unknown keys are refused, not dropped, so a
 *  client that drifts from the layout fails loudly instead of losing a learner's words. */
export function validateJournalValues(subject: JournalSubject, input: unknown): ValidationResult {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, errors: ["Expected the entry's boxes"] };
  }
  const fields = new Map(entryFields(subject).map((f) => [f.key, f]));
  const errors: string[] = [];
  const values: JournalValues = {};
  for (const [key, raw] of Object.entries(input as Record<string, unknown>)) {
    const field = fields.get(key);
    if (!field) {
      errors.push(`"${key}" is not a box on the ${subject.title} page`);
      continue;
    }
    const v = cleanValue(field, raw);
    if (v.kind === "error") errors.push(v.error);
    else if (v.kind === "ok") values[key] = v.value;
  }
  return errors.length ? { ok: false, errors } : { ok: true, values };
}

/** A photo link: https only, because the page renders it as a link and a link should be safe to follow. */
export function cleanPhotoUrl(raw: unknown): { ok: true; url: string | null } | { ok: false; error: string } {
  if (raw === undefined || raw === null || raw === "") return { ok: true, url: null };
  if (typeof raw !== "string") return { ok: false, error: "Photo link: expected a web address" };
  const s = raw.trim();
  if (!s) return { ok: true, url: null };
  try {
    const u = new URL(s);
    if (u.protocol !== "https:") return { ok: false, error: "Photo link: use an https:// address" };
    if (s.length > 2000) return { ok: false, error: "Photo link: too long" };
    return { ok: true, url: u.toString() };
  } catch {
    return { ok: false, error: "Photo link: not a web address" };
  }
}

/** How one answer reads on the entry page, the list and the print page. */
export function formatJournalValue(field: JournalField, value: TastingJournalValue | undefined): string {
  if (value === undefined) return "";
  switch (field.kind) {
    case "text":
      return typeof value === "string" ? value : "";
    case "scale": {
      if (typeof value !== "number") return "";
      const anchor = field.anchors?.[value];
      return anchor ? `${value} of ${field.max} (${anchor})` : `${value} of ${field.max}`;
    }
    case "choice": {
      if (typeof value !== "object" || !("picked" in value)) return "";
      const v = value as { picked: string[]; text?: string };
      const parts = [v.picked.join(", ")];
      if (v.text) parts.push(`${field.withText}: ${v.text}`);
      return parts.filter(Boolean).join("; ");
    }
    case "tastes": {
      if (typeof value !== "object" || "picked" in value) return "";
      const v = value as Record<string, number>;
      return FIVE_TASTES.filter((t) => v[t] !== undefined)
        .map((t) => `${t} ${v[t]}`)
        .join(", ");
    }
  }
}

/** The score an entry closes on: the liking score, or coffee's impression of quality. */
export function entryScore(subject: JournalSubject, values: JournalValues): string {
  const last = subject.steps[subject.steps.length - 1];
  const scale = last?.fields.find((f) => f.kind === "scale");
  return scale ? formatJournalValue(scale, values[scale.key]) : "";
}

/** One line for the list: the product (or "Untitled tasting") and where it came from. */
export function entryHeadline(values: JournalValues): string {
  const product = typeof values.product === "string" ? values.product : "";
  const maker = typeof values.maker === "string" ? values.maker : "";
  if (product && maker) return `${product}, ${maker}`;
  return product || maker || "Untitled tasting";
}

/** The date a tasting happened, for sorting: the entry's own date box, else when it was written. */
export function entrySortDate(values: JournalValues, createdAt: Date): string {
  const d = typeof values.date === "string" && DATE_RE.test(values.date) ? values.date : "";
  return d || createdAt.toISOString().slice(0, 10);
}

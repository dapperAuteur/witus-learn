"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { TastingJournalValue } from "@/db/schema/tasting-journal";
import { ENTRY_FOOTER, ENTRY_HEADER, FIVE_TASTES, type JournalField, type JournalSubject } from "@/lib/tasters-journal";
import type { JournalValues } from "@/lib/tasting-journal-entry";

// One tasting on one subject's grid (plan 107 section 4). The boxes come from the journal layout, in the
// order the printable book prints them: about this tasting, the subject's steps (each with what the lesson
// says to notice), then would I buy it again and anything else. New entries POST; saved ones PATCH.

const INPUT =
  "mt-1 block w-full min-h-11 rounded-md border border-neutral-300 bg-white px-3 py-2 text-base dark:border-neutral-700 dark:bg-neutral-900";
const PILL =
  "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-neutral-300 px-3 text-sm has-[:checked]:border-transparent has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 dark:border-neutral-700";
const ON = { backgroundColor: "var(--accent)" };

type ChoiceValue = { picked: string[]; text?: string };

export function JournalEntryForm({
  subject,
  entryId,
  initialValues = {},
  initialPhotoUrl = null,
}: {
  subject: JournalSubject;
  entryId?: string;
  initialValues?: JournalValues;
  initialPhotoUrl?: string | null;
}) {
  const router = useRouter();
  const [values, setValues] = useState<JournalValues>(initialValues);
  const [photoUrl, setPhotoUrl] = useState(initialPhotoUrl ?? "");
  const [errors, setErrors] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [pending, startTransition] = useTransition();

  const set = (key: string, v: TastingJournalValue | undefined) => {
    setSaved(false);
    setValues((prev) => {
      const next = { ...prev };
      if (v === undefined) delete next[key];
      else next[key] = v;
      return next;
    });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    startTransition(async () => {
      const res = await fetch(entryId ? `/api/journal/entries/${entryId}` : "/api/journal/entries", {
        method: entryId ? "PATCH" : "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(entryId ? { values, photoUrl } : { subject: subject.id, values, photoUrl }),
      });
      const body = (await res.json().catch(() => ({}))) as { id?: string; error?: string; details?: string[] };
      if (!res.ok) {
        setErrors(body.details?.length ? body.details : [body.error ?? "Could not save. Try again."]);
        return;
      }
      if (entryId) {
        setSaved(true);
        router.refresh();
      } else if (body.id) {
        router.push(`/journal/${body.id}`);
      }
    });
  };

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-8" noValidate>
      <Section title="About this tasting">
        <div className="grid gap-4 sm:grid-cols-2">
          {ENTRY_HEADER.map((f) => (
            <Field key={f.key} field={f} value={values[f.key]} onChange={(v) => set(f.key, v)} />
          ))}
        </div>
      </Section>

      {subject.steps.map((step, i) => (
        <Section key={step.key} title={`${i + 1}. ${step.label}`} notice={step.notice}>
          <div className="space-y-4">
            {step.fields.map((f) => (
              <Field key={f.key} field={f} value={values[f.key]} onChange={(v) => set(f.key, v)} />
            ))}
          </div>
        </Section>
      ))}

      <Section title="Afterward">
        <div className="space-y-4">
          {ENTRY_FOOTER.map((f) => (
            <Field key={f.key} field={f} value={values[f.key]} onChange={(v) => set(f.key, v)} />
          ))}
          <label className="block text-sm font-medium">
            Photo link (optional)
            <input
              type="url"
              inputMode="url"
              placeholder="https://"
              value={photoUrl}
              onChange={(e) => {
                setSaved(false);
                setPhotoUrl(e.target.value);
              }}
              className={INPUT}
            />
            <span className="mt-1 block text-xs font-normal text-neutral-600 dark:text-neutral-400">
              A link to your own photo of the label or the glass. We keep the link, not the photo.
            </span>
          </label>
        </div>
      </Section>

      {errors.length ? (
        <div role="alert" className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          <p className="font-medium">This entry was not saved:</p>
          <ul className="mt-1 list-disc pl-5">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="min-h-11 rounded-md px-5 font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          style={{ backgroundColor: "var(--accent)" }}
        >
          {pending ? "Saving…" : entryId ? "Save changes" : "Save entry"}
        </button>
        <p aria-live="polite" className="text-sm text-neutral-600 dark:text-neutral-400">
          {saved ? "Saved." : ""}
        </p>
      </div>
    </form>
  );
}

function Section({ title, notice, children }: { title: string; notice?: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
      <legend className="px-1 text-base font-semibold">{title}</legend>
      {notice ? <p className="mb-3 text-sm text-neutral-600 dark:text-neutral-400">{notice}</p> : null}
      {children}
    </fieldset>
  );
}

function Field({
  field,
  value,
  onChange,
}: {
  field: JournalField;
  value: TastingJournalValue | undefined;
  onChange: (v: TastingJournalValue | undefined) => void;
}) {
  switch (field.kind) {
    case "text": {
      const text = typeof value === "string" ? value : "";
      const change = (s: string) => onChange(s === "" ? undefined : s);
      return (
        <label className="block text-sm font-medium">
          {field.label}
          {field.lines > 1 ? (
            <textarea rows={field.lines + 1} value={text} onChange={(e) => change(e.target.value)} className={INPUT} />
          ) : (
            <input
              type={field.key === "date" ? "date" : "text"}
              value={text}
              onChange={(e) => change(e.target.value)}
              className={INPUT}
            />
          )}
        </label>
      );
    }
    case "scale": {
      const n = typeof value === "number" ? value : null;
      const steps = Array.from({ length: field.max - field.min + 1 }, (_, i) => field.min + i);
      return (
        <fieldset>
          <legend className="text-sm font-medium">{field.label}</legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {steps.map((s) => (
              <label key={s} className={PILL} style={n === s ? ON : undefined}>
                <input
                  type="radio"
                  name={field.key}
                  value={s}
                  checked={n === s}
                  onChange={() => onChange(s)}
                  className="sr-only"
                />
                {s}
              </label>
            ))}
            {n !== null ? (
              <button type="button" onClick={() => onChange(undefined)} className="min-h-11 px-2 text-sm underline">
                Clear
              </button>
            ) : null}
          </div>
          {field.anchors ? (
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              {Object.entries(field.anchors)
                .map(([k, v]) => `${k}: ${v}`)
                .join(" · ")}
            </p>
          ) : null}
        </fieldset>
      );
    }
    case "choice": {
      const v: ChoiceValue = value && typeof value === "object" && "picked" in value ? (value as ChoiceValue) : { picked: [] };
      const emit = (next: ChoiceValue) =>
        onChange(next.picked.length || next.text ? (next.text ? next : { picked: next.picked }) : undefined);
      const toggle = (o: string) => {
        const has = v.picked.includes(o);
        const picked = field.multiple ? (has ? v.picked.filter((p) => p !== o) : [...v.picked, o]) : has ? [] : [o];
        emit({ ...v, picked });
      };
      return (
        <fieldset>
          <legend className="text-sm font-medium">
            {field.label}
            {field.multiple ? <span className="font-normal text-neutral-600 dark:text-neutral-400"> (any that fit)</span> : null}
          </legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {field.options.map((o) => {
              const on = v.picked.includes(o);
              return (
                <label key={o} className={PILL} style={on ? ON : undefined}>
                  <input
                    type={field.multiple ? "checkbox" : "radio"}
                    name={field.key}
                    value={o}
                    checked={on}
                    onChange={() => toggle(o)}
                    onClick={(e) => {
                      // A second tap on the chosen radio clears it, so a single choice can be taken back.
                      if (!field.multiple && on) {
                        e.preventDefault();
                        toggle(o);
                      }
                    }}
                    className="sr-only"
                  />
                  {o}
                </label>
              );
            })}
          </div>
          {field.withText ? (
            <label className="mt-2 block text-sm">
              {field.withText}
              <input
                type="text"
                value={v.text ?? ""}
                onChange={(e) => emit({ ...v, text: e.target.value || undefined })}
                className={INPUT}
              />
            </label>
          ) : null}
        </fieldset>
      );
    }
    case "tastes": {
      const v = value && typeof value === "object" && !("picked" in value) ? (value as Record<string, number>) : {};
      const setTaste = (t: string, raw: string) => {
        const next = { ...v };
        if (raw === "") delete next[t];
        else next[t] = Number(raw);
        onChange(Object.keys(next).length ? next : undefined);
      };
      return (
        <fieldset>
          <legend className="text-sm font-medium">{field.label}</legend>
          <div className="mt-1 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {FIVE_TASTES.map((t) => (
              <label key={t} className="block text-sm capitalize">
                {t}
                <select value={v[t] ?? ""} onChange={(e) => setTaste(t, e.target.value)} className={INPUT}>
                  <option value="">Not noted</option>
                  {Array.from({ length: field.max + 1 }, (_, i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </fieldset>
      );
    }
  }
}

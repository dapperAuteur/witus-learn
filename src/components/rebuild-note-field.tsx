"use client";

import { useId, useState } from "react";

// One editable note on a /admin/rebuild row (src/db/schema/rebuild-notes.ts). The owner's working
// note for himself and for later Claude sessions (`pnpm rebuild:notes`); not a message to anyone.
export function RebuildNoteField({
  rowKey,
  label,
  initialNote,
  initialUpdatedAt,
  maxLength,
  disabled = false,
}: {
  rowKey: string;
  /** What the note is about, for the field's accessible label ("Notes on Coffee"). */
  label: string;
  initialNote: string;
  initialUpdatedAt: string | null;
  maxLength: number;
  /** True when the notes table is not reachable (migration not run yet). */
  disabled?: boolean;
}) {
  const id = useId();
  const [note, setNote] = useState(initialNote);
  const [saved, setSaved] = useState(initialNote);
  const [updatedAt, setUpdatedAt] = useState(initialUpdatedAt);
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const dirty = note !== saved;

  async function save() {
    setStatus("saving");
    setError(null);
    try {
      const res = await fetch("/api/admin/rebuild-notes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ rowKey, note }),
      });
      const data = (await res.json().catch(() => null)) as { note?: string; updatedAt?: string | null; error?: string } | null;
      if (!res.ok) throw new Error(data?.error ?? `Save failed (${res.status})`);
      setSaved(data?.note ?? "");
      setNote(data?.note ?? "");
      setUpdatedAt(data?.updatedAt ?? null);
      setStatus("idle");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Save failed");
    }
  }

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
        {label}
      </label>
      <textarea
        id={id}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        maxLength={maxLength}
        rows={note ? 3 : 2}
        disabled={disabled}
        placeholder={disabled ? "Notes open once migration 0088 has run" : "Comments and notes for Claude and for later"}
        className="block w-full rounded-md border border-neutral-300 bg-white px-2 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 dark:border-neutral-700 dark:bg-neutral-950"
      />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={disabled || !dirty || status === "saving"}
          className="min-h-11 rounded-md border border-neutral-300 px-3 text-sm font-medium hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 dark:border-neutral-700 dark:hover:bg-neutral-900"
        >
          {status === "saving" ? "Saving..." : note.trim() || !saved ? "Save note" : "Clear note"}
        </button>
        <p aria-live="polite" className="text-xs text-neutral-600 dark:text-neutral-400">
          {status === "error"
            ? error
            : dirty
              ? "Not saved yet"
              : updatedAt
                ? `Saved ${new Date(updatedAt).toLocaleString()}`
                : ""}
        </p>
      </div>
    </div>
  );
}

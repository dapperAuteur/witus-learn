"use client";

import { countDue, followUpLabel, openFollowUps } from "@/lib/field-log-contacts";
import type { ProjectLeg, ProjectLegContact } from "@/db/schema/field-log";
import { useToday } from "./use-today";

const button = "inline-flex min-h-9 items-center rounded-md border border-neutral-300 px-3 text-xs font-medium pointer-coarse:min-h-11 dark:border-neutral-700";

/** "2 follow-ups due" on a project's card in the list. Nothing when none are due. */
export function FollowUpsDueBadge({ dates }: { dates: string[] }) {
  const today = useToday();
  const due = today ? countDue(dates, today) : 0;
  if (!due) return null;
  return (
    <span className="rounded bg-amber-100 px-2 py-0.5 font-medium text-amber-900 dark:bg-amber-950 dark:text-amber-200">
      {due === 1 ? "1 follow-up due" : `${due} follow-ups due`}
    </span>
  );
}

/** Every open follow-up in this project, above the tabs: the due ones shown, later ones folded. */
export function FollowUpsPanel({
  contacts,
  legs,
  onOpenLeg,
  onDone,
}: {
  contacts: ProjectLegContact[];
  legs: ProjectLeg[];
  onOpenLeg: (legId: string) => void;
  onDone: (contactId: string) => void;
}) {
  const today = useToday();
  const open = openFollowUps(contacts);
  if (!today || open.length === 0) return null;
  const names = new Map(legs.map((l) => [l.id, l.name]));
  const due = open.filter((c) => c.followUpOn <= today);
  const later = open.filter((c) => c.followUpOn > today);

  const list = (items: typeof open) => (
    <ul className="mt-2 divide-y divide-neutral-200 dark:divide-neutral-800">
      {items.map((c) => (
        <li key={c.id} className="flex items-start justify-between gap-3 py-2 text-sm">
          <div className="min-w-0">
            <button type="button" onClick={() => onOpenLeg(c.legId)} className="text-left font-medium underline pointer-coarse:min-h-11">
              {names.get(c.legId) ?? "Stop"}
            </button>
            <div className={`text-xs ${c.followUpOn <= today ? "font-medium text-amber-800 dark:text-amber-300" : "text-neutral-600 dark:text-neutral-400"}`}>
              {followUpLabel(c.followUpOn, today)}
            </div>
            {c.nextStep ? <p className="mt-0.5 break-words text-neutral-700 dark:text-neutral-300">{c.nextStep}</p> : null}
          </div>
          <button type="button" onClick={() => onDone(c.id)} aria-label={`Done: follow-up with ${names.get(c.legId) ?? "this stop"}`} className={`${button} shrink-0`}>
            Done
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="follow-ups-heading" className="mt-3 rounded-md border border-neutral-200 p-3 dark:border-neutral-800">
      <h2 id="follow-ups-heading" className="text-sm font-semibold">
        Follow-ups: {due.length ? `${due.length} due` : "none due today"}
      </h2>
      {due.length ? list(due) : null}
      {later.length ? (
        <details className="mt-1 text-sm">
          <summary className="min-h-8 cursor-pointer py-1 text-xs font-medium pointer-coarse:min-h-11 pointer-coarse:py-3">
            Coming up ({later.length})
          </summary>
          {list(later)}
        </details>
      ) : null}
    </section>
  );
}

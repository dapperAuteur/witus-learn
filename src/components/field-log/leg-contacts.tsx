"use client";

import { useId, useRef, useState } from "react";
import {
  addDays,
  CONTACT_METHODS,
  CONTACT_NEXT_STEP_MAX,
  CONTACT_NOTE_MAX,
  followUpLabel,
  followUpState,
  formatDay,
  methodLabel,
  openFollowUps,
  sortContacts,
} from "@/lib/field-log-contacts";
import type { ProjectLeg, ProjectLegContact } from "@/db/schema/field-log";
import { useToday } from "./use-today";

const field = "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-900";
const button = "inline-flex min-h-9 items-center rounded-md border border-neutral-300 px-3 text-xs font-medium disabled:opacity-60 pointer-coarse:min-h-11 dark:border-neutral-700";

/** An entry saved on this device while offline, waiting to be sent. */
export type PendingContact = { legId: string; body: NewContact };
export type NewContact = {
  id: string;
  method: string;
  contactedOn: string;
  note: string;
  nextStep: string | null;
  followUpOn: string | null;
  finishesFollowUps: boolean;
};

export type ContactActions = {
  onAdd: (legId: string, body: NewContact) => Promise<boolean>;
  onPatch: (contactId: string, patch: { followUpOn?: string; followUpDone?: boolean }) => Promise<boolean>;
  onDelete: (contactId: string) => Promise<boolean>;
};

/** One stop's contact log: when you last reached them, what is next, and every earlier contact. */
export function LegContacts({
  leg,
  contacts,
  pending,
  actions,
}: {
  leg: ProjectLeg;
  contacts: ProjectLegContact[];
  pending: PendingContact[];
  actions: ContactActions;
}) {
  const today = useToday();
  const [formOpen, setFormOpen] = useState(false);
  // Closing the form removes the focused control, so hand focus back to the button that opened it.
  const returnFocus = useRef(false);
  const closeForm = () => {
    returnFocus.current = true;
    setFormOpen(false);
  };
  if (!today) return null;
  const entries = sortContacts(contacts);
  const followUps = openFollowUps(contacts);
  const last = entries[0];

  return (
    <div className="mt-2 border-t border-neutral-200 pt-2 dark:border-neutral-800">
      {followUps.map((c) => (
        <OpenFollowUp key={c.id} contact={c} today={today} onPatch={actions.onPatch} />
      ))}
      {last ? (
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          Last contact: {methodLabel(last.method)}, {formatDay(last.contactedOn)}
        </p>
      ) : null}

      {entries.length || pending.length ? (
        <details className="mt-1">
          <summary className="min-h-8 cursor-pointer py-1 text-xs font-medium pointer-coarse:min-h-11 pointer-coarse:py-3">
            Contact log ({entries.length + pending.length})
          </summary>
          <ul className="mt-1 space-y-2">
            {pending.map(({ body }) => (
              <li key={body.id} className="rounded-md bg-amber-50 p-2 text-xs dark:bg-amber-950">
                <div className="font-medium">
                  {methodLabel(body.method)}, {formatDay(body.contactedOn)} (saved offline, not sent yet)
                </div>
                <p className="mt-0.5 whitespace-pre-wrap break-words">{body.note}</p>
              </li>
            ))}
            {entries.map((c) => (
              <li key={c.id} className="rounded-md bg-neutral-50 p-2 text-xs dark:bg-neutral-900">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">{methodLabel(c.method)}, {formatDay(c.contactedOn)}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete this entry from ${formatDay(c.contactedOn)}? This can't be undone.`)) void actions.onDelete(c.id);
                    }}
                    aria-label={`Delete the ${methodLabel(c.method).toLowerCase()} entry from ${formatDay(c.contactedOn)}`}
                    className="shrink-0 px-1 text-neutral-600 underline pointer-coarse:min-h-11 dark:text-neutral-400"
                  >
                    Delete
                  </button>
                </div>
                <p className="mt-0.5 whitespace-pre-wrap break-words">{c.note}</p>
                {c.nextStep ? <p className="mt-1 break-words"><span className="font-medium">Next:</span> {c.nextStep}</p> : null}
                {c.followUpOn ? (
                  <p className="mt-0.5 text-neutral-600 dark:text-neutral-400">
                    {c.followUpDoneAt ? `Follow-up set for ${formatDay(c.followUpOn)}, done` : followUpLabel(c.followUpOn, today)}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      {formOpen ? (
        <ContactForm
          leg={leg}
          today={today}
          openCount={followUps.length}
          onCancel={closeForm}
          onSubmit={async (body) => {
            const ok = await actions.onAdd(leg.id, body);
            if (ok) closeForm();
            return ok;
          }}
        />
      ) : (
        <button
          ref={(el) => {
            if (el && returnFocus.current) {
              returnFocus.current = false;
              el.focus();
            }
          }}
          type="button"
          onClick={() => setFormOpen(true)}
          aria-label={`Log a contact with ${leg.name}`}
          className={`${button} mt-1`}
        >
          Log a contact
        </button>
      )}
    </div>
  );
}

function OpenFollowUp({
  contact,
  today,
  onPatch,
}: {
  contact: ProjectLegContact & { followUpOn: string };
  today: string;
  onPatch: ContactActions["onPatch"];
}) {
  const [busy, setBusy] = useState(false);
  const due = followUpState(contact.followUpOn, today) !== "upcoming";
  const run = async (patch: Parameters<ContactActions["onPatch"]>[1]) => {
    setBusy(true);
    await onPatch(contact.id, patch);
    setBusy(false);
  };
  return (
    <div className={`mb-2 rounded-md p-2 text-xs ${due ? "bg-amber-50 dark:bg-amber-950" : "bg-neutral-50 dark:bg-neutral-900"}`}>
      <p className={`font-medium ${due ? "text-amber-900 dark:text-amber-200" : ""}`}>{followUpLabel(contact.followUpOn, today)}</p>
      {contact.nextStep ? <p className="mt-0.5 break-words">{contact.nextStep}</p> : null}
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" disabled={busy} onClick={() => run({ followUpDone: true })} className={button}>Done</button>
        <button type="button" disabled={busy} onClick={() => run({ followUpOn: addDays(today, 7) })} className={button}>Move to {formatDay(addDays(today, 7))}</button>
      </div>
    </div>
  );
}

function ContactForm({
  leg,
  today,
  openCount,
  onCancel,
  onSubmit,
}: {
  leg: ProjectLeg;
  today: string;
  openCount: number;
  onCancel: () => void;
  onSubmit: (body: NewContact) => Promise<boolean>;
}) {
  const uid = useId();
  // One id for the life of this form, so pressing Save again after a lost reply cannot store it twice.
  const [entryId] = useState(() => crypto.randomUUID());
  const [method, setMethod] = useState<string>("email");
  const [contactedOn, setContactedOn] = useState(today);
  const [note, setNote] = useState("");
  const [nextStep, setNextStep] = useState("");
  const [followUpOn, setFollowUpOn] = useState("");
  const [finishes, setFinishes] = useState(true);
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!note.trim() || !contactedOn) return;
    setSaving(true);
    const ok = await onSubmit({
      id: entryId,
      method,
      contactedOn,
      note: note.trim(),
      nextStep: nextStep.trim() || null,
      followUpOn: followUpOn || null,
      finishesFollowUps: finishes,
    });
    if (!ok) setSaving(false); // saved: the form is gone
  }

  const label = "mb-1 block text-xs font-medium";
  return (
    <form onSubmit={submit} aria-label={`Log a contact with ${leg.name}`} className="mt-2 space-y-3 rounded-md border border-neutral-200 p-3 dark:border-neutral-800">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-method`} className={label}>How</label>
          <select id={`${uid}-method`} value={method} onChange={(e) => setMethod(e.target.value)} className={`${field} min-h-11`}>
            {CONTACT_METHODS.map((m) => <option key={m.v} value={m.v}>{m.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-on`} className={label}>When</label>
          <input id={`${uid}-on`} type="date" required max={today} value={contactedOn} onChange={(e) => setContactedOn(e.target.value)} className={`${field} min-h-11`} />
        </div>
      </div>
      <div>
        <label htmlFor={`${uid}-note`} className={label}>What happened</label>
        <textarea
          id={`${uid}-note`}
          required
          autoFocus
          rows={3}
          maxLength={CONTACT_NOTE_MAX}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          aria-describedby={`${uid}-privacy`}
          className={field}
        />
        <p id={`${uid}-privacy`} className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
          Only people on this project see this. Nothing is sent to anyone. Leave out private phone numbers and home addresses.
        </p>
      </div>
      <div>
        <label htmlFor={`${uid}-next`} className={label}>Next step (optional)</label>
        <input id={`${uid}-next`} maxLength={CONTACT_NEXT_STEP_MAX} value={nextStep} onChange={(e) => setNextStep(e.target.value)} className={`${field} min-h-11`} />
      </div>
      <div>
        <label htmlFor={`${uid}-follow`} className={label}>Follow up on (optional)</label>
        <input id={`${uid}-follow`} type="date" min={contactedOn} value={followUpOn} onChange={(e) => setFollowUpOn(e.target.value)} className={`${field} min-h-11`} />
        <div className="mt-2 flex flex-wrap gap-2">
          {[{ d: 3, t: "In 3 days" }, { d: 7, t: "In a week" }, { d: 14, t: "In 2 weeks" }].map(({ d, t }) => (
            <button key={d} type="button" onClick={() => setFollowUpOn(addDays(today, d))} className={button}>{t}</button>
          ))}
        </div>
      </div>
      {openCount ? (
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="checkbox" checked={finishes} onChange={(e) => setFinishes(e.target.checked)} className="h-5 w-5" />
          {openCount === 1 ? "This finishes the open follow-up" : `This finishes the ${openCount} open follow-ups`}
        </label>
      ) : null}
      <div className="flex gap-2">
        <button type="submit" disabled={saving || !note.trim()} className="min-h-11 rounded-md px-4 text-sm font-medium text-white disabled:opacity-60" style={{ backgroundColor: "var(--accent)" }}>
          {saving ? "Saving…" : "Save contact"}
        </button>
        <button type="button" onClick={onCancel} className="min-h-11 rounded-md border border-neutral-300 px-4 text-sm dark:border-neutral-700">Cancel</button>
      </div>
    </form>
  );
}

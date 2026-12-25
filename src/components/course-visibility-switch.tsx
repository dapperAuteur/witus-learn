"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { MIN_OVERRIDE_REASON, type PublicReadiness } from "@/lib/course-visibility";
import { quizLengthWarning } from "@/lib/quiz-integrity";

// The Make public / Make private switch (src/lib/course-visibility.ts). Rendered on /teach/[courseId]
// for the platform owner and this school's brand_admin (never on an owner-only course for the
// latter); the route re-checks the role and re-computes readiness from the stored rows, so what this
// panel shows is a preview, never the decision.
//
// The vetting line under the status says what going public will show (BAM, 2026-12-22: the "Vetted" tick
// in the confirmation read as "this will mark it vetted" on a course vetted months before). A vetted course
// gets a Mark unvetted control here, so it can go public as a Coming soon page that takes review offers
// (and is listed on /review) without the walk to the /teach list's bulk action.
//
// Make public opens a confirmation that lists the readiness checks. When the course is not ready the
// confirm button stays disabled until the actor ticks the override and writes a reason, which is
// stored with the change along with their role. Make private takes the course down in one confirmed
// step.
export function CourseVisibilitySwitch({
  courseId,
  visibility,
  isPublished,
  ownerOnly = false,
  readiness,
  failingQuizzes = 0,
  vettingRecord = null,
}: {
  courseId: string;
  visibility: string;
  isPublished: boolean;
  /** courses.owner_only: closed to the school's admins, so the "who can open it" line says so. */
  ownerOnly?: boolean;
  readiness: PublicReadiness;
  /** Measured quizzes failing the length check: a note in the Make public confirmation, never a gate. */
  failingQuizzes?: number;
  /** Who last changed the vetting, when and why (describeVettingRecord, src/lib/vetting-changes.ts), or null. */
  vettingRecord?: string | null;
}) {
  const quizNote = quizLengthWarning(failingQuizzes);
  const router = useRouter();
  const ids = useId();
  const [open, setOpen] = useState<null | "make-public" | "make-private">(null);
  const [override, setOverride] = useState(false);
  const [reason, setReason] = useState("");
  const [state, setState] = useState<"idle" | "saving" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [unvetOpen, setUnvetOpen] = useState(false);
  const [unvetState, setUnvetState] = useState<"idle" | "saving" | "error">("idle");
  const [unvetReason, setUnvetReason] = useState("");

  const isLive = visibility === "public" && isPublished;
  const needsOverride = open === "make-public" && !readiness.ready;
  const canConfirm =
    open === "make-private" || !needsOverride || (override && reason.trim().length >= MIN_OVERRIDE_REASON);

  async function submit() {
    if (!open) return;
    setState("saving");
    setError(null);
    const r = await fetch(`/api/courses/${courseId}/visibility`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        action: open,
        ...(needsOverride ? { override: true } : {}),
        ...(reason.trim() ? { reason: reason.trim() } : {}),
      }),
    }).catch(() => null);
    if (!r?.ok) {
      const body = (await r?.json().catch(() => null)) as { error?: string } | null;
      setError(body?.error ?? "Could not change the visibility. Try again.");
      setState("error");
      return;
    }
    setState("idle");
    setOpen(null);
    setOverride(false);
    setReason("");
    router.refresh();
  }

  async function markUnvetted() {
    setUnvetState("saving");
    // The course PATCH turns `vetted: false` into vetted_at = NULL for the owner or this school's brand_admin
    // (the only people this panel renders for) and silently drops it for anyone else.
    const r = await fetch(`/api/courses/${courseId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ vetted: false, ...(unvetReason.trim() ? { vettingReason: unvetReason.trim() } : {}) }),
    }).catch(() => null);
    // A 200 is not proof: the route answers 200 with `course: null` when no row was written, and with the
    // course unchanged when it drops `vetted` for someone who may not vet. Trust only the returned row.
    const body = (await r?.json().catch(() => null)) as { course?: { vettedAt: string | null } | null } | null;
    if (!r?.ok || !body?.course || body.course.vettedAt !== null) {
      setUnvetState("error");
      return;
    }
    setUnvetState("idle");
    setUnvetOpen(false);
    setUnvetReason("");
    router.refresh();
  }

  const check = (ok: boolean, label: string) => (
    <li className="flex gap-2">
      <span aria-hidden="true">{ok ? "✓" : "✗"}</span>
      <span className={ok ? "text-emerald-800 dark:text-emerald-300" : "text-red-800 dark:text-red-300"}>
        <span className="sr-only">{ok ? "Done: " : "Not done: "}</span>
        {label}
      </span>
    </li>
  );
  const m = readiness.markers;
  const hasMarkers = m.qrTotal + m.pTotal + m.openDecisions > 0;

  return (
    <section
      aria-labelledby={`${ids}-h`}
      className="rounded-lg border border-neutral-300 p-4 text-sm dark:border-neutral-700"
    >
      <h2 id={`${ids}-h`} className="font-semibold">
        Visibility
      </h2>
      <p className="mt-1 text-neutral-700 dark:text-neutral-300">
        {isLive
          ? "This course is public and published."
          : visibility === "private"
            ? ownerOnly
              ? "This course is private, unpublished and owner only: only the platform owner and its instructor can open it."
              : "This course is private and unpublished: only its instructor, this school's admins and the platform owner can open it."
            : `This course is ${visibility}${isPublished ? ", published" : ", unpublished"}.`}
      </p>
      <p className="mt-1 text-neutral-700 dark:text-neutral-300">
        {readiness.vetted
          ? "Vetted: when it is public, every lesson is open to everyone."
          : "Not vetted yet: when it is public, visitors see its Coming soon page, where they can offer to test or review it, and it is listed on the volunteer review page."}
      </p>
      {vettingRecord ? <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">{vettingRecord}</p> : null}
      {readiness.vetted ? (
        unvetOpen ? (
          <div role="group" aria-label="Mark unvetted" className="mt-2 rounded-md border border-neutral-300 bg-neutral-50 p-3 dark:border-neutral-700 dark:bg-neutral-900">
            <p>
              Mark this course unvetted? Its lessons close to strangers (people already enrolled keep access), and once
              it is public it shows the Coming soon page that takes review offers. Mark vetted puts it back.
            </p>
            <label className="mt-2 block">
              <span className="font-medium">Why (optional, kept with who and when)</span>
              <textarea
                value={unvetReason}
                onChange={(e) => setUnvetReason(e.target.value)}
                rows={2}
                maxLength={1000}
                className="mt-1 w-full rounded-md border border-neutral-300 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
              />
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void markUnvetted()}
                disabled={unvetState === "saving"}
                className="inline-flex min-h-11 items-center rounded-md border border-neutral-500 px-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 pointer-coarse:min-h-12"
              >
                {unvetState === "saving" ? "Saving…" : "Confirm: mark unvetted"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setUnvetOpen(false);
                  setUnvetState("idle");
                }}
                className="inline-flex min-h-11 items-center rounded-md border border-neutral-400 px-3 focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:min-h-12 dark:border-neutral-600"
              >
                Cancel
              </button>
            </div>
            {unvetState === "error" ? (
              <p role="alert" className="mt-2 text-red-700 dark:text-red-400">
                Could not mark it unvetted. Try again.
              </p>
            ) : null}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setUnvetOpen(true)}
            className="mt-2 inline-flex min-h-11 items-center text-sm underline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Mark unvetted…
          </button>
        )
      ) : null}

      <div className="mt-3 flex flex-wrap gap-2">
        {!isLive ? (
          <button
            type="button"
            onClick={() => setOpen("make-public")}
            className="inline-flex min-h-11 items-center rounded-md px-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:min-h-12"
            style={{ backgroundColor: "var(--accent)" }}
          >
            Make public…
          </button>
        ) : null}
        {visibility !== "private" || isPublished ? (
          <button
            type="button"
            onClick={() => setOpen("make-private")}
            className="inline-flex min-h-11 items-center rounded-md border border-neutral-400 px-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:min-h-12 dark:border-neutral-600"
          >
            Make private…
          </button>
        ) : null}
      </div>

      {open ? (
        <div role="dialog" aria-labelledby={`${ids}-c`} className="mt-4 rounded-md border border-neutral-300 bg-neutral-50 p-3 dark:border-neutral-700 dark:bg-neutral-900">
          <p id={`${ids}-c`} className="font-semibold">
            {open === "make-public" ? "Make this course public?" : "Make this course private?"}
          </p>
          {open === "make-public" ? (
            <>
              <p className="mt-1">This publishes the course and sets it public in one step. Release readiness:</p>
              <ul className="mt-2 space-y-1">
                {check(
                  readiness.vetted,
                  readiness.vetted
                    ? "Already marked vetted, so every lesson opens to everyone"
                    : "Not vetted yet, so it opens as a Coming soon page that takes review offers",
                )}
                {check(!readiness.held, readiness.held ? `On hold: ${readiness.holdReason}` : "No publish hold")}
                {hasMarkers
                  ? check(
                      readiness.markersCleared,
                      `Reviewer markers: ${m.qrCleared} of ${m.qrTotal} qualified-reviewer, ${m.pCleared} of ${m.pTotal} practitioner cleared, ${m.openDecisions} decision${m.openDecisions === 1 ? "" : "s"} open`,
                    )
                  : check(true, "No reviewer markers on this course")}
              </ul>
              {quizNote ? (
                <p className="mt-2 rounded-md bg-amber-50 p-2 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100">
                  Quiz checks: {quizNote} This does not block publishing; the quizzes are listed under &ldquo;Quiz checks&rdquo; on
                  this page.
                </p>
              ) : null}
              {needsOverride ? (
                <div className="mt-3 space-y-2">
                  <label className="flex items-start gap-2">
                    <input type="checkbox" checked={override} onChange={(e) => setOverride(e.target.checked)} className="mt-1" />
                    <span>
                      Override: make it public anyway.
                      {readiness.held ? " This also clears the hold; its text is kept in the change record." : ""}
                    </span>
                  </label>
                  <label className="block">
                    <span className="font-medium">Reason (stored with the change, at least {MIN_OVERRIDE_REASON} characters)</span>
                    <textarea
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      rows={3}
                      maxLength={1000}
                      disabled={!override}
                      className="mt-1 w-full rounded-md border border-neutral-300 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
                    />
                  </label>
                </div>
              ) : null}
            </>
          ) : (
            <>
              <p className="mt-1">
                Learners lose access to the lessons and the course leaves the catalog. Enrolled learners keep their
                progress for when it reopens.
              </p>
              <label className="mt-2 block">
                <span className="font-medium">Reason (optional, stored with the change)</span>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={2}
                  maxLength={1000}
                  className="mt-1 w-full rounded-md border border-neutral-300 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
                />
              </label>
            </>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void submit()}
              disabled={!canConfirm || state === "saving"}
              className="inline-flex min-h-11 items-center rounded-md px-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 pointer-coarse:min-h-12"
              style={{ backgroundColor: "var(--accent)" }}
            >
              {state === "saving" ? "Saving…" : open === "make-public" ? "Confirm: make public" : "Confirm: make private"}
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(null);
                setError(null);
                setOverride(false);
                setReason("");
              }}
              className="inline-flex min-h-11 items-center rounded-md border border-neutral-400 px-3 focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:min-h-12 dark:border-neutral-600"
            >
              Cancel
            </button>
          </div>
          {error ? (
            <p role="alert" className="mt-2 text-red-700 dark:text-red-400">
              {error}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

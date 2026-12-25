"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import type { LaunchTodo } from "@/lib/launch-todos";
import { LaunchTodoWarning, focusLater, shouldWarnBeforeLaunch } from "@/components/launch-todo-warning";

// "This course still needs vetting" — the call to action, shown wherever the platform OWNER meets
// an unvetted course (BAM 2026-08-18: he was finding unvetted courses with no way to act on them
// from where he stood). Vetting is the owner's, and on /teach/[courseId] also the school's
// brand_admin's (BAM 2026-10-29); this component is only rendered for them, and the PATCH strips
// the field for anyone else regardless.
//
// The button marks the course vetted in place, because the alternative (navigate to /teach, find
// the row, tick it, bulk-act) is exactly the friction that let the review queue sit. `variant`
// picks the two contexts: "page" is the wide banner on the course itself, "inline" sits inside an
// existing banner that already explains the Coming-soon state.
export function VetCourseCta({
  courseId,
  courseTitle,
  variant = "page",
  launchTodos,
  failingQuizzes = 0,
}: {
  courseId: string;
  courseTitle?: string;
  variant?: "page" | "inline";
  /** When given, vetting (which can make the course live) first shows its open launch to-dos. */
  launchTodos?: LaunchTodo[];
  /** Measured quizzes failing the length check: one more warning item, never a gate. */
  failingQuizzes?: number;
}) {
  const router = useRouter();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<"idle" | "saving" | "done" | "error">("idle");

  const [warning, setWarning] = useState(false);
  // Optional, kept with who and when in the vetting record (course_vetting_changes; BAM, 2026-12-25).
  const [note, setNote] = useState("");
  const noteId = useId();
  async function markVetted() {
    setWarning(false);
    setState("saving");
    const r = await fetch(`/api/courses/${courseId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ vetted: true, ...(note.trim() ? { vettingReason: note.trim() } : {}) }),
    }).catch(() => null);
    if (!r?.ok) {
      setState("error");
      return;
    }
    setState("done");
    router.refresh();
  }

  const button = (
    <button
      ref={triggerRef}
      type="button"
      onClick={() => (shouldWarnBeforeLaunch(launchTodos, failingQuizzes) ? setWarning(true) : void markVetted())}
      disabled={state === "saving" || state === "done"}
      className="inline-flex min-h-11 items-center justify-center rounded-md px-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 pointer-coarse:min-h-12"
      style={{ backgroundColor: "var(--accent)" }}
    >
      {state === "saving" ? "Marking…" : state === "done" ? "Marked vetted ✓" : "Mark this course vetted"}
    </button>
  );

  const noteField =
    state === "done" ? null : (
      <label htmlFor={noteId} className="flex min-w-0 flex-1 basis-56 flex-col text-sm">
        <span className="text-neutral-700 dark:text-neutral-300">What did you check? (optional, kept with who and when)</span>
        <input
          id={noteId}
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={1000}
          className="mt-1 min-h-11 rounded-md border border-neutral-300 bg-white px-2 dark:border-neutral-700 dark:bg-neutral-950"
        />
      </label>
    );

  const status =
    state === "error" ? (
      <span role="status" className="text-sm text-red-700 dark:text-red-400">
        Could not mark it vetted. Try again, or use /teach.
      </span>
    ) : state === "done" ? (
      <span role="status" className="text-sm text-emerald-700 dark:text-emerald-400">
        Learners can now open the lessons.
      </span>
    ) : null;

  const warningPanel =
    warning ? (
      <div className="mt-3 w-full">
        <LaunchTodoWarning
          todos={launchTodos ?? []}
          failingQuizzes={failingQuizzes}
          action="mark this course vetted"
          confirmLabel="Go ahead and mark it vetted"
          busy={state === "saving"}
          onConfirm={() => void markVetted()}
          onCancel={() => {
            setWarning(false);
            focusLater(triggerRef);
          }}
        />
      </div>
    ) : null;
  if (variant === "inline") {
    return (
      <div className="mt-3 flex flex-wrap items-end gap-3">
        {warningPanel ? null : noteField}
        {warningPanel ?? button}
        {status}
      </div>
    );
  }

  return (
    <aside
      aria-label="This course needs vetting"
      className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 dark:border-amber-900/60 dark:bg-amber-950/30"
    >
      <p className="font-semibold text-amber-900 dark:text-amber-200">
        <span aria-hidden="true">🕒</span> Needs your review before learners can take it
      </p>
      <p className="mt-1 text-sm text-amber-900/90 dark:text-amber-200/90">
        {courseTitle ? `"${courseTitle}"` : "This course"} is published but not vetted, so everyone
        except you and people already enrolled sees the Coming soon page instead of the lessons.
        Vetting is your confirmation that you reviewed it against its sources.
      </p>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        {warningPanel ? null : noteField}
        {warningPanel ?? button}
        <Link
          href="/teach?status=unvetted"
          className="inline-flex min-h-11 items-center text-sm underline pointer-coarse:min-h-12"
          style={{ color: "var(--accent)" }}
        >
          See every course awaiting review
        </Link>
        {status}
      </div>
    </aside>
  );
}

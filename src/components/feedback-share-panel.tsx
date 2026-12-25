"use client";

import Link from "next/link";
import { useId, useRef, useState, useSyncExternalStore } from "react";

// Share for feedback, on the course workspace (src/lib/feedback-share.ts). The link is built from the page's own
// origin in the browser, so it is right on every school's domain without the server guessing a host.
export function FeedbackSharePanel({
  sharePath,
  blocker,
  inviteLink = false,
}: {
  sharePath: string;
  blocker: string | null;
  /** Unvetted: link to the review-invite panel on the same page, which is where that course's readers come from. */
  inviteLink?: boolean;
}) {
  const ids = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  // The page's own origin, read in the browser (empty during the server render, so nothing mismatches on hydration).
  const origin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => "",
  );
  const url = `${origin}${sharePath}`;
  const [copied, setCopied] = useState<"idle" | "copied" | "select">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied("copied");
    } catch {
      // No clipboard permission (or an old browser): select the link so the reader can copy it by hand.
      inputRef.current?.select();
      setCopied("select");
    }
  }

  return (
    <section aria-labelledby={`${ids}-h`} className="rounded-lg border border-neutral-200 p-4 text-sm dark:border-neutral-800">
      <h2 id={`${ids}-h`} className="font-semibold">
        Share for feedback
      </h2>
      {blocker ? (
        <p className="mt-1 text-neutral-700 dark:text-neutral-300">
          Not available yet. {blocker}
          {inviteLink ? (
            <>
              {" "}
              <a href="#invite-reviewers" className="underline">
                Go to Invite someone to review this course
              </a>
              .
            </>
          ) : null}
        </p>
      ) : (
        <>
          <p className="mt-1 text-neutral-700 dark:text-neutral-300">
            Send this link to anyone you would like feedback from. It opens the course with a note asking them to sign in
            and use <strong>Suggest a correction</strong> at the foot of any lesson. What they send arrives on your{" "}
            <Link href="/teach/feedback" className="underline">
              Feedback
            </Link>{" "}
            page. The link gives nobody extra access: anyone can already read this course.
          </p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <label htmlFor={`${ids}-url`} className="sr-only">
              Link to share for feedback
            </label>
            <input
              id={`${ids}-url`}
              ref={inputRef}
              readOnly
              value={url}
              onFocus={(e) => e.currentTarget.select()}
              className="min-h-11 min-w-0 flex-1 rounded-md border border-neutral-300 bg-neutral-50 px-3 font-mono text-xs dark:border-neutral-700 dark:bg-neutral-900"
            />
            <button
              type="button"
              onClick={() => void copy()}
              className="inline-flex min-h-11 items-center justify-center rounded-md px-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:min-h-12"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Copy link
            </button>
          </div>
          <p role="status" className="mt-2 min-h-5 text-xs text-neutral-600 dark:text-neutral-400">
            {copied === "copied" ? "Copied." : copied === "select" ? "Selected: copy it with your keyboard or menu." : ""}
          </p>
        </>
      )}
    </section>
  );
}

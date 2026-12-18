"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { confirmAge } from "@/app/(tenant)/age-gate-actions";
import { NOTICE_LINES, SUPPORT_PATH } from "@/lib/support-resources";
import { DEFAULT_AGE_GATE_MIN_AGE, type AgeGateMinAge } from "@/lib/age-gate-rules";

// Full-screen interstitial shown (server-side) before content for tenants with
// requires_age_gate until the visitor confirms. Content is withheld by SSR until
// the cookie is set, so it never ships pre-acknowledgment.
// `support`: the gate stands in front of something that carries the help-lines notice
// (src/lib/support-resources.ts): a Better Vice Club course, or the whole of Better Vice Club. The
// gate then shows 988 and 911 as links and points to /support BEFORE the enter button, because the
// gate stands in front of the alcohol, tobacco and drug courses (BAM, 2026-12-08). A course page
// passes supportEmphasis(...) !== null, so a gated Learn.WitUS course on another subject gets none.
// `minAge`: the age the visitor confirms, 18 (the school-wide gate and most gated courses) or 21 (a
// course with courses.age_gate_min_age = 21, such as a BVC Taster). The cookie keeps the highest age
// confirmed, so a 21 course shows this gate again to someone who confirmed only 18.
export function AgeGate({
  brand,
  hasSafety,
  support = false,
  minAge = DEFAULT_AGE_GATE_MIN_AGE,
  what = "This course is",
}: {
  brand: string;
  hasSafety: boolean;
  support?: boolean;
  minAge?: AgeGateMinAge;
  /** What the 21+ gate stands in front of, as the start of its first sentence. A course by default; the
   *  Tasting Journal's wine pages pass their own ("The wine pages of this journal are"). */
  what?: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const onConfirm = () =>
    startTransition(async () => {
      await confirmAge(minAge);
      router.refresh();
    });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-6 px-6"
    >
      <div>
        <p className="text-sm uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          {brand}
        </p>
        <h1 id="age-gate-title" className="mt-2 text-3xl font-bold">
          {minAge === 21 ? "Adults 21 and older only" : "Adults only"}
        </h1>
      </div>
      {minAge === 21 ? (
        <p className="text-neutral-600 dark:text-neutral-300">
          {what} for adults 21 and older. By entering you confirm you are 21 or older and
          understand this is educational content, not medical, legal, or harm-avoidance advice.
        </p>
      ) : (
        <p className="text-neutral-600 dark:text-neutral-300">
          This site is a cited education resource about vices and drugs, intended for adults. By
          entering you confirm you are 18 or older and understand this is educational content, not
          medical, legal, or harm-avoidance advice.
        </p>
      )}
      {support ? <AgeGateHelp /> : null}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onConfirm}
          disabled={pending}
          className="min-h-12 rounded-md px-5 font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
          style={{ backgroundColor: "var(--accent)" }}
        >
          {pending ? "Entering…" : `I am ${minAge} or older, enter`}
        </button>
        <a
          href="https://www.google.com"
          className="flex min-h-12 items-center justify-center rounded-md border border-neutral-300 px-5 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-700"
        >
          Leave
        </a>
      </div>
      {hasSafety ? (
        <Link href="/safety" className="text-sm underline">
          Safety &amp; responsible-use information
        </Link>
      ) : null}
    </div>
  );
}

const HELP_BUTTON =
  "inline-flex min-h-11 items-center justify-center rounded-md border border-neutral-300 px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-600";

/** The help block on the age gate. Values come from the same module as the /support page. */
function AgeGateHelp() {
  const { lifeline, emergency } = NOTICE_LINES;
  const call988 = lifeline.contacts.find((c) => c.kind === "call")!;
  const text988 = lifeline.contacts.find((c) => c.kind === "text")!;
  const call911 = emergency.contacts.find((c) => c.kind === "call")!;
  return (
    <aside
      aria-label="Help lines"
      className="rounded-lg border-2 bg-neutral-50 p-4 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
      style={{ borderColor: "var(--accent)" }}
    >
      <p className="font-semibold">If alcohol or drugs are hurting you or someone you know, help is free and confidential.</p>
      <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">
        Call or text 988, any time. If someone is in danger, call 911.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <a href={call988.href} className={HELP_BUTTON}>
          {call988.label}
        </a>
        <a href={text988.href} className={HELP_BUTTON}>
          {text988.label}
        </a>
        <a href={call911.href} className={HELP_BUTTON}>
          {call911.label}
        </a>
      </div>
      <Link
        href={SUPPORT_PATH}
        className="mt-2 inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        All help lines and resources
      </Link>
    </aside>
  );
}

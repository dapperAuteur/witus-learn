import Link from "next/link";
import {
  NOTICE_LINES,
  SUPPORT_PATH,
  hasSchoolWideNotice,
  hasSupportPage,
  supportEmphasis,
  type SupportEmphasis,
} from "@/lib/support-resources";

// The short "help lines" notice (src/lib/support-resources.ts). Renders nothing on a school without a
// support page, so every caller can drop it in unconditionally. Server component, no hooks.
//
//   strong   : above the content on the alcohol, tobacco and drug courses (and kava), with the 988,
//              SAMHSA and 911 lines as buttons.
//   standard : one boxed line with 988 and a link to the page, on every other Better Vice Club course
//              and lesson page and its home page, and on Learn.WitUS's copies of the other six
//              Season 1 episodes.
//
// Callers pick the notice through CourseSupportNotice (a course, lesson or episode page) or
// SchoolSupportNotice (a home page), never by checking the school themselves.
//
// Colors: the accent is used for the border and the button fill only. Text stays neutral, so its
// contrast does not depend on a school's accent; white on the BVC accent (#993C1D) is about 7:1.

const BUTTON =
  "inline-flex min-h-11 items-center justify-center rounded-md border border-transparent px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-500";
const BUTTON_STYLE = { backgroundColor: "var(--accent)", color: "var(--accent-fg, #fff)" } as const;
const QUIET_LINK =
  "inline-flex min-h-11 items-center rounded-md px-1 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";

export function SupportNotice({
  tenantSlug,
  variant,
  className = "",
}: {
  tenantSlug: string;
  variant: SupportEmphasis;
  className?: string;
}) {
  if (!hasSupportPage(tenantSlug)) return null;
  const { lifeline, samhsa, emergency } = NOTICE_LINES;
  const call988 = lifeline.contacts.find((c) => c.kind === "call")!;
  const text988 = lifeline.contacts.find((c) => c.kind === "text")!;
  const callSamhsa = samhsa.contacts.find((c) => c.kind === "call")!;
  const call911 = emergency.contacts.find((c) => c.kind === "call")!;

  if (variant === "strong") {
    return (
      <aside
        aria-label="Help lines"
        className={`mt-6 rounded-lg border-2 bg-neutral-50 p-4 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 ${className}`}
        style={{ borderColor: "var(--accent)" }}
      >
        <p className="font-semibold">If alcohol or drugs are hurting you or someone you know, help is free and confidential.</p>
        <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">
          Call or text 988, any time. SAMHSA&apos;s National Helpline is 1-800-662-HELP (4357). If someone is in danger,
          call 911.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={call988.href} className={BUTTON} style={BUTTON_STYLE}>
            {call988.label}
          </a>
          <a href={text988.href} className={BUTTON} style={BUTTON_STYLE}>
            {text988.label}
          </a>
          <a href={callSamhsa.href} className={BUTTON} style={BUTTON_STYLE}>
            Call SAMHSA
          </a>
          <a href={call911.href} className={BUTTON} style={BUTTON_STYLE}>
            {call911.label}
          </a>
        </div>
        <p className="mt-2 text-sm">
          <Link href={SUPPORT_PATH} className={QUIET_LINK}>
            All help lines and resources
          </Link>
        </p>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Help lines"
      className={`mt-8 rounded-lg border border-neutral-200 p-3 text-sm text-neutral-700 dark:border-neutral-800 dark:text-neutral-300 ${className}`}
    >
      <p>Need help with alcohol, drugs, or a crisis? Call or text 988, free and confidential, any time.</p>
      <div className="mt-1 flex flex-wrap gap-x-3">
        <a href={call988.href} className={QUIET_LINK}>
          {call988.label}
        </a>
        <a href={text988.href} className={QUIET_LINK}>
          {text988.label}
        </a>
        <Link href={SUPPORT_PATH} className={QUIET_LINK}>
          Help lines and resources
        </Link>
      </div>
    </aside>
  );
}

/** The standard notice on a school's home page: Better Vice Club only. Learn.WitUS has the page but
 *  carries the notice only on its Season 1 copies, so its home page stays as it was. */
export function SchoolSupportNotice({ tenantSlug }: { tenantSlug: string }) {
  if (!hasSchoolWideNotice(tenantSlug)) return null;
  return <SupportNotice tenantSlug={tenantSlug} variant="standard" />;
}

/**
 * The notice for one course or lesson page, at one place on it. A course gets exactly one: the strong
 * notice at the top (alcohol, tobacco, drugs, kava) or the standard one at the bottom. Nothing on a
 * school without a support page, and nothing on a Learn.WitUS course that is not a Season 1 copy.
 */
export function CourseSupportNotice({
  tenantSlug,
  course,
  placement,
}: {
  tenantSlug: string;
  course: { slug: string | null; seasonNumber: number | null };
  placement: "top" | "bottom";
}) {
  const emphasis = supportEmphasis(tenantSlug, course);
  if (!emphasis) return null;
  if (placement === "top" && emphasis !== "strong") return null;
  if (placement === "bottom" && emphasis !== "standard") return null;
  return <SupportNotice tenantSlug={tenantSlug} variant={emphasis} />;
}

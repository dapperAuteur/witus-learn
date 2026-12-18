import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getScopedDb } from "@/db/scoped";
import { requireTenant } from "@/lib/tenant";
import { brandName } from "@/lib/branding";
import { ogImageUrl } from "@/lib/og";
import {
  REVIEW_PAGE_DESCRIPTION,
  REVIEW_PAGE_TITLE,
  groupReviewRows,
  reviewOfferHref,
  reviewPageEnabled,
  type ReviewRow,
} from "@/lib/review-page";

// "Help review a course" (plan 107 section 2; BAM, 2026-12-17: questions 1 to 3 "go with recommendation").
// Every school lists its OWN courses that are waiting for review, through the tenant-scoped data layer
// (tests/isolation/review-page.db.test.ts), and a school's admin can switch the page off (Admin, Brand
// settings). It is not a recruiting page, so it is not gated on `flags.recruiting`: the page has to be
// live on bettervice.club, where the BVC post sends readers.
//
// It adds no form and stores nothing. Each row links to the course's own Coming soon page, opened at the
// existing offer form with "vet it" picked (src/components/course-interest-form.tsx); the offer lands on the
// instructor's existing panel. Never mentions money, a membership or a co-op.

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await requireTenant();
  if (!reviewPageEnabled(tenant.flags)) return { title: "Page not found" };
  const image = ogImageUrl({ title: REVIEW_PAGE_TITLE, subtitle: brandName(tenant) });
  return {
    title: REVIEW_PAGE_TITLE,
    description: REVIEW_PAGE_DESCRIPTION,
    openGraph: { title: REVIEW_PAGE_TITLE, description: REVIEW_PAGE_DESCRIPTION, images: [image] },
    twitter: { card: "summary_large_image", title: REVIEW_PAGE_TITLE, description: REVIEW_PAGE_DESCRIPTION, images: [image] },
  };
}

/** Above this many courses the category groups start closed, so a long list stays scannable on a phone. */
const OPEN_GROUPS_UP_TO = 20;

export default async function ReviewPage() {
  const sdb = await getScopedDb();
  if (!reviewPageEnabled(sdb.tenant.flags)) notFound();
  const brand = brandName(sdb.tenant);
  const rows = await sdb.listCoursesAwaitingReview();
  const needed = rows.filter((r) => r.reviewerNeeded).sort((a, b) => a.title.localeCompare(b.title));
  const groups = groupReviewRows(rows);
  const openGroups = rows.length <= OPEN_GROUPS_UP_TO;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">{REVIEW_PAGE_TITLE}</h1>
      <p className="mt-3 text-neutral-700 dark:text-neutral-300">
        Every course on {brand} is checked against its sources before it opens. The courses below are
        written and waiting for that check. If you know one of these subjects well, or you would read a
        course early and say what is confusing, broken or wrong, you can help it open.
      </p>

      <section aria-labelledby="review-how" className="mt-8">
        <h2 id="review-how" className="text-xl font-semibold">
          What reviewing involves
        </h2>
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-neutral-700 dark:text-neutral-300">
          <li>
            <strong>Pick a course</strong> below and open it. Its page says what the course covers and has a
            short form to put your name in.
          </li>
          <li>
            <strong>Say how you can help:</strong> test it, which means reading it early and sending notes, or
            vet it as a subject matter expert, which means checking each claim against the source the lesson
            cites. Tell the instructor a little about your background.
          </li>
          <li>
            <strong>The instructor decides.</strong> Putting your name in is a request, not a login. If the
            instructor says yes, you are sent a link that opens that one course when you sign in with the
            same email address.
          </li>
          <li>
            <strong>Read and check.</strong> You can read every lesson of that course and nothing else.
            Nothing you do is recorded: no progress, no scores and no certificate, so clicking through a quiz
            to check its wording changes nothing.
          </li>
        </ol>
      </section>

      {needed.length ? (
        <section aria-labelledby="review-needed" className="mt-10">
          <h2 id="review-needed" className="text-xl font-semibold">
            Courses that need a particular expert
          </h2>
          <ul className="mt-3 space-y-3">
            {needed.map((r) => (
              <ReviewCourseRow key={r.id} row={r} />
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="review-all" className="mt-10">
        <h2 id="review-all" className="text-xl font-semibold">
          All courses waiting for review ({rows.length})
        </h2>
        {rows.length === 0 ? (
          <p className="mt-3 text-neutral-700 dark:text-neutral-300">
            Nothing on {brand} is waiting for review right now. Courses appear here when they are written and
            ready to be checked.{" "}
            <Link href="/" className="font-medium underline" style={{ color: "var(--accent)" }}>
              Browse the catalog
            </Link>
          </p>
        ) : (
          <div className="mt-3 space-y-3">
            {groups.map((g) => (
              <details
                key={g.category}
                open={openGroups}
                className="rounded-lg border border-neutral-200 dark:border-neutral-800"
              >
                <summary className="flex min-h-11 cursor-pointer items-center px-4 py-2 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:min-h-12">
                  {g.category} ({g.rows.length})
                </summary>
                <ul className="space-y-3 px-4 pb-4">
                  {g.rows.map((r) => (
                    <ReviewCourseRow key={r.id} row={r} />
                  ))}
                </ul>
              </details>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function ReviewCourseRow({ row }: { row: ReviewRow }) {
  return (
    <li className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
      <h3 className="font-semibold">
        <Link href={row.href} className="hover:underline">
          {row.title}
        </Link>
      </h3>
      {row.description ? (
        <p className="mt-1 line-clamp-3 text-sm text-neutral-700 dark:text-neutral-300">{row.description}</p>
      ) : null}
      {row.reviewerNeeded ? (
        <p className="mt-2 text-sm">
          <span className="font-medium">Who is needed:</span> {row.reviewerNeeded}
        </p>
      ) : null}
      <Link
        href={reviewOfferHref(row.href)}
        className="mt-3 inline-flex min-h-11 items-center rounded-md px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:min-h-12"
        style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
      >
        Offer to review<span className="sr-only"> {row.title}</span>
      </Link>
    </li>
  );
}

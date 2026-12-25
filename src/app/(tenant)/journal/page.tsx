import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireTenant } from "@/lib/tenant";
import { getSession, isPlatformOwner } from "@/lib/session";
import { listJournalEntries } from "@/db/queries/tasting-journal";
import { JOURNAL_SUBJECTS, journalSubject } from "@/lib/tasters-journal";
import {
  JOURNAL_TITLE,
  canUseJournalSubject,
  entryHeadline,
  entryScore,
  entrySortDate,
  isJournalSubjectId,
} from "@/lib/tasting-journal-entry";
import { journalAccess } from "@/lib/tasting-journal-access";
import { JournalSignIn } from "@/components/tasting-journal/gates";

// My Tasting Journal (plan 107 section 4): a signed-in learner's private tasting notes, one entry per tasting,
// on the grids the Taster courses teach. Login-gated, so it carries no social card; it is reached from the
// account menu (src/components/site-header.tsx) on a school that has it on (flags.tastersJournal).

export const metadata: Metadata = {
  title: JOURNAL_TITLE,
  description: "Your private tasting notes, on the same grids the Taster courses teach.",
  robots: { index: false },
};

export default async function JournalPage() {
  const tenant = await requireTenant();
  const access = await journalAccess(tenant);
  if (!access.enabled) notFound();
  const session = await getSession();
  if (!session) return <JournalSignIn next="/journal" />;

  const all = await listJournalEntries(tenant.id, session.user.id);
  const visible = all.filter(
    (e) => isJournalSubjectId(e.subject) && canUseJournalSubject(journalSubject(e.subject), access.confirmed21),
  );
  const hidden = all.length - visible.length;
  // The owner-only recorder (plan 108) lives on an entry's own page, below its form. BAM looked for it here
  // first (2026-12-22), so the list says where it is. Same check as the entry page; nobody else sees this line.
  const isOwner = await isPlatformOwner(session.user.id);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold">{JOURNAL_TITLE}</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">
        One entry for each tasting, on the same grid the courses teach: notice in order, describe first, and only
        then say how much you liked it. Your entries are private: nobody else on {tenant.name} can see them.
      </p>
      {isOwner ? (
        <p className="mt-3 rounded-md bg-neutral-100 p-3 text-sm dark:bg-neutral-900">
          <strong>Recording a tasting</strong> (only you see this): a recording belongs to an entry, so start or open
          an entry, then choose <strong>Record this tasting</strong> at the top of its page.
        </p>
      ) : null}

      <section aria-labelledby="new-entry" className="mt-8">
        <h2 id="new-entry" className="text-lg font-semibold">
          Start an entry
        </h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {JOURNAL_SUBJECTS.filter((s) => canUseJournalSubject(s, access.confirmed21)).map((s) => (
            <li key={s.id} className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
              <Link
                href={`/journal/new/${s.id}`}
                className="inline-flex min-h-11 items-center text-base font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ color: "var(--accent)" }}
              >
                {s.title}
                {s.minAge ? ` (${s.minAge}+)` : ""}
              </Link>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{s.intro}</p>
              <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                The grid from {s.course.title}, lesson {s.lesson.title}.
              </p>
            </li>
          ))}
        </ul>
        {!access.confirmed21 ? (
          <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
            The wine pages are for readers 21 and older.{" "}
            <Link href="/journal/new/wine" className="underline">
              Confirm your age to open them
            </Link>
            .
          </p>
        ) : null}
      </section>

      <section aria-labelledby="entries" className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="entries" className="text-lg font-semibold">
            Your entries ({visible.length})
          </h2>
          {visible.length ? (
            <div className="flex flex-wrap gap-4 text-sm">
              <Link href="/journal/print" className="inline-flex min-h-11 items-center underline">
                Print or save as PDF
              </Link>
              <a href="/api/journal/export" download className="inline-flex min-h-11 items-center underline">
                Download as JSON
              </a>
            </div>
          ) : null}
        </div>
        {visible.length ? (
          <ul className="mt-3 divide-y divide-neutral-200 rounded-lg border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {visible.map((e) => {
              const subject = journalSubject(e.subject as Parameters<typeof journalSubject>[0]);
              const score = entryScore(subject, e.values);
              return (
                <li key={e.id}>
                  <Link
                    href={`/journal/${e.id}`}
                    className="block min-h-11 px-4 py-3 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:bg-neutral-900"
                  >
                    <span className="block font-medium">{entryHeadline(e.values)}</span>
                    <span className="block text-sm text-neutral-600 dark:text-neutral-400">
                      {entrySortDate(e.values, e.createdAt)} · {subject.title}
                      {score ? ` · ${score}` : ""}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
            No entries yet. Pick a page above the next time you taste something.
          </p>
        )}
        {hidden > 0 ? (
          <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
            {hidden === 1 ? "One entry is" : `${hidden} entries are`} on the wine pages, which show once you confirm
            you are 21 or older.
          </p>
        ) : null}
      </section>
    </main>
  );
}

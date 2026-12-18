import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireTenant } from "@/lib/tenant";
import { getSession } from "@/lib/session";
import { listJournalEntries } from "@/db/queries/tasting-journal";
import { ENTRY_FOOTER, ENTRY_HEADER, journalSubject } from "@/lib/tasters-journal";
import {
  JOURNAL_TITLE,
  canUseJournalSubject,
  entryHeadline,
  entrySortDate,
  formatJournalValue,
  isJournalSubjectId,
} from "@/lib/tasting-journal-entry";
import { journalAccess } from "@/lib/tasting-journal-access";
import { PrintButton } from "@/components/field-log/print-button";

export const metadata: Metadata = { title: `Print, ${JOURNAL_TITLE}`, robots: { index: false } };

type SearchParams = Promise<{ entry?: string | string[] }>;

// The readable copy of the journal: every entry the learner may see, or one (?entry=<id>), laid out for the
// browser's Print, then "Save as PDF". No PDF library, like the Field Log's export page. The JSON copy is
// /api/journal/export.
export default async function JournalPrintPage({ searchParams }: { searchParams: SearchParams }) {
  const tenant = await requireTenant();
  const access = await journalAccess(tenant);
  if (!access.enabled) notFound();
  const session = await getSession();
  if (!session) notFound();
  const sp = await searchParams;
  const only = typeof sp.entry === "string" ? sp.entry : null;

  const entries = (await listJournalEntries(tenant.id, session.user.id)).filter(
    (e) =>
      isJournalSubjectId(e.subject) &&
      canUseJournalSubject(journalSubject(e.subject), access.confirmed21) &&
      (only === null || e.id === only),
  );
  if (only !== null && entries.length === 0) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 print:max-w-none print:px-0 print:py-0">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href={only ? `/journal/${only}` : "/journal"} className="inline-flex min-h-11 items-center text-sm text-neutral-600 hover:underline dark:text-neutral-400">
          ← Back
        </Link>
        <PrintButton />
      </div>
      <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400 print:hidden">
        Choose “Save as PDF” as the destination to keep a copy. These are your notes.
      </p>

      <h1 className="mt-6 text-2xl font-bold">{JOURNAL_TITLE}</h1>
      {entries.length === 0 ? <p className="mt-3 text-sm">No entries yet.</p> : null}

      {entries.map((e) => {
        const subject = journalSubject(e.subject as Parameters<typeof journalSubject>[0]);
        const rows = (fields: typeof ENTRY_HEADER) =>
          fields
            .map((f) => ({ f, text: formatJournalValue(f, e.values[f.key]) }))
            .filter((r) => r.text);
        const header = rows(ENTRY_HEADER).filter((r) => r.f.key !== "product" && r.f.key !== "maker");
        const footer = rows(ENTRY_FOOTER);
        return (
          <article key={e.id} className="mt-8 break-inside-avoid border-t border-neutral-300 pt-4 dark:border-neutral-700">
            <h2 className="text-lg font-semibold">{entryHeadline(e.values)}</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {entrySortDate(e.values, e.createdAt)} · {subject.title}
            </p>
            {header.length ? (
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                {header.map(({ f, text }) => (
                  <Row key={f.key} label={f.label} text={text} />
                ))}
              </dl>
            ) : null}
            {subject.steps.map((st) => {
              const answered = st.fields
                .map((f) => ({ f, text: formatJournalValue(f, e.values[f.key]) }))
                .filter((r) => r.text);
              if (!answered.length) return null;
              return (
                <section key={st.key} className="mt-3">
                  <h3 className="text-sm font-semibold">{st.label}</h3>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    {answered.map(({ f, text }) => (
                      <Row key={f.key} label={f.label} text={text} />
                    ))}
                  </dl>
                </section>
              );
            })}
            {footer.length || e.photoUrl ? (
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                {footer.map(({ f, text }) => (
                  <Row key={f.key} label={f.label} text={text} />
                ))}
                {e.photoUrl ? <Row label="Photo" text={e.photoUrl} /> : null}
              </dl>
            ) : null}
          </article>
        );
      })}
    </main>
  );
}

function Row({ label, text }: { label: string; text: string }) {
  return (
    <>
      <dt className="text-neutral-600 dark:text-neutral-400">{label}</dt>
      <dd className="whitespace-pre-wrap [overflow-wrap:anywhere]">{text}</dd>
    </>
  );
}

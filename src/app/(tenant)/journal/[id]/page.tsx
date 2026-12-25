import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireTenant } from "@/lib/tenant";
import { getSession, isPlatformOwner } from "@/lib/session";
import { hasCloudinarySigning } from "@/lib/env";
import { getJournalEntry } from "@/db/queries/tasting-journal";
import { listEntryRecordings } from "@/db/queries/tasting-journal-recordings";
import { toRecordingView } from "@/lib/tasting-recordings";
import { journalSubject } from "@/lib/tasters-journal";
import { JOURNAL_TITLE, canUseJournalSubject, entryHeadline, isJournalSubjectId } from "@/lib/tasting-journal-entry";
import { journalAccess } from "@/lib/tasting-journal-access";
import { JournalEntryForm } from "@/components/tasting-journal/entry-form";
import { DeleteEntryButton } from "@/components/tasting-journal/delete-entry-button";
import { JournalWineGate } from "@/components/tasting-journal/gates";
import { TastingRecordingsPanel } from "@/components/tasting-journal/recordings-panel";

type Params = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: `Entry, ${JOURNAL_TITLE}`, robots: { index: false } };

// One of the learner's own entries, open for editing. Another learner's entry, another school's, and an unknown
// id are all the same 404 (tests/isolation/tasting-journal.db.test.ts). The platform owner also gets the
// recordings panel (plan 108); nobody else sees it, and every route behind it checks again.
export default async function JournalEntryPage({ params }: Params) {
  const { id } = await params;
  const tenant = await requireTenant();
  const access = await journalAccess(tenant);
  if (!access.enabled) notFound();
  const session = await getSession();
  if (!session) notFound();
  const entry = await getJournalEntry(tenant.id, session.user.id, id);
  if (!entry || !isJournalSubjectId(entry.subject)) notFound();
  const subject = journalSubject(entry.subject);
  if (!canUseJournalSubject(subject, access.confirmed21)) return <JournalWineGate tenant={tenant} />;
  const isOwner = await isPlatformOwner(session.user.id);
  const recordings = isOwner ? (await listEntryRecordings(tenant.id, session.user.id, entry.id)).map(toRecordingView) : [];

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/journal" className="inline-flex min-h-11 items-center text-sm text-neutral-600 hover:underline dark:text-neutral-400">
        ← {JOURNAL_TITLE}
      </Link>
      <h1 className="mt-2 text-2xl font-bold">{entryHeadline(entry.values)}</h1>
      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
        {subject.title} · written {entry.createdAt.toISOString().slice(0, 10)}
        {entry.updatedAt.getTime() - entry.createdAt.getTime() > 60_000
          ? `, changed ${entry.updatedAt.toISOString().slice(0, 10)}`
          : ""}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
        {isOwner ? (
          <a href="#recordings" className="inline-flex min-h-11 items-center font-semibold underline">
            Record this tasting
          </a>
        ) : null}
        <Link href={`/journal/print?entry=${entry.id}`} className="inline-flex min-h-11 items-center underline">
          Print this entry
        </Link>
        {entry.photoUrl ? (
          <a href={entry.photoUrl} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex min-h-11 items-center underline">
            Open the photo
          </a>
        ) : null}
      </div>
      <JournalEntryForm
        subject={subject}
        entryId={entry.id}
        initialValues={entry.values}
        initialPhotoUrl={entry.photoUrl}
      />
      {isOwner ? <TastingRecordingsPanel entryId={entry.id} recordings={recordings} ready={hasCloudinarySigning} /> : null}
      <div className="mt-10 border-t border-neutral-200 pt-6 dark:border-neutral-800">
        <DeleteEntryButton entryId={entry.id} recordings={recordings.length} />
      </div>
    </main>
  );
}

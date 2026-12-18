import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireTenant } from "@/lib/tenant";
import { getSession } from "@/lib/session";
import { journalSubject } from "@/lib/tasters-journal";
import { JOURNAL_TITLE, canUseJournalSubject, isJournalSubjectId } from "@/lib/tasting-journal-entry";
import { journalAccess } from "@/lib/tasting-journal-access";
import { JournalEntryForm } from "@/components/tasting-journal/entry-form";
import { JournalSignIn, JournalWineGate } from "@/components/tasting-journal/gates";

type Params = { params: Promise<{ subject: string }> };

export const metadata: Metadata = { title: `New entry, ${JOURNAL_TITLE}`, robots: { index: false } };

export default async function NewJournalEntryPage({ params }: Params) {
  const { subject: id } = await params;
  const tenant = await requireTenant();
  const access = await journalAccess(tenant);
  if (!access.enabled || !isJournalSubjectId(id)) notFound();
  const subject = journalSubject(id);
  // Wine past the 21+ gate only: the grid is not rendered until the visitor has confirmed their age.
  if (!canUseJournalSubject(subject, access.confirmed21)) return <JournalWineGate tenant={tenant} />;
  const session = await getSession();
  if (!session) return <JournalSignIn next={`/journal/new/${id}`} />;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/journal" className="inline-flex min-h-11 items-center text-sm text-neutral-600 hover:underline dark:text-neutral-400">
        ← {JOURNAL_TITLE}
      </Link>
      <h1 className="mt-2 text-2xl font-bold">New entry: {subject.title}</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">{subject.intro}</p>
      <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
        The grid from {subject.course.title}, lesson {subject.lesson.title}. Fill in what you noticed; leave the rest
        blank.
      </p>
      <JournalEntryForm subject={subject} />
    </main>
  );
}

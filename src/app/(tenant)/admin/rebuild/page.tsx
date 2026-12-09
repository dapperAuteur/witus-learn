import type { Metadata } from "next";
import Link from "next/link";
import { requirePlatformOwner } from "@/lib/session";
import { Markdown } from "@/components/markdown";
import { RebuildNoteField } from "@/components/rebuild-note-field";
import { rebuildNotesByKey } from "@/db/queries/rebuild-notes";
import type { RebuildRoadmapNote } from "@/db/schema";
import {
  REBUILD_AFTER,
  REBUILD_METHOD,
  REBUILD_NOTE_MAX,
  REBUILD_STAGES,
  REBUILD_STAGE_LABEL,
  REBUILD_WAVES,
  WAITING_ON_LABEL,
  courseRowKey,
  rebuildCourseTotal,
  rebuildStageCounts,
  rowActions,
  seriesRowKey,
  waveRowKey,
  type RebuildStage,
  type RowActions,
  type WaitingOn,
} from "@/lib/rebuild-roadmap";

export const metadata: Metadata = { title: "Course rebuild roadmap" };

// Owner-only roadmap for rebuilding the pre-method courses to course rubric v1.7, in BAM's priority
// order. The waves, stages and next steps are the committed module src/lib/rebuild-roadmap.ts; the
// note under each row is BAM's, saved in rebuild_roadmap_notes (migration 0088) and read by Claude
// sessions with `pnpm rebuild:notes`. Not tenant content: it lists courses on every school, so it is
// gated on the platform owner, like /admin/roadmap.
const STAGE_CLASS: Record<RebuildStage, string> = {
  queued: "border-neutral-300 text-neutral-700 dark:border-neutral-700 dark:text-neutral-300",
  "packet-sent": "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200",
  "packet-approved": "border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200",
  "brief-approved": "border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200",
  building: "border-violet-300 bg-violet-50 text-violet-900 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-200",
  "in-review": "border-violet-300 bg-violet-50 text-violet-900 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-200",
  shipped: "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200",
};

const WAITING_CLASS: Record<WaitingOn, string> = {
  bam: "font-semibold text-amber-800 dark:text-amber-300",
  claude: "text-neutral-700 dark:text-neutral-300",
  reviewer: "text-violet-800 dark:text-violet-300",
  nobody: "text-emerald-800 dark:text-emerald-300",
};

function StageChip({ stage }: { stage: RebuildStage }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium ${STAGE_CLASS[stage]}`}>
      {REBUILD_STAGE_LABEL[stage]}
    </span>
  );
}

function ActionCells({ a }: { a: RowActions }) {
  return (
    <>
      <td className="px-3 py-2 text-xs">{a.bam}</td>
      <td className="px-3 py-2 text-xs">{a.claude}</td>
      <td className="px-3 py-2 text-xs">
        <span className={WAITING_CLASS[a.waitingOn]}>{WAITING_ON_LABEL[a.waitingOn]}</span>
        {a.dependsOn ? <span className="mt-1 block text-neutral-600 dark:text-neutral-400">Also waits on: {a.dependsOn}</span> : null}
      </td>
    </>
  );
}

function NoteRow({
  rowKey,
  label,
  notes,
  notesOk,
}: {
  rowKey: string;
  label: string;
  notes: Map<string, RebuildRoadmapNote>;
  notesOk: boolean;
}) {
  const n = notes.get(rowKey);
  return (
    <tr className="border-b border-neutral-200 dark:border-neutral-800">
      <td colSpan={5} className="px-3 pb-3">
        {/* Sticky, and no wider than the screen, so the note stays in view while the table scrolls. */}
        <div className="sticky left-3 max-w-[calc(100vw-3rem)] sm:max-w-xl">
          <RebuildNoteField
            rowKey={rowKey}
            label={label}
            initialNote={n?.note ?? ""}
            initialUpdatedAt={n?.updatedAt.toISOString() ?? null}
            maxLength={REBUILD_NOTE_MAX}
            disabled={!notesOk}
          />
        </div>
      </td>
    </tr>
  );
}

export default async function RebuildRoadmapPage() {
  await requirePlatformOwner();
  const counts = rebuildStageCounts();
  const total = rebuildCourseTotal();

  // Notes live in the database; the roadmap itself does not. If the table is missing (migration 0088
  // not run yet) the page still renders, with the fields disabled and a notice.
  let notes = new Map<string, RebuildRoadmapNote>();
  let notesOk = true;
  try {
    notes = await rebuildNotesByKey();
  } catch (err) {
    notesOk = false;
    console.error("rebuild roadmap notes unavailable", err);
  }

  const waitingOnYou = REBUILD_WAVES.reduce(
    (n, w) => n + w.courses.filter((c) => rowActions(c).waitingOn === "bam").length,
    0,
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight">Course rebuild roadmap</h1>
      <p className="mt-2 max-w-3xl text-sm text-neutral-700 dark:text-neutral-300">
        Every course built before the sources-first method is rebuilt to course rubric v1.7, in the order below. The old
        edition is archived with its label, never deleted. Each row says what you do next, what Claude does next, and who
        is waiting on whom; the note under it is yours, for Claude and for later. Program plan:{" "}
        <code>plans/101-rebuild-pre-rubric-courses-program.md</code> (local). Product roadmap:{" "}
        <Link href="/admin/roadmap" className="underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2" style={{ color: "var(--accent)" }}>
          /admin/roadmap
        </Link>
        .
      </p>

      {!notesOk ? (
        <p className="mt-4 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          Notes are switched off until migration 0088 (<code>rebuild_roadmap_notes</code>) has run on this database.
        </p>
      ) : null}

      <section aria-labelledby="rebuild-summary" className="mt-6">
        <h2 id="rebuild-summary" className="text-lg font-semibold">
          Where it stands: {total} courses, {waitingOnYou} waiting on you
        </h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {REBUILD_STAGES.map((s) => (
            <li key={s} className="flex items-center gap-1 text-sm">
              <StageChip stage={s} />
              <span className="tabular-nums">{counts[s]}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="rebuild-method" className="mt-8">
        <h2 id="rebuild-method" className="text-lg font-semibold">The method, for every course</h2>
        <ol className="mt-2 max-w-3xl list-decimal space-y-2 pl-5 text-sm">
          {REBUILD_METHOD.map((step, i) => (
            <li key={i}>
              <Markdown>{step}</Markdown>
            </li>
          ))}
        </ol>
      </section>

      {REBUILD_WAVES.map((wave) => {
        const waveNote = notes.get(waveRowKey(wave.id));
        return (
          <section key={wave.id} aria-labelledby={`wave-${wave.id}`} className="mt-10">
            <h2 id={`wave-${wave.id}`} className="text-lg font-semibold">
              {wave.priority ? `${wave.priority}. ` : ""}
              {wave.title}
            </h2>
            <p className="mt-1 text-sm font-medium">{wave.status}</p>
            <p className="mt-1 max-w-3xl text-sm text-neutral-600 dark:text-neutral-400">{wave.why}</p>
            <div className="mt-2 max-w-xl">
              <RebuildNoteField
                rowKey={waveRowKey(wave.id)}
                label={`Notes on ${wave.title} as a whole`}
                initialNote={waveNote?.note ?? ""}
                initialUpdatedAt={waveNote?.updatedAt.toISOString() ?? null}
                maxLength={REBUILD_NOTE_MAX}
                disabled={!notesOk}
              />
            </div>

            <div className="mt-3 overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
              <table className="w-full min-w-[56rem] text-left text-sm">
                <thead className="bg-neutral-50 text-xs uppercase tracking-wide text-neutral-600 dark:bg-neutral-900 dark:text-neutral-400">
                  <tr>
                    <th scope="col" className="px-3 py-2">Course</th>
                    <th scope="col" className="px-3 py-2">Stage</th>
                    <th scope="col" className="px-3 py-2">You do next</th>
                    <th scope="col" className="px-3 py-2">Claude does next</th>
                    <th scope="col" className="px-3 py-2">Who waits on whom</th>
                  </tr>
                </thead>
                <tbody>
                  {wave.courses.map((c) => {
                    const key = courseRowKey(c);
                    return [
                      <tr key={key} className="align-top">
                        <td className="px-3 py-2">
                          <span className="font-medium">{c.title}</span>
                          <span className="block text-xs text-neutral-500">
                            {c.school}/{c.slug}
                            {c.task ? ` · ${c.task}` : ""}
                          </span>
                          {c.note ? <span className="mt-1 block text-xs text-neutral-600 dark:text-neutral-400">{c.note}</span> : null}
                        </td>
                        <td className="px-3 py-2">
                          <StageChip stage={c.stage} />
                        </td>
                        <ActionCells a={rowActions(c)} />
                      </tr>,
                      <NoteRow key={`${key}:note`} rowKey={key} label={`Notes on ${c.title}`} notes={notes} notesOk={notesOk} />,
                    ];
                  })}
                  {wave.series
                    ? [
                        <tr key={seriesRowKey(wave.series.slugPrefix)} className="align-top">
                          <td className="px-3 py-2">
                            <span className="font-medium">
                              {wave.series.count} courses, <code>{wave.series.slugPrefix}*</code>
                            </span>
                            <span className="block text-xs text-neutral-500">{wave.series.school}</span>
                            <span className="mt-1 block text-xs text-neutral-600 dark:text-neutral-400">{wave.series.note}</span>
                          </td>
                          <td className="px-3 py-2">
                            <StageChip stage={wave.series.stage} />
                          </td>
                          <ActionCells a={rowActions(wave.series)} />
                        </tr>,
                        <NoteRow
                          key={`${seriesRowKey(wave.series.slugPrefix)}:note`}
                          rowKey={seriesRowKey(wave.series.slugPrefix)}
                          label={`Notes on the ${wave.series.slugPrefix}* series`}
                          notes={notes}
                          notesOk={notesOk}
                        />,
                      ]
                    : null}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      <p className="mt-10 max-w-3xl text-sm text-neutral-700 dark:text-neutral-300">{REBUILD_AFTER}</p>
    </main>
  );
}

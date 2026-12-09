import type { Metadata } from "next";
import Link from "next/link";
import { requirePlatformOwner } from "@/lib/session";
import { Markdown } from "@/components/markdown";
import {
  REBUILD_AFTER,
  REBUILD_METHOD,
  REBUILD_STAGES,
  REBUILD_STAGE_LABEL,
  REBUILD_WAVES,
  rebuildCourseTotal,
  rebuildStageCounts,
  type RebuildStage,
} from "@/lib/rebuild-roadmap";

export const metadata: Metadata = { title: "Course rebuild roadmap" };

// Owner-only roadmap for rebuilding the pre-method courses to course rubric v1.7, wave by wave.
// The data is the committed module src/lib/rebuild-roadmap.ts; the full program plan and every
// packet stay in gitignored plans/. Not tenant content: it lists courses on every school, so it
// is gated on the platform owner, like /admin/roadmap.
const STAGE_CLASS: Record<RebuildStage, string> = {
  queued: "border-neutral-300 text-neutral-700 dark:border-neutral-700 dark:text-neutral-300",
  "packet-sent": "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200",
  "packet-approved": "border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200",
  "brief-approved": "border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200",
  building: "border-violet-300 bg-violet-50 text-violet-900 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-200",
  "in-review": "border-violet-300 bg-violet-50 text-violet-900 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-200",
  shipped: "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200",
};

function StageChip({ stage }: { stage: RebuildStage }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium ${STAGE_CLASS[stage]}`}>
      {REBUILD_STAGE_LABEL[stage]}
    </span>
  );
}

export default async function RebuildRoadmapPage() {
  await requirePlatformOwner();
  const counts = rebuildStageCounts();
  const total = rebuildCourseTotal();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight">Course rebuild roadmap</h1>
      <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
        Every course built before the sources-first method is rebuilt to course rubric v1.7, one wave at a time. The old
        edition is archived with its label, never deleted. Program plan: <code>plans/101-rebuild-pre-rubric-courses-program.md</code>{" "}
        (local). Product roadmap: <Link href="/admin/roadmap" className="underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2" style={{ color: "var(--accent)" }}>/admin/roadmap</Link>.
      </p>

      <section aria-labelledby="rebuild-summary" className="mt-6">
        <h2 id="rebuild-summary" className="text-lg font-semibold">
          Where it stands: {total} courses in the listed waves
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
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm">
          {REBUILD_METHOD.map((step, i) => (
            <li key={i}>
              <Markdown>{step}</Markdown>
            </li>
          ))}
        </ol>
      </section>

      {REBUILD_WAVES.map((wave) => (
        <section key={wave.id} aria-labelledby={`wave-${wave.id}`} className="mt-10">
          <h2 id={`wave-${wave.id}`} className="text-lg font-semibold">
            {wave.title}
          </h2>
          <p className="mt-1 text-sm font-medium">{wave.status}</p>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{wave.why}</p>

          {wave.courses.length > 0 ? (
            <div className="mt-3 overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead className="bg-neutral-50 text-xs uppercase tracking-wide text-neutral-600 dark:bg-neutral-900 dark:text-neutral-400">
                  <tr>
                    <th scope="col" className="px-3 py-2">Course</th>
                    <th scope="col" className="px-3 py-2">School</th>
                    <th scope="col" className="px-3 py-2">Stage</th>
                    <th scope="col" className="px-3 py-2">Next step</th>
                  </tr>
                </thead>
                <tbody>
                  {wave.courses.map((c) => (
                    <tr key={`${c.school}/${c.slug}`} className="border-t border-neutral-200 align-top dark:border-neutral-800">
                      <td className="px-3 py-2">
                        <span className="font-medium">{c.title}</span>
                        <span className="block text-xs text-neutral-500">{c.slug}</span>
                        {c.note ? <span className="mt-1 block text-xs text-neutral-600 dark:text-neutral-400">{c.note}</span> : null}
                      </td>
                      <td className="px-3 py-2 text-xs">{c.school}</td>
                      <td className="px-3 py-2">
                        <StageChip stage={c.stage} />
                      </td>
                      <td className="px-3 py-2 text-xs">{c.task ?? "Its packet, in wave order"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {wave.series ? (
            <p className="mt-3 rounded-lg border border-neutral-200 p-3 text-sm dark:border-neutral-800">
              <StageChip stage={wave.series.stage} />{" "}
              <span className="font-medium">
                {wave.series.count} courses, <code>{wave.series.slugPrefix}*</code> on {wave.series.school}.
              </span>{" "}
              {wave.series.note}
            </p>
          ) : null}
        </section>
      ))}

      <p className="mt-10 text-sm text-neutral-700 dark:text-neutral-300">{REBUILD_AFTER}</p>
    </main>
  );
}

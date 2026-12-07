import Link from "next/link";
import type { Metadata } from "next";
import { requireTenant } from "@/lib/tenant";
import { getSession } from "@/lib/session";
import { getActiveLearner } from "@/lib/active-learner";
import { getLearnerDashboard, getLearnerStats, getSpecializations } from "@/db/queries/dashboard";
import { listPathCertificates } from "@/db/queries/path-certificates";
import { listStudentOverridesWithCourse } from "@/db/queries/overrides";
import { getRecallHistory } from "@/db/queries/recall";
import { ProgressBar, WeekBars } from "@/components/progress-bits";
import { DashboardProfileForm } from "@/components/dashboard-profile-form";
import { OfflineDownloadsSummary } from "@/components/offline-downloads-manager";
import { RecallHistoryView } from "@/components/recall-history";

export const metadata: Metadata = { title: "Your dashboard" };

// A labeled stat: the visible value/label/hint are aria-hidden and the whole tile carries
// one combined aria-label, so screen readers announce it once instead of twice.
function StatTile({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div
      role="group"
      aria-label={hint ? `${label}: ${value}, ${hint}` : `${label}: ${value}`}
      className="rounded-2xl border border-neutral-200 bg-white p-4 text-center dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div aria-hidden="true" className="text-2xl font-extrabold tabular-nums">
        {value}
      </div>
      <div aria-hidden="true" className="mt-1 text-xs font-semibold uppercase tracking-wide text-neutral-600">
        {label}
      </div>
      {hint ? (
        <div aria-hidden="true" className="mt-0.5 text-[11px] text-neutral-400">
          {hint}
        </div>
      ) : null}
    </div>
  );
}

// The learner's stats hub: streaks, recall/quiz performance, XP + badges (gated per the
// tenant's gamification dose), earned credentials, and self-serve profile editing. Links
// out to /my-courses for the full enrolled-course grid. TENANT-SCOPED — every stat comes
// from getLearnerDashboard / getLearnerStats, both of which filter by tenant.id.
export default async function DashboardPage() {
  const tenant = await requireTenant();
  const session = await getSession();

  if (!session) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-12">
        <h1 className="text-2xl font-bold">Your dashboard</h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-400">
          Please{" "}
          <Link href="/login" className="underline">
            sign in
          </Link>{" "}
          to see your stats and manage your profile.
        </p>
      </main>
    );
  }

  // Stats reflect whoever the parent is currently studying as (self, or a managed child) —
  // getActiveLearner re-verifies the "act-as" cookie server-side on every call. The profile
  // section below stays on the signed-in account regardless (see "Manage your profile").
  const learner = await getActiveLearner(session);
  const activeLearnerId = learner?.id ?? session.user.id;
  // Same gate as the tenant home / learner-dashboard.tsx: XP + badges only show at the
  // "full" gamification dose; streak/week are shown regardless (they're "light" content).
  const gamification = tenant.flags.gamification ?? "light";
  const full = gamification === "full";
  const [dashboard, stats, recallHistory, specializations, adjustments, pathCertificates] = await Promise.all([
    getLearnerDashboard(tenant.id, activeLearnerId),
    getLearnerStats(tenant.id, activeLearnerId),
    getRecallHistory(tenant.id, activeLearnerId),
    // The dose decides whether a badge-faced set exists here at all (none on "off").
    getSpecializations(tenant.id, activeLearnerId, gamification),
    listStudentOverridesWithCourse(tenant.id, activeLearnerId),
    // Stored path certificates (src/lib/path-certificates.ts). A failed read costs the links, not
    // the dashboard: the rows below still render from the computed status.
    listPathCertificates(tenant.id, activeLearnerId).catch((err) => {
      console.error("[dashboard] path certificates could not be read.", err);
      return [];
    }),
  ]);
  // Only specializations the learner has STARTED (or earned). An untouched track renders
  // nothing: listing every possible combination would bury the credentials that are real.
  const startedSpecializations = specializations.filter((s) => s.completedCount > 0);
  const certificateTokenBySet = new Map(pathCertificates.map((c) => [c.specializationSlug, c.verificationToken]));
  // A certificate whose set is no longer computed here (a course in it was unpublished or archived
  // after it was earned) still stands as a record, so it keeps a row. A badge-faced one follows
  // the dose: on "off" it is not listed.
  const liveSetSlugs = new Set(specializations.map((s) => s.slug));
  const standingCertificates = pathCertificates.filter(
    (c) => !liveSetSlugs.has(c.specializationSlug) && (gamification !== "off" || !c.badgeIcon),
  );
  const { streak, bestStreak, week, courses, xp, level, xpIntoLevel, xpForLevel } = dashboard;
  const lessonsCompleted = courses.reduce((sum, c) => sum + c.completed, 0);

  // A badge-faced set the learner has started joins the Badges row, dimmed until it is earned,
  // exactly like the seven progress badges.
  const badges = [
    ...dashboard.badges,
    ...startedSpecializations
      .filter((s) => s.badge)
      .map((s) => ({ key: `set-${s.slug}`, label: s.badge!.label, icon: s.badge!.icon, earned: s.earned })),
  ];
  const earnedBadges = badges.filter((b) => b.earned);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-2xl font-bold">Your dashboard</h1>
        <Link href="/my-courses" className="shrink-0 text-sm font-medium underline" style={{ color: "var(--accent)" }}>
          See all my courses →
        </Link>
      </div>

      <section aria-label="Your stats" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatTile label="Current streak" value={`🔥 ${streak}`} hint={`${streak === 1 ? "day" : "days"}`} />
        <StatTile label="Best streak" value={String(bestStreak)} hint={`${bestStreak === 1 ? "day" : "days"}`} />
        <StatTile label="Lessons completed" value={String(lessonsCompleted)} />
        <StatTile
          label="Recall accuracy"
          value={`${stats.recallAccuracy}%`}
          hint={stats.recallTotal > 0 ? `${stats.recallGotIt} of ${stats.recallTotal} got it` : "no attempts yet"}
        />
        <StatTile
          label="Quiz average"
          value={`${stats.quizAvg}%`}
          hint={`${stats.quizCount} attempt${stats.quizCount === 1 ? "" : "s"}`}
        />
      </section>

      <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">This week</h2>
        <div className="mt-3">
          <WeekBars week={week} />
        </div>
      </section>

      {/* Check-yourself / quick-recall history: what was missed, when, how often — plus the
          "review again" spaced-recall list. Covers BOTH the inline :::reveal checks and the
          recall cards, since both grade into recall_attempts. */}
      <section aria-label="Check-yourself history" className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Check-yourself history</h2>
        <RecallHistoryView history={recallHistory} />
      </section>

      {full ? (
        <section aria-label="Level and badges" className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Level {level}</h2>
              <span className="text-xs font-medium tabular-nums text-neutral-600">{xp.toLocaleString()} XP</span>
            </div>
            <div className="mt-3">
              <ProgressBar percent={(xpIntoLevel / xpForLevel) * 100} />
            </div>
            <p className="mt-2 text-xs text-neutral-600">
              {xpForLevel - xpIntoLevel} XP to level {level + 1}
            </p>
          </div>

          {earnedBadges.length > 0 ? (
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Badges</h2>
              <ul className="mt-3 flex flex-wrap gap-3">
                {badges.map((b) => (
                  <li
                    key={b.key}
                    title={b.label}
                    className={`flex flex-col items-center gap-1 text-center ${b.earned ? "" : "opacity-30 grayscale"}`}
                  >
                    <span className="text-2xl" aria-hidden>
                      {b.icon}
                    </span>
                    <span className="w-14 text-[10px] leading-tight text-neutral-600">{b.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      <section className="mt-8">
        {adjustments.length > 0 ? (
          <section aria-label="Teacher adjustments to your record" className="mb-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">
              Adjustments
            </h2>
            <p className="mt-1 text-xs text-neutral-600">
              A teacher adjusted these values. Your recorded attempts are unchanged and both
              values are shown wherever your grades appear.
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {adjustments.map((a) => (
                <li key={a.id} className="rounded-lg border border-neutral-200 p-2 dark:border-neutral-800">
                  <span className="font-medium">{a.courseTitle ?? "A course"}</span>:{" "}
                  {a.kind === "quiz_score"
                    ? `quiz score adjusted to ${Number(a.value)}%`
                    : a.kind === "course_complete"
                      ? "course marked complete (display only)"
                      : "lesson marked complete"}
                  <span className="block text-xs text-neutral-600">
                    {a.createdAt.toISOString().slice(0, 10)} · {a.reason}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Credentials</h2>
        {stats.credentials.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-600">Finish a course to earn your first credential.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {stats.credentials.map((c) => (
              <li key={c.token}>
                <Link
                  href={`/verify/${c.token}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white p-4 hover:border-current dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <span className="font-medium">{c.courseTitle}</span>
                  <span className="shrink-0 text-xs text-neutral-600">
                    {c.completedAt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {startedSpecializations.length > 0 ? (
          <div className="mt-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Specializations</h3>
            <p className="mt-1 text-xs text-neutral-600">
              A specialization is earned here by completing all of its courses. It is a record on
              this site, not an external certification or license.
            </p>
            <ul className="mt-3 space-y-3">
              {startedSpecializations.map((s) => (
                <li
                  key={s.slug}
                  className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium">
                      {/* The set's emoji face, at "light" and "full" (a school on "off" has no
                          badge-faced set at all). Dimmed until earned, like the Badges row. */}
                      {s.badge ? (
                        <span
                          role="img"
                          aria-label={`${s.badge.label} badge${s.earned ? "" : ", not earned yet"}`}
                          className={`mr-2 text-xl ${s.earned ? "" : "opacity-40 grayscale"}`}
                        >
                          {s.badge.icon}
                        </span>
                      ) : null}
                      {s.title}
                    </span>
                    {s.earned && s.earnedAt ? (
                      <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                        Earned{" "}
                        {s.earnedAt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                      </span>
                    ) : (
                      <span className="shrink-0 text-xs font-medium tabular-nums text-neutral-600">
                        {s.completedCount} of {s.courses.length} courses
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-neutral-600">{s.description}</p>
                  <ul className="mt-2 space-y-1 text-sm">
                    {s.courses.map((c) => (
                      <li key={c.courseSlug} className="flex items-center gap-2">
                        <span aria-hidden="true">{c.completed ? "✓" : "○"}</span>
                        {c.completed && c.verificationToken ? (
                          <Link href={`/verify/${c.verificationToken}`} className="underline">
                            {c.title}
                          </Link>
                        ) : (
                          <span className="text-neutral-600">{c.title}</span>
                        )}
                        <span className="sr-only">{c.completed ? "completed" : "not completed yet"}</span>
                      </li>
                    ))}
                  </ul>
                  {!s.earned ? (
                    <p className="mt-2 text-xs text-neutral-600">
                      Still to finish: {s.remaining.map((c) => c.title).join(", ")}
                    </p>
                  ) : certificateTokenBySet.has(s.slug) ? (
                    <Link
                      href={`/verify/path/${certificateTokenBySet.get(s.slug)}`}
                      className="mt-2 inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-2"
                      style={{ color: "var(--accent)" }}
                    >
                      Open your path certificate, a page you can share
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {standingCertificates.length > 0 ? (
          <div className="mt-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Earlier path certificates</h3>
            <p className="mt-1 text-xs text-neutral-600">
              Earned here before one of the courses changed. The certificate still stands as a
              record of what you finished.
            </p>
            <ul className="mt-3 space-y-2">
              {standingCertificates.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/verify/path/${c.verificationToken}`}
                    className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white p-4 hover:border-current dark:border-neutral-800 dark:bg-neutral-900"
                  >
                    <span className="font-medium">{c.title}</span>
                    <span className="shrink-0 text-xs text-neutral-600">
                      {c.earnedAt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {/* Discoverability only — the manager itself lives at /downloads, which is DB-free and
          precached so it still works with no network. This card reads the browser's own caches
          client-side, so it never adds a server round-trip to the dashboard. */}
      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Downloads</h2>
        <OfflineDownloadsSummary />
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Manage your profile</h2>
        {learner?.isChild ? (
          <p className="mt-1 text-xs text-neutral-600">
            This is your account, {learner.name ?? "the learner above"} is a managed profile.
          </p>
        ) : null}
        <div className="mt-3">
          <DashboardProfileForm />
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { loadCourseView } from "@/lib/course-access";
import { lessonAccess, type LessonLockReason } from "@/lib/gating";
import { LessonPlayer } from "@/components/lesson-player";
import { LessonViewPing } from "@/components/lesson-view-ping";
import { MarkCompleteButton } from "@/components/mark-complete-button";
import { SeriesContinuesNotice } from "@/components/series-continues-notice";
import { RecallPlayer } from "@/components/recall-player";
import { ProgressBar } from "@/components/progress-bits";
import { CurriculumFeedback } from "@/components/curriculum-feedback";
import { NotesPanel } from "@/components/notes-panel";
import { AnnotationLayer } from "@/components/annotation-layer";
import { UnvettedDisclosure } from "@/components/unvetted-disclosure";
import { isOpenWhileUnvetted } from "@/lib/vetting";
import { AssignmentSubmit } from "@/components/assignment-submit";
import { getSubmission } from "@/db/queries/assignments";
import { buildCrossroads } from "@/lib/crossroads";
import { entitiesInLesson } from "@/lib/entities";
import { cachedCourseLesson, cachedPublishedCourseSlugs } from "@/lib/public-cache";
import { listApprovedCrossLinkTargets } from "@/db/queries/cross-links";
import { listCourseLocations } from "@/db/queries/lesson-locations";
import {
  buildCrossLinkTargets,
  relatedCourseLinks,
  type RelatedCourseLink,
} from "@/lib/cross-links";
import { hasAgeConsentCookie } from "@/lib/age-gate";
import { toAgeGateMinAge } from "@/lib/age-gate-rules";
import { AgeGate } from "@/components/age-gate";
import { isArchived } from "@/lib/archived-edition";
import { getReplacementCourse } from "@/db/queries/catalog";
import { ArchivedEditionBanner } from "@/components/archived-edition-banner";
import { MetricsTrackerCta } from "@/components/metrics-tracker-cta";
import { SaveOfflineButton } from "@/components/save-offline-button";
import type { OfflineLessonMeta, SavableLesson } from "@/lib/offline";
import { ShareButton } from "@/components/share-button";
import { isDirectMediaFile } from "@/lib/media";
import { brandName } from "@/lib/branding";
import { ogImageUrl } from "@/lib/og";
import { getScopedDb } from "@/db/scoped";
import { isPlatformOwner } from "@/lib/session";
import { VERDICT_BLOCK_SENTENCE, hasReviewerCredential, verdictBlockReason, type Verdict } from "@/lib/lesson-review";
import { summarizeLessonReview, type LessonReviewSummary } from "@/lib/lesson-review-summary";
import { ReleaseNeedsBox } from "@/components/release-needs-box";
import { LessonObjectivesBox } from "@/components/lesson-objectives-box";
import { LessonVerdictForm, type VerdictNeed } from "@/components/lesson-verdict-form";
import { displayTourTitle, isEmptyTourSlot } from "@/lib/field-log-tour";
import { liveToursForCourse } from "@/lib/lesson-tours";
import { CourseSupportNotice } from "@/components/support-notice";
import { supportEmphasis } from "@/lib/support-resources";

// Reported 2026-08-26: "pages don't maintain complete status when I revisit page to review."
// The completion IS persisted (lesson_progress.completed_at was set in prod for the reported
// lesson), and MarkCompleteButton already calls router.refresh(), so the write path and the read
// path are both fine. What the learner saw was a CACHED render of a page whose entire body is
// per-learner: completedLessonIds, gating, notes, recall. Navigating away and back could serve a
// payload rendered before the completion. This page has no cacheable form, so it says so.
export const dynamic = "force-dynamic";

type Params = {
  params: Promise<{ username: string; courseSlug: string; lessonSlug: string }>;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { username, courseSlug, lessonSlug } = await params;
  const view = await loadCourseView(username, courseSlug);
  const lesson = view?.lessons.find((l) => l.slug === lessonSlug);
  if (!view || !lesson) return { title: "Lesson" };
  // A live tour from the field drops the "(360 tour, forthcoming)" suffix (plans/93 section 2).
  const title = isEmptyTourSlot(lesson, false)
    ? displayTourTitle(lesson.title, (await liveToursForCourse(view.course.id, [lesson])).has(lesson.id))
    : lesson.title;
  const description = `${title}, part of ${view.course.title}.`;
  const image = ogImageUrl({ title, subtitle: view.course.title });
  return {
    title,
    description,
    openGraph: { type: "article", title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const LOCK_COPY: Record<LessonLockReason, string> = {
  draft: "This lesson is not available.",
  unvetted: "This course is still being reviewed. Its lessons open once it is published in full.",
  locked: "Enrollment is required for this lesson (coming in a later phase).",
  sequential: "Complete the previous lessons first to unlock this one.",
};

export default async function LessonPage({ params }: Params) {
  const { username, courseSlug, lessonSlug } = await params;
  const view = await loadCourseView(username, courseSlug);
  if (!view) notFound();

  // The list carries summaries only; the one lesson this page renders is loaded whole. Found in the
  // list FIRST, so a draft or a coming-soon course still 404s exactly as before.
  const listed = view.lessons.find((l) => l.slug === lessonSlug);
  if (!listed) notFound();
  const lesson = await cachedCourseLesson(view.course.id, listed.id);
  if (!lesson) notFound();

  // Archived edition (plans/101 section 5): every lesson page of an archived course opens with the
  // banner, so a learner deep in the course is told as plainly as one on its landing page.
  const archivedReplacement = isArchived(view.course) ? await getReplacementCourse(view.tenant.id, view.course) : null;

  // Per-course (per-season) age gate. Editors bypass.
  if (view.course.requiresAgeGate && !view.isEditor && !(await hasAgeConsentCookie(view.tenant.slug, toAgeGateMinAge(view.course.ageGateMinAge)))) {
    return (
      <AgeGate
        brand={brandName(view.tenant)}
        hasSafety={Boolean(view.tenant.legal.safetyUrl)}
        support={supportEmphasis(view.tenant.slug, view.course) !== null}
        minAge={toAgeGateMinAge(view.course.ageGateMinAge)}
      />
    );
  }

  const access = lessonAccess(view.course, lesson, {
    isEditor: view.isEditor,
    isEnrolled: view.isEnrolled,
    isAuditor: view.isAuditor,
    completedLessonIds: view.completedLessonIds,
    orderedLessonIds: view.orderedLessonIds,
  });
  // An invited auditor (plans/52 section 5) READS this lesson and records nothing. Every write is
  // refused server-side; hiding the write controls here is so the page never offers a button that
  // can only fail, and says plainly that nothing is being kept.
  const canRecord = Boolean(view.session) && !view.isAuditor;

  // Tours from the field (plans/93 section 2): the course's live field tours, each re-checked against
  // its capture's consent and its leg's permission note on this read. A live tour shows in the player
  // and drops the "(... tour, forthcoming)" suffix from its lesson's title, here and in the rail.
  const tours = await liveToursForCourse(view.course.id, view.lessons);
  const titleOf = (l: (typeof view.lessons)[number]) => displayTourTitle(l.title, tours.has(l.id));
  const lessonTitle = titleOf(lesson);

  const idx = view.lessons.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? view.lessons[idx - 1] : null;
  const next = idx < view.lessons.length - 1 ? view.lessons[idx + 1] : null;
  const base = `/${username}/${courseSlug}`;
  // "Save for offline" needs the current + next lesson's page path and (if direct-media) file —
  // embeds like YouTube can't be cached, so mediaUrl is null for those (the page still caches).
  const directMediaUrl = (l: (typeof view.lessons)[number]) =>
    (l.lessonType === "audio" || l.lessonType === "video") && l.contentUrl && isDirectMediaFile(l.contentUrl)
      ? l.contentUrl
      : null;
  // Metadata for the offline manifest, so /downloads can name a saved lesson with no network (a
  // cached URL alone carries no title/course/section — see src/lib/offline-manifest.ts).
  const moduleTitles = new Map(view.modules.map((m) => [m.id, m.title]));
  const offlineMeta = (l: (typeof view.lessons)[number]): OfflineLessonMeta => ({
    courseTitle: view.course.title,
    courseSlug,
    courseHref: base,
    sectionTitle: (l.moduleId ? moduleTitles.get(l.moduleId) : null) ?? null,
    // As the rail names it: a live tour drops "(360 tour, forthcoming)" (plans/96 v2).
    lessonTitle: titleOf(l),
  });
  const nextOffline: SavableLesson | null = next
    ? { pagePath: `${base}/lesson/${next.slug}`, mediaUrl: directMediaUrl(next), meta: offlineMeta(next) }
    : null;
  const completed = view.completedLessonIds.has(lesson.id);
  const total = view.lessons.length;
  const position = idx + 1;
  const coursePercent = total > 0 ? Math.round((view.completedLessonIds.size / total) * 100) : 0;
  const remaining = Math.max(0, total - view.completedLessonIds.size);

  // Assignment lessons: load the ACTIVE learner's own submission for the submit box
  // (self, or a managed child if a parent is "studying as" one).
  const submission =
    lesson.lessonType === "assignment" && access.open && view.activeLearnerId
      ? await getSubmission(lesson.id, view.activeLearnerId)
      : null;

  // CYOA crossroads (semantic + cross-course are tenant-scoped inside buildCrossroads).
  const crossroads =
    access.open && view.course.navigationMode === "cyoa"
      ? await buildCrossroads({
          tenantId: view.tenant.id,
          course: view.course,
          lessonId: lesson.id,
          username,
          courseSlug,
        })
      : [];

  // "Also discussed in" (plans/45 Part 3): entities this lesson names that ALSO appear in other
  // courses. Tenant-scoped, and only when the tenant has at least two courses covering the entity, so
  // the connection is real for this school. Only runs when the body actually names an entity.
  // Approved cross-course links (/admin/cross-links). The owner approved this exact mention, in this
  // lesson, pointing at that course; nothing renders from a candidate nobody decided on, and the
  // lesson's own prose is never touched, which is the point of the links being data.
  //
  // TWO scoped reads, and only when there is at least one approval. The first is keyed on
  // (tenant, course slug, lesson slug) and cannot see another school's decisions; the second resolves
  // the target inside THIS tenant, so an approved link to a course this school does not host, holds
  // unpublished, or holds twice under two instructors renders NOTHING. Show nothing rather than a
  // 404: the learner never knew a candidate existed, so there is nothing to explain to them.
  //
  // Both slugs come from the RESOLVED rows, never from the URL segments: the segments are what the
  // visitor typed, and an approval is recorded against the course and lesson the app actually found.
  // Either being null (both columns are nullable) means there is nothing to key on, so nothing runs.
  let relatedCourses: RelatedCourseLink[] = [];
  const crossLinkSource =
    view.course.slug && lesson.slug ? { course: view.course.slug, lesson: lesson.slug } : null;
  if (access.open && crossLinkSource) {
    // A LEARNER'S LESSON MUST NOT DEPEND ON THIS FEATURE BEING MIGRATED. Related courses are an
    // extra affordance at the bottom of the page; the lesson is the product. If the approvals table
    // is missing, because main was merged before `pnpm db:migrate:prod` ran, an unguarded read here
    // would 500 EVERY lesson for EVERY learner on the way to rendering an optional list. The cost of
    // the failure is wildly out of proportion to what is being fetched, so it degrades to "no
    // approved links" instead. The admin board is deliberately NOT wrapped this way: there a failure
    // should surface, because the person looking at it is the person who can run the migration.
    try {
      const approvedTargets = await listApprovedCrossLinkTargets(
        view.tenant.id,
        crossLinkSource.course,
        crossLinkSource.lesson,
      );
      if (approvedTargets.length > 0) {
        relatedCourses = relatedCourseLinks(
          approvedTargets,
          buildCrossLinkTargets(await listCourseLocations(view.tenant.id, approvedTargets)),
        );
      }
    } catch (err) {
      // Logged, not swallowed silently: a persistent error here is a real bug worth seeing.
      console.error("cross-links: could not resolve related courses for this lesson", err);
    }
  }

  const namedEntities = access.open ? entitiesInLesson(lesson.textContent) : [];
  let alsoDiscussed: { slug: string; name: string }[] = [];
  if (namedEntities.length > 0) {
    const published = new Set(await cachedPublishedCourseSlugs(view.tenant.id));
    alsoDiscussed = namedEntities
      .filter((e) => e.courses.filter((l) => published.has(l.courseSlug)).length >= 2)
      .map((e) => ({ slug: e.slug, name: e.name }));
  }

  // Reviewer sign-off (plans/93 section 1). The lesson's release needs (parsed from its "Before
  // release" lines by the seeder) joined to the stored verdicts, with each verdict's state computed
  // against the lesson AS IT STANDS, so an edit since the review shows as needing a fresh one.
  // Read even for a lesson with no markers left, because a cleared badge outlives its marker.
  //
  // The verdict form goes to anyone holding an ACCEPTED review grant on this course, not only to
  // `view.isAuditor` (which turns false once the course is vetted), and to the platform owner for
  // P needs. The route re-checks all of it on save.
  //
  // Wrapped like the cross-links read above: an optional panel must not 500 a learner's lesson.
  let reviewSummary: LessonReviewSummary | null = null;
  let viewerIsOwner = false;
  let verdictForm: {
    needs: VerdictNeed[];
    credit: { name: string; credential: string } | null;
    blockedReason: string | null;
  } | null = null;
  if (access.open) {
    try {
      const sdb = await getScopedDb();
      const summary = summarizeLessonReview(lesson, await sdb.listLessonReviews([view.course.id], lesson.id));
      if (summary.rows.length > 0 || summary.decisions.length > 0) reviewSummary = summary;
      const marked = summary.rows.filter((r) => r.stillMarked);
      const hasPending = summary.rows.some((r) => r.state === "pending_correction");
      if (view.session && (marked.length > 0 || (view.isEditor && hasPending))) {
        viewerIsOwner = await isPlatformOwner(view.session.user.id);
      }
      if (view.session && marked.length > 0) {
        const grant = viewerIsOwner
          ? null
          : await sdb.getViewerAuditorGrant({
              courseId: view.course.id,
              userId: view.session.user.id,
              email: view.session.user.email ?? null,
            });
        if (grant || viewerIsOwner) {
          const hasCredential = grant ? hasReviewerCredential(grant) : false;
          const isInstructor = view.course.instructorId === view.session.user.id;
          const needs: VerdictNeed[] = marked
            .map((r) => {
              const why = verdictBlockReason({
                isAuditor: Boolean(grant),
                hasCredential,
                isOwner: viewerIsOwner,
                isInstructor,
                kind: r.kind,
                grantReviewerKey: grant?.reviewerKey ?? "",
                needReviewerKey: r.reviewerKey,
              });
              return {
                kind: r.kind,
                reviewerKey: r.reviewerKey,
                whos: r.whos,
                state: r.state,
                current: r.review ? { verdict: r.review.verdict as Verdict, correction: r.review.correction } : null,
                canRecord: why === null,
                // Plans/97 v2 (G2): a disabled form always says why, per need, read with its fieldset.
                blockedReason: why ? VERDICT_BLOCK_SENTENCE[why] : null,
              };
            })
            // The owner sees only what he may record (P); a reviewer sees every need, disabled until credited.
            .filter((n) => !viewerIsOwner || n.canRecord);
          if (needs.length > 0) {
            verdictForm = {
              needs,
              credit:
                grant && hasCredential
                  ? { name: grant.reviewerName!.trim(), credential: grant.reviewerCredential!.trim() }
                  : null,
              blockedReason:
                // Each need's fieldset now carries its own reason (verdictBlockReason).
                null,
            };
          }
        }
      }
    } catch (err) {
      console.error("lesson-reviews: could not load this lesson's review state", err);
    }
  }

  return (
    <div>
      {/* Sticky progress header — course context + position always visible. Offsets by the
          sticky site header's height (--site-header-h, measured by StickyHeader) so the two
          bars STACK — site nav on top, progress bar under it — instead of fighting for top-0.
          z-10 keeps it under the z-40 header, so the header's dropdowns open over it. */}
      <div className="sticky top-(--site-header-h) z-10 border-b border-neutral-200 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <Link href={base} className="flex min-w-0 items-center gap-2 font-medium text-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-100">
              <span aria-hidden>←</span> <span className="truncate">{view.course.title}</span>
            </Link>
            <span className="shrink-0 font-medium tabular-nums text-neutral-600">
              Lesson {position} of {total}
            </span>
          </div>
          <div className="mt-2">
            <ProgressBar percent={coursePercent} />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8">
        {/* Contents rail — completion at a glance. On a sectioned course (FAA Part 107 runs 14
            modules / 100+ lessons) a flat list is an endless scroll, so lessons are grouped into
            collapsible sections and only the section you're in starts open. Flat courses stay flat. */}
        <nav aria-label="Lessons in this course" className="hidden w-60 shrink-0 lg:block">
          <div className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
            {view.modules.length > 0 ? "Sections" : "Lessons"}
          </div>
          {(() => {
            const lessonLink = (l: (typeof view.lessons)[number]) => {
              const done = view.completedLessonIds.has(l.id);
              const current = l.id === lesson.id;
              return (
                <li key={l.id}>
                  <Link
                    href={`${base}/lesson/${l.slug}`}
                    aria-current={current ? "page" : undefined}
                    className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                      current
                        ? "font-semibold"
                        : "text-neutral-600 hover:bg-neutral-50 dark:text-neutral-400 dark:hover:bg-neutral-900"
                    }`}
                    style={current ? { backgroundColor: "color-mix(in srgb, var(--accent) 10%, transparent)", color: "var(--accent)" } : undefined}
                  >
                    <span aria-hidden className="grid h-4 w-4 shrink-0 place-items-center">
                      {done ? (
                        <span className="text-emerald-500">✓</span>
                      ) : current ? (
                        <span style={{ color: "var(--accent)" }}>▸</span>
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                      )}
                    </span>
                    <span className="truncate">{titleOf(l)}</span>
                  </Link>
                </li>
              );
            };

            if (view.modules.length === 0) {
              return <ol className="mt-3 space-y-0.5 text-sm">{view.lessons.map(lessonLink)}</ol>;
            }
            const ungrouped = view.lessons.filter((l) => !l.moduleId);
            return (
              <div className="mt-3 space-y-1 text-sm">
                {view.modules.map((mod) => {
                  const modLessons = view.lessons.filter((l) => l.moduleId === mod.id);
                  if (modLessons.length === 0) return null;
                  const doneCount = modLessons.filter((l) => view.completedLessonIds.has(l.id)).length;
                  const hasCurrent = modLessons.some((l) => l.id === lesson.id);
                  return (
                    <details key={mod.id} open={hasCurrent}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-md px-2 py-1.5 font-medium hover:bg-neutral-50 dark:hover:bg-neutral-900">
                        <span className="min-w-0 truncate">{mod.title}</span>
                        <span className="shrink-0 text-xs tabular-nums text-neutral-600">
                          {doneCount}/{modLessons.length}
                        </span>
                      </summary>
                      <ol className="space-y-0.5 pl-2">{modLessons.map(lessonLink)}</ol>
                    </details>
                  );
                })}
                {ungrouped.length > 0 ? <ol className="space-y-0.5">{ungrouped.map(lessonLink)}</ol> : null}
              </div>
            );
          })()}
        </nav>

        {/* Main lesson column. */}
        <main className="min-w-0 flex-1">
          {isArchived(view.course) ? (
            <ArchivedEditionBanner compact reason={view.course.archivedReason} replacement={archivedReplacement} />
          ) : null}
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-2xl font-bold tracking-tight">{lessonTitle}</h1>
            {view.course.isPublished && view.course.visibility !== "private" ? (
              <ShareButton title={`${lessonTitle}, ${view.course.title}`} label="Share" courseId={view.course.id} lessonId={lesson.id} />
            ) : null}
          </div>
          {/* Help lines above the lesson on the alcohol, tobacco and drug courses and kava (the
              standard notice sits below the lesson on the school's other courses). */}
          <CourseSupportNotice tenantSlug={view.tenant.slug} course={view.course} placement="top" />

          <div className="mt-6">
            {access.open ? (
          <>
            {/* Records "the learner opened this lesson" (for the ACTIVE learner — a managed child
                when a parent is studying as one), so Continue can point at the lesson they were
                really on instead of the first gap in the syllabus. Never a completion. Signed-out
                learners simply don't render it — no ping, no error. */}
            {isOpenWhileUnvetted(view.course) ? <UnvettedDisclosure /> : null}
            {reviewSummary ? (
              <ReleaseNeedsBox
                summary={reviewSummary}
                courseId={view.course.id}
                showCorrections={view.isEditor}
                canApply={viewerIsOwner}
              />
            ) : null}
            {canRecord ? <LessonViewPing courseId={view.course.id} lessonId={lesson.id} /> : null}
            {/* Rubric v1.7 gate D10: renders nothing unless the course file names objectives. */}
            <LessonObjectivesBox value={lesson.objectives} />
            {/* Open with recall: quiz the PREVIOUS lesson before this one's content. */}
            {Array.isArray(lesson.recallContent) && lesson.recallContent.length > 0 && canRecord ? (
              <RecallPlayer courseId={view.course.id} lessonId={lesson.id} items={lesson.recallContent} />
            ) : null}
            {/* The annotation layer (plans/61) wraps the player so a learner can select lesson
                text and attach a note to that exact passage. Signed-out viewers and read-only
                auditors get the untouched player: no selection affordance, no highlights. */}
            {canRecord ? (
              <AnnotationLayer courseId={view.course.id} lessonId={lesson.id}>
                <LessonPlayer
                  lesson={lesson}
                  trackPlayback={canRecord}
                  trackRecall={canRecord}
                  readOnly={view.isAuditor}
                  resumeAt={view.watchSeconds.get(lesson.id) ?? 0}
                  tourEmbed={tours.get(lesson.id) ?? null}
                />
              </AnnotationLayer>
            ) : (
              <LessonPlayer
                lesson={lesson}
                trackPlayback={canRecord}
                trackRecall={canRecord}
                readOnly={view.isAuditor}
                resumeAt={view.watchSeconds.get(lesson.id) ?? 0}
                tourEmbed={tours.get(lesson.id) ?? null}
              />
            )}
            <SaveOfflineButton
              pagePath={`${base}/lesson/${lesson.slug}`}
              mediaUrl={directMediaUrl(lesson)}
              meta={offlineMeta(lesson)}
              next={nextOffline}
            />
            {view.course.slug === "read-your-bodys-data" && view.session ? <MetricsTrackerCta /> : null}
            {verdictForm ? (
              <LessonVerdictForm
                courseId={view.course.id}
                lessonId={lesson.id}
                needs={verdictForm.needs}
                credit={verdictForm.credit}
                blockedReason={verdictForm.blockedReason}
              />
            ) : null}
            <div className="mt-6">
              {view.isAuditor ? (
                <p className="rounded-lg border border-sky-300 bg-sky-50 p-4 text-sm text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200">
                  You are reviewing this course. Nothing here is recorded: no progress, no quiz
                  scores, no certificate. Send your notes to whoever invited you. Lessons marked
                  &ldquo;Before release&rdquo; take a verdict on the page;{" "}
                  <Link href="/audit/review" className="underline">
                    see every lesson you are reviewing
                  </Link>
                  .
                </p>
              ) : view.session ? (
                <MarkCompleteButton
                  courseId={view.course.id}
                  lessonId={lesson.id}
                  completed={completed}
                  isLinear={view.course.navigationMode !== "cyoa"}
                  nextHref={next ? `${base}/lesson/${next.slug}` : null}
                />
              ) : (
                <Link href="/login" className="text-sm underline">
                  Sign in to track your progress
                </Link>
              )}
            </div>
            {lesson.lessonType === "assignment" && canRecord ? (
              <AssignmentSubmit
                courseId={view.course.id}
                lessonId={lesson.id}
                initial={
                  submission
                    ? {
                        body: submission.body,
                        status: submission.status,
                        grade: submission.grade,
                        feedback: submission.feedback,
                      }
                    : null
                }
              />
            ) : null}
          </>
        ) : (
          <div className="rounded-lg border border-neutral-200 p-6 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
            <p>{LOCK_COPY[access.reason ?? "locked"]}</p>
            {!view.session ? (
              <Link href="/login" className="mt-2 inline-block text-sm underline">
                Sign in
              </Link>
            ) : null}
          </div>
        )}
      </div>

      {crossroads.length > 0 ? (
        <section className="mt-10">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-600">
            Where to next?
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {crossroads.map((c, i) => (
              <Link
                key={i}
                href={c.href}
                className="rounded-lg border border-neutral-200 p-3 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-800"
              >
                <span className="text-xs uppercase tracking-wide" style={{ color: "var(--accent)" }}>
                  {c.label}
                </span>
                <p className="mt-1 font-medium">{c.title}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Approved cross-course links. Modest on purpose: a short list under the lesson, not a
          rewrite of its prose. The mention stays exactly as the author wrote it and the link sits
          beside it as data, which is what makes it reviewable at /admin/cross-links in the first
          place. An empty list renders nothing at all, including the heading. */}
      {relatedCourses.length > 0 ? (
        <section className="mt-8" aria-labelledby="related-courses-heading">
          <h2
            id="related-courses-heading"
            className="mb-2 text-sm font-semibold tracking-wide text-neutral-600 uppercase"
          >
            Related courses
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            This lesson mentions {relatedCourses.length === 1 ? "another course" : "other courses"} on
            this site.
          </p>
          <ul className="mt-2 space-y-1">
            {relatedCourses.map((r) => (
              <li key={r.courseSlug}>
                <Link
                  href={r.href}
                  className="inline-flex min-h-11 items-center text-sm underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:min-h-12"
                  style={{ color: "var(--accent)" }}
                >
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {alsoDiscussed.length > 0 ? (
        <p className="mt-6 text-sm text-neutral-600">
          Also discussed in other courses:{" "}
          {alsoDiscussed.map((e, i) => (
            <span key={e.slug}>
              {i > 0 ? ", " : ""}
              <Link href={`/e/${e.slug}`} className="underline hover:no-underline" style={{ color: "var(--accent)" }}>
                {e.name}
              </Link>
            </span>
          ))}
        </p>
      ) : null}

      {/* Personal notes (plans/61). Auditors record nothing, so they get no notes panel; the
          API refuses their writes regardless. */}
      {access.open && canRecord ? <NotesPanel courseId={view.course.id} lessonId={lesson.id} base={base} /> : null}

      {access.open && view.session ? (
        <CurriculumFeedback courseId={view.course.id} lessonId={lesson.id} />
      ) : null}

          {/* After the last lesson of a course this school shows only as a series preview: where the
              rest of the series lives. Renders nothing for every other course. */}
          {next ? null : <SeriesContinuesNotice tenantSlug={view.tenant.slug} courseSlug={view.course.slug} />}

          <CourseSupportNotice tenantSlug={view.tenant.slug} course={view.course} placement="bottom" />

          <nav className="mt-10 flex items-center justify-between gap-3 border-t border-neutral-200 pt-5 dark:border-neutral-800">
            {prev ? (
              <Link
                href={`${base}/lesson/${prev.slug}`}
                className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-600 hover:border-current dark:border-neutral-700 dark:text-neutral-300"
              >
                ← Previous
              </Link>
            ) : (
              <span />
            )}
            <span className="hidden text-center text-xs text-neutral-400 sm:block">
              {coursePercent === 100
                ? "Course complete 🎉"
                : `${remaining} lesson${remaining === 1 ? "" : "s"} to finish`}
            </span>
            {next ? (
              <Link
                href={`${base}/lesson/${next.slug}`}
                className="rounded-lg px-6 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg, #fff)" }}
              >
                Next →
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </main>
      </div>
    </div>
  );
}

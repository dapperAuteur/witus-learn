import { apiContext, auditorReadOnlyBlock, canAccessCourse, canEditCourse, errorJson, json } from "@/lib/api";
import { createCompletion, hasCompletedAllLessons, isEnrolled } from "@/db/queries/enrollment";
import { sendCompletionEmail, sendPathCertificateEmail } from "@/lib/emails";
import { completedCourseIdsAmong, listBadgeSetsForCourse, mintPathCertificates } from "@/db/queries/path-certificates";
import { badgeForDose, setProgressFor, type SetProgress } from "@/lib/path-certificates";
import { coursePagePath } from "@/lib/course-href";
import { getSiteUrl } from "@/lib/site-url";
import { getActiveLearner } from "@/lib/active-learner";

// POST /api/courses/[id]/complete — idempotent. Issues the completion record +
// certificate token once all published lessons are done, and emails the cert
// (per-tenant sender) on first completion. The completion itself is attributed to
// the ACTIVE learner (self, or a managed child), but the email always goes to the
// signed-in account's real address — a managed child's email is a synthetic,
// non-deliverable placeholder, so the parent is the one who actually receives it.
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { sdb, session } = await apiContext();
  if (!session) return errorJson("Unauthorized", 401);
  const learner = (await getActiveLearner(session))!;

  const course = await sdb.getCourseById(id);
  if (!course) return errorJson("Not found", 404);
  // Mirrors the enroll gate (plans/67): the owner/instructor completing their own private course
  // mints a real verification token; everyone else gets the same 404 as before.
  if (!course.isPublished && !(await canAccessCourse(session, sdb.tenantId, course))) {
    return errorJson("Not found", 404);
  }

  // An invited auditor (plans/52 section 5) earns no certificate: the certificate is a claim about
  // a learner, and an auditor deliberately records no progress to back one. Checked before the
  // completeness test so the answer is the honest reason rather than "not yet complete".
  const auditorBlocked = await auditorReadOnlyBlock({
    session,
    tenantId: sdb.tenantId,
    course,
    isEditor: await canEditCourse(session, sdb.tenantId, course),
    isEnrolled: await isEnrolled(learner.id, id),
  });
  if (auditorBlocked) return auditorBlocked;

  if (!(await hasCompletedAllLessons(learner.id, id))) {
    return errorJson("Course is not yet complete", 400);
  }

  const { completion, created } = await createCompletion(learner.id, id);

  if (created) {
    // "1 of 3 courses toward the badge, next: ..." for each live set this course belongs to
    // (follow-ups idea 4C, 2026-12-09). Best effort: a failure here drops the lines, never the
    // certificate email. A set this completion finishes is left out; its own email follows below.
    let setProgress: SetProgress[] = [];
    try {
      const sets = await listBadgeSetsForCourse(sdb.tenantId, course.slug, sdb.tenant.flags.gamification ?? "light");
      if (sets.length > 0) {
        const done = await completedCourseIdsAmong(
          learner.id,
          sets.flatMap((set) => set.courses.map((c) => c.id)),
        );
        setProgress = setProgressFor(
          sets.map((set) => ({
            title: set.title,
            badge: set.badge,
            courses: set.courses.map((c) => ({ id: c.id, title: c.title, path: coursePagePath(c, c.username) })),
          })),
          done,
        );
      }
    } catch (err) {
      console.error("[complete] set progress for the certificate email failed; sending it without.", err);
    }
    await sendCompletionEmail({
      tenant: sdb.tenant,
      course,
      to: session.user.email,
      studentName: learner.name ?? session.user.name ?? null,
      token: completion.verificationToken,
      siteUrl: await getSiteUrl(),
      setProgress,
    });
  }

  // Path certificates (src/lib/path-certificates.ts): when this course was the last one of a named
  // set, store the certificate and send its one email. Runs on every call, not only `created`, so
  // a mint that failed once is retried the next time the learner finishes anything here; the
  // unique constraint keeps it to one row and one email. A failure here must never fail the course
  // completion above, which is already recorded: log it and answer as before.
  try {
    const dose = sdb.tenant.flags.gamification ?? "light";
    const minted = await mintPathCertificates(sdb.tenantId, learner.id, dose);
    if (minted.length > 0) {
      const siteUrl = await getSiteUrl();
      for (const cert of minted) {
        await sendPathCertificateEmail({
          tenant: sdb.tenant,
          title: cert.title,
          badgeIcon: badgeForDose(cert.badgeIcon && cert.badgeLabel ? { icon: cert.badgeIcon, label: cert.badgeLabel } : null, dose)?.icon ?? null,
          courseTitles: cert.courses.map((c) => c.title),
          to: session.user.email,
          studentName: learner.name ?? session.user.name ?? null,
          token: cert.verificationToken,
          siteUrl,
        });
      }
    }
  } catch (err) {
    console.error("[complete] path certificate mint failed; the course completion stands.", err);
  }

  return json({ completed: true, verificationToken: completion.verificationToken });
}

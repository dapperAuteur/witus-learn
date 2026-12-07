import type { Metadata } from "next";
import { requireUserPage } from "@/lib/session";
import { getScopedDb } from "@/db/scoped";
import { isGuardianOf, listAttendanceForChild, listChildren, listManagedChildren } from "@/db/queries/family";
import { getLearnerDashboard, getLearnerStats, getSpecializations } from "@/db/queries/dashboard";
import { ManageChildren } from "@/components/manage-children";
import { buildContactCards, type ContactCard } from "@/lib/contact-cards";
import { ContactCardView } from "@/components/contact-card";
import { ContactSettingsPanel } from "@/components/contact-settings-panel";
import { AdultAttestation } from "@/components/adult-attestation";
import { brandName } from "@/lib/branding";

export const metadata: Metadata = { title: "Family" };

interface ChildView {
  userId: string;
  displayName: string;
  coursePercent: { title: string; percent: number }[];
  recallAccuracy: number;
  quizAvg: number;
  credentials: { courseTitle: string; completedAt: Date }[];
  /** EARNED specializations only (every course complete), never partial progress. */
  specializations: { title: string; earnedAt: Date; badgeIcon: string | null }[];
  attendance: { cohortName: string; days: string[] }[];
}

// Parent Family view, hybrid model: read-only progress/grades/credentials/attendance for
// EVERY linked child (Model A — the child has their own account — AND Model B — a
// login-less managed profile the parent created; both flow through the same `guardians`
// link, so they render identically here) PLUS, at the top, the Model-B-only "Manage
// children" panel to add a new managed profile or switch into "studying as" one. THE
// invariant: every per-child data call below is preceded by isGuardianOf — a guardian
// linked to child X can never render child Y's data, even if listChildren (already
// filtered to this guardian) were ever refactored to be looser.
export default async function FamilyPage() {
  const sdb = await getScopedDb();
  const session = await requireUserPage();

  const [children, managedChildren, teacherLinks, contactSettings] = await Promise.all([
    listChildren(sdb.tenantId, session.user.id),
    listManagedChildren(sdb.tenantId, session.user.id),
    sdb.listTeacherLinksForGuardian(session.user.id),
    sdb.getContactSettings(session.user.id),
  ]);

  // Parent/teacher contact: each child's teachers, as this parent may see them. The relationship is
  // recomputed live inside this tenant (listTeacherLinksForGuardian), and buildContactCards strips
  // anything the parent may not see before it reaches the browser. No inbox: a teacher's request
  // appears on that teacher's card, under the child it is about.
  const contact = await buildContactCards({
    sdb,
    viewerId: session.user.id,
    viewerRole: "parent",
    links: teacherLinks.map((l) => ({ ...l, counterpartId: l.teacherUserId })),
    studentHref: (l) => `/family/${l.studentUserId}/report`,
  });
  const cardsByChild = new Map<string, ContactCard[]>();
  for (const c of contact.cards) cardsByChild.set(c.studentUserId, [...(cardsByChild.get(c.studentUserId) ?? []), c]);
  const viewerAdult = contact.viewerStatus === "adult";
  const me = { adult: viewerAdult, email: session.user.email, phone: contactSettings.phone };
  const school = { brand: brandName(sdb.tenant), email: sdb.tenant.email.replyTo ?? null };

  const views: ChildView[] = [];
  for (const child of children) {
    // Explicit gate — do not remove even though listChildren is already guardian-scoped.
    const allowed = await isGuardianOf(sdb.tenantId, session.user.id, child.userId);
    if (!allowed) continue;

    const [dashboard, stats, attendance, specializations] = await Promise.all([
      getLearnerDashboard(sdb.tenantId, child.userId),
      getLearnerStats(sdb.tenantId, child.userId),
      listAttendanceForChild(sdb.tenantId, child.userId),
      getSpecializations(sdb.tenantId, child.userId, sdb.tenant.flags.gamification ?? "light"),
    ]);

    views.push({
      userId: child.userId,
      displayName: child.displayName,
      coursePercent: dashboard.courses.map((c) => ({ title: c.course.title, percent: c.percent })),
      recallAccuracy: stats.recallAccuracy,
      quizAvg: stats.quizAvg,
      credentials: stats.credentials.map((c) => ({ courseTitle: c.courseTitle, completedAt: c.completedAt })),
      // Earned only: a parent report must never imply a credential the child does not have.
      specializations: specializations
        .filter((s) => s.earned && s.earnedAt)
        .map((s) => ({ title: s.title, earnedAt: s.earnedAt as Date, badgeIcon: s.badge?.icon ?? null })),
      attendance: attendance.map((a) => ({ cohortName: a.cohortName, days: a.days })),
    });
  }

  return (
    <main className="max-w-2xl py-10">
      <h1 className="text-2xl font-bold">Family</h1>
      <p className="mt-1 text-sm text-neutral-600">
        A read-only view of your linked children&apos;s progress, grades, credentials, and live-class
        attendance.
      </p>

      <div className="mt-6">
        <ManageChildren initialChildren={managedChildren} />
      </div>

      {/* Contact with teachers: only once this parent has a child in a class, and never for an
          account the platform knows is a student's. */}
      {contact.cards.length > 0 && contact.viewerStatus !== "minor_signal" ? (
        <div className="mt-6">
          {viewerAdult ? (
            <ContactSettingsPanel initial={contactSettings} show={{ parents: false, teachers: true }} accountEmail={session.user.email} />
          ) : (
            <AdultAttestation purpose="Contacting your children's teachers is for adults only. Confirm it once to see how to reach them." />
          )}
        </div>
      ) : null}

      {views.length === 0 ? (
        <p className="mt-8 text-sm text-neutral-600">
          No children yet. Add one above if they&apos;re too young for email, or ask your teacher to
          send a parent invite from their cohort roster if they already have their own account.
        </p>
      ) : (
        <div className="mt-8 space-y-10">
          {views.map((child) => (
            <section key={child.userId} className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{child.displayName}</h2>
                <nav aria-label={`Export ${child.displayName}'s report`} className="flex flex-wrap items-center gap-2">
                  <a
                    href={`/api/family/${child.userId}/gradebook.csv`}
                    className="inline-flex min-h-11 items-center rounded-md border border-neutral-300 px-3 text-sm font-medium hover:bg-neutral-50 dark:border-neutral-700 dark:hover:bg-neutral-900 pointer-coarse:min-h-12"
                  >
                    Export (CSV)
                  </a>
                  <a
                    href={`/family/${child.userId}/report`}
                    className="inline-flex min-h-11 items-center rounded-md border border-neutral-300 px-3 text-sm font-medium hover:bg-neutral-50 dark:border-neutral-700 dark:hover:bg-neutral-900 pointer-coarse:min-h-12"
                  >
                    Printable report (PDF)
                  </a>
                </nav>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Course progress</h3>
                {child.coursePercent.length === 0 ? (
                  <p className="mt-1 text-sm text-neutral-600">Not enrolled in any courses yet.</p>
                ) : (
                  <ul className="mt-2 space-y-1 text-sm">
                    {child.coursePercent.map((c) => (
                      <li key={c.title} className="flex items-center justify-between gap-3">
                        <span>{c.title}</span>
                        <span className="text-neutral-600">{c.percent}%</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Grades</h3>
                <p className="mt-1 text-sm">
                  Recall accuracy: {child.recallAccuracy}% · Quiz average: {child.quizAvg}%
                </p>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Credentials</h3>
                {child.credentials.length === 0 ? (
                  <p className="mt-1 text-sm text-neutral-600">No completed courses yet.</p>
                ) : (
                  <ul className="mt-2 space-y-1 text-sm">
                    {child.credentials.map((c) => (
                      <li key={c.courseTitle}>
                        {c.courseTitle}, {new Date(c.completedAt).toLocaleDateString()}
                      </li>
                    ))}
                  </ul>
                )}
                {child.specializations.length > 0 ? (
                  <div className="mt-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
                      Specializations
                    </h4>
                    <p className="mt-0.5 text-xs text-neutral-600">
                      Earned by completing every course in a track. A record on this site, not an
                      external certification.
                    </p>
                    <ul className="mt-1 space-y-1 text-sm">
                      {child.specializations.map((s) => (
                        <li key={s.title}>
                          {s.badgeIcon ? <span aria-hidden="true">{s.badgeIcon} </span> : null}
                          {s.title}, earned {new Date(s.earnedAt).toLocaleDateString()}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              {(cardsByChild.get(child.userId) ?? []).length > 0 && contact.viewerStatus !== "minor_signal" ? (
                <div className="mt-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Teachers</h3>
                  <div className="mt-2 space-y-2">
                    {(cardsByChild.get(child.userId) ?? []).map((card) => (
                      <ContactCardView key={card.key} card={card} me={me} school={school} />
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-600">Live-class attendance</h3>
                {child.attendance.length === 0 ? (
                  <p className="mt-1 text-sm text-neutral-600">No live-class attendance recorded yet.</p>
                ) : (
                  <ul className="mt-2 space-y-1 text-sm">
                    {child.attendance.map((a) => (
                      <li key={a.cohortName}>
                        {a.cohortName}: {a.days.length} {a.days.length === 1 ? "day" : "days"} present
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}

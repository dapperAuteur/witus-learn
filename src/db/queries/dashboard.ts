import "server-only";
import { and, desc, eq, gte, inArray, isNotNull, ne, or, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  courseCompletions,
  courses,
  enrollments,
  lessonProgress,
  lessons,
  quizAttempts,
  recallAttempts,
  userProfiles,
  type Course,
} from "@/db/schema";
import { listLessons } from "@/db/queries/authoring";
import { getLastViewedLessonId } from "@/db/queries/progress";
import { selectResume } from "@/lib/resume";
import {
  computeSpecializations,
  specializationCourseSlugs,
  specializationsForDose,
  type CompletionRef,
  type GamificationDose,
  type PublishedCourseRef,
  type SpecializationStatus,
} from "@/lib/specializations";

export interface NextLesson {
  slug: string;
  title: string;
  lessonType: string;
}

export interface DashboardCourse {
  course: Course;
  username: string | null;
  total: number;
  completed: number;
  /** 0–100, integer. */
  percent: number;
  lastActivity: Date | null;
}

export interface Badge {
  key: string;
  label: string;
  icon: string;
  earned: boolean;
}

export interface LearnerDashboard {
  courses: DashboardCourse[];
  /** The course to resume (most recently active and not yet finished), or null. */
  resume: DashboardCourse | null;
  /** Next + a few upcoming lessons in the resume course. */
  upNext: NextLesson[];
  /** Consecutive days (ending today or yesterday) with a completed lesson. */
  streak: number;
  /** Best streak ever (longest run of consecutive active days). */
  bestStreak: number;
  /** Last 7 days, oldest → newest. */
  week: { label: string; count: number; active: boolean }[];
  daysActive: number;
  // Derived gamification (no extra storage). Shown per the tenant's gamification flag.
  xp: number;
  level: number;
  xpIntoLevel: number;
  xpForLevel: number;
  badges: Badge[];
}

export interface LeaderRow {
  userId: string;
  name: string;
  count: number;
}

/** This week's most active learners in a tenant (completed lessons, last 7 days).
 *  Only shown when a tenant opts into gamification "full". Tenant-scoped via lessons. */
export async function getWeeklyLeaderboard(tenantId: string, limit = 8): Promise<LeaderRow[]> {
  const since = new Date();
  since.setUTCDate(since.getUTCDate() - 7);
  const rows = await db
    .select({
      userId: lessonProgress.userId,
      count: sql<number>`count(*)::int`,
      displayName: userProfiles.displayName,
      username: userProfiles.username,
    })
    .from(lessonProgress)
    .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
    .leftJoin(userProfiles, eq(userProfiles.userId, lessonProgress.userId))
    .where(
      and(
        eq(lessons.tenantId, tenantId),
        isNotNull(lessonProgress.completedAt),
        gte(lessonProgress.completedAt, since),
      ),
    )
    .groupBy(lessonProgress.userId, userProfiles.displayName, userProfiles.username)
    .orderBy(desc(sql`count(*)`))
    .limit(limit);
  return rows.map((r) => ({ userId: r.userId, name: r.displayName ?? r.username ?? "Learner", count: r.count }));
}

const XP_PER_LEVEL = 500;

/** XP + level + badges, all derived from existing progress — no points table to drift. */
function computeGamification(totalCompleted: number, coursesCompleted: number, bestStreak: number) {
  const xp = totalCompleted * 10 + coursesCompleted * 100;
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const badges: Badge[] = [
    { key: "first-steps", label: "First steps", icon: "🌱", earned: totalCompleted >= 1 },
    { key: "streak-3", label: "3-day streak", icon: "⚡", earned: bestStreak >= 3 },
    { key: "on-fire", label: "7-day streak", icon: "🔥", earned: bestStreak >= 7 },
    { key: "dedicated", label: "2-week streak", icon: "💎", earned: bestStreak >= 14 },
    { key: "finisher", label: "Course finisher", icon: "🏅", earned: coursesCompleted >= 1 },
    { key: "scholar", label: "Scholar · 3 courses", icon: "🎓", earned: coursesCompleted >= 3 },
    { key: "centurion", label: "100 lessons", icon: "💯", earned: totalCompleted >= 100 },
  ];
  return { xp, level, xpIntoLevel: xp % XP_PER_LEVEL, xpForLevel: XP_PER_LEVEL, badges };
}

const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const dayKey = (d: Date) => d.toISOString().slice(0, 10); // YYYY-MM-DD (UTC, matches date_trunc)

/**
 * The learner's home data for one tenant: enrolled courses with mastery %, the course
 * to resume + what's next, and a streak / weekly-activity. TENANT-SCOPED — every read
 * joins lessons (which carry tenant_id) or filters enrollments by tenant, so a learner
 * never sees another tenant's progress.
 */
export async function getLearnerDashboard(tenantId: string, userId: string): Promise<LearnerDashboard> {
  const enrolled = await db
    .select({ course: courses, enrolledAt: enrollments.enrolledAt })
    .from(enrollments)
    .innerJoin(courses, eq(courses.id, enrollments.courseId))
    .where(
      and(
        eq(enrollments.tenantId, tenantId),
        eq(enrollments.userId, userId),
        eq(enrollments.status, "active"),
        // Published, OR the requesting user's own course: the owner studying their private WELL
        // program (plans/67) must see it on their dashboard. Leak-free by construction: the extra
        // rows are courses this user instructs, still inside the tenant filter above.
        or(eq(courses.isPublished, true), eq(courses.instructorId, userId)),
      ),
    )
    .orderBy(desc(enrollments.enrolledAt));

  // Streak / week come from ALL completed lessons in this tenant, even if the course
  // was since unenrolled — so a learner's history is honest.
  const dayRows = await db
    .select({
      day: sql<string>`to_char(date_trunc('day', ${lessonProgress.completedAt}), 'YYYY-MM-DD')`,
      count: sql<number>`count(*)::int`,
    })
    .from(lessonProgress)
    .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
    .where(and(eq(lessonProgress.userId, userId), eq(lessons.tenantId, tenantId), isNotNull(lessonProgress.completedAt)))
    .groupBy(sql`date_trunc('day', ${lessonProgress.completedAt})`);
  const dayCount = new Map(dayRows.map((r) => [r.day, r.count]));
  const { streak, bestStreak, week, daysActive } = computeStreaks(dayCount);
  const totalCompleted = [...dayCount.values()].reduce((s, n) => s + n, 0);

  if (enrolled.length === 0) {
    return {
      courses: [],
      resume: null,
      upNext: [],
      streak,
      bestStreak,
      week,
      daysActive,
      ...computeGamification(totalCompleted, 0, bestStreak),
    };
  }

  const courseIds = enrolled.map((e) => e.course.id);

  const totalsRows = await db
    .select({ courseId: lessons.courseId, total: sql<number>`count(*)::int` })
    .from(lessons)
    .where(and(inArray(lessons.courseId, courseIds), eq(lessons.isPublished, true)))
    .groupBy(lessons.courseId);
  const totals = new Map(totalsRows.map((r) => [r.courseId, r.total]));

  const completedRows = await db
    .select({
      courseId: lessons.courseId,
      done: sql<number>`count(*) filter (where ${lessonProgress.completedAt} is not null)::int`,
      // "Last activity" has to include OPENING a lesson, not just writing to it. updated_at moves
      // only on a real progress write (a completion, a quiz score); last_viewed_at moves when the
      // learner merely reads. A learner who spent an hour reading and finished nothing was still
      // active in this course, so take whichever is later.
      lastActivity: sql<string | null>`max(greatest(${lessonProgress.updatedAt}, coalesce(${lessonProgress.lastViewedAt}, ${lessonProgress.updatedAt})))`,
    })
    .from(lessonProgress)
    .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
    .where(and(eq(lessonProgress.userId, userId), inArray(lessons.courseId, courseIds)))
    .groupBy(lessons.courseId);
  const progress = new Map(completedRows.map((r) => [r.courseId, r]));

  const instructorIds = [...new Set(enrolled.map((e) => e.course.instructorId))];
  const profRows = instructorIds.length
    ? await db
        .select({ userId: userProfiles.userId, username: userProfiles.username })
        .from(userProfiles)
        .where(inArray(userProfiles.userId, instructorIds))
    : [];
  const usernames = new Map(profRows.map((p) => [p.userId, p.username]));

  const dashCourses: DashboardCourse[] = enrolled.map((e) => {
    const total = totals.get(e.course.id) ?? 0;
    const p = progress.get(e.course.id);
    const done = p?.done ?? 0;
    return {
      course: e.course,
      username: usernames.get(e.course.instructorId) ?? null,
      total,
      completed: done,
      percent: total > 0 ? Math.round((done / total) * 100) : 0,
      lastActivity: p?.lastActivity ? new Date(p.lastActivity) : null,
    };
  });

  const resume =
    [...dashCourses]
      .filter((d) => d.percent < 100)
      .sort((a, b) => (b.lastActivity?.getTime() ?? 0) - (a.lastActivity?.getTime() ?? 0))[0] ?? null;

  // What "Continue" actually points at. The old rule — first incomplete lesson in course order —
  // is wrong for anyone who skips around: a learner who jumped ahead to lesson 20 and never went
  // back for lesson 3 was sent to lesson 3, which is not where they left off. Resume now follows
  // last_viewed_at (see src/lib/resume.ts); first-incomplete survives only as the fallback for a
  // learner who has never opened anything.
  let upNext: NextLesson[] = [];
  if (resume) {
    const published = (await listLessons(resume.course.id)).filter((l) => l.isPublished && l.slug);
    const [completedIdRows, lastViewedLessonId] = await Promise.all([
      db
        .select({ id: lessonProgress.lessonId })
        .from(lessonProgress)
        .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
        .where(
          and(
            eq(lessonProgress.userId, userId),
            eq(lessons.courseId, resume.course.id),
            isNotNull(lessonProgress.completedAt),
          ),
        ),
      getLastViewedLessonId(userId, resume.course.id),
    ]);
    const completedIds = new Set(completedIdRows.map((r) => r.id));
    upNext = selectResume(published, completedIds, lastViewedLessonId).upNext.map((l) => ({
      slug: l.slug as string,
      title: l.title,
      lessonType: l.lessonType,
    }));
  }

  const coursesCompleted = dashCourses.filter((d) => d.percent === 100).length;
  return {
    courses: dashCourses,
    resume,
    upNext,
    streak,
    bestStreak,
    week,
    daysActive,
    ...computeGamification(totalCompleted, coursesCompleted, bestStreak),
  };
}

export interface Credential {
  courseTitle: string;
  courseId: string;
  token: string;
  completedAt: Date;
}

export interface LearnerStats {
  recallTotal: number;
  recallGotIt: number;
  /** 0–100, integer. 0 when there are no attempts. */
  recallAccuracy: number;
  quizCount: number;
  /** 0–100, integer average score. 0 when there are no attempts. */
  quizAvg: number;
  credentials: Credential[];
}

/**
 * Recall / quiz / credential stats for one learner in one tenant. TENANT-SCOPED —
 * recall_attempts and quiz_attempts carry tenant_id directly; course_completions has no
 * tenant_id of its own, so we join through courses and filter courses.tenant_id.
 */
export async function getLearnerStats(tenantId: string, userId: string): Promise<LearnerStats> {
  const [recallRow] = await db
    .select({
      total: sql<number>`count(*)::int`,
      gotIt: sql<number>`count(*) filter (where ${recallAttempts.gotIt})::int`,
    })
    .from(recallAttempts)
    .where(and(eq(recallAttempts.tenantId, tenantId), eq(recallAttempts.userId, userId)));

  const [quizRow] = await db
    .select({
      count: sql<number>`count(*)::int`,
      avgScore: sql<number>`coalesce(round(avg(${quizAttempts.score}))::int, 0)`,
    })
    .from(quizAttempts)
    .where(and(eq(quizAttempts.tenantId, tenantId), eq(quizAttempts.userId, userId)));

  const credentialRows = await db
    .select({
      courseId: courses.id,
      courseTitle: courses.title,
      token: courseCompletions.verificationToken,
      completedAt: courseCompletions.completedAt,
    })
    .from(courseCompletions)
    .innerJoin(courses, eq(courses.id, courseCompletions.courseId))
    .where(and(eq(courseCompletions.userId, userId), eq(courses.tenantId, tenantId)))
    .orderBy(desc(courseCompletions.completedAt));

  const recallTotal = recallRow?.total ?? 0;
  const recallGotIt = recallRow?.gotIt ?? 0;

  return {
    recallTotal,
    recallGotIt,
    recallAccuracy: recallTotal > 0 ? Math.round((recallGotIt / recallTotal) * 100) : 0,
    quizCount: quizRow?.count ?? 0,
    quizAvg: quizRow?.avgScore ?? 0,
    credentials: credentialRows.map((r) => ({
      courseTitle: r.courseTitle,
      courseId: r.courseId,
      token: r.token,
      completedAt: r.completedAt,
    })),
  };
}

/**
 * Specialization credentials (src/lib/specializations.ts) for one learner in one tenant,
 * computed at read time from course_completions — no table of their own. TENANT-SCOPED:
 * both the published-course lookup and the completions join filter courses.tenant_id, so a
 * specialization resolves only against this tenant's own published catalog and another
 * brand's completion of an identically-slugged course can never count here.
 *
 * `dose` is the school's gamification setting (tenant.flags.gamification ?? "light"). It is
 * REQUIRED so no caller can forget it: a badge-faced set does not exist on a school set to "off"
 * (specializationsForDose), and that has to hold on every page that lists sets.
 */
export async function getSpecializations(
  tenantId: string,
  userId: string,
  dose: GamificationDose,
): Promise<SpecializationStatus[]> {
  const defs = specializationsForDose(dose);
  const slugs = specializationCourseSlugs(defs);
  if (slugs.length === 0) return [];

  const courseRows = await db
    .select({ id: courses.id, slug: courses.slug, title: courses.title })
    .from(courses)
    .where(
      and(
        eq(courses.tenantId, tenantId),
        inArray(courses.slug, slugs),
        eq(courses.isPublished, true),
        // Defense in depth (plans/67): a private course can never be a specialization leg, so a
        // program is invisible until its public flip even if a def names it early.
        ne(courses.visibility, "private"),
      ),
    );

  const published = new Map<string, PublishedCourseRef>();
  const idBySlug = new Map<string, string>();
  for (const row of courseRows) {
    if (!row.slug || published.has(row.slug)) continue; // first match wins on a duplicate slug
    published.set(row.slug, { title: row.title });
    idBySlug.set(row.slug, row.id);
  }
  if (published.size === 0) return [];

  const completionRows = await db
    .select({
      slug: courses.slug,
      completedAt: courseCompletions.completedAt,
      verificationToken: courseCompletions.verificationToken,
    })
    .from(courseCompletions)
    .innerJoin(courses, eq(courses.id, courseCompletions.courseId))
    .where(
      and(
        eq(courseCompletions.userId, userId),
        eq(courses.tenantId, tenantId),
        inArray(courses.id, [...idBySlug.values()]),
      ),
    );

  const completions = new Map<string, CompletionRef>();
  for (const row of completionRows) {
    if (!row.slug) continue;
    completions.set(row.slug, { completedAt: row.completedAt, verificationToken: row.verificationToken });
  }

  return computeSpecializations(defs, published, completions);
}

function computeStreaks(dayCount: Map<string, number>) {
  const today = new Date();

  let streak = 0;
  for (let i = 0; ; i++) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    if (dayCount.has(dayKey(d))) streak++;
    else if (i === 0) continue; // today not done yet doesn't break a run from yesterday
    else break;
  }

  // Best streak: longest run across all active days.
  const keys = [...dayCount.keys()].sort();
  let bestStreak = 0;
  let run = 0;
  let prev: Date | null = null;
  for (const k of keys) {
    const d = new Date(`${k}T00:00:00Z`);
    if (prev && (d.getTime() - prev.getTime()) / 86400000 === 1) run++;
    else run = 1;
    bestStreak = Math.max(bestStreak, run);
    prev = d;
  }

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - (6 - i));
    const key = dayKey(d);
    return { label: DOW[d.getUTCDay()], count: dayCount.get(key) ?? 0, active: dayCount.has(key) };
  });

  return { streak, bestStreak: Math.max(bestStreak, streak), week, daysActive: dayCount.size };
}

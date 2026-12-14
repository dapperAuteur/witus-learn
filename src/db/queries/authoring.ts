import { NEW_COURSE_STATE } from "@/lib/course-visibility";
import { and, asc, desc, eq, inArray, ne, sql, type SQL } from "drizzle-orm";
import { db } from "@/db/client";
import {
  courseModules,
  courseVisibilityChanges,
  courses,
  lessons,
  tenantMemberships,
  userProfiles,
  users,
  type Course,
  type CourseModule,
  type Lesson,
  type ProfileLinks,
} from "@/db/schema";
import { slugify } from "@/lib/slug";
import { deriveUsernameBase } from "@/lib/account-settings";
import { expireCourse, expireCacheTags, CACHE_TAGS, expireProfiles } from "@/lib/cache-tags";

// Tenant-scoped authoring writes + slug/instructor reads. Module/lesson writes are
// scoped via their parent course id (the caller verifies course ownership first).

export interface NewCourseInput {
  title: string;
  description?: string | null;
  category?: string | null;
  seasonNumber?: number | null;
  seriesSlug?: string | null;
  seriesTitle?: string | null;
  navigationMode?: "linear" | "cyoa";
  isSequential?: boolean;
  requiresAgeGate?: boolean;
  ageGateMinAge?: 18 | 21;
}

export type CoursePatch = Partial<typeof courses.$inferInsert>;

async function uniqueCourseSlug(
  tenantId: string,
  instructorId: string,
  base: string,
): Promise<string> {
  const baseSlug = slugify(base);
  let slug = baseSlug;
  for (let i = 2; i < 50; i++) {
    const hit = await db
      .select({ id: courses.id })
      .from(courses)
      .where(
        and(
          eq(courses.tenantId, tenantId),
          eq(courses.instructorId, instructorId),
          eq(courses.slug, slug),
        ),
      )
      .limit(1);
    if (!hit[0]) return slug;
    slug = `${baseSlug}-${i}`;
  }
  return `${baseSlug}-${Date.now()}`;
}

export async function createCourse(
  tenantId: string,
  instructorId: string,
  input: NewCourseInput,
): Promise<Course> {
  const slug = await uniqueCourseSlug(tenantId, instructorId, input.title);
  const [row] = await db
    .insert(courses)
    .values({
      tenantId,
      instructorId,
      title: input.title,
      slug,
      description: input.description ?? null,
      category: input.category ?? null,
      seasonNumber: input.seasonNumber ?? null,
      seriesSlug: input.seriesSlug ?? null,
      seriesTitle: input.seriesTitle ?? null,
      navigationMode: input.navigationMode ?? "linear",
      isSequential: input.isSequential ?? false,
      requiresAgeGate: input.requiresAgeGate ?? false,
      ageGateMinAge: input.ageGateMinAge ?? 18,
      // Born private and unpublished, whoever creates it (src/lib/course-visibility.ts). The platform
      // owner's Make public switch is the only way out of private.
      ...NEW_COURSE_STATE,
    })
    .returning();
  expireCourse(tenantId, row.id);
  return row;
}

/**
 * Apply the owner's Make public / Make private change and write its audit row, in one transaction:
 * a visibility change with no record of who made it, or a record of a change that did not happen,
 * are both worse than neither. The decision (src/lib/course-visibility.ts) is made by the caller.
 */
export async function applyCourseVisibilityChange(
  tenantId: string,
  courseId: string,
  actorUserId: string,
  patch: CoursePatch,
  audit: Omit<typeof courseVisibilityChanges.$inferInsert, "id" | "tenantId" | "courseId" | "actorUserId" | "createdAt">,
): Promise<Course | null> {
  const row = await db.transaction(async (tx) => {
    const [updated] = await tx
      .update(courses)
      .set({ ...patch, updatedAt: new Date() })
      .where(and(eq(courses.id, courseId), eq(courses.tenantId, tenantId)))
      .returning();
    if (!updated) return null;
    await tx.insert(courseVisibilityChanges).values({ tenantId, courseId, actorUserId, ...audit });
    return updated;
  });
  if (row) expireCourse(tenantId, courseId);
  return row ?? null;
}

export async function updateCourse(
  tenantId: string,
  id: string,
  patch: CoursePatch,
): Promise<Course | null> {
  const [row] = await db
    .update(courses)
    .set({ ...patch, updatedAt: new Date() })
    .where(and(eq(courses.id, id), eq(courses.tenantId, tenantId)))
    .returning();
  if (row) expireCourse(tenantId, id);
  return row ?? null;
}

export async function deleteCourse(tenantId: string, id: string): Promise<boolean> {
  const rows = await db
    .delete(courses)
    .where(and(eq(courses.id, id), eq(courses.tenantId, tenantId)))
    .returning({ id: courses.id });
  if (rows.length > 0) expireCourse(tenantId, id);
  return rows.length > 0;
}

// ── Modules (scoped by course id) ────────────────────────────────────────────
export async function listModules(courseId: string): Promise<CourseModule[]> {
  return db
    .select()
    .from(courseModules)
    .where(eq(courseModules.courseId, courseId))
    .orderBy(asc(courseModules.sortOrder));
}

export async function createModule(
  courseId: string,
  input: { title: string; sortOrder?: number; isPublished?: boolean },
): Promise<CourseModule> {
  const [row] = await db
    .insert(courseModules)
    .values({
      courseId,
      title: input.title,
      sortOrder: input.sortOrder ?? 0,
      isPublished: input.isPublished ?? false,
    })
    .returning();
  await bumpCourseContentVersion(courseId);
  return row;
}

export async function updateModule(
  courseId: string,
  moduleId: string,
  patch: Partial<typeof courseModules.$inferInsert>,
): Promise<CourseModule | null> {
  const [row] = await db
    .update(courseModules)
    .set(patch)
    .where(and(eq(courseModules.id, moduleId), eq(courseModules.courseId, courseId)))
    .returning();
  if (row) await bumpCourseContentVersion(courseId);
  return row ?? null;
}

export async function deleteModule(courseId: string, moduleId: string): Promise<boolean> {
  const rows = await db
    .delete(courseModules)
    .where(and(eq(courseModules.id, moduleId), eq(courseModules.courseId, courseId)))
    .returning({ id: courseModules.id });
  if (rows.length > 0) await bumpCourseContentVersion(courseId);
  return rows.length > 0;
}

// ── Lessons ──────────────────────────────────────────────────────────────────
export interface NewLessonInput {
  title: string;
  lessonType?: string;
  moduleId?: string | null;
  textContent?: string | null;
  contentUrl?: string | null;
  contentFormat?: "markdown" | "tiptap" | null;
  durationSeconds?: number | null;
  sortOrder?: number;
  isFreePreview?: boolean;
  isPublished?: boolean;
  slug?: string | null;
}

export async function listLessons(courseId: string): Promise<Lesson[]> {
  // sortOrder is NOT unique per course (a course seeded twice from different generators can
  // hold two lessons claiming slot 3), and Postgres is free to return ties in any order, so
  // ordering on it alone lets a lesson list reshuffle between requests. The id tiebreak makes
  // the order stable whatever the data looks like.
  return db
    .select()
    .from(lessons)
    .where(eq(lessons.courseId, courseId))
    .orderBy(asc(lessons.sortOrder), asc(lessons.id));
}

/**
 * The columns a lesson LIST renders: titles, order, gating flags, and the content URL the offline
 * picker and the tour check read. Deliberately NOT the body (`text_content`) or any of the JSON
 * payloads (quiz, exercise, transcript, map, recall, review needs, documents, chapters): those are
 * most of a course's bytes, and a syllabus, a contents rail or an ordering check draws none of them.
 * Pulling them for every lesson on every view was the bulk of Learn's database egress
 * (cloud-briefs/learn-db-egress-2026-10-20.md). A page that renders ONE lesson loads it whole with
 * getCourseLesson.
 */
const lessonSummaryColumns = {
  id: lessons.id,
  courseId: lessons.courseId,
  moduleId: lessons.moduleId,
  title: lessons.title,
  slug: lessons.slug,
  lessonType: lessons.lessonType,
  contentUrl: lessons.contentUrl,
  durationSeconds: lessons.durationSeconds,
  sortOrder: lessons.sortOrder,
  isFreePreview: lessons.isFreePreview,
  isPublished: lessons.isPublished,
  recordedAt: lessons.recordedAt,
  updatedAt: lessons.updatedAt,
} as const;

export type LessonSummary = Pick<Lesson, keyof typeof lessonSummaryColumns>;

/** Every lesson of a course WITHOUT bodies, in the same stable order as listLessons. */
export async function listLessonSummaries(courseId: string): Promise<LessonSummary[]> {
  return db
    .select(lessonSummaryColumns)
    .from(lessons)
    .where(eq(lessons.courseId, courseId))
    .orderBy(asc(lessons.sortOrder), asc(lessons.id));
}

/** One lesson, whole, keyed by its course so an id from another course returns null. */
export async function getCourseLesson(courseId: string, lessonId: string): Promise<Lesson | null> {
  const rows = await db
    .select()
    .from(lessons)
    .where(and(eq(lessons.id, lessonId), eq(lessons.courseId, courseId)))
    .limit(1);
  return rows[0] ?? null;
}

/** `quiz_content` of the named lessons of one course, keyed by lesson id. For the results page,
 *  which replays only the quizzes a learner actually attempted. */
export async function getCourseQuizContents(
  courseId: string,
  lessonIds: readonly string[],
): Promise<Map<string, Lesson["quizContent"]>> {
  if (lessonIds.length === 0) return new Map();
  const rows = await db
    .select({ id: lessons.id, quizContent: lessons.quizContent })
    .from(lessons)
    .where(and(eq(lessons.courseId, courseId), inArray(lessons.id, [...lessonIds])));
  return new Map(rows.map((r) => [r.id, r.quizContent]));
}

export async function getLessonById(tenantId: string, id: string): Promise<Lesson | null> {
  const rows = await db
    .select()
    .from(lessons)
    .where(and(eq(lessons.id, id), eq(lessons.tenantId, tenantId)))
    .limit(1);
  return rows[0] ?? null;
}

/**
 * Bump a course's `content_version` — the signal /downloads uses to tell a learner their saved
 * offline copy is out of date ("Update available").
 *
 * Called from the lesson/module mutation helpers below rather than from the API routes, so EVERY
 * caller bumps: the authoring routes, the seed scripts, and anything added later. Putting it in
 * the routes would mean a new write path could silently skip it and strand offline learners on
 * stale content.
 *
 * Best-effort by design: a failed bump must never fail the edit the instructor actually asked for.
 * The cost of a missed bump is one learner keeping a stale copy until the next edit, which is
 * strictly better than a lost lesson edit.
 */
export async function bumpCourseContentVersion(courseId: string): Promise<void> {
  // Every lesson and section write lands here, so this is also where the public cache of the
  // course's content is cleared (src/lib/public-cache.ts). The course tag is cleared even if the
  // bump itself fails: the lesson edit DID happen, and must not hide behind a stale cache. The
  // catalog tag (the course row, which carries content_version) needs the tenant from the bump.
  let tenantId: string | null = null;
  try {
    const [row] = await db
      .update(courses)
      .set({ contentVersion: sql`${courses.contentVersion} + 1`, updatedAt: new Date() })
      .where(eq(courses.id, courseId))
      .returning({ tenantId: courses.tenantId });
    tenantId = row?.tenantId ?? null;
  } catch {
    // swallow: see above
  }
  if (tenantId) expireCourse(tenantId, courseId);
  else expireCacheTags([CACHE_TAGS.course(courseId)]);
}

export async function createLesson(
  tenantId: string,
  courseId: string,
  input: NewLessonInput,
): Promise<Lesson> {
  const [row] = await db
    .insert(lessons)
    .values({
      tenantId,
      courseId,
      moduleId: input.moduleId ?? null,
      title: input.title,
      lessonType: input.lessonType ?? "text",
      textContent: input.textContent ?? null,
      contentUrl: input.contentUrl ?? null,
      contentFormat: input.contentFormat ?? null,
      durationSeconds: input.durationSeconds ?? null,
      sortOrder: input.sortOrder ?? 0,
      isFreePreview: input.isFreePreview ?? false,
      isPublished: input.isPublished ?? false,
      slug: slugify(input.slug || input.title),
    })
    .returning();
  await bumpCourseContentVersion(courseId);
  return row;
}

export async function updateLesson(
  courseId: string,
  lessonId: string,
  patch: Partial<typeof lessons.$inferInsert>,
): Promise<Lesson | null> {
  const [row] = await db
    .update(lessons)
    .set({ ...patch, updatedAt: new Date() })
    .where(and(eq(lessons.id, lessonId), eq(lessons.courseId, courseId)))
    .returning();
  if (row) await bumpCourseContentVersion(courseId);
  return row ?? null;
}

export async function deleteLesson(courseId: string, lessonId: string): Promise<boolean> {
  const rows = await db
    .delete(lessons)
    .where(and(eq(lessons.id, lessonId), eq(lessons.courseId, courseId)))
    .returning({ id: lessons.id });
  if (rows.length > 0) await bumpCourseContentVersion(courseId);
  return rows.length > 0;
}

// ── Pretty-URL + instructor reads (tenant-scoped) ────────────────────────────
export async function getCourseBySlug(
  tenantId: string,
  username: string,
  slug: string,
): Promise<Course | null> {
  const rows = await db
    .select({ course: courses })
    .from(courses)
    .innerJoin(userProfiles, eq(userProfiles.userId, courses.instructorId))
    .where(
      and(
        eq(courses.tenantId, tenantId),
        eq(userProfiles.username, username),
        eq(courses.slug, slug),
      ),
    )
    .limit(1);
  return rows[0]?.course ?? null;
}

export interface InstructorCard {
  userId: string;
  username: string | null;
  displayName: string | null;
  avatarUrl: string | null;
  bio: string | null;
  links?: ProfileLinks;
}

/** Instructors with at least one published course in THIS tenant. */
export async function listInstructors(tenantId: string): Promise<InstructorCard[]> {
  return db
    .selectDistinct({
      userId: userProfiles.userId,
      username: userProfiles.username,
      displayName: userProfiles.displayName,
      avatarUrl: userProfiles.avatarUrl,
      bio: userProfiles.bio,
    })
    .from(courses)
    .innerJoin(userProfiles, eq(userProfiles.userId, courses.instructorId))
    .where(and(eq(courses.tenantId, tenantId), eq(courses.isPublished, true)));
}

/** Instructor profile + their published courses on this tenant. Null (404) if
 *  they have no published courses here — so global usernames can't be probed. */
export async function getInstructorProfile(
  tenantId: string,
  username: string,
): Promise<{ profile: InstructorCard; courses: Course[] } | null> {
  const prof = await db
    .select({
      userId: userProfiles.userId,
      username: userProfiles.username,
      displayName: userProfiles.displayName,
      avatarUrl: userProfiles.avatarUrl,
      bio: userProfiles.bio,
      links: userProfiles.links,
    })
    .from(userProfiles)
    .where(eq(userProfiles.username, username))
    .limit(1);
  if (!prof[0]) return null;

  const list = await db
    .select()
    .from(courses)
    .where(
      and(
        eq(courses.tenantId, tenantId),
        eq(courses.instructorId, prof[0].userId),
        eq(courses.isPublished, true),
      ),
    )
    .orderBy(desc(courses.publishedAt));
  if (list.length === 0) return null;
  return { profile: prof[0], courses: list };
}

/** The instructor's public username (for building pretty URLs). */
export async function getUsername(userId: string): Promise<string | null> {
  const rows = await db
    .select({ username: userProfiles.username })
    .from(userProfiles)
    .where(eq(userProfiles.userId, userId))
    .limit(1);
  return rows[0]?.username ?? null;
}

/** Public usernames for several users at once, keyed by user id (one query for a card grid).
 *  A user with no username is simply absent from the map. */
export async function getUsernames(userIds: readonly string[]): Promise<Map<string, string>> {
  const ids = [...new Set(userIds)];
  if (ids.length === 0) return new Map();
  const rows = await db
    .select({ userId: userProfiles.userId, username: userProfiles.username })
    .from(userProfiles)
    .where(inArray(userProfiles.userId, ids));
  return new Map(rows.flatMap((r) => (r.username ? [[r.userId, r.username] as const] : [])));
}

/** Ensure a user has a username (pretty URLs need one). Derives a unique slug
 *  from their email on first course creation. Idempotent. */
export async function ensureUsername(userId: string, email: string): Promise<string> {
  const current = await getUsername(userId);
  if (current) return current;

  // Never a reserved route word (src/lib/account-settings.ts): admin@ becomes admin-user, not admin.
  const base = deriveUsernameBase(email);
  let candidate = base;
  for (let i = 2; i < 100; i++) {
    const taken = await db
      .select({ id: userProfiles.userId })
      .from(userProfiles)
      .where(eq(userProfiles.username, candidate))
      .limit(1);
    if (!taken[0]) break;
    candidate = `${base}-${i}`;
  }
  await db
    .insert(userProfiles)
    .values({ userId, username: candidate })
    .onConflictDoUpdate({ target: userProfiles.userId, set: { username: candidate } });
  // A username is half of every course URL; the cached route index must pick up the new one.
  expireProfiles();
  return candidate;
}

export interface EditableProfile {
  username: string | null;
  displayName: string | null;
  bio: string | null;
  avatarUrl: string | null;
  links: ProfileLinks;
}

/** The current user's editable profile fields. Returns empties (not null) when there's
 *  no row yet — the update upserts one. Profiles are global to the user, not tenant-scoped. */
export async function getEditableProfile(userId: string): Promise<EditableProfile> {
  const rows = await db
    .select({
      username: userProfiles.username,
      displayName: userProfiles.displayName,
      bio: userProfiles.bio,
      avatarUrl: userProfiles.avatarUrl,
      links: userProfiles.links,
    })
    .from(userProfiles)
    .where(eq(userProfiles.userId, userId))
    .limit(1);
  const r = rows[0];
  return {
    username: r?.username ?? null,
    displayName: r?.displayName ?? null,
    bio: r?.bio ?? null,
    avatarUrl: r?.avatarUrl ?? null,
    links: r?.links ?? {},
  };
}

/** Update a user's OWN profile (upsert). Never touches username or isPlatformOwner —
 *  those are not user-editable here. */
export async function updateProfile(
  userId: string,
  patch: { displayName?: string | null; bio?: string | null; avatarUrl?: string | null; links?: ProfileLinks },
): Promise<void> {
  await db
    .insert(userProfiles)
    .values({ userId, ...patch })
    .onConflictDoUpdate({ target: userProfiles.userId, set: { ...patch, updatedAt: new Date() } });
}

/** Courses owned by an instructor on this tenant (published + drafts) for /teach. */
export async function listOwnCourses(tenantId: string, instructorId: string): Promise<Course[]> {
  const conds: SQL[] = [eq(courses.tenantId, tenantId), eq(courses.instructorId, instructorId)];
  return db
    .select()
    .from(courses)
    .where(and(...conds))
    .orderBy(desc(courses.updatedAt));
}

/** A course plus its instructor's display label — for an owner/admin's /teach view,
 *  where courses they don't personally own still need to be visible + bylined. */
export type ManagedCourse = Course & {
  instructorUsername: string | null;
  instructorDisplayName: string | null;
};

/** Every course on this tenant (published + drafts), newest-edited first, with the
 *  instructor label joined. For an owner/brand_admin so they can reach and reassign a
 *  course bylined to someone else (or to a stale seed instructor). Tenant-scoped. */
export async function listAllTenantCourses(tenantId: string): Promise<ManagedCourse[]> {
  const rows = await db
    .select({
      course: courses,
      username: userProfiles.username,
      displayName: userProfiles.displayName,
    })
    .from(courses)
    .leftJoin(userProfiles, eq(userProfiles.userId, courses.instructorId))
    .where(eq(courses.tenantId, tenantId))
    .orderBy(desc(courses.updatedAt));
  return rows.map((r) => ({
    ...r.course,
    instructorUsername: r.username,
    instructorDisplayName: r.displayName,
  }));
}

/** Someone eligible to be assigned as a course's instructor. */
export interface TenantInstructor {
  userId: string;
  username: string | null;
  displayName: string | null;
  /** The account's name and email, so a teacher with no profile yet is still recognisable in a picker
   *  (a new teacher has neither a username nor a display name until they create or receive a course). */
  name: string | null;
  email: string;
}

/** Everyone who can instruct on this tenant (role instructor OR brand_admin), joined to
 *  their profile for a display label — the source list for the "change instructor" picker.
 *  Unlike listInstructors (published-course authors only) this includes instructors with no
 *  course yet, so you can hand a course to a brand-new instructor. Tenant-scoped. */
export async function listTenantInstructors(tenantId: string): Promise<TenantInstructor[]> {
  return db
    .select({
      userId: tenantMemberships.userId,
      username: userProfiles.username,
      displayName: userProfiles.displayName,
      name: users.name,
      email: users.email,
    })
    .from(tenantMemberships)
    .innerJoin(users, eq(users.id, tenantMemberships.userId))
    .leftJoin(userProfiles, eq(userProfiles.userId, tenantMemberships.userId))
    .where(
      and(
        eq(tenantMemberships.tenantId, tenantId),
        inArray(tenantMemberships.role, ["instructor", "brand_admin"]),
      ),
    )
    .orderBy(asc(userProfiles.displayName), asc(users.email));
}

/** Is this user an instructor/brand_admin member of the tenant? (Gate for reassignment —
 *  a course can only be handed to someone allowed to teach here.) */
export async function isTenantInstructorMember(tenantId: string, userId: string): Promise<boolean> {
  const rows = await db
    .select({ role: tenantMemberships.role })
    .from(tenantMemberships)
    .where(and(eq(tenantMemberships.tenantId, tenantId), eq(tenantMemberships.userId, userId)))
    .limit(1);
  const role = rows[0]?.role;
  return role === "instructor" || role === "brand_admin";
}

/** Would assigning `instructorId` to a course with this `slug` collide with another of their
 *  courses on the (tenant, instructor, slug) unique index? Checked before a reassignment so we
 *  return a friendly 409 instead of a raw DB constraint error. */
export async function instructorSlugTaken(
  tenantId: string,
  instructorId: string,
  slug: string,
  exceptCourseId: string,
): Promise<boolean> {
  const rows = await db
    .select({ id: courses.id })
    .from(courses)
    .where(
      and(
        eq(courses.tenantId, tenantId),
        eq(courses.instructorId, instructorId),
        eq(courses.slug, slug),
        ne(courses.id, exceptCourseId),
      ),
    )
    .limit(1);
  return Boolean(rows[0]);
}

/** Ensure a user (looked up by id) has a username — pretty course URLs need one. Reads their
 *  email to derive a slug on first assignment. Returns null only if the user has no email row. */
export async function ensureUsernameById(userId: string): Promise<string | null> {
  const existing = await getUsername(userId);
  if (existing) return existing;
  const rows = await db.select({ email: users.email }).from(users).where(eq(users.id, userId)).limit(1);
  const email = rows[0]?.email;
  if (!email) return null;
  return ensureUsername(userId, email);
}

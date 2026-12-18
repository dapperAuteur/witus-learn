import "server-only";
import { listOpenSeedDrifts, resolveSeedDrift } from "@/db/queries/seed-drift";
import { notFound } from "next/navigation";
import { requireTenant, type TenantRecord } from "@/lib/tenant";
import {
  getContentVersions,
  getCourseById,
  getCourseByIdOrSlug,
  getReplacementCourse,
  hasArchivedCourses,
  listArchivedEditionsOf,
  listCategories,
  listSeries,
  listCourses,
  listPublishedCourseSlugs,
  listSitemapCourses,
  type CatalogQuery,
} from "@/db/queries/catalog";
import { markCoursesAnnounced } from "@/db/queries/announce";
import {
  getViewerAuditorGrant,
  inviteCourseAuditor,
  isCourseAuditor,
  listCourseAuditors,
  listViewerAuditGrants,
  revokeCourseAuditor,
  setCourseAuditorCredit,
} from "@/db/queries/course-auditors";
import {
  listLessonReviews,
  listReviewableLessons,
  markCorrectionApplied,
  upsertLessonReview,
  type UpsertLessonReviewInput,
} from "@/db/queries/lesson-reviews";
import type { VerdictNeedKind } from "@/lib/lesson-review";
import {
  deleteLessonTourEmbed,
  getLessonTourEmbed,
  getLessonTourUrl,
  insertLessonTourEmbed,
  listCourseTourEmbeds,
  listTourSlots,
  updateLessonTourEmbed,
  type InsertTourInput,
  type TourSlotViewer,
  type UpdateTourInput,
} from "@/db/queries/tour-embeds";
import { listFailingQuizBanks, quizIntegrityByCourse } from "@/db/queries/quiz-integrity";
import {
  countCourseInterestByCapacity,
  countPendingCourseInterest,
  decideCourseInterest,
  getCourseInterest,
  listCourseInterest,
  upsertCourseInterest,
} from "@/db/queries/course-interest";
import type { NormalizedInterestInput } from "@/lib/course-interest";
import { listCoursesAwaitingReview } from "@/db/queries/review-page";
import {
  getMediaAsset,
  listMediaAssets,
  setMediaAssetStatus,
  upsertMediaAsset,
  type SetMediaAssetStatus,
  type UpsertMediaAsset,
} from "@/db/queries/media-assets";
import { listTenantPrerequisiteEdges } from "@/db/queries/prerequisites";
import {
  areRelated,
  cohortOverridesFor,
  countIncomingPings,
  createPing,
  endPing,
  getCohortOverride,
  setCohortOverride,
  getContactPeople,
  getContactSettings,
  listActivePingsForUser,
  listGuardianLinksForCohort,
  listOverridesAbout,
  listOverridesBy,
  listPingsForTriple,
  listTeacherLinksForGuardian,
  markPingConnected,
  relationshipRole,
  saveContactSettings,
  setOverride,
  type ContactSettingsView,
} from "@/db/queries/contact";
import type { ContactMode, Role } from "@/lib/contact";
import {
  listCourseLocations,
  listLessonBodies,
  listLessonLocations,
  type LessonBodyRef,
} from "@/db/queries/lesson-locations";
import {
  approveCrossLink,
  dismissCrossLink,
  listApprovedCrossLinkTargets,
  listCrossLinkDecisions,
  resetCrossLink,
  type CrossLinkTriple,
} from "@/db/queries/cross-links";
import { listPublishedLessonSearchRows } from "@/db/queries/course-search";
import {
  bundleBelongsToTenant,
  courseBelongsToTenant,
  addItemToPromotion,
  createPromotion,
  endPromotionNow,
  listActivePromotions,
  getPublicPromotionBySlug,
  listPromotions,
  listPublicPromotions,
  removeItemFromPromotion,
  type CreatePromotionInput,
} from "@/db/queries/promotions";
import {
  createNote,
  createTeacherNote,
  deleteOwnNote,
  getLessonBodyText,
  listNoteShares,
  listNotesSharedWithTeacher,
  listOwnCourseLevelNotes,
  listOwnCourseNotes,
  listOwnLessonNotes,
  listSentTeacherNotes,
  listTeacherNotesForStudent,
  listTeacherNotesSentToStudent,
  listTeachersForLearner,
  searchNotesInCourse,
  shareNoteWithTeacher,
  unshareNote,
  updateOwnNote,
  type CreateNoteInput,
  type CreateTeacherNoteInput,
} from "@/db/queries/notes";

/**
 * The mandatory tenant-scoped data-access chokepoint.
 *
 * Every content query in the app must go through a ScopedDb so `tenant_id` is
 * baked in and no route handler can run an unscoped catalog query. The rules
 * (see docs/spec MULTITENANCY_AND_BRANDING):
 *   - list/catalog  → WHERE tenant_id = current
 *   - by-id/by-slug → fetch, then 404 if row.tenant_id !== current (never redirect)
 *   - cross-course CYOA / AI recs → candidate set filtered by tenant before use
 *
 * Phase 1 establishes the boundary + guards; Phases 3+ hang the typed repository
 * methods (courses, lessons, paths, map, …) off this object.
 */
export class ScopedDb {
  readonly tenantId: string;
  readonly tenant: TenantRecord;

  constructor(tenant: TenantRecord) {
    this.tenant = tenant;
    this.tenantId = tenant.id;
  }

  /**
   * Guard for by-id/by-slug reads: returns the row only if it belongs to this
   * tenant, otherwise 404s. A redirect would leak the row's existence, so we
   * always notFound().
   */
  ownOrNotFound<T extends { tenantId: string } | undefined | null>(row: T): NonNullable<T> {
    if (!row || row.tenantId !== this.tenantId) notFound();
    return row;
  }

  // ── Catalog (Phase 3) ──────────────────────────────────────────────────────
  listCourses(opts: CatalogQuery = {}) {
    return listCourses(this.tenantId, opts);
  }

  /** Slugs of this tenant's published courses (one column; for "is this course live here?"). */
  listPublishedCourseSlugs() {
    return listPublishedCourseSlugs(this.tenantId);
  }

  /** Course by id, scoped to this tenant (null → caller 404s; never cross-tenant). */
  getCourseById(id: string) {
    return getCourseById(this.tenantId, id);
  }

  /** Course by uuid OR slug, scoped to this tenant, for the readable /teach/<slug> URLs.
   *  Callers must use the resolved `course.id` downstream, not the raw URL segment. */
  getCourseByIdOrSlug(idOrSlug: string) {
    return getCourseByIdOrSlug(this.tenantId, idOrSlug);
  }

  /** Live `content_version` per course id, tenant-scoped (foreign ids are omitted). */
  getContentVersions(ids: string[]) {
    return getContentVersions(this.tenantId, ids);
  }

  listCategories() {
    return listCategories(this.tenantId);
  }

  /** Every series this tenant publishes, summarised for the /series index. */
  listSeries() {
    return listSeries(this.tenantId);
  }

  /** Course rows for THIS tenant's sitemap (see listSitemapCourses). */
  listSitemapCourses() {
    return listSitemapCourses(this.tenantId);
  }

  /** Stamp `announced_at` on the given courses (tenant-scoped). Returns the ids updated. */
  markCoursesAnnounced(courseIds: string[], at: Date = new Date()) {
    return markCoursesAnnounced(this.tenantId, courseIds, at);
  }

  // ── Archived editions (plans/101 section 5; src/lib/archived-edition.ts) ──────────────────────
  /** The course that replaced an archived edition, in THIS tenant (a foreign id resolves to null). */
  getReplacementCourse(course: { supersededByCourseId: string | null }) {
    return getReplacementCourse(this.tenantId, course);
  }

  /** The archived editions that name this course as their replacement, tenant-scoped. */
  listArchivedEditionsOf(courseId: string) {
    return listArchivedEditionsOf(this.tenantId, courseId);
  }

  /** Whether this tenant has any archived edition to list under the catalog's archived filter. */
  hasArchivedCourses() {
    return hasArchivedCourses(this.tenantId);
  }

  // ── Codeless promotions (the "Sales and promotions" panel) ─────────────────
  // Price cuts that need no promo code. Scoped here like every other catalog read, so a sale one
  // brand is running is invisible to (and inapplicable on) another brand's catalog, and an id from
  // another tenant ends nothing.

  /** Every promotion this tenant has created, newest first, with the target's title. */
  listPromotions() {
    return listPromotions(this.tenantId);
  }

  /** Promotions live right now for this tenant. Feed these to resolvePrice(). */
  listActivePromotions(now?: Date) {
    return listActivePromotions(this.tenantId, now);
  }

  createPromotion(input: CreatePromotionInput) {
    return createPromotion(this.tenantId, input);
  }

  /** Stamp ended_at. Undefined when the id is not this tenant's (or is already ended). */
  endPromotion(id: string, now?: Date) {
    return endPromotionNow(this.tenantId, id, now);
  }

  /** Target guards: the FK cannot check the tenant, so the route must. */
  /** Every promotion with a public page, for /sale. Includes ended ones; the page says so. */
  listPublicPromotions() {
    return listPublicPromotions(this.tenantId);
  }

  /** One public campaign by slug, for /sale/<slug>. Undefined (so: 404) across tenants. */
  getPublicPromotionBySlug(slug: string) {
    return getPublicPromotionBySlug(this.tenantId, slug);
  }

  /** Name a course or bundle in a sale: a member of a campaign, or an exception to a brand-wide
   *  sale. Tenant-checked on both the sale and the item. */
  addItemToPromotion(promotionId: string, item: { kind: "course" | "bundle"; id: string }) {
    return addItemToPromotion(this.tenantId, promotionId, item);
  }

  /** Un-name one item. Touches exactly one row, so everything else in the sale is unaffected. */
  removeItemFromPromotion(promotionId: string, item: { kind: "course" | "bundle"; id: string }) {
    return removeItemFromPromotion(this.tenantId, promotionId, item);
  }

  ownsCourse(courseId: string) {
    return courseBelongsToTenant(this.tenantId, courseId);
  }

  ownsBundle(bundleId: string) {
    return bundleBelongsToTenant(this.tenantId, bundleId);
  }

  // ── Invite-to-audit (plans/52 §5) ──────────────────────────────────────────
  // Read-only grants on ONE unvetted course. Scoped here like every other content read, so no
  // route can list, mint, or revoke a grant outside its own tenant.

  /** Auditors invited to one of THIS tenant's courses. */
  listCourseAuditors(courseId: string) {
    return listCourseAuditors(this.tenantId, courseId);
  }

  /** Invite (or re-invite, refreshing the token) an email to audit one of this tenant's courses. */
  inviteCourseAuditor(input: { courseId: string; email: string; invitedBy: string }) {
    return inviteCourseAuditor({ tenantId: this.tenantId, ...input });
  }

  /** Revoke a grant. A grant id from another tenant or another course deletes nothing. */
  revokeCourseAuditor(courseId: string, auditorId: string) {
    return revokeCourseAuditor(this.tenantId, courseId, auditorId);
  }

  /** Is this person an ACCEPTED auditor of this course, in this tenant? */
  isCourseAuditor(input: { courseId: string; userId: string | null; email: string | null }) {
    return isCourseAuditor({ tenantId: this.tenantId, ...input });
  }

  // ── Seed drift (plans/97 Q5) ───────────────────────────────────────────────
  // Lessons edited in the app since the last seed, which the seeder left alone. This tenant only.

  /** Open warnings; `instructorId` limits to one instructor's courses, `courseId` to one course. */
  listOpenSeedDrifts(opts: { instructorId?: string; courseId?: string } = {}) {
    return listOpenSeedDrifts(this.tenantId, opts);
  }

  /** Keep the app's edit, or take the file's version, for one open warning on one of this tenant's courses. */
  resolveSeedDrift(courseId: string, driftId: string, action: "keep_app" | "take_file", userId: string) {
    return resolveSeedDrift(this.tenantId, courseId, driftId, action, userId);
  }

  // ── Reviewer sign-off (plans/93 section 1) ─────────────────────────────────
  // Verdicts on a lesson's release needs. Every method supplies this tenant itself, so a route can
  // neither read nor write a verdict, a credit or a reviewable lesson outside its own school.

  /** Set how a reviewer of one of THIS tenant's courses is credited (inviter-set). */
  setCourseAuditorCredit(
    courseId: string,
    auditorId: string,
    credit: {
      reviewerName: string | null;
      reviewerCredential: string | null;
      credentialEvidenceUrl?: string | null;
      reviewerKey?: string;
    },
  ) {
    return setCourseAuditorCredit(this.tenantId, courseId, auditorId, credit);
  }

  /** The viewer's own accepted grant on one of this tenant's courses (with its credit), or null. */
  getViewerAuditorGrant(input: { courseId: string; userId: string | null; email: string | null }) {
    return getViewerAuditorGrant({ tenantId: this.tenantId, ...input });
  }

  /** Every accepted grant this viewer holds in this tenant, for /audit/review. */
  listViewerAuditGrants(viewer: { userId: string | null; email: string | null }) {
    return listViewerAuditGrants(this.tenantId, viewer);
  }

  /** Current verdicts on these courses (or on one lesson of them), in this tenant. */
  listLessonReviews(courseIds: readonly string[], lessonId?: string) {
    return listLessonReviews(this.tenantId, courseIds, lessonId);
  }

  /** Record (or replace) the one current verdict for a lesson's need kind. */
  upsertLessonReview(input: Omit<UpsertLessonReviewInput, "tenantId">) {
    return upsertLessonReview({ tenantId: this.tenantId, ...input });
  }

  /** The owner's "Applied as written" stamp, which re-pins the verdict to the edited lesson. */
  markCorrectionApplied(input: {
    courseId: string;
    lessonId: string;
    needKind: VerdictNeedKind;
    reviewerKey: string;
    lessonHash: string;
  }) {
    return markCorrectionApplied({ tenantId: this.tenantId, ...input });
  }

  /** Lessons carrying release needs in these courses, with the fields their hash is computed from. */
  listReviewableLessons(courseIds: readonly string[]) {
    return listReviewableLessons(this.tenantId, courseIds);
  }

  // ── Tours from the field (plans/93 section 2) ──────────────────────────────
  // A field capture shown in a lesson's tour slot. Every method supplies this tenant itself, so a
  // route can neither read nor write a tour, nor list a slot, outside its own school.

  /** Virtual-tour lessons the viewer may publish to: every course here for the owner, every course
   *  but owner-only ones for a school admin, else their own. */
  listTourSlots(viewer: TourSlotViewer) {
    return listTourSlots(this.tenantId, viewer);
  }

  /** Every field tour stored on one of this tenant's courses (shown or not; see liveToursByLesson). */
  listCourseTourEmbeds(courseId: string) {
    return listCourseTourEmbeds(this.tenantId, courseId);
  }

  /** The field tour stored on one of this tenant's lessons, or null. */
  getLessonTourEmbed(lessonId: string) {
    return getLessonTourEmbed(this.tenantId, lessonId);
  }

  /** Publish a tour into an empty slot of one of this tenant's courses. */
  insertLessonTourEmbed(input: Omit<InsertTourInput, "tenantId">) {
    return insertLessonTourEmbed({ tenantId: this.tenantId, ...input });
  }

  /** Take the tour off one lesson of one of this tenant's courses. */
  deleteLessonTourEmbed(courseId: string, lessonId: string) {
    return deleteLessonTourEmbed(this.tenantId, courseId, lessonId);
  }

  /** Edit a published tour's credit or record its attestation (plans/96 v2). Null when there is none. */
  updateLessonTourEmbed(input: Omit<UpdateTourInput, "tenantId">) {
    return updateLessonTourEmbed({ tenantId: this.tenantId, ...input });
  }

  /** The stored link of one lesson's tour, for "Check link". Null when there is none. */
  getLessonTourUrl(courseId: string, lessonId: string) {
    return getLessonTourUrl(this.tenantId, courseId, lessonId);
  }

  // ── Quiz integrity panel (plans/93 section 3) ──────────────────────────────
  // Counts only: SQL hands back option lengths, never question text, and the lengths are measured by
  // src/lib/quiz-integrity.ts, the same code the lint guards run.

  /** Quiz-integrity counts for one of this tenant's courses, or null when it has no quiz to count. */
  async courseQuizIntegrity(courseId: string) {
    return (await quizIntegrityByCourse(this.tenantId, courseId)).get(courseId) ?? null;
  }

  /**
   * The measured quizzes of one course that fail a length measure (lesson id, slug, title, size).
   * EDITORS ONLY (/teach/[courseId]): it names lessons, so the Coming-soon face never calls it.
   */
  listFailingQuizBanks(courseId: string) {
    return listFailingQuizBanks(this.tenantId, courseId);
  }

  /** Quiz-integrity counts for every course in this tenant that has a quiz, keyed by course id. */
  listQuizIntegrity() {
    return quizIntegrityByCourse(this.tenantId);
  }

  // ── The volunteer reviewer page (/review, plan 107) ──────────────────────────
  /** This school's courses waiting for review, as public rows (src/lib/review-page.ts). */
  listCoursesAwaitingReview() {
    return listCoursesAwaitingReview(this.tenantId);
  }

  // ── Self-nominated course interest (the public "I want to help" form) ──────
  // REQUESTS, never grants. A row here opens nothing until a human approves it, and approval mints
  // the EXISTING auditor grant above rather than a second mechanism (src/lib/course-interest.ts).
  // Every method bakes in tenant_id, so no route can read a stranger's phone number or credentials,
  // or decide a request, outside its own school.

  /** Every request on one of THIS tenant's courses. Carries PII: owner-gate the caller. */
  listCourseInterest(courseId: string) {
    return listCourseInterest(this.tenantId, courseId);
  }

  /** One request, or undefined for an id that is not this tenant's (the route then 404s). */
  getCourseInterest(courseId: string, requestId: string) {
    return getCourseInterest(this.tenantId, courseId, requestId);
  }

  /** Record a self-nomination. Always lands as `pending`; status is never taken from a body. */
  addCourseInterest(input: {
    courseId: string;
    userId: string | null;
    request: NormalizedInterestInput;
  }) {
    return upsertCourseInterest({ tenantId: this.tenantId, ...input });
  }

  /** Approve or decline. An id from another school updates nothing and returns undefined. */
  decideCourseInterest(input: {
    courseId: string;
    requestId: string;
    status: "approved" | "declined";
    decidedBy: string;
  }) {
    return decideCourseInterest({ tenantId: this.tenantId, ...input });
  }

  /** How many requests on this course still need a human. For the /teach panel heading. */
  countPendingCourseInterest(courseId: string) {
    return countPendingCourseInterest(this.tenantId, courseId);
  }

  /** learner / beta / expert tallies for one course. */
  countCourseInterestByCapacity(courseId: string) {
    return countCourseInterestByCapacity(this.tenantId, courseId);
  }

  // ── Media verification (/admin/media) ──────────────────────────────────────
  // Uploaded images/video/audio/documents awaiting the owner's approve/reject decision. Scoped
  // here like every other content read: one school's unreviewed media is invisible to another,
  // and a by-id read for a foreign asset returns nothing (the route 404s, never redirects).

  /** Every registered asset for THIS tenant, newest first. */
  listMediaAssets() {
    return listMediaAssets(this.tenantId);
  }

  /** One asset, or undefined for an id that is not this tenant's. */
  getMediaAsset(id: string) {
    return getMediaAsset(this.tenantId, id);
  }

  /** Register an upload (or refresh its details); the decision is never reset by a re-register. */
  upsertMediaAsset(input: Omit<UpsertMediaAsset, "tenantId">) {
    return upsertMediaAsset({ tenantId: this.tenantId, ...input });
  }

  /** Record an approve/reject decision. Undefined when the id is not this tenant's. */
  setMediaAssetStatus(input: Omit<SetMediaAssetStatus, "tenantId">) {
    return setMediaAssetStatus({ tenantId: this.tenantId, ...input });
  }

  // ── Review context ("where in the course does this appear") ────────────────
  // The review boards hold items that name a course slug and usually a lesson slug: a citation, a
  // source check, an uploaded figure. These turn that into a link and a title the reviewer can
  // read. Scoped like every other content read, so a slug this brand does not host resolves to
  // nothing and the board shows the names without a link rather than pointing somewhere false.

  /** Lessons of the named courses, for this tenant, with the username half of the pretty URL. */
  listLessonLocations(courseSlugs: readonly string[]) {
    return listLessonLocations(this.tenantId, courseSlugs);
  }

  /** Bodies of specific lessons, for this tenant, so a board can quote the prose around an item. */
  listLessonBodies(refs: readonly LessonBodyRef[]) {
    return listLessonBodies(this.tenantId, refs);
  }

  /** The named courses, for this tenant, for addressing an approved cross-link's target. */
  listCourseLocations(courseSlugs: readonly string[]) {
    return listCourseLocations(this.tenantId, courseSlugs);
  }

  // ── Cross-course links (/admin/cross-links) ────────────────────────────────
  // The candidate list is a committed registry (src/lib/cross-links.ts) and is global; the DECISION
  // is per tenant and lives here. A school never inherits another school's approvals, and the
  // approved target is resolved through listCourseLocations above, so a link is only ever offered
  // to a course this same tenant actually hosts.

  /** Every cross-link decision this tenant has made, for the owner's review board. */
  listCrossLinkDecisions() {
    return listCrossLinkDecisions(this.tenantId);
  }

  /** The approved target course slugs for one lesson. Absence means not approved. */
  listApprovedCrossLinkTargets(sourceCourseSlug: string, sourceLessonSlug: string) {
    return listApprovedCrossLinkTargets(this.tenantId, sourceCourseSlug, sourceLessonSlug);
  }

  approveCrossLink(v: { triple: CrossLinkTriple; approvedBy: string | null; note: string | null }) {
    return approveCrossLink({ tenantId: this.tenantId, ...v });
  }

  dismissCrossLink(v: {
    triple: CrossLinkTriple;
    dismissedBy: string | null;
    reason: string | null;
  }) {
    return dismissCrossLink({ tenantId: this.tenantId, ...v });
  }

  /** Back to unreviewed: both rows deleted, so the candidate returns to the queue. */
  resetCrossLink(triple: CrossLinkTriple) {
    return resetCrossLink(this.tenantId, triple);
  }

  // ── In-course search (plans/61 §5) ─────────────────────────────────────────

  /** PUBLISHED lessons of one of THIS tenant's courses, with bodies, for in-course search. */
  listPublishedLessonSearchRows(courseId: string) {
    return listPublishedLessonSearchRows(this.tenantId, courseId);
  }

  // ── Connection graph (/admin/graph, plans/57) ──────────────────────────────

  /** Every prerequisite relationship inside THIS tenant, both ends scoped. Ids only. */
  listPrerequisiteEdges() {
    return listTenantPrerequisiteEdges(this.tenantId);
  }

  // ── Notes and inline annotations (plans/61) ────────────────────────────────
  // Visibility rules live in src/db/queries/notes.ts; every method here bakes in tenant_id, so no
  // route can read or write a note outside its own tenant. The rules in one line: authors see
  // their own; a teacher sees a personal note only through an explicit share row; a student sees
  // a teacher note only through cohort membership (minus narrowing); guardians see teacher-sent
  // notes only, gated by isGuardianOf in the route.

  listOwnLessonNotes(authorId: string, lessonId: string) {
    return listOwnLessonNotes(this.tenantId, authorId, lessonId);
  }

  listOwnCourseNotes(authorId: string, courseId: string) {
    return listOwnCourseNotes(this.tenantId, authorId, courseId);
  }

  /** The author's own notes ABOUT THE COURSE (no lesson) — the course page's panel. */
  listOwnCourseLevelNotes(authorId: string, courseId: string) {
    return listOwnCourseLevelNotes(this.tenantId, authorId, courseId);
  }

  createNote(input: Omit<CreateNoteInput, "tenantId">) {
    return createNote({ tenantId: this.tenantId, ...input });
  }

  updateOwnNote(authorId: string, noteId: string, body: string) {
    return updateOwnNote(this.tenantId, authorId, noteId, body);
  }

  deleteOwnNote(authorId: string, noteId: string) {
    return deleteOwnNote(this.tenantId, authorId, noteId);
  }

  listTeachersForLearner(learnerId: string) {
    return listTeachersForLearner(this.tenantId, learnerId);
  }

  shareNoteWithTeacher(authorId: string, noteId: string, teacherUserId: string) {
    return shareNoteWithTeacher(this.tenantId, authorId, noteId, teacherUserId);
  }

  unshareNote(authorId: string, noteId: string, teacherUserId: string) {
    return unshareNote(this.tenantId, authorId, noteId, teacherUserId);
  }

  listNoteShares(authorId: string, noteIds: string[]) {
    return listNoteShares(this.tenantId, authorId, noteIds);
  }

  listNotesSharedWithTeacher(teacherUserId: string, lessonId: string) {
    return listNotesSharedWithTeacher(this.tenantId, teacherUserId, lessonId);
  }

  createTeacherNote(input: Omit<CreateTeacherNoteInput, "tenantId">) {
    return createTeacherNote({ tenantId: this.tenantId, ...input });
  }

  listTeacherNotesForStudent(studentUserId: string, lessonId: string) {
    return listTeacherNotesForStudent(this.tenantId, studentUserId, lessonId);
  }

  listSentTeacherNotes(teacherUserId: string, lessonId: string) {
    return listSentTeacherNotes(this.tenantId, teacherUserId, lessonId);
  }

  listTeacherNotesSentToStudent(studentUserId: string) {
    return listTeacherNotesSentToStudent(this.tenantId, studentUserId);
  }

  /** `viewerId` is the active learner (own notes), `accountId` the signed-in account (the
   *  teaching half: shares addressed to me, notes I sent). Passing the same id for both is
   *  correct for anyone who is not acting as a managed child. */
  searchNotesInCourse(viewerId: string, accountId: string, courseId: string, query: string) {
    return searchNotesInCourse(this.tenantId, viewerId, accountId, courseId, query);
  }

  getLessonBodyText(lessonId: string) {
    return getLessonBodyText(this.tenantId, lessonId);
  }

  // ── Parent/teacher contact (src/db/queries/contact.ts) ──────────────────────
  // Every read recomputes the guardian -> student -> class -> teacher relationship inside THIS
  // tenant. Nothing here takes a tenant from the caller.

  getContactSettings(userId: string) {
    return getContactSettings(this.tenantId, userId);
  }

  saveContactSettings(userId: string, input: ContactSettingsView) {
    return saveContactSettings(this.tenantId, userId, input);
  }

  listContactOverridesBy(userId: string) {
    return listOverridesBy(this.tenantId, userId);
  }

  listContactOverridesAbout(aboutUserId: string, ownerIds: string[]) {
    return listOverridesAbout(this.tenantId, aboutUserId, ownerIds);
  }

  setContactOverride(userId: string, otherUserId: string, mode: ContactMode | null) {
    return setOverride(this.tenantId, userId, otherUserId, mode);
  }

  getContactPeople(userIds: string[]) {
    return getContactPeople(this.tenantId, userIds);
  }

  listTeacherLinksForGuardian(guardianUserId: string) {
    return listTeacherLinksForGuardian(this.tenantId, guardianUserId);
  }

  listGuardianLinksForCohort(cohortId: string) {
    return listGuardianLinksForCohort(this.tenantId, cohortId);
  }

  contactRelationshipRole(t: { fromUserId: string; toUserId: string; studentUserId: string; cohortId: string }) {
    return relationshipRole(this.tenantId, t);
  }

  areContactRelated(userId: string, otherUserId: string) {
    return areRelated(this.tenantId, userId, otherUserId);
  }

  listPingsForTriple(fromUserId: string, toUserId: string, studentUserId: string) {
    return listPingsForTriple(this.tenantId, fromUserId, toUserId, studentUserId);
  }

  createPing(input: { cohortId: string; studentUserId: string; fromUserId: string; toUserId: string; fromRole: Role }) {
    return createPing({ tenantId: this.tenantId, ...input });
  }

  listActivePingsForUser(userId: string, now?: Date) {
    return listActivePingsForUser(this.tenantId, userId, now);
  }

  markPingConnected(pingId: string, userId: string) {
    return markPingConnected(this.tenantId, pingId, userId);
  }

  closePingAsRecipient(pingId: string, userId: string) {
    return endPing(this.tenantId, pingId, userId, "recipient");
  }

  getContactCohortOverride(userId: string, cohortId: string) {
    return getCohortOverride(this.tenantId, userId, cohortId);
  }

  contactCohortOverridesFor(userIds: string[], cohortIds: string[]) {
    return cohortOverridesFor(this.tenantId, userIds, cohortIds);
  }

  setContactCohortOverride(userId: string, cohortId: string, mode: ContactMode | null) {
    return setCohortOverride(this.tenantId, userId, cohortId, mode);
  }

  countIncomingPings(userId: string, now?: Date) {
    return countIncomingPings(this.tenantId, userId, now);
  }
}

/** Build a ScopedDb for the current request's tenant (404 on unknown host). */
export async function getScopedDb(): Promise<ScopedDb> {
  const tenant = await requireTenant();
  return new ScopedDb(tenant);
}

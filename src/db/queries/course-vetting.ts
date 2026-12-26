import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { courseVettingChanges, courses, users, type Course } from "@/db/schema";
import { expireCourse } from "@/lib/cache-tags";
import { vettingChange, type VettingActorRole, type VettingRecordLine } from "@/lib/vetting-changes";
import type { CoursePatch } from "./authoring";

// Vetting writes with their record (course_vetting_changes; src/lib/vetting-changes.ts). Tenant-scoped: every
// read and write filters the tenant the request resolved to, like the rest of the authoring layer.

export interface VettingActor {
  /** The vetted_at the course had before this save, read through the tenant-scoped DAL. */
  before: Date | null;
  actorUserId: string;
  actorRole: VettingActorRole;
  reason: string | null;
}

/**
 * Apply a course PATCH and, when it changed vetted_at, write the vetting record in the same transaction: a vetting
 * change with no record of who made it, or a record of a change that did not happen, are both worse than neither.
 * The change is measured on the row the UPDATE returned, never assumed from the request.
 */
export async function updateCourseRecordingVetting(
  tenantId: string,
  courseId: string,
  patch: CoursePatch,
  actor: VettingActor,
): Promise<Course | null> {
  const row = await db.transaction(async (tx) => {
    const [updated] = await tx
      .update(courses)
      .set({ ...patch, updatedAt: new Date() })
      .where(and(eq(courses.id, courseId), eq(courses.tenantId, tenantId)))
      .returning();
    if (!updated) return null;
    if (vettingChange(actor.before, updated.vettedAt)) {
      await tx.insert(courseVettingChanges).values({
        tenantId,
        courseId,
        actorUserId: actor.actorUserId,
        actorRole: actor.actorRole,
        fromVettedAt: actor.before,
        toVettedAt: updated.vettedAt,
        reason: actor.reason,
      });
    }
    return updated;
  });
  if (row) expireCourse(tenantId, courseId);
  return row ?? null;
}

/** The newest vetting record for one course in this tenant, with the actor's display name, or null. */
export async function latestVettingChange(tenantId: string, courseId: string): Promise<VettingRecordLine | null> {
  const [row] = await db
    .select({
      toVettedAt: courseVettingChanges.toVettedAt,
      createdAt: courseVettingChanges.createdAt,
      actorRole: courseVettingChanges.actorRole,
      actorName: users.name,
      reason: courseVettingChanges.reason,
    })
    .from(courseVettingChanges)
    .leftJoin(users, eq(users.id, courseVettingChanges.actorUserId))
    .where(and(eq(courseVettingChanges.tenantId, tenantId), eq(courseVettingChanges.courseId, courseId)))
    .orderBy(desc(courseVettingChanges.createdAt))
    .limit(1);
  return row ?? null;
}

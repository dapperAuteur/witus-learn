import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// The vetting record, DB-backed (course_vetting_changes; BAM, 2026-12-25): a save that changes vetted_at writes one
// record in the same transaction, naming who, in what role, the old and new stamp and the reason; a save that changes
// nothing writes nothing (re-vetting keeps the first date); a save aimed at another school's course writes neither
// the change nor a record. Requires the seeded BVC + Acme tenants; skipped offline like the other .db suites. Mints a
// throwaway user and course and deletes them.
const HAS_DB = !!process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("placeholder");

describe.skipIf(!HAS_DB)("every vetting change is recorded, and only real changes", () => {
  const actor = `vetting-actor-${randomUUID()}`;
  let bvcId = "";
  let acmeId = "";
  let courseId = "";

  beforeAll(async () => {
    const { db } = await import("@/db/client");
    const { courses, tenants, users } = await import("@/db/schema");
    const { eq } = await import("drizzle-orm");
    bvcId = (await db.select().from(tenants).where(eq(tenants.slug, "better-vice-club")).limit(1))[0]!.id;
    acmeId = (await db.select().from(tenants).where(eq(tenants.slug, "acme-academy")).limit(1))[0]!.id;
    await db.insert(users).values({ id: actor, name: "Vetting Actor", email: `${actor}@example.com` });
    courseId = (
      await db
        .insert(courses)
        .values({ tenantId: bvcId, instructorId: actor, title: "Vetting record test", slug: `vetting-${randomUUID()}` })
        .returning({ id: courses.id })
    )[0]!.id;
  });

  afterAll(async () => {
    const { db } = await import("@/db/client");
    const { courses, users } = await import("@/db/schema");
    const { eq } = await import("drizzle-orm");
    await db.delete(courses).where(eq(courses.id, courseId));
    await db.delete(users).where(eq(users.id, actor));
  });

  async function records() {
    const { db } = await import("@/db/client");
    const { courseVettingChanges } = await import("@/db/schema");
    const { asc, eq } = await import("drizzle-orm");
    return db.select().from(courseVettingChanges).where(eq(courseVettingChanges.courseId, courseId)).orderBy(asc(courseVettingChanges.createdAt));
  }

  it("vetting writes one record with who, role, stamps and reason; the latest line names the actor", async () => {
    const { updateCourseRecordingVetting, latestVettingChange } = await import("@/db/queries/course-vetting");
    const stamp = new Date("2026-12-25T12:00:00Z");
    const row = await updateCourseRecordingVetting(bvcId, courseId, { vettedAt: stamp }, { before: null, actorUserId: actor, actorRole: "brand_admin", reason: "Read every lesson" });
    expect(row?.vettedAt?.toISOString()).toBe(stamp.toISOString());
    const rs = await records();
    expect(rs).toHaveLength(1);
    expect(rs[0]).toMatchObject({ tenantId: bvcId, actorUserId: actor, actorRole: "brand_admin", fromVettedAt: null, reason: "Read every lesson" });
    expect(rs[0]!.toVettedAt?.toISOString()).toBe(stamp.toISOString());
    const latest = await latestVettingChange(bvcId, courseId);
    expect(latest).toMatchObject({ actorName: "Vetting Actor", actorRole: "brand_admin", reason: "Read every lesson" });
    expect(await latestVettingChange(acmeId, courseId)).toBeNull();
  });

  it("re-vetting a vetted course keeps its date and writes nothing", async () => {
    const { updateCourseRecordingVetting } = await import("@/db/queries/course-vetting");
    const before = (await records())[0]!.toVettedAt;
    await updateCourseRecordingVetting(bvcId, courseId, { vettedAt: before }, { before, actorUserId: actor, actorRole: "platform_owner", reason: null });
    expect(await records()).toHaveLength(1);
  });

  it("a save aimed at another school changes nothing and records nothing", async () => {
    const { updateCourseRecordingVetting } = await import("@/db/queries/course-vetting");
    const before = (await records())[0]!.toVettedAt;
    const row = await updateCourseRecordingVetting(acmeId, courseId, { vettedAt: null }, { before, actorUserId: actor, actorRole: "platform_owner", reason: "wrong school" });
    expect(row).toBeNull();
    expect(await records()).toHaveLength(1);
  });

  it("unvetting writes a second record keeping the old stamp", async () => {
    const { updateCourseRecordingVetting, latestVettingChange } = await import("@/db/queries/course-vetting");
    const before = (await records())[0]!.toVettedAt;
    const row = await updateCourseRecordingVetting(bvcId, courseId, { vettedAt: null }, { before, actorUserId: actor, actorRole: "platform_owner", reason: null });
    expect(row?.vettedAt).toBeNull();
    const rs = await records();
    expect(rs).toHaveLength(2);
    expect(rs[1]!.fromVettedAt?.toISOString()).toBe(before?.toISOString());
    expect(rs[1]!.toVettedAt).toBeNull();
    expect((await latestVettingChange(bvcId, courseId))?.toVettedAt).toBeNull();
  });
});

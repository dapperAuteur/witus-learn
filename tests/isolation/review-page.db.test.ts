import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Content-isolation gate for the volunteer reviewer page (/review → listCoursesAwaitingReview),
// DB-backed. Requires the seeded BVC + Acme tenants:
//   pnpm seed:tenants && pnpm seed:bvc, then DATABASE_URL=... pnpm test
// Skipped offline so the pure suite (tests/review-page.test.ts) still runs. Mints throwaway BVC courses,
// one per branch of the rule, and deletes them in afterAll; never touches real course content.
const HAS_DB = !!process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("placeholder");

describe.skipIf(!HAS_DB)("/review lists only this school's courses that are waiting for review", () => {
  let bvcId = "";
  let acmeId = "";
  const throwaway: string[] = [];
  const ids: Record<string, string> = {};

  beforeAll(async () => {
    const { db } = await import("@/db/client");
    const { tenants, courses } = await import("@/db/schema");
    const { and, eq } = await import("drizzle-orm");
    const { PRE_METHOD_HOLD_PREFIX } = await import("@/lib/course-holds");

    const bvc = await db.select().from(tenants).where(eq(tenants.slug, "better-vice-club")).limit(1);
    const acme = await db.select().from(tenants).where(eq(tenants.slug, "acme-academy")).limit(1);
    bvcId = bvc[0]!.id;
    acmeId = acme[0]!.id;

    const anyBvcCourse = await db
      .select({ instructorId: courses.instructorId })
      .from(courses)
      .where(and(eq(courses.tenantId, bvcId), eq(courses.isPublished, true)))
      .limit(1);
    const instructorId = anyBvcCourse[0]!.instructorId;

    const mint = async (
      key: string,
      values: Partial<{
        isPublished: boolean;
        visibility: string;
        vettedAt: Date | null;
        publishHoldReason: string | null;
        ownerOnly: boolean;
        archivedAt: Date | null;
      }>,
    ) => {
      const rows = await db
        .insert(courses)
        .values({
          tenantId: bvcId,
          instructorId,
          title: `Review page test: ${key}`,
          description: "Throwaway isolation-test course for the volunteer reviewer page.",
          isPublished: true,
          visibility: "public",
          vettedAt: null,
          ...values,
        })
        .returning({ id: courses.id });
      throwaway.push(rows[0]!.id);
      ids[key] = rows[0]!.id;
    };

    await mint("waiting", {});
    await mint("held-for-a-reviewer", { publishHoldReason: "Held until a qualified reviewer has read it." });
    await mint("pre-method", { publishHoldReason: `${PRE_METHOD_HOLD_PREFIX} (plan 101). Do not vet.` });
    await mint("vetted", { vettedAt: new Date() });
    await mint("draft", { isPublished: false });
    await mint("private", { visibility: "private" });
    await mint("owner-only", { ownerOnly: true });
    await mint("archived", { archivedAt: new Date() });
  });

  afterAll(async () => {
    if (!throwaway.length) return;
    const { db } = await import("@/db/client");
    const { courses } = await import("@/db/schema");
    const { inArray } = await import("drizzle-orm");
    await db.delete(courses).where(inArray(courses.id, throwaway));
  });

  it("lists a published, unvetted course, and one held for a reviewer", async () => {
    const { listCoursesAwaitingReview } = await import("@/db/queries/review-page");
    const listed = new Set((await listCoursesAwaitingReview(bvcId)).map((r) => r.id));
    expect(listed.has(ids.waiting!)).toBe(true);
    expect(listed.has(ids["held-for-a-reviewer"]!)).toBe(true);
  });

  it("leaves out vetted, draft, private, owner-only, archived and pre-method courses", async () => {
    const { listCoursesAwaitingReview } = await import("@/db/queries/review-page");
    const listed = new Set((await listCoursesAwaitingReview(bvcId)).map((r) => r.id));
    for (const key of ["vetted", "draft", "private", "owner-only", "archived", "pre-method"]) {
      expect(listed.has(ids[key]!), key).toBe(false);
    }
  });

  it("never lists another school's course", async () => {
    const { listCoursesAwaitingReview } = await import("@/db/queries/review-page");
    const acmeListed = new Set((await listCoursesAwaitingReview(acmeId)).map((r) => r.id));
    for (const id of throwaway) expect(acmeListed.has(id)).toBe(false);

    // And every row a school gets is that school's own.
    const { db } = await import("@/db/client");
    const { courses } = await import("@/db/schema");
    const { inArray } = await import("drizzle-orm");
    for (const [tenantId, rows] of [
      [bvcId, await listCoursesAwaitingReview(bvcId)],
      [acmeId, await listCoursesAwaitingReview(acmeId)],
    ] as const) {
      if (!rows.length) continue;
      const owners = await db
        .select({ tenantId: courses.tenantId })
        .from(courses)
        .where(inArray(courses.id, rows.map((r) => r.id)));
      expect(owners.every((o) => o.tenantId === tenantId)).toBe(true);
    }
  });

  it("returns public fields only: no hold text reaches the page", async () => {
    const { listCoursesAwaitingReview } = await import("@/db/queries/review-page");
    const row = (await listCoursesAwaitingReview(bvcId)).find((r) => r.id === ids["held-for-a-reviewer"]);
    expect(row).toBeDefined();
    expect(Object.keys(row!).sort()).toEqual(
      ["category", "description", "href", "id", "reviewerNeeded", "title"].sort(),
    );
    expect(JSON.stringify(row)).not.toContain("Held until");
  });
});

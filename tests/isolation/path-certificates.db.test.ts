import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Path-certificate isolation (DB-backed). A path certificate carries its tenant in a column, so
// every read must filter it: a token minted in one school must not verify on another school's
// host, and one school's dashboard must never list another school's certificates. Rules:
// src/lib/path-certificates.ts.
const HAS_DB = !!process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("placeholder");

describe.skipIf(!HAS_DB)("path certificates are tenant-scoped", () => {
  const stamp = Date.now();
  const studentId = `iso-pathcert-student-${stamp}`;
  const token = `${stamp.toString(16).padStart(16, "0")}${"ab".repeat(8)}`;
  let bvcId = "";
  let acmeId = "";

  beforeAll(async () => {
    const { db } = await import("@/db/client");
    const { pathCertificates, tenants, users } = await import("@/db/schema");
    const { eq } = await import("drizzle-orm");
    const bvc = await db.select().from(tenants).where(eq(tenants.slug, "better-vice-club")).limit(1);
    const acme = await db.select().from(tenants).where(eq(tenants.slug, "acme-academy")).limit(1);
    bvcId = bvc[0]!.id;
    acmeId = acme[0]!.id;
    await db.insert(users).values({ id: studentId, email: `${studentId}@isolation.test`, name: "Iso Student" });
    await db.insert(pathCertificates).values({
      tenantId: bvcId,
      userId: studentId,
      specializationSlug: `iso-set-${stamp}`,
      title: "Isolation Test Set",
      badgeIcon: "🧪",
      badgeLabel: "Iso badge",
      courses: [
        { slug: `iso-a-${stamp}`, label: "A", title: "Course A", completedAt: "2026-12-01T00:00:00.000Z" },
        { slug: `iso-b-${stamp}`, label: "B", title: "Course B", completedAt: "2026-12-02T00:00:00.000Z" },
        { slug: `iso-c-${stamp}`, label: "C", title: "Course C", completedAt: "2026-12-03T00:00:00.000Z" },
      ],
      earnedAt: new Date("2026-12-03T00:00:00.000Z"),
      verificationToken: token,
    });
  });

  afterAll(async () => {
    const { db } = await import("@/db/client");
    const { users } = await import("@/db/schema");
    const { eq } = await import("drizzle-orm");
    await db.delete(users).where(eq(users.id, studentId)); // cascades the certificate
  });

  it("verifies on the school that minted it", async () => {
    const { getPathCertificateByToken } = await import("@/db/queries/path-certificates");
    const found = await getPathCertificateByToken(bvcId, token);
    expect(found?.certificate.title).toBe("Isolation Test Set");
    expect(found?.certificate.courses.map((c) => c.title)).toEqual(["Course A", "Course B", "Course C"]);
    // No completion rows exist for these fixture slugs, so no course links are offered.
    expect(found?.courseTokens.size).toBe(0);
  });

  it("does NOT verify on another school's host", async () => {
    const { getPathCertificateByToken } = await import("@/db/queries/path-certificates");
    expect(await getPathCertificateByToken(acmeId, token)).toBeNull();
  });

  it("is listed on the minting school's dashboard only", async () => {
    const { listPathCertificates } = await import("@/db/queries/path-certificates");
    expect((await listPathCertificates(bvcId, studentId)).map((c) => c.verificationToken)).toEqual([token]);
    expect(await listPathCertificates(acmeId, studentId)).toEqual([]);
  });

  it("one certificate per learner per set per school: a second insert is refused", async () => {
    const { db } = await import("@/db/client");
    const { pathCertificates } = await import("@/db/schema");
    const again = await db
      .insert(pathCertificates)
      .values({
        tenantId: bvcId,
        userId: studentId,
        specializationSlug: `iso-set-${stamp}`,
        title: "Isolation Test Set",
        courses: [],
        earnedAt: new Date(),
        verificationToken: `${"cd".repeat(8)}${stamp.toString(16).padStart(16, "0")}`,
      })
      .onConflictDoNothing({
        target: [pathCertificates.tenantId, pathCertificates.userId, pathCertificates.specializationSlug],
      })
      .returning();
    expect(again).toEqual([]);
  });

  it("minting for a learner who has earned nothing stores nothing", async () => {
    const { listPathCertificates, mintPathCertificates } = await import("@/db/queries/path-certificates");
    expect(await mintPathCertificates(acmeId, studentId, "light")).toEqual([]);
    expect(await listPathCertificates(acmeId, studentId)).toEqual([]);
  });

  it("the course-page line is never offered for a set that is not live in the school", async () => {
    const { listBadgeSetsForCourse } = await import("@/db/queries/path-certificates");
    // A slug in no set: no query, no line.
    expect(await listBadgeSetsForCourse(bvcId, `iso-a-${stamp}`, "light")).toEqual([]);
    // A real set's course asked on a school set to "off": the set does not exist there.
    expect(await listBadgeSetsForCourse(bvcId, "making-string", "off")).toEqual([]);
  });
});

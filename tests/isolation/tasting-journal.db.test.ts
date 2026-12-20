import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// My Tasting Journal, DB-backed (plan 107 section 4): an entry is its writer's alone, on the school it was
// written on. Another learner, the same learner on another school, and a malformed id all read it as missing,
// and cannot change or delete it. Requires the seeded BVC + Acme tenants; skipped offline like the other .db
// suites. Mints two throwaway users and deletes them (and, by cascade, their entries) in afterAll.
const HAS_DB = !!process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("placeholder");

describe.skipIf(!HAS_DB)("tasting journal entries are private to their writer and their school", () => {
  const writer = `journal-writer-${randomUUID()}`;
  const other = `journal-other-${randomUUID()}`;
  let bvcId = "";
  let acmeId = "";
  let entryId = "";

  beforeAll(async () => {
    const { db } = await import("@/db/client");
    const { tenants, users } = await import("@/db/schema");
    const { eq } = await import("drizzle-orm");
    const { createJournalEntry } = await import("@/db/queries/tasting-journal");
    bvcId = (await db.select().from(tenants).where(eq(tenants.slug, "better-vice-club")).limit(1))[0]!.id;
    acmeId = (await db.select().from(tenants).where(eq(tenants.slug, "acme-academy")).limit(1))[0]!.id;
    await db.insert(users).values([writer, other].map((id) => ({ id, name: id, email: `${id}@example.com` })));
    const entry = await createJournalEntry({
      tenantId: bvcId,
      userId: writer,
      subject: "coffee",
      values: { date: "2026-12-18", product: "Throwaway test coffee", quality: 7 },
      photoUrl: null,
    });
    entryId = entry.id;
  });

  afterAll(async () => {
    const { db } = await import("@/db/client");
    const { users } = await import("@/db/schema");
    const { inArray } = await import("drizzle-orm");
    await db.delete(users).where(inArray(users.id, [writer, other]));
  });

  it("the writer reads it back on its own school", async () => {
    const { getJournalEntry, listJournalEntries } = await import("@/db/queries/tasting-journal");
    const got = await getJournalEntry(bvcId, writer, entryId);
    expect(got?.values).toEqual({ date: "2026-12-18", product: "Throwaway test coffee", quality: 7 });
    expect((await listJournalEntries(bvcId, writer)).map((e) => e.id)).toEqual([entryId]);
  });

  it("another learner on the same school cannot see it", async () => {
    const { getJournalEntry, listJournalEntries } = await import("@/db/queries/tasting-journal");
    expect(await getJournalEntry(bvcId, other, entryId)).toBeNull();
    expect(await listJournalEntries(bvcId, other)).toEqual([]);
  });

  it("the writer cannot see it from another school", async () => {
    const { getJournalEntry, listJournalEntries } = await import("@/db/queries/tasting-journal");
    expect(await getJournalEntry(acmeId, writer, entryId)).toBeNull();
    expect(await listJournalEntries(acmeId, writer)).toEqual([]);
  });

  it("nobody else can change or delete it, and a malformed id finds nothing", async () => {
    const { deleteJournalEntry, getJournalEntry, updateJournalEntry } = await import("@/db/queries/tasting-journal");
    expect(await updateJournalEntry(bvcId, other, entryId, { values: {}, photoUrl: null })).toBeNull();
    expect(await updateJournalEntry(acmeId, writer, entryId, { values: {}, photoUrl: null })).toBeNull();
    expect(await deleteJournalEntry(bvcId, other, entryId)).toBe(false);
    expect(await deleteJournalEntry(acmeId, writer, entryId)).toBe(false);
    expect(await getJournalEntry(bvcId, writer, "not-a-uuid")).toBeNull();
    expect((await getJournalEntry(bvcId, writer, entryId))?.values.product).toBe("Throwaway test coffee");
  });

  it("the writer can change it, then delete it", async () => {
    const { deleteJournalEntry, getJournalEntry, updateJournalEntry } = await import("@/db/queries/tasting-journal");
    const updated = await updateJournalEntry(bvcId, writer, entryId, { values: { product: "Renamed" }, photoUrl: null });
    expect(updated?.values).toEqual({ product: "Renamed" });
    expect(updated?.subject).toBe("coffee");
    expect(await deleteJournalEntry(bvcId, writer, entryId)).toBe(true);
    expect(await getJournalEntry(bvcId, writer, entryId)).toBeNull();
  });
});

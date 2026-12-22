import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// The owner's tasting recordings, DB-backed (plan 108): a recording is its writer's alone, on the school it was made
// on, like the entry it hangs from. Another user, the same user on another school, and a malformed id all read it as
// missing and cannot add to it or delete it; deleting the entry removes its recording rows. (The routes also refuse
// everyone but the platform owner; that check is isPlatformOwner, covered where it is defined.) Requires the seeded
// BVC + Acme tenants; skipped offline like the other .db suites. Mints two throwaway users and deletes them.
const HAS_DB = !!process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("placeholder");

describe.skipIf(!HAS_DB)("tasting recordings are private to their writer and their school", () => {
  const writer = `recording-writer-${randomUUID()}`;
  const other = `recording-other-${randomUUID()}`;
  let bvcId = "";
  let acmeId = "";
  let entryId = "";
  let recordingId = "";

  const part = (n: number) => ({ part: n, publicId: `witus/journal-recordings/${entryId}/${recordingId}-part${n}`, format: "webm", bytes: 100, version: 1 });

  beforeAll(async () => {
    const { db } = await import("@/db/client");
    const { tenants, users } = await import("@/db/schema");
    const { eq } = await import("drizzle-orm");
    const { createJournalEntry } = await import("@/db/queries/tasting-journal");
    const { createRecording } = await import("@/db/queries/tasting-journal-recordings");
    bvcId = (await db.select().from(tenants).where(eq(tenants.slug, "better-vice-club")).limit(1))[0]!.id;
    acmeId = (await db.select().from(tenants).where(eq(tenants.slug, "acme-academy")).limit(1))[0]!.id;
    await db.insert(users).values([writer, other].map((id) => ({ id, name: id, email: `${id}@example.com` })));
    entryId = (await createJournalEntry({ tenantId: bvcId, userId: writer, subject: "coffee", values: { product: "Test" }, photoUrl: null })).id;
    recordingId = (await createRecording({ tenantId: bvcId, userId: writer, entryId, kind: "audio", partCount: 2, durationSeconds: 61 })).id;
  });

  afterAll(async () => {
    const { db } = await import("@/db/client");
    const { users } = await import("@/db/schema");
    const { inArray } = await import("drizzle-orm");
    await db.delete(users).where(inArray(users.id, [writer, other]));
  });

  it("the writer reads it back and files its parts, in order, once each", async () => {
    const { addRecordingPart, getRecording, listEntryRecordings } = await import("@/db/queries/tasting-journal-recordings");
    expect((await listEntryRecordings(bvcId, writer, entryId)).map((r) => r.id)).toEqual([recordingId]);
    await addRecordingPart(bvcId, writer, recordingId, part(2));
    await addRecordingPart(bvcId, writer, recordingId, part(1));
    const again = await addRecordingPart(bvcId, writer, recordingId, { ...part(1), version: 5 });
    expect(again?.parts.map((p) => [p.part, p.version])).toEqual([
      [1, 5],
      [2, 1],
    ]);
    expect((await getRecording(bvcId, writer, recordingId))?.durationSeconds).toBe(61);
  });

  it("another user on the same school, and the writer on another school, find nothing", async () => {
    const { addRecordingPart, deleteRecordingRow, getRecording, listEntryRecordings } = await import("@/db/queries/tasting-journal-recordings");
    for (const [tenantId, userId] of [
      [bvcId, other],
      [acmeId, writer],
    ]) {
      expect(await getRecording(tenantId, userId, recordingId)).toBeNull();
      expect(await listEntryRecordings(tenantId, userId, entryId)).toEqual([]);
      expect(await addRecordingPart(tenantId, userId, recordingId, part(1))).toBeNull();
      expect(await deleteRecordingRow(tenantId, userId, recordingId)).toBe(false);
    }
    expect(await getRecording(bvcId, writer, "not-a-uuid")).toBeNull();
    expect(await listEntryRecordings(bvcId, writer, "not-a-uuid")).toEqual([]);
    expect(await getRecording(bvcId, writer, recordingId)).not.toBeNull();
  });

  it("deleting the entry removes its recording rows", async () => {
    const { deleteJournalEntry } = await import("@/db/queries/tasting-journal");
    const { getRecording } = await import("@/db/queries/tasting-journal-recordings");
    expect(await deleteJournalEntry(bvcId, writer, entryId)).toBe(true);
    expect(await getRecording(bvcId, writer, recordingId)).toBeNull();
  });
});

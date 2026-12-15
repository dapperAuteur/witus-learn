import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// The Field Log contact log, DB-backed: an entry is reachable only through its own project, by that
// project's crew, in that project's school; a peer reviewer never sees it; a resend is stored once; and
// logging a contact finishes the stop's earlier follow-ups unless told not to. Requires the seeded BVC +
// Acme tenants; skipped offline like the other .db suites.
const HAS_DB = !!process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("placeholder");

describe.skipIf(!HAS_DB)("the contact log stays inside its project, crew and tenant", () => {
  const stamp = Date.now();
  const crew = `iso-contacts-crew-${stamp}`;
  const outsider = `iso-contacts-outsider-${stamp}`;
  let bvcId = "";
  let acmeId = "";
  let project = "";
  let otherProject = "";
  let leg = "";
  let otherLeg = "";

  const entry = (over: Record<string, unknown> = {}) => ({
    id: randomUUID() as string,
    method: "email",
    contactedOn: "2026-12-15",
    note: "Asked about a class.",
    nextStep: null,
    followUpOn: null as string | null,
    finishesFollowUps: true,
    ...over,
  });

  beforeAll(async () => {
    const { db } = await import("@/db/client");
    const { projectLegs, tenants, users } = await import("@/db/schema");
    const { createProject } = await import("@/db/queries/field-log");
    const { eq } = await import("drizzle-orm");
    bvcId = (await db.select().from(tenants).where(eq(tenants.slug, "better-vice-club")).limit(1))[0]!.id;
    acmeId = (await db.select().from(tenants).where(eq(tenants.slug, "acme-academy")).limit(1))[0]!.id;
    await db.insert(users).values([crew, outsider].map((id) => ({ id, name: id, email: `${id}@example.com` })));
    const make = async (title: string) => {
      const p = await createProject({ tenantId: bvcId, userId: crew, templateKey: "site-tour", title });
      const [l] = await db.insert(projectLegs).values({ projectId: p.id, name: "The roastery" }).returning();
      return [p.id, l.id];
    };
    [project, leg] = await make(`Iso contacts A ${stamp}`);
    [otherProject, otherLeg] = await make(`Iso contacts B ${stamp}`);
  });

  afterAll(async () => {
    const { db } = await import("@/db/client");
    const { documentationProjects, users } = await import("@/db/schema");
    const { inArray } = await import("drizzle-orm");
    await db.delete(documentationProjects).where(inArray(documentationProjects.userId, [crew, outsider]));
    await db.delete(users).where(inArray(users.id, [crew, outsider]));
  });

  it("writes nothing for another tenant, a non-member, or a leg of another project", async () => {
    const q = await import("@/db/queries/field-log");
    expect(await q.addLegContact(acmeId, crew, project, leg, entry())).toBeNull();
    expect(await q.addLegContact(bvcId, outsider, project, leg, entry())).toBeNull();
    expect(await q.addLegContact(bvcId, crew, project, otherLeg, entry())).toBeNull();
    expect((await q.getProjectBundle(bvcId, crew, project))!.contacts).toEqual([]);
  });

  it("finishes earlier follow-ups, keeps them when asked to, and stores a resend once", async () => {
    const q = await import("@/db/queries/field-log");
    const first = entry({ followUpOn: "2026-12-22" });
    await q.addLegContact(bvcId, crew, project, leg, first);
    const kept = (await q.addLegContact(bvcId, crew, project, leg, entry({ followUpOn: "2027-01-05", finishesFollowUps: false })))!;
    expect(kept.filter((c) => !c.followUpDoneAt)).toHaveLength(2);
    expect([...((await q.listOpenFollowUpDates(bvcId, crew)).get(project) ?? [])].sort()).toEqual(["2026-12-22", "2027-01-05"]);

    const last = entry({ contactedOn: "2026-12-16", followUpOn: "2026-12-30" });
    await q.addLegContact(bvcId, crew, project, leg, last);
    const again = (await q.addLegContact(bvcId, crew, project, leg, last))!;
    expect(again).toHaveLength(3);
    expect(again.filter((c) => !c.followUpDoneAt).map((c) => c.id)).toEqual([last.id]);

    // A resend of an OLD entry must not finish the follow-up set since.
    const replay = (await q.addLegContact(bvcId, crew, project, leg, first))!;
    expect(replay.filter((c) => !c.followUpDoneAt).map((c) => c.id)).toEqual([last.id]);
  });

  it("moves, finishes and deletes only through the entry's own project, for its crew", async () => {
    const q = await import("@/db/queries/field-log");
    const e = entry({ followUpOn: "2026-12-22" });
    await q.addLegContact(bvcId, crew, project, leg, e);
    expect(await q.updateLegContact(bvcId, crew, otherProject, e.id, { followUpDone: true })).toBeNull();
    expect(await q.updateLegContact(acmeId, crew, project, e.id, { followUpDone: true })).toBeNull();
    expect(await q.updateLegContact(bvcId, outsider, project, e.id, { followUpDone: true })).toBeNull();
    expect((await q.updateLegContact(bvcId, crew, project, e.id, { followUpDone: true }))!.followUpDoneAt).not.toBeNull();
    const moved = (await q.updateLegContact(bvcId, crew, project, e.id, { followUpOn: "2027-01-09" }))!;
    expect([moved.followUpOn, moved.followUpDoneAt]).toEqual(["2027-01-09", null]);
    expect(await q.deleteLegContact(bvcId, outsider, project, e.id)).toBe(false);
    expect(await q.deleteLegContact(bvcId, crew, otherProject, e.id)).toBe(false);
    expect(await q.deleteLegContact(bvcId, crew, project, e.id)).toBe(true);
  });

  it("is never in a peer reviewer's bundle, and an outsider's list has no dates", async () => {
    const q = await import("@/db/queries/field-log");
    await q.updateProject(bvcId, crew, project, { visibility: "in_review" });
    const bundle = await q.getReviewBundle(bvcId, outsider, project);
    expect(bundle).not.toBeNull();
    expect(bundle).not.toHaveProperty("contacts");
    expect(JSON.stringify(bundle)).not.toContain("Asked about a class.");
    expect((await q.listOpenFollowUpDates(bvcId, outsider)).size).toBe(0);
    expect((await q.listOpenFollowUpDates(acmeId, crew)).size).toBe(0);
  });
});

import { beforeEach, describe, expect, it, vi } from "vitest";
import { getTableColumns } from "drizzle-orm";
import { projectLegContacts } from "@/db/schema/field-log";
import {
  addDays,
  CONTACT_METHODS,
  ContactPatchSchema,
  ContactSchema,
  countDue,
  followUpLabel,
  followUpState,
  formatDay,
  localDate,
  openFollowUps,
  sortContacts,
} from "@/lib/field-log-contacts";

// The Field Log contact log: what a crew did to reach a firm or person at a stop, and when to try again.
// Rules and routes, without a database. Tenant and crew scoping is in tests/isolation/leg-contacts.db.test.ts.

const mocks = vi.hoisted(() => ({
  getSession: vi.fn(),
  addLegContact: vi.fn(),
  updateLegContact: vi.fn(),
  deleteLegContact: vi.fn(),
}));
vi.mock("@/lib/api", async (orig) => ({
  ...(await orig<typeof import("@/lib/api")>()),
  apiContext: async () => ({ sdb: { tenantId: "tenant-1" }, session: await mocks.getSession() }),
}));
vi.mock("@/db/queries/field-log", () => ({
  addLegContact: mocks.addLegContact,
  updateLegContact: mocks.updateLegContact,
  deleteLegContact: mocks.deleteLegContact,
}));

import { POST } from "@/app/api/field-log/projects/[id]/legs/[legId]/contacts/route";
import { DELETE, PATCH } from "@/app/api/field-log/projects/[id]/contacts/[contactId]/route";

const PROJECT = "11111111-1111-4111-8111-111111111111";
const LEG = "22222222-2222-4222-8222-222222222222";
const CONTACT = "33333333-3333-4333-8333-333333333333";
const valid = { id: CONTACT, method: "email", contactedOn: "2026-12-15", note: "Asked about a cupping class." };

describe("the contact log is not messaging", () => {
  // The no-inbox rule (CLAUDE.md). An entry is the crew's note to itself about something that happened
  // outside the app. If this fails because you added a recipient, a reply or a read state, the fix is not
  // to update the list: it is to take the decision to BAM.
  it("has exactly the columns of a private log", () => {
    expect(Object.values(getTableColumns(projectLegContacts)).map((c) => c.name).sort()).toEqual(
      ["contacted_on", "created_at", "follow_up_done_at", "follow_up_on", "id", "leg_id", "method", "next_step", "note", "project_id", "user_id"],
    );
  });

  it("says who logged an entry and names no one it went to", () => {
    const names = Object.values(getTableColumns(projectLegContacts)).map((c) => c.name);
    expect(names.filter((n) => /(recipient|to_|reply|thread|read_at|seen|sent|email$|phone$)/.test(n))).toEqual([]);
  });
});

describe("what an entry accepts", () => {
  it("takes a note, a method and a date, and finishes earlier follow-ups by default", () => {
    expect(ContactSchema.parse(valid)).toEqual({ ...valid, nextStep: null, followUpOn: null, finishesFollowUps: true });
  });

  it("accepts every method the form offers, and no other", () => {
    for (const m of CONTACT_METHODS) expect(ContactSchema.safeParse({ ...valid, method: m.v }).success, m.v).toBe(true);
    expect(ContactSchema.safeParse({ ...valid, method: "fax" }).success).toBe(false);
  });

  it("refuses an empty note, a note over 2,000 characters and a next step over 300", () => {
    expect(ContactSchema.safeParse({ ...valid, note: "   " }).success).toBe(false);
    expect(ContactSchema.safeParse({ ...valid, note: "x".repeat(2001) }).success).toBe(false);
    expect(ContactSchema.safeParse({ ...valid, nextStep: "x".repeat(301) }).success).toBe(false);
  });

  it("refuses a day that does not exist, and a follow-up before the contact", () => {
    expect(ContactSchema.safeParse({ ...valid, contactedOn: "2026-02-30" }).success).toBe(false);
    expect(ContactSchema.safeParse({ ...valid, contactedOn: "12/15/2026" }).success).toBe(false);
    expect(ContactSchema.safeParse({ ...valid, followUpOn: "2026-12-14" }).success).toBe(false);
    expect(ContactSchema.safeParse({ ...valid, followUpOn: "2026-12-15" }).success).toBe(true);
  });

  it("turns a blank next step into none", () => {
    expect(ContactSchema.parse({ ...valid, nextStep: "  " }).nextStep).toBeNull();
  });

  it("an edit must change something", () => {
    expect(ContactPatchSchema.safeParse({}).success).toBe(false);
    expect(ContactPatchSchema.safeParse({ followUpDone: true }).success).toBe(true);
    expect(ContactPatchSchema.safeParse({ followUpOn: "2027-01-05" }).success).toBe(true);
  });
});

describe("follow-up dates", () => {
  it("reads today from the local clock, not UTC", () => {
    expect(localDate(new Date(2026, 11, 15, 23, 30))).toBe("2026-12-15");
    expect(localDate(new Date(2026, 0, 2, 0, 5))).toBe("2026-01-02");
  });

  it("adds days across a month, a year and a daylight-saving change", () => {
    expect(addDays("2026-12-29", 7)).toBe("2027-01-05");
    expect(addDays("2027-02-27", 3)).toBe("2027-03-02");
    expect(addDays("2027-03-13", 1)).toBe("2027-03-14");
    expect(addDays("2027-11-06", 2)).toBe("2027-11-08");
  });

  it("shows the date as written", () => {
    expect(formatDay("2026-12-22")).toBe("Dec 22, 2026");
    expect(formatDay("2027-01-01")).toBe("Jan 1, 2027");
  });

  it("separates overdue, today and upcoming", () => {
    expect(followUpState("2026-12-14", "2026-12-15")).toBe("overdue");
    expect(followUpState("2026-12-15", "2026-12-15")).toBe("today");
    expect(followUpState("2027-01-01", "2026-12-31")).toBe("upcoming");
    expect(followUpLabel("2026-12-14", "2026-12-15")).toBe("Follow-up was due Dec 14, 2026");
    expect(followUpLabel("2026-12-15", "2026-12-15")).toBe("Follow up today");
    expect(countDue(["2026-12-14", "2026-12-15", "2026-12-16"], "2026-12-15")).toBe(2);
  });

  const entry = (id: string, contactedOn: string, createdAt: string, followUpOn: string | null = null, followUpDoneAt: string | null = null) => ({
    id, contactedOn, createdAt, followUpOn, followUpDoneAt,
  });

  it("lists open follow-ups soonest first, without finished ones or entries that have none", () => {
    const list = [
      entry("a", "2026-12-01", "2026-12-01T10:00:00Z", "2026-12-20"),
      entry("b", "2026-12-02", "2026-12-02T10:00:00Z", "2026-12-10"),
      entry("c", "2026-12-03", "2026-12-03T10:00:00Z", "2026-12-05", "2026-12-05T10:00:00Z"),
      entry("d", "2026-12-04", "2026-12-04T10:00:00Z"),
    ];
    expect(openFollowUps(list).map((c) => c.id)).toEqual(["b", "a"]);
  });

  it("sorts the log newest first, and by when it was logged within a day", () => {
    const list = [
      entry("old", "2026-12-01", "2026-12-15T10:00:00Z"),
      entry("morning", "2026-12-15", "2026-12-15T09:00:00Z"),
      entry("evening", "2026-12-15", "2026-12-15T18:00:00Z"),
    ];
    expect(sortContacts(list).map((c) => c.id)).toEqual(["evening", "morning", "old"]);
  });
});

describe("contact log routes", () => {
  const req = (body: unknown) => new Request("http://x/", { method: "POST", body: JSON.stringify(body) });
  const onLeg = (id = PROJECT, legId = LEG) => ({ params: Promise.resolve({ id, legId }) });
  const onContact = (id = PROJECT, contactId = CONTACT) => ({ params: Promise.resolve({ id, contactId }) });

  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getSession.mockResolvedValue({ user: { id: "user-1" } });
  });

  it("401s signed out, before touching the database", async () => {
    mocks.getSession.mockResolvedValue(null);
    expect((await POST(req(valid), onLeg())).status).toBe(401);
    expect((await PATCH(req({ followUpDone: true }), onContact())).status).toBe(401);
    expect((await DELETE(req({}), onContact())).status).toBe(401);
    expect(mocks.addLegContact).not.toHaveBeenCalled();
    expect(mocks.updateLegContact).not.toHaveBeenCalled();
    expect(mocks.deleteLegContact).not.toHaveBeenCalled();
  });

  it("404s a malformed id, and a project, stop or entry the user cannot reach", async () => {
    expect((await POST(req(valid), onLeg(PROJECT, "nope"))).status).toBe(404);
    expect((await PATCH(req({ followUpDone: true }), onContact("nope"))).status).toBe(404);
    expect((await DELETE(req({}), onContact(PROJECT, "nope"))).status).toBe(404);
    mocks.addLegContact.mockResolvedValue(null);
    mocks.updateLegContact.mockResolvedValue(null);
    mocks.deleteLegContact.mockResolvedValue(false);
    expect((await POST(req(valid), onLeg())).status).toBe(404);
    expect((await PATCH(req({ followUpDone: true }), onContact())).status).toBe(404);
    expect((await DELETE(req({}), onContact())).status).toBe(404);
  });

  it("400s a bad entry", async () => {
    expect((await POST(req({ ...valid, note: "" }), onLeg())).status).toBe(400);
    expect((await POST(new Request("http://x/", { method: "POST", body: "{" }), onLeg())).status).toBe(400);
    expect((await PATCH(req({}), onContact())).status).toBe(400);
  });

  it("logs a contact as the signed-in user and answers with the stop's whole log", async () => {
    mocks.addLegContact.mockResolvedValue([{ id: CONTACT }]);
    const res = await POST(req({ ...valid, userId: "someone-else", projectId: "other" }), onLeg());
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ contacts: [{ id: CONTACT }] });
    const [tenantId, userId, projectId, legId, input] = mocks.addLegContact.mock.calls[0];
    expect([tenantId, userId, projectId, legId]).toEqual(["tenant-1", "user-1", PROJECT, LEG]);
    expect(input).not.toHaveProperty("userId");
    expect(input).not.toHaveProperty("projectId");
  });
});

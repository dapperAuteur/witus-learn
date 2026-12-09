import { describe, expect, it } from "vitest";
import { z } from "zod";
import { INBOX_EMAIL_MAX, INBOX_NAME_MAX, toInboxContract } from "@/lib/inbox-contract";

// The WitUS Inbox's schema, copied from witus-inbox app/api/ingest/route.ts (GitHub main,
// 2026-12-09). Every shaped submission must pass it, or the Inbox drops the whole mirror with a 400.
const IngestPayload = z.object({
  form_type: z.string().min(1).max(120),
  submitter_email: z.string().email().max(255).optional(),
  submitter_name: z.string().min(1).max(255).optional(),
  priority: z.enum(["normal", "high"]).default("normal"),
  payload: z.record(z.string(), z.unknown()),
});

const base = { form_type: "learn-witus-problem-report", payload: { kind: "bug" } };

describe("toInboxContract", () => {
  it("drops the empty name a magic-link account has, so the Inbox accepts the report", () => {
    const raw = { ...base, submitter_name: "", submitter_email: "learner@example.com" };
    expect(IngestPayload.safeParse(raw).success).toBe(false); // what used to be sent
    const shaped = toInboxContract(raw);
    expect(shaped).not.toHaveProperty("submitter_name");
    expect(shaped.submitter_email).toBe("learner@example.com");
    expect(IngestPayload.safeParse(shaped).success).toBe(true);
  });

  it("drops a whitespace-only name and trims a real one", () => {
    expect(toInboxContract({ ...base, submitter_name: "   " })).not.toHaveProperty("submitter_name");
    expect(toInboxContract({ ...base, submitter_name: "  Ada Lovelace " }).submitter_name).toBe("Ada Lovelace");
  });

  it("cuts a long name to the Inbox's limit", () => {
    const shaped = toInboxContract({ ...base, submitter_name: "x".repeat(400) });
    expect(shaped.submitter_name).toHaveLength(INBOX_NAME_MAX);
    expect(IngestPayload.safeParse(shaped).success).toBe(true);
  });

  it("leaves out an address longer than the Inbox allows (this app accepts up to 320)", () => {
    const long = `${"a".repeat(60)}@${"b".repeat(INBOX_EMAIL_MAX)}.com`;
    expect(z.string().email().max(320).safeParse(long).success).toBe(true); // passes /api/leads
    const shaped = toInboxContract({ ...base, submitter_email: long, payload: { email: long } });
    expect(shaped).not.toHaveProperty("submitter_email");
    expect(shaped.payload).toEqual({ email: long }); // still in the payload, which the Inbox does not check
    expect(IngestPayload.safeParse(shaped).success).toBe(true);
  });

  it("leaves out an address the Inbox would not call an email", () => {
    expect(toInboxContract({ ...base, submitter_email: "not an email" })).not.toHaveProperty("submitter_email");
  });

  it("changes nothing else", () => {
    const raw = {
      form_type: "learn-witus-pricing-inquiry",
      submitter_email: "head@school.example",
      submitter_name: "Grace Hopper",
      priority: "high" as const,
      payload: { students: 40 },
    };
    expect(toInboxContract(raw)).toEqual(raw);
  });

  it("does not mutate the caller's object", () => {
    const raw = { ...base, submitter_name: "" };
    toInboxContract(raw);
    expect(raw.submitter_name).toBe("");
  });
});

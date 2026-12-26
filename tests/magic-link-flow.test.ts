import { readFileSync } from "node:fs";
import { join } from "node:path";
import { betterAuth } from "better-auth";
import { memoryAdapter } from "better-auth/adapters/memory";
import { magicLink } from "better-auth/plugins/magic-link";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MAGIC_LINK_EXPIRES_IN_SECONDS, MAGIC_LINK_EXPIRES_IN_WORDS } from "@/lib/magic-link-expiry";

// The magic link is the only way most people sign in here (src/lib/auth.ts: passwordless, magic link
// only). better-auth is security-sensitive and gets patch bumps for advisories (2026-12-26: 1.7.14 to
// 1.7.32 for GHSA-q747-mqgr-4gh7), so this file runs the real plugin from the installed package
// against a throwaway in-memory instance and pins the behavior a bump must not change:
//
//   1. src/lib/auth.ts still registers magicLink from better-auth/plugins/magic-link.
//   2. Requesting a link sends exactly one email to the address asked for, with a verify URL.
//   3. Opening that URL signs the person in: a session cookie is set and the session is theirs.
//   3b. A brand-new address gets an account with a verified email (the link proved the inbox).
//   4. The link works once. A second open, or a made-up token, redirects with INVALID_TOKEN and
//      sets no session cookie.
//   5. An expired link is refused the same way.
//   5b. The link lasts the 10 minutes the email and the form promise: auth.ts passes the shared
//       lifetime, and the real plugin honors it (works at 9 minutes, refused at 11).
//   6. A callbackURL on a host that is not trusted is refused (no open redirect, no session).

const BASE = "http://localhost:3000";
const SECRET = "magic-link-flow-test-secret-not-real-0123456789";
const SESSION_COOKIE = /better-auth\.session_token=([^;]+)/;

/** Assertions about what the CODE does must not be satisfied (or broken) by a comment. */
const stripComments = (src: string) =>
  src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

type Sent = { email: string; url: string; token: string };

function makeAuth(opts: { expiresIn?: number } = {}) {
  const db: Record<string, unknown[]> = { user: [], session: [], account: [], verification: [] };
  const sent: Sent[] = [];
  const auth = betterAuth({
    baseURL: BASE,
    secret: SECRET,
    database: memoryAdapter(db),
    trustedOrigins: [BASE],
    rateLimit: { enabled: false },
    logger: { disabled: true },
    // better-auth skips its origin check when NODE_ENV is "test" (create-context: isTest() ? true).
    // Production never does, so turn it back on: case 6 would otherwise pass for the wrong reason.
    advanced: { disableOriginCheck: false },
    plugins: [
      magicLink({
        ...(opts.expiresIn !== undefined ? { expiresIn: opts.expiresIn } : {}),
        sendMagicLink: async ({ email, url, token }) => {
          sent.push({ email, url, token });
        },
      }),
    ],
  });
  return { auth, db, sent };
}

async function requestLink(auth: ReturnType<typeof makeAuth>["auth"], email: string, callbackURL = "/my-courses") {
  return auth.handler(
    new Request(`${BASE}/api/auth/sign-in/magic-link`, {
      method: "POST",
      headers: { origin: BASE, "content-type": "application/json" },
      body: JSON.stringify({ email, callbackURL }),
    }),
  );
}

async function open(auth: ReturnType<typeof makeAuth>["auth"], url: string) {
  const res = await auth.handler(new Request(url, { headers: { origin: BASE } }));
  return {
    status: res.status,
    location: res.headers.get("location"),
    setCookie: res.headers.get("set-cookie") ?? "",
  };
}

describe("magic-link sign-in against the installed better-auth", () => {
  it("src/lib/auth.ts registers the magicLink plugin from better-auth/plugins/magic-link", () => {
    const src = stripComments(readFileSync(join(process.cwd(), "src/lib/auth.ts"), "utf-8"));
    expect(src).toMatch(/import\s*\{\s*magicLink\s*\}\s*from\s*"better-auth\/plugins\/magic-link"/);
    expect(src).toMatch(/\bmagicLink\(\s*\{[\s\S]*?\bsendMagicLink\s*:/);
  });

  it("requesting a link sends one email with a verify URL on the auth base URL", async () => {
    const { auth, sent } = makeAuth();
    const res = await requestLink(auth, "learner@example.invalid");
    expect(res.status).toBe(200);
    expect(sent).toHaveLength(1);
    expect(sent[0].email).toBe("learner@example.invalid");
    const url = new URL(sent[0].url);
    expect(url.origin).toBe(BASE);
    expect(url.pathname).toBe("/api/auth/magic-link/verify");
    expect(url.searchParams.get("token")).toBe(sent[0].token);
    expect(url.searchParams.get("callbackURL")).toBe("/my-courses");
  });

  it("opening the link signs the person in, creates a verified account, and the session is theirs", async () => {
    const { auth, db, sent } = makeAuth();
    await requestLink(auth, "new-person@example.invalid");
    const r = await open(auth, sent[0].url);
    expect(r.status).toBe(302);
    expect(r.location).toBe(`${BASE}/my-courses`);
    const token = r.setCookie.match(SESSION_COOKIE)?.[1];
    expect(token, "no session cookie set").toBeTruthy();

    const users = db.user as { email: string; emailVerified: boolean }[];
    expect(users).toHaveLength(1);
    expect(users[0].email).toBe("new-person@example.invalid");
    expect(users[0].emailVerified).toBe(true);

    const session = await auth.api.getSession({
      headers: new Headers({ cookie: `better-auth.session_token=${token}` }),
    });
    expect(session?.user.email).toBe("new-person@example.invalid");
  });

  it("a link works once: the second open and a made-up token are refused with no session", async () => {
    const { auth, sent } = makeAuth();
    await requestLink(auth, "once@example.invalid");
    const first = await open(auth, sent[0].url);
    expect(first.setCookie).toMatch(SESSION_COOKIE);

    const second = await open(auth, sent[0].url);
    expect(second.status).toBe(302);
    expect(new URL(second.location ?? "", BASE).searchParams.get("error")).toBe("INVALID_TOKEN");
    expect(second.setCookie).not.toMatch(SESSION_COOKIE);

    const forged = new URL(sent[0].url);
    forged.searchParams.set("token", "not-a-real-token-0123456789abcdef");
    const bogus = await open(auth, forged.toString());
    expect(new URL(bogus.location ?? "", BASE).searchParams.get("error")).toBe("INVALID_TOKEN");
    expect(bogus.setCookie).not.toMatch(SESSION_COOKIE);
  });

  it("auth.ts sets the link lifetime from the shared constant, and the email and form state the same value", () => {
    expect(MAGIC_LINK_EXPIRES_IN_SECONDS).toBe(600);
    expect(MAGIC_LINK_EXPIRES_IN_WORDS).toBe("10 minutes");
    const auth = stripComments(readFileSync(join(process.cwd(), "src/lib/auth.ts"), "utf-8"));
    expect(auth).toMatch(/\bmagicLink\(\s*\{[\s\S]*?\bexpiresIn\s*:\s*MAGIC_LINK_EXPIRES_IN_SECONDS\b/);
    expect(auth).toMatch(/expires in \$\{MAGIC_LINK_EXPIRES_IN_WORDS\}/);
    expect(auth).not.toMatch(/expires in \d+ minutes/);
    const form = stripComments(readFileSync(join(process.cwd(), "src/components/magic-link-form.tsx"), "utf-8"));
    expect(form).toMatch(/expires in \{MAGIC_LINK_EXPIRES_IN_WORDS\}/);
    expect(form).not.toMatch(/expires in \d+ minutes/);
  });

  describe("with the production lifetime", () => {
    afterEach(() => {
      vi.useRealTimers();
    });
    const MINUTE = 60_000;

    it("a link opened 9 minutes after it was sent still signs the person in", async () => {
      vi.useFakeTimers({ toFake: ["Date"], now: new Date("2026-12-26T12:00:00Z") });
      const { auth, sent } = makeAuth({ expiresIn: MAGIC_LINK_EXPIRES_IN_SECONDS });
      await requestLink(auth, "nine-minutes@example.invalid");
      vi.setSystemTime(Date.now() + 9 * MINUTE);
      const r = await open(auth, sent[0].url);
      expect(r.status).toBe(302);
      expect(r.location).toBe(`${BASE}/my-courses`);
      expect(r.setCookie).toMatch(SESSION_COOKIE);
    });

    it("a link opened 11 minutes after it was sent is refused with no session", async () => {
      vi.useFakeTimers({ toFake: ["Date"], now: new Date("2026-12-26T12:00:00Z") });
      const { auth, sent } = makeAuth({ expiresIn: MAGIC_LINK_EXPIRES_IN_SECONDS });
      await requestLink(auth, "eleven-minutes@example.invalid");
      vi.setSystemTime(Date.now() + 11 * MINUTE);
      const r = await open(auth, sent[0].url);
      expect(r.status).toBe(302);
      expect(new URL(r.location ?? "", BASE).searchParams.get("error")).toBe("INVALID_TOKEN");
      expect(r.setCookie).not.toMatch(SESSION_COOKIE);
    });
  });

  it("an expired link is refused with no session", async () => {
    const { auth, sent } = makeAuth({ expiresIn: -1 });
    await requestLink(auth, "late@example.invalid");
    const r = await open(auth, sent[0].url);
    expect(r.status).toBe(302);
    expect(new URL(r.location ?? "", BASE).searchParams.get("error")).toBe("INVALID_TOKEN");
    expect(r.setCookie).not.toMatch(SESSION_COOKIE);
  });

  it("a callbackURL on an untrusted host is refused (no open redirect, no session)", async () => {
    const { auth, sent } = makeAuth();
    await requestLink(auth, "redirect@example.invalid");
    const evil = new URL(sent[0].url);
    evil.searchParams.set("callbackURL", "https://evil.example/steal");
    const r = await open(auth, evil.toString());
    expect(r.status).toBe(403);
    expect(r.location).toBeNull();
    expect(r.setCookie).not.toMatch(SESSION_COOKIE);
  });
});

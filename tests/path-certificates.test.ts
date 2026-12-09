import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getTableColumns } from "drizzle-orm";
import { pathCertificates } from "@/db/schema/path-certificates";
import {
  SPECIALIZATIONS,
  computeSpecializations,
  legsOf,
  specializationsForDose,
  type AnySpecializationDef,
  type SpecializationStatus,
} from "@/lib/specializations";
import {
  badgeForDose,
  certificateSnapshot,
  certificatesToMint,
  joinTitles,
  setProgressEmailText,
  setProgressFor,
  type BadgeSetRef,
} from "@/lib/path-certificates";

// Path certificates (plans/app-improvements/path-completion-badge-3-options.md, option C on option
// A). The rule file src/lib/specializations.ts says which sets exist and whether one is earned;
// src/lib/path-certificates.ts says when the earning is stored. These tests pin the rules that need
// no database. The tenant boundary is tests/isolation/path-certificates.db.test.ts.

const BADGED: AnySpecializationDef = {
  slug: "test-badged",
  title: "Test Badged Set",
  description: "Three courses with a badge face.",
  legs: [
    { label: "One", courseSlug: "b-1" },
    { label: "Two", courseSlug: "b-2" },
    { label: "Three", courseSlug: "b-3" },
  ],
  badge: { icon: "🧪", label: "Test badge" },
};
const PLAIN: AnySpecializationDef = {
  slug: "test-plain",
  title: "Test Plain Set",
  description: "A triple with no badge.",
  core: "p-core",
  medium: "p-medium",
  subject: "p-subject",
};

const published = (slugs: string[]) => new Map(slugs.map((s) => [s, { title: `Title of ${s}` }]));
const done = (entries: Record<string, string>) =>
  new Map(Object.entries(entries).map(([slug, iso]) => [slug, { completedAt: new Date(iso) }]));

function statusOf(def: AnySpecializationDef, completions: Record<string, string>): SpecializationStatus {
  const slugs = legsOf(def).map((l) => l.courseSlug);
  return computeSpecializations([def], published(slugs), done(completions))[0];
}

const EARNED = statusOf(BADGED, {
  "b-1": "2026-11-01T10:00:00Z",
  "b-2": "2026-12-05T10:00:00Z",
  "b-3": "2026-11-20T10:00:00Z",
});
const PARTIAL = statusOf(BADGED, { "b-1": "2026-11-01T10:00:00Z", "b-2": "2026-12-05T10:00:00Z" });

describe("the gamification dose decides whether a badge-faced set exists", () => {
  it("drops a badge-faced set on 'off' and keeps a plain one", () => {
    expect(specializationsForDose("off", [BADGED, PLAIN]).map((d) => d.slug)).toEqual(["test-plain"]);
  });

  it("keeps every set on 'light' and on 'full'", () => {
    expect(specializationsForDose("light", [BADGED, PLAIN])).toHaveLength(2);
    expect(specializationsForDose("full", [BADGED, PLAIN])).toHaveLength(2);
  });

  it("the three sets that had no badge before 2026-12-06 still show at every dose", () => {
    const off = specializationsForDose("off").map((d) => d.slug);
    for (const slug of ["documentary-history", "oral-history-community-memory", "civic-record"]) {
      expect(off).toContain(slug);
    }
  });

  it("a stored certificate's emoji is not shown on 'off', and is on the other doses", () => {
    const badge = { icon: "🧶", label: "Fiber to Fabric" };
    expect(badgeForDose(badge, "off")).toBeNull();
    expect(badgeForDose(badge, "light")).toEqual(badge);
    expect(badgeForDose(badge, "full")).toEqual(badge);
    expect(badgeForDose(null, "full")).toBeNull();
  });
});

describe("the status carries the badge face", () => {
  it("a badge-faced set reports its badge and a plain one reports null", () => {
    expect(EARNED.badge).toEqual({ icon: "🧪", label: "Test badge" });
    expect(statusOf(PLAIN, {}).badge).toBeNull();
  });
});

describe("certificatesToMint", () => {
  it("mints an earned set that has no certificate yet", () => {
    expect(certificatesToMint([EARNED], new Set()).map((s) => s.slug)).toEqual(["test-badged"]);
  });

  it("never mints a set that is not fully earned", () => {
    expect(PARTIAL.earned).toBe(false);
    expect(certificatesToMint([PARTIAL], new Set())).toEqual([]);
  });

  it("never mints the same set twice", () => {
    expect(certificatesToMint([EARNED], new Set(["test-badged"]))).toEqual([]);
  });

  it("mints only the missing one of two earned sets", () => {
    const plainEarned = statusOf(PLAIN, {
      "p-core": "2026-10-01T00:00:00Z",
      "p-medium": "2026-10-02T00:00:00Z",
      "p-subject": "2026-10-03T00:00:00Z",
    });
    expect(certificatesToMint([EARNED, plainEarned], new Set(["test-plain"])).map((s) => s.slug)).toEqual([
      "test-badged",
    ]);
  });
});

describe("certificateSnapshot", () => {
  it("stores every course in the rule file's order with its title, label and completion date", () => {
    expect(certificateSnapshot(EARNED)).toEqual([
      { slug: "b-1", label: "One", title: "Title of b-1", completedAt: "2026-11-01T10:00:00.000Z" },
      { slug: "b-2", label: "Two", title: "Title of b-2", completedAt: "2026-12-05T10:00:00.000Z" },
      { slug: "b-3", label: "Three", title: "Title of b-3", completedAt: "2026-11-20T10:00:00.000Z" },
    ]);
  });

  it("the earned date is the LAST completion, not the last leg in the list", () => {
    expect(EARNED.earnedAt?.toISOString()).toBe("2026-12-05T10:00:00.000Z");
  });
});

describe("joinTitles", () => {
  it("writes one, two and three titles as a sentence would", () => {
    expect(joinTitles([])).toBe("");
    expect(joinTitles(["A"])).toBe("A");
    expect(joinTitles(["A", "B"])).toBe("A and B");
    expect(joinTitles(["Making String", "Knot-Tying", "Crocheting"])).toBe("Making String, Knot-Tying and Crocheting");
  });
});

describe("the From Fiber to Fabric set", () => {
  const def = SPECIALIZATIONS.find((d) => d.slug === "from-fiber-to-fabric");

  it("is the series as BAM approved it: Making String, Knot-Tying, Crocheting, in that order", () => {
    expect(def).toBeDefined();
    expect(legsOf(def!).map((l) => l.courseSlug)).toEqual(["making-string", "knot-tying", "crochet"]);
  });

  it("has an emoji face that none of the seven progress badges uses", () => {
    expect(def!.badge?.icon).toBe("🧶");
    expect(def!.badge?.label.length).toBeLessThanOrEqual(16);
    const dashboard = readFileSync(join(process.cwd(), "src/db/queries/dashboard.ts"), "utf-8");
    expect(dashboard).not.toContain("🧶");
  });

  it("names its three courses as one series in the seed registry, so the set and the series agree", () => {
    const seed = readFileSync(join(process.cwd(), "scripts/seed-courses.ts"), "utf-8");
    for (const slug of ["making-string", "knot-tying", "crochet"]) {
      const at = seed.indexOf(`slug: "${slug}"`);
      expect(at, `"${slug}" is not registered`).toBeGreaterThan(-1);
      expect(seed.slice(at, at + 400), `"${slug}" is not in the series`).toContain('seriesSlug: "from-fiber-to-fabric"');
    }
  });

  it("every badge-faced set has one emoji and a short label", () => {
    for (const d of SPECIALIZATIONS) {
      if (!d.badge) continue;
      expect([...d.badge.icon].length, `${d.slug} badge icon`).toBeLessThanOrEqual(2);
      expect(d.badge.label.trim()).not.toBe("");
    }
  });
});

describe("the path_certificates table", () => {
  const columns = getTableColumns(pathCertificates);

  it("has exactly the columns of a record, and nothing message-shaped (the no-inbox rule)", () => {
    expect(Object.values(columns).map((c) => c.name).sort()).toEqual(
      [
        "badge_icon",
        "badge_label",
        "courses",
        "created_at",
        "earned_at",
        "id",
        "specialization_slug",
        "tenant_id",
        "title",
        "user_id",
        "verification_token",
      ].sort(),
    );
    const messageish = /(body|message|subject|reply|thread|comment|read_at|seen_at)/;
    expect(Object.values(columns).map((c) => c.name).filter((n) => messageish.test(n))).toEqual([]);
  });

  it("carries its tenant in a NOT NULL column, because a set has no course row to reach one through", () => {
    expect(columns.tenantId.notNull).toBe(true);
    expect(columns.userId.notNull).toBe(true);
    expect(columns.verificationToken.notNull).toBe(true);
    expect(columns.verificationToken.isUnique).toBe(true);
  });

  it("the migration makes one certificate per learner per set per school, deleted with either", () => {
    const sql = readFileSync(join(process.cwd(), "src/db/migrations/0087_path_certificates.sql"), "utf-8");
    expect(sql).toContain('UNIQUE("tenant_id","user_id","specialization_slug")');
    expect(sql).toContain('UNIQUE("verification_token")');
    expect(sql.match(/ON DELETE cascade/g)).toHaveLength(2);
  });
});

describe("the public page and the route", () => {
  const page = readFileSync(join(process.cwd(), "src/app/verify/path/[token]/page.tsx"), "utf-8");
  const route = readFileSync(join(process.cwd(), "src/app/api/courses/[id]/complete/route.ts"), "utf-8");
  const queries = readFileSync(join(process.cwd(), "src/db/queries/path-certificates.ts"), "utf-8");

  it("the page looks the token up WITH the server-resolved tenant and 404s, never redirects", () => {
    expect(page).toContain("requireTenant()");
    expect(page).toContain("getPathCertificateByToken(tenant.id, token)");
    expect(page).toContain("notFound()");
    expect(page).not.toContain("redirect(");
  });

  it("the page has its own title, description and social card, and stays out of search indexes", () => {
    expect(page).toContain("generateMetadata");
    expect(page).toContain("ogImageUrl(");
    expect(page).toContain("twitter:");
    expect(page).toContain("index: false");
  });

  it("the token lookup filters path_certificates.tenant_id", () => {
    expect(queries).toContain("eq(pathCertificates.tenantId, tenantId)");
    expect(queries).toContain("eq(pathCertificates.verificationToken, token)");
  });

  it("the completion route mints with the school's dose and cannot fail the course completion", () => {
    expect(route).toContain("mintPathCertificates(sdb.tenantId, learner.id, dose)");
    expect(route).toContain("try {");
    expect(route).toContain("the course completion stands");
  });
});

describe("backfill-path-certificates.yml", () => {
  const workflow = readFileSync(join(process.cwd(), ".github/workflows/backfill-path-certificates.yml"), "utf-8");
  const pkg = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf-8")) as { scripts: Record<string, string> };

  it("runs on a push to main that changes the rule file or the certificate code, and on demand", () => {
    expect(workflow).toMatch(/on:\n {2}push:\n {4}branches: \[main\]/);
    for (const path of [
      "src/lib/specializations.ts",
      "src/lib/path-certificates.ts",
      "src/lib/path-certificate-store.ts",
      "scripts/backfill-path-certificates.ts",
    ]) {
      expect(workflow, path).toContain(`- "${path}"`);
    }
    expect(workflow).toMatch(/\n {2}workflow_dispatch:/);
  });

  it("never cancels a run in progress and fails closed without the secret", () => {
    expect(workflow).toMatch(/concurrency:\n {2}group: backfill-path-certificates\n(?: {2}#.*\n)* {2}cancel-in-progress: false/);
    expect(workflow).toContain('if [ -z "$NEON_DIRECT_URL" ]');
    expect(workflow).toContain("DATABASE_URL_UNPOOLED: ${{ secrets.NEON_DIRECT_URL }}");
  });

  it("applies pending migrations before it mints, and runs the script the package script names", () => {
    expect(workflow.indexOf("scripts/migrate.ts")).toBeGreaterThan(-1);
    expect(workflow.indexOf("scripts/migrate.ts")).toBeLessThan(workflow.indexOf("tsx scripts/backfill-path-certificates.ts"));
    expect(pkg.scripts["certificates:backfill:prod"]).toContain("scripts/backfill-path-certificates.ts");
  });

  it("pins every action to an exact version", () => {
    const uses = [...workflow.matchAll(/uses: (\S+)/g)].map((m) => m[1]);
    expect(uses.length).toBeGreaterThan(0);
    for (const u of uses) expect(u, u).toMatch(/@v\d+\.\d+\.\d+$/);
  });

  it("the script sends no email and the shared store has no server-only import (a tsx script runs it)", () => {
    const script = readFileSync(join(process.cwd(), "scripts/backfill-path-certificates.ts"), "utf-8");
    const store = readFileSync(join(process.cwd(), "src/lib/path-certificate-store.ts"), "utf-8");
    expect(script).not.toMatch(/sendEmail|sendPathCertificateEmail|mailer/);
    expect(store).not.toMatch(/^import "server-only";/m);
    // An import statement, not the header comment that explains who passes the client in.
    expect(store).not.toMatch(/^import .*from "@\/db\/client";/m);
  });
});

// Follow-ups idea 4 (2026-12-09): the series page and the completion email tell a learner about a
// set before they finish it. The progress is a pure function, tested here; the wiring is read as text.
describe("progress toward a set, for the completion email", () => {
  const fiber: BadgeSetRef = {
    title: "From Fiber to Fabric",
    badge: { icon: "🧶", label: "Fiber to Fabric" },
    courses: [
      { id: "c-string", title: "Making String", path: "/bam/making-string" },
      { id: "c-knots", title: "Knot-Tying", path: "/bam/knot-tying" },
      { id: "c-crochet", title: "Crocheting", path: "/bam/crochet" },
    ],
  };

  it("counts the finished courses and names the first unfinished one, in the set's order", () => {
    const [p] = setProgressFor([fiber], new Set(["c-knots"]));
    expect(p).toMatchObject({ title: "From Fiber to Fabric", done: 1, total: 3 });
    expect(p.next?.title).toBe("Making String");
  });

  it("leaves out a set the learner has just finished: the path certificate email covers that day", () => {
    expect(setProgressFor([fiber], new Set(["c-string", "c-knots", "c-crochet"]))).toEqual([]);
  });

  it("ignores completions of courses outside the set", () => {
    const [p] = setProgressFor([fiber], new Set(["c-string", "c-other"]));
    expect(p.done).toBe(1);
    expect(p.next?.title).toBe("Knot-Tying");
  });

  it("writes one line with the badge, the count and the next course, then its address", () => {
    const [p] = setProgressFor([fiber], new Set(["c-string"]));
    expect(setProgressEmailText(p, "https://learn.witus.online")).toBe(
      "🧶 1 of 3 courses toward the Fiber to Fabric badge (From Fiber to Fabric). Next: Knot-Tying\n" +
        "https://learn.witus.online/bam/knot-tying",
    );
  });
});

describe("where the set is said before it is earned", () => {
  const read = (rel: string) => readFileSync(join(process.cwd(), rel), "utf-8");

  it("the series page reads the same live, dose-gated sets the course page reads", () => {
    const page = read("src/app/(tenant)/series/[slug]/page.tsx");
    expect(page).toMatch(/listBadgeSetsForCourses\(\s*sdb\.tenantId,/);
    expect(page).toContain('sdb.tenant.flags.gamification ?? "light"');
  });

  it("the completion route adds progress only to a first completion, and a failure never blocks the email", () => {
    const route = read("src/app/api/courses/[id]/complete/route.ts");
    const created = route.indexOf("if (created) {");
    const progress = route.indexOf("setProgressFor(");
    const send = route.indexOf("await sendCompletionEmail(");
    expect(created).toBeGreaterThan(-1);
    expect(progress).toBeGreaterThan(created);
    expect(send).toBeGreaterThan(progress);
    // The progress lookup sits in its own try, closed before the email is sent.
    const between = route.slice(created, send);
    expect(between).toMatch(/try \{[\s\S]*\} catch \(err\) \{[\s\S]*\}\s*$/);
    expect(route).toContain("listBadgeSetsForCourse(sdb.tenantId, course.slug,");
  });
});

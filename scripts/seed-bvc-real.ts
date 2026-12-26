import { readdirSync } from "node:fs";
import { join } from "node:path";
import { neonConfig, Pool } from "@neondatabase/serverless";
import { and, eq, inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
import * as schema from "../src/db/schema";
import { resolveDbUrl } from "./db-url";
import { seedAuthoredCourse } from "./lib/seed-authored-course";
import { ownerEmail } from "./lib/owner";
import type { AuthoredCourse } from "./data/authored-course";
import { unmatchedFigureKeys } from "../src/lib/course-figures";
import { copyVettingPatch, framedForShare, S1_SHARES, type VettingState } from "./lib/bvc-share";
import { buildBvcEpisode } from "./lib/bvc-plan";
import {
  BVC_EPISODES,
  BVC_SERIES,
  episodeCsvFile,
  holdReasonFor,
  isAgeGated,
  registrationFor,
  registrationProblems,
  seasonOfEpisode,
  seriesPositionOf,
  type EpisodeRegistration,
} from "./lib/bvc-episodes";

// Migrates the REAL BVC content (CentOS) into the BVC tenant. Reads the per-episode
// lesson CSVs in content/bvc/ (lessons + an embedded quiz), strips stage tags, converts
// the quiz schema, attaches the episode assignment if present, and seeds each episode as
// a course — Season 1 OPEN, Seasons 2-3 age-gated. Season 1 is also copied to Learn.WitUS and
// ElementaryMBA, for grades 9-12 there (a named exception to the sharing rule, BAM 2026-12-09, task 447;
// scripts/lib/bvc-share.ts).
//
//   pnpm seed:bvc:real                   # local database
//   pnpm seed:bvc:real:prod              # production, from the machine that holds the CSVs
//   ... -- --allow-retire                # also unpublish lessons the CSVs no longer contain
//
// LESSONS ARE UPSERTED BY SLUG (2026-12-08, the BVC audit's Part F finding). Until then every run
// passed `replaceLessons: true`, which DELETED every lesson of every episode on all three schools and
// inserted them again: new lesson ids, so every learner's progress, quiz attempts and notes on those
// lessons were cut loose by any fix, even a one-word quiz edit (task 406). Now a lesson keeps its row
// and id across runs, and a lesson edited in the app is left alone and reported (src/lib/seed-drift.ts).
//
// THE RETIRE CHECK. A lesson slug carries its order and title (lessonSlugFor), so inserting a lesson
// mid-episode or rewording a title gives a lesson a NEW slug, and its old row would stay published
// beside the new one. Before writing anything, the seeder compares each course's published lessons with
// the CSV. If any would be left over it prints them and stops; run again with --allow-retire to
// unpublish them (rows, progress and attempts are kept, never deleted). A plain re-run of unchanged
// CSVs never needs the flag.
//
// Titles, the series code (BVC-01 to BVC-21) and the hold reason come from the tracked registration in
// scripts/lib/bvc-episodes.ts, not from the CSV. The hold reason is insert-only, like every hold.

neonConfig.webSocketConstructor = ws;
const connectionString = resolveDbUrl(true);
if (!connectionString || connectionString.includes("placeholder")) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}
const pool = new Pool({ connectionString });
const db = drizzle(pool, { schema, casing: "snake_case" });

const CONTENT = join(process.cwd(), "content", "bvc");
const ALLOW_RETIRE = process.argv.includes("--allow-retire");

async function tenantBySlug(slug: string): Promise<string | undefined> {
  const r = await db.select({ id: schema.tenants.id }).from(schema.tenants).where(eq(schema.tenants.slug, slug)).limit(1);
  return r[0]?.id;
}

// Ensure an instructor exists on a tenant; reuse the real user if the email is taken.
async function ensureInstructor(
  tenantId: string,
  who: { id: string; email: string; username: string; displayName: string },
): Promise<string> {
  const existing = await db.select({ id: schema.users.id }).from(schema.users).where(eq(schema.users.email, who.email)).limit(1);
  const userId = existing[0]?.id ?? who.id;
  if (!existing[0]) {
    await db.insert(schema.users).values({ id: who.id, email: who.email, emailVerified: true, name: who.displayName }).onConflictDoNothing();
  }
  await db.insert(schema.userProfiles).values({ userId, username: who.username, displayName: who.displayName }).onConflictDoNothing();
  await db.insert(schema.tenantMemberships).values({ tenantId, userId, role: "instructor" }).onConflictDoNothing();
  return userId;
}

const OWNER = { id: "bam", email: ownerEmail(), username: "bam", displayName: "BAM" };

/** One course this run writes: an original on Better Vice Club, or a Season 1 copy on another school. */
interface Planned {
  tenantId: string;
  school: string;
  reg: EpisodeRegistration;
  course: AuthoredCourse;
  category: string;
  series: { slug: string; title: string; code: string };
  gated: boolean;
  /** A copy on a school that does not carry the club's name: its hold reason does not name it either. */
  whiteLabel: boolean;
}

/** Published lessons of an existing course that this run's CSV no longer contains. */
async function leftoverLessons(p: Planned): Promise<{ courseId: string; slugs: string[] } | null> {
  const [row] = await db
    .select({ id: schema.courses.id })
    .from(schema.courses)
    .where(and(eq(schema.courses.tenantId, p.tenantId), eq(schema.courses.slug, p.reg.slug)))
    .limit(1);
  if (!row) return null;
  const wanted = new Set(p.course.lessons.map((l) => l.slug));
  const published = await db
    .select({ slug: schema.lessons.slug })
    .from(schema.lessons)
    .where(and(eq(schema.lessons.courseId, row.id), eq(schema.lessons.isPublished, true)));
  const slugs = published.map((l) => l.slug).filter((s): s is string => s != null && !wanted.has(s));
  return slugs.length ? { courseId: row.id, slugs } : null;
}

async function seedPlanned(p: Planned, instructorId: string, leftovers: Map<string, { courseId: string; slugs: string[] }>) {
  const id = await seedAuthoredCourse(db, {
    tenantId: p.tenantId,
    instructorId,
    slug: p.reg.slug,
    course: p.course,
    category: p.category,
    navigationMode: "linear",
    seasonNumber: seasonOfEpisode(p.reg.episode),
    requiresAgeGate: p.gated,
    seriesSlug: p.series.slug,
    seriesTitle: p.series.title,
    seriesOrder: p.reg.episode,
    seriesCode: p.series.code,
    seriesPosition: seriesPositionOf(p.reg.episode),
    // Insert-only: lands on a new row; existing rows get it from plans/sql/2026-12-08-bvc-episode-holds/.
    publishHoldReason: holdReasonFor(p.reg, { whiteLabel: p.whiteLabel }),
  });
  const left = leftovers.get(`${p.school}/${p.reg.slug}`);
  if (left) {
    await db
      .update(schema.lessons)
      .set({ isPublished: false, updatedAt: new Date() })
      .where(and(eq(schema.lessons.courseId, left.courseId), inArray(schema.lessons.slug, left.slugs)));
    console.log(`  - ${p.school}/${p.reg.slug}: unpublished ${left.slugs.length} lesson(s) the CSV no longer has: ${left.slugs.join(", ")}`);
  }
  return id;
}

async function main() {
  const tenantId = await tenantBySlug("better-vice-club");
  if (!tenantId) {
    console.error("BVC tenant missing, run `pnpm seed:tenants` first.");
    process.exit(1);
  }

  // Every CSV must be registered (title, series code, hold reason live in scripts/lib/bvc-episodes.ts).
  const files = readdirSync(CONTENT)
    .map(episodeCsvFile)
    .filter((f): f is NonNullable<typeof f> => f !== null)
    .sort((a, b) => a.episode - b.episode);
  const problems = registrationProblems(files);
  if (problems.length) {
    for (const p of problems) console.error(`  ✗ ${p}`);
    process.exit(1);
  }
  const missing = BVC_EPISODES.filter((e) => !files.some((f) => f.slug === e.slug));
  for (const e of missing) console.log(`  ! episode ${e.episode} (${e.slug}) is registered but has no CSV here; skipped`);

  // Build every course first, so the retire check can run before anything is written.
  const built = new Map<string, AuthoredCourse>();
  for (const f of files) {
    // The same build `pnpm seed status` compares with the database (scripts/lib/bvc-plan.ts).
    const { reg, course } = buildBvcEpisode(f, CONTENT)!;
    if (!course) continue;
    // A figure declared against a lesson slug that no longer exists does not error, it simply never
    // renders, which looks identical to never having added the image. Say so out loud.
    for (const key of unmatchedFigureKeys(reg.slug, course.lessons.map((l) => l.slug))) {
      console.log(`  ! figure declared for a lesson that does not exist: ${key}`);
    }
    built.set(reg.slug, course);
  }

  const originals: Planned[] = [...built].map(([slug, course]) => {
    const reg = registrationFor(slug)!;
    return {
      tenantId,
      school: "better-vice-club",
      reg,
      course,
      category: `Season ${seasonOfEpisode(reg.episode)}`,
      series: BVC_SERIES,
      gated: isAgeGated(reg.episode),
      whiteLabel: false,
    };
  });

  // ── Season 1 (the caffeine/commodity origin stories, NOT age-gated) goes to the other schools too.
  // Same content, isolated per tenant (own course rows/enrollment/progress). Learn.WitUS keeps the BVC
  // branding; ElementaryMBA gets the neutral collection name and no club name in the lesson text. The
  // targets and both rules (white-label text, a copy never more open than its original) live in
  // scripts/lib/bvc-share.ts, where tests/bvc-share.test.ts covers them.
  const copies: (Planned & { share: (typeof S1_SHARES)[number] })[] = [];
  for (const share of S1_SHARES) {
    const shareTenant = await tenantBySlug(share.slug);
    if (!shareTenant) {
      console.log(`  skip S1 share → ${share.slug} (tenant missing)`);
      continue;
    }
    for (const o of originals.filter((p) => seasonOfEpisode(p.reg.episode) === 1)) {
      const { course, report } = framedForShare(o.course, share);
      for (const hit of report.protectedHits) {
        console.log(
          `  ! ${share.slug}/${o.reg.slug}/${hit.lessonSlug}: ${hit.count} mention(s) of the club left in a citation, quotation, code, link or quiz prompt`,
        );
      }
      copies.push({
        tenantId: shareTenant,
        school: share.slug,
        reg: o.reg,
        course,
        category: share.collection,
        series: share.series,
        gated: false,
        whiteLabel: !share.keepBvcBranding,
        share,
      });
    }
  }

  // ── The retire check, before any write.
  const leftovers = new Map<string, { courseId: string; slugs: string[] }>();
  for (const p of [...originals, ...copies]) {
    const left = await leftoverLessons(p);
    if (left) leftovers.set(`${p.school}/${p.reg.slug}`, left);
  }
  if (leftovers.size && !ALLOW_RETIRE) {
    console.error("\nThese published lessons are not in the CSVs any more (a lesson was renamed, moved or cut):");
    for (const [key, left] of leftovers) console.error(`  ${key}: ${left.slugs.join(", ")}`);
    console.error(
      "\nNothing was written. If the change is intended, run again with --allow-retire: those lessons are\n" +
        "unpublished, never deleted, so their progress and quiz attempts are kept. Otherwise fix the CSV.",
    );
    await pool.end();
    process.exit(1);
  }

  // BAM instructs every course on every tenant. The synthetic "bvc-faculty" account put the
  // BVC episodes under /bvc-faculty/... (course URLs are /{instructor-username}/{slug}) and
  // regressed reassign:instructor on every re-seed.
  const instructorId = await ensureInstructor(tenantId, OWNER);
  for (const p of originals) {
    await seedPlanned(p, instructorId, leftovers);
    console.log(`  episode ${p.reg.episode} (${p.reg.slug}), S${seasonOfEpisode(p.reg.episode)}${p.gated ? " [age-gated]" : ""}`);
  }

  // Each original's review state, read AFTER the originals were seeded above. A copy is closed to
  // match an unvetted original (copyVettingPatch); this seeder never opens anything.
  const vetting = new Map<string, VettingState>();
  for (const p of originals.filter((o) => seasonOfEpisode(o.reg.episode) === 1)) {
    const [row] = await db
      .select({ vettedAt: schema.courses.vettedAt, allowUnvettedPublic: schema.courses.allowUnvettedPublic })
      .from(schema.courses)
      .where(and(eq(schema.courses.tenantId, tenantId), eq(schema.courses.slug, p.reg.slug)))
      .limit(1);
    if (row) vetting.set(p.reg.slug, row);
  }

  for (const share of S1_SHARES) {
    const mine = copies.filter((c) => c.share === share);
    if (!mine.length) continue;
    // Same real account as everywhere else: a synthetic "emba-faculty" here would strand the shared
    // S1 episodes under /emba-faculty/ on that tenant. A teacher the school has since assigned keeps
    // the course (seedAuthoredCourse's insert-only instructor rule).
    const shareInstructor = await ensureInstructor(mine[0].tenantId, OWNER);
    await db.insert(schema.courseCategories).values({ tenantId: mine[0].tenantId, name: share.collection, sortOrder: 9 }).onConflictDoNothing();
    for (const c of mine) {
      const copyId = await seedPlanned(c, shareInstructor, leftovers);
      const [copy] = await db
        .select({ vettedAt: schema.courses.vettedAt, allowUnvettedPublic: schema.courses.allowUnvettedPublic })
        .from(schema.courses)
        .where(eq(schema.courses.id, copyId))
        .limit(1);
      const patch = copy ? copyVettingPatch(vetting.get(c.reg.slug) ?? null, copy) : null;
      if (patch) {
        // A copy that loses its vetted stamp gets a vetting record, like every vetting change (course_vetting_changes,
        // BAM 2026-12-25), in the same transaction as the change.
        await db.transaction(async (tx) => {
          await tx.update(schema.courses).set(patch).where(eq(schema.courses.id, copyId));
          if (copy!.vettedAt != null) {
            await tx.insert(schema.courseVettingChanges).values({
              tenantId: c.tenantId,
              courseId: copyId,
              actorUserId: null,
              actorRole: "seed",
              fromVettedAt: copy!.vettedAt,
              toVettedAt: null,
              reason: "Closed to match the unvetted Better Vice Club original (scripts/seed-bvc-real.ts).",
            });
          }
        });
        console.log(`  ~ ${share.slug}/${c.reg.slug}: closed to match the unvetted Better Vice Club original`);
      }
    }
    console.log(`  shared S1 (${mine.length} eps) → ${share.slug} as "${share.collection}"`);
  }

  await pool.end();
  console.log("Done. Real BVC content migrated + Season 1 shared with Learn.WitUS + ElementaryMBA.");
}

main().catch((error) => {
  console.error("Seed failed:", error);
  pool.end().finally(() => process.exit(1));
});

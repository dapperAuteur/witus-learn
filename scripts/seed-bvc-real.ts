import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { neonConfig, Pool } from "@neondatabase/serverless";
import { parse } from "csv-parse/sync";
import { and, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
import * as schema from "../src/db/schema";
import { resolveDbUrl } from "./db-url";
import { seedAuthoredCourse } from "./lib/seed-authored-course";
import { cleanLessonMarkdown, convertCentosQuiz, type CentosQuiz } from "./lib/centos-content";
import { ownerEmail } from "./lib/owner";
import type { AuthoredCourse, AuthoredLesson } from "./data/authored-course";
import { unmatchedFigureKeys, withFigures } from "../src/lib/course-figures";
import { copyVettingPatch, framedForShare, S1_SHARES, type VettingState } from "./lib/bvc-share";

// Migrates the REAL BVC content (CentOS) into the BVC tenant. Reads the per-episode
// lesson CSVs in content/bvc/ (lessons + an embedded quiz), strips stage tags, converts
// the quiz schema, attaches the episode assignment if present, and seeds each episode as
// a course — Season 1 OPEN, Seasons 2-3 age-gated. Replaces the sample seed's content.
// Run: pnpm seed:bvc:real

neonConfig.webSocketConstructor = ws;
const connectionString = resolveDbUrl(true);
if (!connectionString || connectionString.includes("placeholder")) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}
const pool = new Pool({ connectionString });
const db = drizzle(pool, { schema, casing: "snake_case" });

const CONTENT = join(process.cwd(), "content", "bvc");

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 50);
}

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

interface Row {
  module_title: string;
  lesson_order: string;
  title: string;
  lesson_type: string;
  text_content: string;
  is_free_preview: string;
  quiz_content: string;
  map_content: string;
}

// `courseSlug` is the slug the episode is REGISTERED under, which is what the figure sidecar keys
// on. It is passed in rather than derived here so the sidecar can never disagree with registration.
function buildEpisode(file: string, episodeSlug: string, courseSlug: string): AuthoredCourse | null {
  const rows = parse(readFileSync(join(CONTENT, file), "utf-8"), {
    columns: true,
    skip_empty_lines: true,
    relax_column_count: true,
  }) as Row[];
  if (rows.length === 0) return null;

  const ordered = [...rows].sort((a, b) => Number(a.lesson_order) - Number(b.lesson_order));
  const lessons: AuthoredLesson[] = ordered.map((r) => {
    if (r.lesson_type === "quiz" && r.quiz_content?.trim()) {
      return {
        slug: `quiz-${r.lesson_order}`,
        title: r.title || "Knowledge Check",
        quiz: convertCentosQuiz(JSON.parse(r.quiz_content) as CentosQuiz),
      };
    }
    // Figures for these lessons are declared in src/lib/course-figures.ts rather than inline,
    // because the body comes from a gitignored CSV and a credit written there would never reach
    // git. See that file's header and plans/63 §4c.
    const slug = `l${r.lesson_order}-${slugify(r.title)}`.slice(0, 90);
    const base: AuthoredLesson = {
      slug,
      title: r.title,
      body: withFigures(courseSlug, slug, cleanLessonMarkdown(r.text_content)),
    };
    // A lesson with map_content becomes a MAP lesson (producer markers + trade-route
    // lines + production polygons), keeping its script as the context text.
    if (r.map_content?.trim()) {
      try {
        return { ...base, mapContent: JSON.parse(r.map_content) };
      } catch {
        return base;
      }
    }
    return base;
  });

  // Attach the episode assignment if a {slug}-ASSIGNMENT.md exists.
  const assignFile = join(CONTENT, `${episodeSlug}-ASSIGNMENT.md`);
  if (existsSync(assignFile)) {
    lessons.push({
      slug: "assignment",
      title: "Assignment",
      body: readFileSync(assignFile, "utf-8"),
    });
  }

  const title = ordered[0]?.module_title?.replace(/^Episode\s*\d+:\s*/, "").trim() || episodeSlug;
  return {
    title: `BVC: ${title}`,
    description: `Better Vice Club: a cited, audio-first history of ${title}.`,
    lessons,
  };
}

async function main() {
  const t = await db.select({ id: schema.tenants.id }).from(schema.tenants).where(eq(schema.tenants.slug, "better-vice-club")).limit(1);
  const tenantId = t[0]?.id;
  if (!tenantId) {
    console.error("BVC tenant missing, run `pnpm seed:tenants` first.");
    process.exit(1);
  }

  // BAM instructs every course on every tenant. The synthetic "bvc-faculty" account put the
  // BVC episodes under /bvc-faculty/... (course URLs are /{instructor-username}/{slug}) and
  // regressed reassign:instructor on every re-seed.
  const instructorId = await ensureInstructor(tenantId, {
    id: "bam",
    email: ownerEmail(),
    username: "bam",
    displayName: "BAM",
  });

  const files = readdirSync(CONTENT)
    .filter((f) => /^bvc-episode-\d+-.+-lessons\.csv$/.test(f))
    .map((f) => {
      const m = f.match(/^bvc-episode-(\d+)-(.+)-lessons\.csv$/)!;
      return { file: f, n: Number(m[1]), slug: m[2] };
    })
    .sort((a, b) => a.n - b.n);

  for (const ep of files) {
    const season = Math.ceil(ep.n / 7); // 1-7 -> S1, 8-14 -> S2, 15-21 -> S3
    const gated = season >= 2;
    const course = buildEpisode(ep.file, ep.slug, ep.slug);
    if (!course) continue;
    // A figure declared against a lesson slug that no longer exists does not error, it simply never
    // renders, which looks identical to never having added the image. Say so out loud.
    for (const key of unmatchedFigureKeys(ep.slug, course.lessons.map((l) => l.slug))) {
      console.log(`  ! figure declared for a lesson that does not exist: ${key}`);
    }
    await seedAuthoredCourse(db, {
      tenantId,
      instructorId,
      slug: ep.slug,
      course,
      category: `Season ${season}`,
      navigationMode: "linear",
      seasonNumber: season,
      requiresAgeGate: gated,
      replaceLessons: true,
    });
    console.log(`  episode ${ep.n} (${ep.slug}), S${season}${gated ? " [age-gated]" : ""}`);
  }

  // ── Share Season 1 (the caffeine/commodity origin stories, NOT age-gated) with the
  // other schools. Same content, isolated per tenant (own course rows/enrollment/progress).
  // BVC keeps all 3 seasons untouched; only S1 (eps 1-7) goes out. Learn.WitUS keeps the BVC
  // branding; ElementaryMBA gets the neutral collection name and no club name in the lesson text.
  // The targets and both rules (white-label text, a copy never more open than its original) live in
  // scripts/lib/bvc-share.ts, where tests/bvc-share.test.ts covers them.
  const s1Files = files.filter((e) => e.n <= 7);

  // Each original's review state, read AFTER the originals were seeded above. A copy is closed to
  // match an unvetted original (copyVettingPatch); this seeder never opens anything.
  const originals = new Map<string, VettingState>();
  for (const ep of s1Files) {
    const [row] = await db
      .select({ vettedAt: schema.courses.vettedAt, allowUnvettedPublic: schema.courses.allowUnvettedPublic })
      .from(schema.courses)
      .where(and(eq(schema.courses.tenantId, tenantId), eq(schema.courses.slug, ep.slug)))
      .limit(1);
    if (row) originals.set(ep.slug, row);
  }

  for (const share of S1_SHARES) {
    const shareTenant = await tenantBySlug(share.slug);
    if (!shareTenant) {
      console.log(`  skip S1 share → ${share.slug} (tenant missing)`);
      continue;
    }
    // Same real account as everywhere else: a synthetic "emba-faculty" here would strand the shared
    // S1 episodes under /emba-faculty/ on that tenant. A teacher the school has since assigned keeps
    // the course (seedAuthoredCourse's insert-only instructor rule).
    const shareInstructor = await ensureInstructor(shareTenant, {
      id: "bam",
      email: ownerEmail(),
      username: "bam",
      displayName: "BAM",
    });
    await db.insert(schema.courseCategories).values({ tenantId: shareTenant, name: share.collection, sortOrder: 9 }).onConflictDoNothing();
    for (const ep of s1Files) {
      const built = buildEpisode(ep.file, ep.slug, ep.slug);
      if (!built) continue;
      const { course: framed, report } = framedForShare(built, share);
      for (const hit of report.protectedHits) {
        console.log(
          `  ! ${share.slug}/${ep.slug}/${hit.lessonSlug}: ${hit.count} mention(s) of the club left in a citation, quotation, code, link or quiz prompt`,
        );
      }
      const copyId = await seedAuthoredCourse(db, {
        tenantId: shareTenant,
        instructorId: shareInstructor,
        slug: ep.slug,
        course: framed,
        category: share.collection,
        navigationMode: "linear",
        seasonNumber: 1,
        requiresAgeGate: false,
        replaceLessons: true,
      });
      const [copy] = await db
        .select({ vettedAt: schema.courses.vettedAt, allowUnvettedPublic: schema.courses.allowUnvettedPublic })
        .from(schema.courses)
        .where(eq(schema.courses.id, copyId))
        .limit(1);
      const patch = copy ? copyVettingPatch(originals.get(ep.slug) ?? null, copy) : null;
      if (patch) {
        await db.update(schema.courses).set(patch).where(eq(schema.courses.id, copyId));
        console.log(`  ~ ${share.slug}/${ep.slug}: closed to match the unvetted Better Vice Club original`);
      }
    }
    console.log(`  shared S1 (${s1Files.length} eps) → ${share.slug} as "${share.collection}"`);
  }

  await pool.end();
  console.log("Done. Real BVC content migrated + Season 1 shared with Learn.WitUS + ElementaryMBA.");
}

main().catch((error) => {
  console.error("Seed failed:", error);
  pool.end().finally(() => process.exit(1));
});

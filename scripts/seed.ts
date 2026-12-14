// pnpm seed: one entry point for every seed script (plans/106).
//
//   pnpm seed list [name or course]        which seeder seeds which course (no database)
//   pnpm seed status [--prod] [--all] [name or course ...]
//                                          read-only: does the database hold what the files say?
//   pnpm seed <name or course ...> [--prod] [-- args for the seeder]
//                                          run the seeder(s), then check the result
//   pnpm seed behind [--prod]              run every hand-run seeder that has a course behind
//
// A course can be named by slug ("speedway", "cooperatives") or by school and slug
// ("elementary-mba/cooperatives"); a seeder by its name ("speedway", "bvc-real"). Without --prod it
// uses .env.local; with it, .env.prod, exactly like the old `seed:<name>:prod` commands, which still work.
//
// Every run ends by reading the database back, so it says plainly whether the seed landed. Seeding
// production is refused off `main` (a branch's course text would go live before it merges) unless
// --allow-branch is given.

import { execFileSync, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { neonConfig, Pool } from "@neondatabase/serverless";
import ws from "ws";
import { resolveDbUrl } from "./db-url";
import {
  allPlannedCourses,
  courseKey,
  plannedCourses,
  resolveTargets,
  SEEDERS,
  type PlannedCourse,
  type Seeder,
} from "./lib/seed-catalog";
import { authoredLessonHashes } from "./lib/seed-lesson-content";
import { compareCourse, describe, needsSeed, type CourseStatus, type DbLesson } from "./lib/seed-status";

const argv = process.argv.slice(2);
const dashdash = argv.indexOf("--");
const passthrough = dashdash >= 0 ? argv.slice(dashdash + 1) : [];
const args = dashdash >= 0 ? argv.slice(0, dashdash) : argv;
const flags = new Set(args.filter((a) => a.startsWith("--")));
const words = args.filter((a) => !a.startsWith("--"));
const PROD = flags.has("--prod");
const ENV_FILE = PROD ? ".env.prod" : ".env.local";
const WHERE = PROD ? "production" : "the local database";

const HELP = `pnpm seed: one entry point for every seed script (plans/106)

  pnpm seed list [name or course]          which seeder seeds which course (no database)
  pnpm seed status [--prod] [--all] [...]  read-only: does the database hold what the files say?
  pnpm seed <name or course ...> [--prod]  run the seeder(s), then check that the seed landed
  pnpm seed behind [--prod]                run every hand-run seeder that has a course behind

  --prod           use .env.prod (production) instead of .env.local
  --all            status: list every course, not only the ones that need attention
  --allow-branch   seed production from a branch other than main
  -- <args>        passed to the seeder, e.g. pnpm seed bvc-real --prod -- --allow-retire
`;

function git(...a: string[]): string {
  try {
    return execFileSync("git", a, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "";
  }
}

function loadEnv(): void {
  if (!existsSync(ENV_FILE)) {
    console.error(`${ENV_FILE} is not here. ${PROD ? "Pull production's variables into it first." : "Use --prod for production."}`);
    process.exit(1);
  }
  process.loadEnvFile(ENV_FILE);
}

// ── Reading the database (read-only) ────────────────────────────────────────

interface DbSnapshot {
  lessons: Map<string, DbLesson[]>;
  /** Every course key in the database, for the count of courses no seeder knows. */
  allCourses: string[];
}

async function readDatabase(slugs: string[]): Promise<DbSnapshot> {
  loadEnv();
  const url = resolveDbUrl(true);
  if (!url || url.includes("placeholder")) {
    console.error(`No database URL in ${ENV_FILE}.${PROD ? "" : " Use --prod for production."}`);
    process.exit(1);
  }
  neonConfig.webSocketConstructor = ws;
  const pool = new Pool({ connectionString: url });
  const client = await pool.connect();
  try {
    // A read-only transaction: Postgres itself refuses any write, whatever this script does.
    await client.query("BEGIN READ ONLY");
    const res = await client.query(
      `SELECT t.slug AS school, c.slug AS course, l.slug, l.title, l.text_content, l.content_url,
              l.quiz_content, l.exercise_content, l.map_content, l.recall_content, l.seed_hash, l.is_published
         FROM courses c JOIN tenants t ON t.id = c.tenant_id
         LEFT JOIN lessons l ON l.course_id = c.id
        WHERE c.slug = ANY($1::text[])`,
      [slugs],
    );
    const all = await client.query(`SELECT t.slug AS school, c.slug AS course FROM courses c JOIN tenants t ON t.id = c.tenant_id`);
    await client.query("ROLLBACK");
    const lessons = new Map<string, DbLesson[]>();
    for (const r of res.rows) {
      const key = `${r.school}/${r.course}`;
      if (!lessons.has(key)) lessons.set(key, []);
      if (r.title == null && r.slug == null) continue; // a course with no lessons
      lessons.get(key)!.push({
        slug: r.slug,
        title: r.title,
        textContent: r.text_content,
        contentUrl: r.content_url,
        quizContent: r.quiz_content,
        exerciseContent: r.exercise_content,
        mapContent: r.map_content,
        recallContent: r.recall_content,
        seedHash: r.seed_hash,
        isPublished: r.is_published,
      });
    }
    return { lessons, allCourses: all.rows.map((r) => `${r.school}/${r.course}`) };
  } finally {
    client.release();
    await pool.end();
  }
}

async function statusOf(planned: PlannedCourse[]): Promise<{ results: { p: PlannedCourse; s: CourseStatus }[]; unknownToSeeders: string[] }> {
  const db = await readDatabase([...new Set(planned.map((p) => p.slug))]);
  const results = planned.map((p) => {
    const key = courseKey(p);
    const file = p.course ? authoredLessonHashes(p.course) : null;
    return { p, s: compareCourse(key, file, db.lessons.get(key) ?? null, p.unreadable) };
  });
  const known = new Set(planned.map(courseKey));
  return { results, unknownToSeeders: db.allCourses.filter((k) => !known.has(k)) };
}

// ── Printing ────────────────────────────────────────────────────────────────

const cmd = (s: Seeder) => `pnpm seed ${s.name}${PROD ? " --prod" : ""}`;

function printStatus(results: { p: PlannedCourse; s: CourseStatus }[], opts: { all: boolean }): void {
  const head = git("rev-parse", "--short", "HEAD");
  const branch = git("branch", "--show-current");
  console.log(`Seed status for ${WHERE} (read-only), ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC; files from ${branch || "a detached HEAD"} @ ${head}\n`);

  for (const seeder of SEEDERS.filter((s) => s.seedsCourses)) {
    const mine = results.filter((r) => r.p.seeder === seeder);
    if (!mine.length) continue;
    const count = (st: CourseStatus["state"]) => mine.filter((r) => r.s.state === st).length;
    const parts = (["up to date", "behind", "not seeded", "edited in the app", "unreadable here"] as const)
      .map((st) => [st, count(st)] as const)
      .filter(([, n]) => n > 0)
      .map(([st, n]) => `${n} ${st}`);
    const how = seeder.automatic ? " (runs automatically on merge to main)" : "";
    console.log(`${seeder.name.padEnd(14)} ${String(mine.length).padStart(3)} course${mine.length === 1 ? " " : "s"}: ${parts.join(", ")}${how}`);
    for (const r of mine) {
      const attention = r.s.state !== "up to date" || r.s.unclaimed > 0;
      if (opts.all || (attention && r.s.state !== "unreadable here")) console.log(`    ${r.s.key.padEnd(58)} ${describe(r.s)}`);
    }
  }
  const unreadable = results.filter((r) => r.s.state === "unreadable here");
  if (unreadable.length && !opts.all) {
    const why = [...new Set(unreadable.map((r) => r.s.unreadable))];
    console.log(`\n${unreadable.length} course(s) cannot be compared on this machine: ${why.join("; ")}.`);
  }
}

function printVerdict(results: { p: PlannedCourse; s: CourseStatus }[]): number {
  const behind = results.filter((r) => needsSeed(r.s));
  if (!behind.length) {
    console.log(`\nEverything compared matches its file on ${WHERE}.`);
    return 0;
  }
  console.log(`\nNeeds a seed on ${WHERE}:`);
  for (const seeder of SEEDERS) {
    const mine = behind.filter((r) => r.p.seeder === seeder);
    if (!mine.length) continue;
    const note = seeder.automatic
      ? `  (normally ${seeder.automatic}; if that has not run or failed, run it by hand)`
      : "";
    console.log(`  ${cmd(seeder)}   ${mine.length} course(s)${note}`);
  }
  return 1;
}

// ── Running seeders ─────────────────────────────────────────────────────────

function refuseOffMain(): void {
  if (!PROD || flags.has("--allow-branch")) return;
  const branch = git("branch", "--show-current");
  if (branch !== "main") {
    console.error(
      `Refusing to seed production from "${branch || "a detached HEAD"}": that would put this branch's course text live ` +
        `before it merges. Check out main (git checkout main && git pull) or add --allow-branch if you mean it.`,
    );
    process.exit(1);
  }
}

async function runSeeders(seeders: Seeder[]): Promise<number> {
  refuseOffMain();
  if (!existsSync(ENV_FILE)) {
    console.error(`${ENV_FILE} is not here.`);
    return 1;
  }
  for (const s of seeders) {
    const n = (await plannedCourses(s, { load: false })).length;
    console.log(`\n▶ ${s.script} on ${WHERE}${n ? `: seeds ${n} course(s)` : ""}`);
    if (s.automatic && PROD) console.log(`  Note: this one also runs as ${s.automatic}.`);
    const r = spawnSync("pnpm", ["exec", "tsx", `--env-file=${ENV_FILE}`, s.script, ...passthrough], { stdio: "inherit" });
    if (r.status !== 0) {
      console.error(`\n✗ ${s.script} failed (exit ${r.status ?? r.signal}). Nothing after it was run.`);
      return r.status ?? 1;
    }
  }
  const courseSeeders = seeders.filter((s) => s.seedsCourses);
  if (!courseSeeders.length) return 0;
  console.log(`\nChecking that it landed (reading ${WHERE} back, read-only)...`);
  const planned: PlannedCourse[] = [];
  for (const s of courseSeeders) planned.push(...(await plannedCourses(s, { load: true })));
  const { results } = await statusOf(planned);
  printStatus(results, { all: false });
  const code = printVerdict(results);
  console.log(code === 0 ? "\n✓ Landed." : "\n✗ Did not land: the courses above still differ from their files.");
  return code;
}

// ── Commands ────────────────────────────────────────────────────────────────

async function list(target?: string): Promise<number> {
  const planned = await allPlannedCourses({ load: false });
  if (target) {
    const { seeders, courses, unknown } = resolveTargets([target], planned);
    if (unknown.length) {
      console.error(`No seeder and no course called "${target}".`);
      return 1;
    }
    if (courses.length) {
      for (const k of courses) {
        const p = planned.find((x) => courseKey(x) === k)!;
        console.log(`${k}  is seeded by  pnpm seed ${p.seeder.name}  (${p.seeder.script}; old command ${p.seeder.command})`);
      }
      return 0;
    }
    for (const s of seeders) {
      console.log(`${s.name}: ${s.about}`);
      for (const p of planned.filter((x) => x.seeder === s)) console.log(`  ${courseKey(p)}`);
    }
    return 0;
  }
  console.log("pnpm seed <name> [--prod]\n");
  for (const s of SEEDERS.filter((x) => x.seedsCourses)) {
    const n = planned.filter((p) => p.seeder === s).length;
    console.log(`  ${s.name.padEnd(14)} ${String(n).padStart(3)} course(s)  ${s.about}`);
    if (s.automatic) console.log(`  ${"".padEnd(29)}Runs by itself: ${s.automatic}.`);
    if (s.needsLocal) console.log(`  ${"".padEnd(29)}Only from a machine with ${s.needsLocal}.`);
  }
  console.log(`\nSetup, no courses: ${SEEDERS.filter((x) => !x.seedsCourses).map((x) => x.name).join(", ")}.`);
  console.log("Which seeder has a course: pnpm seed list <course>");
  return 0;
}

async function status(): Promise<number> {
  const targets = words.slice(1);
  let planned: PlannedCourse[];
  if (targets.length) {
    const quick = await allPlannedCourses({ load: false });
    const { seeders, courses, unknown } = resolveTargets(targets, quick);
    if (unknown.length) {
      console.error(`Not a seeder or a course: ${unknown.join(", ")}. See pnpm seed list.`);
      return 1;
    }
    planned = [];
    for (const s of seeders) planned.push(...(await plannedCourses(s, { load: true })));
    if (courses.length) planned = planned.filter((p) => courses.includes(courseKey(p)) || targets.includes(p.seeder.name));
  } else {
    planned = await allPlannedCourses({ load: true });
  }
  const { results, unknownToSeeders } = await statusOf(planned);
  printStatus(results, { all: flags.has("--all") });
  if (!targets.length) {
    console.log(`\n${unknownToSeeders.length} course(s) on ${WHERE} come from no seed file (made in the app, or sample data).`);
    if (flags.has("--all")) for (const k of unknownToSeeders.sort()) console.log(`    ${k}`);
  }
  return printVerdict(results);
}

async function behind(): Promise<number> {
  const planned = await allPlannedCourses({ load: true });
  const { results } = await statusOf(planned);
  const need = SEEDERS.filter((s) => results.some((r) => r.p.seeder === s && needsSeed(r.s)));
  const automatic = need.filter((s) => s.automatic);
  const byHand = need.filter((s) => !s.automatic);
  for (const s of automatic) {
    console.log(`${s.name}: has courses behind on ${WHERE}, and runs as ${s.automatic}. Check that run in GitHub Actions; run "${cmd(s)}" only if it failed.`);
  }
  if (!byHand.length) {
    console.log(`No hand-run seeder has a course behind on ${WHERE}.`);
    return automatic.length ? 1 : 0;
  }
  console.log(`Running: ${byHand.map((s) => s.name).join(", ")}`);
  return runSeeders(byHand);
}

async function main(): Promise<number> {
  const [first] = words;
  if (!first || flags.has("--help")) {
    console.log(HELP);
    return first ? 0 : 1;
  }
  if (first === "list") return list(words[1]);
  if (first === "status") return status();
  if (first === "behind") return behind();
  const quick = await allPlannedCourses({ load: false });
  const { seeders, unknown } = resolveTargets(words, quick);
  if (unknown.length) {
    console.error(`Not a seeder or a course: ${unknown.join(", ")}. See pnpm seed list.`);
    return 1;
  }
  return runSeeders(seeders);
}

main().then(
  (code) => process.exit(code),
  (err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  },
);

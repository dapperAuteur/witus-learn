import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { AuthoredCourse } from "./data/authored-course";
import { ownTextLines, scanTellCourse } from "./lib/ai-tells";
import {
  BVC_EPISODES,
  BVC_SERIES,
  buildEpisodeFromCsv,
  episodeCsvFile,
  holdReasonFor,
  registrationFor,
  registrationProblems,
  seriesPositionOf,
} from "./lib/bvc-episodes";
import { S1_SHARES } from "./lib/bvc-share";
import { banksFromCsv, verdictOf } from "./lib/csv-quiz-balance";
import { lessonTexts } from "./lib/no-ai-sources";
import { allSeedEntries } from "./lib/seed-registry";
import { isValidSeriesCode, parseSeriesPosition } from "../src/lib/series-code";

/**
 * Guard: the 21 Better Vice Club episode courses, which the other lint guards cannot see.
 *
 *   pnpm check:bvc-episodes                    # exit 1 on a registration error or a ratchet breach
 *   pnpm check:bvc-episodes --list             # per-episode counts against the baseline
 *   pnpm check:bvc-episodes --update-baseline  # lower the baseline after a fix (owner only; never raises)
 *
 * WHY. The episodes are seeded from gitignored CSVs in content/bvc/ (scripts/seed-bvc-real.ts), not
 * from a registered course module, so the em-dash, AI-tell and quiz guards in `pnpm lint` never read
 * them (the BVC audit of 2026-12-08, gates D3, D4 and D7). BAM chose (2026-12-08) to keep the content
 * out of git and run this check in `pnpm lint` on the machine that holds the CSVs.
 *
 * TWO HALVES.
 *   1. REGISTRATION, everywhere (CI included): scripts/lib/bvc-episodes.ts is tracked, so its 21 lines
 *      are checked on every run: episodes 1 to 21 once each, unique slugs, no em or en dash in a title,
 *      a hold reason, legal series codes and positions, and no code prefix another series already uses.
 *   2. CONTENT, only where content/bvc/ exists (BAM's machine). Without it the run says so and passes,
 *      because CI has nothing to read. Each episode is built exactly as the seeder builds it
 *      (buildEpisodeFromCsv) and measured three ways, each a RATCHET against
 *      scripts/lib/bvc-episodes-baseline.json, measured 2026-12-08:
 *        - em dashes in the episode's own words (titles, lesson text, quiz text), skipping quotations,
 *          blockquotes, code, URLs and the Sources block, the same lines the AI-tell scan reads;
 *        - AI-tell phrases (scripts/lib/ai-tells.ts, the gate-D4 list);
 *        - the length balance of the quiz bank a learner meets (the seeded first 10 questions), with
 *          the same measures as check-csv-quiz-balance and /teach. A passing bank always passes; a
 *          failing bank may not get worse on any measure.
 *      A count above its baseline fails. A count below it is good news: lower the file with
 *      --update-baseline, which only ever lowers a number. Never raise one to let new text pass:
 *      rewrite the sentence or the option. A CSV with no registration fails like any other.
 *
 * The baseline is the starting line for courses that were never under these guards, not a pardon:
 * each episode's rebuild (plan 101 section 4b) replaces the CSV edition, and its line goes with it.
 */

const ROOT = process.cwd();
const CONTENT = join(ROOT, "content", "bvc");
const BASELINE_PATH = join(ROOT, "scripts", "lib", "bvc-episodes-baseline.json");
const listAll = process.argv.includes("--list");
const update = process.argv.includes("--update-baseline");
const DASH = /[—–]/g;
const EPS = 1e-9;

interface QuizScores {
  longest: number;
  shortest: number;
  balance: number;
}
interface EpisodeCounts {
  emDashes: number;
  aiTells: number;
  /** Present only for a bank that fails today; a passing bank needs no line. */
  quiz?: QuizScores;
}
interface Baseline {
  asOf: string;
  note: string;
  episodes: Record<string, EpisodeCounts>;
}

// ── 1. Registration ─────────────────────────────────────────────────────────────────────────────
function registrationErrors(): string[] {
  const errors: string[] = [];
  const numbers = BVC_EPISODES.map((e) => e.episode).sort((a, b) => a - b);
  const expected = Array.from({ length: 21 }, (_, i) => i + 1);
  if (numbers.join(",") !== expected.join(",")) errors.push(`episodes must be 1 to 21 once each; got ${numbers.join(", ")}`);
  const slugs = new Set<string>();
  for (const e of BVC_EPISODES) {
    if (slugs.has(e.slug)) errors.push(`${e.slug}: registered twice`);
    slugs.add(e.slug);
    if (/[—–]/.test(e.title)) errors.push(`${e.slug}: the title "${e.title}" has an em or en dash`);
    if (!e.title.trim()) errors.push(`${e.slug}: no title`);
    if (!holdReasonFor(e).trim() || !holdReasonFor(e, { whiteLabel: true }).trim()) errors.push(`${e.slug}: no hold reason`);
    if (/\b(BVC|Better Vice Club)\b/.test(holdReasonFor(e, { whiteLabel: true }))) {
      errors.push(`${e.slug}: the white-label hold reason names the club`);
    }
    if (!parseSeriesPosition(seriesPositionOf(e.episode))) errors.push(`${e.slug}: position ${seriesPositionOf(e.episode)} is outside the grammar`);
  }
  const series = [BVC_SERIES, ...S1_SHARES.map((s) => s.series)];
  for (const s of series) if (!isValidSeriesCode(s.code)) errors.push(`series ${s.slug}: code "${s.code}" is not 2-8 uppercase letters or digits`);
  for (const share of S1_SHARES) {
    if (!share.keepBvcBranding && /BVC/.test(share.series.code + share.series.title)) {
      errors.push(`share ${share.slug}: a white-label school's series may not name the club (${share.series.code}, ${share.series.title})`);
    }
  }
  // A code prefix is the series to a learner (check-series-codes rule 7): no registered course may use ours.
  const ours = new Map(series.map((s) => [s.code, s.slug]));
  for (const entry of allSeedEntries()) {
    if (entry.seriesCode && ours.has(entry.seriesCode) && entry.seriesSlug !== ours.get(entry.seriesCode)) {
      errors.push(`${entry.slug} (${entry.file}) uses code ${entry.seriesCode}, which belongs to series ${ours.get(entry.seriesCode)}`);
    }
  }
  return errors;
}

// ── 2. Content ──────────────────────────────────────────────────────────────────────────────────
function emDashCount(course: AuthoredCourse): number {
  let n = 0;
  const count = (text: string) => {
    for (const { text: own } of ownTextLines(text)) n += own.match(DASH)?.length ?? 0;
  };
  count(course.title);
  count(course.description);
  for (const lesson of course.lessons) {
    count(lesson.title);
    for (const { text } of lessonTexts(lesson)) count(text);
  }
  return n;
}

function measure(): Map<string, EpisodeCounts> | { problems: string[] } {
  const files = readdirSync(CONTENT)
    .map(episodeCsvFile)
    .filter((f): f is NonNullable<typeof f> => f !== null)
    .sort((a, b) => a.episode - b.episode);
  const problems = registrationProblems(files);
  if (problems.length) return { problems };
  const out = new Map<string, EpisodeCounts>();
  for (const f of files) {
    const reg = registrationFor(f.slug)!;
    const csv = readFileSync(join(CONTENT, f.file), "utf-8");
    const assignFile = join(CONTENT, `${reg.slug}-ASSIGNMENT.md`);
    // Without the figure blocks: their credits are tracked in src/lib/course-figures.ts and guarded there.
    const course = buildEpisodeFromCsv(csv, reg, existsSync(assignFile) ? readFileSync(assignFile, "utf-8") : null, {
      figures: false,
    });
    if (!course) continue;
    const counts: EpisodeCounts = { emDashes: emDashCount(course), aiTells: scanTellCourse(reg.slug, course).length };
    for (const bank of banksFromCsv(f.file, csv)) {
      if (verdictOf(bank.seeded) !== "fail") continue;
      const m = bank.seeded;
      const prev = counts.quiz;
      counts.quiz = {
        longest: Math.max(prev?.longest ?? 0, m.longest.score),
        shortest: Math.max(prev?.shortest ?? 0, m.shortest.score),
        balance: Math.max(prev?.balance ?? 0, m.balance.score),
      };
    }
    out.set(reg.slug, counts);
  }
  return out;
}

function readBaseline(): Baseline | null {
  return existsSync(BASELINE_PATH) ? (JSON.parse(readFileSync(BASELINE_PATH, "utf-8")) as Baseline) : null;
}

/** What is over its baseline, per episode and measure. */
function breaches(now: ReadonlyMap<string, EpisodeCounts>, base: Baseline): string[] {
  const out: string[] = [];
  for (const [slug, c] of now) {
    const b = base.episodes[slug] ?? { emDashes: 0, aiTells: 0 };
    if (c.emDashes > b.emDashes) out.push(`${slug}: ${c.emDashes} em dashes, baseline ${b.emDashes}`);
    if (c.aiTells > b.aiTells) out.push(`${slug}: ${c.aiTells} AI-tell phrases, baseline ${b.aiTells}`);
    if (c.quiz) {
      if (!b.quiz) out.push(`${slug}: the seeded quiz bank fails the length check and had no baseline line (it passed before)`);
      else {
        for (const k of ["longest", "shortest", "balance"] as const) {
          if (c.quiz[k] > b.quiz[k] + EPS) {
            out.push(`${slug}: quiz ${k} score ${Math.round(c.quiz[k] * 100)}%, baseline ${Math.round(b.quiz[k] * 100)}%`);
          }
        }
      }
    }
  }
  return out;
}

/** The baseline after --update-baseline: every number the lower of old and now; nothing is raised. */
function lowered(now: ReadonlyMap<string, EpisodeCounts>, base: Baseline | null, today: string): Baseline {
  const episodes: Record<string, EpisodeCounts> = {};
  const slugs = new Set([...Object.keys(base?.episodes ?? {}), ...now.keys()]);
  for (const slug of [...slugs].sort()) {
    const c = now.get(slug);
    const b = base?.episodes[slug];
    if (!c) {
      if (b) episodes[slug] = b; // not on this machine: keep, never forgive
      continue;
    }
    if (!b && base) continue; // never ADD a line to an existing baseline
    const next: EpisodeCounts = {
      emDashes: b ? Math.min(b.emDashes, c.emDashes) : c.emDashes,
      aiTells: b ? Math.min(b.aiTells, c.aiTells) : c.aiTells,
    };
    if (c.quiz && (!base || b?.quiz)) {
      next.quiz = {
        longest: b?.quiz ? Math.min(b.quiz.longest, c.quiz.longest) : c.quiz.longest,
        shortest: b?.quiz ? Math.min(b.quiz.shortest, c.quiz.shortest) : c.quiz.shortest,
        balance: b?.quiz ? Math.min(b.quiz.balance, c.quiz.balance) : c.quiz.balance,
      };
    }
    episodes[slug] = next;
  }
  return {
    asOf: base?.asOf ?? today,
    note:
      base?.note ??
      "Starting line for the BVC episode CSVs, measured the day they came under lint (2026-12-08). Numbers only go down: scripts/check-bvc-episodes.ts.",
    episodes,
  };
}

function main(): number {
  const regErrors = registrationErrors();
  if (regErrors.length) {
    console.error(`BVC episode registration (scripts/lib/bvc-episodes.ts): ${regErrors.length} problem(s)`);
    for (const e of regErrors) console.error(`  ✗ ${e}`);
    return 1;
  }
  if (!existsSync(CONTENT)) {
    console.log(`BVC episodes: registration ok (${BVC_EPISODES.length}); content skipped, content/bvc/ is not on this machine (gitignored; CI has no CSVs).`);
    return 0;
  }
  const measured = measure();
  if (!(measured instanceof Map)) {
    for (const p of measured.problems) console.error(`  ✗ ${p}`);
    return 1;
  }
  const base = readBaseline();
  if (update) {
    const next = lowered(measured, base, new Date().toISOString().slice(0, 10));
    writeFileSync(BASELINE_PATH, `${JSON.stringify(next, null, 2)}\n`);
    console.log(`Wrote ${BASELINE_PATH} (${Object.keys(next.episodes).length} episodes; no number raised).`);
    return 0;
  }
  if (!base) {
    console.error(`No baseline at ${BASELINE_PATH}. The owner creates it once with --update-baseline.`);
    return 1;
  }
  if (listAll) {
    console.log("episode            em dashes   AI tells   seeded quiz");
    for (const [slug, c] of measured) {
      const b = base.episodes[slug];
      const quiz = c.quiz ? `FAIL (balance ${Math.round(c.quiz.balance * 100)}%)` : "pass";
      console.log(
        `${slug.padEnd(18)} ${`${c.emDashes}/${b?.emDashes ?? 0}`.padEnd(11)} ${`${c.aiTells}/${b?.aiTells ?? 0}`.padEnd(10)} ${quiz}`,
      );
    }
  }
  const over = breaches(measured, base);
  const totals = [...measured.values()].reduce(
    (a, c) => ({ dashes: a.dashes + c.emDashes, tells: a.tells + c.aiTells, failing: a.failing + (c.quiz ? 1 : 0) }),
    { dashes: 0, tells: 0, failing: 0 },
  );
  const lower = [...measured].filter(([slug, c]) => {
    const b = base.episodes[slug];
    return b && (c.emDashes < b.emDashes || c.aiTells < b.aiTells || (b.quiz && !c.quiz));
  });
  if (over.length) {
    console.error(`BVC episodes: ${over.length} measure(s) above the baseline (scripts/lib/bvc-episodes-baseline.json):`);
    for (const o of over) console.error(`  ✗ ${o}`);
    console.error("  Fix the CSV text (an em dash becomes a comma, colon or a reword; a quiz fix edits option TEXT only).");
    return 1;
  }
  console.log(
    `BVC episodes: ${measured.size} read, none above baseline (${totals.dashes} em dashes, ${totals.tells} AI-tell phrases, ${totals.failing} seeded quiz bank(s) failing).`,
  );
  if (lower.length) console.log(`  Good news: ${lower.map(([s]) => s).join(", ")} improved. Run --update-baseline to lower the file.`);
  return 0;
}

process.exit(main());

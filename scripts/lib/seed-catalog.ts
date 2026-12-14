// Every seed script, what it seeds, and how to reach a course's seeder from its slug (plans/106).
//
// WHY THIS EXISTS. On 2026-12-13 Speedway needed `seed:speedway:prod` and `seed:courses:prod` was run,
// which never touches it: 17 scripts and 34 package.json commands, and nothing said which course lived
// in which. This file is that answer, read by `pnpm seed list`, `pnpm seed status` and `pnpm seed
// <course>` (scripts/seed.ts). tests/seed-catalog.test.ts fails when a seed script exists that is not
// listed here, so a new seeder cannot be added without saying what it is.
//
// WHERE A SEEDER'S COURSES COME FROM. Seven seeders call seedAuthoredCourse with a course module the
// static registry can read (scripts/lib/seed-registry.ts); FAA builds its one course from content/.
// Four build their courses in a loop from files, and each of those builds lives in a shared module the
// seeder itself imports, so this file reads them exactly as the seeder does: LangChain
// (langchain-courses.ts), the languages (language-courses.ts), the private courses
// (local-private-courses.ts) and the BVC episodes (bvc-plan.ts).

import { existsSync } from "node:fs";
import type { AuthoredCourse } from "../data/authored-course";
import { allSeedEntries, loadCourse } from "./seed-registry";
import { langchainCourseDirs, loadCourse as loadLangchainCourse } from "./langchain-courses";
import { LANGUAGES } from "./language-courses";
import { load as loadLocalPrivate, localPrivateFiles } from "./local-private-courses";
import { bvcPlannedCourses, BVC_CONTENT_DIR } from "./bvc-plan";
import { buildFaaCourse, FAA_CONTENT_DIR, FAA_COURSE_SLUG } from "./faa-course";

export interface Seeder {
  /** The name `pnpm seed <name>` takes. */
  name: string;
  script: string;
  /** The package.json command that runs it (`:prod` appended for production), kept as an alias. */
  command: string;
  /** False for the setup seeders (schools, the owner's account, bundles, map pins, sample data). */
  seedsCourses: boolean;
  /**
   * Set when the post-merge workflow runs it (.github/workflows/seed-production.yml): running it by hand
   * is the fallback. Only a seeder whose every input is in git can be (scripts/lib/seed-inputs.ts walks
   * its imports; tests/seed-catalog.test.ts holds the two together).
   */
  automatic?: string;
  /**
   * What must be on this machine to run it, when that is not in git. Absent: everything is in git, which
   * the test proves by walking the seeder's imports.
   */
  needsLocal?: string;
  about: string;
}

const LEARN = "learn-witus";

const ON_MERGE =
  'the "Seed production courses" workflow, on every merge to main that changes a course file or the seeding code (it also refreshes the search indexes)';

/** In the order a fresh database needs them: schools and the owner first. */
export const SEEDERS: readonly Seeder[] = [
  { name: "tenants", script: "scripts/seed-tenants.ts", command: "seed:tenants", seedsCourses: false, about: "The schools (Better Vice Club, Learn.WitUS, ElementaryMBA and the rest) and the Acme test school." },
  { name: "owner", script: "scripts/seed-owner.ts", command: "seed:owner", seedsCourses: false, about: "The platform owner's account, made the instructor on every course." },
  {
    name: "courses",
    script: "scripts/seed-courses.ts",
    command: "seed:courses",
    seedsCourses: true,
    automatic: ON_MERGE,
    about: "The main catalog, almost all of it on Learn.WitUS.",
  },
  {
    name: "speedway",
    script: "scripts/seed-speedway.ts",
    command: "seed:speedway",
    seedsCourses: true,
    needsLocal: "scripts/data/speedway-course.ts (generated from CentenarianOS, gitignored)",
    about: "ElementaryMBA: Speedway, the robotics and AI courses, Read the Statements and the business-formation path.",
  },
  {
    name: "bvc-real",
    script: "scripts/seed-bvc-real.ts",
    command: "seed:bvc:real",
    seedsCourses: true,
    needsLocal: "the episode CSVs in content/bvc/",
    about: "The 21 Better Vice Club episodes; Season 1 is also copied to Learn.WitUS and ElementaryMBA.",
  },
  { name: "sommelier", script: "scripts/seed-sommelier.ts", command: "seed:sommelier", seedsCourses: true, about: "The BVC Taster courses (wine, coffee, chocolate) on Better Vice Club." },
  {
    name: "health",
    script: "scripts/seed-health.ts",
    command: "seed:health",
    seedsCourses: true,
    needsLocal: "the NASM and ECS course modules in scripts/data/ (gitignored)",
    about: "The health and fitness courses on Learn.WitUS: ECS, NASM, dental health, reading your body's data.",
  },
  {
    name: "faa",
    script: "scripts/seed-faa.ts",
    command: "seed:faa",
    seedsCourses: true,
    needsLocal: "content/drone-curriculum/academy-import/",
    about: "FAA Part 107 on Learn.WitUS.",
  },
  {
    name: "languages",
    script: "scripts/seed-languages.ts",
    command: "seed:languages",
    seedsCourses: true,
    needsLocal: "the language CSVs in content/language/ (without them the lessons still seed and the glossaries are skipped)",
    about: "Spanish, French, Portuguese and Italian on Learn.WitUS.",
  },
  { name: "langchain", script: "scripts/seed-langchain.ts", command: "seed:langchain", seedsCourses: true, automatic: ON_MERGE, about: "The three LangChain and LangGraph courses on Learn.WitUS." },
  { name: "neuromatch", script: "scripts/seed-neuromatch.ts", command: "seed:neuromatch", seedsCourses: true, automatic: ON_MERGE, about: "The four Neuromatch companion foundations courses on Learn.WitUS." },
  { name: "well", script: "scripts/seed-well.ts", command: "seed:well", seedsCourses: true, automatic: ON_MERGE, about: "The ten WELL wellness-coaching courses on Learn.WitUS." },
  {
    name: "local-private",
    script: "scripts/seed-local-private.ts",
    command: "seed:local-private",
    seedsCourses: true,
    needsLocal: "content/private-courses/*.json (never in git, by design)",
    about: "Private study courses whose text may never enter this repository.",
  },
  { name: "bundles", script: "scripts/seed-bundles.ts", command: "seed:bundles", seedsCourses: false, about: "The proposed course bundles, unpublished, for pricing at /admin/bundles." },
  { name: "map", script: "scripts/seed-map.ts", command: "seed:map", seedsCourses: false, about: "The Commodity Map pins for the 21 BVC episodes." },
  { name: "demo", script: "scripts/seed-demo.ts", command: "seed:demo", seedsCourses: false, about: "The shared demo account on the Acme test school." },
  { name: "bvc", script: "scripts/seed-bvc.ts", command: "seed:bvc", seedsCourses: false, about: "Sample courses for Better Vice Club and the Acme test school, for the isolation tests." },
];

export function seederByName(name: string): Seeder | undefined {
  return SEEDERS.find((s) => s.name === name);
}

export interface PlannedCourse {
  seeder: Seeder;
  /** Tenant slug the course is seeded onto. Null when the source does not say (seed-registry.ts). */
  school: string | null;
  slug: string;
  /** The course as the seeder would write it. Null when it cannot be built on this machine. */
  course: AuthoredCourse | null;
  /** Why `course` is null, in a phrase. */
  unreadable?: string;
}

export const courseKey = (c: { school: string | null; slug: string }): string => `${c.school ?? "?"}/${c.slug}`;

/**
 * The courses a seeder writes. With `load: false` only the slugs and schools are read (fast; no
 * course module is imported where that can be avoided); with `load: true` each course is built the
 * way its seeder builds it, so its lessons can be hashed.
 */
export async function plannedCourses(seeder: Seeder, opts: { load: boolean }): Promise<PlannedCourse[]> {
  const base = { seeder };
  switch (seeder.name) {
    case "langchain":
      return langchainCourseDirs().map((dir) => {
        const { manifest, course } = loadLangchainCourse(dir);
        return { ...base, school: LEARN, slug: manifest.slug, course };
      });
    case "languages":
      return LANGUAGES.map((l) => ({
        ...base,
        school: LEARN,
        slug: l.slug,
        course: l.authored ?? null,
        ...(l.authored ? {} : { unreadable: "built from content/language/ CSVs, which seed status does not compare" }),
      }));
    case "local-private":
      return localPrivateFiles().map((file) => {
        try {
          const c = loadLocalPrivate(file);
          return { ...base, school: LEARN, slug: c.slug, course: c.course };
        } catch (e) {
          return { ...base, school: LEARN, slug: file.replace(/\.json$/, ""), course: null, unreadable: (e as Error).message };
        }
      });
    case "bvc-real": {
      const here = existsSync(BVC_CONTENT_DIR);
      return bvcPlannedCourses().map((p) => ({
        ...base,
        school: p.school,
        slug: p.slug,
        course: p.course,
        ...(p.course ? {} : { unreadable: here ? "no lessons in its CSV, or no CSV" : "content/bvc/ is not on this machine" }),
      }));
    }
    default: {
      if (!seeder.seedsCourses) return [];
      const entries = allSeedEntries().filter((e) => e.file === seeder.script);
      const out: PlannedCourse[] = [];
      for (const e of entries) {
        if (!opts.load) {
          out.push({ ...base, school: e.school, slug: e.slug, course: null });
          continue;
        }
        let course: AuthoredCourse | null = null;
        let unreadable: string | undefined;
        if (e.slug === FAA_COURSE_SLUG && seeder.name === "faa") {
          if (existsSync(FAA_CONTENT_DIR)) course = buildFaaCourse().course;
          else unreadable = "content/drone-curriculum/ is not on this machine";
        } else {
          course = await loadCourse(e);
          if (!course) unreadable = e.modulePath ? `${e.modulePath} is not on this machine` : "its course is not a module seed status can read";
        }
        out.push({ ...base, school: e.school, slug: e.slug, course, ...(unreadable ? { unreadable } : {}) });
      }
      return out;
    }
  }
}

/** Every course every seeder writes, in SEEDERS order. */
export async function allPlannedCourses(opts: { load: boolean }): Promise<PlannedCourse[]> {
  const out: PlannedCourse[] = [];
  for (const s of SEEDERS) out.push(...(await plannedCourses(s, opts)));
  return out;
}

export interface Resolved {
  seeders: Seeder[];
  /** Course keys (school/slug) the arguments named; empty when only seeders were named. */
  courses: string[];
  unknown: string[];
}

/**
 * Turn `pnpm seed` arguments into seeders. An argument is a seeder name ("speedway"), a course slug
 * ("cooperatives", which can belong to more than one seeder: every one that seeds it is returned), or
 * a school-qualified course ("elementary-mba/cooperatives", exactly one).
 */
export function resolveTargets(args: readonly string[], planned: readonly PlannedCourse[]): Resolved {
  const seeders: Seeder[] = [];
  const courses: string[] = [];
  const unknown: string[] = [];
  const add = (s: Seeder) => {
    if (!seeders.includes(s)) seeders.push(s);
  };
  for (const arg of args) {
    const named = seederByName(arg);
    const matches = planned.filter((p) => (arg.includes("/") ? courseKey(p) === arg : p.slug === arg));
    if (named && !matches.length) {
      add(named);
      continue;
    }
    if (!matches.length) {
      unknown.push(arg);
      continue;
    }
    for (const m of matches) {
      add(m.seeder);
      courses.push(courseKey(m));
    }
  }
  return { seeders: SEEDERS.filter((s) => seeders.includes(s)), courses, unknown };
}

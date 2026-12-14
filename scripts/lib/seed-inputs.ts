// What a seed script reads, found by walking its imports (plans/106 step 4).
//
// The post-merge workflow (.github/workflows/seed-production.yml) runs on a fresh checkout, which has
// exactly the files git tracks. A seeder can run there only when everything it reads is tracked: every
// module it imports, all the way down, and no folder under content/ (gitignored: the BVC CSVs, the FAA
// import, the language glossaries, the private courses). tests/seed-catalog.test.ts uses this to prove
// that for every seeder the workflow runs, and that `needsLocal` in seed-catalog.ts is set on exactly
// the seeders that cannot.
//
// Static and deliberately simple: relative and `@/` specifiers in import/export/import()/require, and a
// `content` path segment written as a string. Package imports are skipped (the lockfile pins them).

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";

const REPO = join(import.meta.dirname, "..", "..");
const EXTENSIONS = ["", ".ts", ".tsx", ".mts", ".js", ".mjs", ".json", "/index.ts", "/index.tsx"];
const SPECIFIER = /(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+|\brequire\s*\(\s*)["']([^"']+)["']/g;
/** A path built into the gitignored content/ folder: join(..., "content", "bvc") and the like. */
const CONTENT_PATH = /\b(?:join|resolve)\([^;\n]*?["'`]content["'`]\s*,/;

export interface SeedInputs {
  /** Every repo file the script reads through its imports, itself included, repo-relative. */
  files: string[];
  /** Imported files git does not track (gitignored or never added). */
  untracked: string[];
  /** Specifiers that resolve to no file on this machine (a gitignored module on a fresh checkout). */
  missing: string[];
  /** Files that build a path into content/. */
  contentReaders: string[];
}

/**
 * The source with its comments blanked, so an import written in a comment (a file's header often says
 * how it is registered) is not read as one. Strings and template literals are kept as they are.
 */
export function stripComments(src: string): string {
  let out = "";
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    const n = src[i + 1];
    if (c === "/" && n === "/") {
      while (i < src.length && src[i] !== "\n") i++;
    } else if (c === "/" && n === "*") {
      const end = src.indexOf("*/", i + 2);
      i = end === -1 ? src.length : end + 2;
      out += " ";
    } else if (c === '"' || c === "'" || c === "`") {
      let j = i + 1;
      while (j < src.length && src[j] !== c) j += src[j] === "\\" ? 2 : 1;
      out += src.slice(i, j + 1);
      i = j + 1;
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

let trackedCache: Set<string> | null = null;
function tracked(): Set<string> {
  trackedCache ??= new Set(execFileSync("git", ["ls-files"], { cwd: REPO, encoding: "utf8" }).split("\n").filter(Boolean));
  return trackedCache;
}

function resolveSpecifier(fromFile: string, spec: string): string | null {
  const base = spec.startsWith("@/") ? join(REPO, "src", spec.slice(2)) : join(dirname(fromFile), spec);
  for (const ext of EXTENSIONS) {
    const p = base + ext;
    if (existsSync(p) && statSync(p).isFile()) return p;
  }
  return null;
}

export function seedInputs(script: string): SeedInputs {
  const seen = new Set<string>();
  const missing: string[] = [];
  const contentReaders: string[] = [];
  const queue = [join(REPO, script)];
  while (queue.length) {
    const file = queue.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    if (!/\.(ts|tsx|mts|js|mjs)$/.test(file)) continue;
    const text = stripComments(readFileSync(file, "utf8"));
    const rel = relative(REPO, file);
    if (CONTENT_PATH.test(text)) contentReaders.push(rel);
    for (const m of text.matchAll(SPECIFIER)) {
      const spec = m[1];
      if (!spec.startsWith(".") && !spec.startsWith("@/")) continue;
      const target = resolveSpecifier(file, spec);
      if (target) queue.push(target);
      else missing.push(`${rel}: ${spec}`);
    }
  }
  const files = [...seen].map((f) => relative(REPO, f)).sort();
  const t = tracked();
  return { files, untracked: files.filter((f) => !t.has(f)), missing: missing.sort(), contentReaders: contentReaders.sort() };
}

/** True when a fresh checkout of main has everything the script reads. */
export function runsFromGitAlone(inputs: SeedInputs): boolean {
  return inputs.untracked.length === 0 && inputs.missing.length === 0 && inputs.contentReaders.length === 0;
}

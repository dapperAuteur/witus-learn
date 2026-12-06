// certificates:backfill: store a path certificate for every learner who has ALREADY finished every
// course of a named set (src/lib/specializations.ts) and has no certificate for it yet. The
// completion route mints one the moment a set is earned; this covers everyone who earned a set
// before the table existed (migration 0087), before a new set was added to the rule file, or on
// the rare day the route's mint failed. A thin CLI over mintPathCertificatesWith in
// src/lib/path-certificate-store.ts, the same function the route calls, so the two cannot disagree.
//
//   pnpm certificates:backfill --list     # read-only: per school, who would get which certificate (counts)
//   pnpm certificates:backfill            # mint the missing ones
//
// Idempotent: a second run mints nothing. Sends NO email (rule 6 in src/lib/path-certificates.ts:
// the one email is sent on the day a set is earned, by the route; a certificate that turns up
// months later is shown on the dashboard, not announced). Prints school slugs, set slugs and
// counts only, never a name, an address or a token.
//
// Runs after a merge from .github/workflows/backfill-path-certificates.yml (when the rule file or
// this script changes) and on demand; the laptop fallback is in OPERATING.md, section 3d.

import { neonConfig, Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import { and, eq } from "drizzle-orm";
import ws from "ws";
import * as schema from "../src/db/schema";
import { resolveDbUrl } from "./db-url";
import { certificatesToMint } from "../src/lib/path-certificates";
import {
  listSetCandidateUserIds,
  loadSpecializationStatuses,
  mintPathCertificatesWith,
  type PathDb,
} from "../src/lib/path-certificate-store";
import type { GamificationDose } from "../src/lib/specializations";

const USAGE = "Usage: tsx scripts/backfill-path-certificates.ts [--list]";

async function main() {
  const argv = process.argv.slice(2);
  const unknown = argv.filter((a) => a !== "--list");
  if (unknown.length > 0) {
    console.error(`Unknown argument: ${unknown.join(" ")}\n${USAGE}`);
    process.exit(1);
  }
  const listOnly = argv.includes("--list");

  const url = resolveDbUrl(true);
  if (!url) {
    console.error("Set DATABASE_URL (or DATABASE_URL_UNPOOLED).");
    process.exit(1);
  }
  neonConfig.webSocketConstructor = ws;
  const pool = new Pool({ connectionString: url });
  const db = drizzle(pool, { schema, casing: "snake_case" }) as PathDb;

  let total = 0;
  let failed = 0;
  try {
    const tenants = await db
      .select({ id: schema.tenants.id, slug: schema.tenants.slug, flags: schema.tenants.flags })
      .from(schema.tenants)
      .where(eq(schema.tenants.isActive, true));

    for (const tenant of tenants) {
      // The same default the app uses (tenant.flags.gamification ?? "light"): a badge-faced set is
      // not minted for a school set to "off".
      const dose: GamificationDose = tenant.flags?.gamification ?? "light";
      const userIds = await listSetCandidateUserIds(db, tenant.id, dose);
      const bySet = new Map<string, number>();

      for (const userId of userIds) {
        try {
          let slugs: string[];
          if (listOnly) {
            const statuses = await loadSpecializationStatuses(db, tenant.id, userId, dose);
            const existing = await db
              .select({ slug: schema.pathCertificates.specializationSlug })
              .from(schema.pathCertificates)
              .where(and(eq(schema.pathCertificates.tenantId, tenant.id), eq(schema.pathCertificates.userId, userId)));
            // Read-only preview of exactly what the mint would do, tenant filter included.
            slugs = certificatesToMint(statuses, new Set(existing.map((r) => r.slug))).map((s) => s.slug);
          } else {
            slugs = (await mintPathCertificatesWith(db, tenant.id, userId, dose)).map((c) => c.specializationSlug);
          }
          for (const slug of slugs) bySet.set(slug, (bySet.get(slug) ?? 0) + 1);
        } catch (err) {
          failed++;
          // The user id is an opaque key, not a name or an address; it is what makes a failure findable.
          console.error(`FAILED ${tenant.slug} user ${userId}: ${err instanceof Error ? err.message : String(err)}`);
        }
      }

      const count = [...bySet.values()].reduce((a, b) => a + b, 0);
      total += count;
      const detail = [...bySet.entries()].map(([slug, n]) => `${slug} x${n}`).join(", ");
      console.log(
        `${count > 0 ? (listOnly ? "would" : "ok   ") : "none "} ${tenant.slug} (${dose}): ` +
          `${userIds.length} learner${userIds.length === 1 ? "" : "s"} with a set course finished; ` +
          `${count} certificate${count === 1 ? "" : "s"}${listOnly ? " to mint" : " minted"}${detail ? ` (${detail})` : ""}`,
      );
    }
  } finally {
    await pool.end();
  }

  console.log(`Done: ${total} certificate${total === 1 ? "" : "s"} ${listOnly ? "would be minted" : "minted"}; ${failed} failed.`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

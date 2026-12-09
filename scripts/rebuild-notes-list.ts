// rebuild:notes — print BAM's notes from the course rebuild roadmap (/admin/rebuild), each beside the
// row it belongs to, so a Claude session reads them before working on a rebuild. Read-only.
//
//   pnpm rebuild:notes          # the local database
//   pnpm rebuild:notes:prod     # production
//
// The rows come from src/lib/rebuild-roadmap.ts; the notes from rebuild_roadmap_notes (migration 0088).
// A note under a key the roadmap no longer has (a course moved school, a wave renamed) is printed last,
// as an orphan, so nothing BAM wrote is lost silently.

import { neonConfig, Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
import * as schema from "../src/db/schema";
import {
  REBUILD_STAGE_LABEL,
  REBUILD_WAVES,
  WAITING_ON_LABEL,
  courseRowKey,
  rowActions,
  seriesRowKey,
  waveRowKey,
} from "../src/lib/rebuild-roadmap";
import { resolveDbUrl } from "./db-url";

async function main() {
  const url = resolveDbUrl(true);
  if (!url) {
    console.error("Set DATABASE_URL (or DATABASE_URL_UNPOOLED).");
    process.exit(1);
  }
  neonConfig.webSocketConstructor = ws;
  const pool = new Pool({ connectionString: url });
  const db = drizzle(pool, { schema });

  const rows = await db.select().from(schema.rebuildRoadmapNotes);
  await pool.end();
  const byKey = new Map(rows.map((r) => [r.rowKey, r]));
  const seen = new Set<string>();

  const print = (key: string, heading: string) => {
    const n = byKey.get(key);
    if (!n) return;
    seen.add(key);
    console.log(`\n${heading}\n  key: ${key} · saved ${n.updatedAt.toISOString()}`);
    for (const line of n.note.split("\n")) console.log(`  > ${line}`);
  };

  console.log(`Rebuild roadmap notes: ${rows.length}`);
  for (const w of REBUILD_WAVES) {
    const label = `${w.priority ? `${w.priority}. ` : ""}${w.title}`;
    print(waveRowKey(w.id), `== ${label} (the wave as a whole)`);
    for (const c of w.courses) {
      const a = rowActions(c);
      print(
        courseRowKey(c),
        `-- ${label} / ${c.title} [${REBUILD_STAGE_LABEL[c.stage]}; ${WAITING_ON_LABEL[a.waitingOn]}]`,
      );
    }
    if (w.series) print(seriesRowKey(w.series.slugPrefix), `-- ${label} / the ${w.series.slugPrefix}* series`);
  }

  const orphans = rows.filter((r) => !seen.has(r.rowKey));
  if (orphans.length) {
    console.log(`\nOrphaned notes (their row is no longer on the roadmap): ${orphans.length}`);
    for (const o of orphans) {
      console.log(`\n?? ${o.rowKey} · saved ${o.updatedAt.toISOString()}`);
      for (const line of o.note.split("\n")) console.log(`  > ${line}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

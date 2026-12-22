import { and, eq, or, sql } from "drizzle-orm";
import { neonConfig, Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
import * as schema from "../src/db/schema";
import { resolveDbUrl } from "./db-url";
import { seedAuthoredCourse, seedReport } from "./lib/seed-authored-course";
import { writeSeedReport } from "./lib/seed-report";
import { ownerEmail } from "./lib/owner";
import { BVC_SOMMELIER_WINE_COURSE } from "./data/bvc-sommelier-wine-course";
import { BVC_SOMMELIER_COFFEE_COURSE, COFFEE_GLOSSARY } from "./data/bvc-sommelier-coffee-course";
import { BVC_SOMMELIER_CHOCOLATE_COURSE } from "./data/bvc-sommelier-chocolate-course";
import {
  BVC_TASTER_HOW_TO_TASTE_COURSE,
  HOW_TO_TASTE_GLOSSARY,
} from "./data/bvc-taster-how-to-taste-course";
import { planLegacyCategory } from "./lib/legacy-category";
import { preMethodHoldReason } from "./lib/bvc-episodes";

// Seeds the BVC Taster series (named Sommelier until 2026-08-03; plans/53-bvc-sommelier-series-wine.md)
// onto the BVC tenant.
// Wine is course #1; chocolate, coffee, tea, beer, whiskey, rum and cannabis follow, and each one
// registers here alongside it. Idempotent: seedAuthoredCourse upserts lessons by (courseId, slug)
// so lesson IDs, embeddings and learner progress survive a re-seed.
//
// Run after seed:tenants:  pnpm seed:sommelier
//
// Two things about this series that are deliberate and load bearing:
//   * requiresAgeGate is TRUE on every alcohol course here, matching how BVC Season 2 and 3 are
//     handled, with ageGateMinAge 21 (BAM, 2026-12-14: a minimum age per course). The history
//     episodes gate at 18; a Taster that has a reader buy and taste alcohol gates at 21. The
//     no-alcohol path inside the content is a parallel drill, NOT a reason to drop the gate: the
//     course still instructs a reader to buy and taste wine.
//   * freePreviewCount is 3 rather than the default 1. Lesson 1 is housekeeping (what the course
//     is, what it refuses to claim, how flights work), so previewing only that would put the
//     paywall in front of every piece of actual teaching.

neonConfig.webSocketConstructor = ws;

const connectionString = resolveDbUrl(true);
if (!connectionString || connectionString.includes("placeholder")) {
  console.error("DATABASE_URL is not set. Put a real Neon string in .env.local.");
  process.exit(1);
}

const pool = new Pool({ connectionString });
const db = drizzle(pool, { schema, casing: "snake_case" });

const SERIES_SLUG = "bvc-taster";
const SERIES_TITLE = "BVC Taster";
const CATEGORY = "BVC Taster";
/** The category this seeder created before the 2026-08-03 rename. Never inserted: it is only read, so
 *  retireLegacyCategory can move its courses and remove its row (scripts/lib/legacy-category.ts). */
const LEGACY_CATEGORY = "BVC Sommelier";

async function tenantBySlug(slug: string): Promise<string | undefined> {
  const r = await db
    .select({ id: schema.tenants.id })
    .from(schema.tenants)
    .where(eq(schema.tenants.slug, slug))
    .limit(1);
  return r[0]?.id;
}

// Match by email first: if BAM has logged in, an auth-generated id already owns the owner's address, so
// inserting the synthetic id would no-op on the unique email and leave the membership FK pointing
// at a row that does not exist. Same guard as every other seeder in this repo.
async function ensureInstructor(tenantId: string): Promise<string> {
  const who = { id: "bam", email: ownerEmail(), username: "bam", displayName: "BAM" };
  const existing = await db
    .select({ id: schema.users.id })
    .from(schema.users)
    .where(eq(schema.users.email, who.email))
    .limit(1);
  const userId = existing[0]?.id ?? who.id;
  if (!existing[0]) {
    await db
      .insert(schema.users)
      .values({ id: who.id, email: who.email, emailVerified: true, name: who.displayName })
      .onConflictDoNothing();
  }
  await db
    .insert(schema.userProfiles)
    .values({ userId, username: who.username, displayName: who.displayName })
    .onConflictDoNothing();
  await db
    .insert(schema.tenantMemberships)
    .values({ tenantId, userId, role: "instructor" })
    .onConflictDoNothing();
  return userId;
}


// Renamed 2026-08-03: "Sommelier" is wine's word, and the other vices' real titles (Cicerone,
// Q Grader, Interpener) are owned certification marks this course must not borrow. The series is
// now "Taster", which is plain English and unowned; each course explains the real title for its
// vice inside lesson 1.
//
// This renames IN PLACE rather than letting the seeder create new rows beside the old ones. A fresh
// insert would orphan the existing courses with their lessons, enrolments, progress and embeddings
// still attached, and leave two copies of every course in the catalog. Slug is the only thing that
// changes; every id survives.
const RENAMES: Record<string, string> = {
  "bvc-sommelier-wine": "bvc-taster-wine",
  "bvc-sommelier-coffee": "bvc-taster-coffee",
  "bvc-sommelier-chocolate": "bvc-taster-chocolate",
};

async function renameLegacySlugs(tenantId: string): Promise<void> {
  for (const [oldSlug, newSlug] of Object.entries(RENAMES)) {
    const [existingNew] = await db
      .select({ id: schema.courses.id })
      .from(schema.courses)
      .where(and(eq(schema.courses.tenantId, tenantId), eq(schema.courses.slug, newSlug)))
      .limit(1);
    if (existingNew) continue; // already renamed on a previous run
    const [old] = await db
      .select({ id: schema.courses.id })
      .from(schema.courses)
      .where(and(eq(schema.courses.tenantId, tenantId), eq(schema.courses.slug, oldSlug)))
      .limit(1);
    if (!old) continue;
    await db.update(schema.courses).set({ slug: newSlug }).where(eq(schema.courses.id, old.id));
    console.log(`~ renamed ${oldSlug} -> ${newSlug} (course id preserved)`);
  }
}

// The rename above changed the slugs, but not the CATEGORY the courses were filed under: `category`
// is insert-only in seedAuthoredCourse, so the three courses kept "BVC Sommelier" and this seeder then
// inserted an empty "BVC Taster" row beside it. The home page's "Browse by track" read "BVC Sommelier
// (3 courses)" and "BVC Taster (0 courses)" until 2026-12-08. Move the courses whose category is
// exactly the old name and remove (or rename) the old row, the way an admin rename would.
async function retireLegacyCategory(tenantId: string): Promise<void> {
  const categoryRows = await db
    .select({ id: schema.courseCategories.id, name: schema.courseCategories.name })
    .from(schema.courseCategories)
    .where(eq(schema.courseCategories.tenantId, tenantId));
  const courses = await db
    .select({
      id: schema.courses.id,
      category: schema.courses.category,
      additionalCategories: schema.courses.additionalCategories,
    })
    .from(schema.courses)
    .where(
      and(
        eq(schema.courses.tenantId, tenantId),
        or(
          eq(schema.courses.category, LEGACY_CATEGORY),
          sql`${LEGACY_CATEGORY} = ANY(${schema.courses.additionalCategories})`,
        ),
      ),
    );
  const plan = planLegacyCategory({ categoryRows, courses }, LEGACY_CATEGORY, CATEGORY);
  for (const id of plan.movePrimary) {
    await db.update(schema.courses).set({ category: CATEGORY }).where(and(eq(schema.courses.tenantId, tenantId), eq(schema.courses.id, id)));
  }
  for (const r of plan.rewriteAdditional) {
    await db
      .update(schema.courses)
      .set({ additionalCategories: r.additionalCategories })
      .where(and(eq(schema.courses.tenantId, tenantId), eq(schema.courses.id, r.id)));
  }
  if (plan.categoryRow.action === "delete") {
    await db.delete(schema.courseCategories).where(and(eq(schema.courseCategories.tenantId, tenantId), eq(schema.courseCategories.id, plan.categoryRow.id)));
  } else if (plan.categoryRow.action === "rename") {
    await db.update(schema.courseCategories).set({ name: CATEGORY }).where(and(eq(schema.courseCategories.tenantId, tenantId), eq(schema.courseCategories.id, plan.categoryRow.id)));
  }
  if (plan.movePrimary.length || plan.rewriteAdditional.length || plan.categoryRow.action !== "none") {
    console.log(
      `~ "${LEGACY_CATEGORY}" retired: ${plan.movePrimary.length} course(s) moved to "${CATEGORY}", category row ${plan.categoryRow.action === "none" ? "absent" : plan.categoryRow.action + "d"}`,
    );
  }
}

async function main() {
  // The tenant slug is "better-vice-club", NOT "bvc". `bvc` is only the content directory name
  // (content/bvc/) and the informal name in comments; seed-tenants.ts is the authority, and
  // seed-bvc.ts / seed-bvc-real.ts both resolve the same string.
  const bvc = await tenantBySlug("better-vice-club");
  if (!bvc) {
    console.error("Better Vice Club tenant missing, run `pnpm seed:tenants` first.");
    process.exit(1);
  }

  await renameLegacySlugs(bvc);
  await retireLegacyCategory(bvc);

  const instructorId = await ensureInstructor(bvc);

  await db
    .insert(schema.courseCategories)
    .values({ tenantId: bvc, name: CATEGORY, sortOrder: 4 })
    .onConflictDoNothing();

  console.log("BVC Taster series:");

  // How to Taste Anything (TASTE-00), the series' start-here course and its method: built first among the
  // Tasters (BAM, 2026-12-16). Not age-gated: every flight uses foods and soft drinks. seriesOrder 0 sorts it
  // ahead of Wine without renumbering the others. Free by design (brief answer 3, recorded in
  // src/lib/course-pricing.ts FREE_BY_DESIGN), but no price is passed here: plan 53 keeps prices in the admin
  // UI, never in a file, and the schema's insert default is already free. Held as a new course until it is
  // written, read through and vetted; the hold is insert-only, so a re-seed never touches it.
  const howToTasteId = await seedAuthoredCourse(db, {
    tenantId: bvc,
    instructorId,
    slug: "bvc-taster-how-to-taste",
    publishHoldReason:
      "New course built to the method (brief approved 2026-12-16, sources packet approved 2026-12-17). Held while it is written and read through; not yet vetted.",
    seriesOrder: 0,
    seriesCode: "TASTE",
    seriesPosition: "00",
    course: BVC_TASTER_HOW_TO_TASTE_COURSE,
    category: CATEGORY,
    navigationMode: "linear",
    seriesSlug: SERIES_SLUG,
    seriesTitle: SERIES_TITLE,
    freePreviewCount: 3,
  });
  // Rubric D2a: the course glossary, upserted by (course, term) so a re-seed updates a definition in place.
  await db
    .insert(schema.courseGlossaryTerms)
    .values(
      HOW_TO_TASTE_GLOSSARY.map((g, i) => ({
        courseId: howToTasteId,
        term: g.term,
        definition: g.definition,
        sortOrder: i,
      })),
    )
    .onConflictDoUpdate({
      target: [schema.courseGlossaryTerms.courseId, schema.courseGlossaryTerms.term],
      set: { definition: sql`excluded.definition`, sortOrder: sql`excluded.sort_order` },
    });
  console.log(`  ${HOW_TO_TASTE_GLOSSARY.length} glossary terms for bvc-taster-how-to-taste`);

  await seedAuthoredCourse(db, {
    tenantId: bvc,
    instructorId,
    slug: "bvc-taster-wine",
    // Insert-only (a re-seed never rewrites a hold); the existing row gets it from
    // plans/sql/2026-12-08-bvc-episode-holds/. Rebuild wave from plan 101 section 4b.
    publishHoldReason: preMethodHoldReason("BVC-2"),
    seriesOrder: 1,
    seriesCode: "TASTE",
    seriesPosition: "01",
    course: BVC_SOMMELIER_WINE_COURSE,
    category: CATEGORY,
    navigationMode: "linear",
    seriesSlug: SERIES_SLUG,
    seriesTitle: SERIES_TITLE,
    requiresAgeGate: true,
    ageGateMinAge: 21,
    freePreviewCount: 3,
  });

  // Coffee is the series' first UN-GATED course, deliberately: wine sits behind a 21+ wall, so the
  // series needed a front door that does not. No requiresAgeGate here, and that omission is the
  // decision rather than an oversight.
  const coffeeId = await seedAuthoredCourse(db, {
    tenantId: bvc,
    instructorId,
    slug: "bvc-taster-coffee",
    // Rebuilt to the method 2026-12-17 (task 477), so a NEW row is held as a rebuilt course rather than as the
    // pre-method edition. Insert-only: the production row keeps the pre-method hold it was given on 2026-12-08
    // until the owner releases it on /teach after the read-through (task 477).
    publishHoldReason:
      "Rebuilt to the method (brief approved 2026-12-16, sources packet and tasting addendum approved 2026-12-17, read through and approved 2026-12-21). Held until it is vetted.",
    seriesOrder: 2,
    seriesCode: "TASTE",
    seriesPosition: "02",
    course: BVC_SOMMELIER_COFFEE_COURSE,
    category: CATEGORY,
    navigationMode: "linear",
    seriesSlug: SERIES_SLUG,
    seriesTitle: SERIES_TITLE,
    freePreviewCount: 3,
  });
  // Rubric D2a, as for How to Taste Anything above: upserted by (course, term).
  await db
    .insert(schema.courseGlossaryTerms)
    .values(
      COFFEE_GLOSSARY.map((g, i) => ({
        courseId: coffeeId,
        term: g.term,
        definition: g.definition,
        sortOrder: i,
      })),
    )
    .onConflictDoUpdate({
      target: [schema.courseGlossaryTerms.courseId, schema.courseGlossaryTerms.term],
      set: { definition: sql`excluded.definition`, sortOrder: sql`excluded.sort_order` },
    });
  console.log(`  ${COFFEE_GLOSSARY.length} glossary terms for bvc-taster-coffee`);

  // Chocolate, also un-gated.
  await seedAuthoredCourse(db, {
    tenantId: bvc,
    instructorId,
    slug: "bvc-taster-chocolate",
    // Insert-only (a re-seed never rewrites a hold); the existing row gets it from
    // plans/sql/2026-12-08-bvc-episode-holds/. Rebuild wave from plan 101 section 4b.
    publishHoldReason: preMethodHoldReason("BVC-1"),
    seriesOrder: 3,
    seriesCode: "TASTE",
    seriesPosition: "03",
    course: BVC_SOMMELIER_CHOCOLATE_COURSE,
    category: CATEGORY,
    navigationMode: "linear",
    seriesSlug: SERIES_SLUG,
    seriesTitle: SERIES_TITLE,
    freePreviewCount: 3,
  });

  // The post-merge workflow reads the report to re-index the courses this run changed.
  await writeSeedReport(db, seedReport());
  await pool.end();
  console.log("Done. Set the price and the vetted state in the admin UI.");
}

main().catch(async (e) => {
  console.error(e);
  await pool.end();
  process.exit(1);
});

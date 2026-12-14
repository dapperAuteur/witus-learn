import { sql } from "drizzle-orm";
import {
  type AnyPgColumn,
  boolean,
  check,
  integer,
  jsonb,
  numeric,
  pgTable,
  smallint,
  text,
  timestamp,
  unique,
  uniqueIndex,
  index,
  uuid,
} from "drizzle-orm/pg-core";
import { citext } from "./_types";
import type { LessonObjectives } from "../../lib/lesson-objectives";
import { users } from "./auth";
import { tenants } from "./tenancy";

// ── Categories (per-tenant) ──────────────────────────────────────────────────
export const courseCategories = pgTable(
  "course_categories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" }),
    name: citext("name").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    // Optional cross-promotion: a WitUS ecosystem product slug (see src/lib/ecosystem.ts)
    // surfaced as an "Explore in the WitUS ecosystem" chip on this category's catalog header.
    ecosystemProductSlug: text("ecosystem_product_slug"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [unique("course_categories_tenant_name_uq").on(t.tenantId, t.name)],
);

// ── Courses ──────────────────────────────────────────────────────────────────
export const courses = pgTable(
  "courses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" }),
    instructorId: text("instructor_id")
      .notNull()
      .references(() => users.id),
    title: text("title").notNull(),
    slug: text("slug"),
    description: text("description"),
    coverImageUrl: text("cover_image_url"),
    category: text("category"),
    // Extra categories the course ALSO appears under (src/lib/course-categories.ts). `category`
    // stays the primary: it alone decides curriculum sort order, the social-card subtitle, the
    // course graph and the pricing proposal. Never contains the primary itself. Not null, so every
    // reader can treat "none" as an empty list rather than guarding for null.
    additionalCategories: text("additional_categories")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    tags: text("tags").array(),
    // Cross-promotion: 0–3 WitUS ecosystem product slugs (see src/lib/ecosystem.ts) the
    // instructor curates for this course; rendered as a small labeled "Related WitUS tools"
    // sidebar card. Empty/NULL = no card. Clicks route through /api/link/click.
    relatedProducts: jsonb("related_products").$type<string[]>(),

    // Pricing / billing (wired in Phase 5)
    price: numeric("price", { precision: 10, scale: 2 }).notNull().default("0"),
    priceType: text("price_type").notNull().default("free"),
    // For priceType "subscription": how often it bills. NULL = monthly (legacy default).
    billingInterval: text("billing_interval"),
    stripeProductId: text("stripe_product_id"),
    stripePriceId: text("stripe_price_id"),

    // Publishing / visibility.
    // visibility: "public" | "members" | "scheduled" | "private". A "private" course is closed to
    // learners and open to its school's people: its instructor, the school's brand_admins, and the
    // platform owner (canAccessCourse). The narrower "owner only" rule is the separate `ownerOnly`
    // flag below, not this value (BAM 2026-10-29).
    // Every course is BORN private and unpublished (src/lib/course-visibility.ts, BAM 2026-10-28):
    // the default below was "public" until migration 0070, which changed the default only and
    // rewrote no existing row. The Make public switch (platform owner, or the school's brand_admin)
    // takes a course public.
    isPublished: boolean("is_published").notNull().default(false),
    visibility: text("visibility").notNull().default("private"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    // When the platform owner personally reviewed and VETTED this course's content.
    // NULL = unvetted, and an unvetted course is "Coming soon": its LANDING page stays
    // public and indexable (title, description, standards met, share card) because that
    // is what educators shop on, but its CONTENT is closed. Only the platform owner, the
    // course's own instructor, and anyone with an existing enrollment can reach lessons,
    // lesson titles or media URLs. See src/lib/vetting.ts for the single gate and
    // plans/52 for the decision record. Owner-only to set (PATCH /api/courses/[id]
    // takes a boolean and stamps the time server-side; never a client timestamp).
    vettedAt: timestamp("vetted_at", { withTimezone: true }),
    // "Live but unvetted" (plans/52's one deferred field): the owner explicitly opens this
    // course's content to the public BEFORE its review finishes. The course renders with an
    // honest not-yet-reviewed disclosure instead of the Coming-soon face. Owner-only to set,
    // like vetted_at; meaningless (ignored) once vetted_at is stamped. The api-v1 syndication
    // reads deliberately do NOT honor it: external consumers keep the stricter vetted-only bar.
    allowUnvettedPublic: boolean("allow_unvetted_public").notNull().default(false),
    // When set, the course is HELD: a clear UI banner shows this reason and publishing is
    // blocked until it clears (e.g. "vet culturally" or "swap copyrighted source for open").
    // NULL = no hold.
    publishHoldReason: text("publish_hold_reason"),
    // OWNER ONLY: reachable on /teach, in exports, through the switch and the hold release ONLY by
    // the platform owner and the course's own instructor, never by a brand_admin of its school.
    // Set by the private pipeline (scripts/seed-local-private.ts: private review copies, including
    // ones built from copyrighted books) on insert and re-asserted on every run, and by the owner
    // in course settings. Migration 0071 backfilled it onto every course that was private on the
    // learn-witus school, fail-closed. See ownerOnlyBlocks in src/lib/course-visibility.ts.
    ownerOnly: boolean("owner_only").notNull().default(false),

    // Learning behaviour
    navigationMode: text("navigation_mode").notNull().default("linear"),
    isSequential: boolean("is_sequential").notNull().default(false),
    allowCrossCourseCyoa: boolean("allow_cross_course_cyoa").notNull().default(false),
    trialPeriodDays: integer("trial_period_days"),
    // Per-course age-gate (enables gating e.g. BVC S2/S3 only; see plans/future).
    requiresAgeGate: boolean("requires_age_gate").notNull().default(false),
    /** The age the per-course gate asks a visitor to confirm: 18, or 21 for a course whose drills
     *  have a learner buy or taste a product sold only to adults 21 and over (the BVC Tasters).
     *  Read only when requires_age_gate is true. The consent cookie records the highest age a
     *  visitor confirmed, so a 21 course asks again of someone who confirmed only 18. The
     *  school-wide gate (tenants.requires_age_gate) stays at 18. Migration 0089. */
    ageGateMinAge: smallint("age_gate_min_age").notNull().default(18),

    // Social rollups (maintained by triggers in later phases)
    likeCount: integer("like_count").notNull().default(0),
    reviewCount: integer("review_count").notNull().default(0),
    avgRating: numeric("avg_rating", { precision: 3, scale: 2 }),

    // Series / season grouping
    seasonNumber: smallint("season_number"),
    seriesSlug: text("series_slug"),
    seriesTitle: text("series_title"),
    /** Position within the series, 1-based. NULL = unordered, which is what every series was before
     *  this column existed: a series could say "these three belong together" but not "this one is
     *  first", so the app could not render an order and a learner had to guess. Ordering is by this
     *  value, then by title, so a partially numbered series still renders sensibly. */
    seriesOrder: integer("series_order"),
    /** Short uppercase prefix for the series, e.g. "STORY". Rendered with series_position as a
     *  course code (STORY-00) so a learner scanning ANY list — catalog, search, a shared link —
     *  can see which series a course belongs to and where in it they are standing. Deliberately
     *  NOT baked into courses.title: the title feeds OG cards, JSON-LD, search and the citation
     *  list, and "STORY-TRU3 · Documentary" would break a search for "Documentary" in all of them. */
    seriesCode: text("series_code"),
    /** The part after the dash. Grammar (src/lib/series-code.ts): "00" = start here, "01".."98" =
     *  a step on a single linear path, "TRU1"/"PER2" = step 1 of track TRU, step 2 of track PER
     *  (a track tag is THREE letters since 2026-09-19; one letter gave every series the same 26
     *  tags and meant different things in different series), "99" =
     *  capstone, take last. Free text rather than a CHECK constraint so a new series shape never
     *  needs a migration; the grammar is enforced by a guard and the isolation suite instead. */
    seriesPosition: text("series_position"),
    /** Human name of the track a lettered position belongs to, e.g. "True". NULL on a single-path
     *  series. The letter alone is not something a learner can read, so the label is stored rather
     *  than derived: a white-label school defining its own tracks has no code to edit. */
    seriesTrack: text("series_track"),

    // Featured strip
    isFeatured: boolean("is_featured").notNull().default(false),
    featuredOrder: integer("featured_order"),

    // Outbox announcements: when this course was last dispatched to the WitUS Outbox
    // (as a draft social post → Ocoya). NULL = never announced. Lets the batch-announce
    // UI show what's been announced and stagger the rest over time.
    announcedAt: timestamp("announced_at", { withTimezone: true }),

    // Monotonic counter bumped every time the course's TEACHING CONTENT changes (a lesson is
    // added, edited, reordered or deleted). A learner who saved lessons for offline stores the
    // version they downloaded; /downloads compares it against this one and offers "Update
    // available" so an offline copy is never silently stale.
    //
    // Deliberately NOT `updated_at`, which moves on any write at all (a price change, a publish
    // toggle, an announce stamp) and would cry wolf about content the learner already has.
    contentVersion: integer("content_version").notNull().default(1),

    // Archived edition (plans/101 section 5, approved 2026-11-25; migration 0086). When a course is
    // rebuilt under the course method, the OLD course stays readable for everyone who enrolled and
    // is marked as what it is. archived_at set = archived: the course leaves the default catalog,
    // the public counts and the sitemap, takes no new enrollments, shows archived_reason in a banner
    // on its course and lesson pages, and sits under "Earlier edition" on its series page. Progress,
    // quiz attempts, notes and submissions are untouched. The replacement takes the canonical slug
    // and the archived course moves to `<slug>-archived-<year>` (src/lib/archive-course.ts, run by
    // scripts/archive-course.ts or POST /api/courses/[id]/archive). The one reader of these fields
    // is src/lib/archived-edition.ts. NULL on every course that is not archived.
    archivedAt: timestamp("archived_at", { withTimezone: true }),
    archivedReason: text("archived_reason"),
    // The course that replaced this one, in the same tenant. SET NULL if the replacement is deleted,
    // so the archived course keeps its banner but loses the dead link.
    supersededByCourseId: uuid("superseded_by_course_id").references((): AnyPgColumn => courses.id, {
      onDelete: "set null",
    }),

    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    // Slug is unique per instructor within a tenant (pretty URLs: /{instructor}/{slug}).
    uniqueIndex("courses_tenant_instructor_slug_uq")
      .on(t.tenantId, t.instructorId, t.slug)
      .where(sql`${t.slug} is not null`),
    index("courses_tenant_published_idx").on(t.tenantId, t.isPublished),
    index("courses_tenant_series_idx").on(t.tenantId, t.seriesSlug),
    check("courses_price_type_chk", sql`${t.priceType} in ('free','one_time','subscription')`),
    check("courses_billing_interval_chk", sql`${t.billingInterval} is null or ${t.billingInterval} in ('month','year')`),
    check("courses_visibility_chk", sql`${t.visibility} in ('public','members','scheduled','private')`),
    check("courses_navigation_mode_chk", sql`${t.navigationMode} in ('linear','cyoa')`),
    check("courses_age_gate_min_age_chk", sql`${t.ageGateMinAge} in (18, 21)`),
  ],
);

// ── Modules ──────────────────────────────────────────────────────────────────
export const courseModules = pgTable("course_modules", {
  id: uuid("id").primaryKey().defaultRandom(),
  courseId: uuid("course_id")
    .notNull()
    .references(() => courses.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  isPublished: boolean("is_published").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// ── Lessons (tenant_id denormalized for cheap by-id isolation + embeddings join) ─
export const lessons = pgTable(
  "lessons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    courseId: uuid("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    moduleId: uuid("module_id").references(() => courseModules.id, { onDelete: "set null" }),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" }),

    title: text("title").notNull(),
    lessonType: text("lesson_type").notNull().default("text"),
    contentUrl: text("content_url"),
    textContent: text("text_content"),
    contentFormat: text("content_format"),
    durationSeconds: integer("duration_seconds"),
    sortOrder: integer("sort_order").notNull().default(0),
    isFreePreview: boolean("is_free_preview").notNull().default(false),
    isPublished: boolean("is_published").notNull().default(false),
    slug: text("slug"),

    // Format-specific payloads (used by the Phase 4 lesson players)
    quizContent: jsonb("quiz_content"),
    // Active-recall prompts: [{ prompt, answer }]. Rendered as click-to-reveal cards with a
    // self-grade ("I got it" / "Missed it"), so learners test themselves in-lesson before the quiz.
    recallContent: jsonb("recall_content").$type<{ prompt: string; answer: string }[]>(),
    // Reviewer sign-off (plans/93 section 1): who must act before this lesson is released, parsed by
    // the seeder from the lesson's "> **Before release:**" lines (src/lib/lesson-review.ts), which
    // are then stripped from text_content and drawn back by the lesson page. qr = a qualified
    // reviewer, p = a practitioner or the owner's demonstration, decision = the owner's call. NULL
    // = no marker. Rewritten on every seed, so removing a marker from the course file removes it.
    reviewNeeds: jsonb("review_needs").$type<
      { kind: "qr" | "p" | "decision"; who: string; question?: number; reviewerKey?: string }[]
    >(),
    // Seed drift (plans/97 Q5): the content hash (src/lib/seed-drift.ts) of what the seeder last wrote
    // to this lesson, or null for a lesson the seeder never wrote since this column arrived. When the
    // row's current content no longer hashes to it, someone edited the lesson in the app, and the
    // seeder leaves the lesson alone and records a lesson_seed_drifts row instead of overwriting it.
    seedHash: text("seed_hash"),
    // Objectives and success criteria (rubric v1.7 gate D10, migration 0085): what a learner can do
    // after the lesson and how they will know, shown above the lesson. Written by the seeder from the
    // course file on every run, like review_needs; NULL = the lesson names none. Shape and reader:
    // src/lib/lesson-objectives.ts.
    objectives: jsonb("objectives").$type<LessonObjectives>(),
    exerciseContent: jsonb("exercise_content"),
    audioChapters: jsonb("audio_chapters"),
    // Multi-part media: when a recording is too long for the upload cap, it's captured and stored
    // as ordered <cap parts and played back in sequence. contentUrl mirrors parts[0] for
    // back-compat; a single-part recording leaves this null and uses contentUrl alone.
    mediaParts: jsonb("media_parts").$type<{ url: string; durationSeconds?: number }[]>(),
    transcriptContent: jsonb("transcript_content"),
    mapContent: jsonb("map_content"),
    documents: jsonb("documents"),
    podcastLinks: jsonb("podcast_links"),
    video360Autoplay: boolean("video_360_autoplay"),
    video360PosterUrl: text("video_360_poster_url"),

    // Recording progress: when the instructor marked this lesson's audio/video as recorded.
    // NULL = not recorded yet. Drives the "mark recorded" checklist on the recording-script page.
    recordedAt: timestamp("recorded_at", { withTimezone: true }),

    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("lessons_course_slug_uq")
      .on(t.courseId, t.slug)
      .where(sql`${t.slug} is not null`),
    index("lessons_course_idx").on(t.courseId),
    check(
      "lessons_type_chk",
      sql`${t.lessonType} in ('video','text','audio','slides','quiz','360video','photo_360','virtual_tour','map','assignment','exercise')`,
    ),
    check(
      "lessons_content_format_chk",
      sql`${t.contentFormat} is null or ${t.contentFormat} in ('markdown','tiptap')`,
    ),
  ],
);

export type Course = typeof courses.$inferSelect;
export type CourseModule = typeof courseModules.$inferSelect;
export type Lesson = typeof lessons.$inferSelect;
export type CourseCategory = typeof courseCategories.$inferSelect;

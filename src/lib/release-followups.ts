// Release follow-ups and the course launch to-do list: the work that falls due when a course reaches
// the catalog, is scheduled, or goes live, with the blog post that markets it named in full.
//
// WHERE IT SHOWS. On each course's /teach page as a to-do widget for everyone who edits the course
// (its teacher, the school's admin, the owner) while the course is not live; as a WARNING carrying
// that list whenever someone signals the course should go live (saving settings that schedule it,
// publish it or clear its hold, releasing the review hold, vetting it), so the teacher and BAM can
// plan for the real date; and owner-only at /admin/follow-ups and as a count on the admin home, so
// BAM hears when a teacher schedules a course.
//
// THE PROBLEM THIS SOLVES. Every course BAM ships gets a blog post (the standing blog-drafts rule),
// and most posts can only go out once their course exists, or once it is released: a post that
// promises a course a reader cannot open is worse than no post. The gate used to live in a task file
// in another repo ("publish only after the bundle is merged and seeded", "re-check step 4 when it is
// released"), which nothing in this app could see. A course could be released, by BAM or by a
// school admin, and the post that was waiting for it would stay waiting.
//
// TWO SOURCES, ONE LIST. (1) Committed follow-ups, defined below like src/lib/research-checks.ts, so
// the editorial call (which post, which blog, what to re-check) is reviewable in a diff; BAM closes
// them at /admin/follow-ups (status and note in `course_release_followups`). (2) Items a teacher or
// admin adds on the course page (`course_launch_todos`), so a school's own launch chores fit too.
// Every item says WHEN it falls due, computed from the course row as it stands, never stored:
//   - "seeded":    the course exists in the school's catalog, held or not.
//   - "scheduled": someone has scheduled it (visibility "scheduled"), or it is live. "Before it goes
//                  live" items use this, so they surface the moment a launch is planned.
//   - "live":      learners can take it (public or members, published, no publish hold, vetted or
//                  opened while unvetted). The same states the catalog badges read.
// Closing any item requires saying what was done (the live URL, what changed). `pnpm follow-ups:list`
// reads both back. Once a committed follow-up is done for good, DELETE it from this file.
//
// NOT AN INBOX (CLAUDE.md). An item is a chore attached to one course: no recipient, no reply, no
// read state, no notification. It ends when it is closed.
//
// TO ADD ONE: append an entry whenever you draft a blog post about a course, and whenever a course
// ships with work that has to wait for its release (a post to update, a task step to re-check, a
// partner to tell). `kind: "blog-post"` names the blog and the slug; `kind: "task"` is anything else.
//
// TOUR SLOTS (plans/96 Q6, BAM 2026-11-01). When a tour from the field fills one of the 14 tour
// lessons, add a `kind: "task"`, `when: "seeded"` follow-up for that course: remove "(360 tour,
// forthcoming)" from the lesson title and its opening "forthcoming" paragraph in scripts/data/, then
// re-seed. One per filled slot, keyed `tour-filled-<lesson slug>`. The app already hides both on
// screen while the tour is live (src/lib/field-log-tour.ts), so this is tidiness, not a fix; the
// detail must say the trade-off: once the file is edited, a tour later hidden (a consent changed to
// declined) leaves a lesson that no longer says its tour is coming. A slot counts as filled only when
// /teach/tours shows it "Shown, from the field" or the plans/96 section 1 query says so; none was known
// to be on 2026-11-01, so no entry exists yet.
// PURE: no db, no next/headers, so the tests and the CLI can load it.

import {
  FOLLOW_UP_STATUS_LABEL,
  FOLLOW_UP_WHEN_LABEL,
  isLaunchIntent,
  launchWarningGroups,
  type FollowUpStatus,
  type FollowUpWhen,
  type LaunchSettings,
  type LaunchTodo,
} from "@/lib/launch-todos";

export {
  FOLLOW_UP_STATUS_LABEL,
  FOLLOW_UP_WHEN_LABEL,
  isLaunchIntent,
  launchWarningGroups,
  type FollowUpStatus,
  type FollowUpWhen,
  type LaunchSettings,
  type LaunchTodo,
};

/** The blogs a follow-up can name. Values read from the blog's own feed (feed.json), 2026-10-15. */
export const BLOGS = {
  bam: {
    name: "Brand Anthony McDonald: Blog",
    home: "https://brandanthonymcdonald.com/blog",
    /** Listing in this feed is what "published" means (the blog ledger rule). */
    feed: "https://www.brandanthonymcdonald.com/feed.json",
  },
} as const;
export type BlogKey = keyof typeof BLOGS;

export interface BlogPostRef {
  blog: BlogKey;
  slug: string;
  /** The post's title, as drafted. */
  postTitle: string;
  /** Its number in the blog ledger (gemini/witus/plans/playbook/*-blog-ledger.md), when it has one. */
  ledger?: number;
}

export interface ReleaseFollowUp {
  /** Stable id; the done state is keyed on it. Never renumber. */
  key: string;
  /** Tenant slug the courses belong to. A follow-up never shows on another school. */
  tenant: string;
  /** Course slugs in that tenant. */
  courses: string[];
  /** "all" (default): due when every listed course has reached `when`. "any": when one has. */
  match?: "all" | "any";
  when: FollowUpWhen;
  kind: "blog-post" | "task";
  /** One line, imperative: what to do. */
  title: string;
  /** The detail: order, prerequisites, what to re-check. */
  detail: string;
  blogPost?: BlogPostRef;
  /** Where the full instructions live, e.g. "bam-landing-page task 80, step 4". */
  ref?: string;
}

const LEARN = "learn-witus";
const TOOLS = ["map-and-compass", "the-slide-rule", "surveying-how-land-gets-measured", "reading-a-land-description"];

export const RELEASE_FOLLOW_UPS: ReleaseFollowUp[] = [
  // ── Tools That Think (TOOLS-01 to 04), seeded 2026-10-15 ───────────────────────────────────────
  // The four posts were written to go out while the courses are held ("Coming soon"), so they fall
  // due once seeded. Each course then gets a "live" follow-up, because every post describes its
  // course as held and names no reviewer and no filmed demonstration.
  {
    key: "ttt-blog-138-series",
    tenant: LEARN,
    courses: TOOLS,
    when: "seeded",
    kind: "blog-post",
    title: "Publish the Tools That Think series post",
    detail:
      "Publish this one first: posts #139 to #141 link to it. Re-check task 80's step 4 list on the day (reviewers named, demonstrations filmed, research checks answered).",
    blogPost: {
      blog: "bam",
      slug: "tools-that-think",
      postTitle: "Tools That Think: A Course Series Built Around Instruments I Still Have to Buy",
      ledger: 138,
    },
    ref: "bam-landing-page task 80, steps 4 and 5",
  },
  {
    key: "ttt-blog-139-compass",
    tenant: LEARN,
    courses: ["map-and-compass"],
    when: "seeded",
    kind: "blog-post",
    title: "Publish the Map and Compass post",
    detail:
      "After #138 and after `reviewer-name-on-what-they-read` (#65) is live: it links to both. Re-check task 80's step 4 list on the day.",
    blogPost: {
      blog: "bam",
      slug: "a-pace-is-one-step-or-two",
      postTitle: "A Pace Is One Step or Two. My Compass Course Teaches Both.",
      ledger: 139,
    },
    ref: "bam-landing-page task 80, steps 4 and 5",
  },
  {
    key: "ttt-blog-140-slide-rule",
    tenant: LEARN,
    courses: ["the-slide-rule"],
    when: "seeded",
    kind: "blog-post",
    title: "Publish The Slide Rule post",
    detail:
      "After #138 and after `fixing-one-quiz-tell-created-its-opposite` (#64) is live: it links to both. Re-check task 80's step 4 list on the day, and drop any mention of an ElementaryMBA copy: BAM's 2026-10-23 sharing rule keeps the course on Learn.WitUS only.",
    blogPost: {
      blog: "bam",
      slug: "logarithms-you-can-hold",
      postTitle: "Logarithms You Can Hold, and the 67 Fixes That Came First",
      ledger: 140,
    },
    ref: "bam-landing-page task 80, steps 4 and 5",
  },
  {
    key: "ttt-blog-141-surveying",
    tenant: LEARN,
    courses: ["surveying-how-land-gets-measured", "reading-a-land-description"],
    when: "seeded",
    kind: "blog-post",
    title: "Publish the surveying post",
    detail:
      "After #138, and after `reviewer-name-on-what-they-read` (#65) and `the-crew-behind-the-show` (#68) are live: it links to all three. Re-check task 80's step 4 list on the day, including the Vincennes land-office research check.",
    blogPost: {
      blog: "bam",
      slug: "surveying-became-two-courses",
      postTitle: "One Surveying Course Became Two. Neither Will Say When Indiana's First Land Office Opened.",
      ledger: 141,
    },
    ref: "bam-landing-page task 80, steps 4 and 5",
  },
  ...(
    [
      ["map-and-compass", "Map and Compass", "#138 and #139"],
      ["the-slide-rule", "The Slide Rule", "#138 and #140"],
      ["surveying-how-land-gets-measured", "Surveying: How Land Gets Measured", "#138 and #141"],
      ["reading-a-land-description", "Reading a Land Description", "#138 and #141"],
    ] as const
  ).map(
    ([slug, name, posts]): ReleaseFollowUp => ({
      key: `ttt-live-${slug}`,
      tenant: LEARN,
      courses: [slug],
      when: "live",
      kind: "task",
      title: `Update the Tools That Think posts: ${name} is live`,
      detail: `Posts ${posts} describe this course as held ("Coming soon"), with no reviewer named and no demonstration filmed. Re-check task 80's step 4 list (reviewers named, demonstrations filmed, research checks answered), then update the published posts or write a release post, and add that post here.`,
      ref: "bam-landing-page task 80, step 4",
    }),
  ),

  // ── Fleece to Fabric 🐑 (follow-ups idea 3A, BAM 2026-12-09) ────────────────────────────────────
  // The badge set "From Fiber to Fabric" 🧶 keeps its three courses forever (add, never rewrite), so
  // the five-course path becomes a SECOND set. Braiding Hair and Yarn is briefed, not built, so it
  // cannot be named here yet (the tests require registered courses): when it is seeded, ADD
  // "braiding-hair-and-yarn" to `courses`, so this falls due only when all five are live.
  {
    key: "fleece-to-fabric-set",
    tenant: LEARN,
    courses: ["making-string", "knot-tying", "crochet", "raising-animals-for-yarn"],
    when: "live",
    kind: "task",
    title: "Register the Fleece to Fabric 🐑 badge set once all five courses are live",
    detail:
      "Five courses: Making String, Knot-Tying, Crocheting, Braiding Hair and Yarn, and Raising Animals for Yarn. Check Braiding is built and live too (it is not in this list until it is registered). Then add a NEW set in src/lib/specializations.ts (never add legs to from-fiber-to-fabric): `pnpm set:draft from-fiber-to-fabric` prints the series legs; add the Raising Animals for Yarn leg by hand, since it sits in The Calorie Loop. Slug fleece-to-fabric, badge 🐑 \"Fleece to Fabric\". Merging it runs the path certificate backfill, which mints the set without email for everyone who already finished all five.",
    ref: "plans/app-improvements/path-certificate-follow-ups-3-ideas.md, idea 3A",
  },

  // ── Old curriculum against new: BVC (#243) and Speedway (#244), drafted 2026-12-09 ─────────────
  // BAM asked for both posts, each closing with a call for course reviewers. Both may go out while
  // the courses are held, since they describe rebuilds in progress, so they fall due once seeded;
  // each gets a "live" follow-up because each says its new edition is not out yet. The 21 BVC
  // episodes are seeded from gitignored CSVs and are not in the seed registry, so the three Tasters
  // (registered) stand in for the whole school with `match: "any"`.
  {
    key: "bvc-blog-243-coffee-sources",
    tenant: "better-vice-club",
    courses: ["bvc-taster-coffee", "bvc-taster-chocolate", "bvc-taster-wine"],
    match: "any",
    when: "seeded",
    kind: "blog-post",
    title: "Publish the BVC old-versus-new curriculum post",
    detail:
      "Covers all 24 BVC courses through the coffee episode's sources. Gated on witus-learn task 450 question 9 (where a volunteer reviewer goes; the draft sends them to /partner) and on bam-landing-page task 131's partner form working. Re-read against task 449 (the coffee packet) on the day. The post must never mention money, membership or a co-op.",
    blogPost: {
      blog: "bam",
      slug: "seven-of-eighteen-sources-could-not-be-found",
      postTitle: "My Coffee Course Cited 18 Sources. Seven Could Not Be Found.",
      ledger: 243,
    },
    ref: "bam-landing-page task 134",
  },
  {
    key: "bvc-blog-243-first-rebuilt-course-live",
    tenant: "better-vice-club",
    courses: ["bvc-taster-coffee", "bvc-taster-chocolate", "bvc-taster-wine"],
    match: "any",
    when: "live",
    kind: "task",
    title: "Update the BVC old-versus-new post: a BVC course is live",
    detail:
      "Post #243 says every BVC course shows \"Coming soon\" until it is rebuilt and reviewed. When the first one goes live (a Taster here, or an episode, which this registry cannot name), update the published post or write a release post, and add that post here.",
    ref: "bam-landing-page task 134",
  },

  // ── The Coffee Taster rebuild (#261), drafted 2026-12-17 ───────────────────────────────────────
  // The post links nothing on Learn.WitUS and says the course waits for review, so it may go out once
  // the rebuild is seeded and BAM has read it; it does not wait for the course to be released.
  {
    key: "bvc-blog-261-coffee-taster-rebuild",
    tenant: "better-vice-club",
    courses: ["bvc-taster-coffee"],
    when: "seeded",
    kind: "blog-post",
    title: "Publish the Coffee Taster rebuild post",
    detail:
      "What re-reading the sources changed: the steep time, bitterness as strength (Liang et al. 2021), the fridge question, and the quiz arithmetic. Gated on witus-learn task 477 merged with a green deploy and BAM's read-through of the rebuilt course. If the course has been released by publishing day, add a link to it in the post's first section.",
    blogPost: {
      blog: "bam",
      slug: "bitter-coffee-points-at-strength",
      postTitle: "My Coffee Course Blamed Bitterness on Over-Extraction. The Research Points at Strength.",
      ledger: 261,
    },
    ref: "bam-landing-page task 161",
  },
  {
    key: "speedway-blog-244-second-edition",
    tenant: "elementary-mba",
    courses: ["speedway"],
    when: "seeded",
    kind: "blog-post",
    title: "Publish the Speedway first-and-second-edition post",
    detail:
      "Same gate as #243 (task 450 question 9; task 131's partner form). After #203 if #203 is ready; it links nothing. Re-read against witus-learn task 418 on the day: if any second-edition episode is written or the sources packet is answered, change \"None of the second edition is written yet\"; follow plan 100 decisions 2 and 3 as decided.",
    blogPost: {
      blog: "bam",
      slug: "the-speedway-course-first-edition-and-second",
      postTitle: "My Indy 500 Course Was Written at a Sixth-Grade Level. The Second Edition Is for High School.",
      ledger: 244,
    },
    ref: "bam-landing-page task 135",
  },
  {
    key: "speedway-blog-244-second-edition-live",
    tenant: "elementary-mba",
    courses: ["speedway"],
    when: "live",
    kind: "task",
    title: "Update the Speedway post when the second edition is live",
    detail:
      "Post #244 describes the second edition (high school rigor, the town episode, careers boxes) as planned and unwritten. This falls due whenever the course is live, so first check that what learners see IS the second edition; then update the published post or write a release post, and add that post here.",
    ref: "bam-landing-page task 135",
  },
];

// ── Due state ─────────────────────────────────────────────────────────────────────────────────────

/** The course fields due-ness reads. A subset of the courses row, so a test can build one. */
export interface CourseStageInput {
  slug: string | null;
  visibility: string;
  isPublished: boolean;
  publishHoldReason: string | null;
  vettedAt: Date | null;
  allowUnvettedPublic: boolean;
}

export type CourseStage = "missing" | "seeded" | "scheduled" | "live";

/**
 * "live" reads the same states as the catalog's badges (private, on hold, draft, coming soon), and
 * counts only "public" and "members" as open: "scheduled" has no release date to read here, so a
 * follow-up waits rather than telling BAM to market a course nobody can open yet.
 */
export function courseStage(course: CourseStageInput | undefined): CourseStage {
  if (!course) return "missing";
  const vettingLocked = course.vettedAt == null && !course.allowUnvettedPublic;
  const open = course.visibility === "public" || course.visibility === "members";
  const live = open && course.isPublished && !course.publishHoldReason && !vettingLocked;
  if (live) return "live";
  return course.visibility === "scheduled" ? "scheduled" : "seeded";
}

const RANK: Record<CourseStage, number> = { missing: 0, seeded: 1, scheduled: 2, live: 3 };

/** Has the course reached `when`? The one comparison every surface uses. */
export function stageReaches(stage: CourseStage, when: FollowUpWhen): boolean {
  return RANK[stage] >= RANK[when];
}

export interface FollowUpDue {
  due: boolean;
  /** Course slugs that have not reached the follow-up's `when` yet, with where each one is. */
  waitingOn: { slug: string; stage: CourseStage }[];
}

export function followUpDue(f: ReleaseFollowUp, stageOf: (slug: string) => CourseStage): FollowUpDue {
  const stages = f.courses.map((slug) => ({ slug, stage: stageOf(slug) }));
  const waitingOn = stages.filter((s) => !stageReaches(s.stage, f.when));
  const due = (f.match ?? "all") === "any" ? waitingOn.length < stages.length : waitingOn.length === 0;
  return { due, waitingOn };
}

/** The post's public URL on its blog. */
export function blogPostUrl(ref: BlogPostRef): string {
  return `${BLOGS[ref.blog].home}/${ref.slug}`;
}

export function followUpsForTenant(tenantSlug: string): ReleaseFollowUp[] {
  return RELEASE_FOLLOW_UPS.filter((f) => f.tenant === tenantSlug);
}

export function followUpsForCourse(tenantSlug: string, courseSlug: string): ReleaseFollowUp[] {
  return followUpsForTenant(tenantSlug).filter((f) => f.courses.includes(courseSlug));
}

export function getFollowUp(key: string): ReleaseFollowUp | undefined {
  return RELEASE_FOLLOW_UPS.find((f) => f.key === key);
}

/** A follow-up needs attention when it is due and nobody has closed it. */
export function needsAttention(due: FollowUpDue, status: FollowUpStatus): boolean {
  return due.due && status === "open";
}

// ── The launch to-do list: both sources as one list for one course ──────────────────────────────

export function committedTodo(f: ReleaseFollowUp, due: FollowUpDue, status: FollowUpStatus, note: string | null): LaunchTodo {
  const post = f.blogPost;
  return {
    id: f.key,
    source: "committed",
    kind: f.kind,
    title: f.title,
    detail: f.detail,
    when: f.when,
    status,
    note,
    blogName: post ? BLOGS[post.blog].name : null,
    postTitle: post?.postTitle ?? null,
    postUrl: post ? blogPostUrl(post) : null,
    ref: f.ref ?? null,
    due: due.due,
  };
}


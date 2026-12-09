// The course rebuild roadmap: every pre-method course rebuilt to course rubric v1.7, wave by wave.
// Rendered owner-only at /admin/rebuild (BAM, 2026-12-09: "is there a roadmap on rewriting courses to
// meet new rubric? if not create it and publish on Learn admin page").
//
// WHY A COMMITTED MODULE. The program plan (plans/101-rebuild-pre-rubric-courses-program.md) and the
// per-course packets live in gitignored plans/, which the deployed app cannot read. This file is the
// part that can be public: which courses are in which wave and how far each has got. It names only
// courses already registered in a seed script (tracked) or in scripts/lib/bvc-episodes.ts (tracked),
// so it reveals nothing the repo does not already show. Private plans, packet contents, people's
// names and anything about memberships or payment stay out of it.
//
// UPDATE IT when a packet is sent or answered, a brief is approved, a build starts, a course goes to
// review, or a rebuilt edition ships, in the same change as the work (tests/rebuild-roadmap.test.ts
// keeps every slug resolvable). PURE: no db, so the page and the tests can load it.

export type RebuildStage =
  | "queued"
  | "packet-sent"
  | "packet-approved"
  | "brief-approved"
  | "building"
  | "in-review"
  | "shipped";

/** The order the stages happen in; the page sorts and counts by it. */
export const REBUILD_STAGES: RebuildStage[] = [
  "queued",
  "packet-sent",
  "packet-approved",
  "brief-approved",
  "building",
  "in-review",
  "shipped",
];

export const REBUILD_STAGE_LABEL: Record<RebuildStage, string> = {
  queued: "Queued",
  "packet-sent": "Sources packet sent",
  "packet-approved": "Packet approved",
  "brief-approved": "Brief approved",
  building: "Building",
  "in-review": "In review",
  shipped: "Shipped",
};

export interface RebuildCourse {
  slug: string;
  title: string;
  /** Tenant slug of the school the rebuilt edition lives on first. */
  school: string;
  stage: RebuildStage;
  /** The operator task that moves it on, e.g. "task 427". */
  task?: string;
  note?: string;
  /** Seeded from gitignored CSVs (the 21 BVC episodes), so validated against bvc-episodes.ts. */
  csvEpisode?: boolean;
}

export interface RebuildWave {
  id: string;
  title: string;
  /** Where the wave as a whole stands, one line. */
  status: string;
  why: string;
  courses: RebuildCourse[];
  /** A series rebuilt as one pattern, counted rather than listed (the 51 state civics courses). */
  series?: { slugPrefix: string; count: number; school: string; stage: RebuildStage; note: string };
}

/** The method every rebuilt course follows (plan 101 section 2; rubric v1.7). */
export const REBUILD_METHOD: string[] = [
  "**Sources packet.** Every source opened and dated, with where in it to look, how it was found (\"Found by\"), and the provenance checks it passed. The owner approves, changes or drops each entry before anything is written (rubric D5c).",
  "**Brief.** Audience and rigor named with a sample question and project, the course or lesson decision, and the evidence status of every claim. The owner approves it (gate A8).",
  "**Build.** Objectives on every lesson (D10), standards claimed lesson by lesson (D6), a research check for every hedge, the AI-tell and quiz-integrity lint, a pronunciation list when recorded, careers for school courses.",
  "**Review and ship.** A person reads it through, citations are closed with evidence, community reviewers sign off where a living community is involved, the owner vets it, and the old edition is archived with its label, never deleted.",
];

const LEARN = "learn-witus";
const BVC = "better-vice-club";

const bvcEpisode = (slug: string, title: string, extra: Partial<RebuildCourse> = {}): RebuildCourse => ({
  slug,
  title,
  school: BVC,
  stage: "queued",
  csvEpisode: true,
  ...extra,
});

export const REBUILD_WAVES: RebuildWave[] = [
  {
    id: "pilot",
    title: "Pilot: Speedway",
    status: "Corrections from the museum review merged 2026-11-16; the second edition waits on the sources packet.",
    why: "The Indianapolis Motor Speedway Museum's review made it the first course rebuilt under the method, and its packet is the worked example (plan 100).",
    courses: [
      {
        slug: "speedway",
        title: "Speedway: The Greatest Spectacle in Learning",
        school: "elementary-mba",
        stage: "packet-sent",
        task: "task 418",
        note: "46-entry packet; high school rigor, the town of Speedway episode and careers boxes wait on it.",
      },
    ],
  },
  {
    id: "wave-1",
    title: "Wave 1",
    status: "Five packets approved, three waiting; builds wait on the program's remaining decisions (task 423).",
    why: "One course from each of the most-used categories, the oldest and thinnest first.",
    courses: [
      { slug: "search-craft", title: "Search Craft", school: LEARN, stage: "packet-approved", task: "task 424" },
      { slug: "us-civics-101", title: "US Civics 101: How American Government Works", school: LEARN, stage: "packet-approved", task: "task 426" },
      { slug: "two-racetracks", title: "Two Racetracks", school: LEARN, stage: "packet-sent", task: "task 427", note: "Speedway's sister course in the Indianapolis cluster." },
      { slug: "how-to-read-a-number", title: "How to Read a Number: Statistics for Citizens", school: LEARN, stage: "packet-sent", task: "task 428" },
      { slug: "how-a-house-stands-up", title: "How a House Stands Up: The Load Path, the Parts, and What You Can See", school: LEARN, stage: "packet-sent", task: "task 429" },
      { slug: "cybersecurity-get-the-job", title: "Cybersecurity: Get the Job", school: LEARN, stage: "packet-approved", task: "task 430" },
      { slug: "river-living-on-the-water", title: "Living on the Water", school: LEARN, stage: "packet-approved", task: "task 431" },
      { slug: "education-leadership-doctoral-rigor", title: "Education Leadership: A Self-Study Program at Doctoral Rigor", school: LEARN, stage: "packet-approved", task: "task 432" },
    ],
  },
  {
    id: "bvc-1",
    title: "Wave 2: Better Vice Club, Season 1 (BVC-1)",
    status: "Coffee's packet sent (23 sources, its shape approved); the other six episodes and two Tasters follow it.",
    why: "Season 1 is the BVC season other schools carry, and its pages claimed standards the lessons cannot show; Better Vice Club has nothing it can vet until it is rebuilt.",
    courses: [
      bvcEpisode("coffee", "Coffee: The Daily Global Connection", { stage: "packet-sent", task: "task 449" }),
      bvcEpisode("tea", "Tea: The Way of Tea"),
      bvcEpisode("chocolate", "Chocolate: Food of the Gods"),
      bvcEpisode("sugar", "Sugar: The Sweet Revolution"),
      bvcEpisode("forest-wisdom", "Guayusa & Kola Nut: Forest Wisdom", { note: "Community review (Achuar guayusa practice, West African kola tradition)." }),
      bvcEpisode("kava", "Kava: The Root of Peace", { note: "Community review (Fiji, Tonga, Vanuatu, Samoa)." }),
      bvcEpisode("synthesis", "My Daily Altar: Season Synthesis"),
      { slug: "bvc-taster-coffee", title: "BVC Taster: Coffee", school: BVC, stage: "queued" },
      { slug: "bvc-taster-chocolate", title: "BVC Taster: Chocolate", school: BVC, stage: "queued" },
    ],
  },
  {
    id: "entity",
    title: "Proposed: How a Business Is Formed, with Cooperatives",
    status: "Proposed 2026-12-09, after BVC-1; awaiting the owner's approval of its place.",
    why: "A wave-sized series on Learn.WitUS and ElementaryMBA; How Other Countries Form Businesses is its worst-sourced course (33 percent of checkable citations matched in the 2026-11-24 check), and the Cooperatives course anchors it. Banking, and Who Has No Bank joins it for credit unions.",
    courses: [
      { slug: "what-a-business-entity-is", title: "What a Business Entity Actually Is", school: LEARN, stage: "queued" },
      { slug: "us-business-forms", title: "The US Forms: Sole Prop to Corporation", school: LEARN, stage: "queued" },
      { slug: "cooperatives", title: "Cooperatives", school: LEARN, stage: "queued" },
      { slug: "financing-without-access", title: "Financing Without Access", school: LEARN, stage: "queued" },
      { slug: "foreign-business-forms", title: "How Other Countries Form Businesses", school: LEARN, stage: "queued" },
      { slug: "business-governance", title: "Governance: Who Actually Decides", school: LEARN, stage: "queued" },
      { slug: "choose-a-form-capstone", title: "Capstone: Choose a Form and Defend It", school: LEARN, stage: "queued" },
      { slug: "banking-and-the-unbanked", title: "Banking, and Who Has No Bank", school: LEARN, stage: "queued" },
    ],
  },
  {
    id: "state-civics",
    title: "State civics, one series",
    status: "Queued after Wave 2 (and the business wave, if approved).",
    why: "The worst sourcing in the catalog and the cheapest large win: most citations are a state home page under an invented title, while the real pages exist and the lesson structure is sound.",
    courses: [],
    series: {
      slugPrefix: "state-civics-",
      count: 51,
      school: LEARN,
      stage: "queued",
      note: "One packet pattern per state: the state's own constitution, legislature, elections and courts pages, each opened and titled from the page.",
    },
  },
  {
    id: "bvc-2",
    title: "Better Vice Club, Season 2 (BVC-2)",
    status: "Queued; its decisions are made (Tier 2 sources for every alcohol health fact).",
    why: "Alcohol health facts come from current CDC, NIAAA and WHO pages, and every course links the help lines page.",
    courses: [
      bvcEpisode("beer", "Beer: Liquid Bread"),
      bvcEpisode("wine", "Wine: Blood of the Earth"),
      bvcEpisode("whiskey", "Whiskey: Fire Water"),
      bvcEpisode("rum", "Rum: Sweet Poison"),
      bvcEpisode("tequila-mezcal", "Tequila & Mezcal: Heart of the Agave"),
      bvcEpisode("sake", "Sake: The Koji Path"),
      bvcEpisode("the-toast", "The Toast: Season Synthesis"),
      { slug: "bvc-taster-wine", title: "BVC Taster: Wine", school: BVC, stage: "queued" },
    ],
  },
  {
    id: "bvc-3",
    title: "Better Vice Club, Season 3 (BVC-3)",
    status: "Queued; its decisions are made (education only, community review for the Lakota pipe material).",
    why: "Drug health and law facts come from current NIDA, SAMHSA, WHO and UNODC pages, and every course links the help lines page.",
    courses: [
      bvcEpisode("tobacco", "Tobacco: Sacred Smoke", { note: "Community review (the Lakota chanunpa)." }),
      bvcEpisode("cannabis", "Cannabis: The Green Revolution"),
      bvcEpisode("opioids", "Opioids: The Poppy's Promise"),
      bvcEpisode("coca", "Coca: White Lines"),
      bvcEpisode("psychedelics", "Psychedelics: The Mushroom's Message"),
      bvcEpisode("khat", "Khat: The Afternoon Leaf"),
      bvcEpisode("full-spectrum", "The Full Spectrum: Who Draws the Line?"),
    ],
  },
];

/** What comes after the listed waves, in one line. */
export const REBUILD_AFTER =
  "Then every other pre-method course, category by category, worst-sourced first by the citation check, with each series kept together so its cross-links hold.";

/** Courses per stage across every listed wave (a series counts each of its courses). */
export function rebuildStageCounts(waves: RebuildWave[] = REBUILD_WAVES): Record<RebuildStage, number> {
  const counts = Object.fromEntries(REBUILD_STAGES.map((s) => [s, 0])) as Record<RebuildStage, number>;
  for (const w of waves) {
    for (const c of w.courses) counts[c.stage] += 1;
    if (w.series) counts[w.series.stage] += w.series.count;
  }
  return counts;
}

/** Total courses named or counted across the listed waves. */
export function rebuildCourseTotal(waves: RebuildWave[] = REBUILD_WAVES): number {
  return Object.values(rebuildStageCounts(waves)).reduce((a, b) => a + b, 0);
}

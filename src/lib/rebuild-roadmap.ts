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
  /** What BAM does next for this course. Absent: the stage's default (stageActions). */
  bam?: string;
  /** What Claude does next. Absent: the stage's default. */
  claude?: string;
  /** Who the course is waiting on right now. Absent: the stage's default. */
  waitingOn?: WaitingOn;
  /** What else it waits for, in words ("BVC-1's packets", "the museum team's review"). */
  dependsOn?: string;
}

/** Who a row is waiting on. "bam": Claude waits on BAM. "claude": BAM waits on Claude. */
export type WaitingOn = "bam" | "claude" | "reviewer" | "nobody";

export const WAITING_ON_LABEL: Record<WaitingOn, string> = {
  bam: "Claude waits on you",
  claude: "You wait on Claude",
  reviewer: "Both wait on a reviewer",
  nobody: "Nobody: done",
};

export interface RowActions {
  bam: string;
  claude: string;
  waitingOn: WaitingOn;
  dependsOn: string | null;
}

/** The default next steps for a stage, so a row only spells out what differs. */
export function stageActions(stage: RebuildStage, task?: string): RowActions {
  const t = task ? ` (${task})` : "";
  switch (stage) {
    case "queued":
      return { bam: "Nothing yet", claude: "Write the sources packet, in priority order", waitingOn: "claude", dependsOn: null };
    case "packet-sent":
      return { bam: `Approve, change or drop each packet entry${t}`, claude: "Wait for your answers; open the still-to-open rows meanwhile", waitingOn: "bam", dependsOn: null };
    case "packet-approved":
      return { bam: "Approve the brief once it is sent", claude: "Write the brief from the approved packet", waitingOn: "claude", dependsOn: null };
    case "brief-approved":
      return { bam: "Nothing until the read-through", claude: "Build the lessons from the packet and brief", waitingOn: "claude", dependsOn: null };
    case "building":
      return { bam: "Nothing until the read-through", claude: "Finish the build and pass every lint gate", waitingOn: "claude", dependsOn: null };
    case "in-review":
      return { bam: "Read it through, close the citations, vet it", claude: "Fix what the review finds", waitingOn: "bam", dependsOn: "community reviewers, where named" };
    case "shipped":
      return { bam: "Nothing", claude: "Yearly research checks", waitingOn: "nobody", dependsOn: null };
  }
}

/** A row's next steps: its own fields over its stage's defaults. */
export function rowActions(c: Pick<RebuildCourse, "stage" | "task" | "bam" | "claude" | "waitingOn" | "dependsOn">): RowActions {
  const d = stageActions(c.stage, c.task);
  return {
    bam: c.bam ?? d.bam,
    claude: c.claude ?? d.claude,
    waitingOn: c.waitingOn ?? d.waitingOn,
    dependsOn: c.dependsOn ?? d.dependsOn,
  };
}

/** The key a row's note is stored under (rebuild_roadmap_notes.row_key). Never change a key: the note
 *  would be orphaned. Courses by school and slug, a series by its prefix, a wave by its id. */
export const courseRowKey = (c: Pick<RebuildCourse, "school" | "slug">): string => `course:${c.school}/${c.slug}`;
export const seriesRowKey = (prefix: string): string => `series:${prefix}`;
export const waveRowKey = (id: string): string => `wave:${id}`;

/** The longest note a row may hold. */
export const REBUILD_NOTE_MAX = 4000;

/** Every key a note may be saved under: the API refuses any other. */
export function rebuildRowKeys(waves: RebuildWave[] = REBUILD_WAVES): Set<string> {
  const keys = new Set<string>();
  for (const w of waves) {
    keys.add(waveRowKey(w.id));
    for (const c of w.courses) keys.add(courseRowKey(c));
    if (w.series) keys.add(seriesRowKey(w.series.slugPrefix));
  }
  return keys;
}

export interface RebuildWave {
  id: string;
  /** BAM's priority order, 1 first. Absent: already under way outside the order (the Speedway pilot). */
  priority?: number;
  title: string;
  /** Where the wave as a whole stands, one line. */
  status: string;
  why: string;
  courses: RebuildCourse[];
  /** A series rebuilt as one pattern, counted rather than listed (the 51 state civics courses). */
  series?: {
    slugPrefix: string;
    count: number;
    school: string;
    stage: RebuildStage;
    note: string;
    bam?: string;
    claude?: string;
    waitingOn?: WaitingOn;
    dependsOn?: string;
  };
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

// BAM's order, 2026-12-09: "make BVC 1-3 a higher priority and should be 1. Then Two Racetracks. Then Coop. Then
// the rest." Later the same day: "add sommelier course to after BVC, add beer and other tasting courses to backlog,
// consider after Indy 500 2 race tracks." So the Wine Taster (plan 53's sommelier course) is wave 4, right after BVC-3,
// and Two Racetracks is wave 5. The other tasting courses sit in a backlog wave with no number, to be considered after
// Two Racetracks: "Indy 500 2 race tracks" is the Two Racetracks curriculum (BAM, 2026-12-10: "didnt mean after 2027
// race, I was referencing the 2 Race Tracks curriculum"), so Two Racetracks does not wait on the Speedway pilot.
// The Speedway pilot is already under way, so it and the backlog are listed last, outside the order.
// BAM, 2026-12-25: "move up rebuild of monodrama" and "rebuild before I share with reviewer". Monodrama I is wave 4,
// ahead of the Wine Taster (now 5) and Two Racetracks (now 6), because he has a reviewer waiting for it.
export const REBUILD_WAVES: RebuildWave[] = [
  {
    priority: 1,
    id: "bvc-1",
    title: "Better Vice Club, Season 1 (BVC-1)",
    status: "Coffee's packet sent (23 sources) and its brief sent (task 454), built from plan 105's five stories (its eight decisions answered yes, 2026-12-09); the other six episodes follow in story form.",
    why: "Season 1 is the BVC season other schools carry, and its pages claimed standards the lessons cannot show; Better Vice Club has nothing it can vet until it is rebuilt.",
    courses: [
      bvcEpisode("coffee", "Coffee: The Daily Global Connection", {
        stage: "packet-sent",
        task: "task 449",
        bam: "Approve, change or drop entries 1 to 23 (task 449); approve the coffee brief and answer its eight questions (task 454)",
        claude: "Open the 13 still-to-open rows and the careers pages for a short second approval; then the build, once the brief and the entries are approved",
        note: "Community review (lesson 12, the Ethiopian coffee ceremony).",
      }),
      bvcEpisode("tea", "Tea: The Way of Tea", { bam: "Read plan 104 (task 450); its terms rule (Q2) sets how the Shennong story is named", claude: "Sources packet next, organized by story (plan 105)", waitingOn: "bam" }),
      bvcEpisode("chocolate", "Chocolate: Food of the Gods", { bam: "Read plan 104 (task 450); invite the Maya and Aztec cacao reviewers (you hold the contacts)", claude: "Sources packet after tea", waitingOn: "bam", note: "Community review (lessons 6 and 12, Maya and Aztec cacao practice)." }),
      bvcEpisode("sugar", "Sugar: The Sweet Revolution", { claude: "Sources packet after chocolate", dependsOn: "your reading of plan 104 (task 450)" }),
      bvcEpisode("forest-wisdom", "Guayusa & Kola Nut: Forest Wisdom", { bam: "Invite the Achuar and West African kola reviewers (you hold the contacts)", claude: "Sources packet after sugar", dependsOn: "the community reviewers, before the build", note: "Community review (Achuar guayusa practice, West African kola tradition)." }),
      bvcEpisode("kava", "Kava: The Root of Peace", { bam: "Invite the Pacific kava reviewers (you hold the contacts)", claude: "Sources packet after forest wisdom; trace or cut the two origin stories", dependsOn: "the community reviewers, before the build", note: "Community review (Fiji, Tonga, Vanuatu, Samoa)." }),
      bvcEpisode("synthesis", "My Daily Altar: Season Synthesis", { claude: "Sources packet last in BVC-1: it cites the other six", dependsOn: "the other six BVC-1 packets" }),
    ],
  },
  {
    priority: 2,
    id: "bvc-2",
    title: "Better Vice Club, Season 2 (BVC-2)",
    status: "Next after BVC-1; its decisions are made (Tier 2 sources for every alcohol health fact).",
    why: "Alcohol health facts come from current CDC, NIAAA and WHO pages, and every course links the help lines page.",
    courses: [
      bvcEpisode("beer", "Beer: Liquid Bread", { dependsOn: "BVC-1's packets" }),
      bvcEpisode("wine", "Wine: Blood of the Earth", { dependsOn: "BVC-1's packets" }),
      bvcEpisode("whiskey", "Whiskey: Fire Water", { dependsOn: "BVC-1's packets" }),
      bvcEpisode("rum", "Rum: Sweet Poison", { dependsOn: "BVC-1's packets" }),
      bvcEpisode("tequila-mezcal", "Tequila & Mezcal: Heart of the Agave", { dependsOn: "BVC-1's packets" }),
      bvcEpisode("sake", "Sake: The Koji Path", { dependsOn: "BVC-1's packets" }),
      bvcEpisode("the-toast", "The Toast: Season Synthesis", { dependsOn: "BVC-1's packets" }),
    ],
  },
  {
    priority: 3,
    id: "bvc-3",
    title: "Better Vice Club, Season 3 (BVC-3)",
    status: "Next after BVC-2; its decisions are made (education only, community review for the Lakota pipe material).",
    why: "Drug health and law facts come from current NIDA, SAMHSA, WHO and UNODC pages, and every course links the help lines page.",
    courses: [
      bvcEpisode("tobacco", "Tobacco: Sacred Smoke", { bam: "Invite the Lakota reviewer (you hold the contacts)", dependsOn: "BVC-2's packets; the Lakota reviewer, before the build", note: "Community review (the Lakota chanunpa)." }),
      bvcEpisode("cannabis", "Cannabis: The Green Revolution", { dependsOn: "BVC-2's packets" }),
      bvcEpisode("opioids", "Opioids: The Poppy's Promise", { dependsOn: "BVC-2's packets" }),
      bvcEpisode("coca", "Coca: White Lines", { dependsOn: "BVC-2's packets" }),
      bvcEpisode("psychedelics", "Psychedelics: The Mushroom's Message", { dependsOn: "BVC-2's packets" }),
      bvcEpisode("khat", "Khat: The Afternoon Leaf", { dependsOn: "BVC-2's packets" }),
      bvcEpisode("full-spectrum", "The Full Spectrum: Who Draws the Line?", { dependsOn: "BVC-2's packets" }),
    ],
  },
  {
    priority: 4,
    id: "monodrama",
    title: "Monodrama I: Writing the Solo Piece",
    status: "Moved up by BAM on 2026-12-25 (\"move up rebuild of monodrama\"), ahead of the Wine Taster and Two Racetracks, and rebuilt before any reviewer sees it (\"rebuild before I share with reviewer\"). Sources packet approved 2026-12-26 (task 489: every entry, all 15 decisions yes, Shape B); the brief sent the same day (task 492): 18 lessons, seven questions.",
    why: "BAM has found a reviewer for it. The August 2026 edition predates the course method, so it is rebuilt first and the reviewer reads the edition that will ship. It is course 1 of the Storytelling series: Monodrama II and the core course build on the spine vocabulary it sets, which the rebuild keeps.",
    courses: [
      {
        slug: "monodrama-writing",
        title: "Monodrama I: Writing the Solo Piece",
        school: LEARN,
        stage: "building",
        task: "task 494",
        bam: "Approve or drop the four careers sources (task 494); then read the rebuilt course's PDF; share it with your reviewer once it ships",
        claude: "Brief approved 2026-12-26 (task 492). Finish the build on feat/monodrama-writing-rebuild, pass every lint gate, write the careers section once task 494 is answered, then send you the read-through PDF",
        waitingOn: "claude",
        note: "Unvetted since 2026-12-25 and public as a Coming soon page. Its reviewer reads the rebuilt edition.",
      },
    ],
  },
  {
    priority: 5,
    id: "sommelier",
    title: "BVC Sommelier: the Wine Taster",
    status: "After BVC-3 (BAM, 2026-12-09: \"add sommelier course to after BVC\") and Monodrama I, which BAM moved up on 2026-12-25.",
    why: "Plan 53's sommelier course, the first of the tasting courses: WSET-2 depth, 21 and over with a no-alcohol sensory path in every drill, Tier 2 sources for every health fact. It assumes the Season 2 wine episode, so it follows the three BVC waves and takes its own packet (sensory science, appellation decrees and the EU register, labeling law).",
    courses: [
      { slug: "bvc-taster-wine", title: "BVC Taster: Wine", school: BVC, stage: "queued", claude: "Its own sources packet, in story form where a document carries the lesson (an appellation decree, a label), after BVC-3", dependsOn: "BVC-3's packets and the Season 2 wine episode's rebuild" },
    ],
  },
  {
    priority: 6,
    id: "two-racetracks",
    title: "Two Racetracks",
    status: "Packet sent; waiting on the owner's answers (task 427). Next after the Wine Taster, in your order of 2026-12-09; the tasting backlog is considered once it is built.",
    why: "Speedway's sister course in the Indianapolis cluster; the museum reviewer's standards apply to it too, and it was the only Wave 1 course above 80 percent on the citation check.",
    courses: [
      { slug: "two-racetracks", title: "Two Racetracks", school: LEARN, stage: "packet-sent", task: "task 427", bam: "Approve the packet and its draft brief; answer the 11 decisions (task 427)", claude: "The build, once you answer; its place comes after the Wine Taster" },
    ],
  },
  {
    priority: 7,
    id: "entity",
    title: "How a Business Is Formed, with Cooperatives",
    status: "After Two Racetracks (BAM, 2026-12-09).",
    why: "A wave-sized series on Learn.WitUS and ElementaryMBA; How Other Countries Form Businesses is its worst-sourced course (33 percent of checkable citations matched in the 2026-11-24 check), and the Cooperatives course anchors it. Banking, and Who Has No Bank joins it for credit unions.",
    courses: [
      { slug: "what-a-business-entity-is", title: "What a Business Entity Actually Is", school: LEARN, stage: "queued", dependsOn: "Two Racetracks" },
      { slug: "us-business-forms", title: "The US Forms: Sole Prop to Corporation", school: LEARN, stage: "queued", dependsOn: "Two Racetracks" },
      { slug: "cooperatives", title: "Cooperatives", school: LEARN, stage: "queued", dependsOn: "Two Racetracks" },
      { slug: "financing-without-access", title: "Financing Without Access", school: LEARN, stage: "queued", dependsOn: "Two Racetracks" },
      { slug: "foreign-business-forms", title: "How Other Countries Form Businesses", school: LEARN, stage: "queued", dependsOn: "Two Racetracks" },
      { slug: "business-governance", title: "Governance: Who Actually Decides", school: LEARN, stage: "queued", dependsOn: "Two Racetracks" },
      { slug: "choose-a-form-capstone", title: "Capstone: Choose a Form and Defend It", school: LEARN, stage: "queued", dependsOn: "Two Racetracks" },
      { slug: "banking-and-the-unbanked", title: "Banking, and Who Has No Bank", school: LEARN, stage: "queued", dependsOn: "Two Racetracks" },
    ],
  },
  {
    priority: 8,
    id: "wave-1-rest",
    title: "The rest of Wave 1",
    status: "Five packets approved, two waiting; they follow BVC, the Wine Taster, Two Racetracks and the business wave (BAM, 2026-12-09).",
    why: "One course from each of the most-used categories, the oldest and thinnest first.",
    courses: [
      { slug: "search-craft", title: "Search Craft", school: LEARN, stage: "packet-approved", task: "task 424", bam: "Decide plan 101 steps 6 to 8: budget, later waves, staging (task 423)", claude: "Fold in your saved pages; brief and build after the higher waves", waitingOn: "bam", dependsOn: "BVC-1 to 3, the Wine Taster, Two Racetracks and the business wave first" },
      { slug: "us-civics-101", title: "US Civics 101: How American Government Works", school: LEARN, stage: "packet-approved", task: "task 426", bam: "Decide plan 101 steps 6 to 8: budget, later waves, staging (task 423)", claude: "Fold in your saved pages; brief and build after the higher waves", waitingOn: "bam", dependsOn: "BVC-1 to 3, the Wine Taster, Two Racetracks and the business wave first" },
      { slug: "how-to-read-a-number", title: "How to Read a Number: Statistics for Citizens", school: LEARN, stage: "packet-sent", task: "task 428", dependsOn: "BVC-1 to 3, the Wine Taster, Two Racetracks and the business wave first" },
      { slug: "how-a-house-stands-up", title: "How a House Stands Up: The Load Path, the Parts, and What You Can See", school: LEARN, stage: "packet-sent", task: "task 429", dependsOn: "BVC-1 to 3, the Wine Taster, Two Racetracks and the business wave first" },
      { slug: "cybersecurity-get-the-job", title: "Cybersecurity: Get the Job", school: LEARN, stage: "packet-approved", task: "task 430", bam: "Decide plan 101 steps 6 to 8: budget, later waves, staging (task 423)", claude: "Fold in your saved pages; brief and build after the higher waves", waitingOn: "bam", dependsOn: "BVC-1 to 3, the Wine Taster, Two Racetracks and the business wave first" },
      { slug: "river-living-on-the-water", title: "Living on the Water", school: LEARN, stage: "packet-approved", task: "task 431", bam: "Decide plan 101 steps 6 to 8: budget, later waves, staging (task 423)", claude: "Fold in your saved pages; brief and build after the higher waves", waitingOn: "bam", dependsOn: "BVC-1 to 3, the Wine Taster, Two Racetracks and the business wave first" },
      { slug: "education-leadership-doctoral-rigor", title: "Education Leadership: A Self-Study Program at Doctoral Rigor", school: LEARN, stage: "packet-approved", task: "task 432", bam: "Decide plan 101 steps 6 to 8: budget, later waves, staging (task 423)", claude: "Fold in your saved pages; brief and build after the higher waves", waitingOn: "bam", dependsOn: "BVC-1 to 3, the Wine Taster, Two Racetracks and the business wave first" },
    ],
  },
  {
    priority: 9,
    id: "state-civics",
    title: "State civics, one series",
    status: "After the rest of Wave 1.",
    why: "The worst sourcing in the catalog and the cheapest large win: most citations are a state home page under an invented title, while the real pages exist and the lesson structure is sound.",
    courses: [],
    series: {
      slugPrefix: "state-civics-",
      count: 51,
      school: LEARN,
      stage: "queued",
      note: "One packet pattern per state: the state's own constitution, legislature, elections and courts pages, each opened and titled from the page.",
      claude: "One packet pattern for all 51 states, then a packet per state",
      dependsOn: "the rest of Wave 1",
    },
  },
  {
    id: "pilot",
    title: "Already under way: the Speedway pilot",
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
        bam: "Answer the 46 entries and plan 100's decisions; re-record Episode 1; send the museum reply (task 418)",
        claude: "The Episode 1 rigor rewrite and the town of Speedway episode, once you answer",
        dependsOn: "the museum team's review of Episode 1 and the town draft",
      },
    ],
  },
  {
    id: "tasting-backlog",
    title: "Backlog: the other tasting courses",
    status: "Briefs started 2026-12-14 (BAM: \"start briefs now, all six strong plus maybes\"): Tea with a guayusa section, Beer, Whiskey, Rum, Tequila and Mezcal, Sake, then Sweeteners, Kava and Cannabis, plus a How to Taste Anything course to compare with each Taster's own opening. BAM, 2026-12-16: \"create the taster course first\" and the Coffee Taster \"build after tasting course\": How to Taste Anything is built first (brief approved; sources packet approved 2026-12-17, task 471; registered and being written; modules 1 to 3 written, approved and merged 2026-12-17; modules 4 to 6 written and merged the same day, task 476). BAM, 2026-12-17, \"yes to option b\": each Taster keeps its lesson 1 and Flight 0, and its physiology lesson becomes a short recap linking to How to Taste Anything, starting with the Coffee rebuild, then the Coffee Taster rebuild (brief approved, task 470; tasting addendum, task 472; rebuilt 2026-12-17, awaiting BAM's read-through, task 477). The other Tasters build as their briefs and packets are approved.",
    why: "Plan 53's series scaffold names tasting courses for wine, chocolate, coffee, tea, rum, whiskey, beer and cannabis, and BAM asked on 2026-12-14 for a Taster on as many BVC episodes as can carry one. The Coffee and Chocolate Tasters are registered and held, and How to Taste Anything is registered and being written, so they are rows here. The other new ones have no course file yet: each becomes a row once its brief is approved and the course is registered (the course-brief rule), with the age gate and Tier 2 rules of its subject.",
    courses: [
      { slug: "bvc-taster-how-to-taste", title: "BVC Taster: How to Taste Anything", school: BVC, stage: "in-review", claude: "Host the Tier A sources, stage its citations, and fix what the review finds", note: "New course, not a rebuild: TASTE-00, free, not age-gated, held until vetted. Every source in its packet is approved (A1 on 2026-12-17). All six modules are on main (modules 4 to 6 merged 2026-12-17 as 378bc739, task 476; deploy green, 23 glossary terms seeded). The Tasters assume this course (option b, BAM 2026-12-17)." },
      { slug: "bvc-taster-coffee", title: "BVC Taster: Coffee", school: BVC, stage: "in-review", task: "task 477", bam: "Release the old pre-method hold on /teach, Settings (task 477 step 4), so the course shows on /review for volunteers", claude: "Host the Tier A sources once task 310 is answered, and fix what the review finds", waitingOn: "bam", dependsOn: "How to Taste Anything, built first (all six modules on main 2026-12-17)", note: "Rebuilt in place 2026-12-17 on the approved packet and addendum: 24 lessons, same slugs and flights; cupping to SCA 102-2024, brewing on the Golden Cup and Liang 2021; 35 quiz questions kept as they were, 16 retired, 27 added. Lesson 3 is now a recap of How to Taste Anything (option b). Merged 2026-12-17 (0ad8f9a9); read through and approved by BAM 2026-12-21; citations staged on main." },
      { slug: "bvc-taster-chocolate", title: "BVC Taster: Chocolate", school: BVC, stage: "queued", bam: "Decide whether to schedule it once Two Racetracks is built", claude: "Its own packet (sensory science, labeling law), once you schedule it", waitingOn: "bam", dependsOn: "Two Racetracks (wave 5), then your call to schedule it" },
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

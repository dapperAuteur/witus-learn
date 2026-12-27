// ─────────────────────────────────────────────────────────────────────────────
// COURSE CLAIMS — the course-side half of the standards map, analyzed ONCE.
//
// Each entry states one thing the catalog genuinely teaches, with the lessons as evidence.
// Jurisdiction files (data/<state>.ts) map their codes onto these ids; they never restate
// course evidence. That is what makes state #3 through #51 cheap: mapping Arizona is reading
// ARIZONA'S documents, not re-reading the catalog.
//
// Rules (same spirit as index.ts):
//   · A claim was verified against ACTUAL lesson content (content/bvc/*.csv and
//     scripts/data/*-course.ts), not lesson titles. A title is not evidence.
//   · Course slugs must match their seed registration exactly (the test suite guards this).
//   · Keep claims small and specific. A state standard that is only partly backed should say
//     so in ITS coverage/note — never widen a claim to make a standard look fuller.
// ─────────────────────────────────────────────────────────────────────────────

import type { CourseClaim } from "./types";

export const COURSE_CLAIMS: CourseClaim[] = [
  // ══ BVC Commodity Map curriculum ════════════════════════════════════════════
  {
    id: "bvc.value-chain-earnings",
    claim: "Traces who is paid what along commodity value chains, and names the smile-curve pattern.",
    courseSlugs: ["coffee", "tea", "chocolate", "tequila-mezcal", "the-toast", "full-spectrum"],
    lessons: [
      "Ep 1 · Follow the Money: Bean to Cup",
      "Ep 2 · Who Gets Paid, Tea and Coffee Compared",
      "Ep 3 · The Commodity Trap",
      "Ep 12 · The Jimador's Share",
      "Ep 14 · Pattern 3: Labor Captures the Smallest Share (the smile curve)",
      "Ep 21 · The Smile Curve, Confirmed",
    ],
  },
  {
    id: "bvc.sugar-program-trade-barriers",
    claim: "Works the U.S. sugar program: import quotas, price supports, tariffs, and their cost.",
    courseSlugs: ["sugar"],
    lessons: ["Ep 4 · The Hidden Costs of Cheap Sugar"],
  },
  {
    id: "bvc.traditional-vs-market-economies",
    claim: "Contrasts traditional (reciprocity) and market economies directly and at length.",
    courseSlugs: ["forest-wisdom", "kava", "synthesis"],
    lessons: [
      "Ep 5 · The Reciprocity Economy",
      "Ep 6 · Ceremony Meets the Market",
      "Ep 7 · Two Ways of Doing Economics",
    ],
  },
  {
    id: "bvc.price-elasticity-demand",
    claim: "Teaches price elasticity of demand explicitly (inelastic coffee demand under a price spike).",
    courseSlugs: ["coffee", "sugar"],
    lessons: [
      "Ep 1 · Price Shocks and Why You Keep Buying",
      "Ep 4 · From Luxury to the Cheapest Calorie",
    ],
  },
  {
    id: "bvc.growing-belts-resource-maps",
    claim: "Maps where commodities grow and why, and how that distribution drives trade.",
    courseSlugs: ["coffee", "tea", "chocolate", "sugar", "forest-wisdom", "kava"],
    lessons: [
      "The Commodity Map itself, every episode pinned at its origin",
      "The Growing Belts map, production regions by latitude band and country",
      "Ep 1 · The Coffee Belt: Where Coffee Grows and Why",
      "Ep 3 · The Cacao Tree and the Narrowest Belt",
      "Ep 6 · Why Volcanic Soil Only",
    ],
  },
  {
    id: "bvc.agricultural-hearths",
    claim: "Teaches agricultural hearths and the exchange of crops among regions.",
    courseSlugs: ["coffee", "tea", "chocolate", "sugar"],
    lessons: [
      "Ep 1 · The Coffee Belt: Where Coffee Grows and Why",
      "Ep 2 · The Tea Plant and Its Climate Zones",
      "Ep 3 · The Big Producers and the Cacao Varieties",
      "Ep 4 · From New Guinea to the New World",
    ],
  },
  {
    id: "bvc.climate-change-forecasts",
    claim: "Analyzes published climate-change forecasts and their implications for growers.",
    courseSlugs: ["coffee", "chocolate", "kava", "beer"],
    lessons: [
      "Ep 1 · Climate Change Is Redrawing the Map",
      "Ep 3 · A Two-Degree Threat",
      "Ep 6 · Islands Under Pressure",
      "Ep 8 · Beer Geography Is Shifting",
    ],
  },
  {
    id: "bvc.colonialism-persists-today",
    claim: "Shows how colonialism and imperialism persist and evolve in the present.",
    courseSlugs: ["chocolate", "forest-wisdom", "synthesis", "rum"],
    lessons: [
      "Ep 3 · Conquest and the Great Reversal",
      "Ep 5 · How Coca-Cola Got Its Name (biopiracy)",
      "Ep 7 · The Same Story, Six Times",
      "Ep 11 · The Debt of Freedom (the 1825 French indemnity and Haiti's modern poverty)",
    ],
  },
  {
    id: "bvc.scott-county-epidemic",
    claim: "Works one epidemic in depth: the 2015 Scott County, Indiana HIV outbreak and harm reduction.",
    courseSlugs: ["opioids"],
    lessons: ["Ep 17 · The Scott County Lesson", "Ep 17 · Treatment Versus Punishment"],
  },
  {
    id: "bvc.coffee-project-mapping",
    claim: "Has the student prepare maps and data tables (the Coffee episode's graded project).",
    courseSlugs: ["coffee"],
    lessons: [
      "Ep 1 · Assignment, Option A, map the supply chain of 3 items from your morning routine",
      "Ep 1 · Assignment, Option B, Coffee Belt climate report, with maps and data tables",
    ],
  },
  {
    id: "bvc.commodity-trap",
    claim: "Explains the economic processes keeping commodity producers poor while value accrues downstream.",
    courseSlugs: ["chocolate", "synthesis", "full-spectrum"],
    lessons: [
      "Ep 3 · The Commodity Trap",
      "Ep 7 · Who Captures the Value",
      "Ep 21 · The Smile Curve, Confirmed",
    ],
  },
  {
    id: "bvc.conquest-columbian-exchange",
    claim: "Teaches the consequences of conquest and colonization: the transatlantic slave trade, the Columbian Exchange, effects on native populations.",
    courseSlugs: ["chocolate", "sugar", "rum", "tequila-mezcal", "tobacco"],
    lessons: [
      "Ep 3 · Conquest and the Great Reversal",
      "Ep 4 · The Triangular Trade and the Middle Passage",
      "Ep 11 · The Triangular Trade",
      "Ep 12 · Burning the Books (the destruction of the Mesoamerican codices)",
      "Ep 15 · From Sacred to Commodity",
    ],
  },
  {
    id: "bvc.imperialism-africa-asia-oceania",
    claim: "Analyzes European imperialism upon indigenous peoples in Africa, Asia, and Oceania.",
    courseSlugs: ["tea", "forest-wisdom", "kava", "opioids", "khat"],
    lessons: [
      "Ep 2 · Who Grows the Tea (colonial and plantation labour)",
      "Ep 5 · Whose Knowledge Is It",
      "Ep 6 · Kava Governs",
      "Ep 17 · The Opium Wars",
      "Ep 20 · The Ban Against the Evidence",
    ],
  },
  {
    id: "bvc.tea-trade-networks",
    claim: "Maps and analyzes the Tea Horse Road and the Maritime Silk Road through one commodity.",
    courseSlugs: ["tea"],
    lessons: ["Ep 2 · The Roads Tea Traveled"],
  },
  {
    id: "bvc.beer-first-cities",
    claim: "Makes the grain-to-cities argument for the transition to civilization, via the Code of Hammurabi.",
    courseSlugs: ["beer"],
    lessons: ["Ep 8 · Liquid Bread and the First Cities (the Code of Hammurabi, c. 1754 BCE, legislates beer)"],
  },
  {
    id: "bvc.wine-power-sacred",
    claim: "Teaches wine's role in early complex societies, power, and ritual.",
    courseSlugs: ["wine"],
    lessons: ["Ep 9 · Wine, Power, and the Sacred"],
  },
  {
    id: "bvc.prohibition",
    claim: "Teaches Prohibition: its causes, its rhetoric, and its results.",
    courseSlugs: ["beer"],
    lessons: [
      "Ep 8 · Prohibition, the Experiment That Failed",
      "Ep 8 · Selling Prohibition (the rhetoric that drove the movement)",
    ],
  },
  {
    id: "bvc.reading-ads-for-omission",
    claim: "Teaches reading media for bias via inclusion/exclusion of information and source reliability.",
    courseSlugs: ["coffee", "tea", "chocolate", "sugar", "rum", "tobacco"],
    lessons: [
      "Ep 1 · Reading a Coffee Ad",
      "Ep 2 · Reading a Tea Ad",
      "Ep 3 · Reading a Chocolate Ad",
      "Ep 4 · Whose Voice Tells the Story (reading a text for what it leaves out)",
      "Ep 11 · Tiki and the Tropical Paradise",
      "Ep 15 · The Language of Doubt",
    ],
  },
  {
    id: "bvc.author-rhetoric-primary-texts",
    claim: "Analyzes author perspective and rhetoric in effective primary texts.",
    courseSlugs: ["sugar", "beer", "tobacco", "opioids"],
    lessons: [
      "Ep 4 · Blood-Sweetened Luxury (the abolitionist sugar boycott)",
      "Ep 8 · Selling Prohibition",
      "Ep 15 · Torches of Freedom",
      "Ep 17 · Lin Zexu's Letter (using Britain's own values against its opium policy)",
    ],
  },
  {
    id: "bvc.evaluate-claims-fallacies",
    claim: "Evaluates arguments and evidence, identifying false statements and fallacious reasoning.",
    courseSlugs: ["tobacco", "psychedelics", "khat"],
    lessons: [
      "Ep 15 · Doubt Is Our Product",
      "Ep 19 · Peer Review Versus Press Release",
      "Ep 20 · The Ban Against the Evidence (the UK banning khat against its own scientific advice)",
    ],
  },
  {
    id: "bvc.reefer-madness-language-of-fear",
    claim: "Analyzes fear-based rhetoric and fallacies in drug-policy media.",
    courseSlugs: ["cannabis"],
    lessons: ["Ep 16 · Reefer Madness and the Language of Fear"],
  },
  {
    id: "bvc.source-evaluation-modelled",
    claim: "Models multi-source evaluation constantly and publishes a checkable bibliography.",
    courseSlugs: ["psychedelics", "coffee"],
    lessons: [
      "Ep 19 · Peer Review Versus Press Release",
      "Every course's Sources bibliography, with per-claim verification",
    ],
  },
  {
    id: "bvc.media-fallacies-recurring",
    claim: "Runs a media-literacy lesson in every episode: ads, labels, and campaign language.",
    courseSlugs: ["coffee", "chocolate", "beer", "tobacco", "cannabis", "coca"],
    lessons: [
      "Ep 1 · Reading a Coffee Ad",
      "Ep 3 · Reading a Chocolate Ad",
      "Ep 8 · Reading a Craft Beer Label",
      "Ep 15 · Torches of Freedom",
      "Ep 16 · Reefer Madness and the Language of Fear",
      "Ep 18 · Just Say No",
    ],
  },
  {
    id: "bvc.nearest-green-oral-history",
    claim: "Teaches oral history as a scholarly method for resolving discrepancies among sources.",
    courseSlugs: ["whiskey"],
    lessons: ["Ep 10 · The Oral History That Survived (recovering Nathan “Nearest” Green's erased role)"],
  },
  {
    id: "bvc.whose-voice-differing-accounts",
    claim: "Puts authors' differing accounts of the same events side by side and assesses their evidence.",
    courseSlugs: ["sugar", "chocolate", "forest-wisdom", "coca"],
    lessons: [
      "Ep 4 · Whose Voice Tells the Story, Beckford (1790) against Equiano (1789) and Mary Prince (1831) on the same plantation world",
      "Ep 3 · Two Ways of Seeing a Bean",
      "Ep 5 · Two Ways of Knowing",
      "Ep 18 · Whose Voice",
    ],
  },
  {
    id: "bvc.whose-voice-absence",
    claim: "Teaches reading a text for what it leaves out, against first-person accounts.",
    courseSlugs: ["sugar"],
    lessons: ["Ep 4 · Whose Voice Tells the Story"],
  },
  {
    id: "bvc.rhetoric-power-persuasion",
    claim: "Analyzes how style and content make particular texts persuasive.",
    courseSlugs: ["sugar", "tobacco", "opioids", "cannabis"],
    lessons: [
      "Ep 4 · Blood-Sweetened Luxury",
      "Ep 15 · Torches of Freedom",
      "Ep 17 · Lin Zexu's Letter",
      "Ep 16 · Three Sentences, Three Policies",
    ],
  },
  {
    id: "bvc.coffee-project-synthesis",
    claim: "Ships a graded 2-3 week research project requiring synthesis across sources.",
    courseSlugs: ["coffee"],
    lessons: ["Ep 1 · Assignment, all four options are 2-3 week research projects requiring synthesis across sources"],
  },
  {
    id: "bvc.coffee-project-argument-paper",
    claim: "Requires an argument paper with a counterargument section (project Option D).",
    courseSlugs: ["coffee"],
    lessons: [
      "Ep 1 · Assignment, Option D, a 1,200-1,500 word research paper with a required counterargument section",
    ],
  },
  {
    id: "bvc.coffee-project-research-process",
    claim: "Requires a real research process with peer-reviewed sources and APA citation.",
    courseSlugs: ["coffee"],
    lessons: [
      "Ep 1 · Assignment, Option B, climate-vulnerability report, 3+ peer-reviewed sources, APA bibliography",
      "Ep 1 · Assignment, Option D, primary-source research paper with an APA bibliography",
    ],
  },
  {
    id: "bvc.coffee-project-sources-ethics",
    claim: "Requires gathering authoritative sources and practicing interview ethics (project Options B/C).",
    courseSlugs: ["coffee"],
    lessons: [
      "Ep 1 · Assignment, Option B, 3+ peer-reviewed sources and an APA bibliography",
      "Ep 1 · Assignment, Option C, interview ethics: informed consent, right to review",
    ],
  },
  {
    id: "bvc.climate-resources-shape-humans",
    claim: "Supplies the evidence for how resources, hazards, and climate shape human activity.",
    courseSlugs: ["coffee", "chocolate", "kava", "whiskey"],
    lessons: [
      "Ep 1 · Climate Change Is Redrawing the Map",
      "Ep 3 · A Two-Degree Threat",
      "Ep 6 · Why Volcanic Soil Only",
      "Ep 10 · Karst Limestone and Bourbon",
      "Ep 1 · Assignment, Option B, assess a producing country's climate viability and defend the assessment",
    ],
  },
  {
    id: "bvc.plantation-economy-resistance",
    claim: "Teaches the plantation economy and the resistance to it, both halves.",
    courseSlugs: ["sugar", "rum"],
    lessons: [
      "Ep 4 · The Triangular Trade and the Middle Passage",
      "Ep 4 · Resistance and Revolution",
      "Ep 11 · The Maroons",
      "Ep 11 · The Haitian Revolution",
    ],
  },
  {
    id: "bvc.haitian-revolution",
    claim: "Teaches the Haitian Revolution including the 1825 indemnity and its modern consequences.",
    courseSlugs: ["rum"],
    lessons: [
      "Ep 11 · The Haitian Revolution",
      "Ep 11 · The Debt of Freedom",
      "Ep 11 · The Black Jacobins (C.L.R. James)",
    ],
  },
  {
    id: "bvc.opium-wars",
    claim: "Teaches the Opium Wars, their impact on China, and their global consequences.",
    courseSlugs: ["opioids"],
    lessons: ["Ep 17 · The Opium Wars", "Ep 17 · Lin Zexu's Letter"],
  },
  {
    id: "bvc.sugar-industry-impact",
    claim: "Evaluates the sugar industry's impact on societies and individuals, 16th-18th centuries.",
    courseSlugs: ["sugar", "rum"],
    lessons: [
      "Ep 4 · The Sugar Islands",
      "Ep 4 · From New Guinea to the New World",
      "Ep 11 · Waste-Product Economics",
    ],
  },
  {
    id: "bvc.mesoamerica-colonization",
    claim: "Covers Maya and Aztec society and the impact of European colonization, through the plants those societies governed.",
    courseSlugs: ["chocolate", "tequila-mezcal"],
    lessons: [
      "Ep 3 · Food of the Gods (cacao as Maya/Aztec currency and sacrament)",
      "Ep 3 · Conquest and the Great Reversal",
      "Ep 12 · The Sacred Plant (Aztec governance of pulque)",
      "Ep 12 · Burning the Books",
    ],
  },
  {
    id: "bvc.middle-passage-primary-sources",
    claim: "Teaches the Middle Passage and evaluates primary-source accounts by formerly enslaved writers.",
    courseSlugs: ["sugar"],
    lessons: [
      "Ep 4 · The Triangular Trade and the Middle Passage",
      "Ep 4 · Whose Voice Tells the Story (Equiano, 1789; Mary Prince, 1831)",
    ],
  },
  {
    id: "bvc.war-on-drugs-foreign-policy",
    claim: "Covers the War on Drugs in depth, including its foreign-policy arm.",
    courseSlugs: ["coca", "opioids", "cannabis"],
    lessons: [
      "Ep 18 · Bolivia's Bet (Bolivia's legal coca model against U.S.-funded eradication)",
      "Ep 18 · The Balloon Effect",
      "Ep 17 · Where the Poppy Grows (Afghanistan and the Golden Crescent)",
      "Ep 16 · The Justice Gap",
    ],
  },

  // ══ Civics & government catalog ═══════════════════════════════════════════
  {
    id: "civics.preamble-purposes",
    claim: "Works the Preamble clause by clause as the purposes of government.",
    courseSlugs: ["us-constitution-101"],
    lessons: ["US Constitution 101, Lesson 2 · The Preamble: who, and why"],
  },
  {
    id: "civics.articles-to-constitution",
    claim: "Teaches why the Articles of Confederation failed and how that led to the 1787 Constitution.",
    courseSlugs: ["us-constitution-101"],
    lessons: ["US Constitution 101, Lesson 1 · Why a constitution? From the Articles of Confederation"],
  },
  {
    id: "civics.bill-of-rights-origin",
    claim: "Teaches the Bill of Rights (Amendments I-X) as a document.",
    courseSlugs: ["us-constitution-101"],
    lessons: ["US Constitution 101, Lesson 8 · The Bill of Rights (Amendments I to X)"],
  },
  {
    id: "civics.constitution-article-by-article",
    claim: "Analyzes the Constitution article by article for ideas on government, rights, and the common good.",
    courseSlugs: ["us-constitution-101"],
    lessons: ["US Constitution 101, Lessons 2-9 · the Constitution analyzed article by article"],
  },
  {
    id: "civics.bill-of-rights-overview",
    claim: "Introduces what the Bill of Rights is and what it protects.",
    courseSlugs: ["know-your-rights"],
    lessons: ["The Bill of Rights: Know Your Rights, Lesson 1 · What is the Bill of Rights?"],
  },
  {
    id: "civics.separation-checks-balances",
    claim: "Teaches separation of powers, checks and balances, and federalism in the U.S. Constitution.",
    courseSlugs: ["us-constitution-101"],
    lessons: [
      "US Constitution 101, Lesson 6 · Separation of powers and checks & balances",
      "US Constitution 101, Lesson 7 · Federalism: state and federal power",
    ],
  },
  // ══ Territories, the District, and the reach of citizenship ═════════════════
  // Analyzed against the lessons of `territories-and-representation` (Not a State), which is
  // built entirely on primary federal documents. These three claims are deliberately narrow:
  // the course teaches the STATUS question and the REPRESENTATION question, and it explicitly
  // refuses to teach tribal sovereignty, which `tribal-nations-governance` owns.
  {
    id: "civics.territorial-status-doctrine",
    claim:
      "Teaches the legal status of a place under U.S. sovereignty that is not a state: the Territory Clause, the Insular Cases, and the incorporated/unincorporated distinction, with the criticism of that doctrine attributed by name.",
    courseSlugs: ["territories-and-representation"],
    lessons: [
      "Not a State, Lesson 2 · The clause that governs, and the default it replaced",
      "Not a State, Lesson 5 · Downes v. Bidwell, and a word the Constitution never uses",
      "Not a State, Lesson 6 · Balzac, and the right that did not follow",
      "Not a State, Lesson 7 · The critics, by name, and the defense they answer",
    ],
  },
  {
    id: "civics.territorial-representation",
    claim:
      "Compares rights and representation among people living in states, territories and the federal District: non-voting Delegates and the Resident Commissioner, no Senate representation at all, and presidential electors only for the District under the Twenty-Third Amendment.",
    courseSlugs: ["territories-and-representation"],
    lessons: [
      "Not a State, Lesson 13 · A seat without a vote",
      "Not a State, Lesson 14 · No electors, and the amendment that made one exception",
      "Not a State, Lesson 15 · The District is different, and the difference cuts both ways",
    ],
  },
  {
    id: "civics.citizenship-limited-and-expanded",
    claim:
      "Traces how the United States has limited and expanded citizenship over time by statute and by amendment, including the national-but-not-citizen status of people born in American Samoa and the litigation over it.",
    courseSlugs: ["territories-and-representation"],
    lessons: [
      "Not a State, Lesson 3 · How each one arrived",
      "Not a State, Lesson 9 · Nationals, but not citizens",
      "Not a State, Lesson 10 · Fitisemanu, and who stood on which side",
      "Not a State, Lesson 11 · Fa'a Samoa, and a choice nobody else gets to make",
    ],
  },
  {
    id: "civics.federalism-why-split-power",
    claim: "Teaches federalism and why power is divided, with the founding cases.",
    courseSlugs: ["state-vs-federal"],
    lessons: ["State vs Federal Power, Lesson 1 · What is federalism, and why split power at all?"],
  },
  {
    id: "civics.in-three-branches",
    claim: "Teaches Indiana's three branches, including its deliberately weak governor.",
    courseSlugs: ["state-civics-in"],
    lessons: ["Indiana Civics, Lesson 2 · The three branches, and Indiana's deliberately weak governor"],
  },
  {
    id: "civics.three-branches-federal",
    claim: "Teaches the purpose of government and the three federal branches.",
    courseSlugs: ["us-civics-101"],
    lessons: ["US Civics 101, Lesson 1 · Purpose of government and the three branches"],
  },
  {
    id: "civics.federal-articles-i-iii",
    claim: "Teaches Articles I-III and the branch relationships they create.",
    courseSlugs: ["us-constitution-101"],
    lessons: ["US Constitution 101, Lessons 3-6 · Articles I-III and checks & balances"],
  },
  {
    id: "civics.federal-bill-process",
    claim: "Teaches the complete federal lawmaking process, committees through veto override.",
    courseSlugs: ["how-a-bill-becomes-law", "us-civics-101"],
    lessons: [
      "How a Bill Becomes Law (Federal) · the whole course, introduction to public law",
      "US Civics 101, Lesson 3 · How a bill becomes a law",
    ],
  },
  {
    id: "civics.in-bill-process",
    claim: "Teaches how a bill becomes an Indiana law in the General Assembly.",
    courseSlugs: ["state-civics-in"],
    lessons: ["Indiana Civics, Lesson 4 · How a bill becomes an Indiana law"],
  },
  {
    id: "civics.article-v-amendment",
    claim: "Teaches Article V amendment procedure and why the federal bar is so high.",
    courseSlugs: ["us-constitution-101"],
    lessons: ["US Constitution 101, Lesson 9 · Changing the Constitution: Article V and key later amendments"],
  },
  {
    id: "civics.in-constitution-amendment",
    claim: "Teaches who may propose Indiana constitutional amendments (the General Assembly only; no citizen initiative).",
    courseSlugs: ["state-civics-in"],
    lessons: [
      "Indiana Civics, Lesson 1 · Indiana's constitution: the 1851 rulebook",
      "Indiana Civics, Lesson 6 · Elections in Indiana (no statewide citizen initiative)",
    ],
  },
  {
    id: "civics.federal-judiciary-structure",
    claim: "Teaches the federal judiciary's structure, independence, and the checks on it.",
    courseSlugs: ["supreme-court-judicial-branch"],
    lessons: [
      "The Supreme Court & the Judicial Branch, Lesson 1 · The federal judiciary: from district courts to the Supreme Court",
      "The Supreme Court & the Judicial Branch, Lesson 7 · Checks on the Court",
    ],
  },
  {
    id: "civics.scotus-nomination-confirmation",
    claim: "Teaches how federal judges and Supreme Court justices are nominated and confirmed: Article II advice-and-consent, the Judiciary Committee, and the simple-majority rule after 2013/2017.",
    courseSlugs: ["supreme-court-judicial-branch"],
    lessons: [
      "The Supreme Court & the Judicial Branch, Lesson 2 · How a judge gets there: nomination and confirmation",
    ],
  },
  {
    id: "civics.judicial-review-marbury",
    claim: "Teaches judicial review by name, through Marbury v. Madison.",
    courseSlugs: ["us-civics-101"],
    lessons: ["US Civics 101, Lesson 4 · The courts and judicial review (Marbury v. Madison)"],
  },
  {
    id: "civics.in-courts-merit-selection",
    claim: "Teaches Indiana's merit-selection-plus-retention court design.",
    courseSlugs: ["state-civics-in"],
    lessons: ["Indiana Civics, Lesson 3 · Indiana's courts: merit selection + retention"],
  },
  {
    id: "civics.election-mechanics",
    claim: "Teaches election law and systems: registration, primaries, voting methods, counting and certifying.",
    courseSlugs: ["voting-elections-101"],
    lessons: [
      "Voting & Elections 101, Lessons 1-3 · registration, primaries and caucuses, how you vote",
      "Voting & Elections 101, Lesson 7 · Counting, canvassing, and certifying the vote",
      "Voting & Elections 101, Lesson 8 · Verify your own registration and rules",
    ],
  },
  {
    id: "civics.in-election-law",
    claim: "Teaches Indiana's election specifics: photo ID (Crawford), excuse-required mail voting.",
    courseSlugs: ["state-civics-in"],
    lessons: ["Indiana Civics, Lesson 6 · Elections in Indiana: strict photo ID, excuse-required mail voting"],
  },
  {
    id: "civics.electoral-college",
    claim: "Teaches the Electoral College's mechanics AND its original purpose and modern relevance.",
    courseSlugs: ["voting-elections-101"],
    lessons: [
      "Voting & Elections 101, Lesson 4 · The Electoral College: how it works",
      "Voting & Elections 101, Lesson 5 · Why the Electoral College exists",
    ],
  },
  {
    id: "civics.in-local-government",
    claim: "Teaches Indiana's local government as Indiana's: 92 counties, 1,000+ townships.",
    courseSlugs: ["state-civics-in"],
    lessons: [
      "Indiana Civics, Lesson 5 · Local government in Indiana: 92 counties and 1,000+ townships",
      "Indiana Civics, Lesson 8 · Get involved where you live in Indiana",
    ],
  },
  {
    id: "civics.local-government-layers",
    claim: "Teaches what local government handles, why it varies, and the special districts people forget.",
    courseSlugs: ["us-state-local-government"],
    lessons: [
      "US, State & Local Government, Lesson 5 · What LOCAL government handles (and why it VARIES)",
      "US, State & Local Government, Lesson 7 · The governments you forget: special districts & boards",
    ],
  },
  {
    id: "civics.us-citizenship-law",
    claim: "Teaches the legal meaning of U.S. citizenship: the 14th Amendment, jus soli, naturalization eligibility.",
    courseSlugs: ["citizenship-naturalization"],
    lessons: [
      "Citizenship & Naturalization Basics, Lesson 1 · Who is a U.S. citizen? Birthright and the 14th Amendment",
      "Citizenship & Naturalization Basics, Lesson 3 · Becoming a citizen: naturalization eligibility",
    ],
  },
  {
    id: "civics.citizenship-responsibilities",
    claim: "Teaches the rights and responsibilities of citizenship.",
    courseSlugs: ["citizenship-naturalization"],
    lessons: ["Citizenship & Naturalization Basics, Lesson 7 · Rights and responsibilities of citizenship"],
  },
  {
    id: "civics.jury-service",
    claim: "Teaches jury service end to end, as the citizen's side of the court system.",
    courseSlugs: ["jury-duty-courts"],
    lessons: ["Jury Duty & the Courts · the whole course (the citizen's side of the court system)"],
  },
  {
    id: "civics.voter-registration",
    claim: "Teaches registering to vote as a practiced responsibility.",
    courseSlugs: ["voting-elections-101"],
    lessons: ["Voting & Elections 101, Lesson 1 · Registering to vote"],
  },
  {
    id: "rights.landmark-cases",
    claim: "Teaches the landmark rights cases as rules a student can apply: Tinker, Brandenburg, Mapp, Terry, T.L.O., Riley, Carpenter.",
    courseSlugs: ["know-your-rights"],
    lessons: [
      "Know Your Rights, Lessons 2-5 · speech, religion, press, assembly, including at school and online",
      "Know Your Rights, Lessons 6-8 · the 4th Amendment: searches, stops, and your digital life",
    ],
  },
  {
    id: "rights.scotus-precedent",
    claim: "Teaches how Supreme Court precedent works and expands rights over time.",
    courseSlugs: ["supreme-court-judicial-branch"],
    lessons: [
      "The Supreme Court & the Judicial Branch, Lesson 5 · Writing the opinion: majority, concurrence, dissent, and precedent",
    ],
  },
  {
    id: "rights.limits-on-rights",
    claim: "Teaches when government may constitutionally limit rights, and why: time-place-manner, incitement, school speech, reasonable suspicion.",
    courseSlugs: ["know-your-rights"],
    lessons: [
      "Know Your Rights, Lesson 2 · Freedom of speech: what's protected, and what isn't",
      "Know Your Rights, Lesson 5 · Speech and religion at school, and online",
      "Know Your Rights, Lesson 7 · Police stops, reasonable suspicion, and your privacy",
    ],
  },
  {
    id: "civics.campaign-help",
    claim: "Teaches supporting a campaign lawfully: volunteering, donating, canvassing, the guardrails.",
    courseSlugs: ["help-a-campaign"],
    lessons: [
      "How to Help a Campaign · the whole course (volunteering, donating, canvassing, with the legal guardrails)",
    ],
  },
  {
    id: "civics.ballot-measures-local-causes",
    claim: "Teaches helping ballot measures and local causes.",
    courseSlugs: ["help-a-campaign"],
    lessons: ["How to Help a Campaign, Lesson 10 · Helping ballot measures and local causes"],
  },
  {
    id: "civics.show-up-every-level",
    claim: "Teaches where and how to be heard at every level of government.",
    courseSlugs: ["us-state-local-government"],
    lessons: ["US, State & Local Government, Lesson 8 · Where to show up and be heard, at every level"],
  },
  {
    id: "civics.track-a-bill",
    claim: "Teaches tracking a live bill and making your voice heard on it.",
    courseSlugs: ["how-a-bill-becomes-law"],
    lessons: ["How a Bill Becomes Law, Lesson 8 · Tracking a bill and making your voice heard"],
  },
  {
    id: "civics.in-get-involved",
    claim: "Teaches getting involved where you live, Indiana edition.",
    courseSlugs: ["state-civics-in"],
    lessons: ["Indiana Civics, Lesson 8 · Get involved where you live in Indiana"],
  },
  {
    id: "civics.run-for-office",
    claim: "Teaches running for office: eligibility, ballot access, money rules, and after Election Day.",
    courseSlugs: ["how-to-run-for-office"],
    lessons: [
      "How to Run for Office · the whole course (eligibility, ballot access, money rules, and after Election Day)",
    ],
  },

  // ── State civics: Arizona (state-civics-az was written FROM Arizona's own sources) ──
  {
    id: "civics.az-constitution-direct-democracy",
    claim: "Teaches Arizona's 1912 constitution and its strong direct democracy: initiative, referendum, and recall.",
    courseSlugs: ["state-civics-az"],
    lessons: [
      "Arizona Civics, Lesson 1 · Arizona's constitution and its strong direct democracy",
      "Arizona Civics, Lesson 4 · How voters make law directly (the initiative route)",
      "Arizona Civics, Lesson 6 · The Voter Protection Act (Prop 105, 1998)",
    ],
  },
  {
    id: "civics.az-three-branches",
    claim: "Teaches Arizona's three branches: 30 shared districts (one senator, two representatives each), the two-thirds veto override, and the Prop 131 Lieutenant Governor transition.",
    courseSlugs: ["state-civics-az"],
    lessons: [
      "Arizona Civics, Lesson 2 · The three branches of Arizona government",
      "Arizona Civics, Lesson 7 · The Lieutenant Governor: a change in progress (Prop 131, 2022)",
    ],
  },
  {
    id: "civics.az-courts-county-size",
    claim: "Teaches Arizona's split judicial selection: merit selection plus retention in large counties, elected judges in small ones.",
    courseSlugs: ["state-civics-az"],
    lessons: ["Arizona Civics, Lesson 3 · Arizona's courts: merit selection depends on county size"],
  },
  {
    id: "civics.az-bill-process",
    claim: "Teaches how a bill becomes an Arizona law, and the voter initiative as Arizona's second lawmaking route.",
    courseSlugs: ["state-civics-az"],
    lessons: [
      "Arizona Civics, Lesson 4 · How a bill becomes an Arizona law (and how voters do it directly)",
    ],
  },
  {
    id: "civics.az-local-government",
    claim: "Teaches Arizona local government as Arizona's: 15 counties under elected Boards of Supervisors, cities and towns, no townships.",
    courseSlugs: ["state-civics-az"],
    lessons: [
      "Arizona Civics, Lesson 5 · Local government in Arizona: 15 counties, no townships",
      "Arizona Civics, Lesson 8 · Get involved where you live in Arizona (county and city/town)",
    ],
  },
  {
    id: "civics.az-election-law",
    claim: "Teaches Arizona's election specifics: the Active Early Voting List and the Voter Protection Act (Prop 105, 1998).",
    courseSlugs: ["state-civics-az"],
    lessons: [
      "Arizona Civics, Lesson 6 · Elections in Arizona: early voting and the Voter Protection Act",
    ],
  },
  {
    id: "civics.az-get-involved",
    claim: "Teaches getting involved where you live, Arizona edition, including the direct-democracy tools.",
    courseSlugs: ["state-civics-az"],
    lessons: ["Arizona Civics, Lesson 8 · Get involved where you live in Arizona"],
  },

  // ── State civics: Arkansas (state-civics-ar was written FROM Arkansas's own sources) ──
  // NOTE: Arkansas's 2022 Civics and U.S. Government standards are overwhelmingly FEDERAL.
  // The flagship's Arkansas-structure lessons (the 1874 constitution, the seven elected
  // executives, the nonpartisan elected Supreme Court) have no Arkansas standard to cite, so
  // they carry no claim here — data/ar.ts publishes that gap in its notClaimed list.
  {
    id: "civics.ar-bill-process",
    claim: "Teaches how a bill becomes an Arkansas law in the General Assembly, and the Amendment 7 petition route beside it.",
    courseSlugs: ["state-civics-ar"],
    lessons: ["Arkansas Civics, Lesson 4 · How a bill becomes an Arkansas law"],
  },
  {
    id: "civics.ar-local-government",
    claim: "Teaches Arkansas local government as Arkansas's: 75 counties run by a county judge and a quorum court of JPs, no townships.",
    courseSlugs: ["state-civics-ar"],
    lessons: [
      "Arkansas Civics, Lesson 5 · Local government in Arkansas: 75 counties, quorum courts, no townships",
      "Arkansas Civics, Lesson 8 · Get involved where you live in Arkansas (quorum court and city council)",
    ],
  },
  {
    id: "civics.ar-election-law",
    claim: "Teaches Arkansas's election specifics: photo ID, no-excuse early voting but excuse-required mail voting, and the 30-day registration deadline.",
    courseSlugs: ["state-civics-ar"],
    lessons: ["Arkansas Civics, Lesson 6 · Elections in Arkansas: ID, early voting, and a 30-day deadline"],
  },
  {
    id: "civics.ar-initiative-flux",
    claim: "Teaches Amendment 7's initiative and referendum, and that Arkansas's petition rules were recently tightened and remain in flux.",
    courseSlugs: ["state-civics-ar"],
    lessons: [
      "Arkansas Civics, Lesson 7 · The citizen initiative: recently tightened & in flux (flagged)",
    ],
  },
  {
    id: "civics.ar-get-involved",
    claim: "Teaches getting involved where you live, Arkansas edition.",
    courseSlugs: ["state-civics-ar"],
    lessons: ["Arkansas Civics, Lesson 8 · Get involved where you live in Arkansas"],
  },

  // ── State civics: California (state-civics-ca was written FROM California's own sources) ──
  // NOTE: like Arkansas, California's Grade 12 Principles of American Democracy standards are
  // overwhelmingly FEDERAL. The flagship's structure lessons (the plural executive, the 120-seat
  // Legislature, the top-two primary, AB 37's universal mail ballots) have no California standard
  // to cite, so they carry no claim here — data/ca.ts publishes that gap in its notClaimed list.
  // California's standards reach state government only through the comparative 12.7 lens
  // (lawmaking, courts, local responsibilities) and direct democracy through 12.6.5.
  {
    id: "civics.ca-constitution-direct-democracy",
    claim: "Teaches California's 1879 constitution and its Article II direct democracy, the initiative, referendum, and recall added in 1911, in working detail, including the turnout-dependent signature thresholds.",
    courseSlugs: ["state-civics-ca"],
    lessons: [
      "California Civics, Lesson 1 · California's constitution: the 1879 rulebook and direct democracy",
      "California Civics, Lesson 6 · Elections in California (the citizen initiative and its thresholds)",
      "California Civics, Lesson 7 · Direct democracy in depth: initiative, referendum, recall",
    ],
  },
  {
    id: "civics.ca-courts",
    claim: "Teaches California's appoint-confirm-retain selection for appellate justices (Governor, Commission on Judicial Appointments, yes/no retention elections) and the three-tier court system with Superior Courts in all 58 counties.",
    courseSlugs: ["state-civics-ca"],
    lessons: ["California Civics, Lesson 3 · California's courts: appoint, confirm, then retention"],
  },
  {
    id: "civics.ca-bill-process",
    claim: "Teaches how a bill becomes a California law: the committee filter, the two-thirds veto override, and the Governor's line-item veto on appropriations.",
    courseSlugs: ["state-civics-ca"],
    lessons: ["California Civics, Lesson 4 · How a bill becomes a California law"],
  },
  {
    id: "civics.ca-local-government",
    claim: "Teaches California local government as California's: 58 counties under elected Boards of Supervisors, charter versus general-law cities (home rule), thousands of special districts, and no townships.",
    courseSlugs: ["state-civics-ca"],
    lessons: [
      "California Civics, Lesson 5 · Local government in California: 58 counties, charter cities, NO townships",
      "California Civics, Lesson 8 · Get involved where you live in California (county, city, special district)",
    ],
  },
  {
    id: "civics.ca-election-law",
    claim: "Teaches California's election specifics: automatic (Motor Voter) and same-day registration, a mail ballot for every active voter (AB 37, 2021), and the top-two primary (Prop 14, 2010).",
    courseSlugs: ["state-civics-ca"],
    lessons: [
      "California Civics, Lesson 6 · Elections in California: automatic & same-day registration, mail ballots for all",
    ],
  },
  {
    id: "civics.ca-get-involved",
    claim: "Teaches getting involved where you live, California edition, including the direct-democracy tools.",
    courseSlugs: ["state-civics-ca"],
    lessons: ["California Civics, Lesson 8 · Get involved where you live in California"],
  },

  // ── State civics: New York (state-civics-ny was written FROM New York's own sources) ──
  // NOTE: like California, New York's Grade 12 Participation in Government framework is largely
  // FEDERAL. The flagship's structure lessons (the inverted court NAMES — "Supreme Court" is the
  // trial court — the plural executive, the 62 counties with New York City's five borough-counties,
  // the automatic 20-year constitutional-convention question, and the absence of a statewide
  // citizen initiative) have no New York Social Studies code to cite, so they carry no claim here —
  // data/ny.ts publishes that gap in its notClaimed list. New York's framework reaches state
  // government through 12.G1b/12.G1c (state constitutions and checks and balances "at all levels"),
  // 12.G4d (which names New York's party system explicitly), and the public-policy standards.
  {
    id: "civics.ny-constitution-amendment",
    claim: "Teaches New York's 1894 constitution and its demanding amendment path (Article XIX: passage by two successive, separately-elected Legislatures then a voter referendum), the automatic 20-year constitutional-convention question, and the absence of any statewide citizen initiative.",
    courseSlugs: ["state-civics-ny"],
    lessons: [
      "New York Civics, Lesson 1 · New York's constitution: the 1894 rulebook (Article XIX amendment path and the 20-year convention question)",
      "New York Civics, Lesson 6 · Elections in New York (no statewide citizen initiative)",
    ],
  },
  {
    id: "civics.ny-three-branches",
    claim: "Teaches New York's three branches as New York's: a 150-member Assembly and 63-member Senate, and a plural executive whose Attorney General and Comptroller are elected separately from the Governor.",
    courseSlugs: ["state-civics-ny"],
    lessons: ["New York Civics, Lesson 2 · The three branches, and New York's plural executive"],
  },
  {
    id: "civics.ny-courts",
    claim: "Teaches New York's inverted court names (the “Supreme Court” is the trial court; the “Court of Appeals” is the highest court) and the appointment of Court of Appeals judges by the Governor from the Commission on Judicial Nomination's list, with State Senate confirmation.",
    courseSlugs: ["state-civics-ny"],
    lessons: ["New York Civics, Lesson 3 · New York's courts: the inverted-names gotcha"],
  },
  {
    id: "civics.ny-bill-process",
    claim: "Teaches how a bill becomes a New York law: the committee filter, the two-thirds veto override, and New York's unusually powerful executive budget.",
    courseSlugs: ["state-civics-ny"],
    lessons: ["New York Civics, Lesson 4 · How a bill becomes a New York law"],
  },
  {
    id: "civics.ny-local-government",
    claim: "Teaches New York local government as New York's: 62 counties (five of them the boroughs of New York City), strong home rule, and cities, towns, villages, and special districts.",
    courseSlugs: ["state-civics-ny"],
    lessons: [
      "New York Civics, Lesson 5 · Local government in New York: 62 counties and strong home rule",
      "New York Civics, Lesson 8 · Get involved where you live in New York",
    ],
  },
  {
    id: "civics.ny-elections",
    claim: "Teaches New York's election specifics: early in-person voting, no-excuse early mail voting (Early Mail Voter Act, in effect for 2024) alongside excuse-required absentee ballots, closed party primaries, and no statewide citizen initiative.",
    courseSlugs: ["state-civics-ny"],
    lessons: [
      "New York Civics, Lesson 6 · Elections in New York: early voting, closed primaries, no initiative",
      "New York Civics, Lesson 7 · Two New York rules that recently changed (no-excuse early mail voting; the Governor/Lieutenant-Governor joint ticket)",
    ],
  },
  {
    id: "civics.ny-get-involved",
    claim: "Teaches getting involved where you live, New York edition, state legislators, county/city/town/village boards, and the statewide ballot proposals including the 20-year convention question.",
    courseSlugs: ["state-civics-ny"],
    lessons: ["New York Civics, Lesson 8 · Get involved where you live in New York"],
  },

  // ── State civics: Pennsylvania (state-civics-pa was written FROM Pennsylvania's own sources) ──
  // NOTE: Pennsylvania's 2009 Civics and Government standards reach the Commonwealth's own
  // government better than most — 5.1.12.D and 5.1.12.E explicitly name the "Pennsylvania
  // Constitution" — so the flagship's constitution and rights lessons have a genuine code. But the
  // rest of its distinctive structure (the nation's largest full-time legislature, the elected-
  // then-retained judiciary, the 67 counties with an ACTIVE township layer Pennsylvania does not
  // abolish, and Act 77 no-excuse mail voting) has no Pennsylvania-specific code — data/pa.ts
  // publishes that gap in its notClaimed list.
  {
    id: "civics.pa-constitution",
    claim: "Teaches Pennsylvania's 1968 constitution and its two-consecutive-sessions amendment path with no citizen initiative, and its strong Article I Declaration of Rights (which in places protects more than the federal Bill of Rights, including the Environmental Rights Amendment).",
    courseSlugs: ["state-civics-pa"],
    lessons: [
      "Pennsylvania Civics, Lesson 1 · Pennsylvania's constitution: the 1968 rulebook and a two-session amendment path (Article XI; the Declaration of Rights)",
    ],
  },
  {
    id: "civics.pa-three-branches",
    claim: "Teaches Pennsylvania's three branches as Pennsylvania's: a 203-member House and 50-member Senate (the largest full-time state legislature in the nation), the elected-then-retained judiciary (Superior and Commonwealth intermediate courts), and a partly-plural executive (joint-ticket Governor/Lieutenant Governor; separately elected Attorney General, Auditor General, and Treasurer).",
    courseSlugs: ["state-civics-pa"],
    lessons: [
      "Pennsylvania Civics, Lesson 2 · The three branches: the joint-ticket Governor and the biggest legislature in the nation",
      "Pennsylvania Civics, Lesson 3 · Pennsylvania's courts: elected, then retained",
    ],
  },
  {
    id: "civics.pa-elections",
    claim: "Teaches Pennsylvania's election specifics: Act 77 no-excuse mail-in voting (struck down then upheld in McLinko, 2022), closed primaries, voter ID for first-time voters, a 15-day registration deadline with no same-day registration, and no citizen initiative.",
    courseSlugs: ["state-civics-pa"],
    lessons: [
      "Pennsylvania Civics, Lesson 6 · Elections in Pennsylvania: Act 77 mail-in voting, closed primaries, voter ID",
    ],
  },
  {
    id: "civics.pa-get-involved",
    claim: "Teaches getting involved where you live, Pennsylvania edition, legislators, and especially the township supervisors, borough or city council, and county commissioners, because Pennsylvania has no citizen initiative.",
    courseSlugs: ["state-civics-pa"],
    lessons: ["Pennsylvania Civics, Lesson 7 · Get involved where you live in Pennsylvania"],
  },
  // ── State civics: Texas (state-civics-tx was written FROM Texas's own sources) ──
  // NOTE: Texas's high-school civics anchor is the United States Government course (§113.44),
  // whose standards are overwhelmingly about the FEDERAL system. Two of them, however, name state
  // and local government explicitly — (d)(7)(H) "compare the structures, functions, and processes
  // of national, state, and local governments" and (d)(9)(A) filling elected and appointed offices
  // at the local, state, and national levels — so unlike Arkansas and California, the Texas
  // flagship's Texas-structure lessons DO have a home, mapped there as partial. Texas's dedicated
  // state-government instruction lives in Grade 7 Texas History (§113.20, middle school), which we
  // have not fetched this pass; data/tx.ts publishes that gap in its notClaimed list.
  {
    id: "civics.tx-state-structure",
    claim: "Teaches Texas's long, much-amended 1876 constitution; its distinctive plural executive (a deliberately limited governor sharing power with a separately-elected Lieutenant Governor, Attorney General, Comptroller, Land Commissioner, and Agriculture Commissioner); a part-time legislature meeting only in odd-numbered years (a 150-member House and a 31-member Senate); and how a bill becomes a Texas law, including the two-thirds veto override.",
    courseSlugs: ["state-civics-tx"],
    lessons: [
      "Texas Civics, Lesson 1 · Texas's constitution: the long, much-amended 1876 rulebook",
      "Texas Civics, Lesson 2 · The three branches and Texas's plural executive",
      "Texas Civics, Lesson 4 · How a bill becomes a Texas law and the biennial session",
    ],
  },
  {
    id: "civics.tx-courts-elected",
    claim: "Teaches Texas's bifurcated high courts (a Supreme Court for civil cases and a Court of Criminal Appeals for criminal cases) and its partisan election of judges to six-year terms.",
    courseSlugs: ["state-civics-tx"],
    lessons: ["Texas Civics, Lesson 3 · Texas's courts: two high courts, partisan-elected judges"],
  },
  {
    id: "civics.tx-local-government",
    claim: "Teaches Texas local government as Texas's: 254 counties (the most of any state) run by a commissioners court, no townships, and home-rule versus general-law cities.",
    courseSlugs: ["state-civics-tx"],
    lessons: [
      "Texas Civics, Lesson 5 · Local government in Texas: 254 counties, no townships",
      "Texas Civics, Lesson 7 · Get involved where you live in Texas",
    ],
  },
  {
    id: "civics.tx-elections",
    claim: "Teaches Texas's election specifics: strict photo voter ID with a Reasonable Impediment Declaration fallback, no same-day registration (a ~30-day deadline), and no statewide citizen initiative.",
    courseSlugs: ["state-civics-tx"],
    lessons: [
      "Texas Civics, Lesson 6 · Elections in Texas: strict photo ID, no same-day registration, no initiative",
    ],
  },
  {
    id: "civics.tx-get-involved",
    claim: "Teaches getting involved where you live, Texas edition, mindful of the biennial legislative clock and the absence of a statewide citizen initiative.",
    courseSlugs: ["state-civics-tx"],
    lessons: ["Texas Civics, Lesson 7 · Get involved where you live in Texas"],
  },

  // ── State civics: Florida (state-civics-fl was written FROM Florida's own sources) ──
  // NOTE: Florida's high-school civics anchor is the United States Government course, which uses
  // the SS.912.CG (Civics & Government) benchmarks. Like Texas's, they are overwhelmingly about
  // the FEDERAL system; three name state and local government explicitly — CG.3.15 (how citizens
  // are affected by local, state, and national governments), CG.3.10 (levels and responsibilities
  // of state and federal courts), and CG.2.9 (elections at the state and national levels) — and
  // that is where the Florida flagship is mapped, as partial. Florida's dedicated state-and-local
  // civics is concentrated in Grade 7 Civics (SS.7.CG, middle school), not fetched this pass;
  // data/fl.ts publishes that in its notClaimed list.
  {
    id: "civics.fl-state-structure",
    claim: "Teaches Florida's 1968-revision constitution and its many amendment paths (including the once-every-20-years Constitution Revision Commission that places proposals directly on the ballot, and the 60% supermajority added in 2006); its plural executive (a Governor plus a separately-elected Cabinet, Attorney General, Chief Financial Officer, and Commissioner of Agriculture); a 120-member House and a 40-member Senate; and how a bill becomes a Florida law in a 60-day session, with a two-thirds veto override.",
    courseSlugs: ["state-civics-fl"],
    lessons: [
      "Florida Civics, Lesson 1 · Florida's constitution: the 1968 rewrite and its many amendment paths",
      "Florida Civics, Lesson 2 · The Constitution Revision Commission: Florida's once-in-20-years wildcard",
      "Florida Civics, Lesson 3 · The three branches, and Florida's plural executive (Governor + Cabinet)",
      "Florida Civics, Lesson 5 · How a bill becomes a Florida law",
    ],
  },
  {
    id: "civics.fl-courts",
    claim: "Teaches Florida's split judicial selection: merit selection plus yes/no retention votes for the Supreme Court and District Courts of Appeal, and nonpartisan contested elections for circuit and county (trial) judges.",
    courseSlugs: ["state-civics-fl"],
    lessons: ["Florida Civics, Lesson 4 · Florida's courts: merit selection + retention for the top courts"],
  },
  {
    id: "civics.fl-local-government",
    claim: "Teaches Florida local government as Florida's: 67 counties split into charter (broad home rule) and non-charter counties, municipalities (city/town/village), and no townships.",
    courseSlugs: ["state-civics-fl"],
    lessons: [
      "Florida Civics, Lesson 6 · Local government in Florida: 67 counties, charter vs. non-charter, and NO townships",
      "Florida Civics, Lesson 9 · Get involved where you live in Florida",
    ],
  },
  {
    id: "civics.fl-elections",
    claim: "Teaches Florida's election specifics: closed primaries (with the universal-primary exception), voter ID, vote-by-mail rules tightened by SB 90 (2021) and SB 524 (2022), a 29-day registration deadline, and the citizen initiative (about 8% of the last presidential vote spread across half the congressional districts, Florida Supreme Court review, then 60% at the polls).",
    courseSlugs: ["state-civics-fl"],
    lessons: [
      "Florida Civics, Lesson 7 · Elections in Florida: closed primaries, voter ID, and recently tightened mail voting",
      "Florida Civics, Lesson 8 · The citizen initiative: putting an amendment on the ballot yourself",
    ],
  },
  {
    id: "civics.fl-get-involved",
    claim: "Teaches getting involved where you live, Florida edition, the Legislature's 60-day session, the ballot (initiatives and amendments), and county and municipal government.",
    courseSlugs: ["state-civics-fl"],
    lessons: ["Florida Civics, Lesson 9 · Get involved where you live in Florida"],
  },

  // ── State civics: Ohio (state-civics-oh was written FROM Ohio's own sources) ──
  // NOTE: unlike Arkansas and California, Ohio's high-school AMERICAN GOVERNMENT standards NAME
  // Ohio's own government explicitly — Content Statement 16 ("the Ohio Constitution ... was changed
  // in 1851") and Content Statement 17 (individuals assist state and local governments) — so the
  // Ohio flagship's structure lessons have a genuine 1:1 home, mapped as full. Ohio's high-school
  // science standards, by contrast, gave the climate/resource content NO home (Ohio publishes its
  // high-school science courses as bare topic outlines, not citable content statements — see
  // data/oh.ts notClaimed), so that content maps to Ohio social studies instead.
  {
    id: "civics.oh-constitution-direct-democracy",
    claim: "Teaches Ohio's 1851 constitution and the strong direct democracy its 1912 amendments added, the citizen initiative and referendum, with a citizen constitutional amendment still passing on a simple majority after voters rejected the 2023 Issue 1 attempt to raise the bar to 60%.",
    courseSlugs: ["state-civics-oh"],
    lessons: [
      "Ohio Civics, Lesson 1 · Ohio's constitution: the 1851 rulebook and its 1912 makeover (the initiative and referendum)",
      "Ohio Civics, Lesson 6 · Elections in Ohio (the citizen initiative/referendum and the failed 2023 Issue 1)",
      "Ohio Civics, Lesson 7 · Four Ohio rules that recently changed (the simple-majority amendment bar survived)",
    ],
  },
  {
    id: "civics.oh-three-branches",
    claim: "Teaches Ohio's three branches: a 99-member House and 33-member Senate, and a plural executive whose Governor and Lieutenant Governor run on a joint ticket while the Attorney General, Secretary of State, Auditor, and Treasurer are elected separately.",
    courseSlugs: ["state-civics-oh"],
    lessons: ["Ohio Civics, Lesson 2 · The three branches, and Ohio's plural executive"],
  },
  {
    id: "civics.oh-courts",
    claim: "Teaches Ohio's elected judiciary, Supreme Court and Court of Appeals judges chosen in popular elections, and the 2021 change (SB 80) that put party labels on the general-election ballot for the top courts starting in 2022.",
    courseSlugs: ["state-civics-oh"],
    lessons: ["Ohio Civics, Lesson 3 · Ohio's courts: elected judges, and a 2021 ballot change"],
  },
  {
    id: "civics.oh-bill-process",
    claim: "Teaches how a bill becomes an Ohio law, including Ohio's distinctive three-fifths (not two-thirds) veto override.",
    courseSlugs: ["state-civics-oh"],
    lessons: ["Ohio Civics, Lesson 4 · How a bill becomes an Ohio law: the 3/5 override"],
  },
  {
    id: "civics.oh-local-government",
    claim: "Teaches Ohio local government as Ohio's: 88 counties, strong municipal home rule (Article XVIII, 1912), an active township layer, and special districts.",
    courseSlugs: ["state-civics-oh"],
    lessons: [
      "Ohio Civics, Lesson 5 · Local government in Ohio: 88 counties, home rule, townships",
      "Ohio Civics, Lesson 8 · Get involved where you live in Ohio",
    ],
  },
  {
    id: "civics.oh-elections",
    claim: "Teaches Ohio's election specifics: photo voter ID since 2023 (HB 458), no-excuse early and absentee voting, a roughly 30-day registration deadline, and the citizen initiative/referendum, including the August 2023 Issue 1 that failed to raise the amendment bar to 60%.",
    courseSlugs: ["state-civics-oh"],
    lessons: [
      "Ohio Civics, Lesson 6 · Elections in Ohio: photo ID (2023), early voting, and the ballot initiative",
      "Ohio Civics, Lesson 7 · Four Ohio rules that recently changed",
    ],
  },
  {
    id: "civics.oh-get-involved",
    claim: "Teaches getting involved where you live, Ohio edition, legislators and bill-tracking, the citizen initiative and referendum, county/city/village/township and special-district boards, and voting Ohio's now party-labeled judicial races.",
    courseSlugs: ["state-civics-oh"],
    lessons: ["Ohio Civics, Lesson 8 · Get involved where you live in Ohio"],
  },

  // ── State civics: Georgia (state-civics-ga was written FROM Georgia's own sources) ──
  // NOTE: like Ohio, Georgia's high-school American Government/Civics standards NAME Georgia's own
  // government — SSCG17 "the organization and powers of state and local government described in the
  // Georgia Constitution" — so the Georgia flagship's structure lessons have a genuine home. The
  // catch Georgia's own standard writes in: SSCG17e names "the initiative, referendum, and recall"
  // as citizen limitations on government, and the honest Georgia answer the flagship teaches is that
  // Georgia has NO statewide citizen initiative — change runs through the legislature, then the voters.
  {
    id: "civics.ga-constitution-no-initiative",
    claim: "Teaches Georgia's 1983 constitution and why Georgia has NO statewide citizen initiative, a constitutional amendment is proposed only by a two-thirds vote of each house of the General Assembly (or a constitutional convention) and then ratified by the voters, never by citizen petition.",
    courseSlugs: ["state-civics-ga"],
    lessons: [
      "Georgia Civics, Lesson 1 · Georgia's constitution: the 1983 rulebook, and no citizen initiative",
      "Georgia Civics, Lesson 7 · Why Georgia has no ballot initiative, and how change actually happens",
    ],
  },
  {
    id: "civics.ga-three-branches",
    claim: "Teaches Georgia's three branches: a 180-member House and 56-member Senate, and a plural executive whose Lieutenant Governor is elected independently of the Governor (can be from a different party) and presides over the State Senate, alongside a separately-elected Attorney General, Secretary of State, and several commissioners.",
    courseSlugs: ["state-civics-ga"],
    lessons: ["Georgia Civics, Lesson 2 · The three branches, and Georgia's plural executive"],
  },
  {
    id: "civics.ga-courts",
    claim: "Teaches Georgia's appellate courts, a nine-justice Supreme Court and a fifteen-judge Court of Appeals, chosen in NONPARTISAN statewide elections to six-year terms, with the Governor filling mid-term vacancies.",
    courseSlugs: ["state-civics-ga"],
    lessons: ["Georgia Civics, Lesson 3 · Georgia's courts: nonpartisan elections for the appellate bench"],
  },
  {
    id: "civics.ga-bill-process",
    claim: "Teaches how a bill becomes a Georgia law, including the constitutional-majority floor vote and the two-thirds veto override, and that a constitutional amendment skips the Governor's desk and goes straight to the voters.",
    courseSlugs: ["state-civics-ga"],
    lessons: ["Georgia Civics, Lesson 4 · How a bill becomes a Georgia law"],
  },
  {
    id: "civics.ga-local-government",
    claim: "Teaches Georgia local government as Georgia's: 159 counties (the second-most of any state, after Texas), home rule, consolidated city-county governments like Columbus-Muscogee and Athens-Clarke, and NO townships.",
    courseSlugs: ["state-civics-ga"],
    lessons: [
      "Georgia Civics, Lesson 5 · Local government in Georgia: 159 counties (2nd-most), home rule, NO townships",
      "Georgia Civics, Lesson 8 · Get involved where you live in Georgia",
    ],
  },
  {
    id: "civics.ga-elections",
    claim: "Teaches Georgia's election specifics: photo voter ID, in-person early (advance) voting, no-excuse absentee-by-mail with the SB 202 (2021) changes, and the distinctive majority-vote RUNOFF that sends the top two candidates to a second election when no one wins an outright majority.",
    courseSlugs: ["state-civics-ga"],
    lessons: [
      "Georgia Civics, Lesson 6 · Elections in Georgia: photo ID, early voting, absentee-by-mail, and the majority runoff",
    ],
  },
  {
    id: "civics.ga-get-involved",
    claim: "Teaches getting involved where you live, Georgia edition, because Georgia has no citizen initiative, persuading legislators is the key lever, alongside county commissions and city councils, the nonpartisan judicial races, and coming back to vote the runoff.",
    courseSlugs: ["state-civics-ga"],
    lessons: ["Georgia Civics, Lesson 8 · Get involved where you live in Georgia"],
  },
  // ── State civics: Illinois (state-civics-il was written FROM Illinois's own sources) ──
  // NOTE: Illinois's high-school Social Science Standards (2017) are DISCIPLINARY-CONCEPT
  // standards (SS.CV.1-10), not course benchmarks — they name "constitutions", "institutions",
  // "elections", and "participation" in the abstract rather than any state's structure. So the
  // Illinois flagship's Illinois-specific lessons map onto the civics-institution and
  // participation concept standards (SS.CV.1, SS.CV.2, SS.CV.3), honestly as partial where the
  // standard reaches past what one state's structure covers. See data/il.ts.
  {
    id: "civics.il-state-structure",
    claim: "Teaches Illinois's modern Constitution of 1970 (in effect July 1, 1971); its plural executive of six separately elected statewide officers, uniquely BOTH a Comptroller and a Treasurer, plus a Governor and Lieutenant Governor who since 2014 run on a joint ticket; a General Assembly of 118 representatives and 59 senators; and the Governor's amendatory and line-item vetoes with a three-fifths override.",
    courseSlugs: ["state-civics-il"],
    lessons: [
      "Illinois Civics, Lesson 1 · Illinois's modern Constitution of 1970",
      "Illinois Civics, Lesson 2 · Illinois's plural executive: six statewide officers",
      "Illinois Civics, Lesson 3 · The General Assembly and the partisan-elected Supreme Court",
    ],
  },
  {
    id: "civics.il-courts",
    claim: "Teaches Illinois's openly PARTISAN elected judiciary: a seven-justice Supreme Court elected from judicial districts (three from Cook County) to 10-year terms, then kept by a nonpartisan retention vote needing 60% to stay, with appellate and circuit judges elected the same way.",
    courseSlugs: ["state-civics-il"],
    lessons: ["Illinois Civics, Lesson 3 · The General Assembly and the partisan-elected Supreme Court"],
  },
  {
    id: "civics.il-initiative",
    claim: "Teaches Illinois's uniquely NARROW citizen initiative, usable only to amend the Legislative Article (the structure of the General Assembly), not ordinary laws or other amendments, and its model case, the 1980 Cutback Amendment that shrank the House from 177 to 118 and ended cumulative voting in multi-member districts.",
    courseSlugs: ["state-civics-il"],
    lessons: ["Illinois Civics, Lesson 4 · The limited citizen initiative and the 1980 Cutback Amendment"],
  },
  {
    id: "civics.il-home-rule",
    claim: "Teaches Illinois as one of the strongest HOME-RULE states, the deliberate opposite of Dillon's Rule, where units over 25,000 people are automatically home rule and start with broad power unless the state limits them, across 102 counties, including a home-rule Cook County, plus townships and among the most special districts of any state.",
    courseSlugs: ["state-civics-il"],
    lessons: ["Illinois Civics, Lesson 5 · Home rule and local government (the opposite of Dillon's Rule)"],
  },
  {
    id: "civics.il-elections",
    claim: "Teaches Illinois's expanded voter access, same-day (Election-Day) registration, automatic registration, no-excuse vote-by-mail with a permanent list, early voting, and online registration, administered locally by county clerks and some city election boards, with a standing flag to confirm current rules at elections.il.gov.",
    courseSlugs: ["state-civics-il"],
    lessons: ["Illinois Civics, Lesson 6 · Elections and how to take part"],
  },
  {
    id: "civics.il-get-involved",
    claim: "Teaches getting involved where you live, Illinois edition, registering and voting (even on Election Day), showing up at home-rule local meetings, contacting your Springfield legislators, using the state's one narrow initiative lever, and running for local office.",
    courseSlugs: ["state-civics-il"],
    lessons: ["Illinois Civics, Lesson 6 · Elections and how to take part"],
  },

  // ── State civics: Michigan (state-civics-mi was written FROM Michigan's own sources) ──
  // NOTE: Michigan's 2019 Social Studies Standards DO include a High School Civics course with a
  // dedicated "Structure and Functions of State, Local, and Tribal Governments" cluster (C3.2),
  // so unlike Illinois's abstract concept standards, the Michigan flagship's Michigan-structure
  // lessons have a genuine home: C3.2.3 (how state/local governments are organized) and C3.2.6
  // (referendums, initiatives, and recall) are near-1:1. See data/mi.ts.
  {
    id: "civics.mi-state-structure",
    claim: "Teaches Michigan's Constitution of 1963 (effective January 1, 1964); a Legislature of 38 senators (4-year terms) and 110 representatives (2-year terms) under the 12-year combined term limit of Proposal 1 of 2022; an executive of a Governor and joint-ticket Lieutenant Governor, a separately elected Secretary of State and Attorney General, and a Governor-appointed Treasurer; how a bill becomes a Michigan law; and the line-item veto with a two-thirds override.",
    courseSlugs: ["state-civics-mi"],
    lessons: [
      "Michigan Civics, Lesson 1 · Michigan's Constitution of 1963 and its direct democracy",
      "Michigan Civics, Lesson 2 · The three branches of Michigan government",
      "Michigan Civics, Lesson 4 · How a bill becomes a Michigan law",
    ],
  },
  {
    id: "civics.mi-courts",
    claim: "Teaches Michigan's distinctive judicial selection: a seven-justice Supreme Court elected to 8-year terms on a NONPARTISAN ballot, yet nominated by the political parties at their conventions, a 'partisan nomination, nonpartisan election' hybrid, with nonpartisan-ballot Court of Appeals and trial judges and gubernatorial appointment to fill mid-term vacancies.",
    courseSlugs: ["state-civics-mi"],
    lessons: ["Michigan Civics, Lesson 3 · How Michigan chooses its judges (the nonpartisan-ballot quirk)"],
  },
  {
    id: "civics.mi-redistricting",
    claim: "Teaches Michigan's Independent Citizens Redistricting Commission, created by Proposal 2 of 2018 to draw the state House, state Senate, and U.S. Congressional maps, a body of 13 randomly selected citizens (four Democratic, four Republican, five affiliated with neither) that excludes politicians and lobbyists and works in public, a national first that moved map-drawing out of the Legislature.",
    courseSlugs: ["state-civics-mi"],
    lessons: ["Michigan Civics, Lesson 5 · Redistricting: Michigan's Independent Citizens Redistricting Commission"],
  },
  {
    id: "civics.mi-direct-democracy",
    claim: "Teaches Michigan's strong direct democracy, the constitutional initiative (including the quirk that a citizen 'initiated law' goes to the Legislature first, which may enact it as written before it would reach the ballot), the referendum to reject a statute, and the recall of most elected officials, as tools that make the voters themselves a lawmaking body.",
    courseSlugs: ["state-civics-mi"],
    lessons: [
      "Michigan Civics, Lesson 1 · Michigan's Constitution of 1963 and its direct democracy",
      "Michigan Civics, Lesson 4 · How a bill becomes a Michigan law",
      "Michigan Civics, Lesson 8 · How to take part where you live",
    ],
  },
  {
    id: "civics.mi-elections",
    claim: "Teaches Michigan's voter-approved election access: no-reason absentee voting and automatic and same-day registration (Proposal 3 of 2018), and nine days of early in-person voting, state-funded absentee postage, secure drop boxes, and a photo-ID-or-affidavit rule (Proposal 2 of 2022), run by more than 1,500 local city and township clerks, with a standing flag to confirm current rules at michigan.gov/sos.",
    courseSlugs: ["state-civics-mi"],
    lessons: ["Michigan Civics, Lesson 6 · Elections and voting in Michigan"],
  },
  {
    id: "civics.mi-local-government",
    claim: "Teaches Michigan local government as Michigan's: 83 counties run by an elected Board of Commissioners with separately elected sheriff, clerk, treasurer, prosecutor, and register of deeds; strong general-law and charter townships governing every area outside a city; home-rule cities under the Home Rule City Act of 1909; villages; and special and school districts.",
    courseSlugs: ["state-civics-mi"],
    lessons: ["Michigan Civics, Lesson 7 · Local government: counties, cities, villages, and townships"],
  },
  {
    id: "civics.mi-get-involved",
    claim: "Teaches getting involved where you live, Michigan edition, registering and voting with the state's full menu of options, contacting your legislators while bills are in committee, showing up at local boards, using citizen initiative/referendum/recall petitions, applying to serve on boards (including the redistricting commission), and running for local office.",
    courseSlugs: ["state-civics-mi"],
    lessons: ["Michigan Civics, Lesson 8 · How to take part where you live"],
  },
  // ── State civics: North Carolina (state-civics-nc was written FROM North Carolina's own sources) ──
  // NOTE: North Carolina's high-school civics anchor is the graduation-required "Founding Principles
  // of the United States of America and North Carolina: Civic Literacy" course (NCDPI 4318), whose
  // 2021 standards weave North Carolina explicitly through several otherwise federal-facing objectives —
  // CL.C&G.4.1 and CL.C&G.4.3 name "the United States and North Carolina" judicial systems and
  // constitutions, CL.C&G.2.2 / CL.C&G.2.3 reach federalism and the types of local government, and
  // CL.C&G.3.7 reaches elections "at the national, state, and local levels" — so unlike Arkansas and
  // California, the North Carolina flagship's structure lessons DO have a home, mapped there as partial
  // (the North Carolina half is taught; the federal half lives in the general civics catalog).
  {
    id: "civics.nc-constitution",
    claim: "Teaches North Carolina's 1971 (third) constitution and its amendment path, the General Assembly proposes by a three-fifths vote of each house, then the voters ratify, and that North Carolina has no citizen initiative.",
    courseSlugs: ["state-civics-nc"],
    lessons: [
      "North Carolina Civics, Lesson 1 · North Carolina's 1971 constitution, and no citizen initiative",
    ],
  },
  {
    id: "civics.nc-council-of-state",
    claim: "Teaches North Carolina's plural elected executive, the Council of State, ten separately-elected statewide officers, and a General Assembly of a 120-member House and a 50-member Senate.",
    courseSlugs: ["state-civics-nc"],
    lessons: ["North Carolina Civics, Lesson 2 · The three branches, and the Council of State"],
  },
  {
    id: "civics.nc-courts",
    claim: "Teaches that North Carolina elects its appellate judges (the Supreme Court and the Court of Appeals) in PARTISAN statewide races to 8-year terms, not by merit selection and not in nonpartisan races.",
    courseSlugs: ["state-civics-nc"],
    lessons: [
      "North Carolina Civics, Lesson 3 · North Carolina's courts: appellate judges elected in PARTISAN races",
    ],
  },
  {
    id: "civics.nc-local-government",
    claim: "Teaches North Carolina local government as North Carolina's: 100 counties under elected Boards of Commissioners, limited home rule (a Dillon's Rule state), municipalities, and no townships.",
    courseSlugs: ["state-civics-nc"],
    lessons: [
      "North Carolina Civics, Lesson 5 · Local government: 100 counties, limited home rule, no townships",
      "North Carolina Civics, Lesson 8 · Get involved where you live in North Carolina",
    ],
  },
  {
    id: "civics.nc-elections",
    claim: "Teaches North Carolina's election specifics: early one-stop voting with same-day registration, no-excuse absentee voting, a 25-day regular registration deadline, and the heavily-litigated photo voter-ID requirement (SB 824).",
    courseSlugs: ["state-civics-nc"],
    lessons: [
      "North Carolina Civics, Lesson 6 · Elections in NC: early one-stop voting, no-excuse absentee, 25-day deadline",
      "North Carolina Civics, Lesson 7 · Photo voter ID: recently in effect after litigation",
    ],
  },
  {
    id: "civics.nc-get-involved",
    claim: "Teaches getting involved where you live, North Carolina edition, and why the General Assembly is the main lever for changing state law (no citizen initiative and a comparatively limited veto).",
    courseSlugs: ["state-civics-nc"],
    lessons: ["North Carolina Civics, Lesson 8 · Get involved where you live in North Carolina"],
  },

  // ── State civics: Virginia (state-civics-va was written FROM Virginia's own sources) ──
  // NOTE: Virginia's high-school civics anchor is the "Virginia and United States Government" course
  // (GOVT), whose 2023 SOL reach Virginia's own government squarely through GOVT.10 ("the state and
  // local governments as described in the Constitution of Virginia") — so, better than most, the
  // Virginia flagship's structure lessons have a genuine home there (GOVT.10a-d, GOVT.10f), mapped
  // full. The rest of the GOVT course is federal, mapped to the general civics catalog; data/va.ts
  // publishes the gaps.
  {
    id: "civics.va-constitution",
    claim: "Teaches Virginia's Constitution of 1971 (its seventh), the meaning of 'Commonwealth,' and its deliberately slow amendment path, passage by two separately-elected General Assemblies then a voter referendum, with no citizen initiative.",
    courseSlugs: ["state-civics-va"],
    lessons: [
      "Virginia Civics, Lesson 1 · Virginia's constitution and 'the Commonwealth'",
      "Virginia Civics, Lesson 5 · How a bill becomes a Virginia law (and why there's no citizen initiative)",
    ],
  },
  {
    id: "civics.va-three-branches",
    claim: "Teaches Virginia's General Assembly (a 100-member House of Delegates and a 40-member Senate, the oldest continuous law-making body in the New World) and its three separately-elected statewide executives, Governor, Lieutenant Governor, and Attorney General.",
    courseSlugs: ["state-civics-va"],
    lessons: ["Virginia Civics, Lesson 2 · The three branches of Virginia government"],
  },
  {
    id: "civics.va-governor-one-term",
    claim: "Teaches Virginia's unique rule that the Governor may not serve two consecutive terms, the only state with this bar, though a former Governor may return after sitting out.",
    courseSlugs: ["state-civics-va"],
    lessons: ["Virginia Civics, Lesson 3 · The Governor who cannot serve two terms in a row"],
  },
  {
    id: "civics.va-courts-legislature",
    claim: "Teaches that Virginia's judges are elected by the General Assembly (the Legislature), Supreme Court of Virginia justices to 12-year terms, one of only two states (with South Carolina) to choose judges this way.",
    courseSlugs: ["state-civics-va"],
    lessons: ["Virginia Civics, Lesson 4 · How Virginia chooses its judges (elected by the Legislature)"],
  },
  {
    id: "civics.va-bill-process",
    claim: "Teaches how a bill becomes a Virginia law, including the Governor's distinctive power to propose amendments and send a bill back to the Assembly, and the two-thirds veto override.",
    courseSlugs: ["state-civics-va"],
    lessons: ["Virginia Civics, Lesson 5 · How a bill becomes a Virginia law (and why there's no citizen initiative)"],
  },
  {
    id: "civics.va-local-government",
    claim: "Teaches Virginia local government as Virginia's: a Dillon's Rule state of 95 counties PLUS 38 independent cities that belong to no county (most of the nation's independent cities), with the town-versus-city distinction.",
    courseSlugs: ["state-civics-va"],
    lessons: ["Virginia Civics, Lesson 6 · Local government: Dillon's Rule and Virginia's independent cities"],
  },
  {
    id: "civics.va-elections",
    claim: "Teaches Virginia's election specifics: odd-year statewide races (the year after each presidential election), no-excuse early voting, changing voter-ID rules, and the bipartisan Virginia Redistricting Commission.",
    courseSlugs: ["state-civics-va"],
    lessons: ["Virginia Civics, Lesson 7 · Elections, redistricting, and how to take part"],
  },
  {
    id: "civics.va-get-involved",
    claim: "Teaches getting involved where you live, Virginia edition, the short Richmond session, county boards of supervisors, city councils, and Dillon's-Rule advocacy at both the local and state levels.",
    courseSlugs: ["state-civics-va"],
    lessons: ["Virginia Civics, Lesson 7 · Elections, redistricting, and how to take part"],
  },
  // ── State civics: Washington (state-civics-wa was written FROM Washington's own sources) ──
  // Unlike California or Arkansas, Washington's HIGH-SCHOOL Civics standard C2.11-12.2 explicitly
  // names "Washington state" constitutions, so the flagship's Washington-structure lessons have a
  // genuine state code to cite (see data/wa.ts). Washington is a strong direct-democracy, all-mail,
  // top-two-primary, plural-executive state; the flagship teaches all four.
  {
    id: "civics.wa-constitution-direct-democracy",
    claim: "Teaches Washington's Constitution of 1889 and its strong direct democracy, the Initiative to the People and the Initiative to the Legislature (a distinction unique to a handful of states), the referendum, and the recall, as the through-line that makes voters a lawmaking body.",
    courseSlugs: ["state-civics-wa"],
    lessons: [
      "Washington Civics, Lesson 1 · Washington's Constitution of 1889 and its direct democracy",
    ],
  },
  {
    id: "civics.wa-plural-executive",
    claim: "Teaches Washington's 'plural' executive: nine separately elected statewide officials (Governor, Lieutenant Governor, Secretary of State, Attorney General, Treasurer, Auditor, Superintendent of Public Instruction, Commissioner of Public Lands, and Insurance Commissioner), so executive power is divided rather than concentrated in the Governor.",
    courseSlugs: ["state-civics-wa"],
    lessons: [
      "Washington Civics, Lesson 2 · Washington's 'plural' executive: nine elected statewide officials",
    ],
  },
  {
    id: "civics.wa-courts-legislature",
    claim: "Teaches Washington's nonpartisan elected judiciary (a nine-justice Supreme Court elected to 6-year terms) and its Legislature, 49 senators and 98 representatives from 49 shared districts, each electing one senator and two representatives, plus the Governor's line-item veto and the two-thirds override.",
    courseSlugs: ["state-civics-wa"],
    lessons: ["Washington Civics, Lesson 3 · The courts and the Legislature"],
  },
  {
    id: "civics.wa-bill-process",
    claim: "Teaches Washington's two roads to law: a bill through the Legislature, or the voters directly via an Initiative to the People, an Initiative to the Legislature, or a referendum.",
    courseSlugs: ["state-civics-wa"],
    lessons: ["Washington Civics, Lesson 4 · How a bill becomes a Washington law"],
  },
  // NOTE: Washington's all-mail voting and top-two primary (flagship Lesson 5) are the state's most
  // distinctive civics content, but Washington's HS Civics standards have no discrete
  // election-administration standard, so — like the Arkansas/California flagships' uncited structure
  // — that lesson carries NO claim here; data/wa.ts publishes the gap in its notClaimed list.
  {
    id: "civics.wa-local-and-taxes",
    claim: "Teaches Washington's local government (39 counties, home-rule charter counties and code cities, special districts) and its distinctive, contested tax structure (no personal state income tax under the constitution's uniformity clause; the 2021 capital-gains tax upheld in 2023), flagging the tax question as actively litigated.",
    courseSlugs: ["state-civics-wa"],
    lessons: ["Washington Civics, Lesson 6 · Taxes, local government, and how to take part"],
  },
  {
    id: "civics.wa-get-involved",
    claim: "Teaches taking part in Washington: voting the ballot mailed to you, using the state's unusually open initiative and referendum on-ramps, showing up at county/city/school-board/port-district meetings, contacting your one senator and two representatives, and running locally.",
    courseSlugs: ["state-civics-wa"],
    lessons: ["Washington Civics, Lesson 6 · Taxes, local government, and how to take part"],
  },

  // ── State civics: New Jersey (state-civics-nj was written FROM New Jersey's own sources) ──
  // Unlike California or Arkansas, New Jersey's 2020 Social Studies standards NAME the New Jersey
  // Constitution (of 1776 and of 1947), so the flagship's constitutional-history lessons have a
  // genuine state code to cite (6.1.12.CivicsPI.2.a and .13.a — see data/nj.ts). New Jersey's
  // signature is a deliberately STRONG governor and the ABSENCE of direct democracy.
  {
    id: "civics.nj-constitution",
    claim: "Teaches New Jersey's Constitution of 1947, its third, after 1776 and 1844, whose signature achievement was to streamline and strengthen the executive branch, the through-line of New Jersey civics.",
    courseSlugs: ["state-civics-nj"],
    lessons: ["New Jersey Civics, Lesson 1 · New Jersey's Constitution of 1947"],
  },
  {
    id: "civics.nj-strong-governor",
    claim: "Teaches why New Jersey's Governor is considered one of the strongest in the nation, the Governor APPOINTS the Attorney General, Secretary of State, Treasurer, and most top officials (with Senate confirmation) rather than voters electing them, and why New Jersey had no Lieutenant Governor until 2010 (now a joint ticket).",
    courseSlugs: ["state-civics-nj"],
    lessons: [
      "New Jersey Civics, Lesson 2 · New Jersey's powerful Governor (and the 2010 Lieutenant Governor)",
    ],
  },
  {
    id: "civics.nj-legislature-courts",
    claim: "Teaches New Jersey's Legislature (40 senators and 80 Assembly members from 40 shared districts, each electing one senator and two Assembly members, on the '2-year, 4-year, 4-year' Senate cycle) and its APPOINTED judiciary, Governor nominates, Senate confirms, an initial 7-year term then tenure to age 70, with the seven-member Supreme Court and the 'senatorial courtesy' custom.",
    courseSlugs: ["state-civics-nj"],
    lessons: ["New Jersey Civics, Lesson 3 · The Legislature and the appointed judiciary"],
  },
  // NOTE: New Jersey's state lawmaking process and no-initiative rule (flagship Lesson 4) and its
  // 21-county / Faulkner-Act home-rule structure (Lesson 5) are taught, but New Jersey's 2020
  // Social Studies standards have no state-lawmaking or local-government-structure code at grade 12,
  // so — like the Arkansas/California flagships' uncited structure — those lessons carry NO claim
  // here; data/nj.ts publishes the gap in its notClaimed list.
  {
    id: "civics.nj-elections-involved",
    claim: "Teaches New Jersey's odd-year gubernatorial elections (like Virginia, separate from the presidential cycle), its expanded access (in-person early voting added 2021 alongside vote-by-mail), county-administered rules, and how to take part where you live.",
    courseSlugs: ["state-civics-nj"],
    lessons: ["New Jersey Civics, Lesson 6 · Elections and how to take part"],
  },
  // ── State civics: Massachusetts (state-civics-ma was written FROM Massachusetts's own sources) ──
  // NOTE: Massachusetts's 2018 History and Social Science Framework is one of the strongest in the
  // nation for reaching a state's OWN government: the grade 8 Civics course (Topic 6) and the US
  // Government and Politics elective (Topic 2) name the "Massachusetts Constitution," the
  // "Commonwealth of Massachusetts," the General Court, the Supreme Judicial Court, and open town
  // meeting EXPLICITLY, so the flagship's Massachusetts-structure lessons have genuine codes to
  // cite. But the flagship's most distinctive facts — the elected Governor's Council's confirmation
  // role, the appoint-and-serve-to-70 judiciary with no judicial elections, the INDIRECT initiative
  // and the right of free petition, the 2022 VOTES Act, and the counties whose governments were
  // abolished around 1997–2000 — have no Massachusetts-specific code, and data/ma.ts publishes that
  // gap in its notClaimed list.
  {
    id: "civics.ma-constitution",
    claim:
      "Teaches Massachusetts's Constitution of 1780, the oldest functioning written constitution in the world, principally drafted by John Adams and still in force, and that the Commonwealth's own constitution (with its Article I Declaration of Rights) sits alongside the U.S. Constitution as a source of powers and rights.",
    courseSlugs: ["state-civics-ma"],
    lessons: [
      "Massachusetts Civics, Lesson 1 · The Constitution of 1780, the world's oldest functioning one",
    ],
  },
  {
    id: "civics.ma-state-structure",
    claim:
      "Teaches Massachusetts's three branches as Massachusetts's: the bicameral General Court (a 160-member House and a 40-member Senate), a plural executive (a joint-ticket Governor and Lieutenant Governor with a separately elected Attorney General, Secretary of the Commonwealth, Treasurer, and Auditor, plus the elected Governor's Council), the two-thirds veto override, and the Supreme Judicial Court.",
    courseSlugs: ["state-civics-ma"],
    lessons: [
      "Massachusetts Civics, Lesson 2 · The three branches and the 'General Court'",
      "Massachusetts Civics, Lesson 3 · The Governor's Council and how Massachusetts picks judges",
    ],
  },
  {
    id: "civics.ma-courts-appointed",
    claim:
      "Teaches Massachusetts's distinctive judicial selection: the Governor nominates, the elected eight-member Governor's Council confirms, and a judge then serves until mandatory retirement at age 70, with no judicial elections and no fixed re-appointment.",
    courseSlugs: ["state-civics-ma"],
    lessons: [
      "Massachusetts Civics, Lesson 3 · The Governor's Council and how Massachusetts picks judges",
    ],
  },
  {
    id: "civics.ma-local-government",
    claim:
      "Teaches Massachusetts local government as Massachusetts's: the town-meeting tradition (open town meeting, where any registered voter votes directly on the town budget and bylaws), strong home rule, cities and towns, and the state's 14 counties, several of whose county governments were abolished around 1997-2000.",
    courseSlugs: ["state-civics-ma"],
    lessons: [
      "Massachusetts Civics, Lesson 5 · Local government: towns, cities, and Massachusetts's shrinking counties",
      "Massachusetts Civics, Lesson 6 · Elections and how to take part",
    ],
  },

  // ── State civics: Tennessee (state-civics-tn was written FROM Tennessee's own sources) ──
  // NOTE: Tennessee's 2019 Academic Standards for Social Studies include a dedicated "Tennessee
  // State and Local Government" strand in the required United States Government and Civics course
  // (GC.28–GC.30), so the flagship's Tennessee-structure lessons have genuine codes to cite. But
  // the flagship's most distinctive facts — the Attorney General appointed by the state Supreme
  // Court (unique in the nation), the Senate Speaker who holds the title "Lieutenant Governor," the
  // Secretary of State/Treasurer/Comptroller elected by the Legislature, the weak simple-majority
  // veto override, the "Tennessee Plan" judiciary, the ABSENCE of a citizen initiative, and
  // Tennessee's photo-ID / excuse-required-absentee voting rules — are not separately coded, so
  // data/tn.ts publishes that gap in its notClaimed list.
  {
    id: "civics.tn-state-structure",
    claim:
      "Teaches Tennessee's three branches as Tennessee's: the General Assembly (a 99-member House and a 33-member Senate); a highly unusual executive in which the Governor is the only statewide-elected official, the Senate Speaker holds the title “Lieutenant Governor,” the Secretary of State, Treasurer, and Comptroller are elected by the Legislature, and (uniquely in the nation) the Attorney General is appointed by the state Supreme Court; the weak simple-majority veto override; and the “Tennessee Plan” appointment-then-retention judiciary.",
    courseSlugs: ["state-civics-tn"],
    lessons: [
      "Tennessee Civics, Lesson 1 · Tennessee's Constitution of 1870 (and its hard-to-amend rule)",
      "Tennessee Civics, Lesson 2 · Tennessee's unusual executive: one elected officer, and a Speaker called 'Lieutenant Governor'",
      "Tennessee Civics, Lesson 3 · The General Assembly and the 'Tennessee Plan' for judges",
    ],
  },
  {
    id: "civics.tn-local-government",
    claim:
      "Teaches Tennessee local government as Tennessee's: 95 counties under an elected county commission and a county mayor, cities and towns with optional home rule, and the consolidated metropolitan city-county governments (most famously Metro Nashville-Davidson County).",
    courseSlugs: ["state-civics-tn"],
    lessons: [
      "Tennessee Civics, Lesson 5 · Local government: 95 counties, cities, and metro government",
    ],
  },

  // ── State civics: Missouri (state-civics-mo was written FROM Missouri's own sources) ──
  // NOTE: Missouri's high-school Government course (Missouri Learning Standards for Social Studies,
  // 2016) reaches Missouri's OWN government explicitly through 9-12.GV.3.GS.F ("Compare the
  // structure and functions of local, state and federal governments"), so — unlike the abstract-
  // concept states — the Missouri flagship's structure lessons have a genuine home, mapped there.
  // Missouri withdrew from the Common Core, so its ELA/Math are Missouri-specific and its science is
  // Missouri's own (not NGSS); data/mo.ts publishes those as deferred gaps, not denials.
  {
    id: "civics.mo-missouri-plan",
    claim:
      "Teaches the 'Missouri Plan', Missouri's nationally-copied merit-selection-plus-retention method of choosing judges (a nonpartisan nominating commission sends the Governor a short list of the most qualified, the Governor appoints from that list, and the judge then faces voters in periodic nonpartisan yes/no retention elections), adopted by Missouri voters in 1940 and since copied in some form by many states.",
    courseSlugs: ["state-civics-mo"],
    lessons: [
      "Missouri Civics, Lesson 1 · The 'Missouri Plan': merit selection plus retention (adopted 1940)",
      "Missouri Civics, Lesson 5 · The yes/no retention vote you cast on many Missouri judges",
    ],
  },
  {
    id: "civics.mo-state-structure",
    claim:
      "Teaches Missouri's three branches as Missouri's: the Constitution of 1945 (its fourth); a plural executive of six separately-elected statewide officers (Governor, Lieutenant Governor, Secretary of State, State Auditor, State Treasurer, and Attorney General, who can be of different parties and check one another); a General Assembly of a 163-member House (2-year terms) and a 34-member Senate (4-year terms) under an 8-year-per-chamber term limit; how a bill becomes a Missouri law; and the two-thirds veto override.",
    courseSlugs: ["state-civics-mo"],
    lessons: [
      "Missouri Civics, Lesson 2 · Missouri's plural executive: six statewide officers",
      "Missouri Civics, Lesson 3 · The General Assembly and how a bill becomes law",
    ],
  },
  {
    id: "civics.mo-direct-democracy",
    claim:
      "Teaches Missouri's citizen tools of direct democracy, the initiative (used to place a statute OR a constitutional amendment on the ballot) and the referendum (used to reject a law the General Assembly passed), as a real, regularly-used second lawmaking route beside the Legislature.",
    courseSlugs: ["state-civics-mo"],
    lessons: [
      "Missouri Civics, Lesson 3 · Initiative and referendum: the citizen's second lawmaking route",
      "Missouri Civics, Lesson 5 · Using the initiative and referendum where you live",
    ],
  },
  {
    id: "civics.mo-local-government",
    claim:
      "Teaches Missouri local government as Missouri's: 114 counties (governed by an elected county commission plus separately-elected sheriff, clerk, collector, assessor, and prosecutor, some under home-rule charters) PLUS the independent City of St. Louis, which belongs to no county (it separated from St. Louis County in 1876), so 'the City' and 'the County' of St. Louis are two separate governments.",
    courseSlugs: ["state-civics-mo"],
    lessons: [
      "Missouri Civics, Lesson 4 · Local government: 114 counties and the independent City of St. Louis",
      "Missouri Civics, Lesson 5 · Show up locally (remember St. Louis City and County are separate)",
    ],
  },
  {
    id: "civics.mo-elections",
    claim:
      "Teaches Missouri's election specifics, a photo-ID requirement for in-person voting (with provisional-ballot fallbacks), in-person absentee/early voting, and absentee voting under certain conditions, all administered by county clerks and election boards, flagged as time-sensitive and pointing to sos.mo.gov for the current rules.",
    courseSlugs: ["state-civics-mo"],
    lessons: [
      "Missouri Civics, Lesson 5 · Elections in Missouri: photo ID, absentee/early voting, county administration",
    ],
  },
  {
    id: "civics.mo-get-involved",
    claim:
      "Teaches getting involved where you live, Missouri edition, registering and voting, circulating an initiative or referendum, showing up at county commissions, city councils, and school boards, contacting your one Representative and one Senator in Jefferson City, researching the judicial retention votes on your ballot, and running for local office.",
    courseSlugs: ["state-civics-mo"],
    lessons: ["Missouri Civics, Lesson 5 · Elections and how to take part in Missouri"],
  },

  // ── State civics: Maryland (state-civics-md was written FROM Maryland's own sources) ──
  // NOTE: Maryland's required High School American Government course (Maryland Social Studies
  // Framework, June 2025) reaches Maryland's OWN government explicitly — GOV.2.1.a names "the
  // Maryland General Assembly," and the legislative/executive/judicial structure indicators name
  // "Federal and Maryland State Government" in their assessment limits — so the Maryland flagship's
  // structure lessons have a genuine home, mapped there rather than to abstract concepts. Maryland
  // adopted the Common Core (as the Maryland College and Career Ready Standards) for ELA and, as an
  // NGSS lead state, the NGSS for science; data/md.ts adopts both from ../shared and publishes math
  // as unclaimed. The flagship's most distinctive fact — Maryland's nation-strongest executive
  // budget power — has no code of its own; it is claimed through the executive-comparison indicator
  // (GOV.3.3.a) and published in md.ts's notClaimed list.
  {
    id: "civics.md-budget-power",
    claim:
      "Teaches Maryland's most distinctive civic feature, the extraordinary budget power of its Governor, widely described as the strongest gubernatorial budget authority in the nation: under Maryland's executive-budget system (in the Constitution since 1916) the Governor proposes the budget and the General Assembly can generally only CUT or reduce items, not add new spending or move money to new purposes, which makes the Governor unusually dominant over state finances.",
    courseSlugs: ["state-civics-md"],
    lessons: [
      "Maryland Civics, Lesson 1 · Maryland's Governor: the strongest budget power in the nation",
    ],
  },
  {
    id: "civics.md-state-structure",
    claim:
      "Teaches Maryland's three branches as Maryland's: the Constitution of 1867 (its fourth); a compact plural executive (a joint-ticket Governor and Lieutenant Governor with a separately elected Attorney General and Comptroller, while the Secretary of State is appointed by the Governor and the Treasurer is elected by the General Assembly); a bicameral General Assembly of a 141-member House of Delegates and a 47-member Senate serving 4-year terms in a fixed 90-day annual session; and the three-fifths veto override.",
    courseSlugs: ["state-civics-md"],
    lessons: ["Maryland Civics, Lesson 2 · The executive and the General Assembly"],
  },
  {
    id: "civics.md-courts",
    claim:
      "Teaches Maryland's courts as Maryland's, including the 2022 renaming voters approved: the highest court became the “Supreme Court of Maryland” (before 2022 the Court of Appeals) and the intermediate court the “Appellate Court of Maryland”; appellate judges are appointed by the Governor (advised by a nominating commission) with Senate confirmation and then face yes/no retention elections, while Circuit Court trial judges run in contested elections, a blend of merit appointment and election.",
    courseSlugs: ["state-civics-md"],
    lessons: ["Maryland Civics, Lesson 3 · Maryland's courts and a 2022 name change"],
  },
  {
    id: "civics.md-referendum",
    claim:
      "Teaches Maryland's distinctive citizen check, the “petition to referendum,” by which voters gather signatures to suspend a law the General Assembly just passed and put it to a statewide vote, and that Maryland has NO citizen initiative to propose new laws, so the citizen power here is a veto (reject a law), not an initiative (start one); taught alongside how a bill becomes a Maryland law and the three-fifths veto override.",
    courseSlugs: ["state-civics-md"],
    lessons: [
      "Maryland Civics, Lesson 4 · How a bill becomes law, and Maryland's referendum (but no initiative)",
    ],
  },
  {
    id: "civics.md-local-government",
    claim:
      "Teaches Maryland local government as Maryland's: 23 counties (many of them home-rule “charter” counties like Montgomery and Baltimore County, with elected councils and county executives) PLUS the independent City of Baltimore, which belongs to no county and is a county-equivalent with its own government, so Baltimore City and Baltimore County are two separate governments.",
    courseSlugs: ["state-civics-md"],
    lessons: [
      "Maryland Civics, Lesson 5 · Local government, independent Baltimore, and how to take part",
    ],
  },
  {
    id: "civics.md-get-involved",
    claim:
      "Teaches taking part where you live, Maryland edition, registering and voting with Maryland's early in-person voting, no-excuse mail-in ballots, and same-day registration; joining a petition to referendum to challenge a new law; showing up at county councils, city councils, and school boards; contacting your Annapolis Delegates and Senator; and running for local office, flagged as time-sensitive and pointing to elections.maryland.gov.",
    courseSlugs: ["state-civics-md"],
    lessons: [
      "Maryland Civics, Lesson 5 · Local government, independent Baltimore, and how to take part",
    ],
  },

  // ── State civics: Colorado (state-civics-co was written FROM Colorado's own sources) ──
  // NOTE: Colorado's High School Civics standard (2020 Colorado Academic Standards, Social Studies
  // Standard 4) is CONCEPT-based — like Illinois's and Ohio's abstract standards, it names "American
  // government" and "various levels of government" rather than Colorado's own, so the Colorado
  // flagship's Colorado-specific lessons (TABOR, the initiative/referendum/recall, the GAVEL
  // amendment, merit-selection judges, all-mail elections, Denver/Broomfield city-counties) map as
  // genuine INSTANCES of those generic outcomes (e.g. SS.HS.4.1.b "use the structure and functions
  // of various levels of government to shape policy" is exactly what Colorado's direct democracy
  // does). Colorado writes its OWN ELA (Reading, Writing, and Communicating) and its OWN science
  // (NGSS-influenced, not adopted verbatim), so — unlike Maryland — there is no shared framework to
  // adopt; both are deferred in data/co.ts's notClaimed, fetch-and-verify-or-don't-cite. The
  // flagship's signature fact, TABOR, has no code of its own and is claimed through SS.HS.4.1.b.
  {
    id: "civics.co-direct-democracy",
    claim:
      "Teaches Colorado as a state where the voters are themselves a lawmaking body: the Constitution of 1876 (Colorado is the “Centennial State,” admitted in the nation's 100th year) and the direct-democracy tools added in 1910, the initiative (used to enact a statute OR a constitutional amendment straight at the ballot, making Colorado's constitution one of the most frequently amended in the nation), the referendum (to reject a law the Legislature passed), and the recall (to remove an elected official before the term ends).",
    courseSlugs: ["state-civics-co"],
    lessons: [
      "Colorado Civics, Lesson 1 · Colorado's Constitution of 1876 and its direct democracy",
    ],
  },
  {
    id: "civics.co-tabor",
    claim:
      "Teaches Colorado's signature constitutional rule, the Taxpayer's Bill of Rights (TABOR, passed by citizen initiative in 1992): state and local governments cannot raise a tax, impose a new tax, or increase a rate without a direct vote of the people, and revenue collected above a formula-based cap (roughly inflation plus population growth) must generally be refunded to taxpayers unless voters agree to keep it (“de-Brucing”), making the voters the gatekeepers of taxation and spending.",
    courseSlugs: ["state-civics-co"],
    lessons: [
      "Colorado Civics, Lesson 4 · TABOR: the Taxpayer's Bill of Rights (Colorado's signature rule)",
      "Colorado Civics, Lesson 5 · How a bill becomes a Colorado law",
    ],
  },
  {
    id: "civics.co-state-structure",
    claim:
      "Teaches Colorado's three branches as Colorado's: a General Assembly of a 35-member Senate (4-year terms) and a 65-member House (2-year terms), each capped at 8 consecutive years, under the distinctive “GAVEL” amendment (1988) that guarantees every bill a committee hearing; a joint-ticket Governor and Lieutenant Governor with a separately elected Secretary of State, Attorney General, and Treasurer; a two-thirds veto override plus the line-item veto on appropriations; and how a bill becomes a Colorado law by two routes, the Legislature, or the voters directly.",
    courseSlugs: ["state-civics-co"],
    lessons: [
      "Colorado Civics, Lesson 2 · The three branches of Colorado government",
      "Colorado Civics, Lesson 5 · How a bill becomes a Colorado law",
    ],
  },
  {
    id: "civics.co-courts",
    claim:
      "Teaches how Colorado chooses its judges, merit selection followed by retention (often called the “Missouri Plan”): a nonpartisan nominating commission sends the Governor a short list of the most qualified, the Governor must appoint from that list, and the judge then faces the voters in nonpartisan yes/no retention elections (Colorado Supreme Court justices on 10-year terms), blending professional vetting with public accountability and avoiding big-money contested judicial races.",
    courseSlugs: ["state-civics-co"],
    lessons: [
      "Colorado Civics, Lesson 3 · How Colorado chooses its judges (merit selection + retention)",
    ],
  },
  {
    id: "civics.co-elections",
    claim:
      "Teaches Colorado's elections as Colorado's: since 2013 a ballot is mailed to every registered voter for every election, paired with same-day and automatic voter registration and 16/17-year-old pre-registration, returnable by mail, drop box, or voter service center; and the independent redistricting commissions (Amendments Y and Z of 2018, made of Democrats, Republicans, and unaffiliated members) that draw Colorado's congressional and legislative maps instead of the Legislature.",
    courseSlugs: ["state-civics-co"],
    lessons: ["Colorado Civics, Lesson 6 · Elections, local government, and how to take part"],
  },
  {
    id: "civics.co-local-government",
    claim:
      "Teaches Colorado local government as Colorado's: 64 counties governed by elected boards of county commissioners, home-rule cities and counties that write their own charters, the unusual consolidated city-and-county governments of Denver and Broomfield, and special districts (schools, water, fire, transit), each of which, under TABOR, needs voter approval to raise taxes.",
    courseSlugs: ["state-civics-co"],
    lessons: ["Colorado Civics, Lesson 6 · Elections, local government, and how to take part"],
  },
  {
    id: "civics.co-get-involved",
    claim:
      "Teaches taking part where you live, Colorado edition, voting the ballot mailed to you (tracking it at sos.state.co.us), signing, circulating, or filing an initiative or referendum, showing up at county commissions, city councils, and school boards (where TABOR tax questions come to you on the ballot), testifying on a bill the GAVEL rule guarantees will be heard, and running for local office.",
    courseSlugs: ["state-civics-co"],
    lessons: ["Colorado Civics, Lesson 6 · Elections, local government, and how to take part"],
  },
  // ── State civics: Minnesota (state-civics-mn was written FROM Minnesota's own sources) ──
  // NOTE: Minnesota's 2021 K-12 Academic Standards in Social Studies (Citizenship and Government
  // strand, high school) name Minnesota's OWN government explicitly — 9.1.4.7 ("the powers and
  // operations of the State of Minnesota government as defined in its constitution") and 9.1.4.8
  // ("the powers and operations of local government in Minnesota") — so, like Michigan and Missouri
  // and unlike the abstract-concept states, the Minnesota flagship's structure lessons have a
  // genuine home. Minnesota is a notable framework case: it did NOT adopt the Common Core for MATH
  // (it kept its own math standards), and its once-Common-Core ELA has since been replaced by
  // Minnesota's own 2020 ELA standards; data/mn.ts publishes those as deferred gaps, not denials.
  {
    id: "civics.mn-turnout-registration",
    claim:
      "Teaches Minnesota's participatory signature: it frequently leads the nation in voter turnout, powered by being an early adopter of Election-Day (same-day) voter registration (adopted 1974), which lets an eligible Minnesotan register and vote at the polls on the same day, paired with no-excuse early/absentee voting.",
    courseSlugs: ["state-civics-mn"],
    lessons: ["Minnesota Civics, Lesson 1 · Why Minnesota leads the nation in voter turnout"],
  },
  {
    id: "civics.mn-dfl-nonpartisan",
    claim:
      "Teaches two Minnesota political distinctives: the uniquely named Democratic-Farmer-Labor Party (DFL), the main left-of-center party, formed by a 1944 merger of the Minnesota Democratic Party and the Farmer-Labor Party; and that Minnesota ran an officially NONPARTISAN Legislature for 60 years (1913 to 1973), with legislators serving without party labels, before returning to a partisan Legislature in 1973.",
    courseSlugs: ["state-civics-mn"],
    lessons: [
      "Minnesota Civics, Lesson 2 · Two Minnesota distinctives: the DFL and a nonpartisan legislature (1913 to 1973)",
    ],
  },
  {
    id: "civics.mn-state-structure",
    claim:
      "Teaches Minnesota's three branches as Minnesota's: the Constitution of 1858; a plural executive of a joint-ticket Governor and Lieutenant Governor plus a separately elected Attorney General, Secretary of State, and State Auditor; a Legislature of a 134-member House (2-year terms) and a 67-member Senate (mostly 4-year terms); and the Governor's veto and line-item veto with a two-thirds override.",
    courseSlugs: ["state-civics-mn"],
    lessons: ["Minnesota Civics, Lesson 3 · The executive and the Legislature"],
  },
  {
    id: "civics.mn-courts",
    claim:
      "Teaches Minnesota's judiciary, district courts up through the Court of Appeals and a seven-justice Minnesota Supreme Court, with judges elected on a NONPARTISAN ballot to 6-year terms, yet in practice most first reach the bench by gubernatorial appointment to fill a vacancy and then run as incumbents.",
    courseSlugs: ["state-civics-mn"],
    lessons: ["Minnesota Civics, Lesson 3 · The executive and the Legislature"],
  },
  {
    id: "civics.mn-lawmaking",
    claim:
      "Teaches how a bill becomes a Minnesota law and that Minnesota has NO statewide citizen initiative, the Legislature and Governor make the law, and citizens only ratify amendments the Legislature refers, under Minnesota's strict rule that an amendment needs a majority of everyone voting in the election, so leaving the question blank effectively counts as a 'no.'",
    courseSlugs: ["state-civics-mn"],
    lessons: ["Minnesota Civics, Lesson 4 · How a bill becomes a Minnesota law"],
  },
  {
    id: "civics.mn-local-government",
    claim:
      "Teaches Minnesota local government as Minnesota's: 87 counties governed by elected county boards of commissioners plus separately elected officials; active rural townships alongside incorporated cities (larger cities under home-rule charters); school and special districts; and the distinctive Metropolitan Council governing regional planning and transit in the Twin Cities area.",
    courseSlugs: ["state-civics-mn"],
    lessons: ["Minnesota Civics, Lesson 5 · Local government and how to take part"],
  },
  {
    id: "civics.mn-elections",
    claim:
      "Teaches Minnesota's election specifics, same-day (Election-Day) registration, no-excuse absentee/early voting, and (unlike some states) no strict photo-ID requirement, administered by county and city election officials, with a standing flag to confirm current rules at sos.mn.gov.",
    courseSlugs: ["state-civics-mn"],
    lessons: [
      "Minnesota Civics, Lesson 1 · Why Minnesota leads the nation in voter turnout",
      "Minnesota Civics, Lesson 5 · Local government and how to take part",
    ],
  },
  {
    id: "civics.mn-get-involved",
    claim:
      "Teaches getting involved where you live, Minnesota edition, registering and voting even on Election Day, taking part in Minnesota's precinct caucuses, showing up at county boards, city councils, township meetings, and (in the Twin Cities) the Metropolitan Council, contacting your one Representative and one Senator in St. Paul, and running for local office.",
    courseSlugs: ["state-civics-mn"],
    lessons: ["Minnesota Civics, Lesson 5 · Local government and how to take part"],
  },

  // ── State civics: Wisconsin (state-civics-wi was written FROM Wisconsin's own sources) ──
  // NOTE: Wisconsin writes its OWN social studies standards (the 2018 Wisconsin Standards for
  // Social Studies, informed by the C3 Framework — not Common Core). Its Political Science (PS)
  // strand names the structure and functions of state government explicitly at high school:
  // SS.PS3.c.h ("Evaluate the structure and functions of governments at the local, state, tribal,
  // national, and global levels") is a genuine home for the Wisconsin flagship's own-structure
  // lessons, and the strand's Inquiry (Inq) and History (Hist) source-analysis indicators carry the
  // catalog's media/source-literacy method. data/wi.ts publishes the ELA/science/math gaps.
  {
    id: "civics.wi-wisconsin-idea",
    claim:
      "Teaches Wisconsin's Progressive-Era civic identity, a 'laboratory of democracy' under its Constitution of 1848 that pioneered reforms later copied nationwide (an early state income tax in 1911, workers' compensation, the direct primary), and 'the Wisconsin Idea': the principle that the boundaries of the university are the boundaries of the state, so state government and the University of Wisconsin put expertise to work for all residents.",
    courseSlugs: ["state-civics-wi"],
    lessons: ["Wisconsin Civics, Lesson 1 · The 'Wisconsin Idea': a laboratory of democracy"],
  },
  {
    id: "civics.wi-partial-veto",
    claim:
      "Teaches Wisconsin's plural executive (a Governor and Lieutenant Governor, plus a separately elected Attorney General, Secretary of State, State Treasurer, and the nonpartisan Superintendent of Public Instruction) and its uniquely powerful PARTIAL (line-item) VETO, which historically let the Governor strike individual parts of spending items, even words, letters, or digits (the 'Frankenstein' / 'Vanna White' veto), a power since narrowed by constitutional amendments.",
    courseSlugs: ["state-civics-wi"],
    lessons: ["Wisconsin Civics, Lesson 2 · The executive and Wisconsin's uniquely powerful partial veto"],
  },
  {
    id: "civics.wi-legislature-courts",
    claim:
      "Teaches Wisconsin's Legislature (a 99-member Assembly on 2-year terms and a 33-member Senate on 4-year terms, with no term limits) and its judiciary: a seven-justice Supreme Court and the lower courts elected on a NONPARTISAN ballot in low-turnout SPRING elections (10-year terms, one seat most years) that have become some of the most expensive and closely watched in the country.",
    courseSlugs: ["state-civics-wi"],
    lessons: ["Wisconsin Civics, Lesson 3 · The Legislature and Wisconsin's high-profile Supreme Court elections"],
  },
  {
    id: "civics.wi-lawmaking-recall",
    claim:
      "Teaches how a bill becomes a Wisconsin law and Wisconsin's unusual mix of direct-democracy powers: NO statewide citizen initiative (amendments are proposed by the Legislature in two consecutive sessions, then ratified by voters), but a strong RECALL that lets voters petition to force a recall election of elected officials, used in a nationally famous 2012 gubernatorial recall.",
    courseSlugs: ["state-civics-wi"],
    lessons: ["Wisconsin Civics, Lesson 4 · How a bill becomes law, the strong recall, and no initiative"],
  },
  {
    id: "civics.wi-local-government",
    claim:
      "Teaches Wisconsin local government as Wisconsin's: 72 counties governed by elected county boards of supervisors (larger counties, like Milwaukee, also with an elected county executive); a distinction between rural general-purpose 'towns' and incorporated villages and cities under a strong home-rule tradition; and school and special districts.",
    courseSlugs: ["state-civics-wi"],
    lessons: ["Wisconsin Civics, Lesson 5 · Local government and how to take part"],
  },
  {
    id: "civics.wi-elections",
    claim:
      "Teaches Wisconsin's election specifics, same-day (Election-Day) registration, early in-person absentee voting, and a photo-ID requirement, administered at the municipal level by more than 1,800 city, village, and town clerks, with a standing flag to confirm current rules at elections.wi.gov, and a reminder not to skip the consequential spring elections.",
    courseSlugs: ["state-civics-wi"],
    lessons: ["Wisconsin Civics, Lesson 5 · Local government and how to take part"],
  },
  {
    id: "civics.wi-get-involved",
    claim:
      "Teaches getting involved where you live, Wisconsin edition, registering and voting (including on Election Day, with photo ID) and not skipping the spring elections where judicial and local races are decided, using Wisconsin's strong recall, showing up at county boards and city/village/town and school-board meetings, contacting your one Assembly member and one Senator in Madison, and running for local office.",
    courseSlugs: ["state-civics-wi"],
    lessons: ["Wisconsin Civics, Lesson 5 · Local government and how to take part"],
  },
  // ── State civics: Connecticut (state-civics-ct was written FROM Connecticut's own sources) ──
  // NOTE: Connecticut's Social Studies Frameworks (2015) High School Civics and Government course is
  // built on the C3 inquiry arc, but its lead standard CIV 9–12.1 names "local, state, tribal,
  // national, and international" institutions explicitly — so, unlike the abstract-concept states,
  // the Connecticut flagship's own-government lessons (its abolished counties, its town-based local
  // layer, its legislative appointment of judges) have a genuine home, mapped there. Connecticut is
  // INHERIT-heavy: it adopted the Common Core (as the "CT Core Standards", 2010) for ELA and the
  // NGSS (2015) for science, so data/ct.ts adopts the two shared frameworks and maps only the
  // bespoke social-studies frame here.
  {
    id: "civics.ct-constitution-state",
    claim:
      "Teaches Connecticut as 'The Constitution State', the Fundamental Orders of 1639 (often called one of the first written constitutions to frame a government by the consent of the governed), the modern Constitution of 1965 (following the colonial charter and an 1818 constitution), and that Connecticut became the 5th state on January 9, 1788.",
    courseSlugs: ["state-civics-ct"],
    lessons: [
      "Connecticut Civics, Lesson 1 · 'The Constitution State' and the Fundamental Orders of 1639",
    ],
  },
  {
    id: "civics.ct-no-counties",
    claim:
      "Teaches Connecticut's most distinctive structural feature: it ABOLISHED county government entirely in 1960, leaving a two-tier system of the state plus 169 towns, with the eight historic counties surviving only as geographic reference areas and nine 'planning regions' serving as county-equivalents for federal statistical purposes only (never as general-purpose governments).",
    courseSlugs: ["state-civics-ct"],
    lessons: [
      "Connecticut Civics, Lesson 2 · Connecticut abolished county government (1960)",
    ],
  },
  {
    id: "civics.ct-executive-legislature",
    claim:
      "Teaches Connecticut's executive and legislative branches as Connecticut's: a plural executive (the Governor and Lieutenant Governor nominated separately but running together, plus a separately elected Secretary of the State, Treasurer, Comptroller, and Attorney General, all on 4-year terms with no term limits) and the General Assembly (a 151-member House and a 36-member Senate, both on 2-year terms), with a two-thirds veto override.",
    courseSlugs: ["state-civics-ct"],
    lessons: [
      "Connecticut Civics, Lesson 3 · The executive and the General Assembly",
    ],
  },
  {
    id: "civics.ct-courts-legislative-appointment",
    claim:
      "Teaches Connecticut's distinctive judicial selection: judges are NOT elected in campaigns, a Judicial Selection Commission screens candidates, the Governor nominates from that list, and the General Assembly (the Legislature) appoints the judge to an 8-year renewable term, with a 7-justice Connecticut Supreme Court at the top.",
    courseSlugs: ["state-civics-ct"],
    lessons: [
      "Connecticut Civics, Lesson 4 · How Connecticut picks its judges, and how a bill becomes law",
    ],
  },
  {
    id: "civics.ct-lawmaking-no-initiative",
    claim:
      "Teaches how a bill becomes a Connecticut law (introduction, Connecticut's efficiency-minded joint committees shared by both chambers, floor votes, and the Governor's signature/veto/line-item veto) and that Connecticut has NO statewide citizen initiative: amendments are proposed by the General Assembly and ratified by the voters, so the citizen role is ratification, not initiation.",
    courseSlugs: ["state-civics-ct"],
    lessons: [
      "Connecticut Civics, Lesson 4 · How Connecticut picks its judges, and how a bill becomes law",
    ],
  },
  {
    id: "civics.ct-towns",
    claim:
      "Teaches Connecticut local government as Connecticut's: because there are no counties, the TOWN is the workhorse, 169 towns, many small ones still governed by a town meeting and a board of selectmen, larger ones by mayor-council or council-manager forms, handling schools, police, roads, and zoning, with regional councils of governments coordinating some services but never acting as general-purpose governments.",
    courseSlugs: ["state-civics-ct"],
    lessons: [
      "Connecticut Civics, Lesson 5 · Town government and how to take part",
    ],
  },
  {
    id: "civics.ct-get-involved",
    claim:
      "Teaches getting involved where you live, Connecticut edition, using Connecticut's newly expanded voting access (early in-person voting used starting in 2024 and no-excuse absentee voting, administered by town registrars), showing up at the town meeting, board of selectmen or town/city council and the local board of education, contacting your one Representative and one Senator in Hartford, weighing in on amendments and constitutional conventions, and running for local office.",
    courseSlugs: ["state-civics-ct"],
    lessons: [
      "Connecticut Civics, Lesson 5 · Town government and how to take part",
    ],
  },

  // ── State civics: South Carolina (state-civics-sc was written FROM SC's own sources) ──
  // NOTE: South Carolina's grade-12 United States Government course (SC Social Studies College- and
  // Career-Ready Standards, 2019) reaches South Carolina's OWN government explicitly through USG.2.CC
  // ("Explain how governments in South Carolina are organized and how they function in the American
  // constitutional government"), so — unlike the abstract-concept states — the South Carolina
  // flagship's structure lessons have a genuine home, mapped there. South Carolina withdrew from the
  // Common Core (2015), so its ELA/Math are South Carolina's own (SC College- and Career-Ready
  // Standards) and its science is South Carolina's own (2021, not NGSS); data/sc.ts publishes those
  // as deferred gaps, not denials. South Carolina is BESPOKE-heavy.
  {
    id: "civics.sc-legislative-state",
    claim:
      "Teaches South Carolina as the classic 'legislative state': the Constitution of 1895 (its seventh) deliberately created a very weak Governor and concentrated authority in the General Assembly, a legacy still visible today, most strikingly that the Legislature elects the state's judges (South Carolina and Virginia are the only two states that do). South Carolina became the 8th state on May 23, 1788.",
    courseSlugs: ["state-civics-sc"],
    lessons: [
      "South Carolina Civics, Lesson 1 · The 'legislative state': where the General Assembly long ruled",
    ],
  },
  {
    id: "civics.sc-plural-executive",
    claim:
      "Teaches South Carolina's unusually large plural executive as a legacy of the weak-governor design: voters separately elect the Governor (with the Lieutenant Governor on the same ticket since 2018), Attorney General, Secretary of State, State Treasurer, Comptroller General, Superintendent of Education, and Commissioner of Agriculture, so the Governor has historically not controlled the executive branch; recent reforms (the joint ticket, making the Adjutant General a gubernatorial appointment) have strengthened the office, with a two-thirds veto override.",
    courseSlugs: ["state-civics-sc"],
    lessons: [
      "South Carolina Civics, Lesson 2 · A large plural executive (a legacy of the weak governor)",
    ],
  },
  {
    id: "civics.sc-legislature-elects-judges",
    claim:
      "Teaches South Carolina's defining judicial feature: the General Assembly ELECTS the state's judges (South Carolina and Virginia are the only two states that do) after a Judicial Merit Selection Commission screens candidates for qualifications, with a 5-justice South Carolina Supreme Court elected to 10-year terms, so South Carolina's judges answer to the legislators for re-election, not to the voters or the Governor.",
    courseSlugs: ["state-civics-sc"],
    lessons: [
      "South Carolina Civics, Lesson 3 · How South Carolina picks its judges (the Legislature elects them)",
    ],
  },
  {
    id: "civics.sc-lawmaking-no-initiative",
    claim:
      "Teaches how a bill becomes a South Carolina law (introduction, committee, floor votes in both chambers, with the Senate's strong filibuster tradition, and the Governor's signature/veto/line-item veto with a two-thirds override), that the General Assembly is a 124-member House on 2-year terms and a 46-member Senate on 4-year terms, and that South Carolina has NO citizen initiative: amendments run through the General Assembly (proposed by a two-thirds vote), are ratified by voters, and then RE-RATIFIED by the Legislature, a distinctive extra step.",
    courseSlugs: ["state-civics-sc"],
    lessons: [
      "South Carolina Civics, Lesson 4 · How a bill becomes a South Carolina law",
    ],
  },
  {
    id: "civics.sc-local-government",
    claim:
      "Teaches South Carolina local government as South Carolina's: 46 counties governed by elected county councils (which gained self-governing power under the Home Rule Act of 1975, easing the legislative-state control of local matters) plus separately elected sheriff, clerk, auditor, and treasurer; municipalities with council forms; and a legacy of many school and special-purpose districts from the legislative-state era.",
    courseSlugs: ["state-civics-sc"],
    lessons: [
      "South Carolina Civics, Lesson 5 · Local government and how to take part",
    ],
  },
  {
    id: "civics.sc-get-involved",
    claim:
      "Teaches getting involved where you live, South Carolina edition, registering and voting with photo ID, early in-person voting, and qualifying-reason absentee voting administered by county election offices (scvotes.gov), showing up at county councils, city councils, and school boards (which decide more locally since Home Rule), contacting your one Representative and one Senator in Columbia, watching the General Assembly's judicial elections, and running for local office.",
    courseSlugs: ["state-civics-sc"],
    lessons: [
      "South Carolina Civics, Lesson 5 · Local government and how to take part",
    ],
  },

  // ── State civics: Kentucky (state-civics-ky was written FROM Kentucky's own sources) ──
  // Kentucky's KAS for Social Studies (2019) carries a dedicated "Kentucky Government" strand whose
  // HS.C.KGO.1-3 indicators name Kentucky's OWN constitution and government explicitly, so — unlike
  // the abstract-concept states — the Kentucky flagship's Kentucky-structure lessons have a genuine
  // 1:1 home, mapped in data/ky.ts. state-civics-ky was written from legislature.ky.gov, sos.ky.gov,
  // kycourts.gov, and the Kentucky Constitution of 1891.
  {
    id: "civics.ky-commonwealth",
    claim:
      "Teaches Kentucky's civic identity: it is one of only four states officially called a 'Commonwealth' (with Virginia, Massachusetts, and Pennsylvania), became the 15th state on June 1, 1792 (the first west of the Appalachians), and governs under its Constitution of 1891 (its fourth); it elects its Governor and statewide officers in ODD-numbered years off the presidential cycle (like Virginia and New Jersey); and it has 120 counties, the third-most of any state (behind only Texas and Georgia), so county government is an unusually large part of Kentucky civic life.",
    courseSlugs: ["state-civics-ky"],
    lessons: [
      "Kentucky Civics, Lesson 1 · A Commonwealth of odd-year elections and 120 counties",
    ],
  },
  {
    id: "civics.ky-plural-executive",
    claim:
      "Teaches Kentucky's large plural executive: the Governor and Lieutenant Governor run together on a joint ticket, while voters separately elect the Secretary of State (who runs elections), the Attorney General, the State Treasurer, the State Auditor, and the Commissioner of Agriculture, each to 4-year terms, so, like many states, Kentucky can end up with a Governor of one party and other statewide officers of another, checking one another.",
    courseSlugs: ["state-civics-ky"],
    lessons: [
      "Kentucky Civics, Lesson 2 · The executive and the General Assembly",
    ],
  },
  {
    id: "civics.ky-general-assembly",
    claim:
      "Teaches the Kentucky General Assembly: a part-time citizen legislature meeting in Frankfort, a 100-member House on 2-year terms and a 38-member Senate on 4-year terms, with short annual sessions (a longer 60-day session in even years, a shorter 30-day session in odd years), and Kentucky's comparatively WEAK gubernatorial veto, which the General Assembly can override with a simple majority (like Tennessee, Alabama, and West Virginia), plus the Governor's line-item veto on appropriations.",
    courseSlugs: ["state-civics-ky"],
    lessons: [
      "Kentucky Civics, Lesson 2 · The executive and the General Assembly",
    ],
  },
  {
    id: "civics.ky-nonpartisan-judiciary",
    claim:
      "Teaches how Kentucky picks its judges: on a NONPARTISAN ballot, with no party label next to their names (a contrast with, say, Alabama's partisan judicial elections), the Supreme Court of Kentucky has 7 justices elected from districts to 8-year terms, and Court of Appeals, Circuit, and District judges are likewise elected nonpartisan; mid-term vacancies are filled by the Governor from a Judicial Nominating Commission's list, and that appointee then stands for election.",
    courseSlugs: ["state-civics-ky"],
    lessons: [
      "Kentucky Civics, Lesson 3 · How Kentucky picks its judges, and how a bill becomes law",
    ],
  },
  {
    id: "civics.ky-lawmaking-no-initiative",
    claim:
      "Teaches how a bill becomes a Kentucky law (introduction in the House or Senate during the short annual session, committee review, floor votes in both chambers, then the Governor's signature, weak simple-majority-override veto, or line-item veto) and that Kentucky has NO statewide citizen initiative: citizens cannot put a statute or amendment on the ballot by petition; constitutional amendments are proposed by the General Assembly (by a three-fifths vote) and then ratified by the voters, so the citizen's role is ratification, not initiation.",
    courseSlugs: ["state-civics-ky"],
    lessons: [
      "Kentucky Civics, Lesson 3 · How Kentucky picks its judges, and how a bill becomes law",
    ],
  },
  {
    id: "civics.ky-local-government",
    claim:
      "Teaches Kentucky local government as Kentucky's: 120 counties (the third-most of any state), each run by an elected county judge/executive and a fiscal court of magistrates or commissioners, plus other elected county officials (sheriff, clerk, jailer, property valuation administrator); size-classified cities providing municipal services; and Louisville's consolidation with Jefferson County into a single 'Louisville Metro' government, with so many counties, county government is unusually prominent in daily life.",
    courseSlugs: ["state-civics-ky"],
    lessons: [
      "Kentucky Civics, Lesson 4 · Local government and how to take part",
    ],
  },
  {
    id: "civics.ky-get-involved",
    claim:
      "Teaches getting involved where you live, Kentucky edition, registering and voting (bringing photo ID with alternatives, using recently expanded early in-person voting, checking status at sos.ky.gov/elect.ky.gov, and remembering Kentucky's big statewide races fall in ODD years), showing up at the fiscal court, county judge/executive, city council, and school board (county government is especially reachable in Kentucky), contacting your one Representative and one Senator in Frankfort during the short session, and running for local office.",
    courseSlugs: ["state-civics-ky"],
    lessons: [
      "Kentucky Civics, Lesson 4 · Local government and how to take part",
    ],
  },

  // ── State civics: Oregon (state-civics-or was written FROM Oregon's own sources) ──
  // Oregon's 2024 Social Science Standards (State Board Adopted, the current revision of the
  // 2018/2021 standards) carry a High School Civics strand whose HS.C.PI.3 and HS.C.IR.8 name the
  // government of Oregon explicitly and whose HS.C.IR.9/DP.16/CE.17 cover Oregon's own civic
  // participation (vote-by-mail, the Oregon System), so the Oregon flagship's Oregon-structure
  // lessons have a genuine home, mapped in data/or.ts. state-civics-or was written from
  // oregonlegislature.gov, sos.oregon.gov, courts.oregon.gov, and the Oregon Constitution of 1859.
  {
    id: "civics.or-oregon-system",
    claim:
      "Teaches 'the Oregon System': Oregon governs under its Constitution of 1859 (statehood February 14, 1859, the 33rd state) and in 1902 amended it to add the citizen INITIATIVE and REFERENDUM, the power for citizens to make and repeal laws directly at the ballot, a package so influential that states across the country copied it in the Progressive Era; Oregon's direct-democracy tools are the initiative (a statute or constitutional amendment), the referendum (reject a law the Legislature passed, or vote on one it refers), and the recall.",
    courseSlugs: ["state-civics-or"],
    lessons: [
      "Oregon Civics, Lesson 1 · The 'Oregon System': how Oregon gave the nation direct democracy",
    ],
  },
  {
    id: "civics.or-vote-by-mail",
    claim:
      "Teaches Oregon's two national 'firsts' in how people vote: it was the FIRST state to conduct all its elections entirely by mail (approved by initiative in 1998, the model Washington and Colorado later followed), and in 2016 it became the first state to launch automatic voter registration ('Oregon Motor Voter'), which registers eligible residents when they interact with the DMV, with a chance to opt out; both spread to other states and are administered by county clerks (confirm current rules at sos.oregon.gov).",
    courseSlugs: ["state-civics-or"],
    lessons: [
      "Oregon Civics, Lesson 2 · Oregon went first: all-mail voting and automatic registration",
    ],
  },
  {
    id: "civics.or-executive-legislature",
    claim:
      "Teaches Oregon's plural executive and Legislative Assembly: voters elect the Governor, Secretary of State, State Treasurer, and Attorney General separately, but Oregon has NO Lieutenant Governor, so the separately elected Secretary of State is first in line to succeed the Governor (and has become Governor on a vacancy); the Legislature is a citizen body meeting in Salem, a 60-member House on 2-year terms and a 30-member Senate on 4-year terms, and the Governor's veto (including a line-item veto on appropriations) is overridden by a two-thirds vote of each chamber.",
    courseSlugs: ["state-civics-or"],
    lessons: [
      "Oregon Civics, Lesson 3 · The executive (no Lieutenant Governor) and the Legislature",
    ],
  },
  {
    id: "civics.or-lawmaking-walkout",
    claim:
      "Teaches that Oregon makes law two ways, through the Legislature (introduction, committee, floor votes in both chambers, and the Governor's signature or veto) or directly by the voters through the Oregon System (initiative and referendum), and a distinctive Oregon wrinkle: because Oregon requires a two-thirds quorum to do business, a minority of legislators can block action by WALKING OUT and denying quorum, a high-profile tactic (a 2022 ballot measure now disqualifies legislators with many unexcused absences from re-election).",
    courseSlugs: ["state-civics-or"],
    lessons: [
      "Oregon Civics, Lesson 4 · How a bill becomes an Oregon law",
    ],
  },
  {
    id: "civics.or-courts-local",
    claim:
      "Teaches how Oregon picks its judges and governs locally: judges are elected on a NONPARTISAN ballot (the 7-justice Oregon Supreme Court to 6-year terms, with the Governor filling mid-term vacancies), and local government runs through 36 counties governed by elected boards of commissioners (many under home-rule charters), cities, and special districts; Oregon is also nationally known for its statewide LAND-USE PLANNING system (Senate Bill 100, 1973), which requires cities to draw urban growth boundaries that concentrate development inside cities and protect surrounding farmland and forests from sprawl.",
    courseSlugs: ["state-civics-or"],
    lessons: [
      "Oregon Civics, Lesson 5 · Nonpartisan judges, counties, and Oregon's famous land-use planning",
    ],
  },
  {
    id: "civics.or-get-involved",
    claim:
      "Teaches getting involved where you live, Oregon edition, voting (a ballot is mailed to every registered voter, and most residents are already automatically registered, so participating means marking and returning the ballot by mail or drop box by Election Day), reading the many initiatives and referendums on each ballot, starting a measure by signing or circulating an initiative or referendum, showing up at county commissions, city councils, and school boards (land-use and growth decisions are especially active), contacting your one Representative and one Senator in Salem, and running for local office.",
    courseSlugs: ["state-civics-or"],
    lessons: [
      "Oregon Civics, Lesson 6 · How to take part where you live",
    ],
  },
  // ── State civics: Oklahoma (state-civics-ok was written FROM Oklahoma's own sources) ──
  // NOTE: Oklahoma's grade-12 United States Government course (Oklahoma Academic Standards for
  // Social Studies, adopted 2019) reaches Oklahoma's OWN government explicitly — USG.3.3 names the
  // relationships among "national, state, tribal, and local governments" and USG.3.4 names tribal
  // sovereignty and the Major Crimes Act (the constitutional question at the heart of McGirt, 2020) —
  // so, unlike the abstract-concept states, the Oklahoma flagship's structure AND tribal-sovereignty
  // lessons have a genuine home. Oklahoma withdrew from the Common Core (2014), so its ELA/Math are
  // Oklahoma's own (Oklahoma Academic Standards) and its science is Oklahoma's own (2020, NGSS-
  // influenced, not verbatim NGSS); data/ok.ts publishes those as deferred gaps, not denials.
  // Oklahoma is BESPOKE-heavy.
  {
    id: "civics.ok-two-high-courts",
    claim:
      "Teaches Oklahoma's most distinctive structural choice: it is one of only TWO states (with Texas) with two separate courts of last resort, the nine-justice Oklahoma Supreme Court is final for CIVIL cases and the five-judge Court of Criminal Appeals is final for CRIMINAL cases, with no appeal from one to the other, under Oklahoma's long, Progressive-Era Constitution of 1907 (Oklahoma became the 46th state on November 16, 1907).",
    courseSlugs: ["state-civics-ok"],
    lessons: [
      "Oklahoma Civics, Lesson 1 · Two highest courts: Oklahoma's split top bench",
    ],
  },
  {
    id: "civics.ok-plural-executive",
    claim:
      "Teaches Oklahoma's large plural executive as a legacy of its Progressive-Era distrust of concentrated power: voters separately elect the Governor and Lieutenant Governor (who can be of different parties), the Attorney General, State Treasurer, State Auditor and Inspector, Superintendent of Public Instruction, Commissioner of Labor, Insurance Commissioner, and the three-member elected Corporation Commission that regulates utilities (and historically oil and gas), so executive power is widely divided among independently elected officers, with the Secretary of State a notable Governor-appointed exception; statewide officers serve four-year terms with term limits.",
    courseSlugs: ["state-civics-ok"],
    lessons: [
      "Oklahoma Civics, Lesson 2 · One of the largest elected executives in the nation",
    ],
  },
  {
    id: "civics.ok-legislature-initiative",
    claim:
      "Teaches how a bill becomes an Oklahoma law (introduction, committee, floor votes in both chambers, and the Governor's signature, veto with a two-thirds override, or line-item veto of appropriations), that the Oklahoma Legislature is a 101-member House on two-year terms and a 48-member Senate on four-year terms meeting in limited annual sessions with a combined 12-year term limit, and Oklahoma's strong direct democracy: Oklahoma was the FIRST state to include the initiative and referendum in its original constitution (1907), letting citizens put a statute or a constitutional amendment on the ballot or reject a law the Legislature passed.",
    courseSlugs: ["state-civics-ok"],
    lessons: [
      "Oklahoma Civics, Lesson 3 · The Legislature and Oklahoma's strong direct democracy",
    ],
  },
  {
    id: "civics.ok-courts-merit-selection",
    claim:
      "Teaches how Oklahoma picks its appellate judges: the 'Missouri Plan' merit selection, in which a Judicial Nominating Commission sends the Governor a list, the Governor appoints, and the judge later faces nonpartisan yes/no retention elections (many district trial judges, by contrast, are elected on nonpartisan ballots).",
    courseSlugs: ["state-civics-ok"],
    lessons: [
      "Oklahoma Civics, Lesson 4 · Merit-selection judges, sovereign tribal nations, and getting involved",
    ],
  },
  {
    id: "civics.ok-tribal-nations",
    claim:
      "Teaches that Oklahoma's civic landscape is inseparable from sovereign tribal nations: much of the state was 'Indian Territory' before statehood, it today includes 38+ federally recognized tribal nations with their own constitutions, courts, and laws, and (flagged as time-sensitive and still being worked out) the U.S. Supreme Court's McGirt v. Oklahoma (2020) held that a large part of eastern Oklahoma remains a tribal reservation for purposes of certain criminal jurisdiction, so tribal sovereignty is a central, active question of Oklahoma governance.",
    courseSlugs: ["state-civics-ok"],
    lessons: [
      "Oklahoma Civics, Lesson 4 · Merit-selection judges, sovereign tribal nations, and getting involved",
    ],
  },
  {
    id: "civics.ok-local-government",
    claim:
      "Teaches Oklahoma local government as Oklahoma's: 77 counties running local services alongside municipalities (city councils) and school boards, with the flagship pointing learners to their own county's public meetings.",
    courseSlugs: ["state-civics-ok"],
    lessons: [
      "Oklahoma Civics, Lesson 4 · Merit-selection judges, sovereign tribal nations, and getting involved",
    ],
  },
  {
    id: "civics.ok-get-involved",
    claim:
      "Teaches getting involved where you live, Oklahoma edition, registering and voting (early in-person and absentee voting with ID, administered by county election boards, flagged time-sensitive and pointing to elections.ok.gov), using Oklahoma's strong and frequently used initiative, showing up at county commissions, city councils, and school boards, learning tribal governance where a nation's boundaries reach, contacting legislators in Oklahoma City, and running for reachable local office.",
    courseSlugs: ["state-civics-ok"],
    lessons: [
      "Oklahoma Civics, Lesson 4 · Merit-selection judges, sovereign tribal nations, and getting involved",
    ],
  },

  // ── State civics: Utah (state-civics-ut was written FROM Utah's own sources) ──
  // NOTE: Utah's United States Government and Citizenship course (Utah Core Standards for Social
  // Studies, revised September 2016) reaches Utah's own government mainly through its DISTRIBUTION
  // OF POWER strand — U.S. GOV Standard 3.1 (power among national/state/tribal/local) and 3.2 (local
  // elected officers) — plus the civic-responsibilities standard (2.3) and the "how people organize
  // to participate" standard (3.3), which is a genuine home for Utah's distinctive dual-path
  // (caucus-convention OR signature) nomination system. Utah is MIXED inherit+bespoke: it adopted
  // the Common Core for ELA/Math (its disciplinary-literacy strands are verbatim; see data/ut.ts),
  // while its Social Studies and its SEEd science are Utah's own.
  {
    id: "civics.ut-dual-path",
    claim:
      "Teaches Utah's most distinctive election feature: since 2014 a candidate reaches the party primary ballot by a 'dual path', EITHER the traditional caucus-and-convention route (precinct caucuses elect delegates who vote at a party convention) OR by gathering a set number of voter signatures, or both, a compromise (the 'Count My Vote' citizen effort and the Legislature's SB54) that few states use and that has been litigated ever since, so the flagship points learners to vote.utah.gov for current rules.",
    courseSlugs: ["state-civics-ut"],
    lessons: [
      "Utah Civics, Lesson 1 · Utah's dual-path ballot access: caucus-convention OR signatures",
    ],
  },
  {
    id: "civics.ut-statehood-executive",
    claim:
      "Teaches Utah's 1896 statehood (admitted only after its constitution permanently banned polygamy and affirmed separation of church and state, religious freedom, and (from the start) women's suffrage) and its plural executive: the Governor and Lieutenant Governor run together on a joint ticket (the Lieutenant Governor also serving as Utah's chief elections officer), with the Attorney General, State Auditor, and State Treasurer separately elected to four-year terms.",
    courseSlugs: ["state-civics-ut"],
    lessons: [
      "Utah Civics, Lesson 2 · Statehood, and Utah's plural executive",
    ],
  },
  {
    id: "civics.ut-legislature",
    claim:
      "Teaches Utah's part-time citizen Legislature, a 75-member House on two-year terms and a 29-member Senate on four-year terms that meets for a short annual session of just 45 calendar days, how a bill becomes a Utah law (introduction, committee, floor votes, and the Governor's signature, two-thirds override, or line-item veto of appropriations), and Utah's citizen initiative and referendum, whose balance with the Legislature is an active civic question.",
    courseSlugs: ["state-civics-ut"],
    lessons: [
      "Utah Civics, Lesson 3 · A 45-day citizen Legislature and how a bill becomes law",
    ],
  },
  {
    id: "civics.ut-courts-merit",
    claim:
      "Teaches how Utah chooses its judges: the 'Missouri Plan' merit selection in which a Judicial Nominating Commission sends the Governor a list, the Governor appoints, the Senate confirms, and the judge later faces a nonpartisan yes/no retention election, with Utah's distinctive Judicial Performance Evaluation Commission publishing evaluations to aid retention voters, and a five-justice Utah Supreme Court on ten-year terms.",
    courseSlugs: ["state-civics-ut"],
    lessons: [
      "Utah Civics, Lesson 4 · How Utah picks its judges, and its all-mail elections",
    ],
  },
  {
    id: "civics.ut-elections-mail",
    claim:
      "Teaches Utah's all-mail elections: every active registered voter is mailed a ballot, returnable by mail or drop box, with in-person options and same-day registration also available, administered by county clerks, flagged as time-sensitive and pointing to vote.utah.gov for current deadlines and rules.",
    courseSlugs: ["state-civics-ut"],
    lessons: [
      "Utah Civics, Lesson 4 · How Utah picks its judges, and its all-mail elections",
    ],
  },
  {
    id: "civics.ut-local-government",
    claim:
      "Teaches Utah local government as Utah's: 29 counties governed by elected commissions or councils (some restructured by charter) with other elected county officers, cities and towns providing municipal services under mayor-council or council-manager forms, and school and special districts.",
    courseSlugs: ["state-civics-ut"],
    lessons: [
      "Utah Civics, Lesson 5 · Local government and how to take part",
    ],
  },
  {
    id: "civics.ut-get-involved",
    claim:
      "Teaches getting involved where you live, Utah edition, registering and voting by Utah's mailed ballot (with same-day registration), attending your neighborhood precinct caucus to become a delegate, gathering or signing nominating-petition signatures, using the initiative and referendum, showing up at county commissions, city councils, and school boards, contacting your one Representative and one Senator (timed to the short 45-day session), and running for reachable local office.",
    courseSlugs: ["state-civics-ut"],
    lessons: [
      "Utah Civics, Lesson 5 · Local government and how to take part",
    ],
  },

  // ── State civics: Kansas (state-civics-ks was written FROM Kansas's own sources) ──
  // NOTE: Kansas's standards are UNUSUAL. The Kansas Standards for History, Government, and Social
  // Studies (2013) are deliberately SKILLS-not-content: five thematic Standards (1 Choices have
  // consequences … 5 Relationships … are dynamic), each with four benchmarks (x.1 recognize/evaluate,
  // x.2 analyze/draw conclusions, x.3 investigate/connect to contemporary issues, x.4 use/apply). The
  // HS United States Government course (Kansas Course Code 04151) applies those same benchmarks; its
  // document says outright that "state assessments will focus on the Standards and Benchmarks, not
  // specific content." So Kansas's OWN structural facts (its plural executive, 125/40 Legislature,
  // merit-selection Supreme Court, absence of a citizen initiative, strong home rule, 105 counties)
  // are the CONTENT through which the benchmarks are exercised, not standards in their own right —
  // the flagship teaches them in depth as the vehicle for the benchmark skills. Kansas KEPT the
  // Common Core (unlike Oklahoma): its ELA/Math are the Kansas College and Career Ready Standards
  // (KCCRS = Common Core, verbatim) and its science is NGSS, verbatim (adopted 2013). data/ks.ts
  // adopts the shared Common Core ELA (aliased to Kansas's bare codes) and the shared NGSS. MIXED.
  {
    id: "civics.ks-bleeding-kansas-wyandotte",
    claim:
      "Teaches Kansas's dramatic founding: 'Bleeding Kansas,' the violent 1850s struggle (touched off by the Kansas-Nebraska Act of 1854 and 'popular sovereignty') over whether Kansas would enter the Union free or slave, an era that helped spark the Civil War; that Kansans wrote four rival constitutions during the fight and the free-state Wyandotte Constitution of 1859 prevailed, admitting Kansas as a free state (the 34th) on January 29, 1861; and that this same Wyandotte Constitution is still in force today (heavily amended), so Kansas's founding document is a direct product of the fight over slavery.",
    courseSlugs: ["state-civics-ks"],
    lessons: [
      "Kansas Civics, Lesson 1 · 'Bleeding Kansas' and the free-state Wyandotte Constitution",
    ],
  },
  {
    id: "civics.ks-plural-executive",
    claim:
      "Teaches Kansas's plural executive: the Governor and Lieutenant Governor run together on a joint ticket, while voters separately elect the Secretary of State (who runs elections), the Attorney General, the State Treasurer, and the Commissioner of Insurance, so Kansas can have a Governor of one party and other statewide officers of another, and they can check one another; statewide officers serve four-year terms.",
    courseSlugs: ["state-civics-ks"],
    lessons: [
      "Kansas Civics, Lesson 2 · The executive and the Legislature",
    ],
  },
  {
    id: "civics.ks-legislature",
    claim:
      "Teaches the Kansas Legislature, a part-time citizen body meeting in Topeka with a 125-member House (two-year terms) and a 40-member Senate (four-year terms), and how a bill becomes a Kansas law (introduction, committee, floor votes in both chambers, and the Governor's signature, veto with a two-thirds override of each chamber, or line-item veto of appropriations).",
    courseSlugs: ["state-civics-ks"],
    lessons: [
      "Kansas Civics, Lesson 2 · The executive and the Legislature",
      "Kansas Civics, Lesson 3 · How Kansas picks its Supreme Court, and why there's no initiative",
    ],
  },
  {
    id: "civics.ks-courts-merit-selection",
    claim:
      "Teaches how Kansas chooses its seven-justice Supreme Court: the 'Missouri Plan' merit selection, in which a Supreme Court Nominating Commission of lawyers and citizens sends the Governor a short list, the Governor appoints from it, and the justice later faces voters in a nonpartisan yes/no retention election, flagged as time-sensitive because Kansas has repeatedly debated changing the method (e.g., to Senate-confirmed appointments or partisan elections), with Court of Appeals judges appointed by the Governor with Senate confirmation and many district (trial) judges elected.",
    courseSlugs: ["state-civics-ks"],
    lessons: [
      "Kansas Civics, Lesson 3 · How Kansas picks its Supreme Court, and why there's no initiative",
    ],
  },
  {
    id: "civics.ks-no-initiative",
    claim:
      "Teaches Kansas's distinctive absence of direct democracy: unlike its plains and western neighbors (Colorado, Nebraska, the Dakotas), Kansas has NO statewide citizen initiative, citizens cannot put a statute or amendment on the ballot by petition; constitutional amendments are proposed by the Legislature (a two-thirds vote of each chamber) and then ratified by the voters, so the citizen role is ratification, not initiation, and the ballot questions Kansans see are ones the Legislature chose to refer.",
    courseSlugs: ["state-civics-ks"],
    lessons: [
      "Kansas Civics, Lesson 3 · How Kansas picks its Supreme Court, and why there's no initiative",
    ],
  },
  {
    id: "civics.ks-home-rule",
    claim:
      "Teaches Kansas's strong home rule: the Kansas Constitution grants cities and counties substantial authority to manage their own local affairs without asking the Legislature for permission on every matter, making Kansas localities comparatively self-governing (a contrast with weak-home-rule states).",
    courseSlugs: ["state-civics-ks"],
    lessons: [
      "Kansas Civics, Lesson 4 · Home rule, local government, and how to take part",
    ],
  },
  {
    id: "civics.ks-local-government",
    claim:
      "Teaches Kansas local government as Kansas's own: 105 counties governed by elected boards of county commissioners (plus other elected county officials, sheriff, clerk, treasurer, register of deeds), cities classified by size providing municipal services under home rule, townships in rural areas, and school and special districts.",
    courseSlugs: ["state-civics-ks"],
    lessons: [
      "Kansas Civics, Lesson 4 · Home rule, local government, and how to take part",
    ],
  },
  {
    id: "civics.ks-get-involved",
    claim:
      "Teaches getting involved where you live, Kansas edition, registering and voting with photo ID and advance/early voting administered by county election officers (flagged time-sensitive, pointing to sos.ks.gov), showing up at the county commission, city council, and school board that home rule empowers to decide much without Topeka, reading the Legislature-referred amendments carefully (since Kansans cannot start ballot measures), contacting your one Representative and one Senator, and running for reachable local office.",
    courseSlugs: ["state-civics-ks"],
    lessons: [
      "Kansas Civics, Lesson 4 · Home rule, local government, and how to take part",
    ],
  },

  // ── State civics: Nebraska (state-civics-ne was written FROM Nebraska's own sources) ──
  // NOTE: Nebraska is a notable NON-adopter of the Common Core — its ELA and Math College and Career
  // Ready Standards are Nebraska's OWN, and its 2017 science standards are Nebraska's own (NGSS-
  // influenced, not verbatim NGSS) — so unlike Kansas we adopt NO shared framework here (data/ne.ts
  // publishes ELA/Math/Science as deferred gaps, not denials). Nebraska is BESPOKE-heavy. The
  // Nebraska Social Studies Standards (2019, approved Nov 8, 2019) ARE content-bearing (unlike
  // Kansas's skills-only design): the High School Civics standard SS HS.1.1.e ("Analyze the
  // foundation, structures, and functions of state government and its outcomes") explicitly names
  // "bicameral/unicameral" in its own example list, so the state-civics-ne flagship's headline —
  // Nebraska's one-house, officially nonpartisan Unicameral — gets a genuine 1:1 home, alongside its
  // local-government (SS HS.1.1.d) and civic-participation (SS HS.1.2.a/c) standards.
  {
    id: "civics.ne-unicameral",
    claim:
      "Teaches the fact that defines Nebraska government: it has the ONLY unicameral (single-house) legislature in the United States, and the only OFFICIALLY NONPARTISAN one, its 49 members are called Senators (one per district, four-year terms, limited to two consecutive terms), they appear on the ballot with no party label, and leadership and committee chairs are chosen by the members rather than by party; Nebraskans adopted 'the Unicameral' by ballot initiative in 1934 (championed by U.S. Senator George W. Norris, who argued a single nonpartisan house would be cheaper, more transparent, and less prone to backroom deals), effective 1937.",
    courseSlugs: ["state-civics-ne"],
    lessons: [
      "Nebraska Civics, Lesson 1 · The Unicameral: one house, no party labels",
    ],
  },
  {
    id: "civics.ne-lawmaking",
    claim:
      "Teaches how a bill becomes law in a one-house legislature: a distinctive Nebraska rule guarantees EVERY bill introduced a public hearing where any citizen may testify; because there is no second chamber, each bill is debated in three separate stages (General File, Select File, Final Reading); there is no conference committee to reconcile two versions; and the Governor may sign, veto, or line-item veto appropriations, with the Unicameral overriding a veto by a three-fifths vote (30 of 49 senators), single-house deliberation that replaces the role a second chamber would play.",
    courseSlugs: ["state-civics-ne"],
    lessons: [
      "Nebraska Civics, Lesson 2 · How a bill becomes law in a one-house legislature",
    ],
  },
  {
    id: "civics.ne-direct-democracy",
    claim:
      "Teaches Nebraska's strong direct democracy, the citizen backstop paired with its one-house Legislature (tools added in 1912): the initiative (put a statute or constitutional amendment on the ballot by petition), the referendum (veto a law the Legislature passed), and recall for many local offices.",
    courseSlugs: ["state-civics-ne"],
    lessons: [
      "Nebraska Civics, Lesson 2 · How a bill becomes law in a one-house legislature",
    ],
  },
  {
    id: "civics.ne-executive",
    claim:
      "Teaches Nebraska's executive branch: the Governor and Lieutenant Governor run together on a joint ticket, while voters separately elect the Secretary of State, Attorney General, State Treasurer, and State Auditor, and Nebraska also directly elects several boards, the Public Service Commission, the State Board of Education, and the University Board of Regents.",
    courseSlugs: ["state-civics-ne"],
    lessons: [
      "Nebraska Civics, Lesson 3 · The executive and how Nebraska picks its judges",
    ],
  },
  {
    id: "civics.ne-courts-merit-selection",
    claim:
      "Teaches how Nebraska chooses its judges: the 'Missouri Plan' merit selection followed by retention, a nonpartisan judicial nominating commission vets applicants and sends the Governor a short list, the Governor appoints from it, and the judge later faces voters in a nonpartisan yes/no retention election; the Nebraska Supreme Court has seven members (a Chief Justice plus six justices from districts), keeping judges out of partisan campaigns.",
    courseSlugs: ["state-civics-ne"],
    lessons: [
      "Nebraska Civics, Lesson 3 · The executive and how Nebraska picks its judges",
    ],
  },
  {
    id: "civics.ne-public-power",
    claim:
      "Teaches a Nebraska first: it is the ONLY state in the nation where ALL electricity is publicly owned, there are no private, for-profit electric utilities; power is delivered by public power districts, municipal utilities, and cooperatives governed by ELECTED boards (a legacy of Nebraska's early-20th-century public-power movement associated with George Norris), so a Nebraskan's electricity provider is a government or cooperative body whose board they can vote for, and rates and policy are set by boards they elect.",
    courseSlugs: ["state-civics-ne"],
    lessons: [
      "Nebraska Civics, Lesson 4 · Two more Nebraska firsts: public power and split electoral votes",
    ],
  },
  {
    id: "civics.ne-split-electoral",
    claim:
      "Teaches that Nebraska is one of only two states (with Maine) that SPLITS its presidential electoral votes by congressional district rather than winner-take-all: two electors go to the statewide winner and one elector goes to the winner of each congressional district, which is why Nebraska's Omaha-based 'blue dot' district can send a single electoral vote to a different candidate than the rest of the state, flagged time-sensitive because proposals to switch to winner-take-all surface periodically.",
    courseSlugs: ["state-civics-ne"],
    lessons: [
      "Nebraska Civics, Lesson 4 · Two more Nebraska firsts: public power and split electoral votes",
    ],
  },
  {
    id: "civics.ne-local-government",
    claim:
      "Teaches Nebraska local government as Nebraska's own: 93 counties, most governed by an elected county board (of commissioners or supervisors) plus separately elected officials (sheriff, clerk, treasurer, attorney, assessor); cities and villages classified by size (Omaha and Lincoln hold home-rule charters); elected public-power district boards; natural resources districts (NRDs), a Nebraska innovation for managing water and soil by watershed; and school districts.",
    courseSlugs: ["state-civics-ne"],
    lessons: [
      "Nebraska Civics, Lesson 5 · Local government and how to take part",
    ],
  },
  {
    id: "civics.ne-get-involved",
    claim:
      "Teaches getting involved where you live, Nebraska edition, registering and voting (including for the public-power and NRD boards that set electricity and water policy, with a voter photo-ID requirement added by initiative in 2022, flagged time-sensitive and pointing to sos.nebraska.gov), testifying at the Unicameral (where every bill gets a public hearing, an unusually open door), using the strong initiative and referendum, contacting your single state senator, and running for reachable local office (school board, city council, county board, NRD, and public-power boards).",
    courseSlugs: ["state-civics-ne"],
    lessons: [
      "Nebraska Civics, Lesson 5 · Local government and how to take part",
    ],
  },

  // ── State civics: Idaho (state-civics-id was written FROM Idaho's own sources) ──
  // Idaho's American Government standards (9-12.GOV.*) name Idaho's OWN government explicitly at
  // 9-12.GOV.45 (state government per the Constitution of the State of Idaho), 9-12.GOV.47 (local
  // government — county, city, special district), and 9-12.GOV.54 (state administration of
  // elections), so the Idaho-structure lessons have a genuine home.
  {
    id: "civics.id-constitution",
    claim: "Teaches Idaho's 1889 constitution (statehood 1890) and the direct democracy reserved to the people: the initiative and referendum (added 1912) and the recall of elected officials.",
    courseSlugs: ["state-civics-id"],
    lessons: [
      "Idaho Civics, Lesson 1 · Idaho's constitution: the 1889 rulebook and direct democracy",
      "Idaho Civics, Lesson 7 · Direct democracy in Idaho: initiative, referendum, recall",
    ],
  },
  {
    id: "civics.id-legislature-executive",
    claim: "Teaches Idaho's part-time citizen Legislature (35 districts, each electing one senator and two representatives, 35 senators and 70 representatives) and its plural executive: the Governor, a separately elected Lieutenant Governor, Secretary of State, State Controller, State Treasurer, Attorney General, and Superintendent of Public Instruction.",
    courseSlugs: ["state-civics-id"],
    lessons: ["Idaho Civics, Lesson 2 · The three branches and Idaho's plural executive"],
  },
  {
    id: "civics.id-courts",
    claim: "Teaches Idaho's judiciary: the five-justice Supreme Court, the Court of Appeals, and the district courts, chosen by nonpartisan election, with a midterm vacancy filled by the Governor from Idaho Judicial Council nominees.",
    courseSlugs: ["state-civics-id"],
    lessons: ["Idaho Civics, Lesson 3 · Idaho's courts: nonpartisan election, and filling a midterm vacancy"],
  },
  {
    id: "civics.id-lawmaking",
    claim: "Teaches how a bill becomes an Idaho law in the Legislature, and the citizen initiative as Idaho's second lawmaking route.",
    courseSlugs: ["state-civics-id"],
    lessons: ["Idaho Civics, Lesson 4 · How a bill becomes an Idaho law (and how voters do it directly)"],
  },
  {
    id: "civics.id-local-government",
    claim: "Teaches Idaho local government as Idaho's: 44 counties under three-member Boards of County Commissioners, cities, and special districts, no township government.",
    courseSlugs: ["state-civics-id"],
    lessons: [
      "Idaho Civics, Lesson 5 · Local government in Idaho: 44 counties, cities, special districts, no townships",
      "Idaho Civics, Lesson 8 · Get involved where you live in Idaho (county commission and city council)",
    ],
  },
  {
    id: "civics.id-elections",
    claim: "Teaches Idaho's election specifics: Election Day registration, the closed party primary, and Idaho's administration of its own elections.",
    courseSlugs: ["state-civics-id"],
    lessons: ["Idaho Civics, Lesson 6 · Elections in Idaho: Election Day registration and the closed primary"],
  },
  {
    id: "civics.id-get-involved",
    claim: "Teaches getting involved where you live, Idaho edition, including the direct-democracy tools.",
    courseSlugs: ["state-civics-id"],
    lessons: ["Idaho Civics, Lesson 8 · Get involved where you live in Idaho"],
  },
  // ── State civics: Hawaii (state-civics-hi was written FROM Hawaii's own sources) ──
  // NOTE: like California, Hawaii's high-school civics course — Participation in a Democracy, in the
  // Hawaiʻi Core Standards in Social Studies (HCSSS, C3-based) — is almost entirely FEDERAL/general:
  // its content standards name the U.S. Constitution, the national institutions, landmark Supreme
  // Court cases, and public policy, with NO standard for Hawaii's own government structure. So the
  // flagship's Hawaii-specific STRUCTURE lessons (four counties and one statewide school system, the
  // 1959 constitution, the commission-decides-retention judiciary, the Office of Hawaiian Affairs,
  // the official Hawaiian language) have no Hawaii code to cite and carry no claim — data/hi.ts
  // publishes that gap in its notClaimed list. Hawaii's civic-ENGAGEMENT standard (SS.PID.5.7.1,
  // effecting change in the community/state) is the one genuine home for the flagship, so the two
  // claims below map the Hawaii-specific civic ACTIONS (vote by mail, elect the OHA trustees, show up
  // at your county, advocate on statewide schools, run) there, alongside the general civics ladder.
  {
    id: "civics.hi-get-involved",
    claim:
      "Teaches getting involved where you live, Hawaii edition, in the most centralized state government in the nation: voting the ballot mailed to you (Hawaii runs its elections by mail, with same-day registration at voter service centers), showing up at your COUNTY, essentially the only layer of local government there is (Honolulu, Hawaiʻi, Maui, or Kauaʻi, with no city or town councils below it), contacting your one Representative and one Senator in Honolulu, and running for county council, the Board of Education, the Office of Hawaiian Affairs, or the Legislature.",
    courseSlugs: ["state-civics-hi"],
    lessons: [
      "Hawaii Civics, Lesson 5 · Elections, county government, and how to take part",
      "Hawaii Civics, Lesson 1 · The most centralized state: four counties, no cities, one school system",
    ],
  },
  {
    id: "civics.hi-oha-and-schools",
    claim:
      "Teaches two civic-participation distinctives of Hawaii's centralized government: that ALL Hawaii voters elect the trustees of the Office of Hawaiian Affairs (a semi-autonomous state agency, created by the 1978 constitutional convention, that manages ceded-land revenues in trust for Native Hawaiians), an often-overlooked statewide race; and that because Hawaii is the only state with a single, statewide school system (no local school districts or boards), public-education advocacy runs through the statewide Board of Education and the Legislature rather than a local district.",
    courseSlugs: ["state-civics-hi"],
    lessons: [
      "Hawaii Civics, Lesson 4 · The Office of Hawaiian Affairs and an official second language",
      "Hawaii Civics, Lesson 5 · Elections, county government, and how to take part",
      "Hawaii Civics, Lesson 1 · The most centralized state: four counties, no cities, one school system",
    ],
  },

  // ── Federalism powers taxonomy (used by states whose standards name it) ──
  {
    id: "civics.federal-powers-taxonomy",
    claim: "Teaches the powers taxonomy by name: enumerated/delegated, implied (Necessary and Proper Clause), reserved (Tenth Amendment), and concurrent powers, with McCulloch v. Maryland.",
    courseSlugs: ["state-vs-federal"],
    lessons: [
      "State vs Federal Power, Lesson 2 · Three kinds of power: enumerated, implied, reserved",
      "State vs Federal Power, Lesson 3 · The enumerated powers: Article I, § 8 (the Necessary and Proper Clause)",
      "State vs Federal Power, Lesson 6 · Concurrent powers: what both levels share",
      "State vs Federal Power, Lesson 7 · McCulloch v. Maryland (1819): implied powers and supremacy",
    ],
  },

  // ══ History catalog ═════════════════════════════════════════════════════════
  {
    id: "history.gilded-age-labor",
    claim: "Teaches the Gilded Age labor movement: the Knights, the AFL, Haymarket, Homestead, Pullman.",
    courseSlugs: ["history-of-unions"],
    lessons: [
      "The History of Unions, Lesson 4 · Two ideas about who a union is for: the Knights and the AFL",
      "The History of Unions, Lesson 5 · Haymarket, 1886",
      "The History of Unions, Lesson 6 · Homestead, Pullman, and the weapon that actually broke strikes",
    ],
  },
  {
    id: "history.jim-crow-and-long-shadow",
    claim: "Teaches the Jim Crow South, the denial of rights people fled, and its effects in future years.",
    courseSlugs: ["great-migration"],
    lessons: [
      "The Great Migration, Lesson 2 · The Jim Crow South: what people were fleeing",
      "The Great Migration, Lesson 12 · The long shadow, and the return",
    ],
  },
  {
    id: "history.separate-but-equal-in-public-funding",
    claim:
      "Teaches the development of separate-but-equal policy as a funding instrument, including the federal statute that deemed segregated colleges compliant six years before Plessy and the establishment of the historically Black land-grant colleges it produced.",
    courseSlugs: ["the-match"],
    lessons: [
      // 7 U.S.C. 323 quoted in full: the admissions prohibition, the proviso that makes separate
      // maintenance a compliance if the funds are "equitably divided", and the fact that the state
      // legislature proposes the division. Dated against Plessy v. Ferguson, 163 U.S. 537 (1896).
      "5 · The proviso, and who gets to write the split",
      // What the 1890 Act actually granted (an annual cash appropriation, not land), which is why
      // the institutions it produced never received a comparable endowment.
      "6 · Cash, not land",
      // The institutions themselves: 19 in 18 states, Alabama's two, Tuskegee as a private
      // land-grant named in the statutes, and Central State added by the 2014 farm bill.
      "7 · The roster, and the fact that it still changes",
      // The consequence the policy produced in funding terms: ineligible for the Hatch and
      // Smith-Lever capacity grants from 1887 and 1914 until 1977.
      "9 · Not eligible for these grants",
    ],
  },
  {
    id: "history.federal-farm-programs-and-local-administration",
    claim:
      "Teaches how federal farm credit, disaster, price-support and conservation programs are delivered through county-level committees, how landownership passes and is lost under state partition law, and the census record of Black farm and land loss with the litigation that followed.",
    courseSlugs: ["the-county-committee"],
    lessons: [
      // The delivery structure created by the Soil Conservation and Domestic Allotment Act of 1935
      // and still in force: 16 U.S.C. 590h(b)(5)'s appointed state committees and ELECTED county
      // committees, set beside the separately-constituted FmHA credit committees abolished in 1994.
      "3 · Two committee systems, and why that is confusing on purpose",
      // The county committee read as an instrument, from the U.S. Commission on Civil Rights (1982):
      // three residents of the county, at least two of them farmers, determining both eligibility
      // and the limits of credit, seated by nomination and appointment rather than by election.
      "5 · Three people in the county",
      // State property law as the other mechanism: intestacy, tenancy in common, and the fact that
      // any one co-tenant may force the partition sale of an entire parcel.
      "14 · Any one co-tenant can force the sale of everything",
      // How a uniform state act changes the enforcement of those property rights: notice, an
      // appraisal that forbids the fractional discount, a right of first refusal, and an
      // open-market sale, plus the federal provisions that reference it.
      "15 · A model statute, four protections, and a federal preference",
    ],
  },
  {
    id: "history.harlem-renaissance-black-press",
    claim: "Teaches the Harlem Renaissance, the New Negro, and the Black press as an engine of the Migration.",
    courseSlugs: ["great-migration"],
    lessons: [
      "The Great Migration, Lesson 6 · The Black press as engine: the Chicago Defender",
      "The Great Migration, Lesson 7 · The Harlem Renaissance & the New Negro",
    ],
  },
  {
    id: "history.triangle-fire-debs",
    claim: "Teaches Progressive-Era labor: the Triangle fire and Debs' socialist movement.",
    courseSlugs: ["history-of-unions"],
    lessons: [
      "The History of Unions, Lesson 8 · The Triangle fire, 1911, and what it actually changed",
      "The History of Unions, Lesson 6 · Homestead, Pullman (Eugene Debs and the socialist movement)",
    ],
  },
  {
    id: "history.migration-streams-arrival",
    claim: "Teaches the Great Migration's routes, arrival cities, and community institutions.",
    courseSlugs: ["great-migration"],
    lessons: [
      "The Great Migration, Lesson 4 · Routes and railroads: the three streams",
      "The Great Migration, Lesson 5 · Arrival: Chicago, Detroit, New York, and the Pacific Northwest",
      "The Great Migration, Lesson 9 · Faith, family & mutual aid",
    ],
  },
  {
    id: "history.wagner-act",
    claim: "Teaches the Wagner Act, what it created, and precisely who it excluded.",
    courseSlugs: ["history-of-unions"],
    lessons: [
      "The History of Unions, Lesson 9 · 1935: the year organizing became a right (the Wagner Act)",
      "The History of Unions, Lesson 10 · The hole in the law: who the Wagner Act left out",
    ],
  },
  {
    id: "history.migration-civil-rights-politics",
    claim: "Teaches the Black urban vote the Migration created and its civil-rights politics.",
    courseSlugs: ["great-migration"],
    lessons: ["The Great Migration, Lesson 11 · Politics & civil rights"],
  },
  {
    id: "history.labor-civil-rights",
    claim: "Teaches the labor half of the civil-rights movement: Randolph to Memphis, and unions' own colour bar.",
    courseSlugs: ["history-of-unions"],
    lessons: [
      "The History of Unions, Lesson 16 · The colour bar: unions' own history of exclusion",
      "The History of Unions, Lesson 17 · Randolph to Memphis: the labor half of the civil-rights movement",
    ],
  },
  {
    id: "history.nafta-usmca-labor",
    claim: "Teaches NAFTA→USMCA from the labor side, including the Rapid Response Mechanism and its limits.",
    courseSlugs: ["labor-mexico"],
    lessons: [
      "Mexico, Lesson 7 · Mexico rewrites its labor law, and the 68-year gap that explains why",
      "Mexico, Lesson 10 · The Rapid Response Mechanism: an international labor rule with teeth",
      "Mexico, Lesson 12 · The limits, honestly: the cases the United States lost",
    ],
  },
  {
    id: "history.taft-hartley-patco",
    claim: "Teaches the rollback of New Deal labor law: Taft-Hartley 1947 and PATCO 1981.",
    courseSlugs: ["history-of-unions"],
    lessons: [
      "The History of Unions, Lesson 13 · Taft-Hartley, 1947: what the law took back",
      "The History of Unions, Lesson 14 · PATCO, 1981, and reading the decline honestly",
    ],
  },
  {
    id: "history.migration-primary-sources",
    claim: "Points every lesson to a real archive and turns an unsupported statistic into a limitations-of-evidence lesson.",
    courseSlugs: ["great-migration"],
    lessons: [
      "The Great Migration · every lesson carries a primary-source pointer to its real archive",
      "The Great Migration, Lesson 5 · Arrival (the Philadelphia “500% growth” claim, checked against the raw census figures it fails)",
    ],
  },
  {
    id: "history.solidarnosc-cold-war",
    claim: "Teaches the Cold War's end in Eastern Europe through Poland: Solidarność, martial law, 1989.",
    courseSlugs: ["labor-poland"],
    lessons: [
      "Poland: Solidarność, Lesson 3 · A workers' state with a worker problem",
      "Poland: Solidarność, Lesson 7 · 13 December 1981: the state answers (martial law)",
      "Poland: Solidarność, Lesson 8 · 1989: a union negotiates a state out of existence",
    ],
  },
  {
    id: "history.poland-1989-democratization",
    claim: "Teaches Poland's 1989 democratization and its economic price (shock therapy).",
    courseSlugs: ["labor-poland"],
    lessons: [
      "Poland: Solidarność, Lesson 8 · 1989: a union negotiates a state out of existence",
      "Poland: Solidarność, Lesson 9 · What winning cost: shock therapy",
    ],
  },

  // ══ Health & wellness catalog ═══════════════════════════════════════════════
  {
    id: "health.oral-health-behaviors",
    claim: "Teaches oral-health behaviors tied to their measured effects, with the evidence graded honestly.",
    courseSlugs: ["dental-health-101"],
    lessons: [
      "Dental Health 101, Lessons 2-5 · brushing, flossing, fluoride, and diet, each tied to its measured effect",
    ],
  },
  {
    id: "health.tracker-behavior-metrics",
    claim: "Teaches reading behaviors against your own resting heart rate, steps, sleep, and activity.",
    courseSlugs: ["read-your-bodys-data"],
    lessons: [
      "Read Your Body's Data · the whole course: behaviors read against your own resting heart rate, steps, sleep, and activity",
    ],
  },
  {
    id: "health.dental-care-access",
    claim: "Analyzes what regular dental care catches, and the mouth-body evidence, honestly bounded.",
    courseSlugs: ["dental-health-101"],
    lessons: [
      "Dental Health 101, Lesson 6 · Regular dental visits: what a checkup actually catches",
      "Dental Health 101, Lessons 7-9 · the mouth-body connection: gum disease, diabetes, and heart disease",
    ],
  },
  {
    id: "health.evaluate-dental-evidence",
    claim: "Teaches evaluating health information: evidence hierarchies, Cochrane reviews, myths debunked.",
    courseSlugs: ["dental-health-101"],
    lessons: [
      "Dental Health 101, Lesson 3 · Flossing and interdental cleaning: what the evidence actually shows",
      "Dental Health 101, Lesson 10 · Common dental myths, debunked",
    ],
  },
  {
    id: "health.health-product-claims",
    claim: "Teaches evaluating health-product and supplement marketing, and verifying claims yourself.",
    courseSlugs: ["spotting-misleading-marketing"],
    lessons: [
      "Spotting Misleading Marketing, Lesson 7 · Health, supplements, and “structure/function” claims",
      "Spotting Misleading Marketing, Lesson 10 · How to verify a claim (and follow the money)",
    ],
  },
  {
    id: "health.blueprint-goal-plan",
    claim: "Has the learner build a data-grounded 90-day personal health blueprint as the capstone.",
    courseSlugs: ["read-your-bodys-data"],
    lessons: [
      "Read Your Body's Data · The Capstone: My Health Blueprint (a 90-day plan built from five weeks of your own data)",
    ],
  },
  {
    id: "health.woop-goal-setting",
    claim: "Walks the learner through setting a goal and writing the plan with mental contrasting + implementation intentions.",
    courseSlugs: ["woop-science-of-doing-it"],
    lessons: [
      "WOOP, Lesson 16 · The four steps: wish, outcome, obstacle, plan",
      "WOOP, Lesson 17 · Your turn: run it, now, on the goal you wrote down in Lesson 1",
    ],
  },
  {
    id: "health.woop-obstacle-strategies",
    claim: "Teaches obstacle-first strategies (mental contrasting, if-then plans) with trial evidence including health behaviors.",
    courseSlugs: ["woop-science-of-doing-it"],
    lessons: [
      "WOOP, Lesson 7 · The obstacle is inside you (this is where most people fail)",
      "WOOP, Lesson 13 · How to write an if-then that actually fires",
      "WOOP, Lesson 18 · The six ways people run it wrong",
    ],
  },
  {
    id: "health.n-of-1-implement-adjust",
    claim: "Has the learner implement, analyze, and adjust a plan via an N-of-1 experiment on their own data.",
    courseSlugs: ["read-your-bodys-data"],
    lessons: [
      "Read Your Body's Data · What an N-of-1 Experiment Is / Designing Your N-of-1",
      "Read Your Body's Data · Analyzing Results and Iterating",
      "Read Your Body's Data · Your System Architecture: Triggers, Logging, Review",
    ],
  },

  // ══ Physical education catalog ══════════════════════════════════════════════
  {
    id: "pe.sport-strategy-knowledge",
    claim: "Teaches sport concepts, principles, strategies, terminology, and tactics in depth, sport by sport.",
    courseSlugs: [
      "golf-play-know-work",
      "tennis",
      "football",
      "pickleball",
      "lacrosse-creators-game",
      "croquet",
    ],
    lessons: [
      "Golf, Lessons 16-21 · course management, reading the shot, the World Handicap System",
      "Tennis, Lessons 13-17 · the first four shots, Serve +1, court geometry",
      "Football, Lessons 15-18 · formations, pressing, and watching a match like an analyst",
      "Pickleball, Lessons 11-14 · geometry, the third shot, dinking",
      "Lacrosse, Lessons 11-15 · the five fundamentals, offense, defense, transition",
      "Croquet, Lessons 14-15 · the four-ball break and the leave",
    ],
  },
  {
    id: "pe.wearable-tech-activity",
    claim: "Has the learner apply wearables and a daily log to support their own activity habits.",
    courseSlugs: ["read-your-bodys-data"],
    lessons: [
      "Read Your Body's Data · Pick Your Device and Where to Log It",
      "Read Your Body's Data · Setting Up Your Device and a Baseline Protocol",
      "Read Your Body's Data · Intensity Minutes: The Strongest Longevity Metric",
    ],
  },
  {
    id: "pe.fitness-plan-blueprint",
    claim: "Has the learner design and implement a fitness plan: assessment, goals, activities, log, 90-day timeline.",
    courseSlugs: ["read-your-bodys-data"],
    lessons: [
      "Read Your Body's Data · Designing Your N-of-1",
      "Read Your Body's Data · The Capstone: My Health Blueprint (assessment, goals, activities, log, 90-day timeline)",
    ],
  },

  // ══ Media literacy catalog ══════════════════════════════════════════════════
  {
    id: "media.marketing-omissions",
    claim: "Teaches omission, disclosure, and source reliability as everyday consumer skills.",
    courseSlugs: ["spotting-misleading-marketing"],
    lessons: [
      "Spotting Misleading Marketing, Lesson 3 · Weasel words and what the fine print takes back",
      "Spotting Misleading Marketing, Lesson 5 · Fake reviews, astroturfing, and undisclosed #ads",
    ],
  },
  {
    id: "media.misleading-statistics",
    claim: "Teaches named persuasion tactics, cherry-picked statistics, and truncated charts.",
    courseSlugs: ["spotting-misleading-marketing"],
    lessons: [
      "Spotting Misleading Marketing, Lesson 8 · Misleading statistics and charts",
      "Spotting Misleading Marketing, Lesson 4 · Fake urgency, fake scarcity, and fake discounts",
    ],
  },

  // ── State civics: Alabama (state-civics-al was written FROM Alabama's own sources) ──
  // NOTE: Alabama's grade-12 United States Government course (2010 Alabama Course of Study:
  // Social Studies) reaches Alabama's OWN government explicitly through Standard 5, which directs
  // students to compare state and local governments and, by name, to analyze "the Constitution of
  // Alabama of 1901" — so, unlike the abstract-concept states, the Alabama flagship's structure
  // lessons have a genuine home, mapped there. Alabama writes its OWN ELA, mathematics, and science
  // standards (it is NOT a Common Core or NGSS state); data/al.ts publishes those subjects as
  // deferred gaps (fetch-or-don't-cite), not denials. Alabama is BESPOKE-heavy.
  {
    id: "civics.al-constitution-home-rule",
    claim:
      "Teaches Alabama's Constitution of 1901, which grew into the longest constitution in the world, with more than 900 (often local) amendments, and the 2022 recompiled 'Constitution of Alabama 2022' that removed racist language and reorganized the text, explaining that Alabama's weak-home-rule tradition centralized power in the Montgomery Legislature so that even local matters often required statewide constitutional amendments.",
    courseSlugs: ["state-civics-al"],
    lessons: [
      "Alabama Civics, Lesson 1 · The longest constitution in the world (and the 2022 recompile)",
      "Alabama Civics, Lesson 2 · Weak home rule and Alabama's large plural executive",
    ],
  },
  {
    id: "civics.al-plural-executive",
    claim:
      "Teaches Alabama's large plural executive, the Governor, a separately elected Lieutenant Governor (who can be of a different party), Attorney General, Secretary of State, Treasurer, Auditor, and Commissioner of Agriculture and Industries, plus the elected Public Service Commission and State Board of Education, and its comparatively weak governor's veto, which the Legislature can override with only a simple majority.",
    courseSlugs: ["state-civics-al"],
    lessons: [
      "Alabama Civics, Lesson 2 · Weak home rule and Alabama's large plural executive",
    ],
  },
  {
    id: "civics.al-legislature-courts",
    claim:
      "Teaches Alabama's Legislature (a 105-member House of Representatives and a 35-member Senate, all on 4-year terms) and its openly PARTISAN elected judiciary: the 9-justice Supreme Court of Alabama and two separate intermediate appellate courts (the Court of Civil Appeals and the Court of Criminal Appeals), all elected statewide with party labels on the ballot to 6-year terms.",
    courseSlugs: ["state-civics-al"],
    lessons: [
      "Alabama Civics, Lesson 3 · The Legislature and Alabama's partisan-elected judiciary",
    ],
  },
  {
    id: "civics.al-lawmaking-amendments",
    claim:
      "Teaches how a bill becomes an Alabama law (introduction, committee, floor votes in both chambers, then the Governor's signature or weak veto) and that Alabama has no statewide citizen initiative, so constitutional amendments are proposed by the Legislature and ratified by voters, which, given weak home rule, is why Alabamians vote on so many (often local) amendments.",
    courseSlugs: ["state-civics-al"],
    lessons: [
      "Alabama Civics, Lesson 3 · The Legislature and Alabama's partisan-elected judiciary",
    ],
  },
  {
    id: "civics.al-local-government",
    claim:
      "Teaches Alabama local government as Alabama's: 67 counties governed by elected county commissions (plus separately elected sheriff, probate judge, and tax officials), cities and towns, and school systems, but limited by weak home rule, so counties often need state legislative action or a constitutional amendment for many local decisions.",
    courseSlugs: ["state-civics-al"],
    lessons: [
      "Alabama Civics, Lesson 4 · Local government and how to take part",
    ],
  },
  {
    id: "civics.al-elections-involved",
    claim:
      "Teaches Alabama's election specifics (a photo-ID requirement and comparatively restrictive, generally excuse-required absentee voting, administered by county officials and confirmed at sos.alabama.gov) and how to take part where you live: watching your legislative delegation because weak home rule sends local matters to Montgomery, reading the many amendments on the ballot, and showing up at county commissions, city councils, and school boards.",
    courseSlugs: ["state-civics-al"],
    lessons: [
      "Alabama Civics, Lesson 4 · Local government and how to take part",
    ],
  },

  // ── State civics: Louisiana (state-civics-la was written FROM Louisiana's own sources) ──
  // NOTE: Louisiana's High School Civics course (2022 Louisiana Student Standards for Social
  // Studies) reaches Louisiana's OWN government explicitly and in three places — C.9.i (the
  // Louisiana State Constitution over time, compared with the U.S. Constitution), C.9.j (the
  // historical connection between Civil Law, the Napoleonic Code, and Louisiana's system of laws),
  // and C.11.k (local and parish governments, police juries, and home rule charters) — so the
  // Louisiana flagship's most distinctive lessons map 1:1. Louisiana replaced Common Core with its
  // own Louisiana Student Standards for ELA and Mathematics, and its science is Louisiana's own
  // (2017, NGSS-BASED but Louisiana's own document); data/la.ts publishes those as deferred gaps —
  // NOT blind-aliased to any shared framework without a text comparison. Louisiana is BESPOKE-heavy.
  {
    id: "civics.la-civil-law",
    claim:
      "Teaches Louisiana's defining difference: it is the only U.S. state whose legal system is built on CIVIL LAW (the French and Spanish, ultimately Roman/Napoleonic, tradition organized in a Civil Code) rather than English common law, with distinctive vocabulary, parishes, usufruct, forced heirship, that traces to its French and Spanish colonial past. Louisiana became the 18th state on April 30, 1812.",
    courseSlugs: ["state-civics-la"],
    lessons: [
      "Louisiana Civics, Lesson 1 · Louisiana's defining difference: a civil-law state",
    ],
  },
  {
    id: "civics.la-constitution-branches",
    claim:
      "Teaches Louisiana's Constitution of 1974 (its eleventh) and its three branches: a bicameral Legislature of 105 representatives and 39 senators on 4-year terms with a three-consecutive-term (12-year) limit, a plural executive of seven separately elected statewide officials (Governor, Lieutenant Governor, Secretary of State, Attorney General, Treasurer, and the Commissioners of Agriculture and Forestry and of Insurance), and a Governor whose veto the Legislature overrides by a two-thirds vote of each chamber.",
    courseSlugs: ["state-civics-la"],
    lessons: [
      "Louisiana Civics, Lesson 2 · The Constitution of 1974 and the three branches",
    ],
  },
  {
    id: "civics.la-jungle-primary",
    claim:
      "Teaches Louisiana's 'jungle primary' (the open primary): all candidates of every party appear on one ballot in the first round, a candidate who wins an outright majority takes the office with no runoff, and otherwise the top two finishers advance to a runoff even if they belong to the same party, unlike Washington's or California's top-two, where two candidates always advance.",
    courseSlugs: ["state-civics-la"],
    lessons: [
      "Louisiana Civics, Lesson 3 · Louisiana's 'jungle primary' (the open primary)",
    ],
  },
  {
    id: "civics.la-lawmaking-amendments",
    claim:
      "Teaches how a bill becomes a Louisiana law (introduction, committee, floor votes in both chambers, then the Governor's signature, veto, or line-item veto, with a two-thirds override and even a veto-override session) and that Louisiana has no general citizen initiative, so only constitutional amendments, proposed by a two-thirds vote of each chamber, reach voters for ratification, which they do often.",
    courseSlugs: ["state-civics-la"],
    lessons: [
      "Louisiana Civics, Lesson 4 · How a bill becomes a Louisiana law",
    ],
  },
  {
    id: "civics.la-parishes",
    claim:
      "Teaches Louisiana local government as Louisiana's: 64 PARISHES rather than counties (the only state to use the term, a legacy of its French and Spanish Catholic colonial past), governed by a traditional Police Jury or by a parish president and council under a home-rule charter, with consolidated city-parish governments such as New Orleans and Baton Rouge.",
    courseSlugs: ["state-civics-la"],
    lessons: [
      "Louisiana Civics, Lesson 5 · Parishes: Louisiana's counties by another name",
    ],
  },
  {
    id: "civics.la-courts-elections-involved",
    claim:
      "Teaches how Louisiana elects its judges (including a 7-justice Supreme Court elected from geographic districts to 10-year terms, using the same open-primary format) and its voting rules (ID with a fallback affidavit, early in-person voting, and qualifying-reason absentee voting administered by the Secretary of State and parish Registrars of Voters), and how to take part where you live through police juries, parish councils, city councils, and school boards.",
    courseSlugs: ["state-civics-la"],
    lessons: [
      "Louisiana Civics, Lesson 6 · Judges, voting, and how to take part",
    ],
  },
  // ── State civics: Iowa (state-civics-ia was written FROM Iowa's own sources) ──
  // NOTE: Iowa writes its OWN social studies standards (the Iowa Academic Standards for Social
  // Studies, current January 2026 revision, C3-informed — not Common Core). Its High School
  // Civics/Government course names Iowa's own government explicitly and in three places —
  // SS.9-12.Gov.18 (the government of the State of Iowa), SS.9-12.Gov.20 (Iowa's local governments),
  // and SS.9-12.Gov.13 (Iowa election law, absentee voting, the Iowa Caucuses, and redistricting) —
  // so the Iowa flagship's most distinctive lessons map 1:1. data/ia.ts gives them a home and also
  // transcribes Iowa's own literacy (ELA) standards VERBATIM (Iowa revised some Common Core codes, so
  // they are NOT blind-aliased to the shared framework). Iowa is INHERIT-heavy with a bespoke frame.
  {
    id: "civics.ia-caucuses",
    claim:
      "Teaches Iowa's precinct caucuses, neighborhood party meetings (not ballot primaries) that traditionally opened the presidential nominating season 'first in the nation,' giving a small farm state outsized, face-to-face retail-campaign influence, while flagging that the nominating calendar has recently shifted, so exact 'first' status varies by party and year (confirm at sos.iowa.gov). Iowa governs under its Constitution of 1857 and became the 29th state on December 28, 1846.",
    courseSlugs: ["state-civics-ia"],
    lessons: [
      "Iowa Civics, Lesson 1 · The Iowa caucuses: going first in presidential politics",
    ],
  },
  {
    id: "civics.ia-redistricting",
    claim:
      "Teaches Iowa's nationally admired nonpartisan redistricting: the nonpartisan Legislative Services Agency (LSA) draws Iowa's legislative and congressional maps on neutral criteria (equal population, compact districts, respect for county and city lines) and is forbidden from considering past election results, incumbents' addresses, or party registration; the Legislature then votes the maps up or down, a model widely cited for reducing gerrymandering.",
    courseSlugs: ["state-civics-ia"],
    lessons: [
      "Iowa Civics, Lesson 2 · Iowa's nonpartisan redistricting: a national model",
    ],
  },
  {
    id: "civics.ia-executive-legislature",
    claim:
      "Teaches Iowa's plural executive (the Governor and Lieutenant Governor on a joint ticket, plus a separately elected Secretary of State, Attorney General, State Treasurer, State Auditor, and Secretary of Agriculture, a fitting office for a major farm state, all on 4-year terms) and the Iowa General Assembly (a 100-member House on 2-year terms and a 50-member Senate on 4-year terms), with the Governor's strong item veto on appropriations and a two-thirds override.",
    courseSlugs: ["state-civics-ia"],
    lessons: [
      "Iowa Civics, Lesson 3 · The executive and the General Assembly",
    ],
  },
  {
    id: "civics.ia-judiciary",
    claim:
      "Teaches Iowa's merit-selection judiciary (the 'Missouri Plan'): a State Judicial Nominating Commission screens applicants and sends the Governor a list, the Governor appoints, and the judge later faces voters in a nonpartisan yes/no retention election; the Iowa Supreme Court has 7 justices, and Iowa's 2010 removal of three justices showed retention votes are real.",
    courseSlugs: ["state-civics-ia"],
    lessons: [
      "Iowa Civics, Lesson 3 · The executive and the General Assembly",
    ],
  },
  {
    id: "civics.ia-lawmaking",
    claim:
      "Teaches how a bill becomes an Iowa law (introduction, committee, floor votes in both chambers, then the Governor's signature, veto with a two-thirds override, or item veto of appropriations) and that Iowa has NO statewide citizen initiative for general laws, an unusual gap: constitutional amendments must be passed by two consecutive General Assemblies and then ratified by the voters.",
    courseSlugs: ["state-civics-ia"],
    lessons: [
      "Iowa Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.ia-local-government",
    claim:
      "Teaches Iowa local government as Iowa's: 99 counties (a famously large number for the state's size) governed by elected boards of supervisors and other elected county officials, cities under a strong home-rule tradition, townships and special districts, and locally run school districts.",
    courseSlugs: ["state-civics-ia"],
    lessons: [
      "Iowa Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.ia-elections",
    claim:
      "Teaches Iowa's election specifics, early/absentee voting and a voter-ID requirement, administered by county auditors, with early-voting windows and deadlines adjusted in recent years, and a standing flag to confirm the current rules at sos.iowa.gov before voting.",
    courseSlugs: ["state-civics-ia"],
    lessons: [
      "Iowa Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.ia-get-involved",
    claim:
      "Teaches getting involved where you live, Iowa edition, attending your precinct caucus (a hands-on way to shape party business and, in presidential years, register a preference), registering and voting under current sos.iowa.gov rules, showing up at county boards of supervisors, city councils, and school boards, contacting your one Representative and one Senator in Des Moines, and running for local office.",
    courseSlugs: ["state-civics-ia"],
    lessons: [
      "Iowa Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  // ── State civics: Mississippi (state-civics-ms was written FROM Mississippi's own sources) ──
  // NOTE: Mississippi's College- and Career-Readiness Standards for the Social Studies (2018) reach
  // Mississippi's OWN government explicitly in the Mississippi Studies course: MS.10 ("Analyze the
  // structure and function of local and state government in Mississippi") is a genuine 1:1 home for
  // the Mississippi flagship's own-structure lessons (the 1890 constitution, the powerful Lieutenant
  // Governor, the 82-county board-of-supervisors layer, the nonpartisan elected judiciary). The
  // required US Government course (USG.1-7) is FEDERAL and carries the general civics ladder, with a
  // media-literacy home at USG.6.7/6.8. data/ms.ts also transcribes Mississippi's own literacy (ELA)
  // standards VERBATIM (Common-Core-derived, but MS revised RH.11-12.6, so NOT blind-aliased). MS is
  // BESPOKE-leaning.
  {
    id: "civics.ms-recent-changes",
    claim:
      "Teaches that Mississippi's rules and symbols changed recently: in 2020 voters approved a constitutional amendment removing an 1890 Jim Crow-era rule that required a candidate for Governor or statewide office to win BOTH a majority of the popular vote AND a majority of the 122 state House districts (or the House would choose the winner), replacing it with a popular-majority-or-runoff system; and in 2020 Mississippi retired the last U.S. state flag carrying the Confederate battle emblem and voters approved a new 'In God We Trust'/Magnolia flag. Mississippi became the 20th state on December 10, 1817, and still governs under its much-amended Constitution of 1890.",
    courseSlugs: ["state-civics-ms"],
    lessons: [
      "Mississippi Civics, Lesson 1 · A state that changed: the 2020 election rule and the new flag",
    ],
  },
  {
    id: "civics.ms-executive",
    claim:
      "Teaches Mississippi's large plural executive (a Governor and a separately elected Lieutenant Governor, who can be from a different party, plus a separately elected Secretary of State, Attorney General, Treasurer, Auditor, Insurance Commissioner, and Commissioner of Agriculture and Commerce, and the elected Public Service and Transportation Commissions) and that Mississippi's Lieutenant Governor is one of the most powerful in the nation, presiding over the state Senate and strongly controlling its committees, calendar, and which bills advance; statewide officers serve 4-year terms elected in odd-numbered years (for example 2023 and 2027).",
    courseSlugs: ["state-civics-ms"],
    lessons: [
      "Mississippi Civics, Lesson 2 · A large plural executive and an unusually powerful Lieutenant Governor",
    ],
  },
  {
    id: "civics.ms-legislature-initiative",
    claim:
      "Teaches Mississippi's Legislature (a 122-member House of Representatives and a 52-member Senate, all on 4-year terms, with the Lieutenant Governor wielding strong influence over the Senate) and how a bill becomes a Mississippi law, and that Mississippi's citizen ballot-initiative process is currently NOT in effect: its formula required signatures gathered equally from five congressional districts, but Mississippi dropped to four U.S. House seats after the 2000 census, so in May 2021 the Mississippi Supreme Court ruled the entire initiative process invalid until the Legislature and voters adopt a fix.",
    courseSlugs: ["state-civics-ms"],
    lessons: [
      "Mississippi Civics, Lesson 3 · The Legislature, and why Mississippi's initiative doesn't work right now",
    ],
  },
  {
    id: "civics.ms-judiciary",
    claim:
      "Teaches how Mississippi picks its judges: it ELECTS them on a NONPARTISAN ballot (no party label appears next to their names), with a 9-justice Mississippi Supreme Court elected from districts to 8-year terms, and Court of Appeals, Circuit, and Chancery judges likewise elected nonpartisan; when a seat opens mid-term the Governor appoints a replacement who then stands for election.",
    courseSlugs: ["state-civics-ms"],
    lessons: [
      "Mississippi Civics, Lesson 4 · Judges, local government, and how to take part",
    ],
  },
  {
    id: "civics.ms-local-government",
    claim:
      "Teaches Mississippi local government as Mississippi's: 82 counties, each governed by an elected board of supervisors from five supervisor districts (or 'beats'), plus other elected county officials (sheriff, chancery and circuit clerks, tax officials), with cities and towns providing municipal services and school and special districts rounding out local government.",
    courseSlugs: ["state-civics-ms"],
    lessons: [
      "Mississippi Civics, Lesson 4 · Judges, local government, and how to take part",
    ],
  },
  {
    id: "civics.ms-elections",
    claim:
      "Teaches Mississippi's election specifics, a photo-ID requirement and comparatively limited early/absentee options (an excuse is generally required for absentee, and Mississippi has been slower than many states to adopt no-excuse early voting), administered by county election officials, with big elections falling in odd years, and a standing flag to confirm the current rules at sos.ms.gov before voting.",
    courseSlugs: ["state-civics-ms"],
    lessons: [
      "Mississippi Civics, Lesson 4 · Judges, local government, and how to take part",
    ],
  },
  {
    id: "civics.ms-get-involved",
    claim:
      "Teaches getting involved where you live, Mississippi edition, registering and voting with photo ID (checking absentee eligibility and Mississippi's odd-year calendar at sos.ms.gov), showing up at your county board of supervisors, city council, and school board, contacting your one Representative and one Senator in Jackson, watching for a legislative fix that would restore the citizen initiative, and running for local office.",
    courseSlugs: ["state-civics-ms"],
    lessons: [
      "Mississippi Civics, Lesson 4 · Judges, local government, and how to take part",
    ],
  },

  // ── State civics: New Mexico (state-civics-nm was written FROM New Mexico's own sources) ──
  // New Mexico's 2022 Social Studies Standards (bespoke, effective 2023) give the flagship a
  // genuine home: 9-12.Civ.29 ("Explain the unique features and processes of New Mexico's
  // constitution"), 9-12.Civ.30 (the contributions of New Mexico's diverse populations to its
  // government), and 9-12.Civ.31 (challenges and opportunities among New Mexico's government
  // entities) are near-1:1 with the flagship's bilingual-constitution, diverse-populations, and
  // state-structure lessons. The federal ladder + citizenship standards carry the general civics
  // claims. All mapped in data/nm.ts.
  {
    id: "civics.nm-bilingual-constitution",
    claim:
      "Teaches New Mexico's 1912 constitution and its special protections for Spanish-speaking citizens, the right to vote, hold office, serve on juries, and receive an equal education regardless of ability to read or write English or Spanish, making New Mexico effectively the most bilingual state.",
    courseSlugs: ["state-civics-nm"],
    lessons: [
      "New Mexico Civics, Lesson 1 · New Mexico's bilingual constitution and its cultures",
    ],
  },
  {
    id: "civics.nm-tribal-nations",
    claim:
      "Teaches the sovereign tribal nations within New Mexico, 19 Pueblos plus the Navajo Nation and Apache tribes, as governments with their own laws and courts, an essential part of the state's civic landscape.",
    courseSlugs: ["state-civics-nm"],
    lessons: [
      "New Mexico Civics, Lesson 1 · New Mexico's bilingual constitution and its cultures",
      "New Mexico Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.nm-unpaid-legislature",
    claim:
      "Teaches New Mexico's Legislature, the only fully volunteer (unpaid) state legislature in the nation, with a 70-member House and 42-member Senate that alternates a 60-day session in odd years and a 30-day budget session in even years.",
    courseSlugs: ["state-civics-nm"],
    lessons: [
      "New Mexico Civics, Lesson 2 · The only unpaid legislature in the nation",
    ],
  },
  {
    id: "civics.nm-executive",
    claim:
      "Teaches New Mexico's plural executive: the Governor and Lieutenant Governor, the Secretary of State, the Attorney General, the State Treasurer, the State Auditor, and the Commissioner of Public Lands, all serving 4-year terms with term limits.",
    courseSlugs: ["state-civics-nm"],
    lessons: [
      "New Mexico Civics, Lesson 3 · The executive and how New Mexico picks its judges",
    ],
  },
  {
    id: "civics.nm-courts",
    claim:
      "Teaches New Mexico's distinctive hybrid judicial selection, a nominating commission and gubernatorial appointment, then a partisan election, then nonpartisan yes/no retention, and its 5-justice Supreme Court.",
    courseSlugs: ["state-civics-nm"],
    lessons: [
      "New Mexico Civics, Lesson 3 · The executive and how New Mexico picks its judges",
    ],
  },
  {
    id: "civics.nm-lawmaking",
    claim:
      "Teaches how a bill becomes a New Mexico law, the Governor's line-item veto and the two-thirds override, and that New Mexico has no statewide citizen initiative, constitutional amendments are referred by the Legislature to the voters, with the language-rights provisions especially hard to amend.",
    courseSlugs: ["state-civics-nm"],
    lessons: [
      "New Mexico Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.nm-local-government",
    claim:
      "Teaches New Mexico local government as New Mexico's: 33 counties governed by elected county commissions, plus cities, towns, and villages, alongside the sovereign tribal nations that govern their own lands.",
    courseSlugs: ["state-civics-nm"],
    lessons: [
      "New Mexico Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.nm-get-involved",
    claim:
      "Teaches getting involved where you live, New Mexico edition, registering and voting (including same-day registration), serving in the unpaid Legislature as civic volunteering, and showing up at county commissions, councils, school boards, and tribal governments.",
    courseSlugs: ["state-civics-nm"],
    lessons: [
      "New Mexico Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },

  // ── State civics: Nevada (state-civics-nv was written FROM Nevada's own sources) ──
  // Nevada's 2018 Social Studies Standards fold civics into ONE Grade 9-12 "Civics & Economics"
  // course (codes SS.9-12.CE.<n>). Two standards are specifically about Nevada — SS.9-12.CE.19
  // ("Compare and contrast the U.S. and Nevada constitutions") and SS.9-12.CE.18 (Nevada politics)
  // — plus SS.9-12.CE.51 (Nevada's economy), giving the flagship its own-state home for the 1864
  // "Battle Born" constitution, the "None of These Candidates" ballot, gaming regulation and the
  // no-income-tax structure, the biennial Legislature, and the two-election amendment rule. The
  // federal C-ladder standards carry the general civics claims. All mapped in data/nv.ts.
  {
    id: "civics.nv-none-of-these-candidates",
    claim:
      "Teaches Nevada's “None of These Candidates”, a statewide-ballot protest option (since 1976) found in no other state, and the fact that it is non-binding: even if it wins the most votes, the highest-finishing actual candidate still takes office. Also teaches Nevada's Constitution of 1864 and the “Battle Born” story.",
    courseSlugs: ["state-civics-nv"],
    lessons: [
      "Nevada Civics, Lesson 1 · “None of These Candidates”: a ballot option found only in Nevada",
    ],
  },
  {
    id: "civics.nv-gaming-taxes",
    claim:
      "Teaches Nevada's gaming (casino) regulation, the Gaming Control Board and the Gaming Commission, and how gaming taxes and tourism revenue let Nevada operate with no state personal income tax.",
    courseSlugs: ["state-civics-nv"],
    lessons: [
      "Nevada Civics, Lesson 2 · Gaming regulation and why Nevada has no income tax",
    ],
  },
  {
    id: "civics.nv-executive-legislature",
    claim:
      "Teaches Nevada's plural executive (a separately elected Governor and Lieutenant Governor, Secretary of State, Attorney General, Treasurer, and Controller) and its part-time, biennial Legislature, a 42-member Assembly and 21-member Senate that meets only in odd-numbered years for a constitutionally limited 120 days, with term limits.",
    courseSlugs: ["state-civics-nv"],
    lessons: [
      "Nevada Civics, Lesson 3 · The executive and a Legislature that meets every other year",
    ],
  },
  {
    id: "civics.nv-courts",
    claim:
      "Teaches Nevada's elected judiciary, judges chosen on a nonpartisan ballot to 6-year terms, with a Court of Appeals and a 7-justice Nevada Supreme Court.",
    courseSlugs: ["state-civics-nv"],
    lessons: [
      "Nevada Civics, Lesson 3 · The executive and a Legislature that meets every other year",
    ],
  },
  {
    id: "civics.nv-direct-democracy",
    claim:
      "Teaches Nevada's initiative and referendum, and its distinctive two-election rule: a citizen-initiated constitutional amendment must be approved by the voters in two consecutive general elections before it takes effect.",
    courseSlugs: ["state-civics-nv"],
    lessons: [
      "Nevada Civics, Lesson 4 · Direct democracy: the two-election rule for citizen amendments",
    ],
  },
  {
    id: "civics.nv-lawmaking",
    claim:
      "Teaches how a bill becomes a Nevada law in the biennial session, introduction, committee, floor votes, and the Governor's sign/veto with a two-thirds override, alongside the citizen initiative and referendum as a lawmaking backstop.",
    courseSlugs: ["state-civics-nv"],
    lessons: [
      "Nevada Civics, Lesson 4 · Direct democracy: the two-election rule for citizen amendments",
    ],
  },
  {
    id: "civics.nv-local-government",
    claim:
      "Teaches Nevada local government as Nevada's: 16 counties plus Carson City (an independent consolidated city-county), county-based school districts, and municipal cities and towns.",
    courseSlugs: ["state-civics-nv"],
    lessons: [
      "Nevada Civics, Lesson 5 · Local government and how to take part",
    ],
  },
  {
    id: "civics.nv-get-involved",
    claim:
      "Teaches getting involved where you live, Nevada edition, registering and voting (including same-day and automatic registration and mailed ballots to active voters), using the initiative and referendum, showing up at county commissions and city councils, and running for local office.",
    courseSlugs: ["state-civics-nv"],
    lessons: [
      "Nevada Civics, Lesson 5 · Local government and how to take part",
    ],
  },

  // ── State civics: New Hampshire (state-civics-nh was written FROM New Hampshire's own sources) ──
  // New Hampshire's K-12 Social Studies Curriculum Framework (June 2006) is example-based and
  // abstract, but its Civics strand names the NEW HAMPSHIRE Constitution and the New Hampshire
  // judicial system EXPLICITLY (SS:CV:12:2.1, SS:CV:12:2.3) — so, unlike the purely-federal states,
  // the New Hampshire flagship's own-government lessons (the 400-member citizen House, the elected
  // Executive Council, the appointed-to-70 judiciary, the town meeting) have a genuine home, mapped
  // in data/nh.ts. New Hampshire is INHERIT-heavy: it adopted the Common Core (as the "NH College
  // and Career Ready Standards", 2010) for ELA and the NGSS (2016) for science, so data/nh.ts adopts
  // the two shared frameworks and maps the bespoke 2006 social-studies frame (Civics, US/NH History,
  // World History, Economics) here.
  {
    id: "civics.nh-constitution",
    claim:
      "Teaches New Hampshire as “Live Free or Die”, the Constitution of 1784 (the second-oldest U.S. state constitution still in effect, after Massachusetts), whose Part First is a Bill of Rights, and that New Hampshire was the 9th and DECIDING state to ratify the U.S. Constitution on June 21, 1788, the ratification that put the Constitution into effect.",
    courseSlugs: ["state-civics-nh"],
    lessons: [
      "New Hampshire Civics, Lesson 1 · “Live Free or Die”: the 1784 Constitution and the 9th state",
    ],
  },
  {
    id: "civics.nh-general-court",
    claim:
      "Teaches New Hampshire's Legislature, the General Court, as New Hampshire's: a 400-member House of Representatives (one of the largest legislative bodies in the English-speaking world, roughly one representative per 3,300 residents, the most accessible representation in the nation) and a 24-member Senate, with legislators paid $100 a year, making it a genuinely citizen, near-volunteer legislature; both chambers serve 2-year terms.",
    courseSlugs: ["state-civics-nh"],
    lessons: [
      "New Hampshire Civics, Lesson 2 · The 400-member House: a citizen Legislature",
    ],
  },
  {
    id: "civics.nh-executive-council",
    claim:
      "Teaches New Hampshire's distinctive executive: the Governor serves a 2-year term (one of only two states, with Vermont) and there is NO Lieutenant Governor (the Senate President is next in line), and the Governor SHARES executive power with an elected five-member Executive Council that must approve state contracts, gubernatorial nominations and appointments (including judges), and pardons, a check on the executive found in almost no other state.",
    courseSlugs: ["state-civics-nh"],
    lessons: [
      "New Hampshire Civics, Lesson 3 · The Executive Council and how New Hampshire picks its judges",
    ],
  },
  {
    id: "civics.nh-courts",
    claim:
      "Teaches New Hampshire's judiciary as New Hampshire's: judges are NOT elected, the Governor nominates and the elected Executive Council confirms them, and they serve to a mandatory retirement age of 70, with a 5-member New Hampshire Supreme Court at the top that also issues advisory opinions to the Legislature and Governor on the constitutionality of proposed action.",
    courseSlugs: ["state-civics-nh"],
    lessons: [
      "New Hampshire Civics, Lesson 3 · The Executive Council and how New Hampshire picks its judges",
    ],
  },
  {
    id: "civics.nh-first-primary",
    claim:
      "Teaches New Hampshire's first-in-the-nation presidential primary, protected by a state law that directs the Secretary of State to set the date at least seven days before any similar contest, as the state's signature civic tradition and a central part of how the nation chooses its presidents.",
    courseSlugs: ["state-civics-nh"],
    lessons: [
      "New Hampshire Civics, Lesson 4 · How a bill becomes law, and the first-in-the-nation primary",
    ],
  },
  {
    id: "civics.nh-lawmaking",
    claim:
      "Teaches how a bill becomes a New Hampshire law in the General Court (introduction, committee, floor votes in both chambers, and the Governor's signature or veto with a two-thirds override) and that New Hampshire has NO statewide citizen initiative or referendum: constitutional amendments are proposed by three-fifths of the Legislature or by a constitutional convention (the voters are asked every ten years whether to hold one) and then ratified by a two-thirds vote of the people.",
    courseSlugs: ["state-civics-nh"],
    lessons: [
      "New Hampshire Civics, Lesson 4 · How a bill becomes law, and the first-in-the-nation primary",
    ],
  },
  {
    id: "civics.nh-town-meeting",
    claim:
      "Teaches New Hampshire local government as New Hampshire's: the annual town meeting, direct democracy in which residents vote the town and school budgets and the warrant articles themselves (with the SB 2 official-ballot referendum as the alternative many towns have adopted), alongside 10 counties with a limited role, plus cities and school districts, all funded heavily by the local property tax, since New Hampshire levies no broad-based personal income tax on wages and no general sales tax (the “New Hampshire Advantage”).",
    courseSlugs: ["state-civics-nh"],
    lessons: [
      "New Hampshire Civics, Lesson 5 · Town meeting, local government, and how to take part",
    ],
  },
  {
    id: "civics.nh-get-involved",
    claim:
      "Teaches getting involved where you live, New Hampshire edition, registering to vote (including Election-Day registration) and voting in the first-in-the-nation primary, speaking and voting at your annual town meeting, showing up at the select board or city council and the school board, contacting your state representative (with 400 House members, among the easiest legislators in the country to reach), and running for the House yourself.",
    courseSlugs: ["state-civics-nh"],
    lessons: [
      "New Hampshire Civics, Lesson 5 · Town meeting, local government, and how to take part",
    ],
  },

  // ── State civics: West Virginia (state-civics-wv was written FROM West Virginia's own sources) ──
  // West Virginia's Civics course standards (WVBE Policy 2520.4, the WVCCRS for Social Studies, SS.C.1
  // to SS.C.43) are, like most states', pitched at the U.S. system — there is no standard that names
  // the West Virginia Constitution the way New Hampshire's SS:CV:12:2.1 names New Hampshire's. But two
  // of West Virginia's standards are explicitly STATE-AND-LOCAL: SS.C.13 (the "local, state and
  // national judicial systems") and SS.C.20 (the "structure of local government" and how "state and
  // local government impact the lives of citizens"), and SS.C.1 asks students to "actively participate
  // ... through community service." Those give the West Virginia flagship's own-government lessons a
  // genuine home, mapped in data/wv.ts. West Virginia is a MIXED/BESPOKE state: it adopted then
  // REPEALED the Common Core (2015-16), so its ELA is now West Virginia's own (WV codes ELA.11.x, not
  // the CCSS codes — so it is mapped bespoke, never aliased to the shared Common Core file), and its
  // Civics course is West Virginia's own. Each state-specific claim below teaches WEST VIRGINIA'S
  // version of state government from its own official sources (wvlegislature.gov, sos.wv.gov,
  // courtswv.gov, and the West Virginia Constitution of 1872).
  {
    id: "civics.wv-origin-constitution",
    claim:
      "Teaches West Virginia's singular origin, the ONLY U.S. state created by breaking away from another state, its pro-Union western counties splitting from Virginia and joining the Union on June 20, 1863, a birth out of the Civil War itself (the U.S. Constitution normally forbids carving a new state out of an existing one without its consent), and that West Virginia governs today under its Constitution of 1872 (its second, replacing the 1863 founding constitution).",
    courseSlugs: ["state-civics-wv"],
    lessons: [
      "West Virginia Civics, Lesson 1 · The only state born by breaking away from another",
    ],
  },
  {
    id: "civics.wv-executive",
    claim:
      "Teaches West Virginia's plural executive as West Virginia's: voters elect several statewide officers to 4-year terms, the Governor, the Secretary of State (who runs elections), the Attorney General, the State Auditor, the State Treasurer, and the Commissioner of Agriculture, and there is NO Lieutenant Governor: by statute the President of the Senate carries that title and is first in line to succeed the Governor (as in Tennessee), and the Governor's veto is weak, overridden on most bills by a simple majority (budget and supplementary-appropriations bills require a two-thirds override).",
    courseSlugs: ["state-civics-wv"],
    lessons: [
      "West Virginia Civics, Lesson 2 · The executive and the Legislature",
    ],
  },
  {
    id: "civics.wv-legislature",
    claim:
      "Teaches West Virginia's Legislature as West Virginia's: a bicameral body meeting in Charleston with a 100-member House of Delegates (2-year terms) and a 34-member Senate (4-year terms), a part-time citizen legislature with a fixed annual session of 60 days in most years.",
    courseSlugs: ["state-civics-wv"],
    lessons: [
      "West Virginia Civics, Lesson 2 · The executive and the Legislature",
    ],
  },
  {
    id: "civics.wv-courts",
    claim:
      "Teaches West Virginia's judiciary as West Virginia's, including two recent changes worth knowing: West Virginia elects its judges but SWITCHED FROM PARTISAN TO NONPARTISAN judicial elections in 2015 (judges now run without party labels), and in 2022 it CREATED a new Intermediate Court of Appeals, having long been one of the few states with no intermediate appellate court; its highest court is the distinctively named Supreme Court of Appeals of West Virginia (5 justices, elected nonpartisan to 12-year terms).",
    courseSlugs: ["state-civics-wv"],
    lessons: [
      "West Virginia Civics, Lesson 3 · How West Virginia picks its judges (a recent switch to nonpartisan)",
    ],
  },
  {
    id: "civics.wv-lawmaking",
    claim:
      "Teaches how a bill becomes a West Virginia law (introduction in the House of Delegates or Senate during the 60-day session, committee review, floor votes in both chambers, then the Governor's signature, veto with a simple-majority override for most bills or two-thirds for budget bills, or line-item veto of appropriations) and that West Virginia has NO statewide citizen initiative: constitutional amendments are proposed by a two-thirds vote of the Legislature and ratified by the voters.",
    courseSlugs: ["state-civics-wv"],
    lessons: [
      "West Virginia Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.wv-local-government",
    claim:
      "Teaches West Virginia local government as West Virginia's: 55 counties governed by elected county commissions alongside other elected county officials (sheriff, clerk, assessor, prosecuting attorney), plus cities and towns that provide municipal services (some larger cities holding home-rule charters under West Virginia's recently expanded municipal home rule), county school systems, and special districts.",
    courseSlugs: ["state-civics-wv"],
    lessons: [
      "West Virginia Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.wv-get-involved",
    claim:
      "Teaches getting involved where you live, West Virginia edition, registering and voting (early in-person and absentee voting, with ID, administered by county clerks, so confirm current rules at sos.wv.gov), showing up at county commissions, city and town councils, and county boards of education, contacting your Delegate-district team and Senator in Charleston during the short 60-day session, researching candidates in the now-nonpartisan judicial elections where party labels no longer guide you, and running for county board of education, city council, or county commission.",
    courseSlugs: ["state-civics-wv"],
    lessons: [
      "West Virginia Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },

  // ── State civics: Maine (state-civics-me was written FROM Maine's own sources) ──
  // Maine's Learning Results for Social Studies (Civics & Government strand, Grades 9-Diploma)
  // explicitly name Maine — the strand Standard is about "the role of citizens in the community,
  // Maine, the United States, and world," and Civics & Government 3 names "the political structures
  // and civic responsibilities of the diverse historic and current cultures of Maine." So Maine's own
  // government (the Constitution of 1820, the Governor-only statewide executive, ranked-choice voting,
  // the citizen initiative and people's veto, the appointed judiciary, town meeting) has a genuine home,
  // mapped in data/me.ts. Maine is a MIXED state: it ADOPTED the NGSS verbatim in 2019 (data/me.ts
  // adopts the shared NGSS file), its ELA is Common-Core-DERIVED but REORGANIZED into Maine's own
  // strands/standards and reworded (so it is mapped BESPOKE, never aliased to the shared Common Core
  // file — the text and codes differ), and its Social Studies is Maine's own. Each state-specific claim
  // below teaches MAINE'S version of state government from its own official sources
  // (legislature.maine.gov, maine.gov/sos, courts.maine.gov, and the Maine Constitution of 1820).
  {
    id: "civics.me-constitution",
    claim:
      "Teaches Maine's Constitution of 1820 and its origin: until 1820 Maine was the “District of Maine” within Massachusetts, and it separated to be admitted as the 23rd state on March 15, 1820, as part of the Missouri Compromise (Maine entering as a free state to balance Missouri as a slave state), giving Maine New England traditions (like the town meeting) it shares with Massachusetts alongside its own distinctive constitutional design.",
    courseSlugs: ["state-civics-me"],
    lessons: [
      "Maine Civics, Lesson 1 · Maine's Constitution of 1820 (and its split from Massachusetts)",
    ],
  },
  {
    id: "civics.me-executive",
    claim:
      "Teaches Maine's distinctive executive: the Governor is the ONLY official Mainers elect statewide (a 4-year term limited to two consecutive terms), there is NO Lieutenant Governor (the President of the Senate is next in line to succeed), and the Attorney General, Secretary of State, and Treasurer, plus the State Auditor, are elected BY THE LEGISLATURE rather than by the voters, Maine being one of only a handful of states where the Legislature elects the Attorney General.",
    courseSlugs: ["state-civics-me"],
    lessons: [
      "Maine Civics, Lesson 2 · Maine's executive: the Governor is the only statewide-elected official",
    ],
  },
  {
    id: "civics.me-ranked-choice",
    claim:
      "Teaches ranked-choice voting as Maine's signature election reform: Maine was the FIRST state to adopt ranked-choice voting statewide (by citizen initiative in 2016), how it works (voters rank candidates; if no one has a majority of first choices the last-place candidate is eliminated and those ballots transfer to each voter's next choice, round by round, until a candidate has a majority), and the constitutional nuance that limits it, Maine's constitution requires a plurality for state general elections, so ranked-choice voting applies to all primaries and to federal general elections but NOT to the general election for Governor or the state Legislature.",
    courseSlugs: ["state-civics-me"],
    lessons: [
      "Maine Civics, Lesson 3 · Ranked-choice voting: Maine went first",
    ],
  },
  {
    id: "civics.me-direct-democracy",
    claim:
      "Teaches Maine's two roads to law: through the Legislature, a part-time citizen legislature of a 151-member House and a 35-member Senate (2-year terms, limited to four consecutive terms), using joint standing committees shared by both chambers, with a two-thirds veto override, and directly by the voters, through the citizen initiative (an indirect initiative, since the Legislature gets first look and may enact it or offer a competing measure) and the “people's veto,” a citizen petition to suspend a law the Legislature just passed and send it to the voters to accept or reject.",
    courseSlugs: ["state-civics-me"],
    lessons: [
      "Maine Civics, Lesson 4 · How a bill becomes law, plus the initiative and 'people's veto'",
    ],
  },
  {
    id: "civics.me-courts",
    claim:
      "Teaches how Maine picks its judges, appointment, not election: the Governor nominates, the Legislature confirms, and judges serve renewable 7-year terms (the New England pattern Maine shares with Massachusetts, keeping judges out of campaigns), with the Supreme Judicial Court at the top, called the “Law Court” when it hears appeals.",
    courseSlugs: ["state-civics-me"],
    lessons: [
      "Maine Civics, Lesson 5 · Appointed judges, town meetings, and split electoral votes",
    ],
  },
  {
    id: "civics.me-local-electoral",
    claim:
      "Teaches Maine local government and its split presidential vote as Maine's: a town-based state where many communities still govern by open town meeting (any registered voter may attend, speak, and vote on the town budget and ordinances), 16 counties that handle courts, jails, sheriffs, and registries, large stretches of “unorganized territory” with no municipal government where the state and county provide services directly, and Maine's practice (with Nebraska) of splitting its presidential electoral votes by congressional district, two electors to the statewide winner and one to the winner of each of Maine's two districts, so its electors can divide between candidates.",
    courseSlugs: ["state-civics-me"],
    lessons: [
      "Maine Civics, Lesson 5 · Appointed judges, town meetings, and split electoral votes",
    ],
  },
  {
    id: "civics.me-get-involved",
    claim:
      "Teaches getting involved where you live, Maine edition, registering and voting (with same-day, Election-Day registration) and ranking candidates in the elections that use ranked-choice voting, going to open town meeting to vote directly on the budget and local ordinances, using Maine's direct-democracy levers (signing or circulating a citizen initiative or a people's veto petition), contacting your one Representative and one Senator in Augusta (a famously accessible citizen legislature), and running for select board, school board, town or city council, or county office.",
    courseSlugs: ["state-civics-me"],
    lessons: [
      "Maine Civics, Lesson 6 · How to take part where you live",
    ],
  },
  // ── State civics: Rhode Island (state-civics-ri was written FROM Rhode Island's own sources) ──
  // The Rhode Island Social Studies Standards (2023, C3-based; HS Civics codes SSHS.CVC.<topic>.<n>)
  // are bespoke and, unusually, name RHODE ISLAND explicitly in several places — SSHS.CVC.4.5 (state,
  // local, and tribal governments, and the powers of "the state of Rhode Island" and the Narragansett),
  // SSHS.CVC.2.4/3.2 (Rhode Island's refusal to send a delegate to, and reluctance to ratify from, the
  // Constitutional Convention), and SSHS.CVC.6.3 (the Dorr Rebellion in Rhode Island as a change in
  // voting requirements) — so the Rhode Island flagship's own-government lessons (no county governments,
  // the 2004 separation-of-powers reform, a Supreme Court with life tenure, the 2020 name change) have a
  // genuine home, mapped in data/ri.ts. Rhode Island is INHERIT-heavy: it adopted the Common Core
  // (July 1, 2010) for ELA/math and was the FIRST state to adopt the NGSS (spring 2013), so data/ri.ts
  // adopts the two shared frameworks and maps the bespoke 2023 civics frame here.
  {
    id: "civics.ri-name-founding",
    claim:
      "Teaches Rhode Island as the smallest state, founded by Roger Williams in 1636 as a haven for religious freedom and the separation of church and state, and the last of the original 13 colonies to ratify the U.S. Constitution (the 13th state, May 29, 1790), holding out until a Bill of Rights was assured; teaches that Rhode Island governs under a constitution first adopted in 1843, which ended a property-restricted franchise after the Dorr Rebellion expanded suffrage, and that in 2020 its voters removed “and Providence Plantations” from the official name.",
    courseSlugs: ["state-civics-ri"],
    lessons: [
      "Rhode Island Civics, Lesson 1 · The smallest state, its founding, and its 2020 name change",
    ],
  },
  {
    id: "civics.ri-no-counties",
    claim:
      "Teaches Rhode Island local government as Rhode Island's: 5 counties that exist only as geographic and judicial reference areas with NO county governments (no commissioners, councils, budgets, or services), so its 39 cities and towns are the workhorse of local government, schools, police, roads, zoning, with some smaller towns still using a town meeting or financial town meeting, a two-tier state-and-municipality structure shared with only a handful of New England states.",
    courseSlugs: ["state-civics-ri"],
    lessons: [
      "Rhode Island Civics, Lesson 2 · Counties on the map, but no county governments",
    ],
  },
  {
    id: "civics.ri-separation-powers",
    claim:
      "Teaches Rhode Island's long tradition of legislative supremacy, a General Assembly so dominant that legislators sat on and controlled the executive boards and commissions that ran state agencies, and the landmark 2004 constitutional “separation of powers” amendment that removed legislators from those boards and strengthened the Governor and the executive branch; teaches Rhode Island's plural executive (the Governor, a separately elected Lieutenant Governor, the Secretary of State, the Attorney General, and the General Treasurer, each on a 4-year term).",
    courseSlugs: ["state-civics-ri"],
    lessons: [
      "Rhode Island Civics, Lesson 3 · From legislative supremacy to the 2004 separation-of-powers reform",
    ],
  },
  {
    id: "civics.ri-general-assembly",
    claim:
      "Teaches Rhode Island's Legislature, the General Assembly, as Rhode Island's: a 75-member House of Representatives and a 38-member Senate on 2-year terms; how a bill becomes a Rhode Island law; the comparatively weak gubernatorial veto (overridden by only a three-fifths vote, with no line-item veto, a legacy of legislative supremacy); and that Rhode Island has NO statewide citizen initiative, so constitutional amendments are proposed by the General Assembly and ratified by the voters (as with the 2020 name change and the 2004 reform).",
    courseSlugs: ["state-civics-ri"],
    lessons: [
      "Rhode Island Civics, Lesson 4 · The General Assembly and a Supreme Court that serves for life",
    ],
  },
  {
    id: "civics.ri-life-tenure-court",
    claim:
      "Teaches a genuine Rhode Island distinctive: its Supreme Court justices serve for LIFE (during good behavior), the only state whose highest-court justices have life tenure, like federal judges, chosen by merit selection (a Judicial Nominating Commission sends names to the Governor, who appoints with legislative confirmation), keeping Rhode Island's judges entirely out of elections.",
    courseSlugs: ["state-civics-ri"],
    lessons: [
      "Rhode Island Civics, Lesson 4 · The General Assembly and a Supreme Court that serves for life",
    ],
  },
  {
    id: "civics.ri-get-involved",
    claim:
      "Teaches getting involved where you live, Rhode Island edition, registering and voting (early in-person voting, mail ballots, online/automatic registration, and voter ID, with the current rules confirmed at the Secretary of State), showing up at your city or town council (or the town meeting / financial town meeting in smaller towns) and school committee, contacting your one Representative and one Senator at the State House in Providence, weighing in on the constitutional amendments Rhode Island voters ratify, and running for local office.",
    courseSlugs: ["state-civics-ri"],
    lessons: [
      "Rhode Island Civics, Lesson 5 · How to take part where you live",
    ],
  },

  // ── State civics: Alaska (state-civics-ak was written FROM Alaska's own sources) ──
  // Alaska is a notable NON-adopter of the Common Core; its standards are Alaska's own. Its civics
  // frame is the bespoke Alaska Content Standards for Government and Citizenship (lettered A-G),
  // whose Standard C — "understand the character of government of the state" — names the Constitution
  // of Alaska, the state's local governments, and land/resource-ownership obligations, so the Alaska
  // flagship's own-government lessons (boroughs and the Unorganized Borough, the strong governor, the
  // Permanent Fund, merit-selection courts, the top-four/ranked-choice election system) have a genuine
  // home, mapped in data/ak.ts. Alaska is BESPOKE-heavy: data/ak.ts maps the Government and Citizenship
  // frame AND a bespoke Alaska English/Language Arts frame (Alaska's own 2012 ELA standards, not
  // Common Core), and adopts the shared NGSS (Alaska's 2019 science standards reproduce HS-ESS3-1
  // verbatim, same code and text).
  {
    id: "civics.ak-constitution-boroughs",
    claim:
      "Teaches Alaska's Constitution of 1959, adopted as Alaska became the 49th state on January 3, 1959, and often praised as one of the best-designed modern state constitutions, and Alaska's most distinctive structural feature: it has NO counties but BOROUGHS (one of only two states, with Louisiana's parishes, that avoids the word “county”), divided into about 19 organized boroughs plus a single, gigantic Unorganized Borough covering roughly half the state, where there is no borough-level government and the STATE (with cities and census areas) provides the county-type services.",
    courseSlugs: ["state-civics-ak"],
    lessons: [
      "Alaska Civics, Lesson 1 · Alaska's 1959 Constitution, and boroughs instead of counties",
    ],
  },
  {
    id: "civics.ak-executive-legislature",
    claim:
      "Teaches Alaska's deliberately strong Governor and small, streamlined executive, Alaskans elect only two statewide officials, the Governor and Lieutenant Governor on a joint ticket, while the Attorney General and department heads are APPOINTED by the Governor (with legislative confirmation), and Alaska's Legislature (a 40-member House on 2-year terms and a 20-member Senate on 4-year terms, meeting in Juneau, with no term limits and a habit of bipartisan coalitions), plus the Governor's strong veto, including a line-item veto, overridable only by two-thirds (three-quarters for appropriations), one of the highest override bars in the country.",
    courseSlugs: ["state-civics-ak"],
    lessons: [
      "Alaska Civics, Lesson 2 · A strong Governor, a small executive, and the Legislature",
    ],
  },
  {
    id: "civics.ak-top-four-rcv",
    claim:
      "Teaches Alaska's distinctive election system, a “top-four” open primary paired with a ranked-choice general election, adopted by ballot measure in 2020 and first used in 2022, in which all candidates of every party appear on one primary ballot and the top four advance, then voters rank the finalists in November and last-place candidates are eliminated until someone has a majority; distinguishes it from Washington's top-two, Louisiana's jungle primary, and Maine's plain ranked-choice, and flags it as new and contested (confirm at the Division of Elections).",
    courseSlugs: ["state-civics-ak"],
    lessons: [
      "Alaska Civics, Lesson 3 · Alaska's “top-four” primary and ranked-choice general election",
    ],
  },
  {
    id: "civics.ak-permanent-fund",
    claim:
      "Teaches how Alaska funds its government from oil wealth: the Alaska Permanent Fund, a state savings-and-investment fund created by a 1976 constitutional amendment into which a share of oil and mineral revenue is deposited and invested; the Permanent Fund Dividend, an annual cash payment to virtually every eligible resident (an amount that changes each year); and that Alaska levies NO state personal income tax and NO statewide sales tax (though local governments may levy local sales taxes), which makes the size of the dividend and how much oil money to spend versus save central civic questions.",
    courseSlugs: ["state-civics-ak"],
    lessons: [
      "Alaska Civics, Lesson 4 · The Permanent Fund Dividend, and why Alaska has no income or sales tax",
    ],
  },
  {
    id: "civics.ak-courts",
    claim:
      "Teaches how Alaska picks its judges, merit selection under the “Missouri Plan”: the nonpartisan Alaska Judicial Council screens applicants and sends the Governor a list of the most qualified, the Governor appoints from that list, and each judge later faces a nonpartisan yes/no retention election, with a 5-justice Alaska Supreme Court at the top, keeping judges out of partisan campaigns while preserving public accountability.",
    courseSlugs: ["state-civics-ak"],
    lessons: [
      "Alaska Civics, Lesson 5 · Judges, direct democracy, and how to take part",
    ],
  },
  {
    id: "civics.ak-direct-democracy-involved",
    claim:
      "Teaches Alaska's strong tools of direct democracy, the citizen initiative (which can enact statutes but not directly amend the constitution; Alaska's own top-four/ranked-choice system came this way in 2020), the referendum, and the recall, and how to take part where you live, Alaska edition: registering and voting under the open top-four primary and ranked-choice general (with broad absentee/by-mail options given Alaska's geography), showing up at the borough assembly and city council (or, in the Unorganized Borough, the city and the state), contacting your one Representative and one Senator in Juneau, and running for local office.",
    courseSlugs: ["state-civics-ak"],
    lessons: [
      "Alaska Civics, Lesson 5 · Judges, direct democracy, and how to take part",
    ],
  },
  // ── State civics: Delaware (state-civics-de was written FROM Delaware's own sources) ──
  // NOTE: Delaware's Social Studies Standards are a bespoke four-strand frame (Civics, Economics,
  // Geography, History); the Civics strand's four anchor standards — Government, Politics,
  // Citizenship, Participation — host the Delaware flagship at the Grades 9-12 cluster level.
  // Delaware is INHERIT-heavy: it adopted the Common Core (2010) for ELA and the NGSS (7th state,
  // September 19, 2013) for science, so data/de.ts adopts the two shared frameworks and maps the
  // bespoke social-studies strands there. See data/de.ts.
  {
    id: "civics.de-constitution-unique",
    claim:
      "Teaches Delaware as “The First State” (first to ratify the U.S. Constitution, December 7, 1787), governed under its Constitution of 1897, and the ONLY state that can amend its constitution WITHOUT a public vote, the General Assembly alone amends it by a two-thirds vote of each chamber in two consecutive sessions (with an intervening legislative election) and no referendum, making the elected Legislature unusually powerful over the state's fundamental law.",
    courseSlugs: ["state-civics-de"],
    lessons: [
      "Delaware Civics, Lesson 1 · The only state that amends its constitution without a public vote",
    ],
  },
  {
    id: "civics.de-chancery",
    claim:
      "Teaches Delaware as the corporate capital of America, most of the Fortune 500 and a large share of publicly traded companies are incorporated in Delaware, and its distinctive Court of Chancery, a court of equity with NO juries whose Chancellor and Vice Chancellors are experts in corporate and business law, producing a deep body of precedent that resolves shareholder, merger, and governance disputes and gives a small state outsized influence over how American businesses are governed (and major incorporation-fee revenue).",
    courseSlugs: ["state-civics-de"],
    lessons: ["Delaware Civics, Lesson 2 · The corporate capital of America and the Court of Chancery"],
  },
  {
    id: "civics.de-executive-legislature",
    claim:
      "Teaches Delaware's plural executive (a Governor and separately elected Lieutenant Governor who may be of different parties, plus a separately elected Attorney General, Treasurer, Auditor, and Insurance Commissioner; the Governor serves a 4-year term limited to two) and its small, part-time bicameral General Assembly in Dover, a 41-member House on 2-year terms and a 21-member Senate on 4-year terms, with the Governor's veto overridden by a three-fifths vote of each chamber.",
    courseSlugs: ["state-civics-de"],
    lessons: ["Delaware Civics, Lesson 3 · The executive and the General Assembly"],
  },
  {
    id: "civics.de-courts",
    claim:
      "Teaches Delaware's appointed judiciary, the Governor nominates and the Senate confirms judges for 12-year terms, with a rare constitutional “major-party balance” requirement that no more than a bare majority of judges on its major courts may belong to one political party and the rest must belong to the other major party, making the bench roughly bipartisan by constitution (a rule that has been litigated), topped by a 5-justice Delaware Supreme Court, and flags learners to confirm current details at courts.delaware.gov.",
    courseSlugs: ["state-civics-de"],
    lessons: ["Delaware Civics, Lesson 4 · A politically balanced bench, and how a bill becomes law"],
  },
  {
    id: "civics.de-lawmaking",
    claim:
      "Teaches how a bill becomes a Delaware law (introduction in the House or Senate, committee review, floor votes in both chambers, then the Governor's signature, veto with a three-fifths override, or passive enactment) and that Delaware has NO citizen initiative, Delawareans cannot petition a statute or amendment onto the ballot, and do not even vote on constitutional amendments, so lawmaking is channeled through the elected General Assembly more completely than almost anywhere else.",
    courseSlugs: ["state-civics-de"],
    lessons: ["Delaware Civics, Lesson 4 · A politically balanced bench, and how a bill becomes law"],
  },
  {
    id: "civics.de-local-government",
    claim:
      "Teaches Delaware local government as Delaware's: the fewest counties of any state, just three (New Castle, Kent, and Sussex), each governed by an elected county council or Levy Court handling land use, some services, and property assessment, plus cities and towns (such as Wilmington and Dover) providing municipal services and locally operated school districts, with much handled at the state level because Delaware is small and its state government strong.",
    courseSlugs: ["state-civics-de"],
    lessons: ["Delaware Civics, Lesson 5 · Local government (just three counties) and how to take part"],
  },
  {
    id: "civics.de-get-involved",
    claim:
      "Teaches getting involved where you live, Delaware edition, registering and voting (with a standing flag to confirm current early-voting and same-day-registration rules, which have been litigated under Delaware's constitution, at elections.delaware.gov), attending county council/Levy Court, city or town council, and school-board meetings, contacting your one Representative and one Senator in Dover (whose power to amend the constitution alone gives such contact real weight), and running for local office.",
    courseSlugs: ["state-civics-de"],
    lessons: ["Delaware Civics, Lesson 5 · Local government (just three counties) and how to take part"],
  },
  // ── State civics: Montana (state-civics-mt was written FROM Montana's own sources) ──
  // NOTE: Montana's Content Standards for Social Studies (2020/2021, ARM New Rule IX) are a bespoke
  // four-area frame (civics and government, economics, geography, history) saturated with Indian
  // Education for All. Montana is BESPOKE across ELA (Common Core numbering but IEFA-rewritten
  // text), science (Montana's own 2016 standards), and social studies — data/mt.ts adopts NO shared
  // framework. The flagship's Montana-structure lessons (the 1972 Constitution, the biennial 90-day
  // Legislature, the plural executive, the nonpartisan judiciary, direct democracy, 56 counties) map
  // where the federal/comparative 9-12 civics standards reach — (1)(e), (1)(i), (1)(j). See data/mt.ts.
  {
    id: "civics.mt-constitution",
    claim:
      "Teaches Montana's Constitution of 1972, rewritten by an elected citizens' constitutional convention (not sitting politicians) from the 1889 constitution, and its distinctive guarantees: the right to a clean and healthful environment (one of the strongest environmental-rights clauses in any U.S. constitution, enforced in real cases), unusually strong individual privacy rights that go beyond the federal Constitution, and an express right to know and right of participation in government.",
    courseSlugs: ["state-civics-mt"],
    lessons: ["Montana Civics, Lesson 1 · Montana's remarkable 1972 constitution"],
  },
  {
    id: "civics.mt-legislature",
    claim:
      "Teaches Montana's citizen Legislature, 100 representatives on 2-year terms and 50 senators on 4-year terms, that meets only every other year, in odd-numbered years, for 90 legislative days, so lawmakers live and work in their communities most of the time; with voter-imposed term limits (generally 8 years in a 16-year period for an office) and a two-thirds veto override that can even be conducted by a mail poll of legislators after the session ends.",
    courseSlugs: ["state-civics-mt"],
    lessons: ["Montana Civics, Lesson 2 · A citizen Legislature that meets 90 days every other year"],
  },
  {
    id: "civics.mt-executive-courts",
    claim:
      "Teaches Montana's plural executive, a Governor and Lieutenant Governor on a joint ticket, plus a separately elected Secretary of State, Attorney General, State Auditor (who also serves as Commissioner of Securities and Insurance), and Superintendent of Public Instruction, all on 4-year terms with term limits, and its nonpartisan elected judiciary: a seven-justice Supreme Court elected to 8-year terms and district judges to 6-year terms, with the Governor filling mid-term vacancies from a Judicial Nomination Commission list (Senate-confirmed) before the appointee must stand for election.",
    courseSlugs: ["state-civics-mt"],
    lessons: ["Montana Civics, Lesson 3 · The executive and how Montana picks its judges"],
  },
  {
    id: "civics.mt-direct-democracy",
    claim:
      "Teaches Montana's strong direct democracy, the initiative (citizens gather signatures to put a statute OR a constitutional amendment on the ballot, as Montanans did for term limits) and the referendum to reject a law the Legislature passed, and how a bill becomes a Montana law in the biennial 90-day session (public committee hearings under the right to participate, floor votes, and the Governor's signature, a veto with a two-thirds override, or an amendatory veto returning a bill with suggested changes).",
    courseSlugs: ["state-civics-mt"],
    lessons: ["Montana Civics, Lesson 4 · Direct democracy and how a bill becomes law"],
  },
  {
    id: "civics.mt-local-government",
    claim:
      "Teaches Montana local government as Montana's: 56 geographically huge, sparsely populated counties governed by elected boards of county commissioners; cities and towns, some under self-government (home-rule) charters the constitution encourages; school and special districts; and the 1972 constitution's distinctive requirement of periodic local “voter review” of government structure, letting communities revisit how they are organized.",
    courseSlugs: ["state-civics-mt"],
    lessons: ["Montana Civics, Lesson 5 · Local government and how to take part"],
  },
  {
    id: "civics.mt-get-involved",
    claim:
      "Teaches getting involved where you live, Montana edition, registering and voting (absentee/mail voting, useful given Montana's distances, and ID rules to confirm at sosmt.gov, since they have changed and been litigated), signing or circulating an initiative or referendum, exercising the constitutional right to know to follow government documents and meetings, showing up at county commissions, city and town councils, and school boards, contacting your legislators in Helena, and running for local office.",
    courseSlugs: ["state-civics-mt"],
    lessons: ["Montana Civics, Lesson 5 · Local government and how to take part"],
  },

  // ── State civics: North Dakota (state-civics-nd was written FROM North Dakota's own sources) ──
  // NOTE: North Dakota's Social Studies Content Standards (August 2019) band grades 6-12 and use
  // broad ANCHOR standards with numbered benchmarks (C.6_12.*, E.6_12.*, G.6_12.*, US.6_12.*,
  // WH.6_12.*). There is no single "North Dakota state government" benchmark, so the flagship's
  // North-Dakota-structure lessons (the Constitution of 1889, the two national "onlys" — no voter
  // registration and the state-owned Bank of North Dakota + Mill and Elevator — the Nonpartisan
  // League, the biennial 94-Rep/47-Senator Legislative Assembly, the elected nonpartisan Supreme
  // Court, direct democracy, and the 53 counties) map onto the federal/comparative civics benchmarks
  // that name STATE and LOCAL government (C.6_12.2.4, C.6_12.2.5) and citizen influence and
  // participation (C.6_12.4.1, C.6_12.4.3, C.6_12.4.5). The Bank of North Dakota is North Dakota's
  // own answer to "the role of government in a market economy" (E.6_12.4.2). See data/nd.ts.
  {
    id: "civics.nd-no-registration",
    claim:
      "Teaches North Dakota's singular election feature: it is the ONLY state in the nation with no voter registration (abolished 1951), so eligible residents just show up with acceptable ID proving identity and residence, and the ID rules, which have been litigated and adjusted, do the work of confirming eligibility (verify current rules at sos.nd.gov).",
    courseSlugs: ["state-civics-nd"],
    lessons: ["North Dakota Civics, Lesson 1 · The only state with no voter registration"],
  },
  {
    id: "civics.nd-bank-mill-npl",
    claim:
      "Teaches North Dakota's second national 'only': the state-owned Bank of North Dakota (the only state-owned bank in the U.S.) and the state-owned North Dakota Mill and Elevator, both created in 1919 by the farmer-populist Nonpartisan League, a distinctive answer to what government is for, holding that certain economic functions should be run by the public through elected accountability.",
    courseSlugs: ["state-civics-nd"],
    lessons: ["North Dakota Civics, Lesson 2 · The only state-owned bank (and a state-owned mill)"],
  },
  {
    id: "civics.nd-direct-democracy",
    claim:
      "Teaches North Dakota's strong direct democracy, a Nonpartisan League legacy: the initiative (citizens put a statute OR a constitutional amendment on the ballot, at comparatively low signature thresholds so measures reach the ballot regularly), the referendum (voters reject a law the Legislature passed), and recall (North Dakota recalled its governor in 1921), alongside one of the country's larger plural executives.",
    courseSlugs: ["state-civics-nd"],
    lessons: [
      "North Dakota Civics, Lesson 3 · Strong direct democracy and a large plural executive",
    ],
  },
  {
    id: "civics.nd-legislature-courts",
    claim:
      "Teaches North Dakota's own state structure: its Constitution of 1889, a large plural executive of many independently elected statewide officials, the part-time biennial Legislative Assembly (94 Representatives and 47 Senators on 4-year terms, meeting only in odd years and capped at 80 days per two-year biennium), how a North Dakota bill becomes law, and an elected nonpartisan Supreme Court of five justices serving 10-year terms.",
    courseSlugs: ["state-civics-nd"],
    lessons: [
      "North Dakota Civics, Lesson 3 · Strong direct democracy and a large plural executive",
      "North Dakota Civics, Lesson 4 · A Legislature that meets every other year, and the courts",
    ],
  },
  {
    id: "civics.nd-local-government",
    claim:
      "Teaches North Dakota local government as North Dakota's: 53 counties governed by elected county commissions (plus separately elected sheriff, auditor, treasurer, and state's attorney), active townships in rural areas alongside incorporated cities, and school and special districts.",
    courseSlugs: ["state-civics-nd"],
    lessons: ["North Dakota Civics, Lesson 5 · Local government and how to take part"],
  },
  {
    id: "civics.nd-get-involved",
    claim:
      "Teaches getting involved where you live, North Dakota edition, voting with no registration (just show up with valid ID; early and absentee options), using North Dakota's low-threshold initiative and referendum, showing up at county commissions, city councils, township meetings, and school boards, contacting legislators in Bismarck (noting the Legislature meets mainly in odd years), and running for local office.",
    courseSlugs: ["state-civics-nd"],
    lessons: ["North Dakota Civics, Lesson 5 · Local government and how to take part"],
  },
  // ── State civics: Vermont (state-civics-vt was written FROM Vermont's own sources) ──
  // NOTE: Vermont is the SOCIAL-STUDIES EDGE CASE of this whole map. Vermont does NOT publish its
  // own detailed social-studies standards or codes — in 2017 the Vermont State Board of Education
  // ADOPTED the national College, Career, and Civic Life (C3) Framework (NCSS, 2013) as Vermont's
  // social-studies standards. So there is NO Vermont-specific SS code to cite: the flagship's
  // Vermont-structure lessons map onto the C3 Framework's GENERAL civics indicators (D2.Civ.1,
  // D2.Civ.5, D2.Civ.11), which name "local" and "state" institutions but are not Vermont-specific.
  // data/vt.ts is INHERIT-heavy across the board — Common Core ELA (2010), NGSS (2013, Vermont was
  // an NGSS Lead State), and the adopted C3 Framework — and is explicit about the Vermont-specific
  // SS gap. Each state-specific claim below teaches VERMONT'S version of state government from its
  // own official sources (legislature.vermont.gov, sos.vermont.gov, vermontjudiciary.org, and the
  // Vermont Constitution).
  {
    id: "civics.vt-republic-constitution",
    claim:
      "Teaches Vermont's singular origin, an INDEPENDENT REPUBLIC (the Vermont Republic, 1777-1791) before it joined the Union as the 14th state on March 4, 1791, the first state admitted after the original 13, and that its 1777 constitution was the FIRST in what became the United States to prohibit adult slavery and did not limit voting to property owners; Vermont governs today under its Constitution of 1793.",
    courseSlugs: ["state-civics-vt"],
    lessons: ["Vermont Civics, Lesson 1 · The independent republic that banned adult slavery first"],
  },
  {
    id: "civics.vt-general-assembly",
    claim:
      "Teaches Vermont's Legislature, the General Assembly, as Vermont's: a 150-member House of Representatives and a 30-member Senate, BOTH serving 2-year terms with NO term limits, a part-time citizen legislature that meets in Montpelier (the smallest state capital in the nation) and traditionally pauses for Town Meeting Day, so legislators live and work in their communities the rest of the year.",
    courseSlugs: ["state-civics-vt"],
    lessons: ["Vermont Civics, Lesson 2 · A part-time citizen Legislature in the smallest capital"],
  },
  {
    id: "civics.vt-executive",
    claim:
      "Teaches Vermont's plural executive and its unusually short terms: the Governor serves a 2-YEAR term (Vermont and New Hampshire are the only two states that still elect a governor every two years) with NO term limits, and voters separately elect the Lieutenant Governor (who may be of a different party than the Governor), the Secretary of State, the Treasurer, the Auditor of Accounts, and the Attorney General, each to 2-year terms; plus a rare constitutional provision, if no candidate for Governor, Lieutenant Governor, or Treasurer wins a MAJORITY of the popular vote, the General Assembly chooses the winner by joint ballot.",
    courseSlugs: ["state-civics-vt"],
    lessons: ["Vermont Civics, Lesson 3 · Two-year terms, a plural executive, and the majority rule"],
  },
  {
    id: "civics.vt-courts",
    claim:
      "Teaches how Vermont picks its judges, appointment with a distinctive LEGISLATIVE retention: the Judicial Nominating Board screens candidates, the Governor appoints, and the Senate confirms, and then, at the end of each 6-year term, the GENERAL ASSEMBLY (not the voters) decides by joint ballot whether to retain each judge, with a 5-justice Vermont Supreme Court at the top, keeping Vermont's judges out of election campaigns.",
    courseSlugs: ["state-civics-vt"],
    lessons: ["Vermont Civics, Lesson 4 · Appointed judges the Legislature votes to keep"],
  },
  {
    id: "civics.vt-lawmaking-no-initiative",
    claim:
      "Teaches how a bill becomes a Vermont law in the General Assembly (introduction, committee, floor votes in both chambers, then the Governor's signature, a veto overridable by two-thirds of each chamber, or passage without signature) and that Vermont has NO statewide citizen initiative or referendum, Vermonters cannot petition a law or a constitutional amendment onto the ballot, so statewide lawmaking runs entirely through the elected General Assembly, while direct democracy lives at the LOCAL level in town meeting.",
    courseSlugs: ["state-civics-vt"],
    lessons: ["Vermont Civics, Lesson 5 · How a bill becomes law, and why there is no ballot initiative"],
  },
  {
    id: "civics.vt-town-meeting",
    claim:
      "Teaches Vermont local government as Vermont's, built around TOWN MEETING: on Town Meeting Day (the first Tuesday in March) residents gather to debate and vote directly on the town budget, elect town officers, and decide local questions, one of the purest surviving forms of direct democracy in the country, with the TOWN as Vermont's primary unit of local government and its 14 counties reduced to a very limited role (mainly the courts, the sheriff, and the state's attorney, with no county-wide legislative body).",
    courseSlugs: ["state-civics-vt"],
    lessons: ["Vermont Civics, Lesson 6 · Town Meeting Day and the town as the unit of government"],
  },
  {
    id: "civics.vt-get-involved",
    claim:
      "Teaches getting involved where you live, Vermont edition, registering and voting (Vermont offers same-day, Election-Day registration and, since 2021, mails a ballot to every active registered voter for general elections) and taking part in Town Meeting Day, showing up at the selectboard and the school board, contacting your representatives in Montpelier (with 150 House members, among the most accessible legislators in the country), and running for local office, including Vermont's elected Justices of the Peace.",
    courseSlugs: ["state-civics-vt"],
    lessons: ["Vermont Civics, Lesson 6 · Town Meeting Day and the town as the unit of government"],
  },
  // ── State civics: South Dakota (state-civics-sd was written FROM South Dakota's own sources) ──
  // NOTE: South Dakota's revised (2023) Social Studies Standards carry a full 9th-12th grade United
  // States Government/American Civics course, and its anchor 9-12.C.17 is entirely about SOUTH DAKOTA
  // and Native American government and politics — so unlike Arkansas or California the flagship's
  // South Dakota-structure lessons have a genuine, near-1:1 home: 9-12.C.17.B (state government), .C
  // (local government), .D (state and local elections), .E (the constitutions and structure of the
  // nine federally recognized tribal governments), and .F (the federal-state-local-tribal
  // relationship), alongside 9-12.C.16.B (the federal election process "based on South Dakota law")
  // and 9-12.C.1.A (identify the state's own current officeholders and local tribal leaders). See
  // data/sd.ts.
  {
    id: "civics.sd-constitution-direct-democracy",
    claim:
      "Teaches South Dakota's 1889 constitution and the direct democracy South Dakota pioneered: in 1898 it became the first state in the nation to amend its constitution to give citizens the initiative and the referendum, on a signature threshold set at no more than five percent of the state's voters, so a citizen route to make and repeal law has run alongside the Legislature in South Dakota for more than a century.",
    courseSlugs: ["state-civics-sd"],
    lessons: [
      "South Dakota Civics, Lesson 1 · South Dakota's constitution and the first citizen initiative in America (1898)",
      "South Dakota Civics, Lesson 6 · Elections in South Dakota (the initiative and referendum)",
    ],
  },
  {
    id: "civics.sd-three-branches",
    claim:
      "Teaches South Dakota's three branches as South Dakota's: 35 legislative districts that each elect one senator and two representatives, making a 35-seat Senate and a 70-seat House, and a plural executive in which the Governor and Lieutenant Governor run on a joint ticket while the Attorney General, Secretary of State, Auditor, Treasurer, and Commissioner of School and Public Lands are elected separately.",
    courseSlugs: ["state-civics-sd"],
    lessons: ["South Dakota Civics, Lesson 2 · The three branches, and South Dakota's plural executive"],
  },
  {
    id: "civics.sd-courts",
    claim:
      "Teaches South Dakota's split judicial selection: the five justices of the South Dakota Supreme Court are appointed by the Governor from a Judicial Qualifications Commission list and then face yes/no retention elections (a merit or “Missouri” plan), while circuit judges are chosen in nonpartisan elections to eight-year terms.",
    courseSlugs: ["state-civics-sd"],
    lessons: ["South Dakota Civics, Lesson 3 · South Dakota's courts: merit selection for the Supreme Court, elected circuit judges"],
  },
  {
    id: "civics.sd-bill-process",
    claim:
      "Teaches how a bill becomes a South Dakota law in the Legislature, and, beside it, the citizen initiative and referendum as South Dakota's first-in-the-nation second route to making and unmaking law directly.",
    courseSlugs: ["state-civics-sd"],
    lessons: ["South Dakota Civics, Lesson 4 · How a bill becomes a South Dakota law (and how voters do it directly)"],
  },
  {
    id: "civics.sd-local-government",
    claim:
      "Teaches South Dakota local government as South Dakota's: 66 counties, the organized civil townships that survive across much of the eastern part of the state, and the cities and towns whose layered local government the standards ask students to trace in their own community.",
    courseSlugs: ["state-civics-sd"],
    lessons: [
      "South Dakota Civics, Lesson 5 · Local and tribal government in South Dakota: 66 counties, townships, and the nine tribes",
      "South Dakota Civics, Lesson 8 · Get involved where you live in South Dakota",
    ],
  },
  {
    id: "civics.sd-tribal-governments",
    claim:
      "Teaches the constitutions, structure, and function of the nine federally recognized tribal governments within South Dakota, and the historical and present relationship among federal, state, local, and tribal governments in the state, a distinctive South Dakota civics topic the 2023 standards single out.",
    courseSlugs: ["state-civics-sd"],
    lessons: [
      "South Dakota Civics, Lesson 5 · Local and tribal government in South Dakota: 66 counties, townships, and the nine tribes",
    ],
  },
  {
    id: "civics.sd-elections",
    claim:
      "Teaches South Dakota's elections as South Dakota's: the first-in-the-nation citizen initiative and referendum, no-excuse absentee voting, and a photo-ID request at the polls with a signed-affidavit fallback, with the standing advice to confirm current rules and deadlines with the South Dakota Secretary of State, since election law changes.",
    courseSlugs: ["state-civics-sd"],
    lessons: [
      "South Dakota Civics, Lesson 6 · Elections in South Dakota: the initiative and referendum, absentee voting, and voter ID",
    ],
  },
  {
    id: "civics.sd-get-involved",
    claim:
      "Teaches getting involved where you live, South Dakota edition, registering and voting, signing or circulating an initiative or referendum (the tool South Dakotans invented), showing up at the county commission, city or town council, and school board, contacting your legislators in Pierre, and running for local office.",
    courseSlugs: ["state-civics-sd"],
    lessons: ["South Dakota Civics, Lesson 8 · Get involved where you live in South Dakota"],
  },
  // ── State civics: Wyoming (state-civics-wy was written FROM Wyoming's own sources) ──
  // NOTE: unlike Arkansas / California / New York, whose civics standards are overwhelmingly
  // federal and leave the flagship's state-structure lessons homeless, Wyoming's SS12.1.5
  // explicitly requires students to "demonstrate an understanding of the structures of both the
  // United States and Wyoming Constitutions" — so the Wyoming flagship's structure lessons (the
  // 1889 constitution, the five-officer plural executive with NO lieutenant governor, the
  // part-time 62/31 Legislature, the Missouri-Plan judiciary, direct democracy) have a genuine
  // home. See data/wy.ts.
  {
    id: "civics.wy-equality-state",
    claim:
      "Teaches Wyoming as 'The Equality State', the first place in America to grant women the vote (as a territory in 1869), the nation's first woman governor (Nellie Tayloe Ross, 1925), and the 1889 Constitution's equal-political-rights guarantee that Wyoming refused to drop to gain statehood in 1890.",
    courseSlugs: ["state-civics-wy"],
    lessons: [
      "Wyoming Civics, Lesson 1 · 'The Equality State': first to grant women the vote",
    ],
  },
  {
    id: "civics.wy-executive",
    claim:
      "Teaches Wyoming's plural executive: five separately elected statewide officers (Governor, Secretary of State, State Auditor, State Treasurer, and Superintendent of Public Instruction) and NO Lieutenant Governor, with the Secretary of State first in line to succeed the Governor.",
    courseSlugs: ["state-civics-wy"],
    lessons: [
      "Wyoming Civics, Lesson 2 · Wyoming's executive: five elected officers, and no Lieutenant Governor",
    ],
  },
  {
    id: "civics.wy-legislature-tax",
    claim:
      "Teaches Wyoming's part-time citizen Legislature, a 62-member House on 2-year terms and a 31-member Senate on 4-year terms, meeting in short general (odd-year) and budget (even-year) sessions, and its lack of a state personal income tax, funded heavily through mineral and energy revenue.",
    courseSlugs: ["state-civics-wy"],
    lessons: [
      "Wyoming Civics, Lesson 3 · The part-time Legislature and how Wyoming picks its judges",
    ],
  },
  {
    id: "civics.wy-courts",
    claim:
      "Teaches Wyoming's merit-selection judiciary, the Missouri Plan: a judicial nominating commission sends the Governor a list, the Governor appoints, and the judge later faces a nonpartisan yes/no retention election, and the five-justice Wyoming Supreme Court.",
    courseSlugs: ["state-civics-wy"],
    lessons: [
      "Wyoming Civics, Lesson 3 · The part-time Legislature and how Wyoming picks its judges",
    ],
  },
  {
    id: "civics.wy-bill-process",
    claim:
      "Teaches how a bill becomes a Wyoming law across the biennial general and budget sessions, and the Governor's veto, overridden by a two-thirds vote of each chamber, and line-item veto on appropriations.",
    courseSlugs: ["state-civics-wy"],
    lessons: [
      "Wyoming Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.wy-direct-democracy",
    claim:
      "Teaches that Wyoming has the citizen initiative and referendum but with comparatively high signature and distribution requirements, so statewide measures reach the ballot less often than in neighboring initiative states.",
    courseSlugs: ["state-civics-wy"],
    lessons: [
      "Wyoming Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.wy-local-government",
    claim:
      "Teaches Wyoming local government as Wyoming's: 23 counties governed by elected boards of county commissioners, cities and towns, special and school districts, and the Wind River Reservation (the Eastern Shoshone and Northern Arapaho) as sovereign tribal governments within the state.",
    courseSlugs: ["state-civics-wy"],
    lessons: [
      "Wyoming Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },
  {
    id: "civics.wy-get-involved",
    claim:
      "Teaches getting involved where you live, Wyoming edition, registering and voting (Wyoming offers Election-Day registration and requires ID; rules are administered by county clerks and change, so verify at sos.wyo.gov), showing up at accessible county commissions, city and town councils, and school boards, contacting your one Representative and one Senator in Cheyenne, and running for local office.",
    courseSlugs: ["state-civics-wy"],
    lessons: [
      "Wyoming Civics, Lesson 4 · How a bill becomes law, local government, and getting involved",
    ],
  },

  // ══ Catalog-wide social-studies literacy (route series, labor series, precolonial and
  //    contested-history courses, and the positive track) ════════════════════════════════
  // These courses are the catalog's disciplinary-literacy backbone. Every one obeys the BVC
  // citation rule (APA 7, a `## Sources` section, each claim tied to a verified source), so the
  // Common Core Reading-in-History and Writing-in-History-and-Social-Studies strands (RH/WHST)
  // are a genuine, non-widened fit. Mapped ONLY to those literacy standards, not to any content
  // standard the courses do not squarely teach. The three claims are deliberately narrow: what
  // ALL of them do (synthesis), what the source-critical ones do (test a claim), and what the
  // ones with a graded capstone do (a research project).
  {
    id: "catalog.cited-primary-secondary-synthesis",
    claim:
      "Builds a documented account of its subject by integrating cited primary and secondary sources into one coherent understanding.",
    courseSlugs: [
      // Integrates the four-step hypoxia mechanism, nutrient-source data and the task force's history
      // into one account of a basin-scale system.
      "river-the-dead-zone",
      // Integrates the trade's economic structure, the market geography and the origin of the phrase
      // into one account, and names whose records survive and whose do not.
      "river-sold-down-the-river",
      // The route out of the Delta, drawn from railway, newspaper and migration scholarship, and
      // explicitly bounded against the two Great Migration courses.
      "river-the-delta-and-the-migration",
      // Integrates regional scholarship on the Ohio borderland with the documented structure of the
      // Madison networks into one account, and states what the record cannot establish.
      "river-the-ohio-and-the-line",
      // River Expedition 01 integrates primary and secondary material on the domestic slave trade,
      // the Ohio as a legal border, and the Great Migration into one account of a single corridor.
      "river-what-an-expedition-is",
      // How to Research teaches this integration directly rather than exercising it on a subject:
      // primary vs secondary vs tertiary, and tracing a secondary claim back to its primary record
      // (lesson 4).
      "how-to-research",
      // Route series + capstones
      "green-book-how-to-read-a-route",
      "indiana-avenue-a-district-and-what-replaced-it",
      "the-gym-and-the-color-line",
      "two-racetracks",
      "mudsock-how-a-rivalry-marks-a-boundary",
      "the-presidents-house",
      "fort-harrison-the-federal-footprint",
      "dc-where-the-instrument-was-blessed",
      "philadelphia-the-university-and-the-block",
      "seattle-the-modern-bookend",
      "baltimore-the-whole-chain",
      "pittsburgh-where-the-playbook-was-written",
      "how-the-tools-travelled",
      "exported-how-others-studied-american-race-law",
      // Positive track
      "the-schoolhouse-network",
      "where-we-rested",
      // REST-01 integrates two National Register nominations, the Indiana Green Book MPDF, the state
      // marker's annotated text and the NPS theme study into one account of Fox Lake (lessons 1 to 13).
      "fox-lake-indianas-lake-of-its-own",
      // REST-05 integrates the 2024 Belmont nomination, the state review board's record, the NPS weekly
      // list, the theme study, an appellate opinion and the Black press as the nomination reports it.
      "belmont-beach-and-the-citys-water",
      "what-they-built",
      // Integrates league constitutions, ballpark leases, newspaper business pages, museum and
      // Hall of Fame institutional records and MLB's own 2020/2024 statements into one account of
      // the Negro Leagues as firms, and names which parts of the record do not survive. Section 7
      // (added 2026-08-29) is the same integration on a contested question: SABR biographies, Hall
      // of Fame pages, a state encyclopedia, a database announcement, a peer-reviewed journal
      // article and a book review, read against each other, with the discrepancies named rather
      // than smoothed (two SABR bios treat the same pseudonym differently; one author's own work
      // yields three different won-lost records over three different spans).
      "negro-leagues",
      // Labor series
      "labor-brazil",
      "labor-chile",
      "labor-germany",
      "labor-india",
      "labor-south-africa",
      "labor-south-korea",
      "sweden-denmark-nordic-model",
      // Precolonial + contested history
      "africa-before-colonization",
      "asia-before-european-colonization",
      "precolumbian-mesoamerica",
      "pan-africanism",
      "afrocentricity",
      "training-the-colonizer",
      // The Moors integrates Latin and Arabic narrative sources, the surviving documents (the
      // Tudmir treaty, the Granada capitulations, the 1502 and 1567 decrees) and modern
      // scholarship (Collins, Clarke, Bulliet, Burnett, Gutas, Harvey, Heng, Fuchs, Nance) into
      // one account of al-Andalus, and states in its own voice what the record cannot establish.
      "the-moors",
      // Who Gets the Credit integrates the primary legal record (the 1858 Attorney General
      // opinion, the 1836 Act's oath requirement, the Confederate 1861 provision) with eleven
      // verified patent documents and the secondary scholarship (James, Fouché, Swanson) into one
      // account of how invention credit is established and lost.
      "who-gets-the-credit",
      // Who Gets Named (CREDIT-00) integrates primary documents (Merton 1968, Rossiter 1993, Gage's
      // 1883 North American Review essay, the ICMJE authorship criteria, the CRediT/NISO taxonomy,
      // 35 U.S.C. 115 and 261 with Stanford v. Roche, the Nobel Foundation statutes, the Pauli
      // Murray Center's own account of Murray's papers) with measured secondary studies (Bol et
      // al. 2018, Lincoln et al. 2012, Wuchty et al. 2007) and with Trouillot's account of archival
      // silence, into one coherent explanation of how credit is assigned, and it foregrounds where
      // its sources disagree rather than smoothing them.
      "who-gets-named",
      // Who Signs the Print (CREDIT-02) integrates institutional primary sources (the Library of
      // Congress "Creative Space" exhibition, Tamarind Institute's own process and history pages
      // and Clinton Adams's account of its 1960 documentation decision, the Victoria and Albert
      // Museum on the pencil signature, PAFA on Catlett's linocut series, the Studio Museum in
      // Harlem, the Smithsonian American Art Museum, the DuSable museum, the South Side Community
      // Art Center, and the Booker Prizes' and Recording Academy's own published rules) with
      // secondary scholarship (de la Rosa on the Taller de Grafica Popular) into one account of how
      // a medium's credit convention works. It notes discrepancies as a matter of method: lesson 11
      // is entirely about two institutions dating the same founding differently, and lesson 23 is a
      // ledger of what was verified, what is contested, and what was refused.
      "who-signs-the-print",
      // The Name on the Door (CREDIT-03) integrates a primary statute (California Business and
      // Professions Code section 5536.1 on signing and stamping), the AIA's own contract-document
      // instructions on the design architect and architect of record split, NCARB's centennial
      // history of licensure and its NCARB by the Numbers 2025 demographics with the method note
      // attached, primary correspondence held by the Harvard University Archives (the July 1912
      // Trumbauer and Coolidge letters), institutional biographies (Penn's University Archives,
      // Duke University Libraries, the NCSU Libraries architects dictionary, the MIT Black History
      // Project, the Getty Research Institute, the National Park Service, the Texas State
      // Historical Association) and secondary scholarship (Amy Cohen's account of Brownlee and
      // Dreck Wilson, the Beverly Willis Architecture Foundation's documented entries) into one
      // account of how architectural credit is assigned. It foregrounds where its sources disagree
      // rather than smoothing them: lesson 9 reports two institutions dating one promotion
      // differently, lesson 22 reports three dating one portrait differently, and lesson 23 is a
      // ledger of what was verified, what is contested and what was refused.
      "the-name-on-the-door",
      // Written by Himself (CREDIT-WRI1) integrates a primary statute (17 U.S.C. 101 and 302(c) on
      // anonymous works, pseudonymous works and the procedure by which a later-revealed identity
      // changes the copyright term) and the U.S. Copyright Office's own public-records description
      // with seven out-of-copyright PRIMARY TEXTS read directly rather than summarised: the
      // eighteen-signature attestation bound into Wheatley's 1773 Poems, Garrison's 1845 preface
      // and Wendell Phillips's 1845 letter in Douglass's Narrative, the 1855 My Bondage and My
      // Freedom title page and James McCune Smith's introduction, David Wilson's signed editor's
      // preface to Northup's 1853 narrative, Lydia Maria Child's 1861 introduction to Jacobs's
      // Incidents, Keckley's 1868 preface, and Abby Fisher's 1881 Preface and Apology. Those sit
      // alongside institutional secondary sources (the Massachusetts Historical Society on the
      // failed 1772 Boston proposal and on Wheatley's letter to David Wooster, Revolutionary
      // Spaces on the examination question, Documenting the American South on Keckley and Redpath,
      // the UNC Libraries research guide on the Omar ibn Said translation history, the University
      // of Rochester finding aid for the Post family papers) and scholarship (Yellin 1981). It
      // foregrounds where its sources disagree rather than smoothing them: lesson 21 reports a
      // printing-year discrepancy, and lesson 23 is a ledger of what was verified, what is
      // contested and what was refused.
      "written-by-himself",
      // Builds its account of the 1890 land-grant funding mechanism from primary statutory text
      // (7 U.S.C. 301, 302, 304, 322, 323, 3221, 3222d, 361c and the Agricultural Act of 2014
      // sec. 7129) integrated with a congressional analysis (CRS IF11847), a set of federal letters
      // read as published, an agency press release, and an interested association's own policy
      // brief, and it names where those sources disagree rather than smoothing them.
      "the-match",
      // Culture and migration
      "great-migration-and-the-world",
      "hoodoo-tradition-of-resistance",
      "hoodoo-complete",
      "history-of-bathing",
      // Civics
      "state-civics-dc",
      // Structures paths (plans/46): read primary legal documents (constitutions, statutes,
      // charters, formation documents) and cited secondary sources into a coherent account.
      "who-has-the-power",
      "what-a-business-entity-is",
      "the-local-layer",
      "financing-without-access",
      "us-business-forms",
      "the-middle-layer",
      // Government path courses 2-3: read index methodologies (V-Dem, Polity, Freedom House, EIU)
      // and real constitutions into a coherent account of how a state is classified and constituted.
      "forms-of-government",
      "how-countries-constitute",
      // Business path courses 3, 5: read cooperative charters/principles and foreign formation law
      // through the four decisions, with cited authoritative sources.
      "cooperatives",
      "foreign-business-forms",
      // Government path courses 6-8: read treaties and tribal constitutions, supranational founding
      // treaties, and electoral law into a coherent account. Business course 6: read governance
      // documents (bylaws, board structures) and doctrine into a coherent account of who decides.
      "tribal-nations-governance",
      "governments-without-states",
      "how-power-changes-hands",
      "business-governance",
      // The two path capstones: Map Your Own Stack integrates every layer's primary record into one
      // account of a real block; Choose a Form and Defend It integrates the path's frameworks into a
      // coherent, defended entity choice.
      "map-your-own-stack",
      "choose-a-form-capstone",
      // She Did the Work, wave 1. Twelve living sports-media careers integrated from network
      // press-room bios, hall-of-fame citations, published honours lists and contemporaneous
      // reporting into one account of how a closed profession opens.
      "she-took-the-seat",
      // He Did the Work, wave 1. Integrates the digitized Crisis, the association's own 1919
      // lynching tabulation, the Senate's record of the 1930 Parker vote, the Truman committee's
      // papers and the case reporters from Murray through Brown into one account of a single
      // forty-five-year campaign.
      "naacp-learned-to-win",
      // She Did the Work, wave 2. Integrates the digitized Crisis read issue by issue 1919-1927
      // (mastheads, the November 1919 appointment note, the May 1924 Civic Club notice, Du Bois's
      // January 1926 review and his May 1926 farewell), The Brownies' Book mastheads and its postal
      // ownership filings, Langston Hughes's The Big Sea, and the secondary literature on credit
      // (Merton 1968, Rossiter 1993) into one account of editorial labour and where its credit went.
      "the-editor-of-the-crisis",
      // She Did the Work, wave 2. Integrates archival finding aids (Schlesinger MC 476, the UMass
      // Du Bois papers), contemporaneous press (TIME 1932, the Indianapolis Recorder and Times
      // 1940-41), a denominational reference work (the 1916 A.M.E. Centennial Encyclopaedia), the
      // Encyclopedia of Cleveland History, a Supreme Court opinion and the scholarly literature
      // (Horne, Schmalenberger, Caplan, Blaylock, Dossett, Perkins) into one chronological account
      // of a composer's whole working life.
      "shirley-graham",
    ],
    lessons: [
      "2 · How we know: reading a record the enslavers wrote",
      "2 · The center of gravity: the claim, its sources, and its caveats",
      "9 · Reading density: what a thick section and a thin one mean",
      "8 · The Lula record, stated as dated fact",
      "Africa Before Colonization: The Documented Record",
    ],
  },
  {
    id: "catalog.test-a-historical-claim",
    claim:
      "Teaches the student to test a historical claim against its sources: corroborate it, challenge it, or downgrade and cut it when the evidence does not support it.",
    courseSlugs: [
      // Lesson 4 names the three values that must be read from an agency every time, and why a
      // confident summary of access law would be worse than useless.
      // REST-01 lesson 14 tests a dozen Fox Lake claims against their sources, cuts two ("one of only
      // two" and "first listed") that a better source contradicts, and leaves the rest marked open.
      "fox-lake-indianas-lake-of-its-own",
      // REST-05 lessons 4, 13 and 16 test the 1927 episode, the Douglass pool date and the 2026 listing
      // against their sources and leave each open with both owners; lesson 1 cuts "Black-owned".
      "belmont-beach-and-the-citys-water",
      "river-living-on-the-water",
      // Lesson 4 withholds the zone's measured size on purpose and explains that freezing a moving
      // value into a sentence is the failure to avoid.
      "river-the-dead-zone",
      // Lesson 4 refuses a tidy causal account of Cairo's decline and states what settling it would
      // actually require.
      "river-cairo-the-confluence",
      // Lesson 4 explains why totals are contested and why the fullest surviving view of the trade is
      // a hostile one.
      "river-sold-down-the-river",
      // Lesson 4 warns against any single-cause account of the Migration, including one crediting the
      // Defender.
      "river-the-delta-and-the-migration",
      // Lesson 5 is this claim as method: which parts are well established, which are contested, and
      // why any confident escape total should be treated with suspicion.
      "river-the-ohio-and-the-line",
      // Lesson 5 asks why the course withheld figures it could have recited, and sends the learner to
      // the measuring agency instead of to a summary.
      "river-the-wabash-headwaters",
      // Lesson 5 states the limits of what a written course can establish about conditions that change
      // with flow, season and traffic.
      "river-locks-dams-and-barges",
      // Lesson 6 states outright that the primary source wins over anything in the course, and asks
      // learners to record predictions and check themselves against what happens.
      "river-what-an-expedition-is",
      // Lessons 6 and 7 are this claim stated as method: corroborate across INDEPENDENT sources, and
      // flag rather than assert what could not be settled.
      "how-to-research",
      "green-book-how-to-read-a-route",
      "indiana-avenue-a-district-and-what-replaced-it",
      "the-gym-and-the-color-line",
      "two-racetracks",
      "mudsock-how-a-rivalry-marks-a-boundary",
      "the-presidents-house",
      "fort-harrison-the-federal-footprint",
      "dc-where-the-instrument-was-blessed",
      "philadelphia-the-university-and-the-block",
      "seattle-the-modern-bookend",
      "baltimore-the-whole-chain",
      "pittsburgh-where-the-playbook-was-written",
      "how-the-tools-travelled",
      "exported-how-others-studied-american-race-law",
      "what-they-built",
      // Lesson 23 works the "Josh Gibson hit 800 home runs" / "Satchel Paige won 2,000 games"
      // family of figures as claims to downgrade, and holds the contested parts of the 2024
      // statistical merge (sample size, which games count, the era cutoffs) as contested. Section 7
      // (added 2026-08-29) applies the same test twice more, and the second time to a figure that
      // supports the course's own argument: lesson 26 refuses the unsourced "40 percent college
      // educated" estimate, and lesson 29 separates one author's .527 from his "nearly 55 percent"
      // by their denominators instead of blending them.
      "negro-leagues",
      "afrocentricity",
      "training-the-colonizer",
      "africa-before-colonization",
      "asia-before-european-colonization",
      "precolumbian-mesoamerica",
      "pan-africanism",
      // The Moors is this claim as its central method: lesson 11 downgrades four widely repeated
      // claims against their sources (the Ibn Firnas flight, the 400,000-volume library, the "Dark
      // Ages" frame, the tolerance paradise) and hands the learner a four-question test to reuse.
      "the-moors",
      // Who Gets the Credit is this claim as a graded procedure: lesson 17 corrects five widely
      // repeated claims against the documentary record, and lesson 19 hands the learner a
      // seven-step method for testing any invention claim against patents and publications.
      "who-gets-the-credit",
      // Who Gets Named states the corroborate-or-hold-open discipline as a rule in its third lesson
      // and then runs it on three live disputes: whether Annie Turnbo Malone trained Madam C. J.
      // Walker (Bundles's documentary case against the popular account), the size of Malone's
      // reported fortune, and whether the Roosevelt dime derives from Selma Burke's plaque (the
      // U.S. Mint and Sinnock against Burke, the Smithsonian American Art Museum and FDR's son).
      // None is closed by assertion; each is taught with the holders of both positions named.
      "who-gets-named",
      // Who Signs the Print runs all three moves of this claim explicitly. It DOWNGRADES the
      // popular framing in lesson 3 (the printer's credit was not stolen, because the convention
      // withholds a signature from every master printer). It CORROBORATES its two superlatives
      // against the issuing institutions before printing them (the Library of Congress on the ULAE
      // appointment and the seventy-nine editions, the Studio Museum in Harlem on Emma Amos being
      // the only woman admitted to Spiral). And it CUTS what the evidence will not carry: lesson 23
      // is a ledger of three widely repeated claims tested and left unprinted, with the reason for
      // each, alongside two dates reported as contested with both institutions named.
      "who-signs-the-print",
      // The Name on the Door runs all three moves of this claim. It DOWNGRADES the popular framing
      // in lesson 3 (the firm convention withheld a signature from every employee, and two other
      // Trumbauer designers are equally missing from the public record, one of them so completely
      // that the colleague who remembered him could not recall his name). It CORROBORATES its dated
      // claims against issuing institutions before printing them (Penn's University Archives and
      // Duke University Libraries on the 1909 promotion and the 1938 succession, both of those plus
      // Cohen on the 1942 AIA admission, the Beverly Willis Architecture Foundation on Greene's
      // Illinois certificate number 3002, NCARB on the two percent figure). And it CUTS what the
      // evidence will not carry: lessons 14, 15 and 23 correct the Philadelphia Museum of Art and
      // Irvine Auditorium attributions downward, refuse the Ecole des Beaux-Arts claim on two
      // independent reports of no record, and list every other claim tested and left unprinted with
      // the reason for each.
      "the-name-on-the-door",
      // Written by Himself runs all three moves of this claim. It DOWNGRADES the popular framing in
      // lesson 2 (every ghostwriter is unnamed by agreement and paid for that absence, so the theft
      // framing is factually wrong and correctable by anyone holding a publishing contract). It
      // CORROBORATES before printing: the Wheatley attestation's wording and all eighteen names
      // were checked against two independent transcriptions that agree, and the Malcolm X title
      // page was read from a catalogued copy rather than from the phrase everyone repeats. And it
      // CUTS what the evidence will not carry, at length: lesson 7 refuses the in-person
      // interrogation of Wheatley on Revolutionary Spaces' report that it is speculation and
      // unlikely; lesson 15 refuses the nine-transcribers claim about Abby Fisher against the
      // book's own heading, which shows the nine to be a reference list; lessons 13 and 19 refuse
      // to assign a proportion of the text to David Wilson or to James Redpath because the sources
      // disagree or do not measure; lesson 21 corrects the remembered "as told to" credit down to
      // the "with the assistance of" the title page carries and reports a printing-year
      // disagreement without choosing; lesson 22 refuses every modern attribution resting on
      // inference and states what documentary evidence would settle one; and lesson 23 is a ledger
      // of all seven refusals with the reason for each.
      "written-by-himself",
      // Tests published claims against their own sources throughout and prints the ledger: lesson 9
      // corrects an association brief's "83 years after Smith-Lever" by computing 1977 minus 1914;
      // lesson 15 reconciles that brief's printed total against its own two components; lesson 17
      // resolves a disagreement between two outlets by reading all sixteen published letters and
      // summing them; lesson 18 states the methodological objection to the federal analysis with
      // the objecting officials named and quoted; and lesson 22 is a ledger of nine claims the
      // course tested and refused to print, each with the evidence that would settle it.
      "the-match",
      // Government-forms method course: test a government action against its enabling document
      // (did this body have the power?), the same corroborate-or-challenge move.
      "who-has-the-power",
      "the-local-layer",
      "the-middle-layer",
      // Forms of Government tests a classification against the index's own methodology and against a
      // rival index; How Countries Constitute tests contested classifications (is France
      // semi-presidential; how imposed was Japan's constitution) against the record.
      "forms-of-government",
      "how-countries-constitute",
      // Tribal Nations tests the delegated-vs-inherent-sovereignty correction and holds the
      // Iroquois-influence claim as contested; Governments Without States tests recognition claims
      // (declarative vs constitutive) and contested-state status; How Power Changes Hands tests the
      // claim that identical votes yield different winners, and Duverger's law as a tendency.
      "tribal-nations-governance",
      "governments-without-states",
      "how-power-changes-hands",
      // Map Your Own Stack teaches the corroborate-or-challenge discipline on the learner's own
      // findings: "did not find" kept distinct from "does not exist," no value asserted from memory,
      // disagreements flagged as claims to check against the primary record.
      "map-your-own-stack",
      // She Did the Work, wave 1. Lesson 3 IS this claim as method: an ordinal claim has four
      // moving parts, and the course walks the check (institutional record, contemporaneous
      // report, displacement test) on its own subjects, then downgrades or cuts what fails it.
      // Jayne Kennedy's Emmy year and Carol Tshabalala's 2010 World Cup credit are cut on that
      // evidence, in the lessons, with the reasoning shown.
      "she-took-the-seat",
      // He Did the Work, wave 1. Lesson 2 teaches the burden of correction directly, and the course
      // applies it to itself twice in the lessons: it withholds the 1919 report's total because
      // secondary accounts disagree about what the figure counts, and withholds the Dyer bill's
      // House tally because published accounts give 230 and 231, saying so both times.
      "naacp-learned-to-win",
      // She Did the Work, wave 2. This claim IS the course's method. Lesson 3 downgrades the most
      // repeated quotation about its own subject against the original text; lesson 8 corrects the
      // "first Black woman in Phi Beta Kappa" ordinal against Phi Beta Kappa's own magazine and
      // hands the learner a four-question ordinal test; lesson 5 refuses four acquisition claims the
      // record does not support; lesson 15 lists every claim the course declines to assert and why.
      "the-editor-of-the-crisis",
      // She Did the Work, wave 2. This claim is the spine of the course rather than one section of
      // it. Lesson 3 downgrades four widely repeated details about the 1932 opera premiere against
      // a contemporaneous report and names the fifth, the bare "first opera by a Black woman"
      // superlative, as an unprovable global-absence claim, restated at its narrowest in lesson 23.
      // Lesson 6 corrects a published local article's address for the Indianapolis YWCA. Lesson 10
      // corrects a prize record against the awarding body's own list. Lesson 11 holds the
      // invented-dialogue charge against her biographies as genuinely CONTESTED, with the named
      // 1946-47 reviewers on one side, Horne's own defence on the other, Aptheker's defence with
      // its interest declared, and the admission that no scholar names a worked example. Lesson 13
      // kills an attributed motive by chronology; lesson 22 prints no citizenship date because two
      // accounts conflict. Eleven unresolved questions are filed in src/lib/research-checks.ts.
      "shirley-graham",
    ],
    lessons: [
      "3 · The test: four questions before you draw an edge",
      "10 · The source: what Berman v. Parker authorised",
      "1 · The claim, and the two ways it gets abused",
      "6 · How to hold a contested claim: the Black Rice debate",
      "2 · The Olmec: heads, rubber, and a live debate",
      "Afrocentricity: How to Evaluate a Contested Paradigm",
    ],
  },
  {
    id: "catalog.research-a-primary-record",
    claim:
      "Ships a graded research capstone: the student locates a primary record, corroborates it across sources, and writes it up with citations.",
    courseSlugs: [
      // The capstone requires a cited factual account of a real place, with gaps flagged, paired with a
      // labelled imaginative piece and a reflection on what each form can do.
      "river-telling-the-river",
      // Lesson 4 sends the learner to accident-report literature across three fields to test whether the
      // incremental-commitment pattern is real.
      "river-finding-your-way",
      // Lesson 15 is a graded research capstone scored against the Trusted Documentation Rubric:
      // locate sources, corroborate, cite, disclose.
      "how-to-research",
      "green-book-how-to-read-a-route",
      "indiana-avenue-a-district-and-what-replaced-it",
      "the-gym-and-the-color-line",
      "two-racetracks",
      "mudsock-how-a-rivalry-marks-a-boundary",
      "the-presidents-house",
      "fort-harrison-the-federal-footprint",
      "dc-where-the-instrument-was-blessed",
      "philadelphia-the-university-and-the-block",
      "seattle-the-modern-bookend",
      "baltimore-the-whole-chain",
      "pittsburgh-where-the-playbook-was-written",
      "how-the-tools-travelled",
      "exported-how-others-studied-american-race-law",
      "the-schoolhouse-network",
      "where-we-rested",
      // Lesson 20 is a graded writing assignment built on one named document (a listing, a bylaw, a
      // weekly-list entry), with a required paragraph on what could not be established.
      "fox-lake-indianas-lake-of-its-own",
      // REST-05 lesson 24 is a graded writing assignment on one place, one public body's decision and one
      // newspaper page, with a required paragraph on what could not be established.
      "belmont-beach-and-the-citys-water",
      "what-they-built",
      // Lesson 24 is a graded research capstone: one ballclub, ballpark or transaction, documented
      // from newspapers, National Register nominations, city directories and team records, written
      // up with citations and a required paragraph on what could not be established.
      "negro-leagues",
      // Government-forms capstone: map every government with authority over your block, from the
      // primary record (the state's own statutes, charters, and filings).
      "who-has-the-power",
      "the-local-layer",
      "the-middle-layer",
      // Business-financing capstone: document one real financing-without-access institution from
      // the primary record (its charter, its filings) and how its entity choice fit its constraint.
      "financing-without-access",
      // How Countries Constitute capstone: trace how one real constitution was made from the primary
      // record (the constitutional text itself) and classify its system, written up with citations.
      "how-countries-constitute",
      // Structures-path capstones that locate a primary record and write it up with citations: Tribal
      // Nations (find the nations whose ground you are on, from the record), Governments Without States
      // (find a non-state body and its founding document), How Power Changes Hands (one real contest's
      // record under two systems), and Business Governance (read a real governance filing: who decides).
      "tribal-nations-governance",
      "governments-without-states",
      "how-power-changes-hands",
      "business-governance",
      // Map Your Own Stack is the path's graded research capstone in full: locate every government over
      // a real block from the primary record (statutes, charters, the tax bill, treaties) and write it
      // up with citations, distinguishing what was not found from what does not exist.
      "map-your-own-stack",
    ],
    lessons: [
      "19 · Your assignment: find a listing, then find the address today",
      "20 · Your assignment: write one block",
      "21 · Your assignment: write one firm",
      "21 · Your assignment: test one connection of your own",
      "17 · Your assignment: one schoolhouse, and the budget line that raised it",
      "20 · Your assignment: write one property",
      // Here Be Dragons course 1 closes with a graded assignment that is this claim exactly: take a
      // real historical map, trace one drawn element back as far as the record allows, and mark the
      // point where the trail goes cold rather than closing the gap.
      "16 · Assignment: read one map's margin",
    ],
  },

  // ══ Here Be Dragons (plans/58) ══════════════════════════════════════════════
  {
    id: "dragons.repetition-is-not-corroboration",
    claim:
      "Teaches that repeated claims count as evidence only when their sources are independent, and drills tracing a claim back to its earliest form.",
    courseSlugs: ["monsters-at-the-edge-of-the-map", "giants-dragons-and-the-bones"],
    lessons: [
      // The dragon-bone story split into what the record documents (Haberer's drugstore collection,
      // Schlosser 1903, excavation from 1921) and what it does not (a causal arrow from that tooth
      // to that hill), which is the same corroboration discipline on a story worth wanting.
      "1 · A tooth in a Beijing apothecary",
      // The island-whale is followed from the Physiologus through Brendan and Sinbad to a 1539 map,
      // and the lesson names the rule: nine sources copying a tenth is one piece of evidence and
      // nine copies.
      "9 · The whale that is an island",
      // Standing (whether a writer had any way of knowing) versus style, worked on a compiled
      // travelogue that was read as testimony for centuries, plus strategic scepticism as a device.
      "10 · How they wrote it: the eyewitness who was not there",
      // The course opens by taking its own most famous fact apart: one object, and specialists
      // disagree about what its inscription says.
      "1 · The phrase that is on almost no map",
    ],
  },
  {
    id: "dragons.provisional-picture",
    claim:
      "Traces how a scientific picture was revised across two centuries, separating what the evidence settled from what remains in dispute, and leaves the open questions open.",
    courseSlugs: ["deep-time-and-the-dinosaur-renaissance"],
    lessons: [
      // Tschopp et al. 2015 taught as a PROPOSAL rather than a ruling, with later analyses on both
      // sides and the dispute located in a genus-rank convention rather than in the fossils.
      "12 · Brontosaurus: the animal that was, was not, and may be again",
      // Bakker's predator-prey ratios named as not holding up, with the taphonomic reason, and the
      // modern position stated as diverse and unresolved rather than as a victory.
      "15 · Bakker, warm blood, and an argument that was won in parts",
      // Ends unresolved on purpose: Deccan tempo (two disagreeing 2019 papers), whether ecosystems
      // were pre-stressed (a minority position stated fairly rather than dismissed), kill mechanism,
      // and a 41-author review paired with the formal published comments disputing it.
      "18 · Chicxulub: what confirmed it, and what is still argued",
      // A two-lane timeline of claim against evidence, where the gap between the lanes is the point.
      "19 · Claim and evidence, across two hundred years",
    ],
  },
  {
    id: "dragons.reasonable-error-and-its-antidote",
    claim:
      "Reconstructs why a superseded position was well supported on the evidence available, and separates a vindicated dissenter from a crank by criteria other than having been rejected.",
    courseSlugs: ["wrong-for-good-reasons"],
    lessons: [
      // Geocentrism reconstructed as good science: undetectable stellar parallax was a real and
      // serious objection to a moving earth, unresolved observationally until 1838.
      "8 · Geocentrism was good science",
      // Wegener right and dismissed, then what changed it, from instruments built for other purposes.
      "11 · Wegener was right, and he was dismissed",
      // The antidote, placed immediately after so the previous lesson cannot be misused: a five-point
      // asymmetry (convergence, risky commitments, engaging the strongest objection, the objection
      // answered rather than outlasted, and independent evidence arriving) rather than rejection.
      "13 · They laughed at Galileo",
      // Tracing a claim to its manufactured origin: Irving 1828, then Draper and White.
      "4 · Where the flat-earth story came from",
    ],
  },
  {
    id: "dragons.genre-and-truth-claim",
    claim:
      "Reads one finding across five genres (chronicle, field note, paper, press release, headline and post) and shows what each genre's conventions permit its author to assert.",
    courseSlugs: ["writing-the-world"],
    lessons: [
      // The spine: the same discovery written five ways, each with a different truth claim.
      "1 · Five genres, one discovery",
      // Hedges read as structure: what "consistent with" asserts and what a scientist will not say.
      "4 · The paper: hedges, consistent with, and what a scientist will not say",
      // The institutional voice, read for purpose rather than for accuracy.
      "5 · The press release: the institution's voice",
      // Where a paper's qualified verb becomes an unqualified one, and who makes that choice.
      "6 · The headline: where suggests becomes proves",
    ],
  },
  {
    id: "dragons.sustained-source-research",
    claim:
      "Requires a sustained research project with a documented search (including failed queries), a per-source assessment of strengths and limits for the specific task, and APA 7 citation.",
    courseSlugs: ["writing-the-world"],
    lessons: [
      // Six-source ledger, a documented narrowing or broadening of the question, a method note, and
      // three genre productions from one finding.
      "15 · Assignment: one discovery, three genres, with sources",
      // Chain of custody from headline back to paper, a required search log that includes the
      // searches that failed, per-source limits stated for THIS task, purpose and audience, and a
      // cap so no single source supplies more than half the citations.
      "16 · Assignment: trace a headline back to the paper",
      // Citation taught as an instruction to a reader with a job, plus its four failure modes.
      "11 · Citation as a genre convention with a job",
    ],
  },
  {
    id: "dragons.hold-a-dispute-open",
    claim:
      "Evaluates two published positions on one question without resolving it, naming the narrow sentence in dispute and what each side would accept as a loss.",
    courseSlugs: ["giants-dragons-and-the-bones"],
    lessons: [
      // Mayor's fossil origin for the griffin against Witton and Hing's 2024 rebuttal: four strongest
      // points per side, the losing condition for each, and an explicit refusal to issue a verdict.
      '4 · The griffin argument, held open',
      // The cyclops and dwarf-elephant story labelled attractive, unfalsified and unsupported, with
      // a statement of what evidence would settle it.
      "3 · The cyclops and the dwarf elephant",
      // The hedge itself as the object of study: what "may have inspired" asserts, what it does not,
      // and why a careful writer reaches for it.
      '5 · How they wrote it: what "may have inspired" is doing',
    ],
  },
  {
    id: "dragons.document-as-decisions",
    claim:
      "Reads a document as a set of decisions made by someone with interests: its genre, its purpose, its buyer, and what it leaves out.",
    courseSlugs: ["monsters-at-the-edge-of-the-map"],
    lessons: [
      // Three contemporary map genres put side by side, each answering a different question, with
      // the explicit rule that judging one against another's job produces nonsense.
      "2 · Three objects that look alike and are not",
      // Cost, buyer, authorial argument and inheritance named as the reasons an element appears,
      // then turned on a modern chart in an annual report.
      "7 · Decoration, warning, advertisement",
      // Harley's silences: a European map of Africa's interior got EMPTIER after 1375, and the
      // lesson works through why that is a fact about the document rather than about the place.
      "13 · How Africa's map emptied out",
    ],
  },

  // ── Science & Math track, Wave 1 ─────────────────────────────────────────────────────────────
  // The catalog's FIRST mathematics claims. They are deliberately narrow and they are all about
  // INTERPRETING data rather than producing it, because `how-to-read-a-number` grades no
  // arithmetic: every assessment is scenario multiple-choice or a `:::reveal` self-check. That is
  // not a limitation being worked around, it is what the course is. A produce-it standard
  // (S-ID.1/.4/.6/.8, S-IC.2/.4/.5) is claimed by NONE of these, and must not be added until the
  // numeric-grading work ships.
  {
    id: "catalog.evaluate-reports-based-on-data",
    claim:
      "Takes a number published in support of a public argument and establishes what it does and does not claim, from its provenance, its denominator, and what its summary discarded.",
    courseSlugs: ["how-to-read-a-number"],
    lessons: [
      // The four questions (what was counted, who counted it, when, compared to what) run on a real
      // headline shape until it is clear the sentence does not yet say anything.
      "1 · The four questions",
      // Five kinds of object that print identically: census, sample survey, administrative record,
      // estimate, projection. The administrative blind spot is taught as a definition, not a flaw.
      "8 · Where the number came from",
      // The graded capstone: a real published number, the four questions answered or marked
      // unanswerable, and the original sentence rewritten to claim exactly what the evidence supports.
      "16 · Capstone: take a number apart",
    ],
  },
  {
    id: "catalog.correlation-not-causation",
    claim:
      "Separates the four competing explanations for two quantities moving together, and names what would actually be required to establish that one caused the other.",
    courseSlugs: ["how-to-read-a-number"],
    lessons: [
      // Forward causation, reverse causation, confounding and coincidence, then randomisation,
      // natural experiments, mechanism and repetition as the things that do establish causation.
      "11 · Correlation and causation",
      // The civic case: a programme's outcomes cannot be read until you know how neighbourhoods
      // were selected for it, because programmes are almost never assigned at random.
      "12 · Knowledge check: what is hidden, and what polls can say",
    ],
  },
  {
    id: "catalog.sample-to-population-inference",
    claim:
      "Reads a survey result as an inference from a sample to a population, and identifies the specific ways a real sample stops representing the population it is meant to describe.",
    courseSlugs: ["how-to-read-a-number"],
    lessons: [
      // A margin of error covers sampling error and nothing else; it is a lower bound on
      // uncertainty computed under an assumption no real survey achieves.
      "9 · What a margin of error actually covers",
      // Coverage error, nonresponse and screening as three distinct exits from the sample, plus
      // what weighting can and cannot repair.
      "10 · Who is not in the sample",
    ],
  },
  {
    id: "catalog.distribution-shape-and-spread",
    claim:
      "Recovers what a summary statistic discarded: which average was chosen, whether the distribution is skewed, and what the spread would have shown.",
    courseSlugs: ["how-to-read-a-number"],
    lessons: [
      // Mean, median and mode diverge exactly when the distribution is skewed, and the divergence
      // is the story: average income can rise in a year when most people got poorer.
      "6 · Averages that hide",
      // Range, interquartile range and standard deviation, and the argument that classifying an
      // outlier requires subject knowledge rather than statistical technique.
      "7 · Spread, outliers, and the number that is not there",
      // Charts as arguments made through geometry: truncated and dual axes, area used where length
      // was meant, the chosen window, and the choropleth trap.
      "13 · Charts that lie",
    ],
  },
  {
    id: "catalog.units-denominators-and-scale",
    claim:
      "Chooses and defends the quantity a public measurement should be expressed in: what it is divided by, and what the scale and origin of its display do to the impression it leaves.",
    courseSlugs: ["how-to-read-a-number"],
    lessons: [
      // Counts rank by population; per-capita is better and often still the wrong denominator;
      // per-exposure (deaths per mile driven, injuries per hour worked) is usually the honest one.
      "2 · Counts, rates, and per-capita",
      // Turnout over registered voters, the voting-eligible population, or the voting-age
      // population: three honest numbers for one election, and the denominator is where the
      // disenfranchised go.
      "4 · The denominator is the argument",
      // Apportionment: 435 seats, whole numbers, and the Balinski-Young result that the desirable
      // properties of a method cannot all be satisfied at once.
      "14 · Apportionment: the math of representation",
    ],
  },
  {
    id: "catalog.accuracy-and-provenance",
    claim:
      "Reports a quantity only as precisely as its source supports, and distinguishes a measurement from an estimate and from a projection before repeating either.",
    courseSlugs: ["how-to-read-a-number"],
    lessons: [
      // Percent, percentage point and percent change are three different things sharing one symbol;
      // relative risk without absolute risk is unreadable.
      "3 · Percent, percentage point, and percent change",
      // A projection is an argument about the future dressed as a measurement. The census
      // undercount discussion refuses to quote a revisable figure without naming its release.
      "8 · Where the number came from",
      // A stated margin of error is a lower bound on uncertainty, not the whole of it.
      "9 · What a margin of error actually covers",
    ],
  },
  {
    id: "catalog.astronomical-evidence-chain",
    claim:
      "Traces how the composition, distance and motion of objects nobody can visit are established from spectra and apparent brightness, and identifies which link in that chain a given number depends on.",
    courseSlugs: ["how-we-know-whats-out-there"],
    lessons: [
      // Absorption lines as a fingerprint: what a spectrum gives you (elements, temperature,
      // motion), and the displaced-pattern reading that becomes redshift six lessons later.
      "5 · Light itself",
      // Redshift and expansion, stated precisely enough to kill the flying-apart-from-a-centre
      // misreading, plus the Lemaitre priority and what the IAU recommended.
      "11 · Redshift and an expanding universe",
      // Two well-built measurements of the expansion rate that disagree, and the three candidate
      // explanations. Live disagreement taught as normal science rather than as scandal.
      "12 · The Hubble tension",
      // The capstone: take a number from a popular astronomy article, trace it to the measurement
      // it rests on, name the weakest link, and say what kind of claim it is.
      "16 · Capstone: trace a number down the ladder",
    ],
  },
  {
    id: "catalog.stars-produce-elements",
    claim:
      "Explains how stars build the elements over their life cycle, and sets out the independent lines of evidence that establish it.",
    courseSlugs: ["how-we-know-whats-out-there"],
    lessons: [
      // The HR diagram as a snapshot of a population at different stages of life, which is what
      // makes "over their life cycle" mean anything.
      "7 · Reading a star: the HR diagram",
      // Fusion up to iron, why it stops there, what stellar death produces, and the four
      // independent-ish lines of evidence that agree.
      "13 · What stars make",
    ],
  },
  {
    id: "catalog.watershed-feedbacks",
    claim:
      "Traces how one change to the land surface propagates through a river system into other systems, including changes that appear a thousand miles from their cause.",
    courseSlugs: ["the-river-and-the-watershed"],
    lessons: [
      // Paving removes infiltration, which raises flood peaks AND lowers baseflow: one mechanism,
      // two symptoms that look contradictory until you see it.
      "2 · Where a river's water comes from",
      // A dam traps sediment, so the channel below erodes and the delta stops being resupplied.
      "6 · Sediment, and what a dam does to it",
      // Nutrients to bloom to die-off to decomposition, with stratification as the step that makes
      // the low-oxygen zone persist.
      "9 · Why the oxygen runs out",
      // Fertiliser, tile drainage and the physical route from an Indiana field to the Gulf, plus
      // why the cost and the benefit land in different places.
      "10 · A thousand miles of nitrogen",
    ],
  },
  {
    id: "catalog.water-and-surface-processes",
    claim:
      "Explains how water's physical properties shape land and move material: erosion and deposition, sediment transport, and density stratification.",
    courseSlugs: ["the-river-and-the-watershed"],
    lessons: [
      // Meanders, cut banks, point bars, oxbows and floodplains as erosion and deposition in
      // particular arrangements, taught as a process caught mid-motion rather than as shapes.
      "5 · The river shapes the land",
      // Carrying capacity as a function of energy, which is why sediment-starved water below a dam
      // is MORE erosive rather than less.
      "6 · Sediment, and what a dam does to it",
      // Density stratification: why warm fresh water over cold salt water cuts the bottom layer
      // off from the atmosphere, and why a storm breaks it up.
      "9 · Why the oxygen runs out",
    ],
  },
  {
    id: "catalog.study-design-and-its-limits",
    claim:
      "Designs a study that could actually be run, distinguishes surveys from experiments from observational studies, and states plainly what the resulting data will not be able to conclude.",
    courseSlugs: ["intro-to-citizen-science"],
    lessons: [
      // The three study kinds named up front, with the point that volunteer work is almost never
      // an experiment because that requires assigning the treatment yourself.
      "1 · What citizen science is, and what it is not",
      // Convenience, systematic, random and stratified sampling, and the fact that a measurement is
      // a place AND a time.
      "5 · Where and when you look decides what you find",
      // Comparison sites, before periods, repeated cycles, negative controls and blind counts, each
      // with its cost, and the rule that weak controls described as strong ones is the real failure.
      "7 · Controls and baselines without a laboratory",
      // The graded capstone, whose two heaviest sections are the named confounders and the explicit
      // statement of what the study cannot conclude.
      "13 · Capstone: design a study you could actually run",
    ],
  },
  {
    id: "catalog.confounders-in-your-own-data",
    claim:
      "Generates the list of alternative explanations for a relationship in data the learner collected themselves, including the ones caused by their own measuring process.",
    courseSlugs: ["intro-to-citizen-science"],
    lessons: [
      // Six candidate confounders worked through on one relationship, of which several are ways the
      // MEASUREMENT responds rather than ways the world does. Explicitly the sibling of How to Read
      // a Number lesson 11, from the collecting side rather than the reading side.
      "6 · The confounder",
      // Proxies and the chain of assumptions between what is measured and what is cared about.
      "3 · What you can measure vs what you care about",
    ],
  },
  {
    id: "catalog.honest-measurement-reporting",
    claim:
      "Reports a measured quantity only as precisely as the method supports, and records data so that its own limits remain visible to a later reader.",
    courseSlugs: ["intro-to-citizen-science"],
    lessons: [
      // Units, timestamps, missing versus zero, conditions recorded alongside, and the rule that
      // raw data is never overwritten.
      "8 · Recording data so future-you can use it",
      // Precision against accuracy, and the rule that a derived number cannot be more precise than
      // its roughest input.
      "9 · Error, uncertainty, and how precise to be",
    ],
  },

  // ══ TOOLS-02 · The Slide Rule ═══════════════════════════════════════════════
  //
  // A CALCULATING course, unlike the two interpret-it courses above, so read the boundary with care.
  // The slide rule's answers are read by eye, and the platform grades typed answers by exact match,
  // so every quiz is multiple choice whose options differ by a power of ten or by far more than a
  // reading error. That is enough to claim standards about estimating, powers of ten and choosing a
  // level of accuracy, which the lessons teach and the quizzes test; it is NOT enough to claim
  // standards whose substance is solving equations, which the course never asks for. Each standard
  // these claims back says on its own entry what it does not cover.
  {
    id: "catalog.slide-rule-powers-of-ten-estimate",
    claim:
      "Rounds numbers to a single digit times a power of ten to estimate the size of a product or quotient before calculating, including very large and very small quantities, and states how many times as large one quantity is than another.",
    courseSlugs: ["the-slide-rule"],
    lessons: [
      // One-figure estimates: 63,200 is about 6 × 10⁴ and 0.0035 about 4 × 10⁻³, so the product is
      // about 240; the true 221.2 is the same size.
      "2 · Powers of ten and the decimal point",
      // The estimate places every decimal point the rule cannot show (793 read as 7930; 74 read as
      // 0.00074), and compares 7,930 with 65,400,000 by one-digit estimates: about 9,000 times.
      "8 · Placing the decimal point by estimate",
      // Thirteen of Cullimore's printed problems, each worked estimate first.
      "25 · Capstone: a page of arithmetic by estimate, rule and check",
    ],
  },
  {
    id: "catalog.slide-rule-scientific-notation",
    claim:
      "Multiplies and divides numbers written as a number times a power of ten, moving between decimal and power-of-ten forms, and reads a result a calculator displays in scientific notation.",
    courseSlugs: ["the-slide-rule"],
    lessons: [
      // Pickworth's notation: 3,610,000 = 3.61 × 10⁶; 63,200 × 0.0035 worked as 6.32 × 10⁴ × 3.5 × 10⁻³.
      "2 · Powers of ten and the decimal point",
      // 17,300 × 3780 = 1.73 × 3.78 × 10⁷ = 65,400,000; 0.00000285 ÷ 0.000197 = 1.446 × 10⁻².
      "8 · Placing the decimal point by estimate",
      // The HP-35 shows numbers outside one hundredth to 10 billion in scientific notation, the power
      // of ten in its three rightmost places (Smithsonian record).
      "21 · The HP-35 and the end of an era",
    ],
  },
  {
    id: "catalog.logarithms-as-exponents",
    claim:
      "Treats a common logarithm as the exponent to which 10 must be raised, reads logarithms and the numbers they belong to on a slide rule's L scale and in a printed table, and uses that inverse relationship to multiply, divide, and raise numbers to powers and roots.",
    courseSlugs: ["the-slide-rule"],
    lessons: [
      // Pickworth's definition (the index of the power to which 10 must be raised), log 2 + log 4 =
      // log 8, doubling a logarithm squares, dividing by 3 takes a cube root.
      "1 · Multiplying by adding",
      // The L scale: mantissa and characteristic, log 265 = 2.423, and back from 3.697 to 4,980.
      "11 · Reading logarithms on the L scale",
      // 36 to the power 1.414 and 717 to the power 3/5 by logarithms, and when not to use them.
      "12 · Powers and roots by logarithms, with notes on CI and K",
      // Briggs's base-10 logarithms, "in which the logarithm of unity is 0".
      "14 · The 1614 table, and Briggs's \"better kind\" of logarithm",
      // Table 4.1 of the 1964 federal handbook: mantissa, characteristic, antilogarithm, interpolation.
      "15 · Reading a printed log table, and interpolating",
    ],
  },
  {
    id: "catalog.choosing-calculating-tools",
    claim:
      "Weighs calculating tools (a slide rule, a printed table, an alignment chart, a circular calculator, an electronic calculator) by what each can and cannot do, including how many figures each supports, and uses a prior estimate to catch errors any of them can produce.",
    courseSlugs: ["the-slide-rule"],
    lessons: [
      // What limits a rule: scale length, cursor, fit, honest marks.
      "4 · What to look for in a basic rule",
      // Three figures as the rule's honest limit, and when that is enough.
      "9 · How accurate is it, and why three figures is honest",
      // What the Apollo crews' rule was used for and what the computers did instead.
      "20 · Slide rules at Langley and on Apollo, and what they were not used for",
      // What the calculator does not do: stop at three figures, or estimate.
      "21 · The HP-35 and the end of an era",
      // Alignment charts as a tool with its own strengths (Lipka's list).
      "22 · Nomograms: a straightedge as a calculator",
      // Circular calculators weighed against straight rules (Pickworth's advantages and disadvantages).
      "23 · Circular rules, from Delamain's ring to the pocket watch",
    ],
  },
  {
    id: "catalog.slide-rule-figures-warranted",
    claim:
      "Reports a calculated result to the number of figures its measurements and the instrument support, and explains why carrying more figures than the data warrant overstates the accuracy of the result.",
    courseSlugs: ["the-slide-rule"],
    lessons: [
      // Cullimore: significant figures, the prism of earth written 6900, "perilously near to lying
      // with figures", one part in a thousand, Holman's rule; Pickworth's 0.15 per cent.
      "9 · How accurate is it, and why three figures is honest",
      // How many figures each scale can be read to: three on C and D, four at the left, two or three on A and B.
      "5 · Stock, slide, cursor, and reading between the marks",
      // A slide rule stopped you at three figures; a calculator will not.
      "21 · The HP-35 and the end of an era",
    ],
  },

  // ══ TOOLS-03 and TOOLS-04 · Surveying, and Reading a Land Description ═══════════════
  //
  // Narrow on purpose. TOOLS-03 asks learners to compute (pace lengths, chained distances, level
  // notes, areas), but the platform cannot yet grade a produced number, so it claims only the
  // judgment half: reporting each result to the accuracy its method supports. HSG.SRT.C.8 and
  // HSG.GPE.B.7 are NOT claimed for that reason (see shared/common-core-math.ts). TOOLS-04's
  // claims rest on lessons that quote the documents themselves, and every disagreement between
  // sources is taught as a disagreement, never resolved by guessing.
  {
    id: "catalog.surveying-measurement-accuracy",
    claim:
      "Reports a hand-measured distance, elevation difference or area only to the accuracy its method supports, judged from the method's stated error, the measurer's own calibration spread, or a closed level loop's misclosure.",
    courseSlugs: ["surveying-how-land-gets-measured"],
    lessons: [
      // Pacing against chaining on one line: the chain's 1 in 500 (Breed and Hosmer, sec. 16), the
      // pace's own calibration spread, and three rules for the field book.
      "7 · Practice: pace and chain the same line, and report each honestly",
      // A level loop's misclosure decides how many decimals an elevation difference earns.
      "13 · Balanced sights, the earth's curve, and how close a level line closes",
      // An area inherits the uncertainty of the two lengths that made it.
      "15 · Area from chains and triangles: acres, square chains, and the 640-acre section",
    ],
  },
  {
    id: "history.land-record-primary-sources",
    claim:
      "Has the learner read land-history primary sources (the 1785 Ordinance's text, a 1775 deed, a surveyor's own field entry) beside secondary accounts, and treats a conflict between careful sources as a limitation of the evidence to report rather than resolve by guessing.",
    courseSlugs: ["reading-a-land-description"],
    lessons: [
      // The Ordinance quoted clause by clause from the text printed in White, and White's own 1983
      // reading of its purchase provision flagged as an interpretation from the government's side.
      "3 · The Land Ordinance of 1785, read as a primary source",
      // The 1775 Piankeshaw deed read as the purchasers' document, with what it cannot tell us.
      "7 · Metes and bounds, and a 1775 deed bounded in leagues along the Wabash",
      // White (1803) against Wilson (1802-3, quoting Freeman's own entry), reported both ways.
      "10 · How Indiana was surveyed: three origins, Freeman's lines, and the cessions the grid followed",
      // IARA's own page giving 1807 and 1804 for one land office; the course states neither.
      "12 · The records and who keeps them: field notes, plats, tract books, and the county surveyor",
    ],
  },
  {
    id: "civics.land-ordinance-and-northwest-ordinance",
    claim:
      "Explains what the Land Ordinance of 1785 and the Northwest Ordinance of 1787 provided and why each mattered to Indiana: the survey grid with its reservations, and the path from territory to statehood on an equal footing.",
    courseSlugs: ["reading-a-land-description"],
    lessons: [
      "1 · Survey before sale: why a land description is a civic act",
      // Both ordinances, the second summarized from White and the Manual, ending on what each gave
      // Indiana.
      "3 · The Land Ordinance of 1785, read as a primary source",
      "10 · How Indiana was surveyed: three origins, Freeman's lines, and the cessions the grid followed",
    ],
  },

  // ══ MONEY-01 · Credit, and the Decisions Made About You ══════════════════════
  //
  // THE POINT OF THESE CLAIMS, STATED ONCE. Nineteen jurisdiction files in data/ carried a
  // `notClaimed` entry whose stated reason was that this catalog teaches no personal finance, and
  // notClaimed is published to teachers exactly as loudly as a claim. These are the first entries
  // that make any of those rejections answerable.
  //
  // THEY ARE DELIBERATELY NARROW, and the narrowness is the honest part. `credit-decisions` teaches
  // the consumer-credit DECISION: the file, who may read it, the score as a modelled prediction, the
  // adverse action notice, the dispute, and the annual percentage rate. It teaches NO budgeting, NO
  // saving plan, NO investing, NO insurance, NO taxes, NO careers, and NO macroeconomics. Every
  // state's personal-finance strand bundles credit together with exactly those excluded topics, so
  // most of those codes are honestly `partial` and several are honestly not claimed at all. Do not
  // widen one of these claims to make a state's strand look fuller: the leaf codes are what fit.
  {
    id: "money.consumer-report-contents",
    claim:
      "Teaches what a consumer report is in statute, what may appear in it and for how long, and who supplies the items.",
    courseSlugs: ["credit-decisions"],
    lessons: [
      // The FCRA's own definitions of "consumer report", "consumer reporting agency" and the
      // nationwide agency, read for what they include and who is paying for them.
      "3 · The lender is not reading you, it is reading a file",
      // 15 U.S.C. 1681c(a) in full: ten years, seven years, the catch-all, and the fact that each
      // period runs from a stated event rather than from today. Plus the furnisher accuracy duty.
      "5 · What may appear in the file, and for how long",
    ],
  },
  {
    id: "money.who-may-read-the-file",
    claim:
      "Teaches the closed statutory list of circumstances under which a consumer report may be furnished, and to whom.",
    courseSlugs: ["credit-decisions"],
    lessons: [
      // 15 U.S.C. 1681b(a) quoted, including the four words that close it, and the point that
      // lenders, employers and insurers are three separately listed purposes.
      "6 · Who is allowed to look, and the four words that end the list",
    ],
  },
  {
    id: "money.credit-score-as-model",
    claim:
      "Teaches that a credit score is a statutorily defined statistical prediction rather than a measurement, that models are plural, and what must be disclosed with one.",
    courseSlugs: ["credit-decisions"],
    lessons: [
      // The 15 U.S.C. 1681g(f)(2)(A) definition taken apart clause by clause.
      "9 · A score is a prediction, and the statute says so",
      // Why the disclosure regime only makes sense in a world of many models, and why this course
      // prints no model names or version numbers.
      "10 · There is no such thing as your credit score",
      // The four key factors, capped, and why they are the actionable half.
      "11 · The four reasons beside the number are the useful part",
    ],
  },
  {
    id: "money.adverse-action-notice",
    claim:
      "Teaches the adverse action notice field by field, including the requirement that reasons be specific and state the principal reasons.",
    courseSlugs: ["credit-decisions"],
    lessons: [
      // 12 CFR 1002.9(a)(2) counted item by item, and 1002.9(b)(2), which names a bare reference to
      // internal standards or a failed score cutoff as INSUFFICIENT.
      "13 · Read your own adverse action notice",
      // The FCRA half at 15 U.S.C. 1681m(a): the score, the agency's details, the disclaimer, and
      // the free-copy and dispute rights. Plus the risk-based pricing notice.
      "14 · The second notice on the same page",
    ],
  },
  {
    id: "money.credit-discrimination-and-recourse",
    claim:
      "Teaches the bases on which a creditor may not discriminate in any aspect of a credit transaction, and how a stated reason makes that prohibition testable.",
    courseSlugs: ["credit-decisions"],
    lessons: [
      // 15 U.S.C. 1691(a) and 12 CFR 1002.2(z) verbatim, set beside the federal farm credit gate
      // that had to publish its eligibility standard in statute.
      "15 · A gate that has to state a standard",
    ],
  },
  {
    id: "money.borrower-rights-dispute",
    claim:
      "Teaches a borrower's rights over the record a credit decision is made from: obtaining it, disputing it, and the deadlines both carry.",
    courseSlugs: ["credit-decisions"],
    lessons: [
      // 15 U.S.C. 1681i(a): completeness or accuracy, free of charge, 30 days from receipt, 5
      // business days to the furnisher, and the equal treatment of unverifiable and false.
      "17 · The dispute, and the clock it starts",
      // 15 U.S.C. 1681s-2(b)(1): investigate, review, report back, and the three named remedies.
      "18 · The furnisher has duties too, and that is the leverage",
      // 15 U.S.C. 1681j(a)(1)(A) and 12 CFR 1022.136, including the fact that the rule requires a
      // centralized source without naming its address.
      "19 · Getting your own file, and the site the regulation does not name",
    ],
  },
  {
    id: "money.cost-of-credit-apr",
    claim:
      "Teaches the annual percentage rate as the disclosed standardized number that makes two credit offers comparable, with the statutory computation worked.",
    courseSlugs: ["credit-decisions"],
    lessons: [
      // TILA's "compare more readily" purpose, the open-end formula at 15 U.S.C. 1606(a)(2) worked
      // arithmetically, and the actuarial method named for the closed-end case.
      "21 · The number that exists so two offers can be compared",
    ],
  },
  {
    id: "money.credit-access-constraint",
    claim:
      "Teaches how the timing of income against obligations creates the need for credit, and how a thin or absent file constrains access regardless of conduct.",
    courseSlugs: ["credit-decisions"],
    lessons: [
      // Cash-flow timing as the ordinary failure, taught as a structural mismatch rather than as a
      // spending fault, and explicitly NOT as budgeting instruction.
      "1 · Before it is about scores, it is about a calendar",
      // Credit invisibility: a model with no data declines rather than approves, and a payment
      // history with no reporting channel produces no record.
      "7 · The file that does not exist",
    ],
  },
  {
    id: "money.how-financial-rules-are-made",
    claim:
      "Teaches the statute, regulation and agency layers behind consumer credit rules, and how to check any claim about those rights against the primary source.",
    courseSlugs: ["credit-decisions"],
    lessons: [
      // Which layer a claim comes from, and why this course dates the agency layer rather than
      // describing it.
      "22 · Three layers, and only two of them hold still",
      // The capstone, which runs the whole mechanism once on the learner's own record.
      "23 · Capstone: read your own record",
    ],
  },
  // ══ Personal money (MONEY series) ═══════════════════════════════════════════
  // The catalog said of itself, in nineteen jurisdiction files, that it taught no personal
  // finance. These three claims are the first that make that sentence false, and every one of
  // them was checked against the lesson bodies rather than the titles.
  {
    id: "money.consumer-deposit-accounts",
    claim:
      "Works a consumer deposit account from its own rules: what a deposit is, how federal deposit and share insurance is counted, and what an account costs.",
    courseSlugs: ["banking-and-the-unbanked"],
    lessons: [
      // The deposit contract, the three-way insurance count (per depositor, per institution, per
      // ownership category), the insured and not-insured product lists, and automatic coverage.
      "1 · What a deposit account actually is",
      // Truth in Savings 12 CFR 1030.4: disclosures before opening and on request, and the
      // conditions under which a fee may be imposed. Minimum balance read as a price.
      "3 · The fee schedule is a document you can demand",
      // Regulation E 12 CFR 1005.17(b), the four-step opt-in and the transactions it does not cover.
      "13 · Overdraft is a mechanism, and it has an on switch",
      // The two prices of one account, and the Bank On National Account Standards as a published
      // low-cost structure to compare against.
      "15 · Why the cost lands where it does, and what an alternative looks like",
    ],
  },
  {
    id: "money.unbanked-and-alternative-services",
    claim:
      "Measures who has no bank account and why from the FDIC's own survey, and prices the nonbank services that substitute for one.",
    courseSlugs: ["banking-and-the-unbanked"],
    lessons: [
      // The instrument itself: biennial, CPS supplement, and the unbanked/underbanked/fully banked
      // definitions taught before any rate is quoted.
      "5 · The survey that counts them, and what it counts",
      // Figure 1.8, both columns: cited and main reasons in households' own words.
      "6 · The reasons, in their own words",
      // Table 1.1 and Figure 1.2: income, education, disability, race and ethnicity, and the
      // report's finding that gaps persist at every income level.
      "7 · The distribution is not random",
      // Money orders and check cashing priced from USPS's own fee page and a state regulator's cap.
      "17 · Money orders and check cashing, priced",
      // Prepaid accounts and nonbank payment apps, with the Regulation E short form disclosure.
      "18 · Prepaid cards and payment apps, and the disclosure on the packet",
      // The comparison itself: predictability, availability and minimum balance, done in same units.
      "19 · Why a reasonable person chooses the substitute",
      // Distance as a measured fact, and teller-first access by income and education.
      "21 · The bank desert, and who a branch closure is for",
    ],
  },
  {
    id: "money.consumer-financial-protection-mechanisms",
    claim:
      "Teaches the federal rules governing a consumer's dealings with a financial institution, and the recourse each one provides.",
    courseSlugs: ["banking-and-the-unbanked"],
    lessons: [
      // 31 CFR 1020.220: what a bank must collect before opening, and what the rule does not say.
      "2 · The first gate: four pieces of information",
      // The FCRA definitions that make a deposit-screening company a consumer reporting agency.
      "9 · The second gate: a report about you that you have never seen",
      // 15 U.S.C. 1681m(a), and why Regulation B's statement of principal reasons does not attach
      // to a deposit-account denial.
      "10 · The letter that has to tell you who was consulted",
      // 15 U.S.C. 1681j free file disclosure and 1681i reinvestigation, with their limits.
      "11 · Getting the file, and what a dispute actually does",
      // Public Law 119-10 and 5 U.S.C. 801(b)(2): what a disapproved rule leaves behind.
      "14 · The rule that was made, and then unmade",
      // The method: five documents somebody is required to produce, plus the CFPB complaint route.
      "23 · Read your own account: what this course leaves you able to do",
    ],
  },

  // ══ MONEY-03 · Cash Flow, and When the Money Actually Moves ══════════════════
  //
  // WHAT THESE SIX CLAIMS DO AND DO NOT COVER, STATED ONCE SO NO STATE FILE HAS TO REPEAT IT.
  // `cash-flow-timing` teaches WHEN money moves and who set the date: the federal funds-availability
  // schedule, the commercial-code permission that decides posting order, the rails and their
  // clocks, the arithmetic of the four pay frequencies, the state statutes that fix frequency and
  // lag, and the published rule that assigns a benefit payment day. It teaches NO BUDGETING
  // TECHNIQUE OF ANY KIND, by design and on the record: no envelope method, no percentage split, no
  // advice about what to spend, what to pay first, or how large a buffer to hold. That refusal is
  // the reason several personal-finance standards that bundle "budgeting" into their stem are
  // claimed PARTIAL here with the budgeting half expressly disclaimed, and it is why the stem-level
  // codes of those strands are still not claimed at all. Do not widen one of these to make a
  // state's personal-finance strand look fuller: budgeting is the largest thing in most of those
  // strands and this course does not teach it.
  //
  // The claims are also deliberately kept to this one course. Several of them are adjacent to
  // MONEY-02's deposit-account claims, but the lesson evidence lists differ, so they are separate
  // entries rather than added course slugs on an existing claim.
  {
    id: "money.cash-flow-timing",
    claim:
      "Teaches why income and obligations fall on dates fixed by different rules, and how to map a household's usable arrival dates against its dated obligations.",
    courseSlugs: ["cash-flow-timing"],
    lessons: [
      // The timing gap taught as a structural mismatch with three nameable mechanisms behind it,
      // and explicitly NOT as a budgeting or spending failure.
      "1 · The gap is the subject, and it is not a budgeting failure",
      // The five-step mapping method: arrivals with the rule that dates each, obligations with the
      // party that chose each date, usable dates rather than landing dates, windows, and the gaps.
      "21 · Build the map: the dates in, the dates out, and the gap",
    ],
  },
  {
    id: "money.funds-availability-schedule",
    claim:
      "Works the federal funds-availability schedule from the statute and the regulation: which deposits must be available when, what can move the date of deposit itself, and the six exceptions that extend the schedule.",
    courseSlugs: ["cash-flow-timing"],
    lessons: [
      // 12 CFR 229.2: business day as ten enumerated dates, banking day as the open part of one,
      // set against the eleven legal public holidays in 5 U.S.C. 6103(a).
      "2 · Business day, banking day, and the difference that costs money",
      // 12 CFR 229.19(a): when funds are considered deposited, the 2:00 p.m. and noon cut-off
      // floors, night depositories, mailed deposits, and the twice-weekly off-premise ATM rule.
      "3 · The cut-off hour, and the deposit that was not made today",
      // 12 U.S.C. 4002 and 4006(f): the statutory schedule and the five-year inflation adjustment
      // that produced the amounts in force from 1 July 2025, each dated in the lesson.
      "5 · Why there is a schedule at all",
      // 12 CFR 229.10 and 229.12: cash in person against cash otherwise, the narrow definition of
      // an electronic payment, the six next-day check categories, the minimum availability amount,
      // the second-business-day general schedule, and the fifth for a nonproprietary machine.
      "6 · What must be available tomorrow, and what may wait",
      // 12 CFR 229.13: the six exceptions, the five-field written notice, and the fact that a
      // "reasonable period" is itself defined in business days so a hold has an end date.
      "7 · Six exceptions, and the notice each one owes you",
    ],
  },
  {
    id: "money.account-reconciliation-and-posting",
    claim:
      "Reconciles a deposit account from the rules that produce its numbers: which items have not yet posted, why an available balance differs from a ledger balance, and how posting order decides the count of insufficient-balance items.",
    courseSlugs: ["cash-flow-timing"],
    lessons: [
      // U.C.C. 4-303(b) quoted, and the arithmetic worked: the same four payments against the same
      // opening balance produce one short item smallest first and three largest first.
      "9 · Nobody promised you an order",
      // Authorisation, posting and settlement separated; 12 CFR 229.2's definition of available
      // funds pointing back at the account agreement, where the two balance terms are defined.
      "10 · Authorised, posted, settled: three different moments",
      // U.C.C. 4-201(a) and 4-214(a): the deposited credit is provisional and may be charged back,
      // so availability and finality are two different questions about the same deposit.
      "14 · Your deposit is a provisional credit until it is not",
      // The capstone runs the reconciliation once on the learner's own statement, including the
      // 12 CFR 1030.11(a) overdraft and returned-item totals and the list of preauthorized debits.
      "23 · Capstone: read your own calendar",
    ],
  },
  {
    id: "money.payment-methods-and-clearing",
    claim:
      "Distinguishes the payment methods a household uses by how each one clears, which rules govern it, and whether it can still be stopped before it settles.",
    courseSlugs: ["cash-flow-timing"],
    lessons: [
      // 12 CFR 1005.10: authorization only by a signed or similarly authenticated writing, stop
      // payment at least three business days ahead, and ten days' notice of a varying amount.
      "11 · The transfer you scheduled, and the three days you have to stop it",
      // Cash, check, ACH credit, ACH debit, card and wire, sorted by push against pull and by
      // collect against pay, using Regulation CC's own definitions of each.
      "13 · Six rails, and six different clocks",
      // The instant rail's twenty-four-hour business day against Regulation CC's ten named dates,
      // and the trade that follows: a stop-payment right needs an interval to operate inside.
      "15 · Instant is a different object, and irrevocability is the price",
    ],
  },
  // NO CLAIM FOR SECTION 5, AND THAT IS A RESULT RATHER THAN AN OVERSIGHT. The course's whole fifth
  // section is income timing: the arithmetic of the four pay frequencies (52, 26, 24, 12), the state
  // payday statutes that fix frequency and lag (29 CFR 778.106 sets a regular pay day and not its
  // frequency; Cal. Lab. Code 204(a) and N.Y. Lab. Law 191 answer differently), and 20 CFR
  // 404.1807's birth-date brackets for a benefit payment day. A claim was drafted for it and then
  // DELETED, because none of the three jurisdictions whose personal-finance rejections this course
  // converts has a standard it genuinely answers. Georgia's SSEPF2(a) is income TYPES, Texas's
  // §113.49(c)(3) is paycheck COMPONENTS, and Louisiana's C.14.a is earning POTENTIAL; none of the
  // three is about when income arrives or who sets that date. Attaching the section to any of them
  // would be the widening the standards rule forbids. If a later pass fetches a jurisdiction whose
  // strand does name income timing, the claim is easy to write back: the evidence lessons are
  // "17 · Weekly, biweekly, semimonthly, monthly: four different years", "18 · Who decides how often
  // you are paid", and "19 · When a benefit arrives is a rule, not a courtesy".
  {
    id: "money.deposit-timing-disclosures-and-recourse",
    claim:
      "Teaches the disclosures a bank owes about when deposits become available, and the difference between a timing failure that carries a remedy and a bank practice that carries none.",
    courseSlugs: ["cash-flow-timing"],
    lessons: [
      // 12 CFR 229.16 and 229.18: the prescribed availability policy disclosure, the right of ANY
      // person to request it, the thirty-day notice before a delaying change, the 229.16(c)(3) bar
      // on fees caused by an unnoticed case-by-case delay, and 229.21's damages and one-year limit,
      // set against posting order, which carries no schedule, notice, reason or analogous remedy.
      "22 · What is a violation, and what is merely the rule",
    ],
  },
  // ══ MONEY-04 · Predatory Products, Priced ═══════════════════════════════════
  //
  // WHY THESE ARE SEPARATE FROM THE MONEY-01 AND MONEY-02 CLAIMS ABOVE. Every state's
  // personal-finance strand asks for three things this catalog did not have until this course: a
  // SURVEY of high-cost credit products by name, the FRAUD half of the savvy-consumer standards,
  // and IDENTITY THEFT. MONEY-01 and MONEY-02 said so on their own entries, repeatedly, naming
  // MONEY-04 as where those would arrive. These claims are what makes those notes true, and each
  // one is scoped to exactly what the lessons do.
  //
  // THEY ARE STILL NARROW, AND SEVERAL STANDARDS THEY TOUCH REMAIN `partial` OR UNCLAIMED. The
  // course prices products and teaches recourse. It teaches NO budgeting, NO saving, NO investing,
  // NO insurance, NO taxes and NO scam TAXONOMY: it does not survey phishing, pyramid schemes,
  // advance-fee scams, skimming or data breaches, so any standard whose subject is that taxonomy is
  // refused rather than stretched. Texas §113.49(c)(13)(B) and Georgia SSEPF10(a) and (d) are the
  // clearest examples and both are named in their states' notClaimed entries.
  {
    id: "money.cost-of-credit-fee-conversion",
    claim:
      "Converts a quoted flat fee into the standardized annual rate the Truth in Lending Act exists to supply, and works the conversion on real statutory ceilings rather than on invented numbers.",
    courseSlugs: ["predatory-products"],
    lessons: [
      // TILA's own purpose at 15 U.S.C. 1601(a), then the open-end computation at 1606(a)(2)
      // written out as two steps, and the point that shortening the term is what makes a modest
      // fee produce a large rate.
      "2 · A fee is a rate, and the law already told you why",
      // The same arithmetic run on Florida's own 10 percent cap over its own 7-to-31-day term
      // range, producing roughly 261 percent and roughly 521 percent from one statutory ceiling.
      "5 · What the transaction actually is, in a state that licenses it",
      // Run again on Georgia's 25 percent per 30-day pawn ceiling against Virginia's 36 percent
      // simple annual, on the same collateral.
      "8 · The same arithmetic, with the car attached",
    ],
  },
  {
    id: "money.high-cost-credit-products",
    claim:
      "Surveys the high-cost small-dollar market product by product and prices each from the statute that licenses it: payday lending, vehicle title lending, rent-to-own, refund advances and overdraft.",
    courseSlugs: ["predatory-products"],
    lessons: [
      // Deferred presentment read in full from Fla. Stat. 560.404: amount, fee, term, what the
      // agreement must state, what it may not contain, and when the fee is earned.
      "5 · What the transaction actually is, in a state that licenses it",
      // The renewal, from the Supreme Court's description of the fine-print auto-renewal and the
      // Southern District of New York jury's findings on what a 500 dollar loan actually cost.
      "6 · The first loan is not where the money is",
      // Vehicle title lending under Va. Code 6.2-2216 and O.C.G.A. 44-12-131, with what changes
      // when the collateral is the thing that produces the income repaying the loan.
      "8 · The same arithmetic, with the car attached",
      // Rent-to-own priced as total of payments against cash price.
      "10 · Two numbers, and the only comparison that matters",
      // Refund advances (credit, with a rate) against refund transfers (not credit at all).
      "15 · Two products, and only one of them is a loan",
      // Overdraft priced as a flat fee on a tiny amount over a few days, and why that is regressive.
      "16 · Overdraft, priced the way this course prices everything else",
    ],
  },
  {
    id: "money.rent-to-own-total-of-payments",
    claim:
      "Compares a rent-to-own total of payments against the cash price, and explains from Regulation Z's own definition why no annual percentage rate appears on the agreement.",
    courseSlugs: ["predatory-products"],
    lessons: [
      // Conn. Gen. Stat. 42-240, 42-241 and 42-248: the definitions, the ten-point boldface
      // disclosure of cash price, rent-to-own price and the difference, and the cap that vests
      // ownership once half the payments made equal the cash price.
      "10 · Two numbers, and the only comparison that matters",
      // 12 CFR 1026.2(a)(16)'s two-part credit-sale test, and why a terminable lease fails the
      // agreement-to-pay element. Plus the multiple as the comparison figure that needs no rate.
      "11 · Why there is no rate on the page",
      // Disclosed against visible, and the four-line method for pricing any offer by hand.
      "12 · Where the total hides, and what a regulator found",
    ],
  },
  {
    id: "money.state-lending-rules-method",
    claim:
      "Teaches how to find and read the state statute and licensing register that govern a small-dollar or lease-purchase transaction, using two states whose statutes reach opposite answers.",
    courseSlugs: ["predatory-products"],
    lessons: [
      // N.Y. Penal Law 190.40 against Fla. Stat. 560.404, then the four-step method: the state's
      // own noun, the state's own code, the four features that set the price, the licence lookup.
      "7 · Two states, opposite answers, and how to find yours",
      // The same method applied to a rental-purchase act, with its own four features.
      "12 · Where the total hides, and what a regulator found",
      // The capstone runs it once on a product the learner chooses, dated.
      "26 · Capstone: price one product, check one rule, read one document",
    ],
  },
  {
    id: "money.protected-class-rate-cap",
    claim:
      "Teaches the federal rate ceiling Congress enacted for one named class of borrowers, the charges its wider rate measure sweeps in, and the loan terms it forbids outright.",
    courseSlugs: ["predatory-products"],
    lessons: [
      // 10 U.S.C. 987(b), (e) and (i)(1) and 32 CFR 232.3(f) and 232.4(b)-(c), read as a statement
      // about who the law decided to protect rather than as a moral judgement about a product.
      "3 · Congress capped this rate for one class of people",
      // The same statute read beside the FTC's first enforcement action under it.
      "25 · Who is targeted, taken from the record rather than asserted",
    ],
  },
  {
    id: "money.unauthorized-transfer-recourse",
    claim:
      "Teaches the statutory line between a transfer taken without the consumer's authority and one the consumer was deceived into making, and the error-resolution rights that attach only to the first.",
    courseSlugs: ["predatory-products"],
    lessons: [
      // 12 CFR 1005.2(m) quoted with its three exclusions, plus the official interpretations on a
      // furnished device and on a device obtained through fraud or robbery.
      "18 · Unauthorized is a defined word, and everything depends on it",
      // 15 U.S.C. 1693g(b) on the burden of proof, 12 CFR 1005.6's tiers and 60-day statement rule,
      // and 1005.11's 10-business-day and 45-day clocks with provisional credit.
      "19 · What the institution owes you when the definition is met",
      // Why an induced authorisation falls outside the definition, and what remains when it does.
      "20 · When you pressed send, the machine does not start",
      // The same loss under four rulebooks: credit card, electronic fund transfer, wire, cash.
      "21 · The same loss under four different rulebooks",
    ],
  },
  {
    id: "money.identity-theft-remedies",
    claim:
      "Teaches the Fair Credit Reporting Act's identity-theft tools and what each one does: the initial and extended fraud alerts, the security freeze, and the block, with their statutory timings.",
    courseSlugs: ["predatory-products"],
    lessons: [
      // 15 U.S.C. 1681c-1(a), (b) and (i) and 1681c-2(a), with the free-of-charge freeze, the
      // one-hour lift, the four-business-day block and the four items the consumer must supply.
      "23 · Three tools in the Fair Credit Reporting Act, and what each one does",
    ],
  },
  {
    id: "money.reading-enforcement-records",
    claim:
      "Teaches how to read a public consumer-protection enforcement record, distinguishing a complaint from a settlement from a finding, and what each can and cannot support.",
    courseSlugs: ["predatory-products"],
    lessons: [
      // The FTC's own boilerplate on reason to believe and on stipulated final orders, a jury
      // verdict, and a Supreme Court holding that decides remedy rather than conduct.
      "24 · Complaint, order, verdict: three documents that are not the same thing",
      // The same discipline applied to the question of who is targeted, plus the FTC's own caution
      // that its Sentinel data rests on unverified reports and is not a survey.
      "25 · Who is targeted, taken from the record rather than asserted",
    ],
  },
  // ══ MONEY-06 · Housing: the Lease, the Loan Estimate, and the Map ═══════════
  //
  // WHY THESE FOUR AND NOT ONE. Housing turns up in the state personal-finance frameworks under at
  // least three different headings: a major-purchase or decision-making standard (Georgia SSEPF1d),
  // a rent-against-buy standard of its own (Texas §113.31(d)(19), §113.49(c)(4)(A)), and a
  // discrimination-in-lending standard (Illinois SS.9-12.EC.FL.9). Splitting the course's teaching
  // into four narrow claims lets each state map the part it actually asks for, instead of every
  // state hanging off one broad claim that would then have to be described as partial everywhere.
  //
  // WHAT THIS COURSE DOES NOT TEACH, stated here so no later editor stretches one of these. It
  // teaches NO budgeting and no savings plan (so it cannot back a "save for a down payment"
  // standard), NO insurance beyond naming the fact that a lender requires it, NO investing, NO
  // careers or income, NO macroeconomics, and no state's landlord and tenant rules as a national
  // rule. It also gives NO ADVICE and answers no rent-or-buy question, which matters when a
  // standard asks a student to "make" or "justify" a decision rather than to analyse one.
  {
    id: "money.tenancy-and-the-governing-state-law",
    claim:
      "Teaches the lease as the governing contract and the method for finding the state statute that supplies every term the lease leaves out.",
    courseSlugs: ["housing-decisions"],
    lessons: [
      // Renting and buying set up as two contracts rather than two lifestyles, with the course's
      // refusal to answer the rent-or-buy question stated in prose.
      "1 · Two contracts, and a question asked badly",
      // The four-question method: which law governs this address, what the statute requires whatever
      // the lease says, what the lease says read against that, and what the deadline is.
      "2 · The lease is the document, and the state supplies the rest",
      // Worked on ONE labelled state, Arizona: A.R.S. 33-1321 on deposits and 33-1368 on the
      // five-day notices, taught as a shape that transfers where the numbers do not.
      "3 · The deposit, the clock, and where recourse actually lives",
    ],
  },
  {
    id: "money.mortgage-mechanics-and-disclosures",
    claim:
      "Teaches a mortgage as a note plus a security instrument, works an amortisation schedule by hand, and reads the federally prescribed Loan Estimate and Closing Disclosure.",
    courseSlugs: ["housing-decisions"],
    lessons: [
      // The note against the security instrument, recording, term, and escrow named in RESPA's own
      // purposes at 12 U.S.C. 2601(b)(3).
      "5 · A mortgage is two documents, and only one of them is the loan",
      // The four steps, run on a labelled hypothetical rate: interest, principal, new balance,
      // repeat. No market rate is printed anywhere in the course.
      "6 · Amortisation, and why the early payments are almost all interest",
      // 12 CFR 1026.37(l): In 5 Years, the APR with the sentence saying it is not the interest
      // rate, and the total interest percentage. Plus 1026.38(o) on the final form.
      "7 · The three numbers the form is required to print, and what each one means",
      // 12 CFR 1026.2(a)(3)(ii)'s closed six-item definition of an application, and the two Loan
      // Estimate deadlines at 1026.19(e)(1)(iii)(A) and (B).
      "9 · Six pieces of information, and the clock they start",
      // The prescribed contents at 12 CFR 1026.37, headings (a) through (o) and the Loan Terms
      // table, including the prepayment penalty and balloon payment statements.
      "10 · Reading the Loan Estimate, box by box",
      // 12 CFR 1026.19(f)(1)(ii)(A)'s three-business-day receipt rule, the good faith tolerances at
      // (e)(3)(i) and (e)(3)(ii), and RESPA's kickback and unearned fee prohibitions at 2607.
      "11 · The Closing Disclosure, and the rules that make an estimate mean something",
    ],
  },
  {
    id: "money.rent-versus-buy-comparison",
    claim:
      "Analyses the costs and benefits of renting against buying a home in the same units over a stated horizon, counting the transaction costs at both ends.",
    courseSlugs: ["housing-decisions"],
    lessons: [
      // What each payment buys, why "renting is throwing money away" is a conclusion rather than an
      // analysis, and which components accrue to the payer.
      "13 · What each payment actually buys",
      // Getting in and getting out, the Closing Disclosure as the itemised record of both, and
      // 26 U.S.C. 121's two-of-five-years condition as evidence the decision is counted in years.
      "14 · The costs of getting in, and the costs of getting out",
      // The seven-line procedure, the sensitivity step, and 26 U.S.C. 163(h) taught as strictly
      // conditional. Every figure dated; the course still answers no rent-or-buy question.
      "15 · Build the comparison yourself, and change one assumption at a time",
    ],
  },
  {
    id: "money.fair-housing-and-valuation",
    claim:
      "Teaches the federal law on discrimination in housing and in the valuation of a dwelling, and the recorded racially restrictive covenant as a document that survived being disarmed.",
    courseSlugs: ["housing-decisions"],
    lessons: [
      // 12 U.S.C. 3331 and 24 CFR 100.135(b): an appraisal as an estimate or opinion, and the four
      // things Title XI requires of one.
      "17 · What an appraisal is, and who it is actually for",
      // 12 CFR 1002.14: a free copy of ALL appraisals and other written valuations, promptly on
      // completion or three business days before consummation, whichever is earlier.
      "18 · The copy you are entitled to, and the clock on it",
      // 42 U.S.C. 3605(a), (b) and (c) and 24 CFR 100.135(a), (c) and (d), plus the 2024
      // interagency AVM rule's nondiscrimination quality control factor.
      "19 · Appraising is written into the statute, and so is the exception",
      // 42 U.S.C. 3601, 3604(a), (b) and (c), ECOA at 15 U.S.C. 1691(a), and the two deadlines at
      // 3610(a) and 3613(a).
      "21 · One sentence of policy, and the list underneath it",
      // Shelley v. Kraemer (1948), the University of Arizona's Mapping Racist Covenants project,
      // and A.R.S. 33-532, 33-533 and 32-2107.01.
      "22 · The covenant is still in the file, and a statute says what to do about it",
      // 12 U.S.C. 2801(a) and (b): the congressional FINDING about lending and the decline of
      // geographic areas, and the public data built on top of it.
      "23 · Capstone: the finding Congress wrote down, and one document of your own",
    ],
  },

  // ══ MONEY-05 · Taxes, and the Money Taken Before You See It ══════════════════
  //
  // FOUR CLAIMS, AND THE NUMBER IS DELIBERATE. Every state personal-finance framework that names
  // taxes at all names something narrow: a paycheck standard, an effect-on-income standard, or a
  // complete-the-forms standard. Splitting the course into four narrow claims lets each state map
  // the part it actually asks for. A single broad "teaches taxes" claim would have to be described
  // as partial everywhere and would promise a teacher a filing tutorial, which this course is not.
  //
  // WHAT THIS COURSE DOES NOT TEACH, recorded here so no later editor stretches one of these. It
  // teaches NO budgeting, NO saving or investing, NO insurance, NO careers or income planning, and
  // NO macroeconomics or tax policy. It does not survey types of tax (sales, property, capital
  // gains, estate) and does not teach progressive against regressive as a taxonomy, which is why
  // Georgia's SSEPF5 is refused on its own entry rather than claimed thinly. It does not walk a
  // Form 1040 line by line, and it teaches no state or local tax at all. It also gives NO ADVICE
  // and says so in three separate lessons, which matters wherever a standard asks a student to
  // decide something rather than to read it.
  {
    id: "money.payroll-tax-withholding",
    claim:
      "Teaches which federal taxes an employer deducts from wages, which chapter of the Code imposes each and which of them is credited back at filing, and works gross pay to net pay from a pay statement.",
    courseSlugs: ["taxes-and-filing"],
    lessons: [
      // 26 U.S.C. 3402(a)(1) (the employer's duty), 3101 (the separate chapter 21 tax on the same
      // statement), and 31(a)(1), which credits chapter 24 withholding and nothing else. Gross to
      // net worked on a labelled hypothetical statement, with the classification as the lesson.
      "1 · The money is taken before you ever see it",
      // The certificate the employee furnishes under 3402(f)(2), the form the regulation prescribes
      // at 26 CFR 31.3402(f)(5)-1(a), and the 3402(n) exemption and its two conditions.
      "2 · The withholding certificate is the one dial you hold",
      // Why over-withholding and a balance due are both arithmetic rather than moral facts, from
      // 6402(a) and 6401(b)(1).
      "3 · A refund is not a gift, and a balance due is not a fine",
      // The capstone has the learner classify every line of their own pay statement and reconcile
      // gross to net by hand.
      "18 · Capstone: read your own paperwork, and look one thing up properly",
    ],
  },
  {
    id: "money.income-tax-return-and-filing-status",
    claim:
      "Teaches what a federal income tax return legally is, who must file one and by when, what signing it under penalties of perjury commits, and how filing status is determined and what a joint return makes each spouse liable for.",
    courseSlugs: ["taxes-and-filing"],
    lessons: [
      // 6012(a)(1)(A) written against the exemption amount rather than a figure, 6072(a)'s date,
      // and why a filer below the threshold can be owed money and receive none of it.
      "4 · Who has to file, and who files anyway",
      // 6065 quoted in full, 7206(1), the two 6651 penalties at ten to one, and the four assessment
      // clocks in 6501 that make filing the act which starts them.
      "5 · You sign it under penalties of perjury, and that starts two clocks",
      // 7703(a) and (b), 2(b)(1)'s closed test, and 6013(d)(3)'s joint and several liability.
      "6 · Filing status is a legal fact, not a preference",
      // The capstone determines the learner's own status from the statute rather than from software.
      "18 · Capstone: read your own paperwork, and look one thing up properly",
    ],
  },
  {
    id: "money.refundable-credits-and-refund-timing",
    claim:
      "Teaches the difference between a deduction, a non-refundable credit and a refundable credit from the statute that defines it, the earned income credit's structure and eligibility, and the statutory date and offsets that decide when and whether a refund arrives.",
    courseSlugs: ["taxes-and-filing"],
    lessons: [
      // 6401(b)(1) as the definition of refundable, worked on the same figure both ways.
      "7 · The distinction that decides whether a credit can pay you",
      // 32(a)(1), (c)(2)(A), (c)(1)(A)(ii), (c)(3)(A) and (j), taught for shape rather than figures.
      "8 · The earned income credit, and what it is actually for",
      // 32(k)(1)(B)'s ten-year and two-year bars, 6695(g)'s preparer penalty, and 24(a) as proof
      // that even the Code's printed amount is not the amount in force.
      "9 · What a disallowed claim costs, and who else is on the hook",
      // 6402(m) clause by clause, with the PATH Act section that added it and its stated purpose.
      "10 · A date Congress wrote for two credits and nobody else",
      // Why the two credits named in that sentence reach households with earnings at the lower end.
      "11 · Who the hold lands on, by the design of the credits",
      // 6402(c), (d)(1), (e)(1) and (f), and the priority order the section sets out.
      "12 · The refund can be reduced before it ever reaches you",
    ],
  },
  {
    id: "money.taxpayer-rights-and-free-tax-help",
    claim:
      "Teaches the free, non-commercial routes to federal tax preparation and to representation, what instrument governs each and how to check which are open in a given year, and the rights and deadlines a taxpayer holds once an examination begins.",
    courseSlugs: ["taxes-and-filing"],
    lessons: [
      // Free File as a memorandum of understanding whose income limit is a percentile, with two
      // dated readings of the same moving number.
      "13 · Free File is a contract, and the number in it moves",
      // VITA and TCE, the 7526A matching grant program, and the 7526 low-income taxpayer clinics as
      // representation rather than preparation.
      "14 · The volunteer programs, and the statute behind them",
      // Direct File, quoted from Treasury's dated report to Congress, and the method of checking the
      // agency's own pages before each season rather than trusting a list.
      "15 · The government built one itself, and then suspended it",
      // 7602(a)'s authority, 6212(a)'s certified letter, 6213(a)'s ninety days from mailing, and the
      // ten rights enumerated at 7803(a)(3), including the right to retain representation.
      "16 · An examination is a procedure with a clock and a list of rights",
    ],
  },
  // ══ MONEY-07 · Retirement: the Plan, the Fee Disclosure, and the Floor ══════
  //
  // READ THIS BEFORE MAPPING ANY STATE STANDARD ONTO THESE. Every state framework in this module
  // files retirement inside a "saving and investing" strand, and this course teaches NO INVESTING.
  // It names no fund, no product, no provider and no allocation; it states no savings rate; it
  // projects no return; and it teaches nothing about risk, return, diversification, stocks, bonds,
  // mutual funds, certificates of deposit or speculative instruments. It also teaches no budgeting,
  // no insurance, no estate planning, no careers and no retirement-cost estimation.
  //
  // What it DOES teach is the machinery around the account: whether an employer offers one at all,
  // what the plan document decides, what a regulation requires the plan to disclose about cost, how
  // the tax timing works and where the annual figures come from, how a Social Security benefit is
  // computed, and who is legally required to act in a participant's interest. So a state standard
  // that asks a student to "evaluate risk and return of various investment options" is NOT backed
  // by any claim below, and a standard that asks them to "identify and explain sources of income
  // during retirement" is backed in full. Keeping those two apart is the whole discipline here.
  {
    id: "money.retirement-plan-access",
    claim:
      "Measures who has an employer-sponsored retirement plan available at all, separating access, participation and take-up from the federal survey that reports each.",
    courseSlugs: ["retirement-accounts"],
    lessons: [
      // Access, participation and the take-up rate defined and then filled in from the March 2025
      // National Compensation Survey: 72 and 53 percent overall, 49 and 23 in the lowest-paid
      // quarter of private-sector occupations against 91 and 80 in the highest.
      "2 · Access, participation, and the difference between them",
      // The 2022 Survey of Consumer Finances read against that gradient: 54.3 percent of households
      // with any retirement account, and the Federal Reserve's own note on wealth by race.
      "23 · Capstone: read your own record, and the gap it sits inside",
    ],
  },
  {
    id: "money.retirement-plan-terms",
    claim:
      "Reads an employer plan from its governing document: what the match is, how vesting works, and what happens to each part of the account when a participant leaves.",
    courseSlugs: ["retirement-accounts"],
    lessons: [
      // Defined benefit against individual account, 29 U.S.C. 1104(a)(1)(D) making the document
      // binding on the fiduciaries, and 1024(b)(4) plus 1132(c)(1) making it obtainable.
      "3 · The plan document governs, and you may ask for it in writing",
      // The match as compensation with a condition rather than a return, 26 U.S.C. 401(k)(2)(C) and
      // 411(a)(1) on nonforfeitability, and 411(d)(6)(A)'s anti-cutback rule.
      "5 · The match is compensation with a condition, not a return",
      // 29 U.S.C. 1053(a)(2): the three-year cliff and the 2-to-6 graded table for an individual
      // account plan, the five-year cliff and 3-to-7 table for a defined benefit plan.
      "6 · Vesting is a retention device, and the statute caps how long it can run",
      // Forfeiture, 26 U.S.C. 401(k)(2)(B)'s closed list of distribution events, 401(a)(31)(A) and
      // (B) on the direct transfer and the automatic rollover, 411(a)(11)(A) and 72(t).
      "7 · What leaving does, and the four things that can happen next",
    ],
  },
  {
    id: "money.retirement-account-costs",
    claim:
      "Teaches the participant fee disclosure a regulation requires, and works the arithmetic of a percentage-of-assets cost as a labelled hypothetical.",
    courseSlugs: ["retirement-accounts"],
    lessons: [
      // 29 CFR 2550.404a-5(a), (c)(1), (c)(2) and (c)(3): the disclosure as a fiduciary act, its
      // annual calendar, and the separation of administrative from individual expenses.
      "9 · The fee disclosure is a document somebody is required to hand you",
      // The at-least-quarterly statement of amounts ACTUALLY charged, the expense ratio required
      // both as a percentage and as dollars per 1,000, and the rule's own compounding sentence.
      "10 · What you actually paid, and the sentence the rule makes them print",
      // The arithmetic, with growth stripped out entirely so no rate is implied, and the second of
      // the course's three prose refusals of advice.
      "11 · A hypothetical, and why it is not a projection",
    ],
  },
  {
    id: "money.retirement-tax-timing",
    claim:
      "Teaches traditional and Roth treatment as a question about when income is taxed, and teaches the method by which an annual contribution figure is produced rather than the figure.",
    courseSlugs: ["retirement-accounts"],
    lessons: [
      // 26 U.S.C. 219(a) against 408A(a), (b), (c)(1) and (d)(1), with (d)(2)(A) and (d)(2)(B) as
      // two independent conditions on a qualified distribution.
      "13 · Traditional and Roth are a question about when, not what",
      // 26 U.S.C. 219(g)(1) and (g)(5): the active-participant reduction, which makes an employer's
      // decision an input into the tax treatment of an individual's own account.
      "14 · Your employer's decision reaches into your own account",
      // 402(g)(1)(B) and (g)(4), 219(b)(5)(A) and (b)(5)(C): a base amount, an adjustment mechanism
      // with a base period and a rounding rule, and an annual notice. Plus 26 U.S.C. 414A.
      "15 · Where the annual numbers actually come from",
    ],
  },
  {
    id: "money.social-security-benefit",
    claim:
      "Works how a Social Security retirement benefit is computed, from insured status and the earnings record through indexing, the benefit computation years and the three-band formula.",
    courseSlugs: ["retirement-accounts"],
    lessons: [
      // 42 U.S.C. 414(a) on fully insured status, and 405(c)(1)(B), (c)(4) and (c)(5) on the time
      // limitation of three years, three months and fifteen days, with 20 CFR 404.822.
      "17 · Coverage, and the record that becomes conclusive",
      // 42 U.S.C. 415(b)(3)(A) indexing, 415(b)(2)(A)'s reduction of elapsed years by five, 20 CFR
      // 404.211's divisor, and 415(a)(1)(A)'s 90, 32 and 15 percent bands.
      "18 · How the benefit is actually computed, in four steps",
      // 42 U.S.C. 416(l)(1) and (l)(2): the five-clause retirement age table and the fixed early
      // retirement age, with the reliance distribution from CRS R47341.
      "19 · Retirement age is in the statute, and it moved",
    ],
  },
  {
    id: "money.retirement-income-sources",
    claim:
      "Identifies and explains the sources of income in retirement: Social Security, an individual's own accounts, and an employer-sponsored plan, and how each one is produced.",
    courseSlugs: ["retirement-accounts"],
    lessons: [
      // The employer-sponsored source, and the fact that it exists only where an employer offers it.
      "2 · Access, participation, and the difference between them",
      // The employer-sponsored source read from its own document: what the employer contributes,
      // when it becomes the participant's, and what leaves with the job.
      "5 · The match is compensation with a condition, not a return",
      // The individual source: the deduction, Roth treatment, and the active-participant rule that
      // ties the individual account back to whether an employer plan exists.
      "13 · Traditional and Roth are a question about when, not what",
      "14 · Your employer's decision reaches into your own account",
      // The Social Security source, computed from statute, and the published distribution of how
      // much of an aged household's income it actually supplies.
      "18 · How the benefit is actually computed, in four steps",
      "19 · Retirement age is in the statute, and it moved",
    ],
  },
  {
    id: "money.who-owes-a-duty-of-loyalty",
    claim:
      "Teaches which people advising a saver are legally required to act in that saver's interest, from the statutory definitions and rules that impose the duty, and where the free public records are.",
    courseSlugs: ["retirement-accounts"],
    lessons: [
      // 29 U.S.C. 1002(21)(A)'s functional definition, including indirect compensation, and
      // 1104(a)(1)(A) through (D) quoted in full.
      "21 · Fiduciary is not a compliment, it is a definition",
      // 15 U.S.C. 80b-6 read through SEC v. Capital Gains Research Bureau (1963), against
      // 17 CFR 240.15l-1, plus Form CRS at 17 CFR 275.204-5 and the two free lookup records.
      "22 · The same conversation, two different legal seats",
      // The capstone's last step: check a registration record before taking advice.
      "23 · Capstone: read your own record, and the gap it sits inside",
    ],
  },
  // ── Manure and Compost (Farm & Garden; brief and dossier in plans/future-courses/farm-and-garden/) ──
  // Checked against the lesson text on 2026-10-06, not the titles: lesson 22 has the learner draw a
  // bounded system with plants, animals, decomposers and soil, and arrows labelled with the matter each
  // carries; lesson 10 reads thermometer evidence to tell a working aerobic pile from cold, possibly
  // anaerobic spots. Photosynthesis (plants turning air and water into food) is NOT taught, and energy
  // appears only as the heat a pile gives off, which is why every NGSS entry on these claims is partial.
  {
    id: "catalog.compost-matter-cycling",
    claim:
      "Traces how matter moves from feed through animals into manure, is broken down by decomposers in a compost pile and in soil, and returns to crops, and has the learner build their own bounded model of that loop.",
    courseSlugs: ["manure-and-compost"],
    lessons: [
      // Feed in, most of the N, P and K back out as manure (Purdue AY-277), decomposers, soil, crop.
      "1 · What a loop is, and the two rules this course reads",
      // Composting defined as aerobic decomposition by microorganisms; matter changes form, not lost.
      "9 · What composting is: carbon, nitrogen, water and air",
      // The capstone: the learner draws the boundary, the boxes and the labelled matter arrows.
      "22 · Build your own loop",
    ],
  },
  {
    id: "catalog.compost-aerobic-anaerobic",
    claim:
      "Explains composting as aerobic decomposition and uses temperature readings over time as evidence to tell a working aerobic pile from cold zones where decomposition may be anaerobic.",
    courseSlugs: ["manure-and-compost"],
    lessons: [
      "9 · What composting is: carbon, nitrogen, water and air",
      // The temperature stages, and the NRCS line that cold spots "indicate sites of anaerobic
      // decomposition", read from a thermometer table.
      "10 · Heat, oxygen and time: the stages of a pile",
      // Passive piles: "the potential for development of anaerobic conditions is greater".
      "12 · Turning, cold heaps, and worms",
    ],
  },

  // ══ Map and Compass: Finding Your Way on Land (TOOLS-01) ═════════════════════
  // Checked 2026-10-14 against scripts/data/map-and-compass-course.ts as written. Every computation
  // below is worked in the lesson and assessed by multiple choice; the hands-on halves (measuring
  // with a protractor, plotting on paper, drawing) are practiced but not graded, which is why the
  // standards that ask a student to PRODUCE those are mapped as partial.
  {
    id: "catalog.map-scale-actual-distance",
    claim:
      "Computes actual ground distances and areas from a map's representative fraction and bar scale, and turns a ground distance back into a map distance.",
    courseSlugs: ["map-and-compass"],
    lessons: [
      // 1:24,000 as 2,000 feet to the inch and 240 m to the centimeter; 3.5 in = 7,000 ft; 6.2 cm =
      // 1,488 m; 1,200 m = 5 cm; a 1,000 m grid square = 1 km² ≈ 247 acres; a print at 90% is no
      // longer 1:24,000.
      "7 · Scale and distance",
      // Rise over run read through the scale: 50 ft over 0.25 in at 1:24,000 is a 10 percent slope.
      "8 · Contour lines: reading height and steepness",
      // Ground to map: 320 m and 780 m become 13.3 mm and 32.5 mm at 1:24,000 to plot a GPS fix.
      "34 · A GPS fix on the paper map",
    ],
  },
  {
    id: "catalog.utm-first-quadrant-coordinates",
    claim:
      "Reads a UTM grid as a first-quadrant coordinate plane (easting to the right, northing up, both positive because of a false origin), interprets what each coordinate says about the ground, and plots a coordinate read from a GPS onto the map.",
    courseSlugs: ["map-and-compass"],
    lessons: [
      // "RIGHT and UP" as x then y; 546,000 m E = 46,000 m east of 87° W; the difference between two
      // points as meters east and north.
      "11 · The UTM grid: read right, then up",
      // Grid references as squares named right-then-up from the southwest corner.
      "12 · How precise is a grid reference?",
      // Finding the grid square of a fix and measuring in from its corner.
      "34 · A GPS fix on the paper map",
    ],
  },
  {
    id: "catalog.declination-angle-addition",
    claim:
      "Decomposes the angle between grid north and magnetic north on a declination diagram into the declination and the grid convergence, finds an unknown angle by addition or subtraction, and converts bearings by adding or subtracting the declination and 180 degrees.",
    courseSlugs: ["map-and-compass"],
    lessons: [
      // Hindustan: 4°28' + 0°21' = 4°49'; the three other quads; the unknown d in 4°49' = d + 0°21';
      // subtract when both lines lie on one side of true north.
      "16 · Three norths, and declination",
      // True to magnetic and back, by the USGS rule and by NCEI's equation, with wraparound past 360.
      "17 · Correcting for declination without a sign error",
      // Back bearings by adding or subtracting 180.
      "18 · Taking a bearing and a back bearing",
      // Right and left 90° turns as adding or subtracting 90 in the box detour.
      "19 · Following a bearing",
    ],
  },
  {
    id: "catalog.measure-and-plot-bearings",
    claim:
      "Measures a bearing on a map with a protractor to the nearest degree, and sketches and plots a bearing of a given number of degrees clockwise from north.",
    courseSlugs: ["map-and-compass"],
    lessons: [
      // Sketching a 60° bearing with a protractor before taking one in the field.
      "18 · Taking a bearing and a back bearing",
      // The workbook's protractor method, the Army's reading "to the nearest degree", and plotting a
      // bearing from a known point.
      "21 · A bearing from the map to the ground",
    ],
  },
  {
    id: "catalog.grid-reference-precision",
    claim:
      "Chooses how many digits of a grid reference to report from the limits of the measurement (the width of a pencil line at map scale, a phone's stated GPS accuracy) and declines precision the measurement cannot support.",
    courseSlugs: ["map-and-compass"],
    lessons: [
      // Four, six, eight and ten digits as 1,000, 100, 10 and 1 m squares; a 0.5 mm pencil line is
      // 12 m at 1:24,000; a 4.9 m phone fix does not support a 1 m reference.
      "12 · How precise is a grid reference?",
      // GPS.gov's 4.9 m and what degrades it.
      "33 · Where GPS fails",
      // Reporting a plotted phone fix to eight digits, not ten.
      "34 · A GPS fix on the paper map",
    ],
  },
  // ══ INDIANA SITE COURSES · Indiana content standards (2026-11-03) ══════════════════════
  //
  // WHY THESE EXIST. Every course about an Indiana place (Belmont Beach, Indiana Avenue, the
  // Attucks gym, the two racetracks, Mudsock, the Harrison house, Fort Harrison, Fox Lake) carried
  // only the catalog.* literacy claims, which map to Common Core. Indiana repealed Common Core in
  // 2014, so an Indiana teacher opening any of them saw no Indiana standard at all. These claims
  // are each read against the lesson bodies (not titles) and are mapped in data/in.ts to the 2023
  // IDOE U.S. History, U.S. Government and Grade 4 Social Studies documents, fetched 2026-11-03.
  // Most are partial on purpose; the partial note in in.ts says what is and is not taught.

  // REST-05 · Belmont Beach and the City's Water
  {
    id: "indiana.belmont-postwar-rights-claims",
    claim:
      "Teaches how Black Americans asserted the right to use public water after World War II, case by case: Gary's 1949 beach campaign, the 1949 Anacostia pool challenge, the St. Louis pool opening of 1949, the NAACP's Swope Park suit read through the 1953 appellate opinion, Marian Spencer's nine-year Coney Island campaign, the Rainbow Beach and Biloxi wade-ins, the Glen Echo and Gwynn Oak protests, and in Indianapolis the 1962 NAACP Youth picket at Riverside and the 1974 suit against a private club.",
    courseSlugs: ["belmont-beach-and-the-citys-water"],
    lessons: [
      // The 1962 picket, the 1945/1949/1960s state laws and Bates v. Riviera Club (1974 to 1980).
      "14 · How Indianapolis desegregated its water, and what it left alone",
      "19 · Summer 1949: Gary's lakefront and Washington's Anacostia pool",
      "20 · St. Louis, June 21, 1949: the Fairground Park pool",
      // "Kansas City was claimed in court": the opinion read in three passages.
      "21 · Kansas City: Swope Park pool, and reading the 1953 opinion",
      "22 · Cincinnati's Coney Island and Pittsburgh's Highland Park pool",
      "23 · Wade-ins and carousels: Rainbow Beach, Glen Echo, Gwynn Oak, St. Augustine",
      "24 · Biloxi, 1959 to 1968: the wade-ins and the federal money",
    ],
  },
  {
    id: "indiana.belmont-sources-and-limits",
    claim:
      "Teaches the learner to name the limits of the evidence for one Indianapolis place: a newspaper known only through the nomination's summary ('if the page and the summary differ, the page wins'), population figures that are a secondary source's numbers cited by a nomination, an appellate opinion read directly, and a closing list of the sources nobody has opened.",
    courseSlugs: ["belmont-beach-and-the-citys-water"],
    lessons: [
      "3 · The west side fills: ward five, Haughville and the Great Migration",
      "12 · Primary-source exercise: the Recorder's 1941 complaint",
      "21 · Kansas City: Swope Park pool, and reading the 1953 opinion",
      "28 · What this course cut, and the sources nobody has opened",
    ],
  },
  {
    id: "indiana.belmont-competing-readings",
    claim:
      "Sets competing accounts of the same Indianapolis episodes side by side and assesses them without picking: two versions of the 1927 country-club episode and the nomination's one sentence, and two readings of why the city allowed Belmont Beach at all (the Friends of Belmont Beach's environmental-racism reading of motive against the nomination's cautious 'probably' reading of cause).",
    courseSlugs: ["belmont-beach-and-the-citys-water"],
    lessons: [
      "4 · 1927: a country club the Parks Board would not allow",
      "11 · Four public bodies: who could buy, build, designate, delay and close",
    ],
  },
  {
    id: "indiana.belmont-early-twentieth-century",
    claim:
      "Describes two early twentieth-century events that changed life on Indianapolis's west side: the Great Flood of 1913 and the levee built after it, and the Black population growth of the Great Migration years (1,653 at the close of the Civil War, almost 35,000 by 1920) into ward five and Haughville, whose parks were assigned by race.",
    courseSlugs: ["belmont-beach-and-the-citys-water"],
    lessons: [
      "2 · 1913 to 1917: a flood, a levee, a dam built for Riverside Park, and a sandbar",
      "3 · The west side fills: ward five, Haughville and the Great Migration",
    ],
  },
  {
    id: "indiana.belmont-civil-rights-in-indianapolis",
    claim:
      "Describes how Indianapolis desegregated its public water and what it left alone (state laws of 1945, 1949 and the early 1960s, the 1962 NAACP Youth picket at Riverside, the 1974 to 1980 suit against the Riviera Club), and what followed at Belmont: the 1959 expressway through the park, the 2008 renaming for civil-rights leader Rev. Mozel Sanders, the neighborhood's 2020 reclaiming of the beach, and its 2026 National Register listing.",
    courseSlugs: ["belmont-beach-and-the-citys-water"],
    lessons: [
      "14 · How Indianapolis desegregated its water, and what it left alone",
      "16 · 1959 to 2026: an expressway, a new name, a friends group, and a listing",
    ],
  },
  {
    id: "indiana.belmont-sourced-narrative",
    claim:
      "Assigns an 800 to 1,200 word sourced nonfiction narrative on one place, one public body's decision and one newspaper page, with a dated table first, 'as quoted in' marked when a newspaper is known only through a secondary source, and a paragraph on what could not be established.",
    courseSlugs: ["belmont-beach-and-the-citys-water"],
    lessons: ["27 · Your assignment: one beach, one board decision, one newspaper page"],
  },

  // Indiana Avenue: A District and What Replaced It
  {
    id: "indiana.avenue-competing-explanations",
    claim:
      "Weighs three explanations for the loss of Indiana Avenue's buildings (the interstate, blight designation with university land assembly, and Unigov) and tests each against a dated chronology, ruling out Unigov as a cause because it came after the losses.",
    courseSlugs: ["indiana-avenue-a-district-and-what-replaced-it"],
    lessons: [
      "10 · Instrument three: the alignment decision",
      "13 · Testing an argument against a chronology",
    ],
  },
  {
    id: "indiana.avenue-evidence-limits",
    claim:
      "Teaches the limits of specific evidence about the Avenue: Green Book coverage against a 1916 business count ('the guide's coverage, not the Avenue's inventory'), two conflicting Lockefield unit counts, and a displacement figure with no stated method that is attributed rather than adopted.",
    courseSlugs: ["indiana-avenue-a-district-and-what-replaced-it"],
    lessons: [
      "2 · Reading the Avenue out of the Green Book",
      "3 · The music, and the institutions around it",
      "10 · Instrument three: the alignment decision",
    ],
  },
  {
    id: "indiana.avenue-midcentury-change",
    claim:
      "Describes dated mid-century events that changed life in Indianapolis: blight clearance from 1948, Indiana University's purchase of 401 parcels in 1964 to 1966 for what became IUPUI, and the 1970 Unigov consolidation that cut the Black share of the city's population, with school busing from 1981.",
    courseSlugs: ["indiana-avenue-a-district-and-what-replaced-it"],
    lessons: [
      "8 · Instrument one: the blight designation",
      "11 · Instrument four: a university as a land assembler",
      "12 · Instrument five: redrawing the jurisdiction",
    ],
  },
  {
    id: "indiana.avenue-chronology",
    claim:
      "Has the learner read a dated Indianapolis chronology (1945 to 1983) to test whether a proposed cause comes before its effects, then build their own chronology with columns for date, event, instrument and source.",
    courseSlugs: ["indiana-avenue-a-district-and-what-replaced-it"],
    lessons: [
      "13 · Testing an argument against a chronology",
      "20 · Your assignment: write one block",
    ],
  },

  // The Gym and the Color Line
  {
    id: "indiana.gym-desegregation-enforcement",
    claim:
      "Teaches, from the 1971 federal opinion, how the Indianapolis school board kept schools segregated after 1954 (optional attendance zones, boundary changes, transfer rules) and traces the federal enforcement suit from its 1968 filing through inter-district busing from 1981 to 2016.",
    courseSlugs: ["the-gym-and-the-color-line"],
    lessons: [
      "8 · Instrument one: the attendance zone, and the optional zone",
      "11 · Instrument three: the lawsuit, and the case that outlived the children in it",
    ],
  },
  {
    id: "indiana.gym-school-integration-indianapolis",
    claim:
      "Describes school integration in Indianapolis from the 1949 state statute to 2026: the 1971 finding of de jure segregation, Unigov leaving the school district out of the consolidation, busing from 1981 to 2016, and Marion County's eleven school corporations today.",
    courseSlugs: ["the-gym-and-the-color-line"],
    lessons: [
      "10 · The carve-out: what Unigov merged, and what it deliberately did not",
      "11 · Instrument three: the lawsuit, and the case that outlived the children in it",
      "17 · Where the lines are today, who pays for the building, and how a district line is actually moved",
    ],
  },
  {
    id: "indiana.gym-court-opinions-as-sources",
    claim:
      "Has the learner read court opinions directly as primary sources and correct a secondary source against them (the opinion's 'approximately 350' boundary changes against an encyclopedia's 360), and weigh three conflicting secondary accounts of the 1955 championship celebration.",
    courseSlugs: ["the-gym-and-the-color-line"],
    lessons: [
      "3 · 1955, 1956, 1959, and a parade nobody agrees about",
      "8 · Instrument one: the attendance zone, and the optional zone",
      "13 · Testing the same argument against a different chronology",
    ],
  },

  // Two Racetracks
  {
    id: "indiana.racetracks-evidence",
    claim:
      "Teaches how to weigh evidence about exclusion from the Indianapolis 500: a self-interested 1947 denial known through a secondary source, an institution's statement against its own interest, disagreeing secondary counts, and a body of sources that all trace back to one historian ('an authority' and 'a single point of failure').",
    courseSlugs: ["two-racetracks"],
    lessons: [
      "2 · The Gold and Glory Sweepstakes",
      "3 · The drivers, and the eighty years",
      "10 · Testing the claim: was there a written rule?",
    ],
  },
  {
    id: "indiana.racetracks-multiple-causes",
    claim:
      "Treats exclusion from the Indianapolis 500 as several separate gates (license, entry approval, membership, venue, capital), any one of which suffices, and analyzes the 42 years between licensing opening in 1949 and the first Black starter in 1991 through four possible causes it declines to rank.",
    courseSlugs: ["two-racetracks"],
    lessons: [
      "9 · Instrument two: the gates a driver has to pass",
      "12 · What actually opened the gate, and what replaced it",
    ],
  },
  {
    id: "indiana.racetracks-sourced-narrative",
    claim:
      "Assigns a 900 to 1,300 word source-checked narrative about one Indiana race or one refusal, such as the 1931 Gold and Glory Sweepstakes, with a planning table that labels what kind of source each item is.",
    courseSlugs: ["two-racetracks"],
    lessons: ["19 · Your assignment: write one race, or one refusal"],
  },

  // Mudsock: How a Rivalry Marks a Boundary
  {
    id: "indiana.mudsock-tax-services",
    claim:
      "Names the services a Hamilton County household gains for a new municipal levy on annexation (stormwater management, road repair and snow removal, Fishers police patrol) and shows where school referendum dollars and state tuition support go.",
    courseSlugs: ["mudsock-how-a-rivalry-marks-a-boundary"],
    lessons: [
      "9 · Instrument two: annexation, and the waiver almost nobody reads",
      "11 · Instrument four: the tax base, the caps, and who actually pays",
    ],
  },
  {
    id: "indiana.mudsock-tax-cap-amendment",
    claim:
      "Teaches Indiana's constitutional amendment procedure through the property-tax-cap amendment: passed by the General Assembly in 2008, passed again by a separately elected General Assembly in 2010, and ratified by the voters in November 2010.",
    courseSlugs: ["mudsock-how-a-rivalry-marks-a-boundary"],
    lessons: ["11 · Instrument four: the tax base, the caps, and who actually pays"],
  },
  {
    id: "indiana.mudsock-sources",
    claim:
      "Has the learner keep conflicting accounts apart instead of averaging them (three accounts of the 1881 Battle of Mudsock, two census publishers' counts), flag a history that rests only on secondary sources, and read official 2012 election returns as a primary source.",
    courseSlugs: ["mudsock-how-a-rivalry-marks-a-boundary"],
    lessons: [
      "1 · Mudsock: a nickname, a crossroads, and what a name proves",
      "2 · Reading a county's growth out of the census",
      "3 · Two high schools in one city, and why the rivalry has a name",
      "8 · Instrument one: incorporation, and choosing your own government",
    ],
  },

  // The President's House (Benjamin Harrison)
  {
    id: "indiana.harrison-presidency",
    claim:
      "Analyzes Benjamin Harrison's 1888 election (an Electoral College win while losing the popular vote, and the 'blocks of five' circular), his approach to the office on voting rights (recommend, lobby, appoint), and his failure to move his own party's Congress on the 1890 federal elections bill, with party politics and public opinion running through each.",
    courseSlugs: ["the-presidents-house"],
    lessons: [
      "3 · How he got the office, and why that complicates the story",
      "8 · What a president can and cannot do",
      "10 · How a bill dies, which is almost never by losing a vote",
      "11 · The trade that may or may not have happened",
      "12 · The record: his own words, and the parts that do not fit",
    ],
  },
  {
    id: "indiana.harrison-civil-rights-and-immigration-record",
    claim:
      "Assesses Benjamin Harrison's civil-rights record (his messages on the ballot from 1889 to 1892, lobbying for the elections and Blair bills, his appointments, his 1892 call for anti-lynching legislation) and one immigration act he signed, the Geary Act's certificate requirement for Chinese residents.",
    courseSlugs: ["the-presidents-house"],
    lessons: [
      "8 · What a president can and cannot do",
      "12 · The record: his own words, and the parts that do not fit",
    ],
  },
  {
    id: "indiana.harrison-compromise-of-1890",
    claim:
      "Separates the established record of January 22, 1891 (the 35 to 34 vote to set the elections bill aside) from the contested 'Compromise of 1890' interpretation, weighs four historians' readings of it, and says what evidence would settle it.",
    courseSlugs: ["the-presidents-house"],
    lessons: ["11 · The trade that may or may not have happened"],
  },

  // Fort Harrison: The Federal Footprint
  {
    id: "indiana.fort-harrison-sources",
    claim:
      "Has the learner read the post's primary record (HABS documentation, the 1993 National Register nomination, a 1938 company newsletter, Library of Congress photographs) and treat its limits as evidence: sources that disagree on acreage and dates, a factual error in a federal nomination, and preservation documents that are silent on race.",
    courseSlugs: ["fort-harrison-the-federal-footprint"],
    lessons: [
      "1 · Why a post here: an arsenal, an objection, and a purchase",
      "2 · What the post did in two wars",
      "3 · Segregation on this post: what the record shows, and what it does not",
      "11 · Instrument four: who decided the afterlife of the ground",
    ],
  },
  {
    id: "indiana.fort-harrison-federalism",
    claim:
      "Teaches federalism through a federal post inside Indiana: the Enclave Clause, McCulloch v. Maryland's rule that a state cannot tax a federal instrumentality, and what changed when the federal ground passed to state and local owners.",
    courseSlugs: ["fort-harrison-the-federal-footprint"],
    lessons: [
      "8 · Instrument one: land the county cannot tax and does not govern",
      "11 · Instrument four: who decided the afterlife of the ground",
    ],
  },
  {
    id: "indiana.fort-harrison-two-wars",
    claim:
      "Describes what Fort Benjamin Harrison did in both world wars: the 1917 officer training camps and the Eli Lilly-funded Base Hospital 32 staffed by local doctors and nurses in World War I, and in World War II the post's induction and reception center and its prisoner-of-war camp.",
    courseSlugs: ["fort-harrison-the-federal-footprint"],
    lessons: ["2 · What the post did in two wars"],
  },

  // REST-01 · Fox Lake: Indiana's Lake of Its Own
  {
    id: "indiana.fox-lake-conflicting-records",
    claim:
      "Has the learner compare two National Register nominations, a state survey, a state marker and the NPS theme study, name more than a dozen conflicts between them (the plat year, the lake's size, the end of the period of significance), and follow a procedure for conflicting sources; it says plainly which primary sources it knows only as the nominations quote them.",
    courseSlugs: ["fox-lake-indianas-lake-of-its-own"],
    lessons: [
      "4 · 1926 to 1932: three dates for three events, and a plat that has two",
      "12 · The Green Book as a listing, not a guarantee",
      "14 · Reading a nomination that disagrees with itself",
      "21 · What this course cut, and the sources nobody has opened",
    ],
  },
  {
    id: "indiana.fox-lake-entrepreneurs",
    claim:
      "Identifies the Black business people who built Fox Lake as a community and what each built or ran: Carl Wilson Sr. of Fort Wayne and his cottages, contractor John A. Roberts, the hotel run by Mary Frances Fleming and Mabel Van Cleave, the Flemings' Mar-Fran motel, and the Pryors' inn.",
    courseSlugs: ["fox-lake-indianas-lake-of-its-own"],
    lessons: [
      "4 · 1926 to 1932: three dates for three events, and a plat that has two",
      "5 · Who came, and what they did there",
      "9 · Who built it, who ran it, and who owned it",
    ],
  },
  {
    id: "indiana.fox-lake-sourced-narrative",
    claim:
      "Assigns an 800 to 1,200 word nonfiction narrative about one Fox Lake cottage, owner, decision or source conflict, built on one named document, with every factual sentence checkable.",
    courseSlugs: ["fox-lake-indianas-lake-of-its-own"],
    lessons: ["20 · Your assignment: one cottage, one owner, one document"],
  },

  // The Ohio and the Line (river expedition series)
  {
    id: "indiana.ohio-underground-railroad",
    claim:
      "Teaches the Ohio River as the legal line between free Indiana and slave-state Kentucky, and the Underground Railroad networks Black activists George DeBaptiste and Elijah Anderson organized from Madison, Indiana, with people on both banks and the greatest risk on those escaping and their Black helpers.",
    courseSlugs: ["river-the-ohio-and-the-line"],
    lessons: ["1 · A river that was a legal line", "2 · The people on the northern bank"],
  },

  // Monodrama I: Writing the Solo Piece (Storytelling series, STORY-PER1), rebuilt 2026-12-26. The first course mapped
  // per lesson (rubric D6): lessonSlugs is the evidence, lessons is the same list for a reader.
  {
    id: "storytelling.solo-narrative-writing",
    claim:
      "Has students write a complete solo narrative for the stage: a defined listener, a sequence built toward a turn, moments scened rather than summarized, place and time built from named details, and an ending that follows from the change, scored on a rubric.",
    courseSlugs: ["monodrama-writing"],
    lessons: [
      "6 · Who is the audience to your speaker?",
      "8 · Building a world with no set",
      "9 · Scene, summary, and the reliability problem",
      "11 · Four structures that hold a solo piece up",
      "12 · Endings, and how long a solo piece runs",
      "16 · Capstone: a performable draft",
    ],
    lessonSlugs: {
      "monodrama-writing": [
        "mono-who-is-the-audience",
        "mono-place-and-time",
        "mono-scene-and-summary",
        "mono-structures",
        "mono-endings",
        "mono-capstone",
      ],
    },
  },
  {
    id: "storytelling.solo-revision",
    claim:
      "Teaches revision as five ordered passes (the change, the address, scene and summary, explaining, sentences), two reader questions set beside Liz Lerman's Critical Response Process, and a revision record that names a real cut.",
    courseSlugs: ["monodrama-writing"],
    lessons: ["13 · Revision: the five passes", "14 · Drill: diagnose the draft", "16 · Capstone: a performable draft"],
    lessonSlugs: { "monodrama-writing": ["mono-revision", "mono-drill", "mono-capstone"] },
  },
  {
    id: "storytelling.structure-choices",
    claim:
      "Analyzes how a playwright's structural choices (the kind of solo piece, where the turn falls, which of four structures carries it, and how it ends) shape a play's meaning, using Aristotle, Archer and four modern and two public-domain solo pieces.",
    courseSlugs: ["monodrama-writing"],
    lessons: [
      "2 · The six words this whole series uses",
      "3 · Four kinds of solo piece, and what each one buys",
      "11 · Four structures that hold a solo piece up",
      "12 · Endings, and how long a solo piece runs",
    ],
    lessonSlugs: {
      "monodrama-writing": ["mono-the-six-terms", "mono-the-forms", "mono-structures", "mono-endings"],
    },
  },
  {
    id: "storytelling.stated-versus-meant",
    claim:
      "Has students cite page and line evidence from two complete texts to separate what a speaker says from what the text shows, including where the text leaves the question open (the Duke's \"skill / In speech\", Mme. X.'s claim to be \"the stronger one\").",
    courseSlugs: ["monodrama-writing"],
    lessons: ["4 · Read two whole solo pieces", "9 · Scene, summary, and the reliability problem"],
    lessonSlugs: { "monodrama-writing": ["mono-read-two-pieces", "mono-scene-and-summary"] },
  },
  {
    id: "storytelling.language-time-and-place",
    claim:
      "Teaches how a writer evokes a place and a time with words alone on an empty stage: the single named detail, the body as the set, and transitions by language with one consistent signal.",
    courseSlugs: ["monodrama-writing"],
    lessons: ["8 · Building a world with no set"],
    lessonSlugs: { "monodrama-writing": ["mono-place-and-time"] },
  },
];

const byId = new Map(COURSE_CLAIMS.map((c) => [c.id, c]));

/** Look up a claim; throwing on a bad id makes a typo'd reference fail loudly at load time. */
export function getClaim(id: string): CourseClaim {
  const c = byId.get(id);
  if (!c) throw new Error(`standards: unknown course claim "${id}"`);
  return c;
}

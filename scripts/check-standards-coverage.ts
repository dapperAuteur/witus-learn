import { allSeedEntries, loadCourse } from "./lib/seed-registry";
import { ALIGNMENTS, COURSE_CLAIMS, allAlignedCourseSlugs } from "../src/lib/standards/index";
import { PER_LESSON_STANDARDS_BASELINE } from "./lib/per-lesson-standards-baseline";
import { lessonSlugErrors, perLessonStatus } from "./lib/standards-per-lesson";

/**
 * Guard: every registered course must either carry a standards alignment or be explicitly excused.
 *
 *   pnpm check:standards              # exit 1 if a NEW course has neither, or misses the per-lesson rule
 *   pnpm check:standards --list       # show the backlog and the excused list
 *   pnpm check:standards --per-lesson # which aligned courses are mapped per lesson, partly, or at course level
 *
 * WHY THIS EXISTS
 * Standards coverage is the thing educators actually shop on, and it rots silently: courses get
 * added weekly, the jurisdiction files are mapped in batches, and nothing connects the two. A
 * measurement on 2026-07-24 found 35 of 89 registered courses with no alignment at all, including
 * every course in the route series, which had just been built. Nothing failed, because nothing was
 * checking.
 *
 * HOW IT WORKS: a RATCHET, not a wall.
 * The 35 already-unaligned courses are listed in BACKLOG below with the reason each is unmapped.
 * They do not fail the build, because failing 35 existing courses would just get the check disabled.
 * What DOES fail is a course that is registered later and appears in neither list. That makes the
 * decision explicit at the moment a course ships: map it, or say in one line why it is out of scope.
 *
 * To clear an entry: map the course in src/lib/standards/ (add or extend a claim in claims.ts and
 * reference it from the jurisdiction files), then delete its line here. The list shrinking is the
 * progress bar.
 *
 * PER LESSON (rubric v1.7 gate D6, 2026-11-16). The IMS review of the Speedway course asked for
 * specific, numbered standards per lesson, and a claim's prose `lessons` list cannot be checked
 * against a lesson. So a claim may now carry `lessonSlugs` (course slug to the lesson slugs that teach
 * it, src/lib/standards/types.ts). Three rules, on top of the ones above:
 *   1. every `lessonSlugs` entry must name one of the claim's courses and a lesson that course has
 *      (checked for every course readable on this machine);
 *   2. an aligned course NOT in scripts/lib/per-lesson-standards-baseline.ts (the catalog as it stood
 *      on 2026-11-16) must be mapped per lesson: every claim it is on names its lessons;
 *   3. a baseline course that becomes fully per-lesson fails until its line is deleted there, so that
 *      list only shrinks.
 */

/** Courses with no academic-standards mapping, and why. Shrink this list; never grow it casually.
 *
 * The route series, labor series, precolonial/contested-history courses, the positive track, the
 * culture histories, and state-civics-dc were mapped on 2026-07-24 to the Common Core Reading- and
 * Writing-in-History-and-Social-Studies strands (RH.11-12.8, RH.11-12.9, WHST.11-12.7/8). Common
 * Core ELA was adopted by ~41 states plus DC; 15 of those jurisdictions are transcribed in this
 * repo so far, so that is how many surface today. Those literacy strands are the genuine fit for a
 * catalog whose defining rule is cited, source-critical, multi-source history with a research
 * capstone — see the three `catalog.*` claims in src/lib/standards/claims.ts. Content-standard
 * mappings (economics, US/world history, geography, civics) remain worthwhile follow-up work, but
 * the courses are no longer unaligned. */
const BACKLOG: Record<string, string> = {
  // The six "Using Learn.WitUS" (USING) paths, BAM 2026-09-22. No K-12 or professional standard
  // covers operating one vendor's software: the literacy strands this catalog maps to are about
  // reading sources critically, and a path that teaches where the Publish button is makes no claim
  // a school shops on. They are onboarding for this product, and the certificate says only that the
  // person finished it. If ISTE Standards for Educators are ever transcribed here, the two teacher
  // paths are the candidates worth revisiting; the learner, parent, cohort and admin paths are not.
  "using-learn-learner": "Using Learn.WitUS path: product onboarding, no academic standard applies (BAM, 2026-09-22).",
  "using-learn-parent": "Using Learn.WitUS path: product onboarding, no academic standard applies (BAM, 2026-09-22).",
  "using-learn-build-a-course": "Using Learn.WitUS path: product onboarding, no academic standard applies; revisit if ISTE for Educators is transcribed (BAM, 2026-09-22).",
  "using-learn-run-your-course": "Using Learn.WitUS path: product onboarding, no academic standard applies; revisit if ISTE for Educators is transcribed (BAM, 2026-09-22).",
  "using-learn-cohorts": "Using Learn.WitUS path: product onboarding, no academic standard applies (BAM, 2026-09-22).",
  "using-learn-run-your-school": "Using Learn.WitUS path: product onboarding, no academic standard applies (BAM, 2026-09-22).",
  // The seven "Work.WitUS guides" (WORK), 2026-11-01: help tutorials for one ecosystem app, moved here
  // from its old Academy tables. Same reasoning as the USING paths above: they teach where a screen's
  // controls are, which no academic standard covers.
  "work-witus-contractor-guide": "Work.WitUS guide: product onboarding for an ecosystem app, no academic standard applies (contractor-os task 25, 2026-11-01).",
  "work-witus-crewops-guide": "Work.WitUS guide: product onboarding for an ecosystem app, no academic standard applies (contractor-os task 25, 2026-11-01).",
  "work-witus-finance": "Work.WitUS guide: product onboarding for an ecosystem app, no academic standard applies (contractor-os task 25, 2026-11-01).",
  "work-witus-equipment": "Work.WitUS guide: product onboarding for an ecosystem app, no academic standard applies (contractor-os task 25, 2026-11-01).",
  "work-witus-data-hub": "Work.WitUS guide: product onboarding for an ecosystem app, no academic standard applies (contractor-os task 25, 2026-11-01).",
  "work-witus-settings-and-billing": "Work.WitUS guide: product onboarding for an ecosystem app, no academic standard applies (contractor-os task 25, 2026-11-01).",
  "work-witus-blog": "Work.WitUS guide: product onboarding for an ecosystem app, no academic standard applies (contractor-os task 25, 2026-11-01).",

  "education-leadership-doctoral-rigor":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "know-your-rights-at-work":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "how-to-create-a-course":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-literacy":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-l2-detecting-ai":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-l3-ethics":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-l4-privacy-security":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-l5-researching":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "learning-how-to-learn":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "research-as-a-job":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "search-craft":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "archives-and-finding-aids":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "tracing-a-person-through-records":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "fact-checking-as-a-discipline":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "rights-permissions-and-clearances":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "documents-against-people":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "the-research-file":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "researcher-capstone":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "genealogy-for-yourself-and-your-community":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "cybersecurity-get-the-job":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "building-with-ai":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-l1-advanced-prompting":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-b1-prompt-engineering":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-b2-agents-automations":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-b3-rag":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-b4-fine-tuning":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-b5-deploying-evaluating":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-b6-ai-product-capstone":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "us-passport":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "travel-visas-101":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "international-travel-basics":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "flying-coming-home":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "moving-abroad-101":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "taxes-americans-abroad":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "banking-abroad":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "healthcare-abroad":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "retiring-abroad":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "studying-abroad":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "dual-citizenship":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "shipping-logistics-abroad":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "chess":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "faa-part-107":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "nasm-cpt":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "nasm-ces":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "nasm-cnc":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ecs-foundations":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ecs-fitness":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ecs-nutrition":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "blind-and-low-vision-america":
    "PRIVATE, unmapped on purpose, on the same terms as deaf-america below. Braille history, US disability law and the copyright material genuinely touch US-history, civics and ELA standards, but the course is held private until a blind co-author or reviewer reads it, and claiming standards for a course no educator can see would be a claim about content that may still change. Map it at the public flip.",
  "deaf-america":
    "PRIVATE, unmapped on purpose. Deaf history, linguistics and law genuinely touch US-history and language standards, but the course is held private until a Deaf co-author reviews it, and claiming standards for a course no educator can see would be a claim about content that may still change. Map it at the public flip.",
  "writing-poems-and-songs":
    "UNMAPPED, and this one is a genuine candidate rather than a permanent excuse. Poetry, figurative language, sound devices and structure all appear in ELA standards, so unlike the vocational entries below this course could carry a real alignment. Not claimed yet because the mapping work has not been done, and a claim an educator can check must be done properly or not at all.",
  // The four Neuromatch companion courses (plans/74). PRIVATE study courses at university level:
  // BAM is working through them for his own knowledge, not teaching them to anyone. Standards are
  // a promise made to educators shopping a public catalog, and there is no educator here to make it
  // to. Map them at the public flip if there ever is one.
  "computational-neuroscience-foundations":
    "PRIVATE university-level study course. No K-12 standard describes it and no educator can see it. Revisit only at a public flip.",
  "deep-learning-foundations":
    "PRIVATE university-level study course. No K-12 standard describes it and no educator can see it. Revisit only at a public flip.",
  "computational-behaviour-foundations":
    "PRIVATE university-level study course. No K-12 standard describes it and no educator can see it. Revisit only at a public flip.",
  "computational-climate-tools-foundations":
    "PRIVATE university-level study course. Earth and space science standards DO touch climate, so this is the likeliest of the four to carry a real alignment one day, but not while it is private.",
  "who-made-the-record":
    "UNMAPPED, and a genuine candidate rather than an excuse. Primary-source analysis, historical argument and visual-arts analysis all appear in ELA and arts standards. Not claimed until the mapping is done properly.",
  "who-owns-the-steps":
    "UNMAPPED, and a genuine candidate. The spine is statutory history, which sits close to civics and US-history standards on how law changes what counts as property. Not claimed until the mapping is done properly.",
  "the-paper-and-the-prize":
    "UNMAPPED, and a genuine candidate. Genetics, experimental method and evaluating sources against claims all appear in science and ELA standards. Not claimed until the mapping is done properly.",
  "who-built-the-blood-bank":
    "PRIVATE until vetted, no series code. A primary-source history course (sourcing, corroboration, chronology, claim against evidence), so a genuine candidate for US-history and ELA standards, mapped at the public flip rather than claimed for a course no educator can see.",
  "the-mark-and-the-star":
    "PRIVATE, no series code. Walking a provenance line, counting an author's own claims against later summaries, separating assertion from reservation from suspicion, and reading a page image against a transcription: a strong ELA and history candidate, to be MAPPED at the public flip rather than claimed now.",
  "whose-names-the-payroll-kept":
    "PRIVATE, no series code. Reading a ruled manuscript column by column, a repeatable two-document check, catching a silent ellipsis in a quotation, and taking a famous number back to its arithmetic: a strong US-history and ELA candidate, to be MAPPED at the public flip rather than claimed now.",
  "painted-in-court":
    "PRIVATE, no series code. Three of four sections teach how a federal appeal works from a primary document (standards of review, preservation and waiver, finality versus precedent, what an unpublished disposition is): a strong civics and ELA candidate, to be MAPPED at the public flip rather than claimed now.",
  "the-partner-and-the-prize":
    "PRIVATE study, no series code. A document-analysis history course (reading an institutional record, claim against evidence, corroboration), so a genuine candidate for US-history and ELA standards, mapped at the public flip rather than claimed for a course no educator can see.",
  "notes-made-by-mr-george-hunt":
    "PRIVATE until a Kwakwaka'wakw reviewer has read it, no series code. A primary-source history course (title pages, catalogue records, archival provenance), so a real candidate for US-history and ELA standards, mapped at the public flip rather than claimed for a course no educator can see.",
  "who-may-teach":
    "PRIVATE study, no series code. A primary-source history course built on printed course catalogues (transcription, corroboration, correcting a popular account), so a real candidate for US-history and ELA standards and for the mathematics it names; mapped at the public flip rather than claimed for a course no educator can see.",
  "what-the-citation-records":
    "PRIVATE study, no series code. Sourcing, corroboration and claim-against-evidence, plus quantitative reasoning about counts and the rules behind them, so a real candidate for ELA and mathematics standards; mapped at the public flip rather than claimed for a course no educator can see.",
  "the-author-line-and-the-finding":
    "PRIVATE, no series code. Reading an institutional finding against an interested party's published rebuttal, plus the cell-biology fact the finding rests on: a real candidate for science and ELA standards, to be MAPPED at the public flip rather than claimed now.",
  "who-gets-nominated":
    "PRIVATE, no series code. Source criticism end to end (counting an archive, reading a ceremony record, refusing a quotation that cannot be traced), plus the physics the experiment turned on: a real candidate for ELA and science standards, to be MAPPED at the public flip rather than claimed now.",
  "whose-name-is-on-the-score":
    "PRIVATE study, no series code. A primary-source history course on a registration record and a statute (reading a document, corroboration, what a record does and does not settle), so a real candidate for US-history and ELA standards; mapped at the public flip rather than claimed for a course no educator can see.",
  "who-the-rule-leaves-out":
    "PRIVATE, no series code. Three instruments (an employer practice, a statute, a public register) read against each other, plus a lesson on how a claim drifts across four retellings: a real candidate for ELA and US-history standards, to be MAPPED at the public flip rather than claimed now.",
  "who-were-the-computers":
    "PRIVATE study, no series code. Source criticism end to end (attribution versus assertion, caption reading, an absence test, a date that does not check out), so a strong candidate for ELA and US-history standards; mapped at the public flip rather than claimed for a course no educator can see.",
  "how-the-trades-work":
    "PRIVATE study, no series code. Career pathways and credentials, reading a federal regulation and a local ordinance against each other: a genuine CTE and civics candidate, to be MAPPED at the public flip rather than claimed now. Do not widen an existing claim to fit it.",
  "read-the-plan-and-the-code":
    "PRIVATE study, no series code. Reading a technical drawing, a specification and an administrative rule, plus scale and dimension arithmetic: a real candidate for CTE, mathematics and civics standards, to be MAPPED at the public flip rather than claimed now.",
  "keeping-a-house":
    "PRIVATE until vetted, no series code. Reading federal hazard guidance and a regulation, risk comparison with stated denominators, and deciding when an amateur must stop: a real candidate for science, health and civics standards, to be MAPPED at the public flip rather than claimed now.",
  "how-a-house-stands-up":
    "PRIVATE, no series code. MAPPING PENDING, not a permanent excuse: load paths, material properties and reading a wall section are physics and technical reading, so it belongs in src/lib/standards/ once someone with building experience has checked the course.",
  "soul-train-the-business":
    "PRIVATE until vetted, no series code. Primary-source business history: reading trade press, a court opinion and a memoir against each other, plus ownership, financing and market-share arithmetic. A real candidate for economics, ELA and US-history standards, to be MAPPED at the public flip rather than claimed now.",
  "construction-safety":
    "PRIVATE study support, not published. Built from 29 CFR 1926 rather than a curriculum, and held for BAM alone while he takes a construction course elsewhere. No educator can see it, so there is nobody to make a standards promise to.",
  "construction-math":
    "PRIVATE study support, not published. The mathematics genuinely maps to middle-grades measurement and geometry standards, so this is a real candidate IF it is ever made public. It is not, so no claim is made.",
  "ecs-neuroscience":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "bvc-taster-coffee":
    "Adult club course, rebuilt 2026-12-17 on its approved sources and held until its read-through and vetting. Not yet analysed, and the rebuild brief claims no K-12 standard. Candidates if it is ever mapped: lesson 14 (strength and extraction as two measured quantities, read off the Golden Cup window) and lesson 15 (the percent-water arithmetic) for a ratio-and-percent standard; each would be checked against what the lessons teach before it is claimed.",
  "bvc-taster-chocolate":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "speedway":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "intro-robotics-steam":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "young-makers-ai":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-for-entrepreneurs":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-y1-train-your-model":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-y2-robotics-ai":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-y3-creative-ai":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-y4-science-fair-capstone":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-e1-marketing":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-e2-operations":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-e3-customer-research":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-e4-product-service":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  "ai-e5-finance-analytics-capstone":
    "Invisible to this guard until 2026-08-27: the old regex matched only single-line seed entries, so this course was never counted. Not yet analysed for standards; listed so the gap is visible and ratcheted rather than silently uncounted.",
  // Genuinely out of scope: practical/vocational skills with no academic standard to claim.
  // These are permanent, not backlog.
  "knot-tying": "OUT OF SCOPE, practical skill, no academic standard claimed",
  "stage-and-broadcast-rigging": "UNMAPPED for now: a career-craft course; a CTE (arts, A/V technology) framework or NGSS forces would be the candidates",
  "sound-craft": "UNMAPPED for now: a career-craft course; NGSS waves (PS4) is the candidate once the lessons are written",
  "light-on-set": "UNMAPPED for now: a career-craft course; NGSS waves and light (PS4) is the candidate once the lessons are written",
  "cinema-look-camera-rig": "UNMAPPED for now: a career-craft course (CREW-04), all eight sections written 2026-10-22; NGSS waves and light (PS4) for depth of field and wireless transmission, or a CTE A/V technology framework, are the candidates to map next",
  "cables-and-connectors": "UNMAPPED for now: a career-craft course (CREW-00), all nine sections written 2026-10-26; NGSS waves and electromagnetic radiation (PS4) or a CTE A/V technology framework are the candidates to map next",
  "sideline-systems": "UNMAPPED for now: a career-craft course (CREW-07), all seven sections written 2026-10-26; a CTE A/V technology or information technology framework is the candidate to map next; its medical-review section teaches no health standard, by design",
  "the-show-crew": "UNMAPPED for now: a career-craft course (CREW-08), all nine sections written 2026-10-26; a CTE arts, A/V technology and communications framework is the candidate mapping",
  "arena-transmission": "UNMAPPED for now: a career-craft course (CREW-05), all seven sections written; a CTE information technology or A/V technology framework (networking) is the candidate mapping, not yet analysed",
  "renting-out-production-gear": "UNMAPPED for now: a career-craft business course; a CTE framework (business management, or arts, A/V technology and communications) or a personal-finance standard is the candidate, not yet searched",
  "raising-animals-for-yarn": "OUT OF SCOPE, practical husbandry, no academic standard claimed (BAM's brief of 2026-10-06, like knot-tying)",
  "making-string": "OUT OF SCOPE, practical skill, no academic standard claimed (like knot-tying)",
  "crochet": "UNMAPPED by BAM's decision of 2026-10-06: a practical skill; the hyperbolic-geometry lesson is not claimed",
  "off-grid-survival": "OUT OF SCOPE, practical skill, no academic standard claimed",
  "broadcasting-break-in": "OUT OF SCOPE, vocational, no academic standard claimed",
  "voice-acting": "OUT OF SCOPE, vocational, no academic standard claimed",
  // Deliberately excused rather than mapped, 2026-08-22. A theatre-arts alignment looks tempting
  // (script analysis and character work sit in every state's arts standards), but this course is
  // built for adults entering a trade: it teaches the shot-size vocabulary of a working set,
  // self-tape technique, union protections, and casting, none of which any K-12 arts standard
  // claims. Mapping it would mean asserting a standard the course does not actually teach, which
  // the rule says is worse than claiming none.
  acting: "OUT OF SCOPE, vocational, no academic standard claimed",
  // Pre-registered. This one is seeded from scripts/seed-sommelier.ts rather than
  // scripts/seed-courses.ts, so `registered` below does not currently see it and the entry is
  // inert. It is written here anyway because this is where the next author looks for the
  // standards decision on a course, and because it goes live automatically if the BVC Sommelier
  // series is ever registered in the file this check scans.
  "bvc-taster-wine": "OUT OF SCOPE, vocational and 21+, no K-12 academic standard claimed",
  "bvc-taster-how-to-taste":
    "Adult sensory-method course, all six modules written 2026-12-17, held until its read-through and vetting. Not yet analysed, and the brief claims no K-12 standard. Candidates if it is ever mapped: lessons 2 and 3 (taste receptors, smell by two routes, the tongue-map history) for a middle-school life-science standard on sensory receptors, and lesson 10 (the triangle test judged against chance) for a statistics standard on chance and simulation; each would be checked against what the lessons teach before it is claimed.",
  // WELL program (plans/67): adult professional education, PRIVATE owner-only study courses.
  // Seeded from scripts/seed-well.ts, so `registered` below does not see them and these entries
  // are inert; written here because this is where the next author looks for the standards
  // decision. Revisit at the public flip.
  "well-orientation-scope": "OUT OF SCOPE, adult professional education, private owner-only (plans/67)",
  "well-coaching-psychology": "OUT OF SCOPE, adult professional education, private owner-only (plans/67)",
  "well-coaching-movement": "OUT OF SCOPE, adult professional education, private owner-only (plans/67)",
  "well-coaching-nutrition": "OUT OF SCOPE, adult professional education, private owner-only (plans/67)",
  "well-recovery-stress": "OUT OF SCOPE, adult professional education, private owner-only (plans/67)",
  "well-sleep": "OUT OF SCOPE, adult professional education, private owner-only (plans/67)",
  "well-mental-wellbeing": "OUT OF SCOPE, adult professional education, private owner-only (plans/67)",
  "well-movement-longevity": "OUT OF SCOPE, adult professional education, private owner-only (plans/67)",
  "well-context-equity": "OUT OF SCOPE, adult professional education, private owner-only (plans/67)",
  "well-centenarian-capstone": "OUT OF SCOPE, adult professional education, private owner-only (plans/67)",
  // Adult professional/consumer education. Like the sommelier entry above, this one is currently
  // INERT: `registered` below only matches the shorthand `{ slug: "..." }` form, and this course is
  // registered through a seedAuthoredCourse call, so the guard never sees it. Written down anyway
  // because this is where the next author looks for the decision.
  //
  // Worth revisiting rather than treating as permanent: the course is source-critical research with
  // statutory citation and a research capstone, which is the same profile that earned the catalog's
  // history courses their Common Core literacy mappings (RH.11-12.8, WHST.11-12.7/8). It is excused
  // for now on audience, not on rigour.
  "surplus-funds-basics": "OUT OF SCOPE for now, adult professional education. Revisit for the literacy strands",
  // Monodrama I. Inert for the same reason as the two above (registered via seedAuthoredCourse, not
  // the shorthand form this guard scans). Flagged as a GENUINE mapping candidate rather than an
  // exemption: a course whose capstone is a written narrative draft with structural revision is a
  // direct fit for the Common Core ELA writing strands (W.11-12.3 narrative writing, W.11-12.5
  // revision), which is a closer fit than most of what the catalog has already mapped.
  "monodrama-writing": "MAP THIS, not excused. Narrative-writing course, fits the ELA writing strands",
  "monodrama-performing": "MAP THIS, not excused. Performance craft; check the arts standards rather than ELA",
  "short-form-drama": "MAP THIS, not excused. Dramatic writing, fits the ELA writing strands",
  // The strongest mapping candidate in the Storytelling group: civics content (how local government
  // works, open-meetings law) plus source-critical writing and a research capstone. Fits both the
  // civics standards and the literacy strands the catalog already uses.
  "civic-documentation": "MAP THIS, not excused. Civics plus literacy; the best fit in this group",
  "how-stories-work": "MAP THIS, not excused. Narrative craft across media; ELA reading and writing strands",
  "news-storytelling": "MAP THIS, not excused. Media literacy plus ELA informational writing and sourcing",
  documentary: "MAP THIS, not excused. Media literacy, research ethics, ELA argument-from-evidence",
  "oral-history": "MAP THIS, not excused. ELA speaking/listening plus social-studies historical inquiry",
  "digital-social-storytelling": "MAP THIS, not excused. Media literacy plus ELA production and distribution of writing",
  mockumentary: "MAP THIS, not excused. Media literacy: evaluating credibility of media claims",
  // Reporter track (plans/68). BAM decided the standards question on 2026-08-11: NONE for now,
  // because this is a professional track aimed at working and aspiring reporters rather than at the
  // K-12 standards audience. Currently INERT for the same reason as the sommelier and WELL entries
  // above: these are registered through seedAuthoredCourse calls, which `registered` below does not
  // match. Written down anyway because this is where the next author looks for the decision.
  //
  // Revisit if the track is ever sold to schools. REPORT-02 (reading somebody else's report) is the
  // strongest candidate, since it is the same source-critical numeracy that earned SCI-01 its
  // Common Core statistics claims.
  "reporter-what-a-beat-is": "OUT OF SCOPE for now, professional track for working reporters (plans/68)",
  "reporter-public-records": "OUT OF SCOPE for now, professional track for working reporters (plans/68)",
  // The strongest future mapping candidate in the track: same source-critical numeracy that earned
  // SCI-01 its Common Core statistics claims. Excused on audience, not on rigour.
  "reporter-reading-a-report": "OUT OF SCOPE for now, professional track for working reporters (plans/68). MAP THIS if the track is ever sold to schools",
  "reporter-interviewing": "OUT OF SCOPE for now, professional track for working reporters (plans/68)",
  "reporter-verification-on-deadline": "OUT OF SCOPE for now, professional track for working reporters (plans/68)",
  "reporter-media-law": "OUT OF SCOPE for now, professional track for working reporters (plans/68)",
  "reporter-solutions-journalism": "OUT OF SCOPE for now, professional track for working reporters (plans/68)",
  "reporter-pitch-and-shapes": "OUT OF SCOPE for now, professional track for working reporters (plans/68)",
  "reporter-capstone": "OUT OF SCOPE for now, professional track for working reporters (plans/68)",
  // FIRM-01, the first course of How a Firm Works (brief cloud-briefs/firm-01/00-approved-brief.md, section 3).
  "read-the-statements": "OUT OF SCOPE for now: adult and post-secondary business education. State business standards sit in career and technical education frameworks this repo has not transcribed, and the Subject union has no CTE shelf. Revisit as a project, not as a per-course fix (BAM, 2026-10-23).",
};

// WAS A REGEX OVER scripts/seed-courses.ts, AND IT WAS SILENTLY WRONG. The pattern required a `{`
// immediately before `slug:`, so it only matched entries written on one line. Every entry spread
// across several lines was invisible: 87 of the 225 slugs in that one file, including
// us-constitution-101, us-civics-101 and voting-elections-101. The ratchet therefore reported a
// coverage fraction whose DENOMINATOR was not the catalog, and a course it could not see could never
// be reported as unaligned. It also read only seed-courses.ts, so the other seed scripts were out of
// scope entirely.
//
// scripts/lib/seed-registry.ts already parses every `seedAuthoredCourse` call across every seed
// script properly. Using it takes the guard from 138 slugs to 261.
const registered = [...new Set(allSeedEntries().map((e) => e.slug))];
const aligned = new Set(allAlignedCourseSlugs());

const unaligned = registered.filter((s) => !aligned.has(s));
const newlyUnaligned = unaligned.filter((s) => !(s in BACKLOG));
const staleBacklog = Object.keys(BACKLOG).filter((s) => aligned.has(s));

async function main(): Promise<number> {
  if (process.argv.includes("--list")) {
    console.log(`  aligned: ${registered.length - unaligned.length} of ${registered.length}`);
    console.log(`  backlog (unmapped, known): ${unaligned.length - newlyUnaligned.length}`);
    for (const s of unaligned.filter((x) => x in BACKLOG)) console.log(`    ${s}  (${BACKLOG[s]})`);
  }

  console.log(
    `Standards coverage: ${registered.length - unaligned.length}/${registered.length} courses aligned, ` +
      `${unaligned.length} unmapped (${newlyUnaligned.length} unaccounted for).`,
  );

  if (staleBacklog.length > 0) {
    console.log(
      `\nGood news: ${staleBacklog.length} course(s) in BACKLOG now have alignments. Delete them from the list:`,
    );
    for (const s of staleBacklog) console.log(`  ${s}`);
  }

  let failed = false;
  if (newlyUnaligned.length > 0) {
    failed = true;
    console.error("\nThese registered courses have NO standards alignment and are not in the backlog list:");
    for (const s of newlyUnaligned) console.error(`  ${s}`);
    console.error(
      "\nMap the course in src/lib/standards/ (a claim in claims.ts, referenced from the jurisdiction\n" +
        "files), OR add it to BACKLOG in this file with a one-line reason. Educators shop on standards\n" +
        "coverage, so a course shipping without either is a silent gap.",
    );
  }

  // ── Per lesson (rubric v1.7 D6) ──────────────────────────────────────────────
  // Only claims some standard references count: an orphan claim backs no code a teacher sees.
  const referenced = new Set(ALIGNMENTS.flatMap((a) => a.claimIds));
  const claims = COURSE_CLAIMS.filter((c) => referenced.has(c.id));
  const lessonsOf = new Map<string, Set<string>>();
  for (const entry of allSeedEntries()) {
    if (lessonsOf.has(entry.slug)) continue;
    const course = await loadCourse(entry);
    if (course) lessonsOf.set(entry.slug, new Set(course.lessons.map((l) => l.slug)));
  }
  const excused = new Set(PER_LESSON_STANDARDS_BASELINE);
  const reports = registered.filter((s) => aligned.has(s)).map((s) => perLessonStatus(s, claims));
  const perLesson = reports.filter((r) => r.status === "per-lesson");
  const mustBePerLesson = reports.filter((r) => !excused.has(r.slug) && r.status !== "per-lesson");
  const staleExcuse = perLesson.filter((r) => excused.has(r.slug)).map((r) => r.slug);
  const goneExcuse = PER_LESSON_STANDARDS_BASELINE.filter((s) => !registered.includes(s));
  const slugErrors = lessonSlugErrors(COURSE_CLAIMS, lessonsOf);

  console.log(
    `Standards per lesson (rubric D6): ${perLesson.length}/${reports.length} aligned course(s) name their lessons on every claim; ` +
      `${excused.size} excused by the baseline.`,
  );

  if (process.argv.includes("--per-lesson")) {
    for (const status of ["course-level", "partial", "per-lesson"] as const) {
      const list = reports.filter((r) => r.status === status);
      const label =
        status === "course-level" ? "Mapped at course level only (no claim names a lesson)" : status === "partial" ? "Partly per lesson" : "Per lesson";
      console.log(`\n${label}: ${list.length}`);
      for (const r of list) {
        console.log(`  ${r.slug}  (${r.claimsWithLessons}/${r.claims} claim(s) name lessons)${excused.has(r.slug) ? "" : "  NOT EXCUSED"}`);
      }
    }
  }

  if (slugErrors.length) {
    failed = true;
    console.error("\nlessonSlugs entries in src/lib/standards/claims.ts that do not resolve:");
    for (const e of slugErrors) console.error(`  ${e}`);
  }
  if (mustBePerLesson.length) {
    failed = true;
    console.error("\nThese courses claim standards at course level, and rubric v1.7 gate D6 wants them per lesson:");
    for (const r of mustBePerLesson) console.error(`  ${r.slug}  (${r.claimsWithLessons}/${r.claims} claim(s) name lessons)`);
    console.error(
      "\nOn every claim the course is on, add `lessonSlugs: { \"<course-slug>\": [\"<lesson-slug>\", ...] }` naming the\n" +
        "lessons that teach it, then check `pnpm standards:for <slug>` line by line. Never add the course to\n" +
        "scripts/lib/per-lesson-standards-baseline.ts to make it pass.",
    );
  }
  if (staleExcuse.length || goneExcuse.length) {
    failed = true;
    console.error("\nDelete these lines from scripts/lib/per-lesson-standards-baseline.ts (the list only shrinks):");
    for (const s of staleExcuse) console.error(`  ${s}  (every claim now names its lessons)`);
    for (const s of goneExcuse) console.error(`  ${s}  (no seed script registers it any more)`);
  }
  return failed ? 1 : 0;
}

main().then(
  (code) => process.exit(code),
  (err) => {
    console.error(err);
    process.exit(2);
  },
);

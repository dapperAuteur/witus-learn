## ⚠️ Ecosystem repo identity (don't confuse these)

This repo — **witus-learn** — is **Learn.WitUS.Online** (learn.witus.online), a standalone,
multi-tenant LMS. Its launch tenant is **Better Vice Club** (BVC). Don't confuse it with the
other WitUS apps — in particular it is **not** the CentenarianOS "Academy" module it was extracted
from, and not `shop-witus` (the ecommerce-catalog app whose stack conventions it mirrors). Full
ecosystem identity + product index: `gemini/witus/CLAUDE.md`.

> **After reading this file, read [STYLE_GUIDE.md](STYLE_GUIDE.md) and
> [docs/BUILD_PLAN.md](docs/BUILD_PLAN.md) before making any changes.** The complete product
> spec is in [docs/spec/dedicated-lms/](docs/spec/dedicated-lms/).

## The one job

Host cited, media-rich courses under multiple independent brands, each on its own domain, each
**strictly isolated** so a learner never perceives the others. If a feature belongs to another
platform's job, it is not built here. The signature surface is the BVC **Commodity Map** — preserve
and improve it; never reduce it to a generic catalog.

## Multi-tenancy is the load-bearing invariant

- Tenants resolve at runtime from the request **host** (`tenant_domains` → `tenants`). One
  deployment, many domains. Branding is server-resolved; **never trust a client-supplied tenant**.
- Every content query goes through the tenant-scoped data-access layer (`src/db/scoped.ts`).
  **No route handler may run an unscoped catalog query.** List queries filter `tenant_id`;
  by-id / by-slug reads **404 across tenants** (never redirect — a redirect leaks existence).
- CYOA `match_lessons_global`, AI recommendation candidate lists, search, series, categories,
  instructor directories, sitemap, and OG/JSON-LD are **all** tenant-scoped. The cross-course CYOA
  `tenant_filter` is the #1 leak vector — it must always be passed.
- The **isolation test suite** (Phase 2) gates every later phase. Any cross-tenant leak fails the build.

## Migrations & prod deploys (repo-specific)

Any Drizzle migration must file a `./plans/user-tasks/NN-run-migration-<slug>.md` reminder to run
`pnpm db:migrate:prod` — without it the next prod deploy 500s on the missing column. At bundle
handoff, spell out the exact ordered list of new migrations + `pnpm db:migrate:prod` (plus any
seed re-runs) BAM must run after merging. Name a seed as **`pnpm seed <course> --prod`**, which finds the
seed that owns the course, refuses off `main`, and reads production back to say whether it landed; check
any seed with the read-only **`pnpm seed status --prod`** (plans/106). `seed:courses`, `seed:well`,
`seed:neuromatch`, `seed:langchain` and `seed:sommelier` (the BVC Tasters) run by themselves on merge. (General operator-task, branch-hygiene, and plans
conventions are in the managed block below; durable committed planning lives in `docs/`, e.g.
`docs/BUILD_PLAN.md`.)

## Course-brief rule — no course is built before its brief is reviewed

**Before any new course file is created under `scripts/data/`, write a brief and get BAM's review.**
This applies to every new course, private study courses included. It exists because the coverage
check keeps changing the answer: a subject that looks like a new course is often already a lesson
somewhere, and building first means finding that out after the work is done.

Put the brief **beside the seed note that prompted it**, date-prefixed, inside the folder named for the
app category the course will list under (`plans/future-courses/<category>/`, see
`scripts/lib/plan-categories.ts`; a multi-file topic keeps its own sub-folder, `<category>/<area>/`):
`plans/future-courses/<category>/[<area>/]YYYY-MM-DD-<slug>-brief.md`. It has seven sections:

1. **Description** — what a learner will be able to do or understand by the end.
2. **Outline** — sections and lessons, marked as a draft.
3. **Fit** — category, series and track, audience, and **public or private**.
4. **Connections** — the existing courses it links to or overlaps, **found by searching
   `scripts/data/`**, naming the lesson and not just the course. Say plainly when nothing covers it.
5. **Course or lesson?** — an explicit recommendation: a whole course, a lesson or section inside a
   named existing course, or not at all. Give the reason and the alternatives.
6. **Evidence status** — every factual claim marked **VERIFIED** (read on a source you fetched),
   **REPORTED** (seen only in search results or secondary summaries) or **UNVERIFIED**, with its
   source. A brief follows the same fetch-or-do-not-cite discipline as a course: it is what the course
   gets built from, so an unchecked claim in a brief becomes an unchecked claim in a lesson.
7. **Questions for BAM.**

**Do the coverage search before writing anything else.** It decides section 5, and section 5 decides
whether the rest is worth writing. Search the course files, not `src/lib/future-work-content/`, which
is generated from `plans/future-courses/` and only echoes the backlog back.

**Only BAM approves a brief.** Once approved, author the course; the brief's evidence section becomes
the starting list for research checks. If BAM waives the brief for a particular course, say so in
that course file's header comment so the missing brief reads as a decision, not an oversight. Courses
already built or in progress before 2026-09-18 are exempt.

**Score every brief with the rubric.** `docs/course-method/course-creation-rubric.md` (local, like the
rest of `docs/`) turns the seven sections into a decision: eight pass/fail brief gates, six weighted
criteria that rank subjects by **how well the core claim is documented, not by fame**, a first-match
table that picks course, lesson, primary-source exercise, research first, or nothing, and the nine
build gates a finished course must pass. Put one line in section 5, e.g. "Rubric: gates pass;
B 3/2/3/1/2/2 = 29; form C5". The long-form version with worked examples is the WitUS library ebook
`gemini/witus/plans/playbook/2026-09-18-course-creation-rubric.md`; the docs/ copy wins if they differ.

## Sources-approval rule: the owner approves the source list before any lesson is written

**BAM, 2026-11-10: "provide sources to me/teacher before using it in course creation for me/teacher to
approve."** After the brief is approved and before the first lesson is written, the session puts the
course's full source list in front of the **course owner** (BAM, or the teacher who owns the course) as a
**sources packet**: `plans/sources-packets/<course-slug>.md` (gitignored, like the rest of `plans/`;
template `plans/sources-packets/00-template.md`), rendered to PDF and EPUB with the witus library
scripts (from `gemini/witus`: `npm run library:pdf -- <absolute path>.md` and `npm run library:epub --
<absolute path>.md`; both take any path and write beside the source), plus an operator task in
`plans/user-tasks/` that names the owner, the packet and what the approval unblocks. One entry per
source: title, author or publisher, date, URL, type, what it will be used for, a one-line provenance
note (where it came from, how it was found, the date it was opened), and the line of provenance checks
it passed. **Building starts only after approval.** Changes requested on the packet come back before
writing. A source added during writing is appended under "Added during writing", flagged awaiting
approval, and the course does not leave draft (no merge task, no staging, no vetting request) until the
owner has answered. The 2026-11-01 reviewer packets (`plans/outreach/*-sources-packet.md`: Belmont
Beach, Fox Lake, Where We Rested) are the shape this grew from; this rule moves the packet to before
the build and adds the checks line.

The rubric gate is **D5c** (`docs/course-method/course-creation-rubric.md`). Its Part I.2 is the
per-source checklist, **"How a source earns its place"**: kind (primary, official, peer-reviewed or
edited, archive or dataset), named author or institution, date, stable URL, editorial process read,
every load-bearing fact cross-checked, no content-farm signals, not an AI chat and not a page that cites
only an AI. A source that fails a check is UNVERIFIED: find a better one or drop the claim. Part I.3
answers BAM's question of the same day, "what steps, tools, and resources are you using to test if a
source is AI generated?": **no automated AI-text detector is run, and none becomes a gate**, because the
published tests cited there find the detectors neither accurate nor reliable; provenance checking is
what is done, with the tools named (fetch and read the source itself, Crossref, Unpaywall, library
catalogs and official registers, the Wayback Machine, WHOIS, the publisher's about page, a second
independent source). Teachers and reviewers see the same rule in the help article **"Sources approval
before writing"** (`src/lib/help-articles.ts`), which the vetting and reviewer sign-off articles link to.

## Standards-coverage rule — a new course declares its standards or says why not

Educators shop on **standards coverage**, so it must not rot. `pnpm lint` runs
`scripts/check-standards-coverage.ts`, a **ratchet**: it compares every course registered in
`scripts/seed-courses.ts` against the alignments in `src/lib/standards/`, and **fails on any course
that has neither an alignment nor an entry in that script's `BACKLOG` map**. As of 2026-07-24 only
three genuinely-vocational courses remain excused (knot-tying, off-grid-survival, broadcasting); the
list shrinking is the progress bar.

So when you ship a course, do one of two things:
1. **Map it** — add or extend a claim in `src/lib/standards/claims.ts` and reference it from the
   jurisdiction files (or the shared frameworks in `src/lib/standards/shared/`), then delete its
   `BACKLOG` line, or
2. **Excuse it** — add a one-line reason to `BACKLOG` (practical/vocational courses with no academic
   standard to claim are legitimately permanent entries).

**Accuracy on change, not just on creation (the harder half).** The ratchet only proves a course is
aligned to *something*; it cannot tell whether the *specific* standards a course claims are still
true after its lessons change. So: **whenever you add a course OR materially change a course's
lessons** (add/cut/rewrite lessons, not a typo or a quiz-option-length fix), re-check what it now
claims and make it accurate. Run **`pnpm standards:for <slug>`** — it prints every standard the
course claims, per state, from `src/lib/standards/`. Confirm every code shown is a standard the
course *as it stands today* genuinely teaches: not one a since-cut lesson used to carry, and never
one it does not teach. If a claim's evidence lesson was removed or rewritten, fix the claim (and any
jurisdiction/shared-framework mapping) so the page a teacher reads is true. A wrong standard shown to
an educator is worse than a missing one. The isolation suite guards the verbatim state text and that
every claim slug resolves to a registered course, but the *is-this-still-taught* judgment is yours.

Standards a course meets render **on the course page, under the description**, as a collapsed
`<details>` summarising the count and jurisdictions, linking to `/academic-standards?course=<slug>`
for detail. **An unmapped course renders nothing** rather than "0 standards", because zero reads as
"meets none" when it means "not analysed yet". Never widen a claim to make a standard look fuller,
and never assert a standard the lessons do not actually teach: `src/lib/standards/claims.ts` states
the rule and the isolation suite guards the verbatim state text.

## Quiz-integrity rule — a quiz must not be passable without reading it

Two guards in `pnpm lint` protect the same thing from two directions, and a quiz that fails either is
measuring test-taking rather than learning (which also corrupts every dashboard average built on it).
Two more, below, protect the self-check card and the choice of widget itself:

- `check-quiz-balance.ts` — the **position** tell. Fix by adding `shuffleOptions: true`. Cheap and
  content-preserving. **Shuffle is now the default** (`toSafeQuiz` in `src/lib/quiz.ts` serves
  `shuffleOptions ?? true`), so every attempt AND every retake re-orders a question's options and the
  correct answer never sits in the same slot twice — scoring is by original index, so no score or
  history changes. A bank opts out only with an explicit `shuffleOptions: false`, reserved for a
  question whose options must keep a fixed order; the catalog avoids positional options ("all of the
  above", "A and B"), so that is essentially theoretical. The static guard still wants the explicit
  flag on skewed banks as defense-in-depth.
- `check-longest-option.ts` — the **length** tell: the right answer collects the qualifier and the
  "because" clause while the distractors stay short, so a learner can click the longest option
  without reading. **`shuffleOptions` does NOT fix this** — length travels with the option text.
- `check-shortest-option.ts` — the mirror image: advice written to beat the longest tell ("keep the
  correct option short") overshot, and a learner could click the shortest option instead.
- `check-length-balance.ts` — **full balance** (BAM, 2026-10-14): no length POSITION may win, not the
  shortest, the second-shortest, the second-longest or the longest. Its limit is chance plus 15 points
  (40% on a four-option bank). So the goal is not "the correct option is never an extreme", which is
  itself a tell (rule out the two extremes); it is that across a bank the correct answer is as often
  long as short. The other two guards stop the extremes at 60% for every file; this one is the
  standard new content is written to.

The shortest-option and length-balance guards are **ratchets** like the standards one: pre-existing
files sit in `GRANDFATHERED` with their measured score and may not get *worse*; any file not on that
list fails. The longest-option guard has no map left (its last entry was fixed; removed 2026-11-01, plans/98 Q4), so every file must pass it.
When you fix a file, delete its line. Never add a line to make new content pass. The sweep's method,
tools and order are in `plans/bugs/2026-10-07-shortest-option-tell.md`.
The length measures live in `src/lib/quiz-integrity.ts`; the three check scripts and the course-page quiz panel all import them, so a change to a measure changes all three at once.

**When fixing either, edit option TEXT in place.** Never reorder options or move `correctIndex`
(stored attempts keep the chosen index, so a reorder rewrites what past learners answered on the
results replay), and **never edit the prompt** — `questionKey` hashes the prompt alone, so a reword
resets per-question history for every learner who already answered. Give distractors real, checkable,
and definitively *wrong* specificity; padding them with filler just trades one tell for another.

**Self-checks (`:::reveal`) get their own guard.** `check-reveals.ts` (also in `pnpm lint`, a ratchet
like the two above) fails on a `:::reveal <question> ||| <answer>` card that is malformed, indented,
has a placeholder answer, or whose answer equals its question — each of which renders as dead prose
and silently never grades, so the failure is invisible in the app. Its *semantic* companion — does the
answer actually match the lesson it sits in? — is the advisory **"Audit reveals"** button on the
instructor tools (`/api/courses/[id]/audit-reveals`), deliberately NOT a build gate: an LLM verdict is
non-deterministic and must never be able to block a commit.

**The BVC episodes are checked where their CSVs live.** The 21 Better Vice Club episodes are seeded from
gitignored CSVs (`content/bvc/`), so the guards above never read them. `check-bvc-episodes.ts` (in `pnpm lint`)
checks their tracked registration (`scripts/lib/bvc-episodes.ts`: title, series code, hold) everywhere, and on the
machine with the CSVs ratchets em dashes, AI-tell phrases and the seeded quiz bank's length balance against
`scripts/lib/bvc-episodes-baseline.json` (BAM's choice, 2026-12-08: local, not tracked course files). In CI it
says the content was skipped and passes. `pnpm check:csv-quiz-balance --detail <slug>` shows which questions to fix.

**And the widget itself must fit the content.** `check-assessment-fit.ts` (in `pnpm lint`, a ratchet;
rules as pure predicates in `src/lib/assessment-fit.ts`) is the fourth guard, aimed at the mismatch
learners kept reporting one course at a time: a typed fill-in on a civics date where multiple-choice
belongs, a typed open-answer drill on interpretive history, a check-yourself question left as prose.
It carries only rules that are runtime FACTS, never opinions:

- **`positional-explanation` / `positional-option`** — an explanation naming an option by position
  ("the first option is wrong") or an option reading "all of the above". Shuffle is the default, so
  both describe an order no learner ever saw. Fix by naming the option by its CONTENT, editing
  explanation or option text only.
- **`closed-set-fill-in`** — a typed `exercise` item whose every accepted answer is a bare number. An
  exercise is graded by string equality (case and accents forgiven, which buys "1851" nothing), so a
  year or a seat count is a closed-set fact multiple-choice tests better. Convert it to a quiz
  question, or, when producing the number by hand genuinely IS the skill, set `computedAnswer: true`
  on the item, the explicit opt-out equivalent of `shuffleOptions: false`.
- **`prose-self-check`** — a `**Check yourself**` question left as prose instead of
  `:::reveal <q> ||| <a>`: it grades nothing and records nothing. Fix with `pnpm reveal:convert`.

Its *semantic* companion — does this widget genuinely fit this content? — is the advisory **"Audit
assessment fit"** button (`/api/courses/[id]/audit-assessment-fit`), the sibling of "Audit reveals"
and, for the same reason, never a build gate. **Do not widen the deterministic half with judgment
calls.** Candidates were measured against the catalog and rejected on the evidence: long free-text
answers (4 in the whole catalog, all translation drills, so zero true positives), accept-list size
(the best-authored bank has four variants), proper-noun answers (capitalisation is not a signal), and
"are these options mutually exclusive" (pure judgment). A guard that cries wolf gets allowlisted into
uselessness, which is worse than no guard.

## Page-quality rule — every page is found, shared, mobile-first, and usable

A page that works but can't be found, or looks broken on a phone, or shares as a blank card, is a
page that isn't done. Every user-facing page (a `page.tsx`, especially a **marketing/landing page**)
must satisfy all of these **in the same branch that ships it**:

1. **Findable in the menu.** The page is reachable from the site chrome (the header nav, the mobile
   drawer, or the footer), not just by knowing the URL. This is the load-bearing one, and the one that
   rots silently: the per-audience landing pages sat published-but-unlinked until a visitor asked where
   they were. Add the nav/footer link when you add the page. **Gate recruiting-front-door pages**
   (anything that `notFound()`s unless `tenant.flags.recruiting`, e.g. `/for`, `/schools`, `/platform`)
   **on the same flag**, or the link is a dead 404 on every white-label school.
2. **SEO.** Export `metadata` (or `generateMetadata`) with a unique `title` and `description`. Dynamic
   and by-id pages resolve both from tenant-scoped data (never a client-supplied tenant, per the
   multi-tenancy invariant).
3. **Its own social card.** Set `openGraph.images` **and** `twitter.images` to
   `ogImageUrl({ title, subtitle })` (`src/lib/og.ts` → `/api/og`, which paints the page's title over
   the tenant's own map). A page that inherits the generic default card shares identically to every
   other page and says nothing about itself. Login-gated app pages are exempt (behind auth, not shared).
4. **Mobile-first.** Design at 360px first; base Tailwind classes target the phone and `sm:`/`md:`/`lg:`
   layer up. Tap targets are at least ~44px (`min-h-11`, `pointer-coarse:min-h-11`). Nothing forces
   horizontal scroll; wide content (tables, maps, code) scrolls inside its own `overflow-x-auto` box.
5. **Accessible.** One `<h1>`, ordered headings, semantic landmarks, `alt` on meaningful images,
   keyboard-operable controls, visible focus, labelled inputs. (The general a11y conventions live in
   `gemini/witus/docs/shared-ui-ux-dx.md`.)
6. **Marketing pages specifically** lead with a clear value proposition and a call to action, and carry
   **no fabricated stats, testimonials, efficacy claims, or prices** (the audience-landing content type
   states this and the isolation suite guards it).

**Enforced.** `pnpm lint` runs `scripts/check-page-reachability.ts`, a **ratchet** over every top-level
static `(tenant)` page: it fails on a **menu orphan** (a public page linked from no chrome) and on a
**shared-OG-card** public page (one riding the default card). Pre-existing exceptions sit in that
script's `ORPHAN_OK` / `SHARED_CARD_OK` maps with a one-line reason; a new page fails until it is
linked and given its own card, or added to a map with a reason. Delete an entry when you fix its page;
never add one to make a new page pass. Points 4 and 5 are review-enforced, not scripted.

## App-improvements review rule — check `./plans/app-improvements/` at both ends of a task

`./plans/app-improvements/` is BAM's live product backlog — he drops feature notes and bug reports
there as `*.md` (e.g. `course-experience.md`, `live.md`, `pricing.md`). Treat it as authoritative:
- **Before writing code**, read the directory so new/updated notes inform the work.
- **After finishing all changes** in a session, review it again and **ask BAM** whether he wants to
  (a) implement any outstanding notes now, or (b) have you review the ones he picks and propose
  **3 distinct implementation/resolution ideas** for each.
- **When a branch's work is complete**, move each fully-shipped note into
  `./plans/app-improvements/completed/` (create the subdir if needed) so the top level always lists
  only OUTSTANDING work. `plans/` is gitignored → this is a local `mv`, not a commit. Leave partial
  notes and reference docs (`00-report-and-plan.md`) at the top level.
A note isn't "done" until its behavior ships and the roadmap (`src/lib/roadmap.ts`) reflects it.

## Source-hosting rule — a learner should be able to OPEN the source, and hosting is publishing

**BAM, 2026-09-20: "upload sources to cloudinary and add to bibliography so students may read sources
in classes/lessons."** A bibliography a learner cannot follow is a claim they have to take on trust,
which is the opposite of this catalog's whole argument. So every course's `## Sources` entries should
lead somewhere a learner can actually read, and `course_sources.pdf_url` exists for a copy we host.

**But uploading to Cloudinary is publishing to a public CDN**, with no login and no tenant scoping, so
the rights question is decided BEFORE the upload, not after. Classify every source into one of three
tiers and act on it:

- **Tier A · free to host.** US federal works (17 U.S.C. 105: the CFR, OSHA, EPA, CPSC, the Navy
  manuals, NLM and FAA material), anything out of copyright (the 1893 *Jahrbuch*, a 1913 newspaper
  page), and anything under an open licence that permits redistribution (name the licence).
  **Upload to Cloudinary, put the hosted URL in `pdf_url`, and link it from the bibliography.** Keep
  the original URL in `url` as well, because a hosted copy with no provenance is worth less.
- **Tier B · link, never rehost.** Copyrighted but publicly readable: a museum's object page, a
  journal's open-access PDF, a newspaper's free article, a court opinion on a public host. **Cite it
  and link it. Do not upload it**, even though it opens freely today.
- **Tier C · cite only.** Copyrighted and paywalled, or a copy BAM owns: the NCCER and Creative
  Homeowner books, the drone books, a purchased memoir, a subscription journal. **No link to a copy,
  no upload, ever.** Name the work so he can go to his own shelf, and quote only what fair use plainly
  allows.

**Three things that follow, and they are not negotiable:**

1. **A tier is decided per SOURCE, not per course.** A private course may hold Tier A sources it may
   host; a public course may rest on Tier C sources it may not. The course's own visibility is a
   different question.
2. **"It opened freely when I fetched it" is not a licence.** That is the Tier B trap, and it is how a
   catalog ends up hosting somebody's article.
3. **Hosting is worse to undo than git.** A CDN URL can be scraped, cached and linked before anyone
   notices. When in doubt, the answer is Tier B.

**Say WHERE in the source, not just which source** (BAM, 2026-09-20). A link to a 300-page volume is
barely better than no link: the reader has to re-do the finding. Every citation carries a **locator**,
and the locator is the thing that makes a bibliography teachable rather than decorative:

- **A book or a journal volume:** the printed page. **And when the scan is paginated differently, give
  both**, because they usually are. Hofstede de Groot's Leyster article is **printed page 190** and
  **PDF page 262** of the 1893 volume: a reader sent to "page 190" of the file lands 70 pages short.
- **A regulation or a code:** the section, never the part. 40 CFR 745.85(a)(3), not "the EPA lead rule".
- **A court opinion:** the part or the star page, so a reader can find the holding rather than reading
  twelve pages. *Keane*'s damages holding is **Part VI**.
- **An archive item:** the repository, the collection, the shelfmark or handle, AND the page or sheet.
- **A manuscript or a form:** the column or the field, because that is often where the finding is. On
  the Central Pacific payroll sheet the whole argument sits in **which column a name appears in**.
- **A recording:** the timestamp.
- **A hosted PDF (Tier A):** append `#page=N` to the URL where the viewer supports it, and still print
  the printed page in the citation, since the fragment is a convenience and not a guarantee.

**Cite what you actually read.** If the finding came from the page image and the OCR text disagrees,
the citation points at the image and the lesson says so. Today's OCR is good enough to mislead and not
good enough to trust, and a locator is what lets the next reader check which one is right.

**How it lands in a course.** Every lesson already ends with an APA 7 `## Sources` block: that stays.
What this rule adds is that the entry carries a link a learner can open (Tier A or B), or says plainly
that it is a book they must obtain (Tier C). `pnpm gen:citations` reads what is seeded, so the hosted
URL belongs on the seeded source record, not only in the lesson prose.

## Citation-verification rule — a course joins the checkable list when it ships

Two lists, one purpose: nothing in this catalog stays cited-but-unverified.

- **List A, citations** (`/admin/citations`). Every source in a staged course, extracted from the
  DATABASE by `pnpm gen:citations` (not from `scripts/data/`, because BVC episodes, health, FAA and
  the languages are seeded from CSVs and generators that are gitignored or synthesized, so a
  source-file reader silently covers two thirds of the library). **Ship a course, stage it:** add the
  slug to `STAGED_COURSES` in `src/lib/citations.ts`, regenerate, commit (every public course was staged on
  2026-10-26; private courses never are, because the registry is committed to a public repo). `pnpm check:citations`
  fails a staged course producing zero citations. Invited `course_auditors` verify their own course's
  citations at `/audit/citations`; the grant that lets someone read an unvetted course now also lets
  them check its sources, and only that course's.
- **List B, source checks** (`/admin/research`). The small hand-written queue of facts Claude could
  not confirm against a primary source. **Whenever you write a hedge into a lesson**, file a check in
  `src/lib/research-checks.ts` saying what the course claims and what would settle it, then delete it
  when the answer ships. A hedge with no check is a hedge nobody will ever clear.

Neither list may be closed without saying what was found; both the forms and the APIs enforce it. A
citation marked verified with no evidence behind it stops anyone from looking again, which is worse
than leaving it open. Staged rollout and the remaining stages: `docs/citation-verification-plan.md`.

The BVC content-citation rule is a **product feature**, not just a style guide: every claim ties to a
verified source (`course_sources` / `course_claims`), APA 7 in-line + a `## Sources` bibliography, no
fabricated characters, no "AI tells" — the sources/claims/verify UI is a visible trust signal. (The
general citation, docs-sync, and authoritative-values rules are in the managed block below.)

## No-AI-sources rule: an AI tool is never a source

**BAM, 2026-11-09: "no AI sources in courses."** Course text and bibliographies never cite an AI tool or
AI output as the source of a fact. Not "(ChatGPT, 2026)", not "Source: Gemini", not "according to
Claude", not "generated by AI", and no `## Sources` entry whose author, title or link is a chatbot
(`OpenAI. (2023). ChatGPT (Mar 14 version) [Large language model]`, a chat share link). Every fact in a
lesson traces to a fetched, human-authored source (a primary document, a book, an article, a dataset,
an official page), cited in APA 7 as the rules above require. AI may help outline, draft, search and
check; it is never the authority named. This holds for briefs and research files too: a brief fact
that only an AI said is UNVERIFIED, not REPORTED. A lesson ABOUT an AI tool may name it (the AI
courses do on every page), and a quoted example of a bad citation is a quotation, not a citation.

**Enforced.** `pnpm lint` runs `scripts/check-no-ai-sources.ts` (matcher in
`src/lib/no-ai-sources.ts`, re-exported with the catalog walkers by `scripts/lib/no-ai-sources.ts`; tests in
`tests/no-ai-sources.test.ts`). It loads every registered
course through the seed registry, the tracked JSON courses under `scripts/data/langchain/`, and, on a
machine that has them, the local private JSON courses in `content/private-courses/` and the BVC
episode CSVs; it fails on any citation- or attribution-shaped AI mention in lesson text, quiz prompts
and explanations, exercises, recall cards and `## Sources` blocks. It flags SHAPES, never bare names:
a parenthetical with an AI as author, a `Source:` label naming one, "according to" a named chatbot,
a named chatbot "said" or "confirmed", authorship "generated by AI", "I asked ChatGPT", and reference
entries that are a chat (chatbot in author position, the `[Large language model]` descriptor, a chat
URL). Text in quotation marks, a blockquote or a code fence is protected and reported, so a lesson can
show the pattern it warns against. A reviewed exception goes in `src/lib/no-ai-sources-allowlist.ts`
with course, lesson, the exact phrase and a one-line reason; a stale entry fails the run, so the list
cannot rot. `pnpm check:no-ai-sources --list` prints the protected and allowed hits too.

**Why.** The CREW series research agents (2026-10-26) corrected the briefs every time they checked
them against sources: two CREW-07 game-day steps had come from an AI chat and from no source, the
cam-lok order was wrong, SEC football replay was misattributed. A fact only an AI said is a fact nobody
checked. The fetch-or-do-not-cite rules say where a fact must come from; this one closes the gap where
the AI itself gets written down as the thing that was fetched.

## Found-with-AI rule: label what AI found, and say plainly that no AI is cited

**BAM, 2026-12-09: "label sources found using ai and communicate that no ai sources were used. make this clear to all
users."** Finding a source with AI is allowed and is disclosed; citing AI is never allowed (the rule above). The two are
kept apart everywhere a user reads them.

1. **Record how each source was found.** Every sources packet entry has a **Found by** line (Claude's web search, BAM's
   files, the old course, a reviewer, a library catalog). When the course is built, every `## Sources` entry whose source
   was first found by an AI search ends with the tag **`[Found with AI]`**, after any `Locator:` clause. Never guess the
   tag onto an entry whose finding was not recorded.
2. **The tag is a label, not part of the citation.** `normalizeCitationEntry` (`src/lib/citation-entries.ts`) and the
   course bibliography (`src/lib/course-bibliography.ts`) drop it before comparing entries, so adding it later never
   changes a citation's registry key or orphans its verification. Logic: `src/lib/ai-sources-disclosure.ts`.
3. **What users see.** The course's sources page labels each tagged entry **Found with AI** and opens with "How these
   sources were found": AI search helps find sources; courses built before December 2026 did not record it, so an
   unlabeled entry there may have been found with AI too; no AI tool, chatbot answer or AI-written page is ever cited.
   Its last line is computed on every load by the same matcher and allowlist as `pnpm check:no-ai-sources`, over the
   published lessons in the database (teacher-written ones included): "no AI tool is cited" only when that passes,
   otherwise "this course is being corrected", with the lessons listed for its editors. The course page carries the
   one-line rule beside its sources link, and the help article **"Sources found with AI, and why no AI is ever a
   source"** explains both halves to learners and teachers.
4. **Never write a blanket claim.** Do not put "no AI sources were used" on a page, post or course description unless
   the check above backs it for that course. A violation gets a research check in `src/lib/research-checks.ts` and is
   fixed through the course's normal correction path (for Speedway, `scripts/lib/speedway-corrections.ts`).

## Rubric v1.7 lint gates: AI tells, objectives, standards per lesson

Course-creation rubric v1.7 (2026-11-16, from the IMS Director of Education's review of the Speedway
course) made three build gates enforceable in `pnpm lint`. Each is a **ratchet** against the catalog as
it stood on 2026-11-16, so new courses meet the gate and old ones are brought up one at a time.

- **D4, AI tells** (`scripts/check-ai-tells.ts`, lists copied from bam-landing-page into
  `scripts/lib/ai-writing-tells.ts`). Counts the blog's HIGH/MED/LOW phrases in every lesson text,
  quiz and recall card of every registered course, skipping quotations, blockquotes, code, URLs and
  the Sources block. Fails a course above its count in `scripts/lib/ai-tells-baseline.json` (629 hits
  across 140 courses that day) and a new course on its first hit. `--list` ranks courses; only the
  owner runs `--update-baseline`, after a fix, never to pass new text. A phrase count is a prompt to
  read, not proof: the read-through D4 also asks for is the real gate.
- **D10, objectives** (`scripts/check-objectives.ts`). `AuthoredLesson.objectives` (one to three,
  `{ text, standardCode? }`) and `.successCriteria` are seeded into `lessons.objectives` (jsonb,
  migration 0085) and shown above the lesson as "After this lesson you can". Required on every lesson
  of a course not in `scripts/lib/objectives-baseline.ts`, or of a listed course whose header `Brief:`
  line is dated 2026-11-16 or later; a `standardCode` must be one the course claims.
- **D6, standards per lesson** (`scripts/check-standards-coverage.ts`). `CourseClaim.lessonSlugs`
  (course slug to lesson slugs) is the checkable evidence; the prose `lessons` field stays for
  readers. Every slug must resolve, and an aligned course not in
  `scripts/lib/per-lesson-standards-baseline.ts` must name lessons on every claim it is on.
  `pnpm standards:for <slug>` prints them beside each code.

The two slug baselines fail on a course that has met the gate, until its line is deleted, so they only
shrink. Never add a line to either, or raise the AI-tells baseline, to make a course pass.

**Citation titles, run by hand, not a lint gate** (`pnpm check:citation-titles`, `scripts/check-citation-titles.ts`).
Fetches every staged citation's URL once (User-Agent "Learn.WitUS (https://learn.witus.online)", four at a time,
one per second per host, cached in gitignored `plans/reports/citation-check-cache.json`), compares the page title
with the cited title, and writes `plans/reports/YYYY-MM-DD-citation-check.md` plus JSON: per-course ok share worst
first, dead links, title mismatches, blocked hosts. It is network-bound (an hour for the catalog), so it is NOT in
`pnpm lint` or CI. `--course <slug>`, `--limit N`, `--offline`, `--max-age-days N`, `--retry-errors`. How to run it and
read it: `docs/citation-verification-plan.md`, "How to run the citation check". Why: the Search Craft finding
(`plans/bugs/2026-11-24-search-craft-sources-are-landing-pages.md`): home pages cited under invented titles and a
dead link, which this check finds in one run for every course.

## Release follow-ups rule: a blog post about a course names its gate in the app

BAM, 2026-10-15: warn about the blog post (naming the blog) and any follow-up work when a course goes
live, and warn teachers when they schedule it. **Whenever you draft a blog post about a course, add a
committed follow-up to `src/lib/release-followups.ts` in the same session** (`kind: "blog-post"`, the
blog, slug, title and ledger number, and `when`: `seeded` if the post may go out while the course is
held, `live` if it waits for release), plus a `kind: "task"` follow-up for any step that must wait for the
release (re-check a task's list, update a post that calls the course "Coming soon"). It shows on the
course's Launch to-do list, in the warning on scheduling, publishing, releasing and vetting, and on
`/admin/follow-ups`; `pnpm follow-ups:list` reads back what BAM closed. Delete a committed follow-up once
it is done for good. The tests fail on a follow-up naming a course no seed script registers.

## No-inbox rule: never build an inbox or anything inbox-like

Decided by BAM on 2026-09-20. This app does not carry conversations between people, and nothing may be
built that turns it into a place where messages collect. The obligations that come with one (moderate
it, retain it, produce it on request, notice when an adult is grooming a child through it) need an
accountable person and written policies that a platform like this does not have, and the moment a
message exists, they apply. Parent/teacher contact exists as the proof of how far is allowed: a
**signal** that one related adult would like to talk, shown where the relationship already lives, with
the talking done by email or phone outside the app.

**Never build, under any name:**
- a message body, subject, reply, comment, or free-text field attached to a request between people
  (a person's own 120-character availability note on their settings is the one exception, and it
  belongs to the person, not to any request);
- a thread, conversation, or reply chain; an in-app compose box addressed to another person;
- a page or panel that LISTS requests, notifications or messages as their own destination (an
  "inbox", "messages", "notifications", "activity", "requests" or "mail" page), with or without
  folders, archive, search, history, or unread filters;
- read receipts, "seen" state, typing indicators, or per-item read/unread flags;
- a digest or feed that aggregates person-to-person requests.

**What is allowed:** a count or dot on an EXISTING nav item pointing at the page where the thing
already lives (the Family / Cohorts badge), and a card on the related person's own row on that page
(/family, the class roster) that disappears when the request ends. Either person may end it (the
asker: "we've started talking"; the person asked: "close this request"), but the other side is never
told who ended it or that it was read. Signals end; they are not kept for browsing. Teacher notes are content attached to a lesson, not messages, and stay under their own
guardrail (`lesson_notes_teacher_lesson_chk`).

**Enforced** by `tests/contact-schema.test.ts` (the contact tables may not grow a message-shaped
column) and by review for everything else. If a feature request needs any item on the never-build
list, stop and take it to BAM as a decision; do not build a smaller version of it.

## Stack & conventions (mirror `shop-witus`)

Next.js 16 App Router (`--webpack`) · TS · Tailwind v4 · `@neondatabase/serverless` + Drizzle ORM +
drizzle-kit · Better Auth 1.6.2 (magic-link) · Zod 4 · Vitest · `tsx` scripts · pnpm. Plus Stripe,
Mailgun, Mistral `mistral-embed` (the "chat with the sources" RAG index, `source_chunks.embedding_v2`, 1024d,
since migration 0076, and the CYOA crossroads index, `lesson_embeddings.embedding_v2`, 1024d, since 0079; the
legacy Gemini 768d columns are dropped later, plans/99), Cloudinary. `@/*` → `src/*`. Lazy Proxy-wrapped DB client; env
validated in `src/lib/env.ts`; schema split under `src/db/schema/`, Drizzle-generated migrations +
hand-written SQL for the Postgres-specific bits (extensions, ivfflat, triggers).

---

<!-- BEGIN:witus-shared-rules v14 -->
<!-- MANAGED BLOCK — do not edit by hand. Source: gemini/witus/docs/shared-rules.md.
     Update the source, then run `node scripts/sync-claude-rules.mjs` in the witus repo. -->

## ⚠️ Ecosystem identity (shared note — don't confuse repos)

Full ecosystem identity + the canonical product index live in `gemini/witus/CLAUDE.md` and
`gemini/witus/lib/products.ts`. Each repo states *which* product it is in its own hand-owned line
above this managed block; don't infer another app's URLs, routes, IDs, env names, or DB schema —
confirm against that app's own code.

The site **brandanthonymcdonald.com** (BAM's personal portfolio) lives in `claude/bam-landing-page/`
— **NOT** `projects/bam-portfolio/` (the retired legacy static site). Target `bam-landing-page`.

## Challenge rule: a suggestion is a proposal, not an order

BAM's suggestions, notes and ideas are proposals until he has heard the case against them (BAM,
2026-12-15: "make you less agreeable with everything I suggest in all repos for all tasks"). Before
acting on one that changes scope, a design, a rule, a public surface, money, a schedule, data other
people gave us, or more than one repo, Claude answers in this order: (1) the verdict in the first
sentence (agree, disagree, or "needs answers"); (2) the strongest objection and what it costs if BAM is
wrong; (3) the alternative Claude would pick and why; (4) the decisions only BAM can make, as one
numbered round, each with Claude's recommended answer on its own line, worded so "yes" accepts it; then
Claude waits. Facts are Claude's to look up, never a question for BAM. A small, reversible, in-scope ask
is done at once, with the objection, if any, in the report's first line. Never open with agreement, never
praise the idea, never restate it back as a plan. When BAM reaffirms after hearing the case, do it fully,
say so, and stop relitigating. A helper's report and Claude's own earlier plans get the same bar. For a
full stress-test of an idea BAM types `/grill-me` (the `mattpocock-skills` plugin, when installed); the
round format above is the same technique inline. Full rule: `gemini/witus/CLAUDE.md` §"Challenge rule".

## Operator-task rule — capture user actions in `./plans/user-tasks/`

When Claude proposes work that needs BAM to do something outside the editor (account signup, API
key, DNS change, vendor dashboard, env-var rotation, secret generation, PR review/merge, etc.),
Claude MUST create a `./plans/user-tasks/NN-slug.md` file in this repo. **No exceptions for "small"
steps.** Required sections: **Scope tag** · **What + why** (with explicit *what this blocks* detail
and any hard deadline) · **Steps** · **What Claude will use** · **How to mark done** · **Related**.
Keep `./plans/user-tasks/00-descriptions.md` updated with columns `# | Title | Scope | Blocks |
Status` — the `Blocks` column is the one BAM scans. Ecosystem-wide tasks (Keap, IRL events, retros,
cross-product decisions) live in the canonical witus queue at `gemini/witus/plans/user-tasks/`;
repo-local tasks live here. Read the witus queue at session start before dependent work. Full rule:
`gemini/witus/CLAUDE.md` §"Operator-task rule".

**Sync and check at session start and end (v11).** At the start and the end of every session, Claude
runs `node /Users/bam/Code_NOiCloud/ai-builds/gemini/witus/scripts/sync-user-tasks.mjs --check`
(read-only), moves every task listed as "Marked done on the site" to `completed/` and updates its index
Status, then runs the sync without `--check` so https://www.witus.online/admin/tasks matches the queues.
**"Merged" is not done until the production deploy is green:** a task whose last step is a merge stays
open until /admin/tasks/deploys (or the repo's GitHub deployments) shows that app's newest Production
deploy succeeded on `main`'s head; a failed or behind deploy reopens it with the failure in its Status.

## Branch hygiene — BAM merges, between sessions by default

**Half 1.** Branch → commit → push → stop. Claude does not run `git checkout main && git merge`.
Never `--force` to shared branches. Before every commit run `git branch --show-current`; if it is
`main`/`master`, branch first (`feat/ fix/ chore/ docs/`). After push, hand back the branch name +
summary and stop.

**Half 2.** BAM merges pushed branches via the GitHub UI between sessions. Mid-session, after a
push, BAM may merge in a separate window and the local checkout silently fast-forwards to `main` —
so re-check `git branch --show-current` before **every** commit, not just at branch creation, or you
risk landing follow-up commits directly on `main`.

**Half 3.** Keep branches small (one concern each). When a session produces multiple branches,
consolidate them into one `bundle/<slug>-YYYY-MM-DD` via `git merge --no-ff` (preserves per-concern
history — no squash), resolve conflicts during bundling, run `tsc + lint + build` against the
bundle, push, and file ONE `./plans/user-tasks/NN-merge-bundle-<slug>.md`. BAM does one merge, not N.

**Commit often.** Commit at every working checkpoint — a passing build, a finished sub-step, a green
test — not just at the end. A usage-limit cutoff, a dropped connection, or a crashed session must
never lose more than the last few minutes of work. Small frequent commits on the feature branch keep
the branch un-merged (Half 1 still holds) and give BAM clean per-step history to drill into.

A checked-in `.githooks/pre-commit` guard refuses commits made directly on `main`/`master`. Activate
once per clone: `git config core.hooksPath .githooks`. Full rule: `gemini/witus/CLAUDE.md`
§"Branch-hygiene rule".

## Docs-sync rule — a change isn't done until its docs are current

When a change adds, alters, or removes a user-visible feature/route/scope, update the affected docs
**in the same branch**: README (feature list, env examples, scripts), in-app help/tutorial content,
`docs/roadmap.md` (see the Roadmap rule) **and** any public roadmap page, API/OpenAPI docs, and STYLE_GUIDE/CONTRIBUTING when a
convention changed. State which docs you touched in the handoff. Never leave an aspirational ✅ on a
roadmap — downgrade it with a one-line reason. If a doc update is genuinely out of scope, file it as
a `./plans/` task rather than skipping silently. A Stop hook in `.claude/settings.json` gates on
this: if the session diff changed feature/route files but touched no docs, it blocks once and asks
you to update-or-defer. Schema-only migrations, refactors, perf, and dev-tooling changes don't
trigger it.

## Plans convention

All implementation plans live in `./plans/` as `NN-description-of-plan.md` (two-digit prefix,
kebab-case, next available number, don't skip). Sub-queues: `./plans/user-tasks/NN-slug.md`
(operator tasks), `./plans/bugs/`, `./plans/future/`. (`plans/` is typically gitignored.)

**Finding what BAM mentions: search gitignored files.** Most ideas, plans, decisions, and drafts BAM
refers to live in a `plans/` dir of this repo or another ecosystem repo, and are not tracked by git.
Default `rg`, `git grep`, `git log -S`, and editor search skip gitignored paths, so they miss every
`plans/` dir and report a false "nothing found". Search with `rg -uu` (or `rg --no-ignore`, `grep -r`,
`find`), excluding `node_modules`, `.next`, `.git`, worktrees, and virtualenvs: this repo first, then
the repos in `gemini/witus/docs/ecosystem-repos.json`. A miss from a git-aware search proves nothing;
if the gitignore-aware search also misses, say what you searched and ask BAM where it lives.
Untracked also means unrecoverable: git can't restore an overwritten plan, so read before replacing.
Full rule: `gemini/witus/CLAUDE.md` §"Plans convention".

## New app ideas — vet before building

Before writing code, creating a repo, or onboarding any new product idea, score it with the WitUS
app-idea rubric (`gemini/witus/docs/app-idea-vetting-rubric.md`): search gitignored `plans/` for prior
work, declare the goal with BAM (business / portfolio / community), write the sourced analysis at
`gemini/witus/plans/NN-<slug>-analysis.md`, apply the gates and weighted scores, and file a user task
for any validation BAM does outside the editor. Append lessons and outcomes to the rubric's logs;
gate, weight, and threshold changes need BAM's approval. Full rule: `gemini/witus/CLAUDE.md`
§"New-product vetting rule".

## Citation rule

Anything publishable, teachable, or partner-facing (curriculum, teaching-oriented help articles,
white papers, grant/sponsor/partner writing) uses APA 7 in-line citations with a `## References`
section. Code docs, internal notes, and `plans/user-tasks/*` are out of scope. **No AI tool is ever a source:** no
chatbot, chat transcript or AI-generated page is cited; every fact traces to a fetched, human-authored
source. **Found with AI is labeled:** a source found through an AI search may be cited and carries
**[Found with AI]** where it is cited in published or teachable work; every source list records how each
source was found ("Found by"); "no AI sources were used" is claimed only where a check backs it for that
piece. Full rule: `gemini/witus/CLAUDE.md` §"Citation rule" (BAM, 2026-11-09 and 2026-12-09).

## Spelling rule — American English, always

Everything written in this ecosystem uses **American English spelling**: product copy, course and lesson
text, quiz items, docs, plans, commit messages, and agent output ("fiber" not "fibre", "color", "gray",
"center", "catalog", "organize", "program", "license" as the noun). Never change spelling inside a
quotation or the title of a cited work: a source is quoted as printed. When converting existing text,
skip quotations, blockquotes, bibliography entries and code, and prove the quoted passages are unchanged.
BAM's decision of 2026-10-08.

## Blog ledger rule — every blog post goes in the ledger the session it is written

BAM's blog (brandanthonymcdonald.com/blog, repo `claude/bam-landing-page`) has one ledger of every
post, live and waiting, numbered in publishing order: `gemini/witus/plans/playbook/*-blog-ledger.md`
(gitignored; synced to `witus.online/admin/library`). Read it before writing a post, so a topic is
not written twice. When a session in **any** repo drafts a blog post, add it to the ledger's Part 2
in the same session (slug, title, app, branch, publish task, gate, check result), placed after any
post it links to; then rename the file to today's date, update its row in `00-library-index.md`, and
re-render its PDF (`npm run library:pdf -- <file>` in witus). "Published" means listed in
`https://www.brandanthonymcdonald.com/feed.json`, not merged. Publishing order is BAM's call. Full
rule: `gemini/witus/CLAUDE.md` §"Blog ledger rule".

## Authoritative-values rule — never assert guessed external values

When a value is owned by an external system (DNS/registrar, a host like Vercel, a third-party API,
or another ecosystem app's URLs/routes/IDs/env/schema), read it from the authoritative source; don't
hardcode a guessed default and present it as correct. If you must ship a fallback, label it as a
fallback in both UI copy and a code comment. Verify by behavior (does the flow work?), not by
exact-match against a guess. When unsure, flag or ask — never assert. Full rule:
`gemini/witus/CLAUDE.md` §"Authoritative-values rule".

## Preview-branch cleanup rule — no preview deployment may leave a paid resource behind

Every repo deployed on Vercel with a Neon database through the Vercel-managed integration gets a Neon branch named `preview/<git-branch>` per preview deployment. Neon deletes that branch only when the Vercel **deployment** is deleted, and Vercel keeps preview deployments for six months by default (a project with fewer than about 20 preview deployments may never delete any). Stale branches count toward the plan's branch limit and are billed as extra usage. BAM was charged over $100 in each of two months this way (2026-10-15).

**Required in every Neon repo:**
1. The workflow `.github/workflows/neon-preview-cleanup.yml` (canonical copy in `gemini/witus/.github/templates/`, synced by `node scripts/sync-preview-cleanup-workflow.mjs --write`): on `pull_request` `closed`, run `neondatabase/delete-branch-action@v3` against `preview/${{ github.head_ref }}` with `vars.NEON_PROJECT_ID` and `secrets.NEON_API_KEY`. Do not edit the synced copy; edit the template and re-sync.
2. The GitHub repository variable `NEON_PROJECT_ID` and secret `NEON_API_KEY` set (operator task; the workflow fails loudly without them). **The key is project-scoped and unique to that project** (Neon Console → Organization settings → API keys → Create new → Project-scoped; or `neon api-keys create --name <name> --project-id <id>`), so a leak reaches one database. A project-scoped key still has Editor access to every branch in its project: the `preview/` name filter in code is the real guard, and the key never reaches client-side code. The hub (witus.online) holds the map of all project keys as `NEON_PROJECT_KEYS` for its `/admin/cost-cleanup` page; `scripts/neon-key-plan.ts` prints or mints them.
3. The Vercel project's **Deployment Retention Policy → Pre-Production Deployments** set to the shortest duration (dashboard, per project).
4. A branch created by hand for a preview or an experiment carries `expires_at` (Neon branch expiration, 30 days maximum); never create one without it.

**Supabase repos** (CentenarianOS and Work.WitUS share one project; Tour Manager OS has its own): no persistent branches; preview branches only through the GitHub integration, which deletes them when the PR closes. **MongoDB Atlas repos** (FlashLearnAI, bam-landing-page): the integration creates no per-preview resources; cost is the cluster tier, nothing to clean.

**Claude's part:** when a session adds a Neon database to a repo, it adds the workflow in the same change and files the variable/secret step as an operator task. When a session sees preview branches older than the PR that made them (`npx neonctl branches list --project-id <id>`), it lists them for BAM instead of assuming the integration cleaned up. Source for the Neon behavior: https://neon.com/docs/guides/vercel-branch-cleanup (read 2026-10-15).

## Email rule — Mailgun for witus.online apps; CentenarianOS uses Resend

Apps that send from the witus.online domain use **Mailgun** (env `MAILGUN_API_KEY`, `MAILGUN_DOMAIN`;
witus-inbox is the reference), because Mailgun sends from that domain. **Exception: CentenarianOS** sends
through **Resend** from centenarianos.com (env `RESEND_API_KEY`, `RESEND_FROM_EMAIL`), BAM's choice of
2026-12-05, to show a second tool in the ecosystem: keep it on Resend and do not move it to Mailgun. In every
other app, never add Resend or a second mailer (an SMTP client such as nodemailer) as a dependency, and never
name Resend in a PRD, brief, README, CLAUDE.md or cloud prompt; when a doc for another app says Resend, fix it
in the same change. flashlearn-ai is Mailgun-only since 2026-12-07: its unused Resend package and an SMTP path
were removed, and a test there fails if another mailer comes back. **Why:** Create.WitUS's
PRD, CLAUDE.md and README kept specifying Resend after Mailgun was chosen, so the wrong mailer resurfaced in
later sessions (BAM, 2026-10-23: "ensure we don't have this error again"); CentenarianOS is the one deliberate
exception (BAM, 2026-12-05: "I'd like to use resend for this repo to show use of different tools in ecosystem").

## Post-deploy automation rule: no step after a deploy is run by hand

Any step that must run after a deploy (database migrations, seeds of reference data, search or cache
rebuilds, content syncs) is automated:

1. **A workflow runs it.** It triggers on the push to `main` that changes its inputs (a `paths:`
   filter, such as the migrations folder) and also has `workflow_dispatch`, so it can be run on
   demand. Use a `concurrency` group so two runs never overlap, and fail closed when a secret is
   missing. Write a summary of what ran to `$GITHUB_STEP_SUMMARY`.
2. **Secrets live in the CI secret store**, set by piping a CLI into `gh secret set`, so no value is
   pasted or shown: `neon connection-string --project-id <id> | gh secret set NEON_DIRECT_URL --repo dapperAuteur/<repo>`.
3. **A manual fallback is written down.** The repo's tracked operations runbook (`docs/`, such as
   `docs/05-operations.md`) has the exact commands to run the same step from a laptop, for the day the
   workflow is broken.
4. **It can be run from the witus.online admin.** The admin's post-deploy page lists every app's steps
   with a Run button that dispatches the workflow through GitHub's `workflow_dispatch` API and shows the
   last run's status. Until that page exists, the Actions tab's **Run workflow** button is the manual
   trigger. Register each new workflow there when you add it.

Reference implementation: invest-witus `.github/workflows/migrate-production.yml` and its
`docs/05-operations.md`. When a session adds a migration or another post-deploy step to a repo that
has no such workflow yet, it adds the workflow in the same change and files the secret step as an
operator task. **Why:** on 2026-10-28 invest-witus migrations needed a connection string pasted into
a terminal four times in one evening; every project variable was Sensitive, so `vercel env pull`
and `vercel env run` could not help, and a missed migration left pages answering 500. Full rule:
`gemini/witus/CLAUDE.md` §"Post-deploy automation rule".

## Roadmap rule: every repo keeps `docs/roadmap.md` current

Every ecosystem repo keeps a tracked `docs/roadmap.md` in this format. The witus.online admin page
`/admin/roadmap` reads it from `main` of every repo, so it is how BAM sees where each app stands.

```
---
app: <slug>
name: <display name>
stage: idea | vetted | building | alpha | beta | live | paused | retired
url: <optional>
updated: YYYY-MM-DD
---

## Live now
- ...
## In progress
- ...
## Next
- ...
## Backlog
- ...
## Blocked on
- ...
```

1. **Update it in the same change** that ships a feature (move the item to Live now), starts a branch
   of planned work (In progress), adds a backlog item, or hits or clears a blocker (Blocked on). Set
   `updated` to today's date and change `stage` when the app moves on.
2. **A new app gets one on day one**, as part of onboarding. An app with no repo of its own keeps
   `docs/roadmaps/<slug>.md` in the witus repo instead, and gets an entry in witus
   `lib/roadmap/registry.ts`.
3. **One line per item**, plain words, with a plan or task number when there is one. Nested bullets
   are detail under an item. Leave a section out rather than writing "None".

The page flags a roadmap as possibly stale when `main` has commits more than 14 days newer than the
file's last change. Onboarding step: `gemini/witus/CLAUDE.md` §"Ecosystem onboarding rule"; app
list: `gemini/witus/lib/roadmap/registry.ts`.

## Coding conventions

UI/UX/DX conventions (a11y, component patterns, TypeScript, microcopy, git-commit vocabulary, the
default Neon+Drizzle+pnpm+Vitest stack) are consolidated in `gemini/witus/docs/shared-ui-ux-dx.md`.
Read it before writing UI or API code. Two repos are grandfathered on Supabase+Jest and documented
there as exceptions. Since v2 of that file (2026-12-15, BAM's 2026-12-07 instruction), every app shows a
System / Light / Dark theme switch and says which mode it is showing; existing apps add it with their next
UI change, no sweep is scheduled.

<!-- END:witus-shared-rules v14 -->

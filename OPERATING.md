# Operating Learn.WitUS — migrate, seed, keep content current

The one place for the commands to run the app and keep courses/content correct. Same content is
in the in-app **Help Center** (`/help` → "Keeping courses & content current"). Update this file
whenever a migration or seed is added.

All commands run from the repo root. Local uses `.env.local`; the `:prod` variants load `.env.prod`
(both gitignored). Every seed, `reassign:instructor` and `field-log:import` need `PLATFORM_OWNER_EMAIL`
in that file (§3b) and stop before writing anything when it is missing. `pnpm` is the package manager.

---

## 1. The golden rule after merging any branch

**Migrate first, then seed.** Code alone never changes what learners see — courses render from the
**database**, so a content edit only goes live after its seed re-runs.

Migrations run **by themselves** after a merge to `main` that changes `src/db/migrations/`
(GitHub Actions, "Migrate production database"; see §3a). `seed:courses`, the WELL, Neuromatch,
LangChain and Taster seeds, and the RAG index run **by themselves** after a merge that changes a course file or the
seeding code (GitHub Actions, "Seed production courses"; see §3b). Check both runs went green. The other
seeds (§4) are still run by hand, through `pnpm seed`:

```bash
pnpm seed status --prod     # read-only: what differs from its file on production, and the command for each
pnpm seed <course> --prod   # run the seed that owns that course, then check that it landed (§4)
pnpm db:migrate:prod        # only if the automatic run failed or the secret is not set yet (§3a)
pnpm seed courses --prod    # only if the automatic seed run failed (§3b); likewise well, neuromatch, langchain, sommelier
```

`pnpm seed` finds the seed that owns a course, so you never need to know which one it is.

---

## 2. Fresh database, in order

```bash
pnpm db:migrate:prod        # 1. schema (all migrations, currently through 0024)
pnpm seed:tenants           # 2. tenants FIRST (BVC + Learn.WitUS + test tenant). Everything needs this.
pnpm seed:owner             # 3. platform owner / instructor (the PLATFORM_OWNER_EMAIL account)
pnpm seed:map               # 4. Commodity Map + growing belts + languages atlas
pnpm seed:languages         # 5. language courses
pnpm seed:courses           # 6. civics, AI ladders, hoodoo, Ed.L.D., etc. (most authored courses)
pnpm seed:langchain         # 7. the 3 LangGraph courses (AI & Technology)
pnpm seed:health            # 8. NASM / ECS / Read-Your-Body
pnpm seed:faa               # 9. FAA Part 107 (needs the gitignored content/drone-curriculum/)
pnpm seed:bvc:real          # 10. real BVC episode content
pnpm seed:speedway          # 11. ElementaryMBA: Speedway, Robotics/STEAM, Young Makers
pnpm seed:demo              # 12. demo account (brand_admin on Acme) + baseline — needs
                            #     DEMO_VISITOR_USER_EMAIL set; re-run after reseeding Acme content
```

Every seed is **idempotent** (upserts by slug), so re-running is always safe. `seed:tenants` must
come before any content seed.

---

## 3. Migrations

- **Apply pending:** `pnpm db:migrate:prod` (drizzle-kit applies each `src/db/migrations/NNNN_*.sql`
  in number order; already-applied ones are skipped).
- **After changing the schema** (`src/db/schema/*.ts`): `pnpm db:generate` creates the next
  migration; commit it; then `db:migrate:prod` on deploy. **Never** ship a schema change without its
  migration, or the next prod deploy 500s on the missing column.
- Current head: the last entry in `src/db/migrations/meta/_journal.json`.

### 3a. Automatic migrations (`.github/workflows/migrate-production.yml`)

**The automatic path.** A push to `main` that changes anything under `src/db/migrations/` (the
`out` folder in `drizzle.config.ts`; `tests/migrate-workflow.test.ts` fails if the two drift apart)
runs the workflow **Migrate production database**. It installs the app, then runs
`scripts/migrate.ts` (the script behind `pnpm db:migrate:prod`) with the repository secret
`NEON_DIRECT_URL` mapped onto `DATABASE_URL_UNPOOLED`. Drizzle applies only the pending migrations
and records each in `drizzle.__drizzle_migrations`, so a second run is a no-op. The run's summary
page says how many it applied, how many the database records, and the latest migration in the repo.
Runs never overlap and are never cancelled midway (a second merge waits). Vercel deploys the same
push at the same time, so keep migrations additive: the old code must keep working on the new schema
for the minute the job takes.

**Seeds are not run by this workflow;** `seed:courses` has its own (§3b), which waits for this one.

**The secret, set once** (no value is pasted anywhere; GitHub masks it in every log):

```bash
neon connection-string --project-id <witus-learn Neon project id> \
  | gh secret set NEON_DIRECT_URL --repo dapperAuteur/witus-learn
```

- `neon connection-string` prints the **direct** (unpooled) string unless you pass `--pooled`
  (`--pooled` defaults to false), for the project's default branch. That is production unless the
  Neon console shows a different default; check before setting the secret. Migrations need the
  direct string.
- The project id is in the Neon console (project settings). The repository variable
  `NEON_PROJECT_ID`, set for the preview-branch cleanup workflow, names the same project, so
  `--project-id "$(gh variable get NEON_PROJECT_ID --repo dapperAuteur/witus-learn)"` works too.
- If the project has more than one database or role, pass `--database-name` and `--role-name` with
  the names the Neon console shows, so the string points at the app's database.
- Without the secret the job fails at its first step with
  `::error::Set the repository secret NEON_DIRECT_URL ...`, and nothing else runs.

**Run it by hand (no merge needed).** GitHub, the repository's **Actions** tab, **Migrate production
database**, **Run workflow** on `main`. Or from a terminal: `gh workflow run migrate-production.yml
--repo dapperAuteur/witus-learn --ref main`, then `gh run watch`. (A witus.online admin page with a
Run button for every app's post-deploy steps is planned; until it ships, this button is the trigger.)

**Manual fallback (the laptop).** The same thing the job does, from `.env.prod`:

```bash
pnpm install --frozen-lockfile
pnpm db:migrate:prod        # tsx --env-file=.env.prod scripts/migrate.ts
```

`.env.prod` needs `DATABASE_URL_UNPOOLED` (preferred) or `DATABASE_URL` for production; see
`scripts/db-url.ts` for every name it accepts. Expected output ends with a line like
`Migrations applied: 1 new this run; N recorded in drizzle.__drizzle_migrations; N in the repo (latest 00NN_name).`
A second run says `0 new this run`.

**Check what production has applied** (read-only):

```sql
SELECT count(*) AS applied, max(created_at) AS latest_ms FROM drizzle.__drizzle_migrations;
```

### 3b. Automatic seeds and RAG index (`.github/workflows/seed-production.yml`)

**Why it is safe now.** Seeds used to overwrite lessons teachers edited in the app. The seeder now
records what it last wrote to each lesson (`lessons.seed_hash`). A lesson edited in the app since then
is **left alone and reported**: the seed log says `edited in the app: <course>/<lesson>`, and the
lesson's instructor and the platform owner see a warning on `/teach` (and the owner on `/admin`) on
every visit until they open the course's Teach page, compare the app's text with the file's, and
choose **Keep the app edit** (quiet until the course file changes again) or **Take the course file's
version**. A lesson with no `seed_hash` yet (the first seed after migration 0074) is written as seeds
always did, so an in-app edit made before that first run is not protected. The code is
`src/lib/seed-drift.ts`.

**The automatic path.** A push to `main` that changes `scripts/data/**`, `scripts/seed-courses.ts`
or the seeding code runs **Seed production courses**: it waits for this commit's migration run,
applies pending migrations (a no-op when §3a already did), runs `scripts/seed-courses.ts` (the script
behind `pnpm seed:courses:prod`), then the three other seeders whose every input is in git,
`scripts/seed-well.ts`, `scripts/seed-neuromatch.ts`, `scripts/seed-langchain.ts` and `scripts/seed-sommelier.ts` (the BVC Tasters) (plans/106 step 4;
they run even when the main seed failed, and any failure fails the job), then re-indexes exactly the
courses whose content those seeds changed with `scripts/rag-index.ts --courses-file` (the script behind
`pnpm rag:index:prod`; throttled, see §5a). The run summary lists the drift per seeder and one
`ok`/`FAILED` line per indexed course. Re-running it is safe: unchanged lessons are rewritten with the
same content and nothing is re-indexed.

Which seeders the workflow runs is `automatic` in `scripts/lib/seed-catalog.ts`.
`tests/seed-catalog.test.ts` walks each one's imports (`scripts/lib/seed-inputs.ts`) and fails when one
would read a file a fresh checkout does not have, or when the workflow and the catalog disagree. To make
another seeder automatic, mark it there and add its script to the workflow's seed loop and `paths:`.

**Run it by hand.** Actions, **Seed production courses**, **Run workflow** (inputs: whether to seed,
and which courses to index: `seeded`, `changed-only` for every previously indexed course that is
stale, `needing` for every course never indexed or stale, or `none`). Or
`gh workflow run seed-production.yml --repo dapperAuteur/witus-learn --ref main -f rag=changed-only`.

**The secrets, set once** (piped, never pasted; GitHub masks them). `NEON_DIRECT_URL` is the same
secret as §3a. The Mistral key (embeddings since migration 0076; the old `GOOGLE_GEMINI_API_KEY`
secret is no longer read by this workflow). And the platform owner's address, `PLATFORM_OWNER_EMAIL`:
every seed reads it through `scripts/lib/owner.ts` to match or create the owner's instructor account.
It is the variable the app already reads (`src/lib/env.ts`); the scripts used to carry the address
themselves, and task 394 (2026-11-09) moved it here so it is not written in this public repository.
A seed with the variable unset throws, naming it, before it writes anything.

```bash
grep '^MISTRAL_API_KEY=' .env.prod | cut -d= -f2- | tr -d '"' \
  | gh secret set MISTRAL_API_KEY --repo dapperAuteur/witus-learn
grep '^PLATFORM_OWNER_EMAIL=' .env.prod | cut -d= -f2- | tr -d '"' \
  | gh secret set PLATFORM_OWNER_EMAIL --repo dapperAuteur/witus-learn
```

Without any of the three, the job stops at its first step with `::error::Set the repository secret ...`.

**Manual fallback (the laptop).** `.env.prod` must carry `PLATFORM_OWNER_EMAIL` as well as the database
URL; `seed:courses:prod` stops with an error naming the variable otherwise.

```bash
pnpm install --frozen-lockfile
pnpm db:migrate:prod
SEED_REPORT_PATH=/tmp/seed-report.json pnpm seed:courses:prod   # prints "Seed drift: N course(s) changed, ..."
for s in well neuromatch langchain sommelier; do SEED_REPORT_PATH=/tmp/seed-report-$s.json pnpm seed:$s:prod; done
for f in /tmp/seed-report*.courses.json; do pnpm rag:index:prod --courses-file "$f"; done  # or --course <slug> [--tenant <slug>]
pnpm rag:list:prod                                               # what still needs indexing
```

Expected seed output ends with `Seed drift: ... course(s) changed, ... lesson(s) left as edited in the
app ..., ... lesson(s) baselined.` and `Done.`

### 3c. CYOA crossroads index (the last step of `seed-production.yml`)

The "where next" crossroads on a CYOA course's lesson player read `lesson_embeddings.embedding_v2`,
Mistral `mistral-embed` vectors (1024 dimensions) **since migration 0079** (BAM, 2026-11-03: "move CYOA
to Mistral"; it was Gemini `gemini-embedding-001`, 768, and production has no Gemini key). Each row also
stores `content_hash`, the md5 of the title and text it embedded, so a lesson **needs embedding** when it
is published and has no v2 vector or its title or text changed since. A lesson that needs one still shows
**Continue** and **Unexpected path**, just no **Related** or cross-course picks. The legacy 768-dim
`embedding` column stays for the deployed code during the switch and is dropped later (plan 99).

**The automatic path.** Every **Seed production courses** run (§3b) ends with
`scripts/cyoa-index.ts --needing` (the script behind `pnpm cyoa:index:prod`), after the migrations and
even when the seed or the RAG step failed. It embeds only the missing or changed lessons of courses
whose navigation is CYOA, so a run with nothing changed embeds nothing. Same embedder, pacing and 429
retries as §5a. Publishing a course and the course page's **Re-index crossroads** button run the same
indexer for one course.

**The one-time backfill after 0079.** Every CYOA lesson needs a v2 vector once. Actions, **Seed
production courses**, **Run workflow** with seed off, rag `none`, cyoa `needing`:

```bash
gh workflow run seed-production.yml --repo dapperAuteur/witus-learn --ref main -f seed=false -f rag=none -f cyoa=needing
```

The run summary prints `CYOA courses: N; published lessons: M; needing embedding: K.`, one `ok`/`FAILED`
line per course and a `Done:` line. Run it again and K is 0.

**Manual fallback (the laptop).**

```bash
pnpm db:migrate:prod                 # applies 0079 if it hasn't run
pnpm cyoa:index:prod --list          # read-only: every CYOA course and how many lessons need embedding
pnpm cyoa:index:prod --needing       # the backfill; --all re-embeds everything
pnpm cyoa:index:prod --course <slug> [--tenant <slug>] [--force]   # one course
```

Needs `MISTRAL_API_KEY` in `.env.prod` (for everything but `--list`). Exit code 1 when any course
failed, after trying all of them.

### 3d. Path certificates backfill (`.github/workflows/backfill-path-certificates.yml`)

A **path certificate** is the stored record that a learner finished every course of a named set
(`src/lib/specializations.ts`; table `path_certificates`, **migration 0087**; rules at the top of
`src/lib/path-certificates.ts`). The completion route stores one, and sends its one email, the moment
a set is earned. The backfill covers the learners who had already earned a set before the table
existed, or before a new set was added to the rule file. It sends **no email**.

**The automatic path.** A push to `main` that changes the rule file, `src/lib/path-certificates.ts`,
`src/lib/path-certificate-store.ts` or the script runs the workflow **Backfill path certificates**. It
waits for that commit's migrate and seed runs, applies pending migrations itself (a no-op when the
migrate job already did), then runs `scripts/backfill-path-certificates.ts`. It is idempotent: a second
run mints nothing. The run summary prints one line per school (`ok`, `none` or `FAILED`) with set slugs
and counts, never a name, an address or a token, and a `Done:` line.

**Run it by hand (no merge needed).** Actions, **Backfill path certificates**, **Run workflow** on
`main`; tick **list** for a read-only count. Or:

```bash
gh workflow run backfill-path-certificates.yml --repo dapperAuteur/witus-learn --ref main            # mint
gh workflow run backfill-path-certificates.yml --repo dapperAuteur/witus-learn --ref main -f list=true  # count only
```

**Manual fallback (the laptop).**

```bash
pnpm db:migrate:prod                     # applies 0087 if it hasn't run
pnpm certificates:backfill:prod --list   # read-only: per school, how many certificates would be minted
pnpm certificates:backfill:prod          # mint them
```

Same secret as the migrate workflow (`NEON_DIRECT_URL`, §3a); nothing new to set. A school whose
gamification setting is "off" gets no certificate for a set that has a badge, by design.

**To add a set,** run `pnpm set:draft <series-slug>`: it prints a definition from the series' registered
courses, in series order, to paste into `SPECIALIZATIONS`, and lists what to settle first (an emoji, the
description, a private leg, parallel tracks, a slug already taken). Add, never rewrite: a set people
have earned keeps its legs. Merging the paste runs the backfill above.

### 3e. Correcting a path certificate by hand

There is no admin "revoke" on purpose (`src/lib/path-certificates.ts`, rule 2): a wrong award is a bug
to fix in code and data, not a button. Until a first real mistake shows that a withdraw command is worth building
(follow-ups idea 2A: `withdrawn_at` and a reason shown on the public page), this is the by-hand fix.
Copy the operator-task template at the end of this section into `plans/user-tasks/`, fill it in, and
work through it there, so the saved row and the reason stay on record.

**First, find the cause, and fix it before touching the certificate.** A path certificate is minted
from `course_completions`, so deleting the certificate alone does not hold: the completion route
re-mints it (and sends its email again) the next time that learner finishes any course in that school,
and the backfill re-mints it silently on the next push that changes the rule file.

| Cause | Fix the cause | Then the certificate |
|---|---|---|
| A course completion that should not exist (a test account, a progress bug) | Delete that `course_completions` row. It also takes away that course's own certificate, whose `/verify/<token>` page then 404s: decide that on purpose | Delete it (below) |
| The learner asks for it to be removed | Their completions are real, so there is no bug | Deleting it alone does not last. The lasting ways are removing the completions behind it (the row above) or deleting the account: BAM decides |
| A set definition with a wrong leg | A code fix, never an edit of the live set's legs (add, never rewrite). Talk to BAM first | Usually leave it: rules 1 and 3 keep a record as earned even when a set or its courses change |

**SQL, run in the Neon console against production.** Replace `<token>` with the token at the end of the
certificate's address, `/verify/path/<token>`. Run each step on its own and read the result before the
next.

```sql
-- 1. Preview. Which certificate, whose, in which school, and the completions behind it.
SELECT t.slug AS school, u.email, pc.specialization_slug, pc.title, pc.earned_at, pc.courses
FROM path_certificates pc
JOIN tenants t ON t.id = pc.tenant_id
JOIN users u ON u.id = pc.user_id
WHERE pc.verification_token = '<token>';

SELECT c.slug, cc.completed_at, cc.verification_token AS course_certificate_token
FROM path_certificates pc
JOIN courses c ON c.tenant_id = pc.tenant_id
  AND c.slug IN (SELECT jsonb_array_elements(pc.courses)->>'slug')
JOIN course_completions cc ON cc.course_id = c.id AND cc.user_id = pc.user_id
WHERE pc.verification_token = '<token>'
ORDER BY cc.completed_at;

-- 2. Keep the row. Copy the whole cell into the operator task: it is the rollback.
SELECT row_to_json(pc) FROM path_certificates pc WHERE pc.verification_token = '<token>';

-- 3. Apply. Expect exactly one row back.
DELETE FROM path_certificates WHERE verification_token = '<token>' RETURNING specialization_slug, earned_at;

-- 4. Rollback, only if step 3 was a mistake. Paste the saved JSON between the quotes.
INSERT INTO path_certificates
SELECT * FROM json_populate_record(NULL::path_certificates, '<saved row JSON>');
```

After step 3 the certificate's public page 404s, the same answer as a token that never existed. The
dashboard's Credentials row is computed from completions, so it shows the set as earned again until the
cause is fixed: that is the check that the cause really is fixed.

**Operator-task template** (`plans/user-tasks/NN-correct-path-certificate-<short>.md`):

```markdown
# NN. Correct a path certificate: <set title>, <school>

**Scope tag:** witus-learn · production data
**Status:** open

## What + why
- Certificate: /verify/path/<token> (set <specialization_slug>, school <school>)
- Why it is wrong: <what happened, and how it was found>
- Cause fixed first: <the completion removed, or why there is nothing to fix>
- Blocks: nothing; a wrong record stays public until this is done.

## Steps
1. Preview (OPERATING.md §3e step 1). Paste both results here.
2. Keep the row (step 2). Paste the JSON here: <row JSON>
3. Apply (step 3). Paste the one returned row here.
4. Open /verify/path/<token>: it should 404.

## What Claude will use
Nothing: production data is changed by hand only.

## How to mark done
Step 4 shows a 404 and the saved row is in this file. Move it to `completed/`.

## Related
OPERATING.md §3e · src/lib/path-certificates.ts rules · follow-ups idea 2A (withdraw command)
```

---

## 4. Which seed owns which course, and did the seed land? (`pnpm seed`, plans/106)

There are 17 seed scripts; 11 of them seed courses. Nobody has to keep the map in their head, and this
runbook no longer keeps a hand-written copy of it (the last one had gone stale): the catalog in
`scripts/lib/seed-catalog.ts` is the map, and `tests/seed-catalog.test.ts` fails when a seed script is
missing from it.

```bash
pnpm seed list                       # every seed, its courses, and what it needs on this machine
pnpm seed list <course>              # which seed owns a course (a course on two schools can have two)
pnpm seed status --prod              # read-only: every course compared with its file on production
pnpm seed status --prod <course>     # just one course, or one seed: pnpm seed status --prod speedway
pnpm seed <course or seed> --prod    # run it, then read production back: "Landed" or "Did not land"
pnpm seed behind --prod              # run every hand-run seed that has a course behind its file
pnpm seed bvc-real --prod -- --allow-retire   # arguments after -- go to the seed script
```

**How `status` decides.** It hashes each lesson of each course file exactly as the seeder does
(`scripts/lib/seed-lesson-content.ts`, shared by both) and compares the hash with the lesson row, by the
seeder's own rule (`decideSeedAction`, `src/lib/seed-drift.ts`): **behind** means the next seed would
write the lesson, **edited in the app** means the next seed would keep a teacher's edit and report it.
It also counts **published lessons the file no longer has** (a lesson cut or renamed): the next seed
unpublishes the ones a seed wrote, and the ones no seed ever hashed are only reported, because they may
be a teacher's own lessons. When a behind lesson was last written before seed hashes existed (migration
0074), status says so: a seed overwrites those, and an edit made in the app before then cannot be told
from an old file. Check those before seeding. It compares lesson content only, not course fields such as
the description or series code.
It runs in a read-only transaction, so Postgres refuses any write. A course whose file is not on this
machine (Speedway's generated text, the BVC CSVs, the health modules, the FAA files, the private
courses) is listed as "cannot compare here".

**No seed deletes a lesson** (plans/106 step 3). Every seed updates lessons in place by slug, so a lesson
keeps its id, its progress, its quiz attempts and its notes across re-seeds, and a lesson edited in the app
is kept and reported (§3b). A lesson cut from its file is unpublished, never deleted, and comes back if
someone republishes it in the app. So the old "count first, then re-seed" step for Speedway is gone.

**Production is refused off `main`.** Seeding production from a branch would put that branch's course
text live before it merges, so `pnpm seed ... --prod` stops unless you are on `main` or add
`--allow-branch`.

**`courses`, `well`, `neuromatch`, `langchain` and `sommelier` run by themselves** (§3b); `pnpm seed behind --prod`
leaves them to the workflow and tells you to check its run instead. The others run from a machine that
has their files: Speedway (`scripts/data/speedway-course.ts`, generated), `bvc-real` (`content/bvc/`),
`health` (the NASM and ECS modules), `faa` (`content/drone-curriculum/`), `languages` (`content/language/`
for the glossaries; without it the lessons seed and the glossaries are skipped) and `local-private`
(`content/private-courses/`). `pnpm seed list` prints the same split, and the catalog test keeps it true.

The old commands (`pnpm seed:speedway:prod` and the rest) still work and run the same scripts.

Every course seed runs as the owner: it matches or creates the instructor account by
`PLATFORM_OWNER_EMAIL` (§3b), so that variable must be in the env file the command loads.

Course source lives in `scripts/data/<slug>-course.ts` (or `scripts/data/langchain/<repo>/` for the
LangGraph courses). **Edit the source → re-run that seed** to push it live.

---

## 5. Keeping content current (typical loop)

1. Edit the course in `scripts/data/…` (or the LangGraph `course.json` + `.md`).
2. `pnpm typecheck` and `pnpm test` locally.
3. Commit + push; merge to `main`.
4. On the deploy: `pnpm db:migrate:prod` (if the schema changed) then the owning seed from §4.
5. Verify: open the course; check lessons render, quizzes score, recall cards reveal.

Teachers can also edit lesson text, glossary, sources, and recall prompts **in-app** on the
**Curriculum** tab under `/teach/<courseId>` — those save straight to the DB (no seed needed).

### 5a. RAG index (embeddings)

A course's **course chat** (one tool since 2026-11-03; it replaced the tutor and "Chat with the sources") answers from `source_chunks`, built by `indexCourse` in
`src/lib/rag/index-course.ts`, which three things call: the admin page **`/admin/rag`** (platform owner:
every course never indexed or changed since, each with **Run**, plus **Run all**, which works through
the list one course per request from the browser), `pnpm rag:index` (`scripts/rag-index.ts`), and
`seed-production.yml` (§3b). A seed that changes lesson text leaves that index stale until it is rebuilt.
(The CYOA crossroads index is a different table with the same embedder: §3c.)

**Embeddings are Mistral's `mistral-embed` (1024 dimensions) since migration 0076** (BAM, 2026-11-02;
it was Gemini `gemini-embedding-001`, 768, whose free tier failed `rag:index:prod` with 429s). They live
in `source_chunks.embedding_v2`; retrieval embeds the question with the same model and reads only that
column, so a chunk indexed before 0076 is not returned until its course is re-indexed. The model is in
the content hash's header, so **every course shows as "changed" after 0076 deploys: open `/admin/rag`
and press Run all.** The legacy 768-dim `embedding` column is left in place for the deployed code during
the switch and dropped by a later cleanup migration (plan 99).

```bash
pnpm rag:list:prod                                   # every course: never indexed / changed / current
pnpm rag:index:prod --course <slug>                  # one course (add --tenant <slug> for a shared slug)
pnpm rag:index:prod --course <slug> --all-tenants    # that slug in every school
pnpm rag:index:prod --needing --changed-only         # every course indexed before and changed since
pnpm rag:index:prod --needing                        # ...plus every course never indexed (many Mistral calls)
pnpm rag:index:prod --courses-file changed.json      # [{ "tenantSlug": "...", "courseSlug": "..." }]
```

- **Rate limits.** Learn's Mistral key reported `x-ratelimit-limit-req-minute: 60` on 2026-11-02, so
  the indexer paces requests to 60 a minute, and when a response says
  `x-ratelimit-remaining-req-minute: 0` it waits for the minute to turn. It sends chunks in batches
  (`POST https://api.mistral.ai/v1/embeddings`, at most 64 texts and about 8,000 estimated tokens per
  request: our own caps, since Mistral's API reference states none; one input may hold 8k tokens).
  On a 429 it waits the `Retry-After` header (or backs off 2 s, 4 s, 8 s... with jitter, capped at
  60 s) and retries the same batch. Progress prints as `batch 7/40, rate limited, waiting 16 s (retry 1/8)`.
  Price: USD 0.1 per million tokens (Mistral's model card, read 2026-11-02).
- **Env vars:** `MISTRAL_API_KEY` (required, sent only in the `Authorization: Bearer` header; Vercel
  production already has it), `RAG_EMBED_REQUESTS_PER_MINUTE` (default `60`),
  `RAG_EMBED_TOKENS_PER_MINUTE` (optional, no default), `RAG_EMBED_MAX_RETRIES` (default `8`
  consecutive 429s on one batch before that course fails).
- **Safe to re-run.** Everything is embedded before anything is deleted; the old chunks are swapped for
  the new ones in one transaction, so a failure leaves the previous index in place. A public-domain
  full text ingested with `--source-url` is kept on later runs without the flag, and a kept one with no
  1024-dim vector yet is embedded from its stored text (not fetched again).
- **What was indexed** is recorded per course in `course_rag_index` (content hash, `indexed_at`, chunk
  count). The hash covers the lesson titles and bodies and the citation text, so `rag:list` and
  `--needing` know which courses changed. A course indexed before this record existed shows as
  "changed" until it is indexed once more.
- Exit code 1 when any course failed (after trying all of them); each course prints one `ok` or
  `FAILED` line.

---

## 5b. Archived course editions (plans/101 section 5, migration 0086)

When a course is rebuilt under the course method, the old course is **archived**, not deleted: it
keeps every learner's progress, quiz attempts, notes and submissions, shows a banner saying why it
was replaced, leaves the default catalog, the public counts and the sitemap, takes no new
enrollments (the enroll route answers 409 and names the replacement), and sits under "Earlier
edition" on its series page. Slug rule (a): the replacement takes the canonical slug and the old
course moves to `<slug>-archived-<year>`. Readers: `src/lib/archived-edition.ts`. Writer:
`src/lib/archive-course.ts`, one transaction, two callers.

**The migration (0086, `src/db/migrations/0086_archived_course_editions.sql`)** adds three nullable
columns to `courses` (`archived_at`, `archived_reason`, `superseded_by_course_id`, a self FK with
`ON DELETE SET NULL`). Additive and idempotent (`ADD COLUMN IF NOT EXISTS`, the FK guarded), so the
code running before the deploy keeps working and a second run changes nothing. It applies itself
through `.github/workflows/migrate-production.yml` on the merge to `main`. **Manual fallback:**
`pnpm db:migrate:prod` from the laptop (section 3), then confirm with
`select column_name from information_schema.columns where table_name = 'courses' and column_name like 'archived%' or column_name = 'superseded_by_course_id';`
(three rows).

**Archiving one course, from the laptop:**

```
pnpm archive:course:prod --old <old-slug> --new <new-slug> --dry-run
pnpm archive:course:prod --old <old-slug> --new <new-slug> [--reason-file <path>] [--tenant <slug>]
```

`--old` is the course being retired, by its current (canonical) slug; `--new` is the replacement, by
the slug it was seeded under. One transaction: the old course becomes `<old-slug>-archived-<year>`
with `archived_at`, `archived_reason` and `superseded_by_course_id` set, and the new course takes
`<old-slug>`. The reason is plan 101 section 5's label with the new course's title and today's date
filled in, or the text of `--reason-file` as given. `--tenant` defaults to `learn-witus`. It refuses,
writing nothing, when the new slug does not exist in the tenant, the old course is already archived,
the target slug is taken, either slug names two courses, or both name one. `--dry-run` prints the
plan. The connection string comes from `.env.prod` and is never printed.

**Before the first run on a pair:** (1) the old course's file is out of the seed registry
(`scripts/lib/seed-registry.ts` / `STAGED_COURSES`) or its slug is changed to the archived slug, and
the new course's file uses the canonical slug. The seeder matches courses **by slug**, so a stale
registry entry would write the old lessons onto the replacement on the next `seed-production.yml`
run. (2) Approved cross-link decisions and other records keyed by course slug now point at the
replacement; that is slug rule (a) working as approved.

**From the site:** the platform owner has the same operation on `/teach/<course>` ("Archive this
edition": pick the replacement, preview, archive). That path clears both courses' cache tags at
once; after the CLI the public caches refresh within the hour (`PUBLIC_CACHE_SECONDS`), while the
course pages themselves read the new rows immediately.

**Verify:** the old URL `/<username>/<old-slug>` renders the replacement; `/<username>/<old-slug>-archived-<year>`
renders the banner; `/courses` no longer lists the old course and `/courses?archived=1` does;
`POST /api/courses/<old id>/enroll` answers 409 for a new learner.

## 6. Other operator tasks

- **In-app bug reports / feedback:** `pnpm reports:list` prints what learners filed via the
  "Report a problem" button (also at `/admin/reports`).
- **Deploy:** Vercel (Next.js App Router). Env vars in Vercel → Settings → Environment Variables.
- **Streaming:** paste a Viloud/Wave.Video embed at `/admin/live`, or set `RTMP_STREAM_PLAYBACK_URL`
  / `STREAM_EMBED_CODE` once as env vars (the app falls back to them).
- **Operator to-dos from a session** land in `plans/user-tasks/NN-*.md` (local, gitignored).
- **Demo account** ("Try the demo" on the Acme login page + its nightly reset cron): set
  `CRON_SECRET` / `DEMO_VISITOR_PASSWORD` / `DEMO_VISITOR_USER_EMAIL` in Vercel, add the Acme
  tenant's public host, then `pnpm seed:demo` once. See `plans/user-tasks/62-demo-account-setup.md`.
- **Test teacher and school-admin accounts** (roles for your own test addresses on ONE school,
  ElementaryMBA by default): `pnpm test-users:prod --instructor <email> --admin <email>
  [--learner <email>] [--school <slug>]`, then `--check` to read the result back. An address with an
  account gets the role at once; one without gets it on its first sign-in (magic link on any school,
  or Sign in with WitUS on learn.witus.online), through a pending grant (`pending_role_grants`,
  migration 0080) the sign-up hook claims. Refuses the platform owner's address, writes on no other
  school, and changes no course. See `scripts/lib/test-users.ts`.

# Learn.WitUS.Online

A standalone, **multi-tenant** Learning Management System for the WitUS ecosystem, cited,
media-rich courses hosted under multiple independent brands, each on its own domain, each
**strictly isolated** so a learner never perceives the others.

The launch tenant is **Better Vice Club (BVC)**: a cited, audio-first vice/drug-education
curriculum (21 commodity "episodes" across 3 seasons, coffee → khat) whose signature discovery
surface is the **Commodity Map**, an interactive world map, not a generic catalog.

BVC also carries a **Help lines** page at `/support` (help lines, treatment finders, peer support and
family resources, each linked to the organization's own site, values in
[src/lib/support-resources.ts](src/lib/support-resources.ts) with the page each was read on). Its text
buttons prefill the keyword an organization's page names (HOME, CONNECT, SHOUT, HELLO, AYUDA in Spanish and PARLER in French), in the
form Crisis Text Line's own buttons use (`sms:741741?&body=HOME`); Shout's copies Shout's own link
(`sms://85258?&body=SHOUT`), after the slashless form opened an empty message on a phone. Lines with no keyword stay
plain `sms:` links. It is
linked from the footer and the home page, from a notice on every BVC course, lesson and episode page
(above the content on the alcohol, tobacco and drug courses and kava), and from the age gate and the
safety page.
Learn.WitUS has the same page; there the notice shows only on its copies of the seven Season 1
episodes and their map pins (kava with the strong one), not on its home page or its other courses, and
its shared ecosystem footer carries no link. ElementaryMBA (white label) and every other school do not get it.

## Status

Live and in active development. For a plain-language view of what's shipped and what's coming, see
the **public roadmap at `/roadmap`** ([src/lib/public-roadmap.ts](src/lib/public-roadmap.ts)); the
owner-only in-app roadmap at `/admin/roadmap` ([src/lib/roadmap.ts](src/lib/roadmap.ts)) carries the
full per-branch engineering detail. See [docs/BUILD_PLAN.md](docs/BUILD_PLAN.md) for the phased plan
and [docs/spec/dedicated-lms/](docs/spec/dedicated-lms/) for the complete product specification (PRD,
data model, API surface, content/pedagogy, auth/billing, multitenancy, migration).

Recent: publish-time RAG auto-indexing (+ staleness badge), the assessment guardrail (`pnpm
check:reveals` and `pnpm check:assessment-fit` lints + the "Audit reveals" and "Audit assessment fit"
instructor tools, deterministic gate and advisory AI split), admin bulk-resolve for problem reports,
and Sentry error monitoring (wired, inert until a DSN is set; every event passes through the
`beforeSend` scrubber in [src/lib/sentry-scrub.ts](src/lib/sentry-scrub.ts), which strips identity,
cookies, auth headers, token-bearing URLs, `request.query_string` in all three shapes Sentry sends it
in, and any credential-named key in `extra` / `tags` / `contexts` / breadcrumbs, and degrades the
event to identifiers if the scrub itself throws). This public **`/roadmap`** page is new.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind v4 · Neon Postgres (+ pgvector) · Drizzle ORM ·
Better Auth (magic-link) · Stripe · Mailgun · Mistral `mistral-embed` (the course chat's source index and the CYOA crossroads index) · Gemini (one of the optional chat LLM providers) · Cloudinary.

## Multi-tenancy (the hard requirement)

- Tenants are resolved at runtime from the request **host** (`tenant_domains` → `tenants`); one
  deployment serves many domains. Adding a brand is a DB row + DNS, not a redeploy.
- Every content query flows through a mandatory **tenant-scoped data-access layer**
  ([src/db/scoped.ts](src/db/scoped.ts)); by-id / by-slug reads **404 across tenants** (never
  redirect). CYOA, embeddings, AI recommendations, search, sitemap, and OG/JSON-LD are all
  tenant-scoped. An **isolation test suite** (Phase 2) gates every later phase.
- Branding, legal pages, age-gate, Stripe descriptor, and email sender are all driven by the
  `tenants` row, never hardcoded, never client-supplied.
- **Age gates at two levels.** A school can gate its whole site (always 18), and a course can carry its own
  gate at **18 or 21** (`courses.age_gate_min_age`, migration 0089; set in course settings or by a seed's
  `ageGateMinAge`). The consent cookie holds the highest age a visitor confirmed, so a 21 course asks again of
  someone who confirmed only 18. The Wine Taster gates at 21; the BVC history episodes at 18.

## Public read API (`/api/v1`)

A read-only, per-tenant, **API-key**-scoped surface so an external app's backend (starting with
Wanderlust, renamed from Wanderlearn in 2026-08) can render real Learn.WitUS lesson content, `GET /api/v1/courses` (paginated,
`?limit=&offset=`), `GET /api/v1/courses/[id]`, and `GET /api/v1/courses/[id]/lessons/[lessonId]`
(full lesson body/media). The tenant comes **only** from `Authorization: Bearer <key>`, never the
host, never client input, and every response is **published + `visibility:"public"` only**. The two
reads that return LESSONS additionally require the course to be **vetted** (`courses.vetted_at IS NOT
NULL`), so an unvetted "Coming soon" course is listed by `GET /api/v1/courses` but its lessons 404;
see [src/lib/vetting.ts](src/lib/vetting.ts). A lesson's media is its own `contentUrl`: a tour from
the field (`lesson_tour_embeds`, see the Field Log section) is not included yet. Mint
keys at `/admin/api-keys` (owner/brand-admin). Every response includes a top-level `disclaimer`
field the consumer must display; see [src/lib/disclaimer.ts](src/lib/disclaimer.ts) and the
consumer's guide, `plans/wanderlearn-embed-integration.md`. Every response also carries
`schoolDisclaimer`: the calling school's name disclaimer from
[src/lib/school-disclaimer.ts](src/lib/school-disclaimer.ts) (ElementaryMBA's "not a degree" notice),
or `null` for a school without one; a consumer showing ElementaryMBA content must display it too. A chromeless
`/embed/course/[id]` iframe view is also available for embedding without calling the API directly.

**Paste-anywhere course card (no key).** `/embed/card/[courseId]` is a public, unauthenticated,
chromeless course card (title, description, price or Coming-soon state, click-through to the
course page on the tenant's own domain) designed to be iframed by ANY third-party site.
Instructors get a copy-paste snippet at `/teach/[courseId]/embed` (linked "Embed" from the course
manager). Published + public courses only; a vetting-locked course renders its public Coming-soon
face (no price, no offer); anything else 404s, never redirects. No API key appears anywhere in
the snippet — keys stay server-side on the `/api/v1` path. Framing headers are scoped in
`next.config.ts`: `/embed/*` alone sends `Content-Security-Policy: frame-ancestors *`; every
other route now sends `X-Frame-Options: SAMEORIGIN` + `frame-ancestors 'self'` (clickjacking
hardening — nothing outside `/embed/*` was ever meant to be framed by strangers). Click-throughs
are counted by the existing `/api/link/click` counter (`utm_source=embed-card`).

## Health check (`/api/health`)

**Point the uptime monitor here, not at the homepage.** A monitor on `/` can return 200 from a CDN
cache while Neon is down, so the site looks up while nobody can log in or load a lesson.
`GET /api/health` runs the cheapest possible liveness query (`select 1`) against the database on
every request and answers:

| Result | Status | Body |
| --- | --- | --- |
| Database answered | `200` | `{"ok":true,"checks":{"db":"ok"}}` |
| Database refused / errored | `503` | `{"ok":false,"error":"database_unreachable","checks":{"db":"fail"}}` |
| Database hung past 4s | `503` | `{"ok":false,"error":"database_timeout","checks":{"db":"fail"}}` |

Public and unauthenticated (a monitor cannot log in), so the payload is deliberately minimal: no
version, no env values, no counts, no tenant names, no user data. **The caught error never reaches
the response**, only one of the two fixed reason tokens above, because a Neon connection failure
routinely carries `DATABASE_URL` (password included) in its message. The failure is logged
server-side through Sentry instead. Responses are `Cache-Control: no-store` and the route is
`force-dynamic`.

It is **tenant-agnostic on purpose**: it never calls the tenant resolver, so an unknown host, a raw
`*.vercel.app` deployment URL, or a domain mid-DNS-cutover cannot make a healthy app read as down.
It answers "app + database alive", never "this brand exists". Covered by
[tests/health-route.test.ts](tests/health-route.test.ts).

## Observability & E2E

Error tracking (Sentry SDK, inert until `SENTRY_DSN` is set, every event through the
`beforeSend` scrubber) is described under [Status](#status) above and in the
[Health check](#health-check-apihealth) section. The rest of the observability story:

### Verifying a deployment can actually report its errors

```bash
pnpm verify:observability https://learn.witus.online          # one target
pnpm verify:observability https://learn.witus.online https://bettervice.club
pnpm verify:observability --env-file ../other-app/.env.local https://other-app.example
```

**Use it after a deploy, after any header or CSP change, and any time the error dashboard has been
suspiciously quiet.** Wiring browser error reporting into an app has three failure modes that look
identical from the outside, and two of them are invisible from the inside as well: the browser DSN
never reached the build; the DSN is there but the site's CSP forbids the ingest origin, so the
browser drops every report before it leaves the page while the *server* side keeps reporting
normally and the dashboard looks healthy; or the app cannot reach its database. Against a deployed
URL the script asserts four things and exits non-zero if any of them is not established:

| Check | What a pass means |
| --- | --- |
| `dsn-in-client-bundle` | The exact configured DSN string is present in the served HTML or in one of that page's own JS chunks. This is the only direct evidence the browser SDK will initialise at all. |
| `csp-allows-ingest` | Every enforced `Content-Security-Policy` on the response permits the ingest envelope endpoint, following the spec's `connect-src` then `default-src` fallback. Report-only policies are printed but never counted either way, since they cannot block. |
| `ingest-host-resolves` | The DSN's hostname resolves in DNS. Catches a mistyped region or a stale vendor domain, which the other two checks cannot see because they both derive from that same string. |
| `health-endpoint` | `/api/health` returns 200, with JSON that **affirms** health. |

Three properties are load-bearing, and none of them should be "simplified" later:

- **"Could not determine" reports as NOT verified.** Every check answers pass / fail / unknown and
  only a pass counts. A 200 that returns HTML, or JSON with no recognised health field, is `unknown`
  and fails the run. A harness that reports green when it could not actually look is worse than no
  harness, and this is the failure class that produced false-healthy signals three times.
- **No DSN is hardcoded.** It is read from `--dsn`, `--env-file`, the environment, or a `.env*` file
  in the working directory, and **the source is printed on every run**. There is deliberately no
  fallback value: with no DSN, the DSN and CSP checks report `unknown` and the run fails. The first
  live run showed why this matters, since this deployment's DSN points at Better Stack's
  Sentry-compatible ingest rather than at `sentry.io`. The ingest origin is always *derived* from
  whichever DSN is found.
- **Read-only.** GET requests only, only against the URL you name, and it never sends a test event,
  so running it costs no error quota and pollutes no project.

**Not in `pnpm lint`, on purpose:** it makes network calls, and a guard that fails on bad wifi is a
guard people learn to bypass. It is a post-deploy tool, not a commit gate. It also cannot prove that
events are *accepted* (only that they can be sent), that a route-specific chunk it never fetched
carries the init (pass `--page <route>` to widen), or that the project behind the DSN is enabled and
under quota. Other flags: `--health-path`, `--max-chunks`, `--timeout`, `--show-dsn`, `--json`.
Its judgment lives in pure functions in
[scripts/lib/observability-checks.ts](scripts/lib/observability-checks.ts), pinned by
[tests/verify-observability.test.ts](tests/verify-observability.test.ts).

### Distributed tracing

Traces go to **Honeycomb** over OTLP via `@vercel/otel` ([otel.config.ts](otel.config.ts), loaded
from `src/instrumentation.ts` **before** the Sentry configs — whoever registers the global tracer
provider first wins, and Sentry is told to stand down via `skipOpenTelemetrySetup` in
[sentry.server.config.ts](sentry.server.config.ts)). Service name is **`learn-witus`** — one
`service.name` for the whole deployment on purpose: tenant brand domains all serve this same app,
and spans carry the request host for per-tenant splitting.

- **Inert until the key is set**: `HONEYCOMB_INGEST_API_KEY_SECRET` (fallback `HONEYCOMB_API_KEY`).
  With neither var set, registration is skipped entirely — same inert-until-provisioned pattern as
  the Sentry DSN.
- **`/api/health` spans are dropped at the sampler** (`DropHealthChecksSampler`) — uptime monitors
  probe it around the clock, and those requests must not spend Honeycomb's free-tier event budget.
  Everything else is recorded unsampled.

### E2E + accessibility CI

Playwright specs live in `e2e/`; the gate runs in
[.github/workflows/e2e.yml](.github/workflows/e2e.yml) on `deployment_status` — it tests the **real
Vercel deployment URL** (preview → full suite, production → `@smoke` only, desktop project), so CI
needs no secrets, database, or env. There is deliberately no `webServer` block in
[playwright.config.ts](playwright.config.ts): this repo's dev server needs real env that CI and
fresh clones don't have. The suite runs desktop plus a 360px mobile project (the ecosystem charter
is mobile-first), and covered pages must pass an axe check with **zero serious or critical
violations** — minor/moderate findings are reported but don't gate. The gate is strict on purpose;
fix the page, not the gate.

- Local runs: `PLAYWRIGHT_BASE_URL=<url> pnpm exec playwright test` (local runs drive installed
  Chrome via `channel: "chrome"` — Playwright's bundled chromium doesn't support macOS 13; CI uses
  the bundled browser).
- If the Vercel project enables Deployment Protection, set the project's "Protection Bypass for
  Automation" secret as the `VERCEL_AUTOMATION_BYPASS_SECRET` Actions secret; public previews need
  nothing.

### Product analytics (PostHog)

PostHog is wired to the WitUS ecosystem standard (witus-online `lib/analytics/INTEGRATE.md`): one
shared US-region project, events labelled `app: "learn"`. Capture is **anonymous**:
`persistence: "memory"` (no cookie, no localStorage), no `identify()`, `autocapture` off, session
replay off. That is what lets it ship without a consent banner. The cost: every hard navigation
looks like a new visitor, so read "users" as "sessions" and never quote a unique-visitor number.

- **Files.** [src/lib/analytics/](src/lib/analytics/): `posthog-provider.tsx` and `capture.ts` are
  byte-for-byte copies of witus-online's (do not edit them here; change them upstream).
  `events.ts` is this app's event list. Mounted once in [src/app/layout.tsx](src/app/layout.tsx).
- **Send an event** only through `capture(EVENTS.x, { ... })` from `@/lib/analytics/capture`, never
  `posthog.capture()` directly. Name events `object_verb_past` and never put the app name in them.
- **Ingest proxy.** The browser posts to `/ingest`, which [next.config.ts](next.config.ts) rewrites
  to `us.i.posthog.com`, so ad blockers don't drop events. No route may start with `/ingest`, and
  the [src/proxy.ts](src/proxy.ts) matcher skips it. `skipTrailingSlashRedirect` is on (PostHog
  needs trailing slashes), so `proxy.ts` puts the `/page/ → /page` 308 back for page routes.
- **Env.** `NEXT_PUBLIC_POSTHOG_KEY` (the publishable `phc_` key) and `NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com`,
  set explicitly. With no key the provider is inert and the app works normally. Redeploy after
  setting either, since `NEXT_PUBLIC_*` is inlined at build time.
- **Check conformance** with witus-online's `scripts/check-posthog-conformance.mjs <path-to-this-repo>`.

### Synthetic traffic tag

Every request Playwright makes — the CI gate and the tutorial recordings alike — carries
`x-witus-origin-test: playwright-synthetic` (an `extraHTTPHeaders` entry in both Playwright
configs). The OTel layer surfaces it as the **`witus.origin_test`** span attribute
(`attributesFromHeaders` in [otel.config.ts](otel.config.ts)), so Honeycomb queries can include or
exclude synthetic traffic. Absent header = attribute absent = real user; queries about real users
exclude the attribute.

### Tutorial pipeline (tutorial-as-test)

Every user-facing tutorial is a **runnable Playwright spec** in `e2e/tutorials/*.tutorial.ts`,
driven by the helper in [e2e/tutorials/tutorial.ts](e2e/tutorials/tutorial.ts) — so a tutorial that
no longer matches the app **fails**, instead of quietly rotting as prose:

```bash
pnpm tutorial:record   # run the specs via playwright.tutorial.config.ts → video + step marks
pnpm tutorial:docs     # generate per-step markdown walkthroughs into docs/tutorials/
pnpm tutorial:video    # compose the narrated video from recordings + BAM's narration audio
```

Auth-gated tutorials **skip** (never fail) unless `TUTORIAL_STORAGE_STATE` points at a signed-in
Playwright storage state. Recordings, step marks, narration audio, storage states, and composed
video are all gitignored (`tutorial-output/`, `audio/`, `.auth/`, `docs/tutorials/video/`) — and
note that in this repo the generated walkthroughs under `docs/tutorials/` are **local-only too**,
because `/docs/` as a whole is gitignored here. The per-step narration master lives in the witus
repo at `plans/31-tutorial-narration-scripts.md`.

## Signed-out visitors: redirect, don't dead-end

Two guards in [src/lib/session.ts](src/lib/session.ts), and picking the wrong one is a visible bug:

| Guard | Signed-out result | Use it in |
| --- | --- | --- |
| `requireUserPage()` | `307` to `/login?next=<the page they wanted>` | **page components** |
| `requireUser()` | `403` via `forbidden()` | **API routes**, and the role guards built on it |

The split exists because the two callers need opposite things. A person needs a way forward, so a
page sends them to sign in and brings them back afterwards. An API caller needs a status it can
branch on: redirecting `/api/admin/*` would hand the admin UI's `fetch` an HTML sign-in page to
parse as JSON. **A missing session is "not signed in yet" (redirect); a session without the right
role is "not allowed" (403).** Role guards (`requireBrandAdmin` and friends) therefore keep using
`forbidden()` for the role failure itself.

`requireUserPage()` learns the current path from the `x-pathname` request header, which
[src/proxy.ts](src/proxy.ts) stamps on every matched request (request-side only, never sent to the
browser, and without the query string so no token in a URL rides along into a redirect). The
`?next=` value is validated by `safeNextPath()` in [src/lib/next-path.ts](src/lib/next-path.ts)
before anything redirects to it or hands it to the magic link as a `callbackURL`: absolute,
protocol-relative, backslash and control-character values all degrade to `/`, so the sign-in page
can never be turned into an open redirect for phishing.

`forbidden()` renders [src/app/forbidden.tsx](src/app/forbidden.tsx), a branded 403 that offers a
**Sign in** button when the visitor has no session and a way back to the home page when they do. It
never names the resource, the tenant, or the required role. Without that file Next renders its own
unstyled fallback, which is what produced the bare `NEXT_HTTP_ERROR_FALLBACK;403` page.

Covered by [tests/signed-out-redirect.test.ts](tests/signed-out-redirect.test.ts), which also fails
the build if any `(tenant)` page reaches for the API-shaped guard again.

## Ecosystem SSO: "Continue as ⟨name⟩" and "Sign out of WitUS everywhere"

**Both halves are gated to WitUS-branded surfaces, and that gate is the most important fact here.**
The condition is `isWitusBrandedHost(host) || tenant.flags.ecosystemSso === true`
([src/lib/witus-host.ts](src/lib/witus-host.ts)), resolved on the server from the request Host and
never from anything client-supplied. A white-label school on its own domain (bettervice.club,
elementarymba.com) gets **no button, no probe, and no IdP redirect on sign-out**: a single request to
`accounts.witus.online` would both reveal that the ecosystem exists and tell it that someone visited
that school. `flags.ecosystemSso` is owner-set, never tenant self-serve.

"Sign in with WitUS" is a better-auth `genericOAuth` provider (`providerId: witus`) against the
ecosystem IdP, registered only when `WITUS_OIDC_CLIENT_ID` is set
([src/lib/auth.ts](src/lib/auth.ts)) — an unconfigured deploy behaves exactly as it did before.

**"Continue as ⟨name⟩"** — `/login` renders the magic-link form immediately and, in parallel, asks
the IdP's `/api/ecosystem/session` (CORS, credentialed, 4s timeout) whether this browser already
holds a WitUS session; if it answers, the button relabels itself. **A blocked, failed, or timed-out
probe is completely invisible** — no error, no spinner, no layout shift — and that is the designed
state under Safari ITP and Firefox Total Cookie Protection, where the IdP's cookie never rides along
as a third-party cookie. The name is display copy from a cross-origin response and **is never a
credential**: identity is established only by the real OIDC code flow the click starts. A one-shot
marker (`sessionStorage` + `?sso=tried`, written *before* the redirect, never after) stops a stale
IdP session from looping the visitor, and the five "the IdP will not finish this without a human"
error codes return them to `/login` with no error page. Full reasoning:
[src/lib/silent-sso.ts](src/lib/silent-sso.ts), pinned by
[tests/silent-sso.test.ts](tests/silent-sso.test.ts).

Until 2026-09-02 the probe pointed at the IdP's better-auth `/get-session`, which emits no CORS
headers at all, so it answered on *no* browser. `/api/ecosystem/session` is the purpose-built
replacement: same cookie, but it returns a display label and nothing else. `/get-session` carries the
session token and must never become readable cross-origin.

**Sign out vs. Sign out of WitUS everywhere** (BAM, 2026-10-29, witus task 128 option (b)).
**Sign out** ends only the Learn session and lands on `/`; the WitUS session and other WitUS apps
stay signed in, so the next "Sign in with WitUS" goes straight in. On a school the IdP has
registered (`tenantUsesWitusSso`), the Account menu and the mobile drawer also offer **Sign out of
WitUS everywhere**, with help text saying other WitUS apps stay signed in until you sign out of them.
Its order is the safety property: offline caches are purged and the **local session destroyed
first**, then the browser is handed to the IdP's `oauth2/endsession` with `client_id` and a
`post_logout_redirect_uri` of this app's origin plus `/` (`https://learn.witus.online/` in
production; the trailing slash is exact-matched by the IdP). An IdP that is unreachable or refuses
the logout therefore still leaves the learner signed out here. White-label schools never see the
control. Pure helpers: [src/lib/sign-out.ts](src/lib/sign-out.ts), pinned by
[tests/global-sign-out.test.ts](tests/global-sign-out.test.ts).

Env: `WITUS_OIDC_CLIENT_ID` + `WITUS_OIDC_CLIENT_SECRET` (both features stay dark without the id),
optional `WITUS_OIDC_DISCOVERY_URL` (every IdP URL is derived from it, so `accounts.witus.online` is
named in exactly one place), and optional `WITUS_SSO_SESSION_URL`, which overrides the probe endpoint
and always wins — that path is owned by the IdP app, not by this one.

## Private courses (`courses.visibility = 'private'`)

**Every course is born private and unpublished** (BAM, 2026-10-28; `src/lib/course-visibility.ts`).
The in-app creator and every seeder insert `NEW_COURSE_STATE`, and the column default is `'private'`
(migration 0070, which changed the default and no row). Insert-only: a re-seed never touches an
existing course's visibility or publishing. The **platform owner** (on every school) and the
**school's brand_admin** (on that school's courses; BAM, 2026-10-29) open a course with **Make public**
on `/teach/<course>`: it shows the readiness (vetted, no publish hold, every reviewer marker cleared),
refuses when not ready unless the actor ticks **Override** and gives a reason, publishes the row and
sets it public in one write, and records the change in `course_visibility_changes` (who, in which role
(`actor_role`: `platform_owner` or `brand_admin`), when, from, to, override, reason, any hold it
cleared). **Make private** takes a course down the same way. The course settings PATCH refuses to move
a private course out of private or to publish it, for everyone, so every change goes through the switch
and is audited.

A school's brand_admin **controls that school's courses**, private, held or open: they open them on
`/teach/<course>` and its sub-pages, download them as an EPUB or PDF, mark them vetted, release their
review holds, and use the switch. **Never across schools**: the course is read through the
tenant-scoped DAL and the brand_admin test is a membership of the request's tenant, so another school's
admin gets the learner's not-found (`canAccessCourse`, `canOpenCourseWorkspace`, `courseExportAccess`
in `src/lib/api.ts`; the pure rules are `workspaceAccess`, `exportAccess` and `visibilityActorRole` in
`src/lib/course-visibility.ts`).

**Owner-only courses** (`courses.owner_only`) are the exception: they open, export, release and switch
only for the platform owner and their own instructor, never for a brand_admin of their school, who
gets the learner's not-found and does not see them in the `/teach` list. The private pipeline
(`pnpm seed:local-private`, below) sets it on insert and re-asserts it every run; migration 0071
backfilled it, fail-closed, onto every course that was private on the learn-witus school. The owner
sets or clears it with **Owner only** in course settings. Vetting a course stays the owner's or the
school's brand_admin's; "live but unvetted" stays the owner's alone.

A course can be **held back entirely** rather than published unvetted. `visibility: "private"` is an
**insert-only** option on `seedAuthoredCourse` (like `price`), so the public flip is done once with the
owner's switch and survives every later re-seed. A private course writes `isPublished: false`, so every
catalog surface filters it out, and `getSpecializations` excludes it explicitly. The **owner can
still study it end to end** — enroll, quiz and complete all check `canAccessCourse` rather than
`isPublished` — which is what makes a private course a real course and not a draft. Coverage:
`tests/isolation/private-course.db.test.ts`.

`publishHoldReason` records **why** in one honest sentence, and it is not decoration: it is the
difference between "nobody has got to this yet" and "this is deliberately waiting on something".

The first two to ship this way, both **free by decision** rather than by omission:

- **`deaf-america`** — "Deaf America: Language, Schools, and the Record". Held until a **Deaf
  co-author** has reviewed it. It teaches history, culture, linguistics and law and **teaches no
  signs**, because every usable sign-media dataset bars a paid course (ASL-LEX carves the videos
  out, WLASL forbids commercial use, ASL Citizen forbids redistribution). Black ASL is the centre:
  from 1869, seventeen states and DC ran separate schools for Black Deaf children, and because those
  underfunded schools kept teaching in sign while white schools practised oralism, Black signers were
  later found to use **more** traditional and standardised forms, not fewer.
- **`blind-and-low-vision-america`** — "Blind and Low-Vision America: The Code, the Schools, and the
  Record". Held until a **blind co-author or reviewer** has read it, and its credit section is
  explicitly unfinished. **Braille is a code, not a language**, so this course is not the Deaf course
  with the nouns swapped: it goes to the War of the Dots, the schools, credit, and the law.

Both state their author's standpoint in lesson one, flag per source whether a Deaf or blind author or
organisation wrote it, and teach contested claims as contested with the holders named. Neither is in
`STAGED_COURSES` while private, and both carry a reasoned `BACKLOG` line in the standards ratchet
rather than a standards claim, because claiming coverage for a course no educator can see would be a
claim about content that may still change.

**Six more private courses shipped on 2026-09-20**, all from the plans/83 research file, all
approved brief by brief, all free and **carrying no series code** (a code is a promise to a learner
about where to start, in a series a private course is not part of):

- **`the-partner-and-the-prize`** (Denise Scott Brown): a prize awarded to one half of a partnership,
  the petition, and the jury chair's written refusal.
- **`notes-made-by-mr-george-hunt`**: thousands of pages of ethnography in one man's hand, published
  under another's name. Held additionally for a Kwakwaka'wakw reader, and it prints **no Kwak'wala
  personal name at all**, which lesson 4 states as a rule rather than leaving as a gap.
- **`who-may-teach`** (Emmy Noether): four years of her lectures printed in a university catalogue
  under another man's name, and four corrections to the popular version of that story.
- **`what-the-citation-records`** (Candace Pert, Frieda Robscheit-Robbins): what a prize page records
  and what the documents around it record. Keyed by prize year, so another case splices in without
  renumbering.
- **`whose-name-is-on-the-score`** (Zitkala-Šá): a copyright register, an opera, and an assignment
  that was notarised and never recorded.
- **`who-were-the-computers`** (the six ENIAC programmers): a job title, and a caption claim the
  course **attributes rather than asserts**, because no original caption has been read.

Each files its own research checks, so every hedge in a lesson has a question behind it that somebody
can close. None is in `STAGED_COURSES` while private, and each carries a reasoned `BACKLOG` line.

**Also private:** **`who-built-the-blood-bank`** ("Who Built the Blood Bank", Charles
Drew), held **until vetted** by BAM's approval of its brief. It is the Credit series' second science
course: the blood bank research, *Banked Blood*, Blood for Britain, and the Red Cross program that
first excluded and then segregated Black donors' blood, built from NLM *Profiles in Science* and six
digitized documents from the Drew Papers. It corrects four popular claims (invented blood banking,
first director, resigned in protest, and the death myth, which `who-gets-the-credit` lesson 17
already teaches, so this course points there instead of re-teaching it). Five open questions are
filed as research checks rather than guessed. The **construction study series**
(`construction-safety`, `construction-math`) is private for a different reason: it is BAM's own study
support, never for publication.

## Course index by category (`scripts/data/README.md`)

The course files stay flat in `scripts/data/`; **[scripts/data/README.md](scripts/data/README.md)** lists
every registered course by school and by category, the way the app lists them, with each course's series
code, its extra categories, and whether it is private. It is generated from the seed scripts by
`pnpm gen:course-index` (the same registry the lint guards read), and `pnpm lint` fails while it is
stale, so re-run it whenever you register a course. A category is data in a course's registration, not
its folder: a course can list under up to six categories and the owner can rename one at
`/admin/categories` (BAM chose the index over moving the files on 2026-10-06).

## Local private courses (text that never enters this repository)

A course built from a book BAM owns can be held for his own study but not published, and **pushing to
GitHub is publishing**. Every course under `scripts/data/` is tracked, so `visibility: "private"`
protects the app and not the text. That is why the construction courses were built from the federal
regulation rather than from the books beside them.

`content/private-courses/*.json` is the other way to satisfy it. The files sit inside the gitignored
`/content/` tree, **nothing tracked imports them**, and `pnpm seed:local-private` seeds them into the
database. A fresh clone carries the pipeline and not a word of the course.

Three safeguards, enforced rather than remembered:

- **`pnpm lint` runs `check:private-courses`**, which fails on any file there that git tracks, caught
  at `git add` time rather than after a push, and on any file that is not private, free, and given an
  honest hold reason. **No allowlist**: there is no version of "this copyrighted course text is fine
  in the repo" that is true.
- **The seeder refuses to run** if any of those files is tracked, and names the command that undoes it.
- **It re-asserts private and owner-only on every run**, rather than trusting the insert-only default,
  so a course that somehow became public goes back, and a school's brand_admin (who controls that
  school's other private courses) never reaches these (`courses.owner_only`).

This does not license copying. The rule in `content/private-courses/00-READ-ME-FIRST.md` stands:
BAM's own synthesis in his own words, citing the book rather than reproducing it.

**Reading one offline.** `pnpm export:epub <slug>` (and `export:pdf`) fall back to these files when no
seeder registers the slug, so a local private course exports without a database, into the gitignored
`content/` tree or wherever `--out` says.

**Generated, not hand-written: the Invest.WitUS Python tutorial.** `scripts/gen-invest-tutorial-course.ts`
writes `learn-python-by-building-invest-witus.json` here from a local clone of the private invest-witus
repo at one pinned tag (see its header). It lives here because that repo's text is not public yet, not
because of copyright.

## The Taster's Journal ebook (`pnpm journal:build`)

A fill-in tasting journal for the BVC Tasters, printed at US half letter (5.5 x 8.5 in) so the same PDF can become
the branded book for live tastings (plan 107 section 4). `pnpm journal:build` writes two PDFs to the gitignored
`content/pdf/`: `tasters-journal.pdf` (Anything else, Coffee, Chocolate) and `tasters-journal-wine.pdf`, the
insert for readers 21 and older, plus the HTML each was printed from in `content/tasters-journal/`. Pass
`--entries N` to change the number of blank entries per subject (default 8).

Every box comes from [src/lib/tasters-journal.ts](src/lib/tasters-journal.ts), the one definition the in-app
journal (below) also renders, and every flight page from the course's own exported flights (`COFFEE_FLIGHTS`
and its siblings), so the book cannot drift from the courses. [tests/tasters-journal.test.ts](tests/tasters-journal.test.ts)
pins each subject's grid to the lesson it is copied from; change a lesson's grid and the test fails until the
journal follows. The build refuses a page that overflows its box, an em or en dash, or an AI-tell phrase.

### My Tasting Journal in the app (`/journal`)

The same boxes as inputs, for every signed-in learner on a school with `flags.tastersJournal` on (Better Vice Club,
turned on by migration 0091; any other school's admin can turn it on in Admin, Settings). One row of
`tasting_journal_entries` is one tasting, private to its writer on that school: every query filters tenant and user,
and a miss is a 404 ([tests/isolation/tasting-journal.db.test.ts](tests/isolation/tasting-journal.db.test.ts)).
Answers are checked against the subject's layout before every write
([src/lib/tasting-journal-entry.ts](src/lib/tasting-journal-entry.ts)): unknown boxes, options and out-of-range scores
are refused, empty ones dropped. Wine renders, saves and exports only after the visitor confirms 21 on the school, the
same per-school cookie a 21+ course sets. `/journal/print` lays entries out for the browser's Save as PDF;
`/api/journal/export` downloads them as JSON. A photo is a link to the learner's own copy, never uploaded. Help
article: "My Tasting Journal".

#### Recording tastings, for the platform owner only (plan 108, migration 0092)

On his own entry pages the platform owner gets a **Recordings** panel: record the tasting as audio (the default) or
video, any number of takes per entry. Nobody else sees the panel, and every route behind it answers 404 to anyone
but the owner. It is deliberately not in the help center, since learners never see it.

- **Capture** is the lesson recorder's engine ([src/components/take-recorder.tsx](src/components/take-recorder.tsx)):
  each take is saved on the device first (IndexedDB, key `tasting:<entryId>`), split into parts under the 99 MB
  upload cap, and uploaded when online. A dropped connection resumes where it stopped.
- **Files are private.** Each part uploads to Cloudinary as type `authenticated`, through an upload the server signs
  for a name it picks (`witus/journal-recordings/<entryId>/<recordingId>-partN`), so its plain URL is refused. The
  server files a part in `tasting_journal_recordings` only after Cloudinary's response signature checks out. The
  player asks `/api/journal/recordings/[id]/media`, which checks the owner and redirects to a signed link. On the
  current plan a signed link never expires, so one is never written into a page, a print-out or the export.
- **Delete means gone.** Deleting a recording, or its entry, destroys every part's file first. If Cloudinary does not
  confirm, nothing is deleted.
- **Needs** `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`, for a key that may
  upload and delete. `pnpm check:cloudinary-private` (add `--env .env.prod` for production's values) uploads one second
  of silence privately, checks that URLs built without the secret are refused and a signed link plays, then deletes
  it. (Cloudinary's own upload reply carries an already-signed link for a private file; the browser drops it.)
- Signing: [src/lib/cloudinary-signing.ts](src/lib/cloudinary-signing.ts), pinned to Cloudinary's worked examples.
  Isolation: [tests/isolation/tasting-journal-recordings.db.test.ts](tests/isolation/tasting-journal-recordings.db.test.ts).

## Course categories (a course may appear in more than one)

A course has **one primary category** (`courses.category`) and **up to five additional ones**
(`courses.additional_categories`, migration 0062). The catalog's category filter
(`/courses?category=…`) and the home page's category counts include both, so a course like the Soul
Train one is found under Careers & Media **and** Culture & History without being duplicated.

**The primary is still the one that decides things.** Curriculum sort order, the social-card
subtitle, the course graph and the pricing proposal all read the primary only; the additional ones
only add places the course is found.

**One helper owns what a valid list is:** [src/lib/course-categories.ts](src/lib/course-categories.ts)
trims names, drops blanks and duplicates, drops the primary itself (so a course is never listed twice
in one category), and caps the list. The seeder, the settings form and the category admin all go
through it:

- **Course settings → "Also appears in"** ticks the school's categories. Promoting an extra to the
  main category removes it from the extras, the same rule the server applies.
- **Seeding:** `seedAuthoredCourse({ …, additionalCategories: [...] })`, applied on **first insert
  only**, exactly like `category`, so a re-seed never undoes an owner's edit.
- **Renaming a category** updates every course that lists it as an extra, and resolves collisions:
  renaming one extra onto the course's primary, or onto another extra it already has, removes the
  duplicate instead of keeping it. **Deleting** a category removes it from every list.

The filter stays inside the tenant condition, and
[tests/isolation/multi-category.db.test.ts](tests/isolation/multi-category.db.test.ts) proves an extra
category on one brand's course never lists that course on another brand, under every sort order.

## Vetting and "Coming soon" (`courses.vetted_at`)

`courses.vetted_at` records that the **platform owner** personally reviewed a course against its
sources. NULL means unvetted, and the migration that added the column deliberately did not backfill,
so a course is unvetted until someone says otherwise. An unvetted course keeps a **public, indexable
landing page** (title, description, the standards it meets, its own OG card, `Course` JSON-LD with no
price/offer, and a **"notify me when this course opens"** email capture) because that page is what
educators shop on, while the **content is closed**: no lesson list, no lesson titles, no media URLs,
no price, no enroll button. Full access is **owner OR the course's own instructor OR anyone with an
existing enrollment OR an invited auditor** (un-vetting must never revoke access from someone
mid-course).

**Live but unvetted** (`courses.allow_unvetted_public`, owner-only): the one deferred field from
plans/52. When the owner flips it on an unvetted course, the course's content opens to the public
NOW, with a visible review-in-progress disclosure on the landing page and every lesson
([src/components/unvetted-disclosure.tsx](src/components/unvetted-disclosure.tsx)); "Coming soon"
badges, the notify-me form, and the vetting locks all stand down (`isVettingLocked` in
[src/lib/vetting.ts](src/lib/vetting.ts) is what every gate now asks; `isUnvetted` keeps reporting
the truthful review status). Two deliberate exceptions: `/api/v1` keeps the stricter vetted-only
bar (an external consumer republishing lessons cannot show our disclosure), and invited auditors
stay read-only on the course while it remains unvetted. Toggled in bulk from `/teach`
("Open while unvetted" / "Close while unvetted", owner-only, enforced server-side in the PATCH).

**Invite-to-audit** (`course_auditors`): from a course's `/teach/<course>` page, the owner or its
instructor invites an email to **read one unvetted course** before it opens. A pending invite grants
nothing; accepting does. Grants are per tenant and per course. Auditors are **read-only**, no
enrolling, no certificate, no progress, and **no recorded quiz or recall attempts**, so a reviewer
never moves the course's statistics. See [src/lib/auditors.ts](src/lib/auditors.ts).

**Self-nomination** (`course_interest_requests`): the other direction. On an unvetted course's public
landing page, under the notify-me box, a visitor can offer to **take** the course, to **test** it
before it opens, or to **vet** it as a subject matter expert, giving a name, an email, and optionally
an international phone number and a few lines of background. Signed-out visitors may submit (an
expert has no reason to hold an account here); the route is treated as hostile input the way
`/api/course-notify` is: tenant from the host, server-side Zod, a honeypot, per-IP **and**
per-address sliding windows, and a unique key on `(tenant, course, email)` so a re-submit updates one
row.

**A self-nomination is a REQUEST, never a grant.** It lands `pending` and opens nothing. Only a human
decision on the course's own `/teach` page turns a beta/expert request into the **existing**
`course_auditors` grant, through the existing invite path, so there is no second grant mechanism to
audit; approving an interested learner mints nothing, and no capacity ever auto-enrolls anyone. One
gate, [src/lib/course-reviewers.ts](src/lib/course-reviewers.ts), guards inviting, revoking, and
approving, so widening one widens all three. The rules are pure in
[src/lib/course-interest.ts](src/lib/course-interest.ts) and pinned by
[tests/isolation/course-interest.test.ts](tests/isolation/course-interest.test.ts).

**The volunteer reviewer page, `/review` ("Help review a course", plan 107).** Every school lists its own
courses waiting for review through the tenant-scoped `listCoursesAwaitingReview`
([src/db/queries/review-page.ts](src/db/queries/review-page.ts),
[tests/isolation/review-page.db.test.ts](tests/isolation/review-page.db.test.ts)). The rule is pure in
[src/lib/review-page.ts](src/lib/review-page.ts): the same tests `/api/course-interest` applies, minus
archived and owner-only courses, minus any edition whose hold says not to vet it
([src/lib/course-holds.ts](src/lib/course-holds.ts), the pre-method holds). Each row links to the course's
Coming soon page at `#offer-to-review`, which opens the offer form with "vet it" picked; the page adds no
form and no table. A hold's text is an editor's note and never reaches the page: "who is needed" comes from
the public `REVIEWER_NEEDED` lines, keyed by course slug. On unless `tenants.flags.reviewPage` is false
(Admin → Brand settings); the footer link and the sitemap entry follow the same switch.

**PII:** phone and background are readable only by the platform owner, the course's own instructor,
and the school's admins, on the `/teach` panel. Its own table, not `leads.inquiries`, precisely so
the marketing CSV export and the campaign audience cannot reach them; one serializer
(`serializeForOwner`); never on a public page, an OG card, the sitemap, an email, or the Inbox
mirror. Every submission does notify the WitUS Inbox (`learn-course-interest:<capacity>`), carrying
who, which capacity, which course, `phone_provided` / `credentials_provided` booleans and a link back
to the owner's panel, never the values themselves. The form says all of this in visible copy.

Discovery surfaces (catalog, home, search, category counts, instructor pages, **sitemap**) include
unvetted courses, badged; lesson-routing surfaces (cross-course CYOA, the api-v1 lesson reads)
exclude them. The whole decision lives in one pure module,
[src/lib/vetting.ts](src/lib/vetting.ts). Mark courses vetted or unvetted in bulk from `/teach`
(owner only); notify-me signups land in `leads` and are read at `/admin/leads`.

## Reviewer sign-off (`lessons.review_needs`, `lesson_reviews`)

Some lessons cannot be released on the author's word alone: a rigging load table, a hearing-safety
figure, a scrapie rule. Four course files mark those lessons with one line at the top of the body,
`> **Before release:** needs a qualified reviewer (QR): <who>.` (or `a practitioner`, `a practitioner
or BAM's demonstration`, or `BAM's decision (brief question N)`; one line may carry two needs joined by
`; and needs ...`). **Reviewer sign-off turns those lines into data a qualified person can clear.**

- **The seeder parses the markers** (`parseReleaseMarkers` in
  [src/lib/lesson-review.ts](src/lib/lesson-review.ts)) into `lessons.review_needs`, strips them from
  `text_content`, and rewrites the needs on every re-seed. No course file changes. A line in any other
  wording still holds the course: it is stored as a decision, which no verdict clears.
- **The lesson page draws them back** in a box that begins "Before release" (the rigging course quizzes
  on that sentence). A cleared need reads "Reviewed by {name}, {credential}, on {date}", with one line
  saying a review checks content and is not an endorsement or a learner qualification.
- **A verdict** (`lesson_reviews`, one current row per lesson, need kind and reviewer key) is cleared, cleared with
  one correction to make (1 to 1,000 characters), or not cleared. It is **pinned to a sha256 of the
  lesson's material text** (title, body without markers and with whitespace collapsed, media URL,
  recall, exercise and map content), computed on the server. Every read compares it with the current
  hash, so **any edit, a typo fix included, resets the verdict** (a re-seed and a /teach edit alike).
  Moving a lesson, its publish flags, and the marker lines are outside the hash.
- **Who records one.** An accepted course auditor whose **name and credential were set by the
  inviter** (on the course's `/teach` page, under the reviewer invites), for QR and P needs. The
  **platform owner clears P needs only** (his own demonstration), never a QR need, even holding a
  grant. The course's own instructor records nothing. Rules: `canRecordVerdict`.
- **Corrections are applied, never answered.** Editors see a pending correction on the lesson and in the
  `/teach` "Reviewer sign-off" panel; the owner edits the lesson and presses **Applied as written**
  (once), which re-pins the verdict to the edited text and shows "correction applied {date}".
- **Release.** When every QR and P need is cleared and no decision marker is left, **Release the
  review hold** (`POST /api/courses/[id]/release-review-hold`, for the platform owner or this school's
  admin, never the course's own instructor; readiness re-checked on the server) clears
  `publish_hold_reason`. Holds are written on first insert only, so a release survives
  re-seeds. P needs block release too (the owner may clear them with his own demonstration), so a
  released course never shows a "Before release" box. Vetting stays a separate step. `/teach` shows a
  "QR 12/17" chip per marked course.
- **Reviewers' own list:** `/audit/review` (noindex, linked from the invite screen, the reviewer banner
  on a lesson, and `/audit/citations`) lists their marked lessons, each need's state, and how they will
  be credited. It never shows correction text.

**Decisions (BAM, 2026-10-14):** the **platform owner or the school's admin** (brand_admin) releases a
review hold, never the course's own instructor; the owner may clear **P needs only**, and QR needs need
an accepted auditor with an inviter-set credential; there is **no feature for learners to propose
anything**.

**No inbox.** A correction is one-way content attached to one lesson and one need: no recipient, no
reply, no parent row, no read or seen state, no email, no notification, and a new verdict replaces the
old one. No page lists corrections across courses. Pinned by
[tests/lesson-review-schema.test.ts](tests/lesson-review-schema.test.ts); tenant and course scoping by
[tests/isolation/lesson-reviews.test.ts](tests/isolation/lesson-reviews.test.ts) and
[tests/isolation/lesson-reviews.db.test.ts](tests/isolation/lesson-reviews.db.test.ts). After merge:
`pnpm db:migrate:prod` (migration `0067_serious_karen_page`), then `pnpm seed:courses:prod` so the
needs are filled and the markers leave the lesson text.

**Version 2 (plans/97 Part B, BAM's answers of 2026-11-01):**
- **Disabled reason.** `verdictBlockReason` returns why a viewer may not record a verdict (decision,
  owner on a QR need, the course's own instructor, no grant, no credential yet); `canRecordVerdict` is
  its null case. Each need's fieldset shows the sentence and is described by it.
- **Reviewer packet.** `GET /api/courses/[id]/review-packet?format=pdf|epub` (accepted reviewer,
  platform owner, or school admin on a non-owner-only course; 401/403/404 as usual) builds the course
  export limited to published lessons with needs, each headed by its needs, carrying the school's own
  name and host. Buttons on `/audit/review` with "Preparing your file" and a retry.
- **Credential evidence link.** `course_auditors.credential_evidence_url` (migration 0074; https, 500
  max), set and seen only by the platform owner and the school's admin (`canSeeReviewerEvidence`),
  shown beside the reviewer's credit on the sign-off panel, never on a lesson or in a verdict.
- **Course Sources page.** `/{username}/{courseSlug}/sources` lists every work the course's lessons
  cite with the lessons that use it and the pinpoints (page, section, locator). Open to everyone once
  the course is live; while held, only to its editors and accepted reviewers. Releasing turns it on.
- **Seeds no longer overwrite in-app edits.** See "Seed drift" below.
- **States and events.** `/audit/review` has `loading.tsx`, `error.tsx` and an empty state; a held course
  with no markers says "Clear its hold by hand." PostHog: `lesson_review_recorded`,
  `review_hold_released`, `review_packet_downloaded` (ids and kinds only).
- **Each reviewer signs off separately (migration 0075, BAM 2026-11-02).** A marker may name which
  reviewer it asks for with a tag before the colon: `needs a qualified reviewer (QR) [native-reviewer]:
  a Native reviewer, ...`. Verdicts are keyed (tenant, lesson, need kind, `reviewer_key`); untagged
  needs and every verdict recorded before 0075 have the key `''`, so nothing existing changed. The
  inviter sets **Reviews for** on each grant (`course_auditors.reviewer_key`, shown only when the
  course has a tagged need), and a grant records verdicts only on needs carrying its own key
  (`verdictBlockReason` returns `other_reviewer` otherwise), so the surveyor's verdict on lesson 10 of
  reading-a-land-description cannot clear the Native reviewer's need, and the reverse. Readiness counts
  each (kind, key) sign-off. reading-a-land-description's three Native-reviewer decisions are now
  tagged QR needs (plan 97 Q3: 187 QR, 0 decisions catalog-wide), and
  [tests/lesson-review-markers.test.ts](tests/lesson-review-markers.test.ts) fails on any decision that
  reads like a reviewer need. After merge: `pnpm db:migrate:prod` (0075), `pnpm seed:courses:prod`,
  then set the Native reviewer's grant to "native reviewer" once one is invited.

## Seed drift: seeds skip lessons edited in the app (`lessons.seed_hash`, `lesson_seed_drifts`)

The seeder records the hash of what it last wrote to each lesson (title, text, media link, quiz,
exercise, map, recall; [src/lib/seed-drift.ts](src/lib/seed-drift.ts)). On the next seed a lesson that
no longer hashes to it was edited in the app: the seed leaves its content alone (order and sections
still follow the file), stores the file's version in `lesson_seed_drifts`, and prints it. The course's
instructor and the platform owner see a warning on `/teach` on every visit (the owner also on `/admin`)
until they open the course's Teach page, read the per-field difference, and choose **Keep the app
edit** (quiet until the course file changes again) or **Take the course file's version**
(`POST /api/courses/[id]/seed-drift/[driftId]`). A lesson with no hash yet is written as before, once.
This made `seed:courses` and the RAG index safe to automate:
[.github/workflows/seed-production.yml](.github/workflows/seed-production.yml) (OPERATING.md 3b).

## The course chat (`POST /api/courses/[id]/chat`)

**One tool since 2026-11-03.** "Ask the course tutor" and "Chat with the sources" gave the same answers to the
same question, so they were combined (BAM, 2026-11-03). The course page shows one **Chat with this course**
panel (`src/components/course-chat.tsx`); the engine is `src/lib/ai/course-chat.ts` and the route's access,
saving and streaming are in `src/lib/course-chat-handler.ts`.

- **Multi-turn.** The client sends the earlier turns (the server keeps the last 6) and a conversation id. A
  follow-up is rewritten into a standalone question for retrieval (falls back to previous question plus this
  one), and the conversation goes into the prompt as context, never as a source.
- **Grounded on the source index** below, every turn, with the reader filter (learners are never answered
  from an unpublished lesson; editors see everything). Numbered citations link to the passage.
- **Owner only until BAM turns it on** (2026-11-04). A platform-wide switch on `/admin/source-chat`, **Course
  chat for everyone else** (a `platform_settings` row with a NULL tenant, key `course_chat:open_to_others`;
  missing means off), keeps the chat to the platform owner on every course while it is off. Once it is on,
  each course's stage decides.
- **Configured per course on `/admin/source-chat`** ("Course chat"): stage (owner = the platform owner only,
  **the default** for a course with nothing saved; invited = + editors and enrolled learners; paid = +
  editors and learners enrolled on a paid course), agents (explain, examples, coach), an optional supervisor
  that picks among them per question, grounding (strict, mixed), provider, temperature, top-k. For learners
  the brand's **AI tutor** flag must also be on. The rule is `src/lib/source-chat-access.ts`.
- **Streams NDJSON** (`meta` with citations, `token`s, `done` with the saved id); `?format=json` returns one
  reply. `mode: "evaluate"` with a `sentence` is the language courses' sentence coach on the same index.
- **Old routes forward here** with `Deprecation: true` and `Link: rel="successor-version"`:
  `/api/courses/[id]/source-chat` (JSON, old shape), `/api/courses/[id]/tutor` (NDJSON, `usedLessons` and
  `lenses` in meta), `/api/courses/[id]/tutor/evaluate` (the coach). Nothing in the app calls them.
- The tutor used to retrieve from the CYOA `lesson_embeddings`; nothing but CYOA crossroads reads those now.
  The course page's Instructor tools label them "CYOA crossroads index" and show them only in CYOA mode,
  with a separate line for this chat's source index (`getCourseIndexState`, the `/admin/rag` rule).

**The course chat's source index** (`source_chunks`, `course_rag_index`) embeds with Mistral's
`mistral-embed` (1024 dimensions, `source_chunks.embedding_v2`, migration 0076; it was Gemini 768 until
2026-11-02). The question is embedded with the same model. **`/admin/rag`** (platform owner) lists every
course never indexed or changed since, with **Run** per course and **Run all**, which calls
`POST /api/admin/rag/index` once per course from the browser. `pnpm rag:index` and the seed workflow use
the same `indexCourse`. Needs `MISTRAL_API_KEY` (OPERATING.md 5a).

**The CYOA crossroads index** (`lesson_embeddings.embedding_v2`, migration 0079; it was Gemini 768 until
2026-11-03) uses the same Mistral embedder, one vector per published lesson plus `content_hash`, the md5
of the title and text it embedded. A lesson **needs embedding** when it has no v2 vector or its hash no
longer matches (`src/lib/cyoa/crossroads-index.ts`); until then it gets no "Related" or cross-course
crossroads, and is never offered as one. Built on publish, by the course page's **Re-index crossroads**,
by `pnpm cyoa:index` (`--list`, `--needing`, `--all`, `--course`), and at the end of every **Seed
production courses** run (input `cyoa`). Needs `MISTRAL_API_KEY` (OPERATING.md 3c).

**Bulk "Set navigation" on `/teach`** (2026-11-04). Select courses, **Navigation: Set CYOA / Set Linear**,
confirm. One request, `POST /api/courses/bulk-navigation` (`{ courseIds, navigationMode }`, at most 500),
runs the single-course PATCH's edit check per course (`checkEditableCourse` in `src/lib/api.ts`) and answers
per course: `updated`, `unchanged`, `forbidden`, `not-found` (another school's course, or an owner-only
course to a brand admin) or `failed`; a refused course is reported by id only. It does **not** embed: each
CYOA course in the reply carries its crossroads status, and the catalog says how many courses still need
embeddings, with the backfill command and the Actions link for the platform owner
(`gh workflow run seed-production.yml ... -f seed=false -f rag=none -f cyoa=needing`). Embedding many
courses inside one request would outrun the function's time budget and Mistral's pacing; the workflow is
already paced. Shared shapes: `src/lib/bulk-navigation.ts`.

**Citation links.** Each numbered source under an answer links to where it can be read in full,
resolved when the answer is built (`src/lib/source-chat-links.ts`, gathered by
`src/db/queries/source-chat-links.ts`; no lesson id is stored on a chunk, so no re-index is needed). A
lesson passage links to its lesson, matched by title among the lessons the reader may open (published
ones, or all for an editor), with a URL text fragment (`#:~:text=`) so a supporting browser scrolls to
the passage and highlights it; a shared title is settled by which body contains the passage, and an
unsure match gets no link. A bibliography entry links to its `url`, then its hosted `pdf_url`, then its
DOI, in a new tab; with none of those it links to the course's Sources page when the reader may open it.
A public-domain text links to its source URL.

**Unpublished lessons stay out of learners' answers.** The indexer embeds every lesson, drafts too, so
for a reader who cannot edit the course `sourceChat` over-fetches, drops every lesson chunk that does not
provably come from a published lesson (`readerMayUseChunk`: matched by title; a title shared with another
lesson needs a published lesson whose body contains the chunk), and trims back to top-k, before the
prompt and the citations are built. If the publish state cannot be read it fails closed (bibliography
chunks only). Editors and the owner keep every chunk.

**Saved chats (platform owner only).** When the platform owner asks, each turn's question, answer,
citations (with their links), agents and grounding are saved to `source_chat_history` (migration 0077),
with its `conversation_id` and `turn` (migration 0078) so a saved chat shows the whole thread; nobody
else's questions are stored. Saving never blocks or fails the answer (`src/lib/source-chat-history.ts`
gives up after 3 seconds and logs). The owner sees "Your saved chats for this course" under the chat,
and **`/admin/source-chat-history`** lists every saved conversation with a course filter, **Delete** per
conversation and **Delete all** (`DELETE /api/admin/source-chat-history[/id|?conversationId=|?courseId=]`,
owner-only).

## Launch to-do list and release follow-ups (`course_launch_todos`, `course_release_followups`)

A course that is ready is not the same as a course that is launched: the blog post that announces it,
the welcome video, the step to re-check once it is released. **Every course's `/teach` page carries a
Launch to-do list, and the list comes up as a warning whenever someone moves the course toward live.**

- **Two sources, one list.** Committed follow-ups in
  [src/lib/release-followups.ts](src/lib/release-followups.ts), written by Claude for BAM's courses (a
  blog post names its blog, slug and ledger number; a task names where its full steps live), and items
  any editor adds on the page (`course_launch_todos`: a task, or a blog post with the blog's name and an
  optional URL). Add a committed follow-up whenever a blog post is drafted about a course.
- **When an item falls due is computed, never stored**, from the course row: `seeded` (in the catalog,
  held or not), `scheduled` (visibility "scheduled", or live), `live` (public or members, published, no
  hold, vetted or opened unvetted). A committed follow-up may wait on several courses (all, or any).
- **The warning** (`LaunchTodoWarning`) appears before a settings save that schedules the course, opens
  its visibility, publishes it or clears its hold (`isLaunchIntent` in
  [src/lib/launch-todos.ts](src/lib/launch-todos.ts)), before **Release the review hold**, and before
  **Mark this course vetted**. It lists the open items, split into "before launch" and "once live", and
  never blocks: "Go ahead" proceeds.
- **Who sees what.** The widget and the warning: everyone who edits the course (`canEditCourse`).
  Committed follow-ups close owner-only (`POST /api/admin/follow-ups`); added items close or are removed
  by any editor (`/api/courses/[id]/launch-todos`). **Closing requires a note** saying what was done.
- **The owner's board**, `/admin/follow-ups` (and a "Release follow-ups due" tile on `/admin`): committed
  follow-ups by due state, plus **courses being launched**, meaning scheduled or live with added items
  still open, so BAM hears when a teacher schedules a course. A blog post listed in the blog's own JSON
  Feed shows as published and pre-fills its URL (`src/lib/blog-feed.ts`, cached an hour, failure reads as
  "could not check", never "not published").
- **`pnpm follow-ups:list[:prod]`** prints every item with its due state and note, for Claude to read
  back; delete a finished committed follow-up from the file.
- **No inbox.** An item is a chore on one course: no recipient, no assignee, no reply, no read state, no
  notification. Help: the `launch-to-do-list` article.

## State-standards finder (`/academic-standards`) and explorer (`/academic-standards/matrix`)

A teacher, homeschooler, or administrator picks their **state** and sees which courses meet which
of that state's published standards: exact code, the standard's **verbatim text**, the lessons
that cover it, a link to the publisher's document, the date it was retrieved, and an honest
`full` | `partial` flag (partials must say what's missing; a test enforces it). Filterable by
subject and course, printable, and copyable as plain text for a state filing. **All 51 jurisdictions (every US state plus the District of Columbia) are mapped**, each with its
state-civics flagship course mapped 1:1 where the state's own standards allow; the live list is derived from the data files, so
the picker and the in-app roadmap (`/admin/roadmap`) are the authoritative sources for exactly which
states are covered. States without a verified mapping render as "not mapped yet", never as errors,
and each mapped state publishes its **"What we don't claim"** rejections alongside the claims.

`?course=<slug>` **without** a `?state=` (the link every course page emits under "See the full
standards detail for this course") renders a **course-scoped picker**: only the jurisdictions where
that course carries standards, with its own per-state counts, and every link on carries the course
through so the reader stays filtered. A slug this tenant does not publish, or has no mapping for,
resolves to nothing and says so, so the finder still works but never claims anything about it.

**Subjects.** Social Studies, English/Language Arts, Science, **Mathematics**, Health & Wellness, and
Physical Education. Mathematics arrived with the Science & Math track (2026-08-10) and is the newest:
Common Core Mathematics, mapped once in `src/lib/standards/shared/common-core-math.ts` and adopted so
far by California. **A state's mathematics adoption is a separate decision from its ELA adoption** and
must be checked against that state's own department of education before it is added; several states
kept one and not the other. NGSS carries HS-ESS1 and HS-ESS2 alongside the original HS-ESS3.

Almost every mathematics and science standard this catalog claims is an **interpret-it** standard. The
produce-it expectations (Common Core S-ID.1/.4/.6/.8 and S-IC.2/.4/.5; NGSS "Develop a model"
performance expectations) are **unclaimed** wherever no course asks a learner to construct a plot, fit a
model, run a simulation or build a model. **The one exception (2026-10-06):** the Manure and Compost
capstone has the learner build a bounded model of their own loop as an **assignment** lesson, which the
learner submits and an instructor grades (`assignment_submissions`), so 5-LS2-1 and MS-LS2-3 are claimed,
partially, on that assignment alone. Any other produce-it expectation becomes claimable only the same
way, or when numeric grading ships.

NGSS is now also **checked per state** (2026-10-06): a state that rewords or dropped a shared code
**excludes** it in its own data file (`SharedAdoption.exclude`, with a reason), and the reason appears
on that state's page under "What we don't claim". Wyoming (2023 standards), Alaska, New York and New
Jersey carry exclusions; Oregon and Kentucky print their own codes (aliases).

The companion **standards explorer** (`/academic-standards/matrix`) flattens every
(state x standard x course) alignment into one table you can fuzzy-search (code, standard text,
course, state, subject), filter (state / subject / coverage / course), and sort by any column, with
per-course and per-state rollup counts ("course X meets N standards across M states"). It degrades
to stacked cards on small screens and reuses the exact same tenant boundary as the finder. Both
routes are linked from the **Teach** menu (instructors / admins), and `/standards` 308-redirects to
`/academic-standards` for old links.

The data model is a concept hub built to reach all 51 jurisdictions without repeating work:
[src/lib/standards/claims.ts](src/lib/standards/claims.ts) analyzes the catalog **once** into
framework-agnostic course claims; each state file under
[src/lib/standards/data/](src/lib/standards/data/) maps its own codes onto those claims;
multi-state frameworks (NGSS, Common Core) are mapped once in
[src/lib/standards/shared/](src/lib/standards/shared/) and *adopted* per state. Adding a state =
add `data/<state>.ts` + `pnpm gen:standards` (regenerates the committed index), no other code
changes. Tenant-scoped end to end: standards are keyed by course slug and resolved against the
requesting tenant's own published catalog, so a brand can never surface a standard its courses
don't back.

## Notes, inline annotations, and class notes

Every signed-in learner gets a **My notes** panel on every lesson (private by default, stated in
words next to each note), plus **inline annotations**: select lesson text → "Add note" pins the
note to that exact passage and highlights it. Anchoring is quote + ~30 chars of context + a
content-derived block id ([src/lib/block-id.ts](src/lib/block-id.ts), stamped by the markdown
renderer), so an anchor survives edits elsewhere in the lesson; when the quoted passage itself is
rewritten the note is kept and shown as "the text this was attached to has changed", never
dropped ([src/lib/annotations.ts](src/lib/annotations.ts) recomputes this at read time — nothing
is persisted, so restoring the text un-orphans the note).

A note can also belong to the **course** rather than to any one lesson: the course page carries a
**My notes on this course** panel for anyone who can read the course (enrolled, instructor, or an
invited auditor), for the notes that have no passage to point at ("come back to the worksheet in
section 3"). Same table, `lesson_id IS NULL`
([src/db/schema/notes.ts](src/db/schema/notes.ts)), so course notes are searched, exported and
tenant-scoped by exactly the same code as lesson notes and no anchoring logic is duplicated. They
are private with no share control at all, because a teacher note is content attached to a LESSON
and a database constraint (`lesson_notes_teacher_lesson_chk`) makes that a fact rather than a
convention. Notes key off stable lesson/course UUIDs, never array positions, so re-seeding a
course leaves every note where its author put it.

Sharing is deliberately narrow (plans/61): a student shares a single note with a teacher (a
teacher of a cohort they belong to), revocably — never a bulk toggle, never student↔student. A
teacher attaches a note to a lesson for a cohort or a subset of it (one `audience` model), which
renders in those students' panels on that lesson: **content, not messaging** — no notification,
no inbox, no email. Guardians see teacher-sent notes on the family report; a child's own notes
stay private unless the child shares them. Notes are exportable as markdown with quoted passages
and lesson links (`/api/courses/[id]/notes/export`).

**Note search covers the four visibility rules, not just "mine"** (plans/61 §4). A learner's
search returns their own notes plus teacher notes sent to them; a teacher's search *also* returns
notes students shared with them and notes they sent, which neither learner rule can reach because
a teacher owns a cohort rather than belonging to it. Every hit says whose note it is, and the box
states its own scope in words rather than implying it. The two ids are kept apart on purpose: own
notes follow the active learner (so acting as a managed child searches that child's notes), the
teaching half follows the signed-in account (so a child being acted as never inherits it).

All queries live in [src/db/queries/notes.ts](src/db/queries/notes.ts) behind the scoped DAL;
`tests/isolation/notes.db.test.ts` pins the visibility rules (cross-tenant, cross-author,
unshared-note, recipient-narrowing, teacher-search, and guardian-view leakage all fail the suite,
including the one that matters most: a student's personal note never reaches their guardian, and
including the course-level notes in both directions). The export's assembly is pure and unit
tested in [tests/notes-export.test.ts](tests/notes-export.test.ts).

## In-app recording: audio and video

In-app lesson recording captures **video as well as audio**: 720p front-camera capture with a
mirrored live self-view (the saved file is not mirrored), the same offline-first
IndexedDB → Cloudinary pipeline with automatic sub-100 MB part splitting, and a teleprompter
self-view docked at the top of the screen so reading the script keeps the speaker's eyes near
the lens. `lessonType` is set to `audio` or `video` to match the take. Uploads reuse the
existing unsigned Cloudinary preset (`auto/upload`), so no new media infra; if the preset is
ever format-restricted, the recorder surfaces Cloudinary's exact error in-UI.

## In-course search

Every course page shows a **"Search this course"** box to viewers who can read the content
(enrolled learners, the instructor/owner, invited auditors). It searches the **published lessons of
that one course**: lesson titles, body prose, `:::reveal` self-checks (question + answer), and the
text attached to `:::figure` images: **alt text, captions, and credits, never the URL**. That last
part is deliberate phrasing (plans/61 §5): the app greps the text attached to an image, not the
image, so no surface calls it "image search". Exact-phrase matches rank above all-words matches and
title matches rank highest, with a ~60-character snippet around the first match.

The ranking is a pure module ([src/lib/course-search.ts](src/lib/course-search.ts), unit-tested in
`tests/course-search.test.ts`); the lesson read is tenant-scoped through `ScopedDb`
(`listPublishedLessonSearchRows`, isolation-tested in `tests/isolation/course-search.db.test.ts`);
the API is `GET /api/courses/[id]/search?q=` (404 across tenants, 403 for anyone who can't read the
content, 400 outside 2 to 200 characters).

## School gradebook roll-up + roster CRUD (plans/50 Phase 3, the safe half)

**`/admin/gradebook`** shows the tenant admin one row per learner across the whole school
(courses enrolled, lessons completed, best-quiz average, cohort membership), with a CSV export at
`/api/admin/gradebook.csv` (attachment download, `Cache-Control: no-store` — exports are student
PII). Brand_admin/platform-owner only, tenant-scoped like every other read
(`tests/isolation/gradebook-rollup.db.test.ts`). The cohort roster (`/cohorts/[id]`) now also
lists **pending invites** with a copyable join link and a **Resend** action that re-delivers the
same token (nothing already shared is invalidated). Editing grades, quiz attempts, or completions
WAS deferred to an override/annotation design — now shipped (plans/66, approved 2026-08-18):
teachers write **append-only grade overrides** (adjust a quiz score, mark a course complete —
display only, no certificate) with a required reason. The real attempt is never edited; every
surface that honors overrides (cohort report + CSV, family report, the learner's own dashboard)
shows the adjusted value with a visible marker and the reason, corrections are newer rows
(latest wins), and platform/course-level statistics never consult overrides
([src/lib/overrides.ts](src/lib/overrides.ts), migration `0053`).

## Class teachers, the adult rule, and parent/teacher contact

Decided by BAM on 2026-09-20 (`plans/app-improvements/messaging-parents-teachers-3-options.md`).

**Classes.** Only **adult teachers or admins** create a class (`POST /api/cohorts`: an instructor or
brand_admin role, or the platform owner, AND the adult rule). A class can have **several teachers**
(`cohort_teachers`, migration `0063`); its creator or a school admin adds one by email from the class
page. A school admin makes someone a teacher of the whole school (the instructor role) at
**`/admin/teachers`**, sees every member at **`/admin/users`**, and hands a course to a teacher there
(see "School users, assigning teachers to courses, and course requests" below). Every "may run this
class" check goes through [src/lib/cohort-access.ts](src/lib/cohort-access.ts).

**"Adult"** is an "I am 18 or older" attestation (`user_profiles.adult_attested_at`) that no
structural fact contradicts: a managed child, a kid (avatar and PIN) login, or being someone's linked
student each outrank the tick. There is no ID check. The platform owner's switch at
**`/admin/teacher-age`** (default ON) applies the rule to teaching, with per-person exceptions granted
in four server-checked steps and kept after revocation. Pure rules:
[src/lib/teacher-age.ts](src/lib/teacher-age.ts).

**Contact, not messaging.** Two adults already related through a class (a student's parent and that
student's teacher) can see how to reach each other or ask to be reached; the talking happens by email
or phone. Each person sets, per school, how the other side may reach them (**show my details**,
**ask me to get in touch**, or **only through the school**), one default for parents and one for
teachers, a **per-class rule** a teacher sets for one class, plus **per-person overrides** in any
combination (most specific wins: person, then class, then default). A request ("ping") shows **in the app
first**: a count on Family / Cohorts in the menu, and a card on `/family` or the class roster, naming
the student and linking to their work. The person who asked marks **"We've started talking"**, or
the person asked presses **"Close this request"**; if neither happens within 2 days, a daily cron (`/api/cron/contact-pings`, `CRON_SECRET`) emails the other
person with Reply-To set to the asker, then reminds them on days 4, 8 and 16 while the request stays
open (missed days count as sent, so a late run never sends a burst); a request ends on its own after
30 days (migration 0066). No student is ever a party (check constraints),
the relationship is recomputed on every read (`tests/isolation/contact.db.test.ts`, including the
staleness case), the fallback email is not mirrored to the WitUS Inbox, and there is **no inbox**: no
message body, no thread, no history view (`tests/contact-schema.test.ts`). Rules:
[src/lib/contact.ts](src/lib/contact.ts); data: [src/db/queries/contact.ts](src/db/queries/contact.ts)
(migrations `0064` and `0065`).

## Self-serve custom domains

At `/admin/domains`, a school's **brand_admin** maps a domain to their tenant entirely self-serve,
no BAM in the loop. A `<slug>.learn.witus.online` subdomain works instantly (covered by a wildcard
Vercel domain BAM sets up once). A **custom** domain (e.g. `theirschool.com`) is auto-registered
with the Vercel project via the Vercel Domains API
([src/lib/vercel-domains.ts](src/lib/vercel-domains.ts)); the admin sees the DNS records to set at
their own registrar and a **"Check verification"** button that polls status. Optional env vars
`VERCEL_API_TOKEN` / `VERCEL_PROJECT_ID` / `VERCEL_TEAM_ID` gate the Vercel-side automation, without
them the domain manager still maps the host and shows generic DNS records, it just can't register
the domain with Vercel for you. A per-tenant cap (5 domains) keeps this abuse-resistant; Vercel never
serves an unverified domain, so a school can't hijack a domain it doesn't control. See
`plans/user-tasks/64-domain-self-serve-setup.md`.

## Demo account

"Try the demo" on the **Acme** tenant's login page (`acme.learning.witus.online`) signs a visitor
into a **shared demo account**, a `brand_admin` on Acme only, so they can try teacher/admin
surfaces (authoring, `/teach`, `/live`, `/cohorts`) without ever becoming a platform owner or a
member of any other brand. A nightly Vercel cron (`/api/cron/demo-reset`, midnight UTC) wipes the
demo user's Acme data and reseeds a small baseline so every visitor gets a fresh sandbox; the
platform owner can run the same reset on demand with **Reset demo data now** on `/admin`. Fully
optional: three env vars (`CRON_SECRET`, `DEMO_VISITOR_PASSWORD`, `DEMO_VISITOR_USER_EMAIL`) gate
it, the app boots fine without them. See [src/db/queries/demo.ts](src/db/queries/demo.ts) and
`plans/user-tasks/62-demo-account-setup.md`.

## Test accounts for the owner

`pnpm test-users:prod --instructor <email> --admin <email> [--learner <email>] [--school <slug>]`
gives the owner's own test addresses a teacher, school-admin or learner role on **one** school
(ElementaryMBA by default), so each role's view can be tried without touching any other school. An
address that already has an account gets its role at once; an address with none gets a pending grant
(`pending_role_grants`, migration 0080) that the sign-up hook in `src/lib/auth.ts` claims the moment
the account is created, by a magic link or by Sign in with WitUS. `--check` reads it all back
without writing. The addresses come from the command line or env, never from the repo; the platform
owner's address is refused. See [scripts/lib/test-users.ts](scripts/lib/test-users.ts).

## School users, assigning teachers to courses, and course requests

A school's **brand_admin** (and the platform owner) runs its people from **`/admin/users`**: every member
of **that school only** (`tenant_memberships`) with name, username, email, role, joined date and last
sign-in (the newest `sessions` row), with search, plus the role grants still waiting for a first
sign-in. Two actions sit on the same page:

- **Assign a teacher to a course.** A course's instructor can be **any teacher or admin of its school**,
  or a platform owner; the owner and the teacher never had to be the same account in the app's gates,
  but every seeder wrote the seeding account back onto a course on each re-seed, which made it so in
  practice. The one rule is [src/lib/course-instructor.ts](src/lib/course-instructor.ts), applied by
  `assignCourseInstructor` ([src/db/queries/course-instructor.ts](src/db/queries/course-instructor.ts))
  from both `POST /api/admin/courses/[id]/instructor` (the Users page) and the course settings
  `PATCH /api/courses/[id]` (the Instructor picker); every change writes a `course_instructor_changes`
  row (who, in what role, from whom to whom, from which page). `seedAuthoredCourse` now keeps an
  instructor who teaches on the school (or is an owner) and only repairs a stale seed account with no
  role there, logging the repair as `source: seed`. A brand_admin never reaches an owner-only course
  (404, as everywhere else).
- **Course requests** (`course_requests`, migration `0081`). A teacher who is not an admin presses
  **Request a course** on `/teach` (title, what it covers, why, optional brief link) →
  `POST /api/teach/course-requests`. The school's admins are emailed (Mailgun, best-effort; the row is
  saved first) and decide on `/admin/users#course-requests` → `POST /api/admin/course-requests/[id]`:
  **approve** creates a private, unpublished draft course with the requester as its instructor in one
  transaction (the request is claimed first, so a request is decided once), **decline** needs a note of
  at least 10 characters. The teacher sees the status and note under **Your course requests** on
  `/teach` and gets one email on the decision. Rules: [src/lib/course-requests.ts](src/lib/course-requests.ts).

- **Course offers** (`course_offers`, migration `0084`; rules [src/lib/course-offers.ts](src/lib/course-offers.ts)).
  Handing a course to SOMEONE ELSE from the Users page, or a brand_admin's pick in a course's settings, is
  an offer: `checkInstructorAssignment` runs the same rule first, an offer row is written (any open offer
  for the course is withdrawn) and the teacher is emailed. The teacher answers under **Courses offered to
  you** on `/teach` → `POST /api/teach/course-offers/[id]` (`accept` re-runs the rule as the offering
  admin and moves the course in one transaction, logged as `source: course-offer`; `decline` changes
  nothing); the admin is emailed and sees answers on `/admin/users#course-offers`, where
  `DELETE /api/admin/course-offers/[id]` withdraws. Offers expire after 14 days, marked lazily on read
  and guarded on accept. The owner's course-settings picker and assigning yourself stay immediate.
- **Requests for an existing course** (`course_requests.kind = 'existing'`, `requested_course_id`). The
  request form offers a picker of the school's courses the teacher does not teach; approving one hands
  the course over (`approveExistingCourseRequest`, logged as `source: course-request`) instead of creating
  a draft.

Every boundary is tested with the real route code (`tests/course-instructor-routes.test.ts`,
`tests/course-requests-routes.test.ts`, `tests/course-offers-routes.test.ts`): a learner, a teacher of another school and a brand_admin of
another school are refused on every write; the owner keeps every power. The database half is
`tests/isolation/school-members.db.test.ts`.

## Account settings, and editing a member

Every signed-in person has **`/account`** on every school's host (header **Account → Account settings**,
and a link from `/teach/profile`). An account is global, so changes apply on every school. Rules:
[src/lib/account-settings.ts](src/lib/account-settings.ts); database half:
[src/db/queries/account-settings.ts](src/db/queries/account-settings.ts); tables from migration `0082`.

- **Name and username**: `PATCH /api/profile` (now partial: only the fields sent change). A username is
  3 to 30 of `a-z 0-9 -`, never a top-level route word (`RESERVED_USERNAMES`, which a test keeps in step
  with `src/app`), and unique. Changes are logged in `account_changes`.
- **Email**: `POST /api/account/email` stores the SHA-256 of a random token in `email_change_requests` and
  mails the link to the **new** address (Mailgun, kind `email-change`; the mirror strips the token). The
  link opens `/account/email/confirm`, whose **Confirm** button posts to `/api/account/email/confirm`, so
  a mail scanner fetching the link changes nothing. The link works for 60 minutes; requests are limited
  per instance (3 per 10 minutes) and durably (5 per hour). Confirming moves `users.email`, marks it
  verified, logs the change, drops magic links still addressed to the old address, and sends the old
  address a notice. Children's profiles and the demo account are locked.
- **Sign out of this device**, and **Ask to delete my account** (`account_deletion_requests`, no free
  text; there is no self-service deletion). The owner is emailed and sees open requests on
  `/admin/users#deletion-requests` (`POST /api/admin/deletion-requests/[id]` marks one handled).
- **Admin edit of a member**: `PATCH /api/admin/users/[userId]` from each row on `/admin/users`. The
  owner may edit any member; a school's brand_admin may edit learners and teachers who belong to that
  school alone (never the owner, another admin, or a multi-school account). An admin's email change
  takes effect at once (unverified until the next magic-link sign-in), both addresses get a notice, and
  the change is logged with the admin as actor. Your own email always goes through the link.
- **Role mailboxes** (migration `0083`): the five synthetic faculty accounts made by old seeds
  (`emba-faculty`, `witus-faculty`, `witus-health`, `witus-languages`, `trade-faculty`) get the role
  mailboxes BAM chose, keyed by username and idempotent. No seed creates these accounts any more.

Tests: `tests/account-settings.test.ts` (rules), `tests/account-settings-routes.test.ts` (routes),
`tests/awews-faculty-migration.test.ts` and `tests/isolation/account-settings.db.test.ts` (the SQL).

## Offline: what works without a connection

The service worker (`public/sw.js`, **v6**) is network-first: online, every page is always fresh.
With no connection, a page navigation is answered, in order, by the learner's **saved** copy
(`witus-pages-v1`, "Save for offline"), the copy **remembered the last time that exact URL was opened**
(`witus-visited-v1`), the install-time shell, and finally `/offline`. The visited cache:

- fills on its own as public pages are opened, whether loaded in full or reached by tapping an in-app
  link (after a tap the worker fetches the page once more as a document, at most every 10 minutes per
  page, since the router's own fetch is never served as a page), plus `/`, `/downloads`, `/offline` and `/help` at
  install (with their JS/CSS), so an installed app opens at `/` offline on first launch;
- is bounded, least recently used dropped first (opening a copy offline counts as use): 150 pages and,
  separately, 50 router payloads, up to 2 MB per page and 1 MB per payload, and 40 MB in all. Pages the
  learner saved on purpose live in `witus-pages-v1` and are never evicted;
- keeps only real pages: a 200 `text/html` response, or a 200 `text/x-component` payload under its own
  `_rsc` URL. Error pages, redirects and other bodies are refused, in the worker and in "Save for offline";
- **never** stores sign-in and invite routes, signed-in areas (`/dashboard`, `/admin`, `/teach`,
  `/audit`, `/cohorts`, `/family`, `/field-log`, `/my-courses`), checkout or billing, URLs carrying
  `token`, `session_id` or `code`, redirects, responses that set a cookie, or responses a route marks
  `private`/`no-store` (the one exception is the `Cache-Control` Next.js puts on **every** dynamic
  page, which would otherwise exclude every page);
- is emptied when the signed-in user changes or signs out (`OfflinePrivacyGuard`, sign-out button).
  Sign-out first cancels every save still in flight, in the page and in the worker
  (`settleOfflineSaves`), so a page that finishes downloading during sign-out is never written after
  the purge.

Offline, the root layout shows a "You're offline" bar on every page (`OfflineBanner`), in-app links
load the page in full so the worker can answer them (`OfflineLinkFallback`, `src/lib/offline-links.ts`),
and server-backed buttons say "Needs a connection" (`src/lib/needs-connection.ts`). Writes that can wait
still go through the offline outbox. Tests: `tests/offline-nav.test.ts` runs the real worker over a dead
network; `e2e/offline-app-shell.spec.ts` drives it in a browser (see `e2e/support/offline.ts` for why
`context.setOffline` alone does not take a service worker offline). Kill-switch:
`NEXT_PUBLIC_DISABLE_SW=1`.

## Develop

```bash
pnpm install
cp .env.example .env.local        # fill in Neon + Better Auth (see plans/user-tasks)
pnpm db:generate && pnpm db:migrate
pnpm seed:tenants                 # creates BVC + a dummy "Acme Academy" test tenant
pnpm dev                          # http://bvc.localhost:3040  /  http://acme.localhost:3040
```

**`pnpm seed`** is the one entry point for every seed script (plans/106): `pnpm seed list` says which
seed owns which course, `pnpm seed status [--prod]` compares every course file with the database
(read-only), and `pnpm seed <course or seed> [--prod]` runs the right script and then says whether it
landed. It refuses to seed production off `main`. A merge to `main` runs `seed:courses`, `seed:well`,
`seed:neuromatch`, `seed:langchain` and `seed:sommelier` by itself (the "Seed production courses" workflow); the rest are
run by hand. Details: [OPERATING.md](OPERATING.md) §3b and §4.

Optional content seeds (each needs `seed:tenants` first; re-seedable, upsert by
`(courseId, slug)`; each also runs as `pnpm seed <name>`):

```bash
pnpm seed:faa        # FAA Part 107 → Learn.WitUS (14 collapsible modules, a quiz per module,
                     #   click-to-reveal quick checks). `pnpm seed:faa --dry-run` prints the
                     #   module → lesson/quiz breakdown WITHOUT touching the database.
pnpm seed:bvc:real   # real 21-episode BVC content → Better Vice Club
pnpm seed:sommelier  # BVC Taster series (named Sommelier until 2026-08-03; the seeder moves any
                     #   course still filed under "BVC Sommelier" to "BVC Taster" and removes the
                     #   old track) → Better Vice Club. Tasting-skills sequels to the BVC
                     #   episodes: Wine (Ep 9, age-gated 21+), Coffee (Ep 1) and Chocolate (Ep 3),
                     #   both un-gated. Every flight carries a parallel drill for non-consumers.
                     #   3 free preview lessons each; price + vetted state are set in the admin UI
pnpm seed:languages  # Spanish/French/Portuguese/Italian → Learn.WitUS
pnpm seed:health     # health/fitness courses (NASM CPT/CES/CNC, Read Your Body's Data,
                     #   ECS Foundations/Fitness) → Learn.WitUS (see scripts/seed-health.ts TARGET_SLUG)
pnpm seed:speedway   # ElementaryMBA: Speedway docuseries (Indy 500), Intro to Robotics & STEAM,
                     #   Young Makers: AI for Kids (F3), and AI for Entrepreneurs (F4), plus the
                     #   seven business-formation courses shared whole from Learn.WitUS, and
                     #   FIRM-01 Read the Statements (Business Core; its preview copy is in seed:courses)
pnpm seed:langchain  # 3 LangGraph/LangChain courses → Learn.WitUS (AI & Technology);
                     #   auto-discovers scripts/data/langchain/<repo>/ (course.json + lessons)
pnpm seed:demo       # demo account (brand_admin on Acme) + baseline enrollments, needs
                     #   DEMO_VISITOR_USER_EMAIL set; run once, and after every reseed of Acme content
```

`*.localhost` subdomains resolve to 127.0.0.1 in modern browsers; no `/etc/hosts` edit needed.

**Operating the app** (migrate + seed order, which seed owns which course, keeping content current):
see [OPERATING.md](OPERATING.md), mirrored in-app at `/help` → "Keeping courses & content current".

```bash
pnpm typecheck   # next typegen && tsc --noEmit
pnpm lint        # eslint + the content guards below, in order
pnpm test        # Vitest, unit + the isolation suite
```

Every content guard inside `pnpm lint` also runs on its own. Several are **ratchets**: pre-existing
violations sit in a `GRANDFATHERED` / `BACKLOG` map with their measured state and may not get worse,
anything not on the list fails, and deleting an entry when you fix its file is the progress bar.
Never add an entry to make new content pass.

```bash
pnpm check:em-dashes       # no em/en dashes in user-visible copy (--list shows protected hits)
pnpm check:quiz-balance    # no bank of 8+ questions parks over 60% of its correct answers at one
                           #   option index without `shuffleOptions: true` (--list prints every
                           #   bank). The fix is always the flag, never reordering options.
pnpm check:longest-option  # ratchet. No bank is beatable by always clicking the LONGEST option;
                           #   `shuffleOptions` does not help, because length travels with the text.
pnpm check:shortest-option # ratchet. The mirror image: no bank is beatable by clicking the SHORTEST.
pnpm check:length-balance  # ratchet. No length POSITION (shortest, 2nd shortest, 2nd longest,
                           #   longest) beats chance by more than 15 points. All three length guards
                           #   import their measure from src/lib/quiz-integrity.ts, as does the
                           #   course-page quiz panel, so a change to a measure changes all of them.
pnpm check:recall          # recall cards quiz the PREVIOUS lesson, never the one they sit on.
pnpm check:reveals         # ratchet. Every `:::reveal` card is well formed, so none rots into
                           #   prose that silently never grades.
pnpm check:assessment-fit  # ratchet. The assessment WIDGET fits its content: no explanation or
                           #   option that names a screen POSITION (options re-shuffle on every
                           #   attempt), no typed fill-in whose only answer is a bare number (a
                           #   closed-set fact multiple-choice tests better), no `**Check
                           #   yourself**` question left as prose. `--list` prints every finding.
pnpm check:standards       # ratchet. Every seeded course declares its standards, or says why not.
pnpm check:series-codes    # course codes (STORY-00, STORY-TRU3) are legal and do not lie about a
                           #   series' shape: no duplicate position, no two courses claiming to be
                           #   the start or the capstone, no lettered track without a track NAME, no
                           #   prefix shared by two series. NOT a ratchet: codes are new, so
                           #   every code that exists was written under the rule.
                           #   A TRACK TAG IS THREE LETTERS (TRU, PER, SCI), not one: 2026-09-19.
                           #   Until then every series shared the same 26 letters and the same
                           #   letter meant different things in different series ("S" was Science
                           #   in CREDIT and "She Did the Work" in DIDWORK). The same pass taught
                           #   the seed registry to read loop-registered entries' series fields;
                           #   it had been reading them as null, so 23 coded courses were never
                           #   checked and two shipped a lettered badge with no track name.
                           #   PRIVATE courses carry NO code at all (BAM, 2026-09-19): a code is a
                           #   promise about where to start, in a series a private course is not
                           #   part of.
pnpm check:page-reachability  # ratchet. No public page is a menu orphan or rides the default OG card.
```

Two checks are deliberately **outside** that list, because they make network calls and a guard that
fails on bad wifi is a guard people learn to bypass:

- `pnpm verify:observability <url>` runs against a DEPLOYED url rather than the working tree. See
  [Verifying a deployment can actually report its errors](#verifying-a-deployment-can-actually-report-its-errors).
- `pnpm check:citation-titles` (`scripts/check-citation-titles.ts`) is the catalog-wide citation check:
  it fetches every staged citation's URL once (User-Agent "Learn.WitUS (https://learn.witus.online)", four
  requests at once, one per second per host, 20 s deadline, results cached in gitignored
  `plans/reports/citation-check-cache.json` so reruns fetch only what is missing or older than
  `--max-age-days`, default 30), compares each page's `<title>` and `og:title` with the cited title, and
  writes `plans/reports/YYYY-MM-DD-citation-check.md` plus the same data as JSON: a summary, a per-course
  table worst first by the ok share of checkable citations, every dead and mismatched citation with the
  page title beside the cited one, URLs cited under several titles, and the hosts that block automated
  requests (`blocked`, never `dead`; loc.gov answers 403 to curl). Classes: `ok`, `title-mismatch`, `dead`,
  `blocked`, `redirect-to-home`, `timeout`, `no-title`, `error`, `unchecked`; a PDF that answers 200 is `ok`.
  `--course <slug>` limits to one course, `--limit N` is a smoke run, `--offline` reports from the cache,
  `--retry-errors` refetches cached timeouts and errors. The whole catalog takes an hour or more. The
  classifier is pure (`scripts/lib/citation-titles.ts`, pinned by `tests/citation-titles.test.ts`). A match
  is not proof the source supports the lesson; a mismatch is a prompt to open the page. Why it exists:
  `plans/bugs/2026-11-24-search-craft-sources-are-landing-pages.md` (home pages cited under invented titles
  and a dead link), and the rebuild program in `plans/101` orders its waves from this report.

The two quiz-integrity guards and the assessment-fit guard all cover the **deterministic** half of
their question. Their semantic halves are advisory buttons on a course's instructor tools,
deliberately NOT build gates, because an LLM verdict is non-deterministic and must never be able to
block a commit: **Audit reveals** (is each self-check answer supported by its lesson?) and **Audit
assessment fit** (does this lesson use the right widget for its content?).

When `check:assessment-fit` flags a typed exercise whose answer is a number and producing that
number by hand genuinely IS the skill (a calculation, a unit conversion), set `computedAnswer: true`
on the item, the explicit opt-out equivalent of `shuffleOptions: false`. Never set it on a year, a
seat count, or a form number.

### Measuring a course, and generating its outline

Two on-demand tools, neither of them a build gate (`docs/course-method/README.md` explains why, and
which tier of the method they belong to):

```bash
pnpm audit:course <slug>                # structural holes: a section with no quiz, a lesson no
                                        #   question ever cites, a lesson assessed only in the final,
                                        #   a review link pointing at no lesson
pnpm audit:course --all                 # the whole catalog, one line each, findings tallied by kind
pnpm audit:course <slug> --spec         # also check pools against the Tier-0 assessment spec
pnpm audit:course <slug> --spec --strict  # exit 1 on any finding, for a course's own final commit
pnpm gen:outline <slug>                 # the course as a structured outline, generated from the
                                        #   committed data so it cannot drift from what is seeded
pnpm gen:outline --series <seriesSlug>  # a whole series (this replaced gen-well-outline.ts)
```

Every question is supposed to carry `sourceLessonSlug`, which is what turns a wrong answer into
"reread this lesson". The eight courses migrated from CentOS carried none, because the CentOS quiz
files have no lesson association: `scripts/lib/source-lesson-match.ts` assigns one at generation time
(structurally when a section holds a single lesson, by BM25 over the section's lessons otherwise) and
**declines when the evidence is thin**, because a wrong "reread this" link is worse than no link.
`pnpm gen:health` reports its coverage on every run. The 120 questions it declined were then read
against their chapter's lessons and assigned by hand in `scripts/lib/source-lesson-overrides.ts`
(keyed by prompt, because seven of the eight modules are generated and gitignored), so **every
question in every readable course now names the lesson that teaches its answer.**

`audit:course` exists because twelve green guards are not the same as a complete course: the nine
WELL courses passed every one of them while all nine were missing their terminal-section quiz, 27
lessons appeared only inside a final's pool, and one lesson had no question anywhere. A guard cannot
see a hole it was not written to look for. `gen:outline` exists to feed an adversarial review pass
something produced from the same modules the seeder reads, rather than a hand-written summary that
has drifted.

### Exporting a course as an EPUB or a PDF (for an e-reader)

```bash
pnpm export:epub <slug>                       # writes content/epub/<slug>.epub (content/ is gitignored)
pnpm export:epub <slug> --out ~/Downloads/x.epub
pnpm export:epub faa-part-107 --content <dir> # FAA only: read the academy-import from <dir>
pnpm export:pdf <slug>                        # writes content/pdf/<slug>.pdf; same flags as export:epub
pnpm export:pdf <slug> --no-toc-pages         # one layout pass: faster, no page numbers in the contents
```

The course comes from committed data through the seed registry, the same modules the seeders read;
FAA Part 107 is assembled from the gitignored `content/drone-curriculum/academy-import/` by
`scripts/lib/faa-course.ts`, the builder `pnpm seed:faa` uses. No database is touched. The book is
built by `courseToEpub` (`src/lib/epub/course-to-epub.ts`), a pure function: EPUB 3 with an NCX for
older readers, one chapter per lesson, lesson markdown rendered by the lesson page's own parser.
Quiz, check-yourself and recall answers sit in an Answers section at the end of each chapter, linked
both ways, so a reader can test themselves before looking. Images become their alt text (nothing is
hotlinked). Kindle takes the file through Send to Kindle; Kobo and Apple Books open it directly.

The PDF is built by `courseToPdf` (`src/lib/pdf/course-to-pdf.tsx`) with `@react-pdf/renderer`, pure
JavaScript: no browser runs, unlike the dev-time `gen:pdfs` path, so the same function serves the admin
route below. Letter size, 11pt body, generous margins: a title page with the course's notices (the
site-wide educational disclaimer and any certification notice registered for the course), a contents page
with page numbers (the document is laid out twice; the first pass records where each lesson lands), one
lesson per section starting on a new page with the module as the running header and
"Learn.WitUS · course · page N of M" as the footer, a PDF bookmark per lesson, and the same Answers page
at the end of each lesson as the EPUB. Lesson markdown goes through `src/lib/pdf/markdown-pdf.tsx`
(headings, lists, tables, links with their address printed, code, footnotes); a reviewer packet or a
handout later is a different document composed over that same mapping. Standard PDF fonts, so Western
European text sets cleanly; other scripts and emoji depend on the reader's fallback. A long course takes a
while: FAA Part 107 (118 lessons, 488 pages) renders in about 20 seconds with react-pdf's experimental pagination (537 pages and 29 seconds without it).

**In the app: two admin-only buttons.** `/teach/[courseId]` shows **Download EPUB** and **Download PDF**
beside **Recording script** to a viewer the export routes would serve (`courseExportAccess`): a tenant
admin (platform owner or `brand_admin`) for an open course, the same gate as the school gradebook
export; also the course's own instructor for a private or held one; and only the owner and its own
instructor for an owner-only one. A teacher who is not an admin never sees them on an open course. They call
`GET /api/admin/courses/[id]/epub` and `/pdf` (`[id]` is the slug or uuid), which 401 signed out, 403 a
non-admin, 404 a course outside the request's tenant, and otherwise build the book **from the database**:
the published lessons a learner sees, sectioned by module, as an attachment named `<slug>.epub` or
`<slug>.pdf` with `Cache-Control: no-store`. The CLI scripts read `scripts/data` instead, so a draft course
can be exported before it is seeded.

## Future classes & features (`/admin/future`)

Owner-only review surface for everything proposed but not yet built, the *She Did the Work* course
proposals plus a research seed per subject, the extra civics courses, and the Travel & Living Abroad
track. Groups render as collapsible sections (item count in the heading; only the first starts
open), so 40+ proposals scan as a screenful of headings. Leave a note on any item and it lands in
`future_work_notes`; read the notes back from a terminal, no copy-paste:

```bash
pnpm future:list                  # open notes, all schools (--tenant <slug> · --status open|done|all
                                  #   · --item <key> · --limit N)
pnpm gen:future-work              # regenerate src/lib/future-work-content/* from plans/future-courses/
pnpm gen:course-index             # regenerate scripts/data/README.md, the course index by category
```

The proposals are **committed** (`src/lib/future-work-content/*`, generated from the gitignored
`plans/future-courses/` notes by `gen:future-work`), the app never reads `plans/` at runtime, so the
page renders the same in production. Add a proposal by dropping markdown into the category folder it
belongs to under `plans/future-courses/` (folders are named after the app's course categories, see
`scripts/lib/plan-categories.ts` and `plans/future-courses/README.md`) and re-running the generator;
notes are auto-discovered, and an entry in `src/lib/future-work.ts` is optional curation. A folder
holding a `*READ-ME-FIRST-private-study-only.md` marker is never generated into the repo.

## Owner library (`/admin/library`)

Owner-only reading room for BAM's private long-form ebooks (interview prep, the commercial
playbook). The markdown lives outside this public repo; `node scripts/sync-library.mjs
<markdown files...>` upserts each file into `library_documents` (slug from the filename minus any
date prefix, title from the first `#` heading, sort order from the argument order), and the pages
render it through the same safe `Markdown` component lessons use. The table is platform-level (no
`tenant_id`), both pages sit behind `requirePlatformOwner()`, and nothing tenant-scoped or public
links to it, so no school ever sees a byte of it. Mirrors `/admin/library` on witus.online.
Migration `0048_nebulous_vermin.sql` creates the table (`pnpm db:migrate:prod` after merging).
The owner can also download each document's typeset **PDF** (uploaded by `sync-library.mjs` from
the sibling `<name>.pdf`; migration `0052` adds the columns) from the list rows or the reader
header — attachment download, no caching. The **EPUB** works the same way (for the e-reader): the
sibling `<name>.epub` (witus.online's `npm run library:epub` writes it) is uploaded by the same
script, migration `0072_library_epub` adds the columns, and `Download EPUB` links to
`/admin/library/<slug>/download?format=epub` (`application/epub+zip`). Either file is cleared when
its sibling is gone, and a file over 4 MiB is not stored, because the route returns it in one
response and Vercel caps function responses at 4.5 MB (`src/lib/library-formats.mjs`).
`pnpm library:sync:prod <markdown files...>` runs the same
script against `.env.prod` (`.env.local` carries no database URL, so the plain form needs one exported).

## My Field Log: site tours and imported routes (`/field-log`)

A project's **legs** are its stops. Each leg now has a **Visited** checkbox (optimistic, and queued
offline like captures, then replayed when the connection returns), its **notes** rendered as text with
links (site paths such as `/bam/<course>/lesson/<slug>` and http(s) URLs; never markdown or HTML), a
**Directions** link when it has coordinates, and the tab shows how many are visited with a jump to the
next stop. Ticking calls `PATCH /api/field-log/projects/[id]/legs/[legId]`, which 404s for a leg outside
that project or a project the user cannot reach. The **`site-tour`** template is the checklist for a
route of places (plan, consent, capture, verify, publish), and every checklist now shows the template's
own labels.

A long route is loaded rather than typed: `pnpm field-log:import <file.json> [--email] [--tenant]
[--replace] [--check]` (and `field-log:import:prod`) creates one project with a leg per stop. It refuses
a git-tracked file, because an itinerary says where someone will be and this repo is public; keep the
JSON under the gitignored `content/` tree. Re-runs are safe: legs match by name and keep their visited
tick, and a leg missing from the file is reported, never deleted. The file shape is in the script's
header, including each leg's optional `permissionNote` (a re-import that leaves it out keeps the one
already stored).

**Permission note.** Each leg has a `permission_note` (up to 500 characters, migration
`0068_jittery_changeling`): what permission covers filming at that stop, in the learner's words, such
as "Public viewpoint, no permission needed". It is set on the add-leg form, in the "Use in a lesson"
panel, through `PATCH .../legs/[legId]`, or from the import file, and it shows on the leg card. Like the
rest of the consent minimum it holds no contact details.

**Contact log and follow-up dates.** Each leg has a contact log (`project_leg_contacts`, migration
`0090_safe_gwen_stacy`): how someone there was reached (email, phone, visit, video call, event, social or
other), the day, what happened, an optional next step and an optional follow-up date. Open follow-ups are
listed above the tabs, due ones first, and a project's card shows how many are due. **Done** finishes one,
**Move to** sets it a week from today, and logging another contact at the stop finishes its earlier
follow-ups unless the box is unticked. Routes: `POST .../legs/[legId]/contacts`, `PATCH` and `DELETE
.../contacts/[contactId]`. The browser supplies the entry's id, so an entry written offline (queued on the
device, like a capture) and sent twice is stored once. Dates are plain `YYYY-MM-DD` and "today" is the
viewer's, not the server's (`src/lib/field-log-contacts.ts`). It is the crew's own record of contacts made
outside the app, not messaging: an entry has no recipient and no read state, and `getReviewBundle` leaves
the log out, so peer reviewers never see it. `tests/field-log-contacts.test.ts` pins the table's columns so
it cannot grow into an inbox. The log is in the JSON export and on the print page.

**Use in a lesson (tours from the field, plans/93 section 2).** A photo or video logged on a leg can fill
an empty tour slot: a `virtual_tour` lesson with no tour link of its own (the 14 site-history courses'
"Now" lessons). The panel appears on each leg only for a viewer who may fill at least one slot, which
is the **platform owner**, the **course's own instructor**, or (plans/96 Q3) a **school admin** on a
course that is not owner-only; it suggests the slot the leg's notes link
to, lists the leg's captures with the ineligible ones disabled and the reason shown, and offers an
editable credit (default "Photo by {name} at {stop}, {place}, {month year}."). The server refuses, with
the reason (`GET|POST /api/field-log/projects/[id]/legs/[legId]/tour-targets`, 422): a subject who
**declined**; a capture that **involves a minor** without **written** consent; any kind but **photo or
video**; a missing or non-**https** link; a link that **cannot be shown** in a lesson (a Drive folder, a
YouTube channel, an audio file); a leg with **no permission note**; and, since plans/96 v2, a publish
without `peopleAttested: true`, the publisher's tick on "No identifiable person appears in this capture,
or each one has consent recorded on it" (stored as `lesson_tour_embeds.people_attested_at`, migration
`0073_tour_projection_and_attestation`). The tour lives in its own table,
`lesson_tour_embeds` (one per lesson, a copy of the capture's link and the credit), because the course
seeder rewrites `lessons.content_url` on every seed. Media stays **link only**: nothing is uploaded or
hosted, and a Google Drive file link is shown through its `/preview` form. **Every lesson read re-runs
the same rules** against the capture and leg as they stand, so a consent later set to declined, a
removed permission note, a changed link or a deleted capture takes the tour off the lesson at once.
While a tour is live, the lesson and course pages drop the title's "(360 tour, forthcoming)" suffix and
the body's opening "forthcoming" paragraph; the course files are not edited. Offline downloads, in-course
search and `/api/v1` name such a lesson the same way (`withTourDisplay`, `displayTourTitle`).
**`/teach/tours`** (linked from the `/teach` header, with `loading.tsx` and `error.tsx`) lists every tour
slot as empty, shown, hidden (with why), or with its own link. On each tour: **Check link** (`POST
.../tour/check`: fetches the stored link once, https and public hosts only, at most 3 redirects, 5
seconds, nothing stored or logged), **Edit credit** (`PATCH .../tour { creditLine }`, 1 to 400
characters), **Attest** for a tour published before the attestation existed (`PATCH .../tour { attest:
true }`; such tours stay shown and are only labelled here), and **Remove** (`DELETE
/api/courses/[id]/lessons/[lessonId]/tour`). All four use the course-editor guard, which since Q3 matches
who may publish. Nothing is requested or queued: a learner proposing a tour to an instructor is out of
scope under the no-inbox rule. The public read API (`/api/v1`) carries the cleaned title of a filled slot
but not the tour itself (Q4).

**360 photos (plans/96 v2).** A photo capture can be marked **This is a 360 photo** on the capture form,
or with **360** on the Captures list (`PATCH /api/field-log/projects/[id]/captures/[captureId] {
projection }`; `project_captures.projection` is `flat`, `equirectangular` or null, photos only). A tour
whose capture is marked so and whose link is an image file opens in a look-around viewer
(`src/components/panorama-viewer.tsx`, one WebGL fragment shader, no library, fetched through
`next/dynamic` only on that lesson): drag, arrow keys (Shift for larger steps), plus and minus, Home,
zoom buttons, an accessible name naming the lesson, a visible hint and a **View as a flat image** link. A
Drive link stays Drive's own flat preview; a host without CORS headers, or no WebGL, falls back to the
flat image with the same credit. The view math is pure in `src/lib/panorama.ts`.

**Product events (plans/96 Q5).** `lesson_tour_published` { course_id, lesson_id, media_kind, projection
}, `lesson_tour_removed` and `lesson_tour_credit_edited` { course_id, lesson_id }, and
`tour_viewer_opened` { lesson_id }, all through `capture()` in `src/lib/analytics/` after the server
answered OK. Ids and kinds only.

## Admin home + self-serve brand settings

The `/admin` landing is a consolidated dashboard: headline tenant-scoped counts (learners, active
enrollments, courses published with the unvetted remainder, completions, open problem reports,
leads; the owner also sees new curriculum feedback, media awaiting review, and upcoming live
sessions), each linking to its surface, above the full tool grid. "Open problem reports" counts
everything not yet `closed`, so a row parked at `triaged` still shows in that number. On
`/admin/reports` itself, every row off `new` now displays the reason recorded against it (the
`--note` that `pnpm reports:triage` requires, stored in `problem_reports.resolution` by migration
0058), and a row off `new` with no reason recorded says so rather than looking settled: closing a
report without saying why stops the next person from ever looking again. `/admin/settings` self-serve
flags now also include **Learning paths** (`flags.paths`) and **Lead funnel** (`flags.leadFunnel`)
alongside the existing set. Deployment-identity flags (`recruiting`, `surface`, `aiProvider`,
`ecosystemSso`, `firstParty`) stay deliberately out of self-serve.

## Lesson maps: county and tribal-area atlases

The lesson-map choropleth gained two lazy-loaded atlases (plans/49 remainder):
`atlas: "us-counties"` (5-digit county FIPS, US Census cartographic boundaries via the existing
`us-atlas` package, own async chunk) and `atlas: "us-aiannh"` (American Indian / Alaska Native /
Native Hawaiian areas from the Census 2024 AIANNH boundary file, in-repo simplified TopoJSON,
381 KB, own chunk). The AIANNH layer is separately styled (its own dark outline over a neutral
state base, never a shade of the state ladder, because a tribal nation is a separate sovereign)
and draws only boundaries plus each area's official Census name: every color and claim must come
from the lesson's own cited `regionLegend`. Pure join/legend helpers in
[src/lib/map-atlas.ts](src/lib/map-atlas.ts).

## Marketing tools (`/admin/marketing`)

One surface for the growth levers that exist: lead and interest signals (top courses by people
waiting), share counts by channel, which published courses have not been announced yet (linking
the existing `/teach/announce` batch tool), promo-code management, and email-campaign drafts. A
**Compose announcement** form drafts a course announcement from the course's own title,
description, and URL, with copy-to-clipboard and a `mailto:` fallback: sending happens through
BAM's own email tool for now, and the page says so. Bulk sending is deliberately unbuilt until
seven audience/consent/deliverability decisions are made (recorded in the branch notes), because
list hygiene failures would put the transactional magic-link mail at risk.

## Brand self-serve (`/admin/settings`)

Brand admins self-serve the full brand identity: name, tagline, accent colors, wordmark, PWA
short name, theme color, logo, favicon, and the default social card, each with a live preview and
https-only URL validation, plus a server-rendered "Saved brand" card showing how the stored
identity renders today. Only theme keys with a verified consumer are exposed: a setting that
silently does nothing is worse than no setting (`manifestUrl` stays a DB-level escape hatch on
purpose, since a self-serve external manifest is an easy installability-breaker).

## Course pages link to their bundles and series

A course page shows the paths it belongs to (linked), the series it is part of (linked when the
course carries a series slug), and an **"Also available in a bundle"** aside listing every
PUBLISHED bundle containing it, each linking to `/bundles/[slug]` with its price. Unpublished
bundles are withheld (a link nobody can buy is a dead end), and the Coming-soon face of an
unvetted course still shows no offers of any kind.

## Vetting: finding and clearing the queue

`/teach?status=unvetted` is the vetting queue, preselected from the URL, with the owner-only bulk
**Mark vetted** controls, reachable as **"Courses to vet"** from both the admin rail and the
signed-in site menu (owner-only in both: an instructor offered the link would reach a queue whose
buttons reject them; both menus read one shared `VETTING_QUEUE` constant so they cannot drift). The `/admin` home tile for published courses links straight there
whenever something is waiting, and any unvetted course carries an owner-only CTA
([src/components/vet-course-cta.tsx](src/components/vet-course-cta.tsx)) on the course page and in
the course manager, with a one-click **Mark this course vetted** button, so review happens where
the course is rather than after a walk to another surface.

Every vetting change is recorded in `course_vetting_changes` (migration 0093): who, in what role,
when, the stamp before and after, and an optional reason, written in the same transaction as the
change by the course PATCH ([src/db/queries/course-vetting.ts](src/db/queries/course-vetting.ts)) and
by the Better Vice Club seeder when it closes a shared copy. The course workspace's **Visibility** box
shows the latest change ([src/lib/vetting-changes.ts](src/lib/vetting-changes.ts)) and has **Mark
unvetted…** for a vetted course.

**Share for feedback.** A course strangers can already read gets a copyable link on its workspace
(`?feedback=1` on the course page) that shows a note pointing readers at the lesson feedback box,
which lands on `/teach/feedback`. It grants nothing and lists the course nowhere new; an unvetted
course is pointed at review invites instead ([src/lib/feedback-share.ts](src/lib/feedback-share.ts)).

## Review boards collapse by course

`/admin/citations`, `/audit/citations` and `/admin/research` group by course and start collapsed,
each summary line carrying its own counts (`12 sources, 3 unverified`, `5 checks, 3 open`), so a
reviewer picks the course with outstanding work without scrolling past the finished ones. Nothing
auto-expands on a multi-course board: with most citations still unverified, "open the groups with
work" would expand nearly everything and undo the point. The per-course "show only unchecked"
filter lives inside the panel it filters, so collapsing cannot defeat it.

**Every public course is staged (2026-10-26; CREW-07 and CREW-08 added 2026-10-27 once their seed put them in the
database, because `pnpm check:citations` fails a staged course that yields zero citations).** `STAGED_COURSES` now lists every course whose lessons
carry `## Sources` or `## References` in production, except private courses: 326 courses and 10,037
citations in `/admin/citations` (2026-10-27), up from 56 and about 3,900. The list was built from the database
(visibility other than private), so the boards above are the whole public catalog, not a sample.
Private courses stay out because the registry is a committed file in a public repository. A new
course still joins the list when it ships.

## Civics courses link back to their index

A `state-civics-<code>` course links back to `/civics`, the map that is actually its index; any
other Civics-category course links to the Civics slice of the catalog; anything else gets no extra
link ([src/lib/civics-nav.ts](src/lib/civics-nav.ts)). Course pages also carry an **"Also available
in a bundle"** aside with a *Get the bundle* CTA that lands on the bundle page rather than charging
in place, plus linked paths and series.
## Sales and promotions (no code needed)

Brand admins can put a course, a bundle, or the whole school on sale from `/admin/marketing`:
percent off, dollars off, or free, starting now or on a date, ending on a date or running
indefinitely until ended by hand. The catalog shows the list price struck through beside the new
one, and **checkout re-resolves the price on the server**, so the amount charged is always the
amount shown. The course's list price is never overwritten, so ending a sale restores it exactly.
Promo codes still work alongside sales. Subscription pricing is deliberately out of scope until
the recurring-discount rule is decided ([src/lib/sale-pricing.ts](src/lib/sale-pricing.ts),
migration `0054`).

## Catalog prose is US English

A 2026-08-19 sweep converted 3,421 UK spellings to US across 118 course files, touching only
display fields. Machine-readable and history-keyed strings were left alone by construction: no
slug, quiz prompt, `:::reveal` question, accepted-answer list, URL, bibliography entry or verbatim
quotation changed (the US Constitution's "good Behaviour", the International Labour Organization's
own name, and 143 other proper nouns included). What remains is logged with file and line in the
sweep's own report.

## Private study programs (owner-only courses)

`seedAuthoredCourse` accepts insert-only `visibility: "private"` + `publishHoldReason`: the
course is born unpublished and owner/instructor-only, invisible on every public surface
(catalog, series, sitemap via `includeInSitemap`, api-v1, embeds, specializations), while the
owner can still enroll, study, and complete it — completions mint real `/verify/[token]`
credentials. Insert-only means the later PUBLIC FLIP in the admin UI survives every re-seed
(same rationale as `price`). First consumer: the WELL wellness-coaching series (plans/67).
Pinned by `tests/isolation/private-course.db.test.ts`. Courses that name external certification
bodies render a canonical not-affiliated notice from the `CERT_DISCLAIMERS` registry.

## Specialization credentials

Named three-course tracks (shared research core + craft medium + subject, per the Documentarian
program's architecture in `plans/future/12`) earned automatically when all three courses are
complete. Definitions are committed typed course-slug triples in
[src/lib/specializations.ts](src/lib/specializations.ts); award and progress are **computed at
read time from `course_completions`** (no new table), tenant-scoped so a triple with any leg
unpublished in the requesting tenant simply does not exist there. Shown on the learner dashboard
(earned + in-progress with the remaining courses) and the Family view (earned only). Each earned
leg links to its existing `/verify/[token]` course credential. A set is deliberately presented as
an internal platform record, never an external certification.

**Path certificates and badges (2026-12-06, migration `0087_path_certificates`).** A set may carry a
`badge` (one emoji and a short name); the first is **From Fiber to Fabric** (Making String,
Knot-Tying, Crocheting, 🧶). The rule file is still the only place a set is defined and "earned" is
still computed, but the day a set is earned `POST /api/courses/[id]/complete` also stores a **path
certificate** (`path_certificates`: tenant, learner, set, earned date, a snapshot of the course list,
a token) and sends one email. Its public page is **`/verify/path/[token]`**, tenant-scoped by column
(another school's token is a 404), with its own title, description and social card, and `noindex`.
A badge-faced set follows the school's gamification setting: shown at "light" and "full", and absent
on "off" (no row, no badge, no certificate, no course-page line); sets without a badge show at every
setting. Each course page of a live badge-faced set says what finishing earns and links the other
courses. Rules for a stored award (never withdrawn when a course changes, deleted only with the
account, no revoke) are at the top of [src/lib/path-certificates.ts](src/lib/path-certificates.ts);
the app and the backfill share one implementation in
[src/lib/path-certificate-store.ts](src/lib/path-certificate-store.ts). Learners who had already
finished a set get their certificate, without an email, from `pnpm certificates:backfill:prod`, run by
`.github/workflows/backfill-path-certificates.yml` (OPERATING.md, section 3d). Pinned by
`tests/path-certificates.test.ts` and `tests/isolation/path-certificates.db.test.ts`.

## Media verification (`/admin/media`)

Owner-only sign-off on every image, video, audio file and document uploaded for a course, **before
that course goes live**. It is the third review list beside Citations and Source checks, and the one
that covers what neither of those can: a course can be perfectly cited and still ship a figure with
murky rights, a caption describing a different photograph, or a scan too dark to read.

Each uploaded asset is registered in the tenant-scoped `media_assets` table with its **provenance
triple** (`credit`, `rights_status`, `source_url`) and sits at `pending` until it is approved or
rejected. The card renders the **real asset**, not a filename: an `<img>` for images, a player for
audio and video, a link for documents. Two rules are enforced in the API as well as in the form,
matching the citation board: a **rejection cannot be saved without a note** (a rejected image whose
problem was never written down gets re-uploaded unchanged), and media whose rights read `unknown`
**cannot be approved at all**. The top of the page shows the pending / approved / rejected counts and
**which courses still have media waiting**. Each card also names the lesson the asset illustrates,
links to it, and quotes the prose either side of its `:::figure` line (see
[Review context](#review-context-where-in-the-course-does-this-appear)).

```
GET   /api/admin/media          # this tenant's assets, newest first
POST  /api/admin/media          # register an upload: url, kind, credit, rightsStatus, sourceUrl (+ course/lesson/alt/caption)
PATCH /api/admin/media/[id]     # record a decision: { status, note }
```

Assets reach the queue in two steps. `node scripts/upload-course-media.mjs --batch <name> [--dry-run]`
copies a batch (`scripts/data/media-batches/<name>.mjs`) into Cloudinary and writes a manifest
(`scripts/data/media/<name>.json`); then `pnpm register:media:prod <manifest>` registers it here. The
uploader **reads rights from the source and never from the batch**: a Wikimedia Commons licence, a
Library of Congress rights advisory, Project Gutenberg's RDF rights line ("Public domain in the USA.")
or an Internet Archive item's licence (Public Domain Mark or CC0), not-in-copyright status or rights
note (the last two sources added 2026-10-07). It records the statement verbatim, refuses an item that
states nothing, and refuses an image URL that does not belong to the item whose rights it read. A dry
run writes the manifest too, with `url: null`, so never commit a dry-run manifest over a real one.

Everything goes through the scoped DAL, so one school's unreviewed media is invisible to every other,
and a by-id decision on a foreign asset **404s** rather than redirecting. The pure clearance logic
lives in [src/lib/media-verify.ts](src/lib/media-verify.ts): `isCourseMediaCleared(slug, assets)` is
true when every registered asset for that course is approved, so "media signed off" is a checkable
pre-launch condition. Migration `0049_typical_the_leader.sql` creates the table (`pnpm
db:migrate:prod` after merging).

## Review context: where in the course does this appear?

Every review surface used to ask for a judgment call on a fragment cut out of its lesson. Citations
showed a bare APA string and asked whether the source says *what the lesson claims*, with no way to
read the lesson. Source checks asked about a hedge without showing the sentence that hedges. Media
showed a picture with no sight of the lesson it illustrates. A decision made blind is worse than no
decision, because it **closes** the item and nobody looks again.

All four boards, `/admin/citations`, `/audit/citations`, `/admin/research` and `/admin/media`, now
name the course and lesson, link straight to the lesson, and quote the lesson's own words where they
can be found honestly:

| Board | Context shown |
| --- | --- |
| Citations (owner + auditor) | The sentence carrying the in-text citation, e.g. the prose ending `(Fuller et al., 2020)`. Computed by `pnpm gen:citations` and committed, so `src/lib/citations.ts` still reads no database at request time. 137 of 883 citations match; the rest list their sources without in-text citations and get the link alone. |
| Source checks | An optional hand-recorded `lesson` slug and verbatim `quote` on the check, **verified against the live lesson on every render**: a check whose hedge has been rewritten out of the course is stale, and the board says so instead of quoting text that is gone. |
| Media | The prose immediately before and after the asset's `:::figure` line, which is the argument the picture is standing in for. |

**Nothing is guessed.** Every helper returns null when it cannot find a real match, and every missing
link comes with a sentence saying why ("this school does not host that course"). A wrong location is
worse than none: it sends a reviewer to the wrong page and they have no reason to doubt it. That is
also why the source-check `lesson` field is written by hand rather than keyword-matched, with
`pnpm locate:research-checks` printing the candidate lessons and the matching sentences as evidence
for a human to read (12 of 20 checks are located; the other 8 name group labels such as
`pricing: market anchors` rather than a course, and stay unlocated).

**Isolation.** The lookups (`ScopedDb.listLessonLocations`, `ScopedDb.listLessonBodies`) filter
`tenant_id` on lessons *and* courses. The citation registry is global (a citation is a property of
the text, not of a brand), so on a school that does not host a staged course the entry renders its
names with no link. A slug held by two instructors in one school links to nothing, matching
`getCourseByIdOrSlug`. `/audit/citations` feeds the lookup from the same groups that already encode
the auditor's grant, so it cannot widen it. Covered by
[tests/isolation/review-context.test.ts](tests/isolation/review-context.test.ts) and
[lesson-locations.db.test.ts](tests/isolation/lesson-locations.db.test.ts). No migration.

## Cross-course links, approved before they render (`/admin/cross-links`)

The catalog is past 200 courses and its value is increasingly in the connections: the architecture
course teaches Robert R. Taylor at Tuskegee, the construction research names the McKissack contract
at the same field, and a learner on either page has no way to reach the other. `pnpm cross-links`
finds those mechanically. Whether two courses **should** link is a judgment call, so a finding is a
candidate, not a link.

**Owner-approved, one mention at a time.** `/admin/cross-links` groups candidates by the course doing
the mentioning, collapsed like the other review boards, and each card shows the target course, the
lesson the mention sits in, and **the sentence itself**. That sentence is the feature: judging
"does this course mean the Who Gets Named course, or is that phrase ordinary English here" is
impossible from two slugs and trivial from one sentence, and a decision made blind is worse than no
decision because it closes the item and nobody looks again. The sentence is re-checked against the
live lesson on every render, so a candidate whose prose has been rewritten says so instead of being
approved on evidence that is gone.

**Approved links render as a short "Related courses" list under the lesson.** The lesson body is
never edited. That is the whole point of the links being data: an edit is not reviewable, revocable,
or per-school, and a link that lives in the prose cannot be withdrawn without a content change.

**A rejected candidate is not an unreviewed one.** Two tables, following `ebook_approvals`:
`cross_link_approvals` holds a row **only when the link is approved**, so absence is the default and
the default is that nothing renders; a rejection is its own row in `cross_link_dismissals`. The
asymmetry is the argument. Forgetting to consult the dismissals table shows a decided candidate in
the owner's queue again, which is visible and safe; forgetting a `decision = 'approved'` filter would
publish a rejected link, which is invisible. A decision **flips** (approving deletes any dismissal
and vice versa), so no reader ever needs a precedence rule, and undoing deletes both rows, which is
the only path back to "nobody has looked at this".

**Where the candidates come from.** `pnpm gen:cross-links` reads `lessons.text_content` from the
**database** and writes the committed registry `src/lib/cross-link-content/cross-links.ts`, the same
split and the same reason as `pnpm gen:citations`: BVC episodes come from gitignored CSVs, the health
courses are generated, FAA and the languages have their own seeders, so a source-file reader silently
covers about two thirds of the library. That is survivable in a developer report and not in a review
queue, which looks finished when you reach the bottom of it. The registry ships **empty** until that
command is run; the board says so rather than looking like a queue with no work left. The matching
rules are shared by the report and the generator ([src/lib/cross-link-detect.ts](src/lib/cross-link-detect.ts))
so the two cannot drift.

**Isolation.** A decision is per tenant, so one school never inherits another's links. On top of
that, every approved target is resolved through `ScopedDb.listCourseLocations` at render time: a
course this school does not host, holds unpublished, or holds twice at one slug (`courses.slug` is
unique per instructor, not per tenant) renders **nothing at all**, not a 404 and not an explanation,
because the learner never knew a candidate existed. The API validates the triple against the registry
before writing, so a POST cannot mint a link between two courses no lesson mentions. Covered by
[tests/isolation/cross-links.test.ts](tests/isolation/cross-links.test.ts) and
[cross-links.db.test.ts](tests/isolation/cross-links.db.test.ts). **Migration 0060.**

## Connection graph (`/admin/graph`)

Owner-only view of how the catalog hangs together, answering the two questions scrolling a
180-course list cannot: *what is this course connected to*, and *what is connected to nothing?*

**Derived at request time, never stored.** No table, no migration, no cron, no cache: the graph is
rebuilt from live rows on every load, so a course added or a prerequisite set in `/admin/paths` a
minute ago is already in it and there is no regeneration step to forget. Edges come from
`course_prerequisites` (required, solid with an arrow; recommended, dashed with an arrow) and the
`ENTITIES` registry (two courses covering the same person, case, law or concept, the line labeled
with the entity's name). Category drives color and clustering. **Entity links are code, so they
move on deploy, not on save**, and the page says so rather than implying otherwise.

Two pictures, both deterministic trigonometry with **no `d3-force` and no new dependency**, so the
same course draws identically every time and a screenshot is comparable between sessions: an
**ego-centric radial** view of one course with its neighbours on rings by tie strength, and a
**whole-catalog** view clustered by category rather than scattered into a hairball. Semantic (CYOA)
neighbours are deliberately **not** drawn: the similarity match is lesson-grained, so rolling it up
to a course-level line is a judgment call whose choice would be visible in the output, and the
underlying query only sees courses that opted into cross-course CYOA.

The other half, and the more useful one, is the **orphan and weak-link report** under the drawing:
unconnected published courses, single-thread courses, **category islands** (a category no edge
leaves), entity coverage including entities inert here because fewer than two courses resolve,
one-way recommendations, and **dangling entity references**, an `ENTITIES` course slug matching no
course in this school, which nothing else in the app catches. That report is also the accessibility
path: the SVG is `aria-hidden` and every node and edge it draws is a link in the tables below it.

Expect most of the catalog to show as orphaned today. That is the picture telling the truth, not a
broken page. The graph logic is pure and DB-free in
[src/lib/course-graph.ts](src/lib/course-graph.ts) (unit-tested in `tests/course-graph.test.ts`);
reads go through `ScopedDb.listPrerequisiteEdges()`, which scopes **both** ends of every
prerequisite to the tenant. No migration.

## Quiz integrity panel

Every course page with a quiz carries a collapsed card under its standards block, **"How this
course's quizzes are built"**, that shows a visitor the facts the quiz-integrity rule enforces in
lint, one sentence per measure:

- **Shuffle**: how many quizzes reshuffle their answer options on every attempt (`shuffleOptions ??
  true`, exactly as `toSafeQuiz` serves it, so only an explicit `shuffleOptions: false` counts against).
- **Length balance**: how many quizzes of 8 or more questions pass every length measure (the
  longest, shortest and full-balance guards), so the right answer cannot be picked out by length.
  Left out entirely when no quiz is that big, rather than shown as "0 of 0".
- **Linked to a lesson**: how many questions carry a `sourceLessonSlug` naming a published lesson
  in the same course, so the review link lands.
- **Explained**: how many questions carry an explanation shown after the learner answers.

There is deliberately no "the explanation cites the lesson" measure: that is a judgment call, and the
quiz-integrity rule keeps judgment out of deterministic checks. A course with no quiz renders nothing.

**Computed on read, never stored**, so no badge goes stale and there is no migration. The full course
page counts from the lessons it already loaded (published lessons only). The **Coming-soon** face of an
unvetted course cannot be handed a lesson, so it calls `ScopedDb.courseQuizIntegrity(courseId)`, where
Postgres unpacks `quiz_content` with `jsonb_array_elements` and returns only option **lengths**, the
correct index, whether an explanation exists and the source slug; the face receives the counts object
and no question text ever leaves the database.

**`/admin/quiz-integrity`** (owner only, in the admin sidebar) lists every course in the school, worst
first by the share of measured quizzes passing length balance, with a school-wide pass share on top that
doubles as the length-balance campaign's progress bar. Its figures come from the database (the quiz
content as last seeded), while the lint guards read the authored source and skip any question with a
computed option, and SQL counts characters slightly differently from JavaScript, so a figure there can
differ slightly from lint. The page says so; the lint figures are the ones that gate a commit.

The measures live once, in [src/lib/quiz-integrity.ts](src/lib/quiz-integrity.ts): the constants and
per-question strategy values that `check-longest-option.ts`, `check-shortest-option.ts` and
`check-length-balance.ts` import, plus `measureBank` and `courseQuizIntegrity` for the panel. Pinned by
`tests/quiz-integrity.test.ts` (equal lengths score chance, a visibly longest correct option scores 1.0,
a k-way tie scores 1/k, true/false limits of 65% and 75%, banks under 8 questions unmeasured) and
`tests/isolation/quiz-integrity.db.test.ts` (tenant-scoped, counts only; skipped offline).

**For the course's editors (version 2, plans/98).** `/teach/<course>` carries a **Quiz checks**
section with the same sentences the public card shows, then lists each **measured** quiz (8 or more
questions) that does not pass the length check, linked to its lesson in the Lessons list, with the fix:
"Rewrite option text so the right answer is as often long as short. Do not reorder options or edit the
question." It reads the database through `ScopedDb.listFailingQuizBanks(courseId)` (the same
lengths-only SQL, tenant-filtered), so a quiz is checked however it reached the course, not only when it
sits in a course file the lint guards scan. States: "No quiz in this course yet.", "Your quizzes have
fewer than 8 questions, so length cannot be measured yet.", and an alert if the read fails while the
rest of the page still renders.

**A warning, never a gate.** Scheduling, publishing or clearing the hold in the settings form, releasing
the review hold, vetting, and Make public add one item to the existing launch warning when any measured
quiz fails: "N quizzes do not pass the length check yet." Go ahead proceeds exactly as before. Focus
moves to the warning's heading when it opens and back to the button on "Not yet".

**Analytics.** Opening the card sends `quiz_integrity_panel_opened` with `{ course_id, surface:
"course" | "coming_soon" }`, once per page view (`src/components/quiz-integrity-details.tsx`, the only
client part; the card's text stays server-rendered and works without JavaScript).

The longest-option guard no longer has a `GRANDFATHERED` map (it was empty): every file must pass it.

## Teachers Pay Teachers packets (`/admin/tpt-plan`)

Owner-only rollout plan for the TpT sales channel: which packet to post, in what order, at what
recommended price, and why, with the course's real standards count on every row. Each built packet
gets a branded preview with print-to-PDF and inline editing. The packet markdown lives **gitignored**
under `plans/future-courses/tpt-packets/<dir>/`, so the preview is a **local-dev** tool: on a
deployment it renders an honest empty state instead of pretending the files are there.

Unit packets are hand-authored. **Bundle** packets (a compilation of already-built units) are half
generated, because their standards claim is the union of their members' claims and retyping 171 codes
by hand is where a wrong code reaches a teacher:

```bash
pnpm gen:tpt-bundle-standards            # every bundle in src/lib/tpt-plan.ts with a packetDir
pnpm gen:tpt-bundle-standards <dir>      # just one, e.g. state-civics-bundle
```

It writes `02-included-units.md` (the member manifest, with the codes each member carries) and
`03-standards-alignment.md` (the combined coverage, deduped per jurisdiction, every code quoted
verbatim) straight from `src/lib/standards`, the same data behind the public finder. The cover,
teaching guide, attribution, and listing pages stay hand-written. Re-run it after changing a bundle's
`bundleSlugs` or any standards claim.

## Conventions

This repo follows the WitUS ecosystem rules. Read [CLAUDE.md](CLAUDE.md) and
[STYLE_GUIDE.md](STYLE_GUIDE.md) before contributing, every change starts on a new
`type/short-slug` branch off `main`, and **BAM merges** (never merge to `main` yourself).

**Keep the docs current, in the same change, not "later."** When a set of tasks ships
user- or operator-facing behavior, update the docs that describe it before wrapping up:

- [README.md](README.md): feature list, setup, and the seed/migration commands.
- [OPERATING.md](OPERATING.md): the operator runbook (migrate/seed order, how-to-run).
- [src/lib/help-articles.ts](src/lib/help-articles.ts): the in-app Help Center (the
  "how to use the app" articles learners and operators read in-product).
- [src/lib/roadmap.ts](src/lib/roadmap.ts): move the entry to Shipped so the in-app
  roadmap reflects reality.

A feature isn't "done" until its README mention, usage/help note, and roadmap entry match
what shipped. (A local `Stop` hook in `.claude/settings.json` nudges when `src/` code changed
but these files didn't, a reminder, not a gate.)

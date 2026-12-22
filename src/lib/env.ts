import { z } from "zod";
import { endSessionEndpointFromDiscovery, silentSsoEndpointFromDiscovery } from "./silent-sso";

/** Mirrors the discovery-URL fallback src/lib/auth.ts already ships; keep the two in step. */
const WITUS_OIDC_DISCOVERY_FALLBACK =
  "https://accounts.witus.online/api/idp/.well-known/openid-configuration";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3040"),

  // Neon Postgres. Pooled for runtime; unpooled for migrations (falls back to pooled).
  DATABASE_URL: z.string().url(),
  DATABASE_URL_UNPOOLED: z.string().url().optional(),

  // Better Auth (magic-link)
  BETTER_AUTH_SECRET: z.string().min(32),
  // Canonical app base. Dev: http://localhost:3040. Prod: https://learn.witus.online.
  // Magic links are rewritten to the request's tenant host at send time.
  BETTER_AUTH_URL: z.string().url(),
  // Extra comma-separated origins to trust for auth (every tenant domain), e.g.
  // "https://learn.witus.online,https://bettervice.club".
  TRUSTED_ORIGINS: z.string().optional(),
  PLATFORM_OWNER_EMAIL: z.string().email().optional(),
  DEV_TENANT_HOST: z.string().optional(),

  // Email (Mailgun). Per-tenant senders live in the tenants table.
  MAILGUN_API_KEY: z.string().optional(),
  MAILGUN_DOMAIN: z.string().optional(),
  MAILGUN_REGION: z.enum(["us", "eu"]).default("us"),
  MAIL_FROM: z.string().default("Learn.WitUS <no-reply@witus.online>"),

  // CentenarianOS metrics handoff (one-login for "Read Your Body's Data"). Shared HS256
  // secret set to the SAME value on both apps; server-only. URL defaults to what CentOS gave.
  WITUS_HANDOFF_SECRET: z.string().min(16).optional(),
  CENTOS_HANDOFF_URL: z.string().url().optional(),

  // Stripe (Phase 5)
  STRIPE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),

  // Gemini (Phase 6 embeddings + AI tutor)
  GOOGLE_GEMINI_API_KEY: z.string().optional(),

  // Multi-provider AI (the tutor). All optional; the tutor needs at least one key.
  ANTHROPIC_API_KEY: z.string().optional(),
  CEREBRAS_API_KEY: z.string().optional(),
  OPENROUTER_API_KEY: z.string().optional(),
  MISTRAL_API_KEY: z.string().optional(),
  TOGETHER_API_KEY: z.string().optional(),
  OLLAMA_BASE_URL: z.string().optional(),
  OLLAMA_EMBED_MODEL: z.string().optional(),
  COACH_EMBED_PROVIDER: z.string().optional(),
  /** Primary tutor provider: google|anthropic|cerebras|openrouter|mistral|together|ollama. */
  AI_PROVIDER: z.string().optional(),
  /** Comma-separated fallback chain, e.g. "cerebras,openrouter,google". */
  COACH_FALLBACK_PROVIDERS: z.string().optional(),
  LANGSMITH_API_KEY: z.string().optional(),
  LANGSMITH_PROJECT: z.string().optional(),
  LANGSMITH_TRACING: z.string().optional(),

  // Cloudinary (Phases 4/8)
  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_UPLOAD_PRESET: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),

  // Streaming default (optional). Used as the deployment-wide always-on stream when a tenant
  // hasn't set its own in /admin/live, so the values need only be pasted once as env vars.
  // STREAM_EMBED_CODE is the provider's iframe embed (extracted + host-allowlisted at read time,
  // same as an admin paste); RTMP_STREAM_PLAYBACK_URL is a direct player URL.
  RTMP_STREAM_PLAYBACK_URL: z.string().optional(),
  STREAM_EMBED_CODE: z.string().optional(),

  // Demo account (Acme "Try the demo" login + nightly Vercel cron reset). All optional —
  // the app boots fine without them; the demo button/endpoints just stay dark until BAM
  // sets them in Vercel. See src/db/queries/demo.ts.
  CRON_SECRET: z.string().min(16).optional(),
  DEMO_VISITOR_PASSWORD: z.string().min(8).optional(),
  DEMO_VISITOR_USER_EMAIL: z.string().email().optional(),

  // Ecosystem SSO (accounts.witus.online). The OIDC client id/secret are read straight from
  // process.env in src/lib/auth.ts (the provider is only registered when they exist); these two are
  // validated here because the silent "Continue as ..." check on the login page derives its endpoint
  // from them. WITUS_SSO_SESSION_URL is the IdP's own session route and always wins when set: that
  // path is owned by accounts.witus.online, not by this repo, so an explicit value beats a derived
  // one. See src/lib/silent-sso.ts.
  WITUS_OIDC_DISCOVERY_URL: z.string().url().optional(),
  WITUS_SSO_SESSION_URL: z.string().url().optional(),

  // Ecosystem integrations (optional; features no-op until set).
  FLASHLEARN_ECO_API_KEY: z.string().optional(),
  INBOX_INGEST_URL: z.string().url().optional(),
  INBOX_SOURCE_SLUG: z.string().optional(),
  INBOX_INGEST_SECRET: z.string().optional(),
  // Outbox = social publishing (→ Ocoya). Same signed /api/ingest contract as the inbox.
  OUTBOX_INGEST_URL: z.string().url().optional(),
  OUTBOX_SOURCE_SLUG: z.string().optional(),
  OUTBOX_INGEST_SECRET: z.string().optional(),

  // Self-serve custom domains (Vercel Domains API). All optional — without them, the
  // domain manager still maps a host to a tenant + shows generic DNS records, but a
  // brand_admin's custom domain isn't auto-registered with the Vercel project (see
  // src/lib/vercel-domains.ts). Wildcard *.learn.witus.online subdomains never need
  // these — that zone is covered by a wildcard Vercel domain BAM sets up once.
  VERCEL_API_TOKEN: z.string().optional(),
  VERCEL_PROJECT_ID: z.string().optional(),
  VERCEL_TEAM_ID: z.string().optional(),
  // Set to "true" ONLY if you've added a `*.<baseZone>` WILDCARD DOMAIN on Vercel (which needs
  // Vercel nameservers). Then subdomains are covered and skip the per-domain API attach. Leave
  // unset (default) to attach each subdomain via the API instead — that works with just a wildcard
  // CNAME *DNS record* at your own DNS host, no nameserver move.
  VERCEL_WILDCARD_DOMAIN: z.string().optional(),

  // Sentry error monitoring (optional; the SDK is inert without a DSN — see sentry.*.config.ts and
  // src/instrumentation*.ts). SENTRY_DSN is server-side; NEXT_PUBLIC_SENTRY_DSN is the browser DSN.
  // The build-time SENTRY_ORG / SENTRY_PROJECT / SENTRY_AUTH_TOKEN (source-map upload) are read from
  // process.env by next.config.ts and don't need validation here.
  SENTRY_DSN: z.string().optional(),
  NEXT_PUBLIC_SENTRY_DSN: z.string().optional(),
  SENTRY_ENVIRONMENT: z.string().optional(),

  // PostHog product analytics (optional; the provider is inert without a key — see
  // src/lib/analytics/). The `phc_` key is publishable, never a `phx_` personal key. The HOST is
  // set explicitly to the US cluster: the shared project is US and a US key against the EU host
  // fails silently. Browser ingest goes through the /ingest rewrite in next.config.ts, which names
  // the upstream literally, so nothing reads the host at runtime today; it records the region and
  // is what a future server-side posthog-node capture would read.
  // Plain strings on purpose: analytics is never load-bearing, so a mistyped value here must not
  // fail env validation and take the app down with it.
  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
  NEXT_PUBLIC_POSTHOG_HOST: z.string().optional(),
});

const isProd = process.env.NODE_ENV === "production";
// `next build` runs with NODE_ENV=production but is not a live runtime; allow
// placeholders so a build (and CI typecheck) never needs real secrets.
const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";
const allowDevDefaults = !isProd || isBuildPhase;

const devPlaceholders = {
  DATABASE_URL: "postgres://placeholder:placeholder@localhost/witus_learn_dev",
  BETTER_AUTH_SECRET: "dev-secret-minimum-32-characters-xxxxxxxxxxxx",
  BETTER_AUTH_URL: "http://localhost:3040",
} as const;

// The Vercel–Neon integration provisions the connection string under names that
// depend on the chosen prefix — e.g. DATABASE_URL, POSTGRES_URL, or the
// STORAGE_-prefixed STORAGE_DATABASE_URL / STORAGE_POSTGRES_URL. Accept any so a
// deploy works whether the URL was set by hand or by the integration.
const firstEnv = (...names: string[]): string | undefined => {
  for (const n of names) if (process.env[n]) return process.env[n];
  return undefined;
};
const pooledDbUrl = firstEnv(
  "DATABASE_URL",
  "STORAGE_DATABASE_URL",
  "POSTGRES_URL",
  "STORAGE_POSTGRES_URL",
);
const unpooledDbUrl =
  firstEnv(
    "DATABASE_URL_UNPOOLED",
    "STORAGE_DATABASE_URL_UNPOOLED",
    "POSTGRES_URL_NON_POOLING",
    "STORAGE_POSTGRES_URL_NON_POOLING",
  ) ?? pooledDbUrl;

const input = {
  ...process.env,
  DATABASE_URL: pooledDbUrl ?? (allowDevDefaults ? devPlaceholders.DATABASE_URL : undefined),
  DATABASE_URL_UNPOOLED: unpooledDbUrl,
  BETTER_AUTH_SECRET:
    process.env.BETTER_AUTH_SECRET ??
    (allowDevDefaults ? devPlaceholders.BETTER_AUTH_SECRET : undefined),
  BETTER_AUTH_URL:
    process.env.BETTER_AUTH_URL ?? (allowDevDefaults ? devPlaceholders.BETTER_AUTH_URL : undefined),
};

const parsed = schema.safeParse(input);
if (!parsed.success) {
  const fields = parsed.error.flatten().fieldErrors;
  throw new Error(
    `Invalid environment variables:\n${JSON.stringify(fields, null, 2)}\n` +
      "On Vercel, set these in Project → Settings → Environment Variables for the deployed " +
      "environment (Production/Preview). DATABASE_URL may instead arrive as POSTGRES_URL from " +
      "the Neon integration, both are accepted; if neither is present this error is shown.",
  );
}

export const env = parsed.data;

/** True once the DB points at a real Neon instance (not the dev placeholder). */
export const hasDatabase = !env.DATABASE_URL.includes("placeholder");
export const hasMailgun = Boolean(env.MAILGUN_API_KEY && env.MAILGUN_DOMAIN);
export const hasStripe = Boolean(env.STRIPE_SECRET_KEY);
export const hasGemini = Boolean(env.GOOGLE_GEMINI_API_KEY);
/** Mistral embeddings can run: the source chat index (0076) and the CYOA crossroads index (0079). */
export const hasMistral = Boolean(env.MISTRAL_API_KEY);
export const hasCloudinary = Boolean(
  env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_UPLOAD_PRESET,
);
/** Signed Cloudinary calls can run: private ("authenticated") uploads, signed playback links and deletes, used by
 *  the owner's tasting recordings (plan 108). The key must be allowed to upload and delete. */
export const hasCloudinarySigning = Boolean(
  env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET,
);
/** At least one chat-LLM provider is configured (the tutor can run). */
export const hasAiProvider = Boolean(
  env.GOOGLE_GEMINI_API_KEY ||
    env.ANTHROPIC_API_KEY ||
    env.CEREBRAS_API_KEY ||
    env.OPENROUTER_API_KEY ||
    env.MISTRAL_API_KEY ||
    env.TOGETHER_API_KEY ||
    env.OLLAMA_BASE_URL,
);
/** The "Try the demo" button + demo-login endpoint can run (a visitor can sign in). */
export const hasDemoLogin = Boolean(env.DEMO_VISITOR_PASSWORD && env.DEMO_VISITOR_USER_EMAIL);
/** The nightly demo-reset cron endpoint can run (its Bearer guard has a real secret). */
export const hasDemoReset = Boolean(env.CRON_SECRET);
/** Custom domains can be auto-registered with the Vercel project via its API. Without
 *  this, /admin/domains still maps hosts + shows generic DNS records (degrades gracefully). */
export const hasVercelDomains = Boolean(env.VERCEL_API_TOKEN && env.VERCEL_PROJECT_ID);
/** True only when a Vercel *wildcard domain* (`*.<baseZone>`) is set up (needs Vercel nameservers).
 *  When false (default), base-zone subdomains are attached to Vercel individually via the API, which
 *  works with just a wildcard CNAME DNS record — no nameserver move. */
export const hasVercelWildcard = env.VERCEL_WILDCARD_DOMAIN === "true";
/** Sentry is wired to receive events (a DSN is set). Without it the SDK is inert. */
export const hasSentry = Boolean(env.SENTRY_DSN || env.NEXT_PUBLIC_SENTRY_DSN);

/**
 * Where the login page's silent "Continue as ..." check asks the WitUS IdP who the browser is.
 *
 * `null` (the feature stays dark) unless the ecosystem OIDC client is actually configured, because
 * an affordance the visitor cannot complete is worse than no affordance. The URL itself is either
 * set explicitly or DERIVED from the discovery URL this app already points at, so nothing new about
 * accounts.witus.online is asserted here. See src/lib/silent-sso.ts for the whole design, and note
 * the IdP must also allow this origin with credentials or the probe simply answers nothing.
 */
/**
 * Where "Sign out of WitUS everywhere" ends the SHARED WitUS session. Plain "Sign out" never uses
 * it: it ends only this app's session (BAM, 2026-10-29, witus task 128 option (b)).
 *
 * Null under exactly the same condition as the probe: if this app is not a configured ecosystem
 * OIDC client, there is no shared session to end and the "everywhere" control does not render.
 * Callers must ALSO gate on the per-tenant ecosystem flag, because a white-label school's learner
 * must never be redirected to the shared IdP: that leaks the ecosystem exactly as a silent sign-in
 * would.
 */
export const witusEndSessionEndpoint: string | null = (() => {
  const clientId = process.env.WITUS_OIDC_CLIENT_ID;
  if (!clientId) return null;
  const base = endSessionEndpointFromDiscovery(
    env.WITUS_OIDC_DISCOVERY_URL ?? WITUS_OIDC_DISCOVERY_FALLBACK,
  );
  if (!base) return null;
  // client_id IS REQUIRED, not optional. better-auth's endSession endpoint rejects a
  // post_logout_redirect_uri with invalid_request ("client_id is required when using
  // post_logout_redirect_uri without a valid id_token_hint") unless the request carries either a
  // verifiable id_token_hint or an explicit client_id. We have no id_token client-side, so we send
  // client_id. Baked in HERE, on the server, because the sign-out control is a client component and
  // must not be handed the raw env.
  return `${base}?client_id=${encodeURIComponent(clientId)}`;
})();

export const witusSilentSsoEndpoint: string | null = process.env.WITUS_OIDC_CLIENT_ID
  ? (env.WITUS_SSO_SESSION_URL ??
    silentSsoEndpointFromDiscovery(
      env.WITUS_OIDC_DISCOVERY_URL ?? WITUS_OIDC_DISCOVERY_FALLBACK,
    ))
  : null;

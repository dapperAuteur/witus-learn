"use client";

import { useState } from "react";

export interface TenantSettings {
  name: string;
  tagline: string;
  accent: string;
  accentFg: string;
  /** Brand identity ("" = unset, platform default applies). URLs must be https. */
  wordmark: string;
  shortName: string;
  logoUrl: string;
  faviconUrl: string;
  ogDefaultUrl: string;
  themeColor: string;
  gamification: "off" | "light" | "full";
  aiTutor: boolean;
  comingSoon: boolean;
  commodityMap: boolean;
  requiresAgeGate: boolean;
  paths: boolean;
  leadFunnel: boolean;
  reviewPage: boolean;
  tastersJournal: boolean;
}

// Edit the current brand's branding + feature flags. Saving updates the tenant the
// request resolved to (server-side) — accent/branding take effect on next load.
export function TenantSettingsForm({ initial }: { initial: TenantSettings }) {
  const [s, setS] = useState<TenantSettings>(initial);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const set = <K extends keyof TenantSettings>(k: K, v: TenantSettings[K]) =>
    setS((p) => ({ ...p, [k]: v }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    const res = await fetch("/api/admin/tenant", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(s),
    });
    setStatus(res.ok ? "saved" : "error");
  }

  const field = "min-h-11 w-full rounded-md border border-neutral-300 px-3 dark:border-neutral-700 dark:bg-neutral-900";

  return (
    <form onSubmit={save} className="space-y-6" style={{ ["--accent" as string]: s.accent, ["--accent-fg" as string]: s.accentFg }}>
      <section className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="font-semibold">Brand</h2>
        <div className="mt-3 grid gap-3">
          <label className="text-sm font-medium">
            Name
            <input className={`mt-1 ${field}`} value={s.name} maxLength={120} onChange={(e) => set("name", e.target.value)} />
          </label>
          <label className="text-sm font-medium">
            Tagline
            <input className={`mt-1 ${field}`} value={s.tagline} maxLength={200} onChange={(e) => set("tagline", e.target.value)} />
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Accent
              <div className="mt-1 flex items-center gap-2">
                <input type="color" value={s.accent} onChange={(e) => set("accent", e.target.value)} className="h-11 w-12 rounded-md border border-neutral-300 dark:border-neutral-700" aria-label="Accent color" />
                <input className={field} value={s.accent} onChange={(e) => set("accent", e.target.value)} />
              </div>
            </label>
            <label className="text-sm font-medium">
              Accent text
              <div className="mt-1 flex items-center gap-2">
                <input type="color" value={s.accentFg} onChange={(e) => set("accentFg", e.target.value)} className="h-11 w-12 rounded-md border border-neutral-300 dark:border-neutral-700" aria-label="Accent foreground color" />
                <input className={field} value={s.accentFg} onChange={(e) => set("accentFg", e.target.value)} />
              </div>
            </label>
          </div>
          {/* live preview */}
          <div className="flex items-center gap-3 rounded-xl border border-neutral-200 p-3 dark:border-neutral-800">
            <span className="rounded-lg px-4 py-2 text-sm font-semibold" style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}>
              Continue →
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-200">
              <div className="h-full rounded-full" style={{ width: "62%", backgroundColor: "var(--accent)" }} />
            </div>
            <span className="text-xs text-neutral-400">Live preview</span>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="font-semibold">Identity &amp; images</h2>
        <p className="mt-1 text-xs text-neutral-600">
          Leave a field empty to use the platform default. Image URLs must start with https://.
        </p>
        <div className="mt-3 grid gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Wordmark
              <input className={`mt-1 ${field}`} value={s.wordmark} maxLength={80} onChange={(e) => set("wordmark", e.target.value)} placeholder={s.name} />
              <span className="mt-1 block text-xs font-normal text-neutral-600">The text shown in the site header (defaults to the name).</span>
            </label>
            <label className="text-sm font-medium">
              Short name
              <input className={`mt-1 ${field}`} value={s.shortName} maxLength={30} onChange={(e) => set("shortName", e.target.value)} placeholder={s.name} />
              <span className="mt-1 block text-xs font-normal text-neutral-600">Under the app icon when learners install the school as an app.</span>
            </label>
          </div>
          <label className="text-sm font-medium">
            Theme color
            <div className="mt-1 flex items-center gap-2">
              <input type="color" value={HEX6.test(s.themeColor) ? s.themeColor : "#111111"} onChange={(e) => set("themeColor", e.target.value)} className="h-11 w-12 rounded-md border border-neutral-300 dark:border-neutral-700" aria-label="Theme color" />
              <input className={field} value={s.themeColor} placeholder="#111111" onChange={(e) => set("themeColor", e.target.value)} />
              {s.themeColor ? (
                <button type="button" onClick={() => set("themeColor", "")} className="min-h-11 rounded-md border border-neutral-300 px-3 text-sm dark:border-neutral-700">
                  Clear
                </button>
              ) : null}
            </div>
            <span className="mt-1 block text-xs font-normal text-neutral-600">Tints the browser chrome and the installed-app splash screen.</span>
          </label>
          <ImageUrlField label="Logo URL" value={s.logoUrl} onChange={(v) => set("logoUrl", v)} hint="Square PNG, at least 512x512. Used as the installed-app icon and in search-engine data." previewClass="h-16 w-16 rounded-lg object-contain" />
          <ImageUrlField label="Favicon URL" value={s.faviconUrl} onChange={(v) => set("faviconUrl", v)} hint="Small square icon for the browser tab." previewClass="h-8 w-8 object-contain" />
          <ImageUrlField label="Default social card URL" value={s.ogDefaultUrl} onChange={(v) => set("ogDefaultUrl", v)} hint="1200x630 image shown when your home page is shared. Leave empty to use the generated brand card." previewClass="h-24 w-auto max-w-full rounded-lg object-contain" />
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="font-semibold">Features</h2>
        <div className="mt-3 grid gap-3">
          <label className="flex items-center justify-between text-sm font-medium">
            Gamification
            <select className="min-h-11 rounded-md border border-neutral-300 px-3 dark:border-neutral-700 dark:bg-neutral-900" value={s.gamification} onChange={(e) => set("gamification", e.target.value as TenantSettings["gamification"])}>
              <option value="off">Off</option>
              <option value="light">Light (streaks + mastery)</option>
              <option value="full">Full (+ XP, levels, badges)</option>
            </select>
          </label>
          <Toggle label="AI tutor" checked={s.aiTutor} onChange={(v) => set("aiTutor", v)} hint="Off turns the course chat and sentence coach off for learners at this brand (instructors can still test)." />
          <Toggle label="Age gate" checked={s.requiresAgeGate} onChange={(v) => set("requiresAgeGate", v)} hint="Require an age check before entering." />
          <Toggle label="Coming soon" checked={s.comingSoon} onChange={(v) => set("comingSoon", v)} hint="Show a launch holding page instead of the catalog." />
          <Toggle label="Commodity Map" checked={s.commodityMap} onChange={(v) => set("commodityMap", v)} hint="Show the interactive origins map at /explore and feature it on the home page (needs map data, pnpm seed:map)." />
          <Toggle label="Learning paths" checked={s.paths} onChange={(v) => set("paths", v)} hint="Show /paths in the menu; sequence the tracks at Admin → Learning paths." />
          <Toggle label="Lead funnel" checked={s.leadFunnel} onChange={(v) => set("leadFunnel", v)} hint='Accept "notify me" signups (always on while Coming soon is on); the list lands at Admin → Interest & leads.' />
          <Toggle label="Help review a course page" checked={s.reviewPage} onChange={(v) => set("reviewPage", v)} hint="Show /review and its footer link: this school's courses waiting for review, each linking to its offer form. Offers land on the course's own panel at /teach." />
          <Toggle label="My Tasting Journal" checked={s.tastersJournal} onChange={(v) => set("tastersJournal", v)} hint="Show /journal to signed-in learners: private tasting notes on the grids the Taster courses teach (Anything else, Coffee, Chocolate, and Wine past the 21+ gate). Turn on only where those courses live." />
        </div>
      </section>

      <div className="flex items-center gap-3">
        <button type="submit" disabled={status === "saving"} className="min-h-11 rounded-md px-5 font-semibold disabled:opacity-60" style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}>
          {status === "saving" ? "Saving…" : "Save changes"}
        </button>
        {status === "saved" ? <span className="text-sm text-green-600 dark:text-green-400">Saved. Reload to see branding update.</span> : null}
        {status === "error" ? <span className="text-sm text-red-600">Could not save. Check your permissions.</span> : null}
      </div>
    </form>
  );
}

const HEX6 = /^#[0-9a-fA-F]{6}$/;

// An https image-URL input with a lazy inline preview. The preview only renders once the
// value looks like an https URL, so a half-typed value never shows a broken image.
function ImageUrlField({ label, value, onChange, hint, previewClass }: { label: string; value: string; onChange: (v: string) => void; hint: string; previewClass: string }) {
  const previewable = value.startsWith("https://");
  return (
    <label className="text-sm font-medium">
      {label}
      <input
        type="url"
        inputMode="url"
        pattern="https://.*"
        placeholder="https://…"
        className="mt-1 min-h-11 w-full rounded-md border border-neutral-300 px-3 dark:border-neutral-700 dark:bg-neutral-900"
        value={value}
        maxLength={500}
        onChange={(e) => onChange(e.target.value)}
      />
      <span className="mt-1 block text-xs font-normal text-neutral-600">{hint}</span>
      {previewable ? (
        // eslint-disable-next-line @next/next/no-img-element -- arbitrary external https URL, previewed as-is
        <img src={value} alt={`${label} preview`} loading="lazy" className={`mt-2 border border-neutral-200 bg-white dark:border-neutral-800 ${previewClass}`} />
      ) : null}
    </label>
  );
}

function Toggle({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: (v: boolean) => void; hint?: string }) {
  return (
    <label className="flex items-start justify-between gap-4 text-sm font-medium">
      <span>
        {label}
        {hint ? <span className="block text-xs font-normal text-neutral-600">{hint}</span> : null}
      </span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-5 w-5 shrink-0" />
    </label>
  );
}

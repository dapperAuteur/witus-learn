"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { estimatedFee, estimatedNet } from "@/lib/fees";
import { CROSS_PROMO_PRODUCTS } from "@/lib/ecosystem";
import { assessPriceChange, type PriceState } from "@/lib/price-change";
import { PriceChangeConfirm, type PriceChangeItem } from "@/components/price-change-confirm";
import { MAX_ADDITIONAL_CATEGORIES } from "@/lib/course-categories";
import { personLabel } from "@/lib/course-instructor";
import { isLaunchIntent, type LaunchTodo } from "@/lib/launch-todos";
import { LaunchTodoWarning, focusLater, shouldWarnBeforeLaunch } from "@/components/launch-todo-warning";

export interface CourseSettings {
  title: string;
  description: string | null;
  category: string | null;
  /** Extra categories the course also appears under (src/lib/course-categories.ts). */
  additionalCategories: string[];
  navigationMode: "linear" | "cyoa";
  visibility: "public" | "members" | "scheduled" | "private";
  isPublished: boolean;
  /** Non-null = the course is held and can't be published until cleared. */
  publishHoldReason: string | null;
  /** Owner only (courses.owner_only): closed to the school's brand_admins. Platform-owner-set only. */
  ownerOnly: boolean;
  requiresAgeGate: boolean;
  /** The age the gate asks a visitor to confirm (courses.age_gate_min_age): 18, or 21 for a course whose
   *  drills involve alcohol or cannabis. Only read when requiresAgeGate is on. */
  ageGateMinAge: 18 | 21;
  allowCrossCourseCyoa: boolean;
  isSequential: boolean;
  isFeatured: boolean;
  priceType: "free" | "one_time" | "subscription";
  price: number;
  /** For subscriptions: "month" | "year". */
  billingInterval: "month" | "year" | null;
  /** Cross-promotion: 0–3 WitUS ecosystem product slugs shown as a "Related tools" card. */
  relatedProducts: string[];
  /** The instructor (owner) of this course. Only reassignable by an admin (see canAssignInstructor). */
  instructorId: string;
}

export interface InstructorOption {
  userId: string;
  username: string | null;
  displayName: string | null;
  name?: string | null;
  email?: string | null;
}

// Name, then @username, then email, so a teacher who has not set up a profile yet still reads as a
// person and not as a raw account id (which is what BAM's new test teacher showed as).
function instructorLabel(o: InstructorOption): string {
  return personLabel(o);
}

/** Just the three fields a price change is judged on. */
function pricingOf(s: CourseSettings): PriceState {
  return { price: s.price, priceType: s.priceType, billingInterval: s.billingInterval };
}

// Edit course settings (PATCH /api/courses/[id]). isFeatured is platform-owner only
// (the API strips it for non-admins; we only show it when canFeature). The instructor picker
// is admin-only (owner / brand_admin) and likewise validated + stripped server-side.
export function CourseSettingsForm({
  courseId,
  initial,
  canFeature,
  canSetOwnerOnly = false,
  categories = [],
  hasStripe = true,
  instructors = [],
  canAssignInstructor = false,
  enrollmentCount = null,
  launchTodos,
  failingQuizzes = 0,
}: {
  courseId: string;
  initial: CourseSettings;
  canFeature: boolean;
  /** The platform owner: may mark the course owner-only, or clear that (the API strips it for anyone else). */
  canSetOwnerOnly?: boolean;
  /** This school's category names, offered as suggestions on the Category field. */
  categories?: string[];
  /** Whether Stripe is configured — when false, paid courses can't be purchased yet. */
  hasStripe?: boolean;
  /** Eligible instructors for the reassignment picker (admins only). */
  instructors?: InstructorOption[];
  /** Whether the viewer may change the course's instructor (owner / brand_admin). */
  canAssignInstructor?: boolean;
  /** Active enrollments, shown in the price-change confirmation. Null when the caller didn't load it. */
  enrollmentCount?: number | null;
  /** The course's launch to-do list, shown as a warning when a save would schedule, publish or release it. */
  launchTodos?: LaunchTodo[];
  /** Measured quizzes failing the length check: one more item in the launch warning, never a gate. */
  failingQuizzes?: number;
}) {
  const saveRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const [v, setV] = useState<CourseSettings>(initial);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errMsg, setErrMsg] = useState<string | null>(null);
  // A school admin's instructor change is an offer the teacher accepts on Teach (src/lib/course-offers.ts).
  const [offerNote, setOfferNote] = useState<string | null>(null);
  const [savedSnapshot, setSavedSnapshot] = useState(() => JSON.stringify(initial));
  const dirty = JSON.stringify(v) !== savedSnapshot;
  // The last SAVED pricing, which a proposed change is judged against, plus the change waiting on an
  // explicit confirmation. This is the second of the two ways a price changes; /admin/pricing is the
  // other, and both go through the same helper and the same server-side confirm gate.
  const [savedPricing, setSavedPricing] = useState<PriceState>(() => pricingOf(initial));
  const [pending, setPending] = useState<PriceChangeItem[] | null>(null);
  // A save that schedules, publishes or releases the course stops once to show the launch to-do list.
  const [launchWarn, setLaunchWarn] = useState(false);

  // Warn before leaving (tab close / refresh / external nav) with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  function set<K extends keyof CourseSettings>(k: K, val: CourseSettings[K]) {
    setV((p) => ({ ...p, [k]: val }));
    setState("idle");
    // Editing a price field invalidates a confirmation already on screen: it describes the OLD
    // proposal, and confirming it would apply consequences nobody read.
    if (k === "price" || k === "priceType" || k === "billingInterval") setPending(null);
  }

  async function submit(confirm: boolean) {
    setState("saving");
    setErrMsg(null);
    let r: Response;
    try {
      r = await fetch(`/api/courses/${courseId}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(confirm ? { ...v, confirm: true } : v),
      });
    } catch {
      setState("error");
      setErrMsg("Network error, check your connection and try again.");
      return;
    }
    if (r.ok) {
      setState("saved");
      const okBody = (await r.json().catch(() => null)) as { instructorOffer?: { teacherLabel: string } } | null;
      if (okBody?.instructorOffer) {
        // The instructor did not change yet: put the picker back on the current teacher, so a second save
        // does not offer the course again, and say what happens next.
        const kept = { ...v, instructorId: initial.instructorId };
        setV(kept);
        setSavedSnapshot(JSON.stringify(kept));
        setOfferNote(`Offered to ${okBody.instructorOffer.teacherLabel}. The course changes teacher when they accept it on their Teach page (offers last 14 days).`);
      } else {
        setOfferNote(null);
        setSavedSnapshot(JSON.stringify(v)); // clears the unsaved-changes warning
      }
      setSavedPricing(pricingOf(v));
      setPending(null);
      router.refresh();
      return;
    }
    // Surface WHY it didn't save, because a vague "couldn't save" reads as "changes didn't persist".
    setState("error");
    const body = await r
      .json()
      .then((d: { error?: string; needsConfirmation?: boolean; changes?: PriceChangeItem[] }) => d)
      .catch(() => null);
    // The server re-checks the price against the DB, so it can refuse a change this form thought was
    // immaterial (someone edited the price elsewhere). Show ITS warnings rather than a bare error.
    if (r.status === 409 && body?.needsConfirmation && body.changes && body.changes.length > 0) {
      setPending(body.changes);
      setErrMsg(body.error ?? "This price change needs your confirmation.");
      return;
    }
    setErrMsg(
      r.status === 403
        ? "You don't have permission to edit this course, it's owned by another instructor. Ask an admin to reassign it to you (Course settings, Instructor)."
        : body?.error || `Could not save (error ${r.status}).`,
    );
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    // Scheduling, publishing or clearing the hold is the moment to see what the launch still needs,
    // so that the teacher (and the owner) plan for the real date. Judged against the last SAVED
    // settings, so re-saving an already-scheduled course does not warn again.
    const saved = JSON.parse(savedSnapshot) as CourseSettings;
    if (!launchWarn && shouldWarnBeforeLaunch(launchTodos, failingQuizzes) && isLaunchIntent(saved, v)) {
      setState("idle");
      setErrMsg(null);
      setLaunchWarn(true);
      return;
    }
    proceed();
  }

  function proceed() {
    setLaunchWarn(false);
    // A material price change stops here for an explicit confirmation. Everything else, including a
    // price edit that changes nothing a learner would notice, saves in one click as before.
    const a = assessPriceChange(savedPricing, pricingOf(v), {
      enrollmentCount,
      stripeConfigured: hasStripe,
    });
    if (a.material && !pending) {
      setState("idle");
      setErrMsg(null);
      setPending([{ courseId, title: v.title, ...a }]);
      return;
    }
    void submit(a.material);
  }

  const field = "min-h-11 w-full rounded-md border border-neutral-300 px-3 dark:border-neutral-700 dark:bg-neutral-900";

  // The school's categories plus any extra this course already carries (a seeded name may not be in
  // the category list yet, and it must stay visible so it can be unticked), minus the primary: a
  // course is never listed twice in one category.
  const primary = v.category?.trim() ?? "";
  const extraCategoryOptions = [...new Set([...categories, ...v.additionalCategories])].filter(
    (name) => name && name !== primary,
  );

  return (
    <form onSubmit={save} className="space-y-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
      <h2 className="font-semibold">Course settings</h2>

      <div>
        <label className="text-sm font-medium" htmlFor="cs-title">Title</label>
        <input id="cs-title" value={v.title} onChange={(e) => set("title", e.target.value)} required maxLength={200} className={field} />
      </div>

      <div>
        <label className="text-sm font-medium" htmlFor="cs-desc">Description</label>
        <textarea id="cs-desc" value={v.description ?? ""} onChange={(e) => set("description", e.target.value)} rows={3} className="w-full rounded-md border border-neutral-300 px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium" htmlFor="cs-cat">Category</label>
          <input
            id="cs-cat"
            list="cs-cat-options"
            value={v.category ?? ""}
            onChange={(e) => {
              set("category", e.target.value);
              // Promoting an extra to the main category removes it from the extras, the same rule
              // the server applies, so the form never shows a course listed twice in one category.
              const next = e.target.value.trim();
              if (v.additionalCategories.includes(next)) {
                set("additionalCategories", v.additionalCategories.filter((c) => c !== next));
              }
            }}
            maxLength={120}
            className={field}
            placeholder="Pick or type a category"
          />
          <datalist id="cs-cat-options">
            {categories.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="cs-nav">Navigation</label>
          <select id="cs-nav" value={v.navigationMode} onChange={(e) => set("navigationMode", e.target.value as CourseSettings["navigationMode"])} className={field}>
            <option value="linear">Linear</option>
            <option value="cyoa">CYOA (choose-your-own)</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="cs-vis">Visibility</label>
          <select id="cs-vis" value={v.visibility} onChange={(e) => set("visibility", e.target.value as CourseSettings["visibility"])} className={field}>
            {/* A private course is opened only by the Make public control (the platform owner or this
                school's admin; it checks vetting and review readiness and records the change), so the
                other options are disabled while the saved course is private. The PATCH refuses it
                regardless. */}
            <option value="public" disabled={initial.visibility === "private"}>Public</option>
            <option value="members" disabled={initial.visibility === "private"}>Members</option>
            <option value="scheduled" disabled={initial.visibility === "private"}>Scheduled</option>
            <option value="private">Private (closed to learners)</option>
          </select>
          {initial.visibility === "private" ? (
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              Private until it is vetted and opened with Make public, by this school&apos;s admin or the platform owner.
            </p>
          ) : null}
        </div>
      </div>

      {extraCategoryOptions.length > 0 ? (
        <fieldset className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800">
          <legend className="px-1 text-sm font-medium">Also appears in</legend>
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            Up to {MAX_ADDITIONAL_CATEGORIES} more categories this course is listed under. The
            Category above stays the main one: it decides where the course sorts and what its share
            card says.
          </p>
          <div className="mt-2 grid gap-x-3 sm:grid-cols-2">
            {extraCategoryOptions.map((name) => {
              const checked = v.additionalCategories.includes(name);
              const atLimit = v.additionalCategories.length >= MAX_ADDITIONAL_CATEGORIES;
              return (
                <label key={name} className="flex min-h-11 items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={!checked && atLimit}
                    onChange={(e) =>
                      set(
                        "additionalCategories",
                        e.target.checked
                          ? [...v.additionalCategories, name]
                          : v.additionalCategories.filter((c) => c !== name),
                      )
                    }
                  />
                  {name}
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {canAssignInstructor ? (
        <div>
          <label className="text-sm font-medium" htmlFor="cs-instructor">Instructor (the teacher who owns this course)</label>
          <select
            id="cs-instructor"
            value={v.instructorId}
            onChange={(e) => set("instructorId", e.target.value)}
            className={field}
          >
            {instructors.some((o) => o.userId === v.instructorId) ? null : (
              <option value={v.instructorId}>Current instructor (unlisted, {v.instructorId})</option>
            )}
            {instructors.map((o) => (
              <option key={o.userId} value={o.userId}>{instructorLabel(o)}</option>
            ))}
          </select>
          <p className="mt-1 text-xs text-neutral-600">
            Reassigns who owns, edits, and records this course. It moves to their dashboard and its
            public URL changes to <code>/their-username/…</code>. You keep access as an admin.
          </p>
        </div>
      ) : null}

      <fieldset className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800">
        <legend className="px-1 text-sm font-medium">Related WitUS tools (cross-promotion)</legend>
        <p className="text-xs text-neutral-600">
          Optionally surface up to 3 sibling apps as a small labeled card on this course page.
          Off by default; only shown on WitUS-branded domains.
        </p>
        <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {CROSS_PROMO_PRODUCTS.map((p) => {
            const checked = v.relatedProducts.includes(p.slug);
            const atLimit = v.relatedProducts.length >= 3;
            return (
              <label key={p.slug} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={!checked && atLimit}
                  onChange={(e) =>
                    set(
                      "relatedProducts",
                      e.target.checked
                        ? [...v.relatedProducts, p.slug]
                        : v.relatedProducts.filter((s) => s !== p.slug),
                    )
                  }
                />
                {p.name}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="rounded-md border border-neutral-200 p-3 dark:border-neutral-800">
        <label className="text-sm font-medium" htmlFor="cs-pricetype">Pricing</label>
        {!hasStripe && v.priceType !== "free" ? (
          <p className="mt-1 rounded-md border border-amber-400 bg-amber-50 px-2 py-1.5 text-xs text-amber-800 dark:border-amber-600 dark:bg-amber-950/40 dark:text-amber-300">
            ⚠️ Stripe isn’t configured, so learners can’t actually purchase a paid course yet,
            checkout will fail. Set the Stripe keys before publishing this as paid.
          </p>
        ) : null}
        <div className="mt-1 grid gap-3 sm:grid-cols-2">
          <select
            id="cs-pricetype"
            value={v.priceType}
            onChange={(e) => set("priceType", e.target.value as CourseSettings["priceType"])}
            className={field}
          >
            <option value="free">Free</option>
            <option value="one_time">One-time purchase</option>
            <option value="subscription">Subscription</option>
          </select>
          {v.priceType === "subscription" ? (
            <select
              aria-label="Billing frequency"
              value={v.billingInterval ?? "month"}
              onChange={(e) => set("billingInterval", e.target.value as "month" | "year")}
              className={field}
            >
              <option value="month">Monthly</option>
              <option value="year">Annually</option>
            </select>
          ) : null}
          {v.priceType !== "free" ? (
            <div className="flex items-center gap-2">
              <span className="text-neutral-600">$</span>
              <input
                type="number"
                min={0}
                step="0.01"
                aria-label="Price in dollars"
                value={v.price}
                onChange={(e) => set("price", Number(e.target.value) || 0)}
                className={field}
              />
            </div>
          ) : null}
        </div>
        {v.priceType !== "free" && v.price > 0 ? (
          <p className="mt-2 text-xs text-neutral-600">
            You keep about <strong>${estimatedNet(v.price).toFixed(2)}</strong> per sale (after an estimated{" "}
            ${estimatedFee(v.price).toFixed(2)} processor fee, actual varies by card/region).
          </p>
        ) : null}
      </div>

      {v.publishHoldReason ? (
        <div className="rounded-md border-2 border-amber-400 bg-amber-50 p-3 text-sm dark:border-amber-600 dark:bg-amber-950/40">
          <p className="font-semibold text-amber-900 dark:text-amber-200">⚠️ This course is on hold, publishing is blocked</p>
          <p className="mt-1 text-amber-800 dark:text-amber-300">{v.publishHoldReason}</p>
          <button
            type="button"
            onClick={() => set("publishHoldReason", null)}
            className="mt-2 min-h-9 rounded-md border border-amber-500 px-3 text-xs font-medium text-amber-900 hover:bg-amber-100 dark:text-amber-200 dark:hover:bg-amber-900"
          >
            Release hold (vetted / cleared), then you can publish and Save
          </button>
        </div>
      ) : null}

      <fieldset className="space-y-2 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={v.isPublished}
            disabled={Boolean(v.publishHoldReason) || (initial.visibility === "private" && !initial.isPublished)}
            onChange={(e) => set("isPublished", e.target.checked)}
          />{" "}
          Published
          {v.publishHoldReason
            ? " (release the hold above first)"
            : initial.visibility === "private" && !initial.isPublished
              ? " (a private course is published with the Make public control)"
              : ""}
        </label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={v.requiresAgeGate} onChange={(e) => set("requiresAgeGate", e.target.checked)} /> Requires age gate</label>
        {v.requiresAgeGate ? (
          <div className="ml-6 flex flex-col gap-1">
            <label htmlFor="cs-age-min" className="font-medium">Minimum age</label>
            <select
              id="cs-age-min"
              value={v.ageGateMinAge}
              onChange={(e) => set("ageGateMinAge", Number(e.target.value) === 21 ? 21 : 18)}
              className={field}
              aria-describedby="cs-age-min-hint"
            >
              <option value={18}>18 and older</option>
              <option value={21}>21 and older</option>
            </select>
            <p id="cs-age-min-hint" className="text-xs text-neutral-500">
              Choose 21 when the course has learners buy or taste alcohol or cannabis. A visitor who confirmed only 18 is asked again.
            </p>
          </div>
        ) : null}
        <label className="flex items-center gap-2"><input type="checkbox" checked={v.isSequential} onChange={(e) => set("isSequential", e.target.checked)} /> Sequential (lessons unlock in order)</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={v.allowCrossCourseCyoa} onChange={(e) => set("allowCrossCourseCyoa", e.target.checked)} /> Allow this course as a cross-course CYOA destination</label>
        {canFeature ? (
          <label className="flex items-center gap-2"><input type="checkbox" checked={v.isFeatured} onChange={(e) => set("isFeatured", e.target.checked)} /> Featured on the catalog</label>
        ) : null}
        {canSetOwnerOnly ? (
          <label className="flex items-start gap-2">
            <input type="checkbox" className="mt-1" checked={v.ownerOnly} onChange={(e) => set("ownerOnly", e.target.checked)} />
            <span>
              Owner only: closed to this school&apos;s admins. Only you and the course&apos;s instructor can open,
              export, release or make it public. Keep it ticked on private review copies.
            </span>
          </label>
        ) : null}
      </fieldset>

      {launchWarn ? (
        <LaunchTodoWarning
          todos={launchTodos ?? []}
          failingQuizzes={failingQuizzes}
          action={v.visibility === "scheduled" ? "schedule this course" : "make this course live"}
          confirmLabel="Go ahead and save"
          busy={state === "saving"}
          onConfirm={proceed}
          onCancel={() => {
            setLaunchWarn(false);
            focusLater(saveRef);
          }}
        />
      ) : null}

      {pending ? (
        <PriceChangeConfirm
          changes={pending}
          busy={state === "saving"}
          confirmLabel="Yes, change the price and save"
          onConfirm={() => void submit(true)}
          onCancel={() => {
            setPending(null);
            setV((p) => ({ ...p, ...savedPricing, billingInterval: savedPricing.billingInterval ?? null }));
          }}
        />
      ) : null}

      <div className="flex items-center gap-3">
        <button ref={saveRef} type="submit" disabled={state === "saving"} className="min-h-11 rounded-md px-4 font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60" style={{ backgroundColor: "var(--accent)" }}>
          {state === "saving" ? "Saving…" : "Save settings"}
        </button>
        <span role="status" aria-live="polite" className="text-sm">
          {state === "saved" ? <span className="text-green-700 dark:text-green-400">Saved.</span> : null}
          {state === "saved" && offerNote ? (
            <span className="ml-1 text-green-700 dark:text-green-400">
              {offerNote}
            </span>
          ) : null}
          {state === "error" ? <span className="text-red-600">{errMsg ?? "Could not save."}</span> : null}
        </span>
      </div>
    </form>
  );
}

import { after } from "next/server";
import { z } from "zod";
import { apiContext, courseActor, errorJson, isTenantAdmin, json, loadEditableCourse } from "@/lib/api";
import { assignCourseInstructor } from "@/db/queries/course-instructor";
import { assignmentIsOffer } from "@/lib/course-offers";
import { makeCourseOffer } from "@/lib/course-offer-flow";
import { requestOrigin } from "@/lib/request-origin";
import { isPlatformOwner } from "@/lib/session";
import { reindexCourseEmbeddings } from "@/lib/ai/reindex";
import { countActiveEnrollments } from "@/db/queries/enrollment";
import { hasStripe } from "@/lib/env";
import { assessPriceChange, type PriceType } from "@/lib/price-change";
import { normalizeAdditionalCategories } from "@/lib/course-categories";
import { patchOpensPrivate } from "@/lib/course-visibility";
import { deleteCourse, updateCourse } from "@/db/queries/authoring";
import { updateCourseRecordingVetting, type VettingActor } from "@/db/queries/course-vetting";
import { normalizeVettingReason, MAX_VETTING_REASON } from "@/lib/vetting-changes";

type Params = { params: Promise<{ id: string }> };

// GET /api/courses/[id] — by-id read. 404s across tenants (a foreign UUID must
// not resolve), so direct-UUID probing can't leak another brand's course.
export async function GET(_req: Request, { params }: Params) {
  const { id } = await params;
  const { sdb } = await apiContext();
  const course = await sdb.getCourseById(id);
  if (!course) return errorJson("Not found", 404);
  return json({ course });
}

const PatchSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(5000).nullable().optional(),
  category: z.string().max(120).nullable().optional(),
  // Extra categories the course also appears under. Loose here on purpose: the handler normalises
  // (trims, dedupes, drops the primary, caps at MAX_ADDITIONAL_CATEGORIES) rather than rejecting.
  additionalCategories: z.array(z.string().max(120)).max(20).optional(),
  coverImageUrl: z.string().url().nullable().optional(),
  isPublished: z.boolean().optional(),
  visibility: z.enum(["public", "members", "scheduled", "private"]).optional(),
  // A non-empty hold blocks publishing and shows a UI banner; null clears it.
  publishHoldReason: z.string().max(500).nullable().optional(),
  navigationMode: z.enum(["linear", "cyoa"]).optional(),
  isSequential: z.boolean().optional(),
  allowCrossCourseCyoa: z.boolean().optional(),
  requiresAgeGate: z.boolean().optional(),
  // 18 or 21 (courses.age_gate_min_age); the database check refuses anything else too.
  ageGateMinAge: z.union([z.literal(18), z.literal(21)]).optional(),
  seasonNumber: z.number().int().min(0).max(99).nullable().optional(),
  seriesSlug: z.string().max(120).nullable().optional(),
  seriesTitle: z.string().max(200).nullable().optional(),
  priceType: z.enum(["free", "one_time", "subscription"]).optional(),
  price: z.number().min(0).max(100000).optional(),
  billingInterval: z.enum(["month", "year"]).nullable().optional(),
  // Cross-promotion: 0–3 ecosystem product slugs curated for this course.
  relatedProducts: z.array(z.string().max(60)).max(3).nullable().optional(),
  // The platform owner, or this school's brand_admin (BAM 2026-10-29). A BOOLEAN, never a
  // timestamp: the server stamps vetted_at itself, so a client can't backdate a review (the date is
  // a trust signal shown to educators). Stripped below for anyone else. false = back to "Coming soon".
  vetted: z.boolean().optional(),
  // Why the vetting changed, kept in course_vetting_changes with who and when (BAM, 2026-12-25). Optional, and
  // never a column: deleted from the patch like `vetted`. Ignored unless `vetted` changes something.
  vettingReason: z.string().max(MAX_VETTING_REASON * 2).optional(),
  // Platform-owner only: closes the course to the school's brand_admins (courses.owner_only).
  // Stripped below for anyone else, the way isFeatured is.
  ownerOnly: z.boolean().optional(),
  // Owner-only, like `vetted`: "live but unvetted" (plans/52). Opens the course's content to the
  // public before review finishes, behind an on-page disclosure. Stripped for non-owners below.
  allowUnvettedPublic: z.boolean().optional(),
  // Admin-only (stripped / validated below for non-admins)
  isFeatured: z.boolean().optional(),
  featuredOrder: z.number().int().nullable().optional(),
  // Reassign the course to a different instructor (admin-only; validated in the handler).
  instructorId: z.string().min(1).optional(),
  // Deliberate acknowledgement of a MATERIAL price change (see the confirm gate below). Never a
  // column: it is deleted from the patch before the UPDATE, the same way `vetted` is.
  confirm: z.boolean().optional(),
});

// PATCH /api/courses/[id] — the instructor, this school's brand_admin, or the platform owner edits a
// course (loadEditableCourse; an owner-only course admits no brand_admin).
export async function PATCH(req: Request, { params }: Params) {
  const { id } = await params;
  const ctx = await loadEditableCourse(id);
  if ("res" in ctx) return ctx.res;
  const { sdb, session, course } = ctx;

  const body = await req.json().catch(() => null);
  const parsed = PatchSchema.safeParse(body);
  if (!parsed.success) return errorJson("Invalid input", 400);
  const patch: Record<string, unknown> = { ...parsed.data };
  const confirmed = parsed.data.confirm === true;
  delete patch.confirm; // never reaches the UPDATE: `confirm` is not a column

  // The SECOND way a price changes (the pricing manager is the other). Same guard, same helper:
  // classify the change while the values are still numbers, and refuse a material one that wasn't
  // confirmed. Only the price fields are inspected, so every other setting still saves silently.
  if ("price" in patch || "priceType" in patch || "billingInterval" in patch) {
    const currentState = {
      price: Number(course.price),
      priceType: course.priceType as PriceType,
      billingInterval: course.billingInterval as "month" | "year" | null,
    };
    const nextType = (parsed.data.priceType ?? currentState.priceType) as PriceType;
    const nextState = {
      price: nextType === "free" ? 0 : (parsed.data.price ?? currentState.price),
      priceType: nextType,
      billingInterval:
        nextType === "subscription"
          ? ((parsed.data.billingInterval ?? currentState.billingInterval) ?? "month")
          : null,
    };
    // The settings form PATCHes every field on every save, so this branch runs on edits that touch
    // no price at all. Classify first (pure, free), and only pay for the enrollment count when the
    // change is material enough to be worth counting.
    const material = assessPriceChange(currentState, nextState, { stripeConfigured: hasStripe }).material;
    const assessment = material
      ? assessPriceChange(currentState, nextState, {
          enrollmentCount: await countActiveEnrollments(course.id),
          stripeConfigured: hasStripe,
        })
      : null;
    if (assessment && !confirmed) {
      return json(
        {
          error: `This changes the price from ${assessment.fromLabel} to ${assessment.toLabel}. Review the consequences, then confirm.`,
          needsConfirmation: true,
          changes: [{ courseId: course.id, title: course.title, slug: course.slug, ...assessment }],
        },
        409,
      );
    }
  }

  // numeric column wants a string; a free course is always $0.
  if (patch.priceType === "free") patch.price = "0";
  else if (typeof patch.price === "number") patch.price = String(patch.price);
  // billingInterval only applies to subscriptions; clear it otherwise.
  if (patch.priceType && patch.priceType !== "subscription") patch.billingInterval = null;

  // If pricing changed, drop the cached Stripe price id so ensureCoursePrice re-creates it at
  // the new amount/interval — otherwise checkout keeps charging the OLD (cached) price after an edit.
  if ("price" in patch || "priceType" in patch || "billingInterval" in patch) patch.stripePriceId = null;

  // Vetting is the platform owner's review on every school, and the school's brand_admin's on that
  // school's courses (BAM 2026-10-29: brand admins control "public vs private vs published vs
  // vetted"). isTenantAdmin is true for the owner and for a brand_admin of THIS tenant only, and the
  // course was read through the tenant-scoped DAL, so it never reaches across schools; an owner-only
  // course never gets this far for a brand_admin (loadEditableCourse). An instructor still cannot
  // mark their own course reviewed: silently dropped, the same way isFeatured is. Translate the
  // boolean into the column here, never trusting a client timestamp, and keep an existing vetted_at
  // as-is so re-vetting an already-vetted course doesn't move the recorded review date (bulk "Mark
  // vetted" over a mixed selection is common).
  // Who changed it, in what role, and why go into course_vetting_changes in the same transaction as the change
  // (updateCourseRecordingVetting below), so every vetting change from here on has a record.
  let vettingActor: VettingActor | null = null;
  const vettingReason = normalizeVettingReason(parsed.data.vettingReason);
  delete patch.vettingReason; // never a column
  if ("vetted" in patch) {
    const wantVetted = patch.vetted === true;
    delete patch.vetted; // never reaches the UPDATE: `vetted` is not a column
    if (await isTenantAdmin(session, sdb.tenantId)) {
      patch.vettedAt = wantVetted ? (course.vettedAt ?? new Date()) : null;
      vettingActor = {
        before: course.vettedAt,
        actorUserId: session.user.id,
        actorRole: (await isPlatformOwner(session.user.id)) ? "platform_owner" : "brand_admin",
        reason: vettingReason,
      };
    }
  }
  // Owner-only is the platform owner's to set or clear: it is what keeps a private review copy away
  // from the school's admins, so nobody else may touch it. Stripped for everyone else.
  if ("ownerOnly" in patch && !(await isPlatformOwner(session.user.id))) {
    delete patch.ownerOnly;
  }
  // Same authority as vetting itself: opening an UNREVIEWED course to the public is the platform
  // owner's risk to take, never an instructor's or brand_admin's. This one IS a column, so for
  // anyone else it is stripped rather than translated.
  if ("allowUnvettedPublic" in patch && !(await isPlatformOwner(session.user.id))) {
    delete patch.allowUnvettedPublic;
  }

  // Featured flags are admin-only.
  if ("isFeatured" in patch || "featuredOrder" in patch) {
    if (!(await isTenantAdmin(session, sdb.tenantId))) {
      delete patch.isFeatured;
      delete patch.featuredOrder;
    }
  }
  // Reassigning the instructor: the platform owner or this school's brand_admin, through the one rule
  // every assignment uses (src/lib/course-instructor.ts, shared with the Users page), which checks the
  // target teaches on this school, has a username for the course URL, and holds no course at this
  // slug, then writes the course_instructor_changes row. Silently ignored for non-admins (mirrors
  // isFeatured). NOTE: after this, the OLD instructor loses edit access. Applied here, ahead of the
  // generic UPDATE, so a refused assignment refuses the whole save.
  //
  // A brand_admin handing the course to SOMEONE ELSE makes an offer instead (BAM, 2026-11-10: "approve
  // assigned courses"; src/lib/course-offers.ts): the instructor changes when the teacher accepts on
  // /teach, and the response carries `instructorOffer` so the form can say so. The platform owner's
  // picker here stays immediate.
  let instructorOffer: { teacherLabel: string; expiresAt: Date } | null = null;
  if ("instructorId" in patch) {
    const newInstructorId = patch.instructorId as string;
    delete patch.instructorId; // never part of the generic UPDATE below
    if (await isTenantAdmin(session, sdb.tenantId)) {
      const actor = await courseActor(session, sdb.tenantId, course);
      if (
        newInstructorId !== course.instructorId &&
        assignmentIsOffer({ actorUserId: session.user.id, targetUserId: newInstructorId, actorIsOwner: actor.isOwner, source: "course-settings" })
      ) {
        const offered = await makeCourseOffer({
          tenant: sdb.tenant,
          course,
          teacherUserId: newInstructorId,
          actor: { userId: session.user.id, isOwner: actor.isOwner, isSchoolAdmin: actor.isSchoolAdmin, label: session.user.name?.trim() || "Your school's admin" },
          origin: requestOrigin(req.headers),
        });
        if (!offered.ok) return errorJson(offered.error, offered.status);
        if (offered.changed) instructorOffer = { teacherLabel: offered.offer.teacherLabel, expiresAt: offered.offer.expiresAt };
      } else {
        const result = await assignCourseInstructor({
          tenantId: sdb.tenantId,
          course,
          newInstructorId,
          actor: { userId: session.user.id, isOwner: actor.isOwner, isSchoolAdmin: actor.isSchoolAdmin },
          source: "course-settings",
        });
        if (!result.ok) return errorJson(result.error, result.status);
      }
    }
  }
  // A PRIVATE course leaves "private" only through the Make public switch (POST
  // /api/courses/[id]/visibility; the platform owner, or this school's brand_admin), which checks
  // vetting and review readiness and writes an audit row naming the actor's role. Refused here for
  // everyone, the owner and brand_admins included, so no save skips that record.
  const opensPrivate = patchOpensPrivate(course, parsed.data);
  if (opensPrivate) return errorJson(opensPrivate, 409);
  // A HELD course can't be published until the hold clears. Use the incoming hold value if
  // this request sets it, otherwise the stored one — so you can clear the hold and publish
  // in one action, but never publish while a hold stands (guards copyrighted/unvetted content).
  const effectiveHold =
    "publishHoldReason" in patch ? patch.publishHoldReason : course.publishHoldReason;
  if (patch.isPublished === true && effectiveHold) {
    return errorJson(`This course is on hold and can't be published: ${effectiveHold}`, 409);
  }
  // Stamp publish time on first publish.
  if (patch.isPublished === true && !course.publishedAt) patch.publishedAt = new Date();

  // Additional categories are always stored clean (src/lib/course-categories.ts), measured against
  // the primary the course will have AFTER this save. Changing only the primary still re-checks the
  // stored list, because moving the primary onto one of the extras would otherwise list the course
  // twice in the same category.
  if ("additionalCategories" in patch || "category" in patch) {
    const nextPrimary = ("category" in patch ? patch.category : course.category) as string | null;
    const requested =
      "additionalCategories" in patch
        ? (patch.additionalCategories as string[])
        : course.additionalCategories;
    patch.additionalCategories = normalizeAdditionalCategories(nextPrimary, requested);
  }

  const updated = vettingActor
    ? await updateCourseRecordingVetting(sdb.tenantId, id, patch, vettingActor)
    : await updateCourse(sdb.tenantId, id, patch);

  // Publishing (re)indexes the CYOA crossroads embeddings (Mistral, lesson_embeddings.embedding_v2)
  // so CYOA routing reflects the latest lessons without a manual "Generate embeddings" click; only new
  // or changed lessons are embedded. Non-blocking (runs after the response) and a no-op when
  // MISTRAL_API_KEY isn't configured. The course chat's own index is rebuilt elsewhere (/admin/rag). Lesson edits AFTER publish don't hit this
  // route, so the course page surfaces a staleness badge prompting a manual re-index (CourseAdminTools).
  if (patch.isPublished === true) {
    after(async () => {
      try {
        await reindexCourseEmbeddings(id);
      } catch {
        // Best-effort: a failed auto-index leaves the old index in place; the manual button remains.
      }
    });
  }

  return json({ course: updated, ...(instructorOffer ? { instructorOffer } : {}) });
}

// DELETE /api/courses/[id]
export async function DELETE(_req: Request, { params }: Params) {
  const { id } = await params;
  const ctx = await loadEditableCourse(id);
  if ("res" in ctx) return ctx.res;
  await deleteCourse(ctx.sdb.tenantId, id);
  return json({ ok: true });
}

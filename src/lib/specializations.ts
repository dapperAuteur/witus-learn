// Gated specialization credentials (roadmap: Platform backlog; plan: plans/future/12).
//
// A specialization is a NAMED TRIPLE of courses following the Documentarian program's
// three-layer architecture: a shared CORE course (the trust discipline), one MEDIUM course
// (the craft), and one SUBJECT course (the material). A learner who has completed all three
// has earned the specialization. There is deliberately NO new table: "earned" is computed at
// read time from `course_completions` rows, the same primitive that backs the per-course
// credential and its public /verify/[token] page. Each leg of an earned specialization is
// therefore independently verifiable through the course credential it already has; the
// specialization itself needs no token of its own to point at.
//
// TENANT SCOPING (the load-bearing rule): definitions here are course SLUGS, not ids. A
// specialization only resolves against the requesting tenant's OWN published courses, and a
// definition whose three slugs are not all published in that tenant does not exist there at
// all: it is dropped, never rendered as "unavailable" (which would leak that another brand
// carries those courses). The query layer (src/db/queries/dashboard.ts) enforces this by
// filtering courses and completions on the tenant id; computeSpecializations() re-enforces
// it by counting a completion only when its slug is in the published set it was given.
//
// HONESTY (see scripts/data/how-to-research-course.ts, rule 1): this is an INTERNAL platform
// record, a real gated credential in the sense that it cannot be earned without finishing all
// three courses, but it is NOT an external certification, license, or the Trusted
// Documentation Rubric credential (which needs self-attestation plus endorsements and cannot
// be minted by course completion). UI copy must say so and must never show a specialization
// the learner has not earned as if they had.
//
// WHY THESE TRIPLES: plan 12's own Layer 0 ("Foundations of Trusted Documentation") and
// medium ladder (Words / Sound / Motion) are not built yet, so the launch definitions use the
// shipped catalog. `how-to-research` is the trust-discipline core that exists today (built on
// the same Trusted Documentation Rubric); the STORY True track supplies the medium craft; the
// subject leg is a matching catalog course. When the plan-12 courses ship, add triples that
// use them (or retire these) rather than silently rewriting an earned combination.
//
// BADGE FACE AND PATH CERTIFICATE (2026-12-06, plans/app-improvements/path-completion-badge):
// a definition may carry a `badge` (one emoji and a short name, like the seven progress badges).
// A badge-faced set is GAMIFICATION, so a school whose dose is "off" has none of it: no row, no
// badge, no certificate, no course-page line (specializationsForDose below). Sets without a badge
// show at every dose, as before. "Earned" is still computed here at read time; the day a set is
// earned the completion route also stores a path certificate (src/lib/path-certificates.ts,
// table path_certificates) with its own public page, /verify/path/[token]. The rule file stays
// the only place a set of courses is defined.

export type SpecializationRole = "core" | "medium" | "subject";

export const SPECIALIZATION_ROLES: readonly SpecializationRole[] = ["core", "medium", "subject"];

/** The emoji face of a set that is also a badge. One emoji, never an image path: it renders
 *  beside the seven progress badges (computeGamification in src/db/queries/dashboard.ts). */
export interface SpecializationBadge {
  icon: string;
  /** Short name shown under the emoji; keep it to about 16 characters. */
  label: string;
}

/** tenants.flags.gamification (src/db/schema/tenancy.ts); unset means "light". */
export type GamificationDose = "off" | "light" | "full";

export interface SpecializationDef {
  /** Stable identifier (used as a React key and in copy anchors, never in a URL yet). */
  slug: string;
  title: string;
  /** One sentence, shown under the title. No efficacy claims, no external-credential language. */
  description: string;
  /** Course slug of the shared trust-discipline core. */
  core: string;
  /** Course slug of the medium (craft) course. */
  medium: string;
  /** Course slug of the subject (material) course. */
  subject: string;
  /** Optional emoji face. A set with one follows the gamification dose (see the header). */
  badge?: SpecializationBadge;
}

/** One leg of a PROGRAM specialization: any number of courses, each with a human label. */
export interface SpecializationLeg {
  /** Short human label for the leg ("Orientation", "Sleep", "Capstone"); replaces the fixed
   *  core/medium/subject role vocabulary for programs longer than a triple. */
  label: string;
  courseSlug: string;
}

/**
 * An N-leg program specialization (plans/67: the WELL series is 8 courses). Lives ALONGSIDE the
 * three-leg triples: existing defs and every earned combination stay byte-for-byte untouched
 * (the add-never-rewrite rule above). Earned = all legs complete, same read-time computation.
 */
export interface ProgramSpecializationDef {
  slug: string;
  title: string;
  /** One sentence. No efficacy claims, no external-credential language. */
  description: string;
  /** 3..N legs, in display order. */
  legs: SpecializationLeg[];
  /** Optional emoji face. A set with one follows the gamification dose (see the header). */
  badge?: SpecializationBadge;
}

export type AnySpecializationDef = SpecializationDef | ProgramSpecializationDef;

export function isProgramDef(def: AnySpecializationDef): def is ProgramSpecializationDef {
  return "legs" in def;
}

/** A def's legs in canonical order, triples normalized through the fixed role vocabulary. */
export function legsOf(def: AnySpecializationDef): SpecializationLeg[] {
  if (isProgramDef(def)) return def.legs;
  return SPECIALIZATION_ROLES.map((role) => ({ label: role, courseSlug: def[role] }));
}

export const SPECIALIZATIONS: readonly AnySpecializationDef[] = [
  {
    slug: "documentary-history",
    title: "Documentary and Public History",
    description:
      "Research discipline, documentary craft, and the Great Migration as the subject: how to tell a true story of a historical movement on screen.",
    core: "how-to-research",
    medium: "documentary",
    subject: "great-migration",
  },
  {
    slug: "oral-history-community-memory",
    title: "Oral History and Community Memory",
    description:
      "Research discipline, the oral-history interview, and one district's remembered life as the subject: how to record people remembering, fairly.",
    core: "how-to-research",
    medium: "oral-history",
    subject: "indiana-avenue-a-district-and-what-replaced-it",
  },
  {
    slug: "civic-record",
    title: "Civic Documentation and Local Government",
    description:
      "Research discipline, civic documentation craft, and state and local government as the subject: how to keep an accurate public record of the meetings that decide things.",
    core: "how-to-research",
    medium: "civic-documentation",
    subject: "us-state-local-government",
  },
  // The series From Fiber to Fabric as it stood on 2026-12-06 (FIBRE-00, 01, 02; BAM's answer 1 in
  // plans/app-improvements/path-completion-badge-3-options.md). When a fourth course joins the
  // series (Braiding is briefed, not built), ADD a second, larger set: editing these legs would
  // take the badge away from everyone who earned it with three. The planned one (follow-ups idea
  // 3A, BAM 2026-12-09) is "Fleece to Fabric" 🐑: these three, Braiding Hair and Yarn and Raising
  // Animals for Yarn, registered when the last of the five is live. The release follow-up
  // `fleece-to-fabric-set` (src/lib/release-followups.ts) says when; `pnpm set:draft from-fiber-to-fabric` drafts the series part.
  {
    slug: "from-fiber-to-fabric",
    title: "From Fiber to Fabric",
    description:
      "Making String, Knot-Tying and Crocheting: the three courses of the series, from twisting a cord, to tying it, to working it into fabric with a hook.",
    legs: [
      { label: "Making String", courseSlug: "making-string" },
      { label: "Knot-Tying", courseSlug: "knot-tying" },
      { label: "Crocheting", courseSlug: "crochet" },
    ],
    badge: { icon: "🧶", label: "Fiber to Fabric" },
  },
];

/**
 * The definitions a school at this gamification dose has at all. A badge-faced set is dropped on
 * "off" (BAM, 2026-12-06: on a school set to "off" the row hides too); everything else is
 * returned unchanged, so the three documentary sets still show at every dose.
 */
export function specializationsForDose(
  dose: GamificationDose,
  defs: readonly AnySpecializationDef[] = SPECIALIZATIONS,
): AnySpecializationDef[] {
  return dose === "off" ? defs.filter((d) => !d.badge) : [...defs];
}

/** A published course in the requesting tenant, keyed by slug in the maps below. */
export interface PublishedCourseRef {
  title: string;
}

/** A tenant-scoped completion of one course (the course_completions row, minus ids). */
export interface CompletionRef {
  completedAt: Date;
  /** The per-course credential's public /verify token, when the caller has it. */
  verificationToken?: string | null;
}

export interface SpecializationCourseStatus {
  /** The leg's label: "core" | "medium" | "subject" for triples, the leg label for programs. */
  role: string;
  courseSlug: string;
  title: string;
  completed: boolean;
  completedAt: Date | null;
  verificationToken: string | null;
}

export interface SpecializationStatus {
  slug: string;
  title: string;
  description: string;
  /** The set's emoji face, or null for a plain specialization. */
  badge: SpecializationBadge | null;
  /** True only when EVERY leg is completed. Never imply otherwise in UI. */
  earned: boolean;
  /** The date the LAST of the three was completed (null until earned). */
  earnedAt: Date | null;
  /** Completed legs, 0..legs.length. */
  completedCount: number;
  /** Every leg in definition order. */
  courses: SpecializationCourseStatus[];
  /** The legs not yet completed (empty when earned). */
  remaining: SpecializationCourseStatus[];
}

/** Every course slug any definition references, deduped, for the query layer's IN filter. */
export function specializationCourseSlugs(
  defs: readonly AnySpecializationDef[] = SPECIALIZATIONS,
): string[] {
  return [...new Set(defs.flatMap((d) => legsOf(d).map((l) => l.courseSlug)))];
}

/**
 * Pure award/progress computation. `published` and `completions` MUST both already be scoped
 * to the requesting tenant (slug -> ref). Definitions with any leg missing from `published`
 * are dropped entirely; completions for slugs outside `published` never count, so a foreign
 * tenant's identically-slugged course can never earn or advance a specialization here.
 */
export function computeSpecializations(
  defs: readonly AnySpecializationDef[],
  published: ReadonlyMap<string, PublishedCourseRef>,
  completions: ReadonlyMap<string, CompletionRef>,
): SpecializationStatus[] {
  const out: SpecializationStatus[] = [];
  for (const def of defs) {
    const legs = legsOf(def);
    // Resolve only against this tenant's published catalog; a partial match means the
    // specialization does not exist on this host.
    if (!legs.every((leg) => published.has(leg.courseSlug))) continue;

    const courses: SpecializationCourseStatus[] = legs.map(({ label: role, courseSlug }) => {
      // Count a completion only for a slug in the published set (defense in depth on top of
      // the query layer's tenant filter).
      const completion = published.has(courseSlug) ? (completions.get(courseSlug) ?? null) : null;
      return {
        role,
        courseSlug,
        // The role guard above proves membership; the fallback only satisfies the type.
        title: published.get(courseSlug)?.title ?? courseSlug,
        completed: completion !== null,
        completedAt: completion?.completedAt ?? null,
        verificationToken: completion?.verificationToken ?? null,
      };
    });

    const remaining = courses.filter((c) => !c.completed);
    const earned = remaining.length === 0;
    const earnedAt = earned
      ? new Date(Math.max(...courses.map((c) => (c.completedAt as Date).getTime())))
      : null;

    out.push({
      slug: def.slug,
      title: def.title,
      description: def.description,
      badge: def.badge ?? null,
      earned,
      earnedAt,
      completedCount: courses.length - remaining.length,
      courses,
      remaining,
    });
  }
  return out;
}

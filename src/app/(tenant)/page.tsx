import Link from "next/link";
import { getScopedDb } from "@/db/scoped";
import { getSession } from "@/lib/session";
import { getLearnerDashboard, getWeeklyLeaderboard } from "@/db/queries/dashboard";
import { brandName } from "@/lib/branding";
import { coursePriceView } from "@/lib/sale-pricing";
import { courseCategoryNames } from "@/lib/course-categories";
import { CourseCard } from "@/components/course-card";
import { ShareButton } from "@/components/share-button";
import { LearnerDashboardView } from "@/components/learner-dashboard";
import { ComingSoon } from "@/components/coming-soon";
import { SchoolDisclaimerNotice } from "@/components/school-disclaimer-notice";
import { SchoolSupportNotice } from "@/components/support-notice";
import { cachedCategories, cachedListCourses, cachedMapDataExists } from "@/lib/public-cache";
import { getUsernames } from "@/db/queries/authoring";
import { coursePagePath } from "@/lib/course-href";

type SearchParams = Promise<{ q?: string; category?: string; sort?: string; view?: string }>;

// Tenant home. Signed-in learners with enrollments get the "Continue / mastery"
// dashboard; everyone else (and `?view=catalog`) gets the catalog. All reads go
// through the scoped DAL, so only THIS tenant's content ever appears.
export default async function TenantHome({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const sdb = await getScopedDb();
  const tenant = sdb.tenant;

  // Pre-launch schools show a branded holding page instead of an empty catalog.
  if (tenant.flags.comingSoon) return <ComingSoon tenant={tenant} />;

  // The Commodity Map shows for any school that HAS map data (the flag is only a force-hide override).
  const showMap = tenant.flags.commodityMap !== false && (await cachedMapDataExists(tenant.id));

  // Logged-in learner → mastery dashboard (unless they asked for the catalog).
  const session = await getSession();
  if (session && sp.view !== "catalog") {
    const gamification = tenant.flags.gamification ?? "light";
    const data = await getLearnerDashboard(tenant.id, session.user.id);
    if (data.courses.length > 0) {
      const name = session.user.name?.trim().split(/\s+/)[0] || "there";
      const leaderboard = gamification === "full" ? await getWeeklyLeaderboard(tenant.id) : [];
      return (
        <>
          <LearnerDashboardView
            data={data}
            name={name}
            gamification={gamification}
            leaderboard={leaderboard}
            userId={session.user.id}
            commodityMap={showMap}
          />
          <div className="mx-auto max-w-5xl px-4">
            <SchoolSupportNotice tenantSlug={tenant.slug} />
            <SchoolDisclaimerNotice tenantSlug={tenant.slug} />
          </div>
        </>
      );
    }
  }

  // Active codeless promotions for THIS tenant, resolved per card below. One query for the page.
  const [courses, categories, promotions] = await Promise.all([
    // Public catalog rows, the same for every visitor: cross-request cached (src/lib/public-cache.ts).
    cachedListCourses(sdb.tenantId),
    cachedCategories(sdb.tenantId),
    sdb.listActivePromotions(),
  ]);
  const featured = courses.filter((c) => c.isFeatured);
  const usernames = await getUsernames(featured.map((c) => c.instructorId));
  const countByCategory = new Map<string, number>();
  // Counted under every category the course appears in, so each count matches what its catalog
  // page actually lists (a course in two categories is found on both pages).
  for (const c of courses) {
    for (const name of courseCategoryNames(c)) countByCategory.set(name, (countByCategory.get(name) ?? 0) + 1);
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8">
        <p className="text-sm uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          {brandName(tenant)}
        </p>
        <div className="mt-1 flex items-start justify-between gap-3">
          <h1 className="text-3xl font-bold">{tenant.name}</h1>
          <ShareButton title={tenant.name} text={tenant.tagline ?? undefined} label="Share school" />
        </div>
        {tenant.tagline ? (
          <p className="mt-2 max-w-2xl text-neutral-600 dark:text-neutral-400">{tenant.tagline}</p>
        ) : null}
        {session ? (
          <Link href="/" className="mt-3 inline-block text-sm font-medium underline" style={{ color: "var(--accent)" }}>
            ← Your learning
          </Link>
        ) : null}
        {/* Help lines (src/lib/support-resources.ts), on a school whose every course carries them (Better
            Vice Club). Learn.WitUS carries them on its Season 1 copies only, not here. */}
        <SchoolSupportNotice tenantSlug={tenant.slug} />
        <SchoolDisclaimerNotice tenantSlug={tenant.slug} />
      </header>

      {/* 0) Value landing for signed-out visitors: lead with why to learn here (cited, standards-aligned,
          media-rich, verifiable), not a bare catalog. Signed-in learners get the dashboard above. */}
      {!session ? (
        <section className="mb-8 rounded-xl border-2 p-6 sm:p-8" style={{ borderColor: "var(--accent)" }}>
          <h2 className="text-2xl font-bold sm:text-3xl">Courses you can trust, and prove you took</h2>
          <p className="mt-3 max-w-2xl text-neutral-600 dark:text-neutral-400">
            Every course cites its sources, aligns to real state standards, and teaches with audio and
            video, not walls of text. Finish one and earn a certificate anyone can verify. Learn
            something real, and be able to show where you learned it.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              href="/courses"
              className="inline-block min-h-11 rounded-md px-5 py-2.5 font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:min-h-12"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Browse courses →
            </Link>
            <Link href="/academic-standards" className="text-sm font-medium underline" style={{ color: "var(--accent)" }}>
              See the standards we meet
            </Link>
          </div>
        </section>
      ) : null}

      {/* 1) Run your own school. */}
      {tenant.flags.recruiting ? (
        <section className="mb-8 rounded-lg border border-neutral-200 p-6 dark:border-neutral-800">
          <h2 className="text-xl font-semibold">Run your own school on WitUS</h2>
          <p className="mt-2 max-w-2xl text-neutral-600 dark:text-neutral-400">
            Bring your courses to the WitUS learning platform under your own brand and domain, cited,
            media-rich courses with progress tracking and built-in certificates. You teach; we host.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/teach"
              className="inline-block min-h-11 rounded-md px-4 py-2 font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Start your school →
            </Link>
            <Link href="/platform" className="text-sm font-medium underline" style={{ color: "var(--accent)" }}>
              See the platform
            </Link>
            <Link href="/for" className="text-sm font-medium underline" style={{ color: "var(--accent)" }}>
              Who is it for?
            </Link>
            <Link href="/demo" className="text-sm font-medium underline" style={{ color: "var(--accent)" }}>
              Try the live demo
            </Link>
            <Link href="/schools" className="text-sm font-medium underline" style={{ color: "var(--accent)" }}>
              Explore our schools
            </Link>
          </div>
        </section>
      ) : null}

      {/* 2) Map explorations — the Commodity Map (Season 1) + the Language Atlas. */}
      {showMap ? (
        <Link
          href="/explore"
          className="mb-4 block rounded-xl border-2 p-6 transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ borderColor: "var(--accent)" }}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                Explore
              </p>
              <h2 className="mt-1 text-2xl font-bold">🗺️ The Commodity Map</h2>
              <p className="mt-1 max-w-2xl text-neutral-600 dark:text-neutral-400">
                See where every story begins, the origins, growing belts, and journeys behind the courses,
                on one interactive map.
              </p>
            </div>
            <span aria-hidden className="text-3xl" style={{ color: "var(--accent)" }}>→</span>
          </div>
        </Link>
      ) : null}

      {categories.some((c) => c.name === "Languages") ? (
        <Link
          href="/languages"
          className="mb-8 flex items-center justify-between gap-3 rounded-lg border border-neutral-200 p-4 hover:border-current dark:border-neutral-800"
        >
          <span className="font-medium">🌍 Language Atlas, see where each language comes from and how it spread</span>
          <span aria-hidden style={{ color: "var(--accent)" }}>→</span>
        </Link>
      ) : null}

      {/* 3) Browse all courses. */}
      {courses.length > 0 ? (
        <p className="mb-8 text-sm">
          <Link href="/courses" className="font-medium underline" style={{ color: "var(--accent)" }}>
            Browse all {courses.length} course{courses.length === 1 ? "" : "s"} →
          </Link>
        </p>
      ) : null}

      {/* 4) Search. */}
      <form method="get" action="/courses" className="mb-8 flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="q">Search courses</label>
        <input
          id="q"
          name="q"
          placeholder="Search all courses…"
          className="min-h-11 flex-1 rounded-md border border-neutral-300 px-3 dark:border-neutral-700 dark:bg-neutral-900"
        />
        <button
          type="submit"
          className="min-h-11 rounded-md px-4 font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ backgroundColor: "var(--accent)" }}
        >
          Search
        </button>
      </form>

      {categories.length > 0 ? (
        <section className="mb-10">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Browse by track</h2>
            <Link href="/courses" className="text-sm font-medium underline" style={{ color: "var(--accent)" }}>
              All courses →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => {
              const n = countByCategory.get(c.name) ?? 0;
              return (
                <Link
                  key={c.id}
                  href={`/courses?category=${encodeURIComponent(c.name)}`}
                  className="rounded-lg border border-neutral-200 p-5 transition-colors hover:border-current focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-800"
                >
                  <span className="font-semibold">{c.name}</span>
                  <p className="mt-1 text-sm text-neutral-600">
                    {n} course{n === 1 ? "" : "s"} →
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      {featured.length > 0 ? (
        <section className="mb-6">
          <h2 className="mb-3 text-lg font-semibold">Featured</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <CourseCard
                key={c.id}
                course={c}
                href={coursePagePath(c, usernames.get(c.instructorId))}
                price={coursePriceView(c, tenant.id, promotions)}
              />
            ))}
          </div>
        </section>
      ) : null}

      {courses.length === 0 ? <p className="text-neutral-600">No courses yet.</p> : null}
    </main>
  );
}

import { cache, type CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireTenant } from "@/lib/tenant";
import { brandName } from "@/lib/branding";
import { ogImageUrl } from "@/lib/og";
import { getPathCertificateByToken } from "@/db/queries/path-certificates";
import { badgeForDose, joinTitles } from "@/lib/path-certificates";
import { SchoolDisclaimerNotice } from "@/components/school-disclaimer-notice";

// Public path certificate (no auth): the page a learner shares to show they finished every course
// of a named set (src/lib/specializations.ts; rules in src/lib/path-certificates.ts). Sibling of
// /verify/[token], and like it outside the (tenant) age gate, branded, and SCOPED to the current
// tenant: a token minted by another school is a 404 here, never a redirect.
//
// Reached from the dashboard row and the email, not the menu, as /verify/[token] is.

type Params = { params: Promise<{ token: string }> };

// A token is 32 hex characters. Anything else cannot be a certificate, so it never reaches the
// database (and a pasted sentence cannot become a query).
const TOKEN_RE = /^[0-9a-f]{32}$/;

// cache(): generateMetadata and the page both need the certificate; one lookup serves both.
const load = cache(async (token: string) => {
  const tenant = await requireTenant();
  const found = TOKEN_RE.test(token) ? await getPathCertificateByToken(tenant.id, token) : null;
  return { tenant, found };
});

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { token } = await params;
  const { tenant, found } = await load(token);
  // The same title as a missing page for a token that does not verify here: metadata must not
  // say whether another school holds it.
  if (!found) return { title: "Certificate verification", robots: { index: false, follow: false } };

  const brand = brandName(tenant);
  const { certificate } = found;
  // The learner's name stays out of the metadata and the social card: the page shows it to whoever
  // was handed the link, and a search index or a link preview is a wider audience than that.
  const title = `${certificate.title}: path certificate`;
  const description = `A verified record on ${brand}: all ${certificate.courses.length} courses of ${certificate.title} completed (${joinTitles(certificate.courses.map((c) => c.title))}).`;
  const image = ogImageUrl({ title: certificate.title, subtitle: `Path certificate · ${brand}` });
  return {
    title,
    description,
    // One person's record, reached by its link. Not a page for a search index.
    robots: { index: false, follow: false },
    openGraph: { title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function VerifyPathPage({ params }: Params) {
  const { token } = await params;
  const { tenant, found } = await load(token);
  if (!found) notFound();

  const { certificate, studentName, courseTokens } = found;
  const brand = brandName(tenant);
  const accent = tenant.theme.colors?.accent ?? tenant.theme.themeColor ?? "#111111";
  const style = { "--accent": accent } as CSSProperties;
  const fmt = (d: Date) => d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const badge = badgeForDose(
    certificate.badgeIcon && certificate.badgeLabel
      ? { icon: certificate.badgeIcon, label: certificate.badgeLabel }
      : null,
    tenant.flags.gamification ?? "light",
  );

  return (
    <main style={style} className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-4 px-6 py-10 text-center">
      <p className="text-sm uppercase tracking-widest" style={{ color: "var(--accent)" }}>
        {brand}
      </p>
      <p className="text-green-700 dark:text-green-400">✓ Verified path certificate</p>
      {badge ? (
        <p className="text-5xl" role="img" aria-label={`${badge.label} badge`}>
          {badge.icon}
        </p>
      ) : null}
      <h1 className="text-3xl font-bold">{certificate.title}</h1>
      <p className="text-neutral-700 dark:text-neutral-300">
        {studentName ? <strong>{studentName}</strong> : "This learner"} completed all{" "}
        {certificate.courses.length} courses of this path. The last was finished on{" "}
        {fmt(certificate.earnedAt)}.
      </p>

      <section aria-labelledby="path-courses" className="mt-2 text-left">
        <h2 id="path-courses" className="text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-400">
          The courses
        </h2>
        <ol className="mt-2 space-y-2">
          {certificate.courses.map((c) => {
            const courseToken = courseTokens.get(c.slug);
            return (
              <li
                key={c.slug}
                className="rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="font-medium">{c.title}</span>
                  <span className="text-xs text-neutral-600 dark:text-neutral-400">
                    Completed {fmt(new Date(c.completedAt))}
                  </span>
                </div>
                {courseToken ? (
                  <Link
                    href={`/verify/${courseToken}`}
                    className="mt-1 inline-flex min-h-11 items-center text-sm underline underline-offset-2"
                    style={{ color: "var(--accent)" }}
                  >
                    Verify the certificate for {c.title}
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ol>
      </section>

      <p className="text-xs text-neutral-600 dark:text-neutral-400">
        A path certificate is a record on {brand} of courses completed here. It is not an external
        certification or a license.
      </p>
      <p className="break-all text-xs text-neutral-500 dark:text-neutral-400">Verification token: {token}</p>
      <SchoolDisclaimerNotice tenantSlug={tenant.slug} />
    </main>
  );
}

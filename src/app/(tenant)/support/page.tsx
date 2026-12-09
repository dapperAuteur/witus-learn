import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireTenant } from "@/lib/tenant";
import { brandName } from "@/lib/branding";
import { ogImageUrl } from "@/lib/og";
import { hasSupportPage } from "@/lib/support-resources";
import { SUPPORT_TITLE, SupportResourcesView } from "@/components/support-resources-view";

// Help lines and resources (BAM, 2026-12-08). Only on a school with a support page (Better Vice Club
// and Learn.WitUS, src/lib/support-resources.ts); every other school, ElementaryMBA included, gets the
// same not-found as an unknown path. On Better Vice Club it is linked from the footer, the home page,
// every course, lesson and episode page, and the age gate; on Learn.WitUS from the notice on its copies
// of the Season 1 episodes and their episode pages.

const DESCRIPTION =
  "Help lines and resources for alcohol and drug use and for anyone in crisis: who to call or text, where to find treatment, and support for family and friends.";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await requireTenant();
  if (!hasSupportPage(tenant.slug)) return { title: "Page not found" };
  const image = ogImageUrl({ title: SUPPORT_TITLE, subtitle: brandName(tenant) });
  return {
    title: SUPPORT_TITLE,
    description: DESCRIPTION,
    openGraph: { title: SUPPORT_TITLE, description: DESCRIPTION, images: [image] },
    twitter: { card: "summary_large_image", title: SUPPORT_TITLE, description: DESCRIPTION, images: [image] },
  };
}

export default async function SupportPage() {
  const tenant = await requireTenant();
  if (!hasSupportPage(tenant.slug)) notFound();
  return <SupportResourcesView brand={brandName(tenant)} />;
}

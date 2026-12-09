import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireTenant } from "@/lib/tenant";
import { LegalPage } from "@/components/legal-page";
import { SUPPORT_PATH, hasSupportPage } from "@/lib/support-resources";

export const metadata: Metadata = { title: "Safety & Responsible Use" };

export default async function SafetyPage() {
  const tenant = await requireTenant();
  if (!tenant.legal.safetyUrl) notFound();
  return (
    <LegalPage tenant={tenant} title="Safety & Responsible Use">
      <p>
        This is a cited education resource, not medical, legal, or harm-avoidance advice. If you or
        someone you know is in crisis, contact local emergency services or a qualified professional.
      </p>
      {/* The age gate links here, so on a school with the help-lines page (src/lib/support-resources.ts)
          the crisis line above points to it. Nothing on another school, where /support is a 404. */}
      {hasSupportPage(tenant.slug) ? (
        <p>
          Who to call or text, where to find treatment, and support for family and friends:{" "}
          <Link href={SUPPORT_PATH} className="font-medium underline underline-offset-4">
            Help and hotlines
          </Link>
          .
        </p>
      ) : null}
      <p>Full, per-tenant safety and responsible-use guidance is published before launch.</p>
    </LegalPage>
  );
}

import Link from "next/link";
import { AgeGate } from "@/components/age-gate";
import { brandName } from "@/lib/branding";
import { supportEmphasis } from "@/lib/support-resources";
import type { TenantRecord } from "@/lib/tenant";
import { JOURNAL_TITLE } from "@/lib/tasting-journal-entry";

/** The journal's signed-out face: what it is, and a way in. */
export function JournalSignIn({ next }: { next: string }) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold">{JOURNAL_TITLE}</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">
        Please{" "}
        <Link href={`/login?next=${encodeURIComponent(next)}`} className="underline">
          sign in
        </Link>{" "}
        to keep your tasting notes. They are private to you.
      </p>
    </main>
  );
}

/** The 21+ gate in front of the wine pages, the same gate (and cookie) a 21+ course uses on this school. */
export function JournalWineGate({ tenant }: { tenant: TenantRecord }) {
  return (
    <AgeGate
      brand={brandName(tenant)}
      hasSafety={Boolean(tenant.legal.safetyUrl)}
      support={supportEmphasis(tenant.slug, { slug: "bvc-taster-wine", seasonNumber: null }) !== null}
      minAge={21}
      what="The wine pages of this journal are"
    />
  );
}

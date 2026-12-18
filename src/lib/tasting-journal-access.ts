import "server-only";
import { hasAgeConsentCookie } from "@/lib/age-gate";
import type { TenantRecord } from "@/lib/tenant";
import { journalEnabled } from "@/lib/tasting-journal-entry";

// Who may use "My Tasting Journal" on this request: the school must have it on, and Wine needs the visitor to
// have confirmed 21 on this school (the same per-school consent cookie a 21+ course sets). The age is the
// visitor's own statement, as on every age gate here; the journal asks for nothing more than the courses do.

export interface JournalAccess {
  enabled: boolean;
  confirmed21: boolean;
}

export async function journalAccess(tenant: TenantRecord): Promise<JournalAccess> {
  return {
    enabled: journalEnabled(tenant.flags),
    confirmed21: await hasAgeConsentCookie(tenant.slug, 21),
  };
}

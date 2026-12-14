"use server";

import { cookies } from "next/headers";
import { env } from "@/lib/env";
import { requireTenant } from "@/lib/tenant";
import { ageGateCookieName } from "@/lib/tenant-util";
import { DEFAULT_AGE_GATE_MIN_AGE, isAgeGateMinAge, nextConsentValue } from "@/lib/age-gate-rules";

/** Record that the visitor confirmed they are at least `minAge` (18 or 21) on the current tenant.
 *  The cookie keeps the highest age confirmed, so confirming 18 never lowers an earlier 21.
 *  Cookie is domain-scoped (per-brand), server-readable, ~1 year. The age is the visitor's own
 *  statement either way, so taking it from the client grants nothing a click on the gate would not. */
export async function confirmAge(minAge: number = DEFAULT_AGE_GATE_MIN_AGE): Promise<void> {
  const age = isAgeGateMinAge(minAge) ? minAge : DEFAULT_AGE_GATE_MIN_AGE;
  const tenant = await requireTenant();
  const store = await cookies();
  const name = ageGateCookieName(tenant.slug);
  store.set(name, nextConsentValue(store.get(name)?.value, age), {
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: true,
    sameSite: "lax",
    secure: env.NODE_ENV === "production",
    path: "/",
  });
}

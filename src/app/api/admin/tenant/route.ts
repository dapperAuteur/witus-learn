import { z } from "zod";
import { eq } from "drizzle-orm";
import { apiContext, errorJson, isTenantAdmin } from "@/lib/api";
import { db } from "@/db/client";
import { tenants } from "@/db/schema";
import { applyThemePatch, HEX_COLOR as HEX, ThemePatchSchema } from "@/lib/theme-settings";
import { expireTenants } from "@/lib/cache-tags";

const Schema = z.object({
  name: z.string().min(1).max(120).optional(),
  tagline: z.string().max(200).nullable().optional(),
  accent: z.string().regex(HEX).optional(),
  accentFg: z.string().regex(HEX).optional(),
  // Brand identity (wordmark, shortName, logoUrl, faviconUrl, ogDefaultUrl, themeColor).
  // "" clears a key back to the platform default; URLs must be https.
  ...ThemePatchSchema.shape,
  gamification: z.enum(["off", "light", "full"]).optional(),
  aiTutor: z.boolean().optional(),
  comingSoon: z.boolean().optional(),
  commodityMap: z.boolean().optional(),
  requiresAgeGate: z.boolean().optional(),
  paths: z.boolean().optional(),
  leadFunnel: z.boolean().optional(),
  reviewPage: z.boolean().optional(),
  tastersJournal: z.boolean().optional(),
});

// PATCH /api/admin/tenant — update the CURRENT tenant's branding + flags. Tenant is
// resolved server-side from the host (never client-supplied); gated to a brand admin
// of that tenant (or the platform owner). Isolation preserved.
export async function PATCH(req: Request) {
  const { sdb, session } = await apiContext();
  if (!session) return errorJson("Unauthorized", 401);
  if (!(await isTenantAdmin(session, sdb.tenantId))) return errorJson("Forbidden", 403);

  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return errorJson("Invalid input", 400);
  const d = parsed.data;

  const theme = applyThemePatch(sdb.tenant.theme, d);
  if (d.name !== undefined) theme.name = d.name;
  const colors = { ...(theme.colors ?? {}) };
  if (d.accent !== undefined) colors.accent = d.accent;
  if (d.accentFg !== undefined) colors.accentFg = d.accentFg;
  theme.colors = colors;

  const flags = { ...sdb.tenant.flags };
  if (d.gamification !== undefined) flags.gamification = d.gamification;
  if (d.aiTutor !== undefined) flags.aiTutor = d.aiTutor;
  if (d.comingSoon !== undefined) flags.comingSoon = d.comingSoon;
  if (d.commodityMap !== undefined) flags.commodityMap = d.commodityMap;
  if (d.paths !== undefined) flags.paths = d.paths;
  if (d.leadFunnel !== undefined) flags.leadFunnel = d.leadFunnel;
  if (d.reviewPage !== undefined) flags.reviewPage = d.reviewPage;
  if (d.tastersJournal !== undefined) flags.tastersJournal = d.tastersJournal;

  await db
    .update(tenants)
    .set({
      ...(d.name !== undefined ? { name: d.name } : {}),
      ...(d.tagline !== undefined ? { tagline: d.tagline } : {}),
      ...(d.requiresAgeGate !== undefined ? { requiresAgeGate: d.requiresAgeGate } : {}),
      theme,
      flags,
      updatedAt: new Date(),
    })
    .where(eq(tenants.id, sdb.tenantId));
  // Every request reads its tenant through the cross-request cache; the new name/theme/flags must
  // show on the next page view, not an hour later.
  expireTenants();

  return Response.json({ ok: true });
}

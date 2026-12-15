import { z } from "zod";
import { apiContext, errorJson, json } from "@/lib/api";
import { deleteLegContact, updateLegContact } from "@/db/queries/field-log";
import { ContactPatchSchema } from "@/lib/field-log-contacts";

type Params = { params: Promise<{ id: string; contactId: string }> };

const Uuid = z.string().uuid();

// PATCH /api/field-log/projects/[id]/contacts/[contactId] { followUpOn?, followUpDone? }: move a
// follow-up (which reopens it) or mark it done. 404 outside this project or this user's reach.
export async function PATCH(req: Request, { params }: Params) {
  const { id, contactId } = await params;
  const { sdb, session } = await apiContext();
  if (!session) return errorJson("Unauthorized", 401);
  if (!Uuid.safeParse(id).success || !Uuid.safeParse(contactId).success) return errorJson("Not found", 404);
  const parsed = ContactPatchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return errorJson("Invalid input", 400);
  const contact = await updateLegContact(sdb.tenantId, session.user.id, id, contactId, parsed.data);
  if (!contact) return errorJson("Not found", 404);
  return json(contact);
}

// DELETE: remove an entry logged by mistake.
export async function DELETE(_req: Request, { params }: Params) {
  const { id, contactId } = await params;
  const { sdb, session } = await apiContext();
  if (!session) return errorJson("Unauthorized", 401);
  if (!Uuid.safeParse(id).success || !Uuid.safeParse(contactId).success) return errorJson("Not found", 404);
  const ok = await deleteLegContact(sdb.tenantId, session.user.id, id, contactId);
  if (!ok) return errorJson("Not found", 404);
  return json({ ok: true });
}

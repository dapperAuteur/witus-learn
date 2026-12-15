import { z } from "zod";
import { apiContext, errorJson, json } from "@/lib/api";
import { addLegContact } from "@/db/queries/field-log";
import { ContactSchema } from "@/lib/field-log-contacts";

type Params = { params: Promise<{ id: string; legId: string }> };

const Uuid = z.string().uuid();

// POST /api/field-log/projects/[id]/legs/[legId]/contacts: log a contact at a stop. Answers with the
// stop's whole log, because logging one can finish earlier follow-ups. 404 for a malformed id, a leg
// outside this project, or a project this user cannot reach.
export async function POST(req: Request, { params }: Params) {
  const { id, legId } = await params;
  const { sdb, session } = await apiContext();
  if (!session) return errorJson("Unauthorized", 401);
  if (!Uuid.safeParse(id).success || !Uuid.safeParse(legId).success) return errorJson("Not found", 404);
  const parsed = ContactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return errorJson("Check the dates and the note, then try again.", 400);
  const contacts = await addLegContact(sdb.tenantId, session.user.id, id, legId, parsed.data);
  if (!contacts) return errorJson("Not found", 404);
  return json({ contacts }, 201);
}

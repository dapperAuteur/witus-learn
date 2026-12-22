import { errorJson, json } from "@/lib/api";
import { hasCloudinarySigning } from "@/lib/env";
import { CreateRecordingSchema } from "@/lib/tasting-recordings";
import { NOT_CONFIGURED, ownerEntry } from "@/lib/tasting-recordings-server";
import { createRecording } from "@/db/queries/tasting-journal-recordings";

type Params = { params: Promise<{ id: string }> };

// POST /api/journal/entries/[id]/recordings: start a take on the owner's own entry (plan 108). The row comes first,
// so every part uploaded after it is known to the app and can be deleted. Owner only; everyone else gets a 404.
export async function POST(req: Request, { params }: Params) {
  const { id } = await params;
  const found = await ownerEntry(id);
  if (!found.ok) return found.response;
  if (!hasCloudinarySigning) return errorJson(NOT_CONFIGURED, 503);
  const parsed = CreateRecordingSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return errorJson("Invalid input", 400);
  const recording = await createRecording({
    tenantId: found.tenantId,
    userId: found.userId,
    entryId: found.entry.id,
    kind: parsed.data.kind,
    partCount: parsed.data.partCount,
    durationSeconds: parsed.data.durationSeconds ?? null,
  });
  return json({ id: recording.id }, 201);
}

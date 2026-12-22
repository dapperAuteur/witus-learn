import { errorJson, json } from "@/lib/api";
import { recordingPartPublicId, SignPartSchema } from "@/lib/tasting-recordings";
import { NOT_CONFIGURED, ownerRecording, signedUploadTarget } from "@/lib/tasting-recordings-server";

type Params = { params: Promise<{ id: string }> };

// POST /api/journal/recordings/[id]/sign {part}: the signed fields to upload one part as a PRIVATE Cloudinary file
// (plan 108). The server picks the file name; the signature binds the upload to it and to type "authenticated".
// A part already filed answers { done: true }, so a retried take skips what already arrived.
export async function POST(req: Request, { params }: Params) {
  const { id } = await params;
  const found = await ownerRecording(id);
  if (!found.ok) return found.response;
  const parsed = SignPartSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || parsed.data.part > found.recording.partCount) return errorJson("Invalid input", 400);
  const { part } = parsed.data;
  if (found.recording.parts.some((p) => p.part === part)) return json({ done: true });
  const target = signedUploadTarget(recordingPartPublicId(found.recording.entryId, found.recording.id, part));
  if (!target) return errorJson(NOT_CONFIGURED, 503);
  return json({ done: false, ...target });
}

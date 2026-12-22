import { errorJson, json } from "@/lib/api";
import { isRecordingComplete, UploadedPartSchema } from "@/lib/tasting-recordings";
import { ownerRecording, uploadedPartProblem } from "@/lib/tasting-recordings-server";
import { addRecordingPart } from "@/db/queries/tasting-journal-recordings";

type Params = { params: Promise<{ id: string }> };

// POST /api/journal/recordings/[id]/parts: file one uploaded part (plan 108). Nothing is stored until Cloudinary's
// own response signature proves the upload happened under the name the server signed, as a private file.
export async function POST(req: Request, { params }: Params) {
  const { id } = await params;
  const found = await ownerRecording(id);
  if (!found.ok) return found.response;
  const parsed = UploadedPartSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || parsed.data.part > found.recording.partCount) return errorJson("Invalid input", 400);
  const problem = uploadedPartProblem(parsed.data, { entryId: found.recording.entryId, recordingId: found.recording.id });
  if (problem) return errorJson(problem, 400);
  const { part, publicId, format, bytes, version } = parsed.data;
  const updated = await addRecordingPart(found.tenantId, found.userId, id, { part, publicId, format, bytes, version });
  if (!updated) return errorJson("Not found", 404);
  return json({ complete: isRecordingComplete(updated) });
}

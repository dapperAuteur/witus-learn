import { errorJson, json } from "@/lib/api";
import { destroyRecordingFiles, ownerRecording } from "@/lib/tasting-recordings-server";
import { deleteRecordingRow } from "@/db/queries/tasting-journal-recordings";

type Params = { params: Promise<{ id: string }> };

// DELETE /api/journal/recordings/[id]: delete a recording for good (plan 108). The files go first: if Cloudinary
// does not confirm every part is gone, the row stays, so nothing is left in storage that the app has forgotten.
export async function DELETE(_req: Request, { params }: Params) {
  const { id } = await params;
  const found = await ownerRecording(id);
  if (!found.ok) return found.response;
  try {
    await destroyRecordingFiles(found.recording);
  } catch (e) {
    return errorJson(e instanceof Error ? e.message : "Could not delete the file.", 502);
  }
  const gone = await deleteRecordingRow(found.tenantId, found.userId, id);
  return gone ? json({ ok: true }) : errorJson("Not found", 404);
}

import { z } from "zod";
import { apiContext, errorJson, json } from "@/lib/api";
import { isPlatformOwner } from "@/lib/session";
import { REBUILD_NOTE_MAX, rebuildRowKeys } from "@/lib/rebuild-roadmap";
import { saveRebuildNote } from "@/db/queries/rebuild-notes";

// Save the owner's note on one row of the course rebuild roadmap (/admin/rebuild). Owner-only: the
// roadmap spans every school. Only keys the committed roadmap defines are accepted, so a note cannot
// be parked under an arbitrary string. An empty note clears the row.

const Schema = z.object({
  rowKey: z.string().min(1).max(200),
  note: z.string().max(REBUILD_NOTE_MAX),
});

export async function POST(req: Request) {
  const { session } = await apiContext();
  if (!session) return errorJson("Unauthorized", 401);
  if (!(await isPlatformOwner(session.user.id))) return errorJson("Forbidden", 403);

  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return errorJson("Invalid input", 400);
  if (!rebuildRowKeys().has(parsed.data.rowKey)) return errorJson("Unknown roadmap row", 404);

  const row = await saveRebuildNote({ rowKey: parsed.data.rowKey, note: parsed.data.note, updatedBy: session.user.id });
  return json({ rowKey: parsed.data.rowKey, note: row?.note ?? "", updatedAt: row?.updatedAt.toISOString() ?? null });
}

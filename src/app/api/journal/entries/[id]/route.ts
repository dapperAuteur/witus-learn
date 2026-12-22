import { z } from "zod";
import { apiContext, errorJson, json } from "@/lib/api";
import { deleteJournalEntry, getJournalEntry, updateJournalEntry } from "@/db/queries/tasting-journal";
import { isJournalSubjectId, canUseJournalSubject, cleanPhotoUrl, validateJournalValues } from "@/lib/tasting-journal-entry";
import { journalSubject } from "@/lib/tasters-journal";
import { journalAccess } from "@/lib/tasting-journal-access";
import { listEntryRecordings } from "@/db/queries/tasting-journal-recordings";
import { destroyRecordingFiles } from "@/lib/tasting-recordings-server";

type Params = { params: Promise<{ id: string }> };

const PatchSchema = z.object({
  values: z.record(z.string(), z.unknown()),
  photoUrl: z.string().nullish(),
});

/** The caller's own entry on this school, or null: another school's, another learner's, an unknown id, and a
 *  wine entry before the 21+ confirmation all read as missing (404), never as forbidden. */
async function ownEntry(id: string) {
  const { sdb, session } = await apiContext();
  const access = await journalAccess(sdb.tenant);
  if (!access.enabled) return { error: errorJson("Not found", 404) } as const;
  if (!session) return { error: errorJson("Unauthorized", 401) } as const;
  const entry = await getJournalEntry(sdb.tenantId, session.user.id, id);
  if (!entry || !isJournalSubjectId(entry.subject)) return { error: errorJson("Not found", 404) } as const;
  const subject = journalSubject(entry.subject);
  if (!canUseJournalSubject(subject, access.confirmed21)) return { error: errorJson("Not found", 404) } as const;
  return { sdb, session, entry, subject } as const;
}

// PATCH /api/journal/entries/[id]: replace the entry's answers (its subject never changes).
export async function PATCH(req: Request, { params }: Params) {
  const { id } = await params;
  const found = await ownEntry(id);
  if ("error" in found) return found.error;
  const parsed = PatchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return errorJson("Invalid input", 400);
  const values = validateJournalValues(found.subject, parsed.data.values);
  if (!values.ok) return json({ error: "Invalid input", details: values.errors }, 400);
  const photo = cleanPhotoUrl(parsed.data.photoUrl);
  if (!photo.ok) return json({ error: "Invalid input", details: [photo.error] }, 400);
  const updated = await updateJournalEntry(found.sdb.tenantId, found.session.user.id, id, {
    values: values.values,
    photoUrl: photo.url,
  });
  if (!updated) return errorJson("Not found", 404);
  return json({ id: updated.id });
}

// DELETE /api/journal/entries/[id]: delete the entry for good. An entry with recordings (the owner's, plan 108) has
// its files destroyed first: the database cascade removes the rows but cannot reach Cloudinary, so if a file will not
// go, nothing is deleted and the writer is told to try again.
export async function DELETE(_req: Request, { params }: Params) {
  const { id } = await params;
  const found = await ownEntry(id);
  if ("error" in found) return found.error;
  try {
    for (const recording of await listEntryRecordings(found.sdb.tenantId, found.session.user.id, id)) {
      await destroyRecordingFiles(recording);
    }
  } catch (e) {
    const why = e instanceof Error ? e.message : "a recording's file could not be deleted.";
    return errorJson(`Nothing was deleted: ${why} Try again.`, 502);
  }
  const gone = await deleteJournalEntry(found.sdb.tenantId, found.session.user.id, id);
  return gone ? json({ ok: true }) : errorJson("Not found", 404);
}

import { z } from "zod";
import { apiContext, errorJson, json } from "@/lib/api";
import { createJournalEntry } from "@/db/queries/tasting-journal";
import { journalSubject } from "@/lib/tasters-journal";
import { canUseJournalSubject, cleanPhotoUrl, isJournalSubjectId, validateJournalValues } from "@/lib/tasting-journal-entry";
import { journalAccess } from "@/lib/tasting-journal-access";

// My Tasting Journal (plan 107 section 4): the signed-in learner's own tasting notes on this school. The
// tenant is resolved from the host, the writer from the session; nothing in the body can name either.

const CreateSchema = z.object({
  subject: z.string(),
  values: z.record(z.string(), z.unknown()),
  photoUrl: z.string().nullish(),
});

// POST /api/journal/entries: write a new entry.
export async function POST(req: Request) {
  const { sdb, session } = await apiContext();
  const access = await journalAccess(sdb.tenant);
  if (!access.enabled) return errorJson("Not found", 404);
  if (!session) return errorJson("Unauthorized", 401);
  const parsed = CreateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !isJournalSubjectId(parsed.data.subject)) return errorJson("Invalid input", 400);
  const subject = journalSubject(parsed.data.subject);
  // Wine past the 21+ gate only: an unconfirmed visitor cannot see the page, so the API does not admit it either.
  if (!canUseJournalSubject(subject, access.confirmed21)) return errorJson("Not found", 404);
  const values = validateJournalValues(subject, parsed.data.values);
  if (!values.ok) return json({ error: "Invalid input", details: values.errors }, 400);
  const photo = cleanPhotoUrl(parsed.data.photoUrl);
  if (!photo.ok) return json({ error: "Invalid input", details: [photo.error] }, 400);
  const entry = await createJournalEntry({
    tenantId: sdb.tenantId,
    userId: session.user.id,
    subject: subject.id,
    values: values.values,
    photoUrl: photo.url,
  });
  return json({ id: entry.id }, 201);
}

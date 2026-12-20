import { apiContext, errorJson } from "@/lib/api";
import { listJournalEntries } from "@/db/queries/tasting-journal";
import { JOURNAL_SUBJECTS } from "@/lib/tasters-journal";
import { isJournalSubjectId, visibleJournalSubjects } from "@/lib/tasting-journal-entry";
import { journalAccess } from "@/lib/tasting-journal-access";

// GET /api/journal/export: download every entry the caller may see on this school, as JSON. Learners own
// their notes; this is the machine-readable copy (the print page at /journal/print is the readable one).
export async function GET() {
  const { sdb, session } = await apiContext();
  const access = await journalAccess(sdb.tenant);
  if (!access.enabled) return errorJson("Not found", 404);
  if (!session) return errorJson("Unauthorized", 401);
  const allowed = new Set<string>(visibleJournalSubjects(access.confirmed21).map((s) => s.id));
  const entries = (await listJournalEntries(sdb.tenantId, session.user.id)).filter(
    (e) => isJournalSubjectId(e.subject) && allowed.has(e.subject),
  );
  const payload = {
    _about:
      "Your Tasting Journal export. Each entry has its `subject` (the grid it uses) and `values`, one per box, " +
      "keyed as in `layout`: text is a string, a scale a whole number, a choice the options picked (plus its note), " +
      "and `tastes` an intensity for each basic taste. `photoUrl` is a link to your own photo; we do not host it. " +
      "You own these notes.",
    exportedAt: new Date().toISOString(),
    layout: JOURNAL_SUBJECTS.filter((s) => allowed.has(s.id)).map((s) => ({
      subject: s.id,
      title: s.title,
      course: s.course,
      lesson: s.lesson,
      steps: s.steps.map((st) => ({ key: st.key, label: st.label, fields: st.fields.map((f) => f.key) })),
    })),
    entries: entries.map((e) => ({
      id: e.id,
      subject: e.subject,
      values: e.values,
      photoUrl: e.photoUrl,
      createdAt: e.createdAt,
      updatedAt: e.updatedAt,
    })),
  };
  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": `attachment; filename="tasting-journal.json"`,
    },
  });
}

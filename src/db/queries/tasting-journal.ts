import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { tastingJournalEntries, type TastingJournalEntry } from "@/db/schema/tasting-journal";
import type { JournalSubjectId } from "@/lib/tasters-journal";
import { entrySortDate, type JournalValues } from "@/lib/tasting-journal-entry";

// "My Tasting Journal" (plan 107 section 4). Every query takes the tenant AND the user and filters on both:
// an entry is its writer's alone, on the school it was written on. A read or write by id that misses either
// returns null, which the routes answer with 404, never a redirect (a redirect would say the id exists).

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The writer's entries on this school, newest tasting first (the entry's own date, then when it was written). */
export async function listJournalEntries(tenantId: string, userId: string): Promise<TastingJournalEntry[]> {
  const rows = await db
    .select()
    .from(tastingJournalEntries)
    .where(and(eq(tastingJournalEntries.tenantId, tenantId), eq(tastingJournalEntries.userId, userId)))
    .orderBy(desc(tastingJournalEntries.createdAt));
  return rows.sort((a, b) => entrySortDate(b.values, b.createdAt).localeCompare(entrySortDate(a.values, a.createdAt)));
}

export async function getJournalEntry(tenantId: string, userId: string, id: string): Promise<TastingJournalEntry | null> {
  if (!UUID_RE.test(id)) return null;
  const [row] = await db
    .select()
    .from(tastingJournalEntries)
    .where(
      and(
        eq(tastingJournalEntries.id, id),
        eq(tastingJournalEntries.tenantId, tenantId),
        eq(tastingJournalEntries.userId, userId),
      ),
    )
    .limit(1);
  return row ?? null;
}

export async function createJournalEntry(input: {
  tenantId: string;
  userId: string;
  subject: JournalSubjectId;
  values: JournalValues;
  photoUrl: string | null;
}): Promise<TastingJournalEntry> {
  const [row] = await db.insert(tastingJournalEntries).values(input).returning();
  return row;
}

/** Replace an entry's answers. The subject never changes: a coffee entry stays on the coffee grid. */
export async function updateJournalEntry(
  tenantId: string,
  userId: string,
  id: string,
  patch: { values: JournalValues; photoUrl: string | null },
): Promise<TastingJournalEntry | null> {
  if (!UUID_RE.test(id)) return null;
  const [row] = await db
    .update(tastingJournalEntries)
    .set({ ...patch, updatedAt: new Date() })
    .where(
      and(
        eq(tastingJournalEntries.id, id),
        eq(tastingJournalEntries.tenantId, tenantId),
        eq(tastingJournalEntries.userId, userId),
      ),
    )
    .returning();
  return row ?? null;
}

export async function deleteJournalEntry(tenantId: string, userId: string, id: string): Promise<boolean> {
  if (!UUID_RE.test(id)) return false;
  const rows = await db
    .delete(tastingJournalEntries)
    .where(
      and(
        eq(tastingJournalEntries.id, id),
        eq(tastingJournalEntries.tenantId, tenantId),
        eq(tastingJournalEntries.userId, userId),
      ),
    )
    .returning({ id: tastingJournalEntries.id });
  return rows.length > 0;
}

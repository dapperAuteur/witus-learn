// Course glossary rows for an authored course (rubric D2a). Pure, so the rules are tested without a
// database: every term is unique in the course (the table's unique key is (course, term)), every
// definition is non-empty, and a lesson link names a lesson in the same course. Used by
// seedAuthoredCourse, which upserts the rows by (course, term).

import type { AuthoredCourse } from "../data/authored-course";

export interface GlossaryRow {
  courseId: string;
  lessonId: string | null;
  term: string;
  phonetic: string | null;
  definition: string;
  sortOrder: number;
}

/** Problems with a course's glossary, as sentences; empty when it is sound. */
export function glossaryProblems(course: Pick<AuthoredCourse, "lessons" | "glossary">): string[] {
  const problems: string[] = [];
  const slugs = new Set(course.lessons.map((l) => l.slug));
  const seen = new Set<string>();
  for (const g of course.glossary ?? []) {
    const key = g.term.trim().toLowerCase();
    if (!key) problems.push("a glossary term is empty");
    else if (seen.has(key)) problems.push(`glossary term "${g.term}" appears twice`);
    seen.add(key);
    if (!g.definition.trim()) problems.push(`glossary term "${g.term}" has no definition`);
    if (g.lessonSlug && !slugs.has(g.lessonSlug)) {
      problems.push(`glossary term "${g.term}" links lesson "${g.lessonSlug}", which the course does not have`);
    }
  }
  return problems;
}

/** The rows to write, or a thrown error naming every problem, so a bad glossary never half-seeds. */
export function glossaryRows(
  courseId: string,
  course: Pick<AuthoredCourse, "lessons" | "glossary">,
  lessonIdBySlug: Map<string, string>,
): GlossaryRow[] {
  const problems = glossaryProblems(course);
  if (problems.length) throw new Error(`Glossary problems: ${problems.join("; ")}`);
  return (course.glossary ?? []).map((g, i) => ({
    courseId,
    lessonId: g.lessonSlug ? lessonIdBySlug.get(g.lessonSlug) ?? null : null,
    term: g.term.trim(),
    phonetic: g.phonetic?.trim() || null,
    definition: g.definition.trim(),
    sortOrder: i,
  }));
}

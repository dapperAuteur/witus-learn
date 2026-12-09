import type { AuthoredCourse, AuthoredLesson } from "../data/authored-course";
import { scanText, type AiSourceHit } from "@/lib/no-ai-sources";

// The pure matcher (patterns, scanText, the hit types) moved to src/lib/no-ai-sources.ts on
// 2026-12-09 so the app can run it on a course's lessons; it is re-exported here unchanged, and this
// file keeps what only the catalog check needs: the lesson walkers and the allowlist.
export * from "@/lib/no-ai-sources";

/** Every string a learner can read in a lesson, named so a hit says where it sits. */
export function lessonTexts(lesson: AuthoredLesson): Array<{ field: string; text: string }> {
  const out: Array<{ field: string; text: string }> = [];
  if (lesson.body) out.push({ field: "body", text: lesson.body });
  lesson.quiz?.questions.forEach((q, i) => {
    out.push({ field: `quiz[${i}].prompt`, text: q.prompt });
    q.options.forEach((o, j) => out.push({ field: `quiz[${i}].options[${j}]`, text: o }));
    if (q.explanation) out.push({ field: `quiz[${i}].explanation`, text: q.explanation });
  });
  if (lesson.exercise) {
    if (lesson.exercise.instructions) out.push({ field: "exercise.instructions", text: lesson.exercise.instructions });
    lesson.exercise.items.forEach((it, i) => {
      out.push({ field: `exercise[${i}].prompt`, text: it.prompt });
      if (it.hint) out.push({ field: `exercise[${i}].hint`, text: it.hint });
      if (it.explanation) out.push({ field: `exercise[${i}].explanation`, text: it.explanation });
    });
  }
  lesson.recallContent?.forEach((r, i) => {
    out.push({ field: `recall[${i}].prompt`, text: r.prompt });
    out.push({ field: `recall[${i}].answer`, text: r.answer });
  });
  return out;
}

/** Every hit in a course: its description and every lesson's texts. */
export function scanCourse(slug: string, course: AuthoredCourse): AiSourceHit[] {
  const hits = scanText(course.description ?? "", { course: slug, lesson: "(course)", field: "description" });
  for (const lesson of course.lessons) {
    for (const { field, text } of lessonTexts(lesson)) {
      hits.push(...scanText(text, { course: slug, lesson: lesson.slug, field }));
    }
  }
  return hits;
}

/** A reviewed exception: this exact matched text, in this lesson of this course, with the reason. */
export interface AllowedAiMention {
  course: string;
  lesson: string;
  /** The hit's `match`, exactly. A different phrase in the same lesson is still a violation. */
  match: string;
  reason: string;
}

export function isAllowed(hit: AiSourceHit, allowlist: readonly AllowedAiMention[]): AllowedAiMention | null {
  return allowlist.find((a) => a.course === hit.course && a.lesson === hit.lesson && a.match === hit.match) ?? null;
}

/** Allowlist entries no hit used: fixed content, or a typo in the entry. Either way the entry goes. */
export function staleAllowlist(hits: readonly AiSourceHit[], allowlist: readonly AllowedAiMention[]): AllowedAiMention[] {
  return allowlist.filter((a) => !hits.some((h) => h.course === a.course && h.lesson === a.lesson && h.match === a.match));
}

export function formatHit(h: AiSourceHit): string {
  const where = h.inSources ? "bibliography" : "lesson text";
  const flag = h.protection ? `  (${h.protection}, allowed)` : "";
  return `  ${h.course} / ${h.lesson}  [${h.field}:${h.line}, ${where}]  ${h.pattern}: "${h.match}"${flag}\n      ${h.text.slice(0, 180)}`;
}

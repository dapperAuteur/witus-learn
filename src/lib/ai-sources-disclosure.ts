/**
 * Sources found with AI, and the statement that no AI is cited (BAM, 2026-12-09: "label sources found
 * using ai and communicate that no ai sources were used. make this clear to all users.").
 *
 * Two different things, kept apart on purpose:
 *
 *   1. FINDING a source with AI is allowed and is disclosed. A course built from a sources packet
 *      records how each source was found (the packet's "Found by" line); an entry first found by an AI
 *      search carries the tag `[Found with AI]` at the end of its `## Sources` line. The course's
 *      sources page shows it as a label, and the tag never changes the entry's identity: the
 *      bibliography and the citation registry both drop it before they compare entries, so labeling
 *      an entry later never orphans its verification record.
 *   2. CITING AI is never allowed (the No-AI-sources rule in CLAUDE.md, enforced by
 *      `pnpm check:no-ai-sources`). The sources page runs the SAME matcher on the course's published
 *      lessons when it loads, with the SAME reviewed allowlist, and says "no AI tool is cited" only
 *      when that check passes. The lint covers registered courses at commit time; this covers what is
 *      in the database now, teacher-written lessons included, so the sentence is never a blanket claim.
 *
 * Courses built before December 2026 did not record how each source was found, so an unlabeled entry
 * in an older course may have been found with AI too. The page says so rather than letting the absence
 * of a label read as "found by a person".
 *
 * Pure: no database, no node built-ins.
 */

import { isAllowed, scanText, type AiSourceHit } from "@/lib/no-ai-sources";
import { ALLOWED_AI_MENTIONS } from "@/lib/no-ai-sources-allowlist";

/** The tag as authors write it, at the end of a Sources entry. */
export const FOUND_WITH_AI_TAG = "[Found with AI]";

/** The tag anywhere in an entry, any case, with the space before it. */
const FOUND_WITH_AI_RE = /\s*\[\s*found\s+with\s+ai\s*\]/gi;

/** An entry without its `[Found with AI]` tag, and whether it had one. */
export function stripFoundWithAi(entry: string): { text: string; foundWithAi: boolean } {
  FOUND_WITH_AI_RE.lastIndex = 0;
  const foundWithAi = FOUND_WITH_AI_RE.test(entry);
  FOUND_WITH_AI_RE.lastIndex = 0;
  return { text: foundWithAi ? entry.replace(FOUND_WITH_AI_RE, "").trim() : entry, foundWithAi };
}

export interface AiSourceLessonInput {
  slug: string | null;
  title: string;
  /** 1-based position among the course's published lessons. */
  position: number;
  body: string | null;
}

export interface AiSourceViolation {
  lessonNumber: number;
  lessonTitle: string;
  lessonSlug: string | null;
  /** The matched text, as `pnpm check:no-ai-sources` prints it. */
  match: string;
  /** What the pattern means, in words. */
  what: string;
  inSources: boolean;
}

/**
 * Every place a course's published lessons cite an AI tool or AI output, after the matcher's own
 * protections (quotations, blockquotes, code) and the reviewed allowlist. Empty means the course
 * passes, and the sources page may say so.
 */
export function courseAiSourceViolations(
  courseSlug: string,
  lessons: readonly AiSourceLessonInput[],
): AiSourceViolation[] {
  const out: AiSourceViolation[] = [];
  for (const l of [...lessons].sort((a, b) => a.position - b.position)) {
    if (!l.body) continue;
    const hits: AiSourceHit[] = scanText(l.body, { course: courseSlug, lesson: l.slug ?? "", field: "body" });
    for (const h of hits) {
      if (h.protection || isAllowed(h, ALLOWED_AI_MENTIONS)) continue;
      out.push({
        lessonNumber: l.position,
        lessonTitle: l.title,
        lessonSlug: l.slug,
        match: h.match,
        what: h.what,
        inSources: h.inSources,
      });
    }
  }
  return out;
}

/** The rule in one line, for the course page beside its sources link. */
export const AI_SOURCES_RULE_SHORT =
  "AI tools may help find a source, but no AI tool is ever cited as one. Sources first found with AI are labeled where that was recorded.";

/** The help article that explains both halves. */
export const AI_SOURCES_HELP_SLUG = "sources-found-with-ai";

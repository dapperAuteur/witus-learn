import { describe, expect, it } from "vitest";
import {
  AI_SOURCES_HELP_SLUG,
  FOUND_WITH_AI_TAG,
  courseAiSourceViolations,
  stripFoundWithAi,
} from "@/lib/ai-sources-disclosure";
import { normalizeCitationEntry } from "@/lib/citation-entries";
import { buildCourseBibliography } from "@/lib/course-bibliography";
import { helpArticleBySlug } from "@/lib/help-articles";
import { ALLOWED_AI_MENTIONS } from "@/lib/no-ai-sources-allowlist";
import { scanText } from "@/lib/no-ai-sources";

// BAM, 2026-12-09: "label sources found using ai and communicate that no ai sources were used."
// Finding with AI is labeled; citing AI is never allowed, and the sources page checks it on load.

const ENTRY = "Smith, J. (2020). *A history of coffee*. Example Press. https://example.org/coffee";

describe("the [Found with AI] tag", () => {
  it("comes off an entry wherever it sits, in any case", () => {
    expect(stripFoundWithAi(`${ENTRY} ${FOUND_WITH_AI_TAG}`)).toEqual({ text: ENTRY, foundWithAi: true });
    expect(stripFoundWithAi(`${ENTRY} [found with AI]`)).toEqual({ text: ENTRY, foundWithAi: true });
    expect(stripFoundWithAi(`${ENTRY} Locator: p. 4 [Found with AI]`)).toEqual({
      text: `${ENTRY} Locator: p. 4`,
      foundWithAi: true,
    });
    expect(stripFoundWithAi(ENTRY)).toEqual({ text: ENTRY, foundWithAi: false });
  });

  it("never changes a citation's registry key", () => {
    expect(normalizeCitationEntry(`${ENTRY} [Found with AI]`)).toBe(normalizeCitationEntry(ENTRY));
  });

  it("is never read as citing an AI", () => {
    const body = `Text.\n\n## Sources\n\n- ${ENTRY} [Found with AI]\n`;
    expect(scanText(body, { course: "c", lesson: "l", field: "body" })).toEqual([]);
  });

  it("labels one bibliography entry, merged across lessons, with its locator kept", () => {
    const entries = buildCourseBibliography([
      { slug: "one", title: "One", position: 1, body: `Coffee (Smith, 2020).\n\n## Sources\n\n- ${ENTRY}\n` },
      {
        slug: "two",
        title: "Two",
        position: 2,
        body: `More (Smith, 2020, p. 9).\n\n## Sources\n\n- ${ENTRY} Locator: p. 9 [Found with AI]\n`,
      },
    ]);
    expect(entries).toHaveLength(1);
    expect(entries[0].foundWithAi).toBe(true);
    expect(entries[0].text).toBe(ENTRY);
    expect(entries[0].uses.map((u) => u.lessonNumber)).toEqual([1, 2]);
    expect(entries[0].uses[1].entryLocators).toEqual(["p. 9"]);
  });

  it("leaves an untagged entry unlabeled", () => {
    const [e] = buildCourseBibliography([{ slug: "one", title: "One", position: 1, body: `## Sources\n\n- ${ENTRY}\n` }]);
    expect(e.foundWithAi).toBe(false);
  });
});

describe("the sources page's no-AI check", () => {
  it("finds a citation of an AI-written encyclopedia, with the lesson named", () => {
    const v = courseAiSourceViolations("speedway", [
      {
        slug: "e3",
        title: "Voices in the air",
        position: 3,
        body: "Radio.\n\n## Sources\n\n- Indianapolis 500. (2025). Grokipedia. https://grokipedia.com/page/Indianapolis_500\n",
      },
    ]);
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ lessonNumber: 3, lessonTitle: "Voices in the air", lessonSlug: "e3", inSources: true });
  });

  it("passes quoted examples and a clean course", () => {
    expect(
      courseAiSourceViolations("ai-course", [
        { slug: "l", title: "L", position: 1, body: 'A bad citation looks like "(ChatGPT, 2026)". Do not do this.' },
        { slug: "m", title: "M", position: 2, body: `## Sources\n\n- ${ENTRY} [Found with AI]\n` },
        { slug: null, title: "Empty", position: 3, body: null },
      ]),
    ).toEqual([]);
  });

  it("honors the same reviewed allowlist as the lint", () => {
    const a = ALLOWED_AI_MENTIONS[0];
    expect(a).toBeDefined();
    expect(
      courseAiSourceViolations(a.course, [{ slug: a.lesson, title: "T", position: 1, body: `Materials ${a.match} are disclosed.` }]),
    ).toEqual([]);
    expect(
      courseAiSourceViolations("another-course", [{ slug: a.lesson, title: "T", position: 1, body: `Materials ${a.match} are disclosed.` }]),
    ).toHaveLength(1);
  });

  it("links to a help article that exists", () => {
    expect(helpArticleBySlug(AI_SOURCES_HELP_SLUG)?.title).toMatch(/found with AI/i);
  });
});

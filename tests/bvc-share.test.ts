import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { copyVettingPatch, framedForShare, S1_SHARES, whiteLabelText } from "../scripts/lib/bvc-share";
import { courseViewGate } from "@/lib/vetting";
import type { AuthoredCourse } from "../scripts/data/authored-course";

// The Season 1 share (scripts/seed-bvc-real.ts, scripts/lib/bvc-share.ts). Found 2026-12-08: the
// ElementaryMBA copy of the coffee episode served all 17 lessons to anyone, because its own row had
// `vetted_at` stamped (2026-11-10) while the Better Vice Club original was unvetted, and its lesson
// text still said "this is Better Vice Club". Every test here fails on the seeder as it was.

const share = (slug: string) => S1_SHARES.find((s) => s.slug === slug)!;

// The ElementaryMBA coffee copy as production held it on 2026-12-08 (read-only SELECT that day).
const embaCoffee = {
  isPublished: true,
  visibility: "public",
  vettedAt: new Date("2026-11-10T01:38:43.902Z"),
  allowUnvettedPublic: false,
};
const unvettedOriginal = { vettedAt: null, allowUnvettedPublic: false };
const stranger = { isEditor: false, canSeeUnvetted: false };

describe("copyVettingPatch: a copy is never more open than its original", () => {
  it("closes a vetted copy of an unvetted original", () => {
    expect(courseViewGate({ ...embaCoffee, ...stranger })).toBe("open");
    const patch = copyVettingPatch(unvettedOriginal, embaCoffee);
    expect(patch).toEqual({ vettedAt: null, allowUnvettedPublic: false });
    expect(courseViewGate({ ...embaCoffee, ...patch!, ...stranger })).toBe("coming-soon");
  });

  it("closes the copy when the original cannot be found", () => {
    expect(copyVettingPatch(null, embaCoffee)).toEqual({ vettedAt: null, allowUnvettedPublic: false });
  });

  it("drops 'open while unvetted' on a copy unless the original has it too", () => {
    expect(copyVettingPatch(unvettedOriginal, { vettedAt: null, allowUnvettedPublic: true })).toEqual({
      vettedAt: null,
      allowUnvettedPublic: false,
    });
    expect(copyVettingPatch({ vettedAt: null, allowUnvettedPublic: true }, { vettedAt: null, allowUnvettedPublic: true })).toBeNull();
  });

  it("leaves the copy to its own school once the original is vetted", () => {
    const vetted = { vettedAt: new Date("2026-12-01T00:00:00Z"), allowUnvettedPublic: false };
    expect(copyVettingPatch(vetted, embaCoffee)).toBeNull();
    expect(copyVettingPatch(vetted, { vettedAt: null, allowUnvettedPublic: false })).toBeNull();
  });

  it("never opens anything", () => {
    // An already closed copy of an original that is open while unvetted stays closed.
    expect(copyVettingPatch({ vettedAt: null, allowUnvettedPublic: true }, { vettedAt: null, allowUnvettedPublic: false })).toBeNull();
    expect(copyVettingPatch(unvettedOriginal, { vettedAt: null, allowUnvettedPublic: false })).toBeNull();
  });

  it("is the gate on the instructor's own path too: /teacher/coffee closes exactly like /bam/coffee", () => {
    // The pretty URL is /{instructor-username}/{slug}; the gate reads the row, not the username.
    const closed = { ...embaCoffee, vettedAt: null };
    expect(courseViewGate({ ...closed, ...stranger })).toBe("coming-soon");
    expect(courseViewGate({ ...closed, isEditor: false, canSeeUnvetted: true })).toBe("open");
  });
});

// Lesson text shaped like the real Season 1 CSVs (content/bvc/, gitignored), after cleanLessonMarkdown.
const coffee: AuthoredCourse = {
  title: "BVC: Coffee: The Daily Global Connection",
  description: "Better Vice Club: a cited, audio-first history of Coffee: The Daily Global Connection.",
  lessons: [
    {
      slug: "l2-coffee-and-why-a-cup-is-a-classroom",
      title: "Coffee and Why a Cup Is a Classroom",
      body: [
        "## Welcome",
        "Good morning. This is Anthony McDonald, and this is Better Vice Club. If you just heard the full episode audio, welcome back.",
        "",
        "## Key Takeaways",
        "- Better Vice Club reads one everyday commodity through four lenses: geography, social studies, economics, and English.",
        "- Notes live at https://bettervice.club/notes and in the `BVC` folder.",
        "",
        "> As the club's charter puts it, Better Vice Club is a reading room.",
        "",
        "## Sources",
        "",
        "McDonald, A. (2025). *Better Vice Club, Episode 1* [Audio]. https://bettervice.club/coffee",
        "",
        "International Coffee Organization. (2023). Coffee market report. https://www.ico.org",
      ].join("\n"),
    },
    {
      slug: "quiz-16",
      title: "Knowledge Check",
      quiz: {
        questions: [
          {
            prompt: "Why does Better Vice Club read one commodity through four lenses?",
            options: ["To see the whole system", "Better Vice Club only teaches economics"],
            correctIndex: 0,
            explanation:
              "Better Vice Club was never only about coffee.\n\nReference: McDonald, A. (2025). Better Vice Club, Episode 1.",
          },
        ],
      },
    },
    {
      slug: "assignment",
      title: "Assignment",
      body: "# BVC E01 Assignment: Episode 1: Coffee\n\n_Better Vice Club_\n\nThat is the whole point of Better Vice Club's method.",
    },
  ],
};

describe("framedForShare: a white-label copy does not name the club", () => {
  const { course, report } = framedForShare(coffee, share("elementary-mba"));
  const [welcome, quiz, assignment] = course.lessons;

  it("drops the title prefix and the description's opening, as before", () => {
    expect(course.title).toBe("Coffee: The Daily Global Connection");
    expect(course.description).toBe("A cited, audio-first history of Coffee: The Daily Global Connection.");
  });

  it("replaces the club's name in the lesson prose with the collection's name", () => {
    expect(welcome.body).toContain("This is Anthony McDonald, and this is Origin Stories. If you just heard");
    expect(welcome.body).toContain("- Origin Stories reads one everyday commodity through four lenses");
    expect(assignment.body).toContain("# Origin Stories E01 Assignment: Episode 1: Coffee");
    expect(assignment.body).toContain("_Origin Stories_");
    expect(assignment.body).toContain("That is the whole point of Origin Stories' method.");
  });

  it("leaves every citation, quotation, code span and link exactly as written", () => {
    expect(welcome.body).toContain("McDonald, A. (2025). *Better Vice Club, Episode 1* [Audio]. https://bettervice.club/coffee");
    expect(welcome.body).toContain("International Coffee Organization. (2023). Coffee market report. https://www.ico.org");
    expect(welcome.body).toContain("> As the club's charter puts it, Better Vice Club is a reading room.");
    expect(welcome.body).toContain("https://bettervice.club/notes");
    expect(welcome.body).toContain("in the `BVC` folder");
  });

  it("no club name is left in the prose outside those protected spans", () => {
    const prose = welcome.body!.split("## Sources")[0].split("\n").filter((l) => !l.startsWith(">"));
    const unprotected = prose.join("\n").replace(/`[^`]*`|https?:\/\/\S+/g, "");
    expect(unprotected).not.toMatch(/Better Vice Club|\bBVC\b/);
    expect(assignment.body).not.toMatch(/Better Vice Club|\bBVC\b/);
  });

  it("rewrites quiz options and explanations but never the prompt or the folded reference", () => {
    const q = quiz.quiz!.questions[0];
    expect(q.prompt).toBe("Why does Better Vice Club read one commodity through four lenses?");
    expect(q.options[1]).toBe("Origin Stories only teaches economics");
    expect(q.explanation).toBe(
      "Origin Stories was never only about coffee.\n\nReference: McDonald, A. (2025). Better Vice Club, Episode 1.",
    );
  });

  it("reports what it left in place, per lesson", () => {
    expect(report.protectedHits).toEqual([
      // Sources entry (name + domain), the blockquote, the notes URL, the code span.
      { lessonSlug: "l2-coffee-and-why-a-cup-is-a-classroom", count: 5 },
      // The prompt and the Reference line.
      { lessonSlug: "quiz-16", count: 2 },
    ]);
  });

  it("Learn.WitUS keeps the club's name untouched", () => {
    expect(framedForShare(coffee, share("learn-witus")).course).toBe(coffee);
  });
});

describe("whiteLabelText edge cases", () => {
  it("ends a citation section at the next heading of its level", () => {
    const text = "## Sources\nBetter Vice Club (2025).\n\n## Next\nBetter Vice Club again.";
    expect(whiteLabelText(text, "Origin Stories").text).toBe(
      "## Sources\nBetter Vice Club (2025).\n\n## Next\nOrigin Stories again.",
    );
  });

  it("leaves fenced code alone", () => {
    const text = "```\nBetter Vice Club\n```\nBetter Vice Club";
    expect(whiteLabelText(text, "Origin Stories").text).toBe("```\nBetter Vice Club\n```\nOrigin Stories");
  });

  it("does not touch words that only contain the letters BVC", () => {
    expect(whiteLabelText("ABVCD and BVC-1", "Origin Stories").text).toBe("ABVCD and Origin Stories-1");
  });
});

describe("the seeder uses both rules", () => {
  const src = readFileSync("scripts/seed-bvc-real.ts", "utf-8");
  it("frames every share through framedForShare and closes copies with copyVettingPatch", () => {
    expect(src).toMatch(/framedForShare\(o\.course, share\)/);
    expect(src).toMatch(/copyVettingPatch\(vetting\.get\(c\.reg\.slug\) \?\? null, copy\)/);
    expect(src).toMatch(/for \(const share of S1_SHARES\)/);
  });

  it("never stamps vetted_at or opens a course itself", () => {
    expect(src).not.toMatch(/vettedAt:\s*new Date/);
    expect(src).not.toMatch(/allowUnvettedPublic:\s*true/);
    expect(src).not.toMatch(/visibility:\s*"public"/);
  });
});

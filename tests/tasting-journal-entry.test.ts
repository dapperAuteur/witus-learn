import { describe, expect, it } from "vitest";
import { ENTRY_FOOTER, ENTRY_HEADER, JOURNAL_SUBJECTS, journalSubject } from "@/lib/tasters-journal";
import {
  CHARS_PER_LINE,
  canUseJournalSubject,
  cleanPhotoUrl,
  entryFields,
  entryHeadline,
  entryScore,
  entrySortDate,
  formatJournalValue,
  journalEnabled,
  validateJournalValues,
  visibleJournalSubjects,
} from "@/lib/tasting-journal-entry";

// My Tasting Journal in the app (plan 107 section 4): an entry holds only the boxes its subject's layout has,
// in the shape each box asks for, so the app and the printable ebook never disagree about what an entry is.

const coffee = journalSubject("coffee");
const wine = journalSubject("wine");
const anything = journalSubject("anything");

describe("where the journal shows", () => {
  it("is off unless a school turns it on", () => {
    expect(journalEnabled(undefined)).toBe(false);
    expect(journalEnabled({})).toBe(false);
    expect(journalEnabled({ tastersJournal: false })).toBe(false);
    expect(journalEnabled({ tastersJournal: true })).toBe(true);
  });

  it("shows Wine only to a visitor who has confirmed 21 (BAM, 2026-12-18)", () => {
    expect(visibleJournalSubjects(false).map((s) => s.id)).toEqual(["anything", "coffee", "chocolate"]);
    expect(visibleJournalSubjects(true).map((s) => s.id)).toEqual(["anything", "coffee", "chocolate", "wine"]);
    expect(canUseJournalSubject(wine, false)).toBe(false);
    expect(canUseJournalSubject(coffee, false)).toBe(true);
  });
});

describe("an entry's boxes", () => {
  it("are keyed uniquely on every subject, header and footer included, because an entry stores one value per key", () => {
    for (const s of JOURNAL_SUBJECTS) {
      const keys = entryFields(s).map((f) => f.key);
      expect(new Set(keys).size, s.id).toBe(keys.length);
      expect(keys.slice(0, ENTRY_HEADER.length)).toEqual(ENTRY_HEADER.map((f) => f.key));
      expect(keys.slice(-ENTRY_FOOTER.length)).toEqual(ENTRY_FOOTER.map((f) => f.key));
    }
  });
});

describe("validateJournalValues", () => {
  it("accepts a filled coffee entry and keeps each answer in its shape", () => {
    const r = validateJournalValues(coffee, {
      date: "2026-12-18",
      product: "  Huila washed  ",
      flavor: "Red apple, then caramel",
      mouthfeel: { picked: ["Smooth"], text: "medium" },
      mainTastes: { picked: ["Sweet", "Sour"] },
      quality: 7,
      buyAgain: { picked: ["Maybe"] },
    });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.values.product).toBe("Huila washed");
    expect(r.values.quality).toBe(7);
    expect(r.values.buyAgain).toEqual({ picked: ["Maybe"] });
  });

  it("keeps a choice's options in the layout's order, whatever order they were tapped in", () => {
    const field = coffee.steps.flatMap((s) => s.fields).find((f) => f.key === "mainTastes");
    expect(field?.kind).toBe("choice");
    if (field?.kind !== "choice") return;
    const tapped = [...field.options].reverse().slice(0, 2);
    const r = validateJournalValues(coffee, { mainTastes: { picked: tapped } });
    expect(r.ok && r.values.mainTastes).toEqual({ picked: field.options.filter((o) => tapped.includes(o)) });
  });

  it("drops empty answers, so a half-filled entry saves", () => {
    const r = validateJournalValues(anything, { look: "  ", sniff: "", liking: null, tastes: { sweet: "" } });
    expect(r).toEqual({ ok: true, values: {} });
  });

  it("refuses a key the subject's page does not have, rather than losing it quietly", () => {
    const r = validateJournalValues(anything, { quality: 5 });
    expect(r.ok).toBe(false);
  });

  it("refuses answers outside a box's shape", () => {
    const bad = (subject: typeof coffee, values: Record<string, unknown>) => validateJournalValues(subject, values).ok;
    expect(bad(coffee, { quality: 10 })).toBe(false);
    expect(bad(coffee, { quality: 6.5 })).toBe(false);
    expect(bad(anything, { liking: 0 })).toBe(false);
    expect(bad(anything, { tastes: { sweet: 6 } })).toBe(false);
    expect(bad(anything, { tastes: { spicy: 2 } })).toBe(false);
    expect(bad(coffee, { mainTastes: { picked: ["Spicy"] } })).toBe(false);
    expect(bad(coffee, { buyAgain: { picked: ["Yes", "No"] } })).toBe(false);
    expect(bad(coffee, { buyAgain: { picked: ["Yes"], text: "a note" } })).toBe(false);
    expect(bad(coffee, { date: "December 18" })).toBe(false);
    expect(bad(coffee, { product: "x".repeat(CHARS_PER_LINE + 1) })).toBe(false);
    expect(bad(coffee, { flavor: "x".repeat(CHARS_PER_LINE * 2) })).toBe(true);
    expect(validateJournalValues(coffee, null).ok).toBe(false);
    expect(validateJournalValues(coffee, []).ok).toBe(false);
  });

  it("accepts the wine grid's choice-with-a-note boxes", () => {
    const r = validateJournalValues(wine, { finish: { picked: ["Long"], text: "12" }, liking: 6 });
    expect(r.ok).toBe(true);
  });
});

describe("photo links", () => {
  it("take https only, and nothing that is not a web address", () => {
    expect(cleanPhotoUrl("")).toEqual({ ok: true, url: null });
    expect(cleanPhotoUrl(null)).toEqual({ ok: true, url: null });
    expect(cleanPhotoUrl("https://example.com/cup.jpg")).toEqual({ ok: true, url: "https://example.com/cup.jpg" });
    expect(cleanPhotoUrl("http://example.com/cup.jpg").ok).toBe(false);
    expect(cleanPhotoUrl("javascript:alert(1)").ok).toBe(false);
    expect(cleanPhotoUrl("not a link").ok).toBe(false);
  });
});

describe("reading an entry back", () => {
  it("closes on the subject's score: coffee's impression of quality with its words, the others' liking", () => {
    expect(entryScore(coffee, { quality: 9 })).toBe("9 of 9 (extremely high)");
    expect(entryScore(coffee, { quality: 6 })).toBe("6 of 9");
    expect(entryScore(anything, { liking: 4 })).toBe("4 of 9");
    expect(entryScore(wine, {})).toBe("");
  });

  it("formats choices and tastes as a line of text", () => {
    const tastes = anything.steps.flatMap((s) => s.fields).find((f) => f.kind === "tastes")!;
    expect(formatJournalValue(tastes, { sour: 2, sweet: 3 })).toBe("sweet 3, sour 2");
    const finish = wine.steps.flatMap((s) => s.fields).find((f) => f.key === "finish")!;
    expect(formatJournalValue(finish, { picked: ["Long"], text: "12" })).toBe("Long; Seconds: 12");
  });

  it("heads an entry with its product and maker, and sorts it by its own date", () => {
    expect(entryHeadline({ product: "Dark 70%", maker: "A maker" })).toBe("Dark 70%, A maker");
    expect(entryHeadline({})).toBe("Untitled tasting");
    const written = new Date("2026-12-18T10:00:00Z");
    expect(entrySortDate({ date: "2026-11-02" }, written)).toBe("2026-11-02");
    expect(entrySortDate({}, written)).toBe("2026-12-18");
  });
});

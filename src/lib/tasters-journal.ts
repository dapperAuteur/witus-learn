// The Taster's Journal: what one entry records, for each subject, in order (plan 107 section 4). PURE: no db,
// no env, no React.
//
// ONE LAYOUT, THREE OUTPUTS. This module is the layout's single definition. The printable ebook
// (scripts/build-tasters-journal.ts) prints these fields as blank boxes; the in-app journal (/journal,
// src/components/tasting-journal/entry-form.tsx) renders the same fields as inputs; the branded book is the
// ebook's PDF, printed. A learner who starts in the book and moves to the app finds the same boxes in the same
// order.
//
// THE JOURNAL TEACHES NOTHING THE COURSES DO NOT. Every grid below is copied from the lesson named on its
// subject, in that lesson's order and words, as the lesson stood on 2026-12-17. When a lesson's grid
// changes, change its subject here and rebuild the ebook. The four subjects are BAM's (2026-12-17, plan 107
// questions 7 and 10): Coffee, Chocolate, Wine past the 21+ gate, and "anything else" on How to Taste
// Anything's seven-step grid.

export type JournalSubjectId = "anything" | "coffee" | "chocolate" | "wine";

/** One box on an entry. `kind` decides how it prints and, later, which input it becomes. */
export type JournalField =
  | { kind: "text"; key: string; label: string; lines: number }
  | { kind: "choice"; key: string; label: string; options: readonly string[]; multiple?: boolean; withText?: string }
  | { kind: "scale"; key: string; label: string; min: number; max: number; anchors?: Readonly<Record<number, string>> }
  | { kind: "tastes"; key: string; label: string; max: number };

/** One step of a subject's grid: what the lesson says to notice, and the boxes it fills. */
export interface JournalStep {
  key: string;
  label: string;
  /** What to notice, in the lesson's words. Printed on the grid page and in small type on each entry. */
  notice: string;
  fields: readonly JournalField[];
}

export interface JournalSubject {
  id: JournalSubjectId;
  /** The name on the journal's tabs and page headers. */
  title: string;
  /** Where the grid comes from: the course and lesson that teach it. */
  course: { slug: string; title: string };
  lesson: { slug: string; title: string };
  /** Alcohol: shown only past the course's age gate, and printed in a separate insert. */
  minAge?: 21;
  /** One line under the grid page's title, saying how the grid is meant to be used. */
  intro: string;
  steps: readonly JournalStep[];
}

const FIVE_TASTES = ["sweet", "sour", "bitter", "salty", "umami"] as const;

/** The 1-to-9 liking score How to Taste Anything uses, kept apart from description (lessons 9 and 10). */
export const LIKING: JournalField = {
  kind: "scale",
  key: "liking",
  label: "How much I like it, separately",
  min: 1,
  max: 9,
};

/** The boxes every entry opens with, whatever the subject. */
export const ENTRY_HEADER: readonly JournalField[] = [
  { kind: "text", key: "date", label: "Date", lines: 1 },
  { kind: "text", key: "place", label: "Place", lines: 1 },
  { kind: "text", key: "product", label: "Product", lines: 1 },
  { kind: "text", key: "maker", label: "Maker", lines: 1 },
  { kind: "text", key: "origin", label: "Origin", lines: 1 },
  { kind: "text", key: "price", label: "Price paid", lines: 1 },
  { kind: "text", key: "flight", label: "Course and flight", lines: 1 },
  { kind: "text", key: "code", label: "Sample code", lines: 1 },
];

/** The boxes every entry closes with. The photo is the app's; the book gives a box for a label or a sketch. */
export const ENTRY_FOOTER: readonly JournalField[] = [
  { kind: "choice", key: "buyAgain", label: "Would I buy it again?", options: ["Yes", "No", "Maybe"] },
  { kind: "text", key: "notes", label: "Anything else", lines: 2 },
];

export const JOURNAL_SUBJECTS: readonly JournalSubject[] = [
  {
    id: "anything",
    title: "Anything else",
    course: { slug: "bvc-taster-how-to-taste", title: "BVC Taster: How to Taste Anything" },
    lesson: { slug: "taste-grid-note-and-triangle", title: "10 · The grid for anything, the written note, and the triangle test" },
    intro:
      "Taste in the same order every time, so nothing gets skipped. Honey, apples, olive oil, bread: anything a Taster course does not cover goes here.",
    steps: [
      {
        key: "look",
        label: "Look",
        notice: "Color and clarity. Note them, then set them aside: they set expectations.",
        fields: [{ kind: "text", key: "look", label: "Color and clarity", lines: 1 }],
      },
      {
        key: "sniff",
        label: "Sniff",
        notice: "Smell through the nose. A broad word first, then narrower only with a reference.",
        fields: [{ kind: "text", key: "sniff", label: "Broad word, then narrower", lines: 2 }],
      },
      {
        key: "taste",
        label: "Taste",
        notice: "The five basic tastes, each with an intensity from 0 to 5.",
        fields: [{ kind: "tastes", key: "tastes", label: "Intensity, 0 to 5", max: 5 }],
      },
      {
        key: "breatheOut",
        label: "Breathe out",
        notice: "Smell from inside the mouth: what arrives when you breathe out with the sample in your mouth.",
        fields: [{ kind: "text", key: "breatheOut", label: "What arrives", lines: 2 }],
      },
      {
        key: "feel",
        label: "Feel",
        notice: "Touch: astringency, and weight in the mouth.",
        fields: [{ kind: "text", key: "feel", label: "Astringency and weight", lines: 1 }],
      },
      {
        key: "finish",
        label: "Finish",
        notice: "What stays after you swallow or spit, and for how long.",
        fields: [{ kind: "text", key: "finish", label: "What stays, and how many seconds", lines: 1 }],
      },
      {
        key: "conclude",
        label: "Conclude",
        notice: "One sentence of description. Then, separately, how much you like it.",
        fields: [{ kind: "text", key: "description", label: "One sentence of description", lines: 2 }, LIKING],
      },
    ],
  },
  {
    id: "coffee",
    title: "Coffee",
    course: { slug: "bvc-taster-coffee", title: "BVC Taster: Coffee" },
    lesson: { slug: "coffee-scoring-the-cup", title: "6 · Describing and judging a cup, and telling bitter from astringent" },
    intro:
      "Describe first, on the sections of the SCA's descriptive form. Judge second, with one impression of quality from 1 to 9.",
    steps: [
      {
        key: "fragrance",
        label: "Fragrance",
        notice: "The smell of the dry grounds.",
        fields: [{ kind: "text", key: "fragrance", label: "Intensity, and what you smell", lines: 1 }],
      },
      {
        key: "aroma",
        label: "Aroma",
        notice: "The smell of the brew, right after brewing and while the crust is broken.",
        fields: [{ kind: "text", key: "aroma", label: "Intensity, and what you smell", lines: 1 }],
      },
      {
        key: "flavor",
        label: "Flavor",
        notice: "Taste plus the smell that reaches you from inside the mouth. Broad group first, then narrower.",
        fields: [{ kind: "text", key: "flavor", label: "Intensity; broad group, then narrower", lines: 2 }],
      },
      {
        key: "aftertaste",
        label: "Aftertaste",
        notice: "What stays after the coffee is gone, and for how long.",
        fields: [{ kind: "text", key: "aftertaste", label: "Intensity, what stays, how long", lines: 1 }],
      },
      {
        key: "acidity",
        label: "Acidity",
        notice: "The taste structured around the brew's sourness.",
        fields: [{ kind: "text", key: "acidity", label: "Intensity, and what it is like", lines: 1 }],
      },
      {
        key: "sweetness",
        label: "Sweetness",
        notice: "Sweetness you taste, or smell from inside the mouth.",
        fields: [{ kind: "text", key: "sweetness", label: "Intensity", lines: 1 }],
      },
      {
        key: "mouthfeel",
        label: "Mouthfeel",
        notice: "The feel of the brew, astringency (mouth-drying) included.",
        fields: [
          {
            kind: "choice",
            key: "mouthfeel",
            label: "Tick what you feel",
            options: ["Metallic", "Rough", "Oily", "Smooth", "Mouth-drying"],
            multiple: true,
            withText: "Intensity",
          },
        ],
      },
      {
        key: "mainTastes",
        label: "Two main tastes",
        notice: "The two you notice most among salty, sour, sweet, bitter and umami.",
        fields: [
          {
            kind: "choice",
            key: "mainTastes",
            label: "Tick two",
            options: ["Salty", "Sour", "Sweet", "Bitter", "Umami"],
            multiple: true,
          },
        ],
      },
      {
        key: "judge",
        label: "Then the judgment",
        notice: "Your impression of quality, kept apart from the description above.",
        fields: [
          { kind: "text", key: "description", label: "One sentence of description", lines: 2 },
          {
            kind: "scale",
            key: "quality",
            label: "Impression of quality",
            min: 1,
            max: 9,
            anchors: { 1: "extremely low", 5: "neither high nor low", 9: "extremely high" },
          },
        ],
      },
    ],
  },
  {
    id: "chocolate",
    title: "Chocolate",
    course: { slug: "bvc-taster-chocolate", title: "BVC Taster: Chocolate" },
    lesson: { slug: "choc-the-grid", title: "3 · The grid: appearance, snap, aroma, melt, flavor, finish" },
    intro:
      "Six stages, in order, from the least suggestible evidence to the most. Write down every time whether the bar got better or worse as it melted.",
    steps: [
      {
        key: "appearance",
        label: "Appearance",
        notice: "The surface: glossy and even, or dull, streaked, grayish or white-filmed. Color reports roast, origin and processing, not quality.",
        fields: [{ kind: "text", key: "appearance", label: "Surface and color", lines: 1 }],
      },
      {
        key: "snap",
        label: "Snap",
        notice: "Break a piece near your ear: a clean, sharp crack, a dull thud, or a bend. Milk chocolate is not expected to snap like dark.",
        fields: [{ kind: "choice", key: "snap", label: "The break", options: ["Clean crack", "Dull thud", "Bend"] }],
      },
      {
        key: "aroma",
        label: "Aroma",
        notice: "Smell the broken edge, after warming the piece in your fingers.",
        fields: [
          {
            kind: "choice",
            key: "aromaFrom",
            label: "From",
            options: ["The bean and its fermentation", "The maker's process", "Age or damage"],
            multiple: true,
          },
          { kind: "text", key: "aroma", label: "What you smell", lines: 1 },
        ],
      },
      {
        key: "melt",
        label: "Melt",
        notice: "On the tongue, pressed to the roof of the mouth, not chewed. The speed, and the texture as it goes.",
        fields: [
          {
            kind: "choice",
            key: "meltTexture",
            label: "Texture",
            options: ["Creamy", "Waxy", "Greasy", "Gritty", "Clean"],
            multiple: true,
            withText: "Speed",
          },
        ],
      },
      {
        key: "structure",
        label: "Flavor and structure",
        notice: "As it melts: bitterness, astringency, acidity and sweetness, and only then flavor, broad to specific.",
        fields: [
          { kind: "text", key: "bitterness", label: "Bitterness", lines: 1 },
          { kind: "text", key: "astringency", label: "Astringency", lines: 1 },
          { kind: "text", key: "acidity", label: "Acidity", lines: 1 },
          { kind: "text", key: "sweetness", label: "Sweetness", lines: 1 },
          { kind: "text", key: "flavor", label: "Flavor, broad to specific", lines: 1 },
        ],
      },
      {
        key: "finish",
        label: "Finish",
        notice: "Wait. Note what lingers, and for how long.",
        fields: [
          { kind: "text", key: "finish", label: "What lingers, and how long", lines: 1 },
          { kind: "choice", key: "asItMelted", label: "As it melted, it got", options: ["Better", "Worse", "Neither"] },
        ],
      },
      {
        key: "conclude",
        label: "Conclude",
        notice: "One sentence of description. Then, separately, how much you like it.",
        fields: [{ kind: "text", key: "description", label: "One sentence of description", lines: 2 }, LIKING],
      },
    ],
  },
  {
    id: "wine",
    title: "Wine",
    minAge: 21,
    course: { slug: "bvc-taster-wine", title: "BVC Taster: Wine" },
    lesson: { slug: "somm-the-grid", title: "5 · The four-stage grid" },
    intro:
      "Sight, nose, palate, conclusion, in the same order every time. Every score has to be defensible by pointing at a sensation.",
    steps: [
      {
        key: "sight",
        label: "Sight",
        notice: "Clear or hazy, pale to deep, the actual color word, the rim.",
        fields: [{ kind: "text", key: "sight", label: "Clarity, depth, color, rim", lines: 1 }],
      },
      {
        key: "nose",
        label: "Nose",
        notice: "Clean or faulty, intensity, then three to five aromas in your own words.",
        fields: [{ kind: "text", key: "nose", label: "Clean or faulty, intensity, aromas", lines: 2 }],
      },
      {
        key: "sweetness",
        label: "Sweetness",
        notice: "Tip of the tongue, the first impression, before anything else registers.",
        fields: [{ kind: "choice", key: "sweetness", label: "Sweetness", options: ["Dry", "Off dry", "Medium", "Sweet"] }],
      },
      {
        key: "acidity",
        label: "Acidity",
        notice: "Felt at the sides of the tongue and under the jaw; it makes you salivate.",
        fields: [
          {
            kind: "choice",
            key: "acidity",
            label: "Acidity",
            options: ["Low", "Medium minus", "Medium", "Medium plus", "High"],
          },
        ],
      },
      {
        key: "tannin",
        label: "Tannin",
        notice: "A texture, not a taste: the gums go dry and grippy.",
        fields: [
          {
            kind: "choice",
            key: "tannin",
            label: "Tannin",
            options: ["Low", "Medium", "High"],
            withText: "Texture word (fine, chalky, grippy, coarse)",
          },
        ],
      },
      {
        key: "alcohol",
        label: "Alcohol",
        notice: "Warmth down the throat and across the chest.",
        fields: [
          {
            kind: "choice",
            key: "alcohol",
            label: "Alcohol",
            options: ["Low", "Medium", "High"],
            withText: "Stated percentage",
          },
        ],
      },
      {
        key: "body",
        label: "Body",
        notice: "Weight on the middle of the tongue.",
        fields: [{ kind: "choice", key: "body", label: "Body", options: ["Light", "Medium", "Full"] }],
      },
      {
        key: "finish",
        label: "Finish",
        notice: "Count the seconds after you swallow or spit until the taste actually stops.",
        fields: [
          {
            kind: "choice",
            key: "finish",
            label: "Finish",
            options: ["Short", "Medium", "Long"],
            withText: "Seconds",
          },
        ],
      },
      {
        key: "conclusion",
        label: "Conclusion",
        notice: "What it is, how good it is, whether it is ready, and why. Quality is not preference: say both.",
        fields: [{ kind: "text", key: "conclusion", label: "What it is, how good, ready or not, and why", lines: 3 }, LIKING],
      },
    ],
  },
];

export function journalSubject(id: JournalSubjectId): JournalSubject {
  const s = JOURNAL_SUBJECTS.find((x) => x.id === id);
  if (!s) throw new Error(`No journal subject ${id}`);
  return s;
}

/** The subjects a reader of this age may see. Wine needs 21; an unknown age sees none of the gated ones. */
export function journalSubjectsFor(age: number | null): JournalSubject[] {
  return JOURNAL_SUBJECTS.filter((s) => s.minAge == null || (age != null && age >= s.minAge));
}

/** Every label and line of guidance, for the checks that keep the journal's copy clean. */
export function journalText(): string[] {
  const out: string[] = [];
  const field = (f: JournalField) => {
    out.push(f.label);
    if (f.kind === "choice") out.push(...f.options, ...(f.withText ? [f.withText] : []));
    if (f.kind === "scale" && f.anchors) out.push(...Object.values(f.anchors));
  };
  for (const s of JOURNAL_SUBJECTS) {
    out.push(s.title, s.intro, s.course.title, s.lesson.title);
    for (const st of s.steps) {
      out.push(st.label, st.notice);
      st.fields.forEach(field);
    }
  }
  [...ENTRY_HEADER, ...ENTRY_FOOTER].forEach(field);
  return out;
}

export { FIVE_TASTES };

// The language courses seeded on Learn.WitUS by scripts/seed-languages.ts. All four are authored, tracked
// course modules; the gitignored content/language/ CSVs only feed each course's glossary (and the
// fallback for a language with no authored course). Shared with `pnpm seed status` (plans/106).

import type { AuthoredCourse } from "../data/authored-course";
import { SPANISH_COURSE } from "../data/spanish-course";
import { FRENCH_COURSE } from "../data/french-course";
import { PORTUGUESE_COURSE } from "../data/portuguese-course";
import { ITALIAN_COURSE } from "../data/italian-course";

export interface Lang {
  name: string;
  slug: string;
  /** Verb list for the glossary (optional — authored courses don't require it). */
  verbsFile?: string;
  /** Story sentences for CSV-chunked courses (optional — unused when `authored`). */
  sentencesFile?: string;
  /** Column index of the target language (the other column is English). The
   *  files differ: Spanish is [target, English]; French is [English, target]. */
  target: 0 | 1;
  /** Authored tense-progressive lessons; when set, used instead of CSV chunking. */
  authored?: AuthoredCourse;
}

// West African languages (Ewe/Twi/Igbo) and remaining content land here next.
// Author a tense-progressive course (like Spanish) per language. The Romance
// four are authored; verbsFile (glossary) is optional, sentencesFile only matters
// for any CSV-chunked language.
export const LANGUAGES: Lang[] = [
  { name: "Spanish", slug: "spanish", verbsFile: "spanishVerbs.csv", sentencesFile: "spanishSentences.csv", target: 0, authored: SPANISH_COURSE },
  { name: "French", slug: "french", verbsFile: "frenchVerbs.csv", sentencesFile: "frenchSentences.csv", target: 1, authored: FRENCH_COURSE },
  { name: "Portuguese", slug: "portuguese", target: 1, authored: PORTUGUESE_COURSE },
  { name: "Italian", slug: "italian", target: 1, authored: ITALIAN_COURSE },
];

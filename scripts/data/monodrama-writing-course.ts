// Authored "Monodrama I: Writing the Solo Piece" (STORY-PER1), the first course on the Performed track of the
// Storytelling series (docs/storytelling-curriculum.md). Rebuilt from sources forward in December 2026; the
// August 2026 edition is in git history.
//
// Brief: plans/future-courses/storytelling/storytelling/2026-12-26-monodrama-writing-rebuild-brief.md (approved
// by BAM 2026-12-26, task 492: "492 approved, yes to all, start the build"; all seven questions yes).
// Sources packet: plans/sources-packets/monodrama-writing.md (entries 1 to 26 approved by BAM 2026-12-26, task 489:
// "489 approved, yes to all, shape B"; entries 27 to 30, the careers sources, added during writing and awaiting
// his answer in task 494, so the careers section in lesson 16 is not written yet and the course stays in draft).
// Build notes: plans/sources-packets/_monodrama-writing-build-notes.md.
// Research tier: 1 (craft and theater history; no health, law or money claims).
// Audience (brief question 1): grades 11 and 12 in English and theater electives, and adults.
//
// Read-through (rubric D4): Claude read every lesson, the drill and the capstone as a learner would while building,
// 2026-12-26. The four quiz banks (monodrama-writing-quiz-*.ts, 375 questions) were written the same day against the
// lesson text, checked by every integrity guard, then checked item by item against the lessons by two separate read-only
// passes: every key correct; 27 option and explanation fixes applied (no prompt, option order or key changed). BAM's read of the PDF
// reading copy (`pnpm export:pdf monodrama-writing`) is task 495, then his reviewer's, through Share for feedback
// (brief question 6). Not yet read by BAM.
//
// WHY THIS COURSE IS FIRST. One performer, no scene partner, nothing to hide behind. Every one of the series' six
// terms is exposed in a monodrama, which makes it the series' first teaching instrument rather than a niche form.
// That is the course's own argument and lesson 1 says so; nothing below presents it as a finding.
//
// THE SIX TERMS ARE FIXED IN docs/storytelling-curriculum.md AND THIS COURSE MAY NOT INVENT SYNONYMS: the change,
// the owner, want and obstacle, withholding, scene and summary, the turn. Theater's own words (reversal,
// recognition, reveal) are named and mapped onto the six.
//
// Sourcing discipline (the load-bearing part of this file):
//   * Every production fact (who, where, when, how long) comes from the producer's own record or from scholarship:
//     the Royal Court Living Archive, Concord Theatricals' licensing pages, Playwrights Horizons, the State Theatre
//     Company South Australia's access guide, Paines Plough, the Christian Science Monitor (1992), the NEH, Elam (2012).
//   * No play text in copyright is quoted (packet decision 6). The five modern plays are described from their records.
//     Ball is cited by chapter title only (no page of the book was read). Brook is quoted for his first sentence only,
//     as his publisher prints it; the old paraphrase of his second sentence is gone.
//   * Two complete public-domain texts carry the close reading: Strindberg's The Stronger (the Olands' 1912
//     translation; printed pages from the scan, words matched against Gutenberg #8499 on 2026-12-26) and Browning's
//     My Last Duchess (RPO, line numbers; re-read 2026-12-26). The Stronger's dashes are never quoted across, so its
//     printed punctuation is never altered.
//   * Held out on purpose (research checks in src/lib/research-checks.ts): the DAY of Every Brilliant Thing's first
//     performance (lessons say "Ludlow Fringe, 2013"); the day of Not I's 1972 premiere (lessons say "1972"); the
//     year of Butcher's first edition (the citation omits it); the first-production year of The Stronger (none given).
//   * The runtimes in lesson 12 are each producer's figure as its page gave it on 2026-12-25 (rubric D11); the
//     course draws no rule from them (packet decision 8).
//   * Charlotte von Mahlsdorf is named with she and her and described by what the sources record (decision 11).
//   * Every lesson that discusses Every Brilliant Thing carries a content note (decision 12) linking /support.
//   * Lesson 7 borrows the Oral History Association's rules and says it borrows them (decision 9); no source says Smith
//     or Wright followed them, and the lesson does not say they did.
//   * Every source was first found by an AI search (Claude's, or the AI-written August edition's), so every Sources
//     line carries [Found with AI]. No AI tool is cited.
//
// House rule: no em dashes or en dashes in prose (quotations keep their printed punctuation).

import type { AuthoredCourse } from "./authored-course";
import { QUIZ_FORM } from "./monodrama-writing-quiz-1";
import { QUIZ_DECISIONS } from "./monodrama-writing-quiz-2";
import { QUIZ_BUILDING } from "./monodrama-writing-quiz-3";
import { QUIZ_FINAL } from "./monodrama-writing-quiz-final";

// ── References (packet entries 1 to 26, APA 7) ──────────────────────────────────────────────────────────────
// A lesson's ## Sources line adds a Locator and the [Found with AI] tag, in that order.

const ARISTOTLE =
  "Aristotle. (1999). *The poetics of Aristotle* (S. H. Butcher, Trans.). Project Gutenberg. https://www.gutenberg.org/ebooks/1974 (Original work composed ca. 335 BCE)";
const ARCHER =
  "Archer, W. (2004). *Play-making: A manual of craftsmanship*. Project Gutenberg. https://www.gutenberg.org/ebooks/10865 (Original work published 1912)";
const BALL =
  "Ball, D. (1983). *Backwards and forwards: A technical manual for reading plays*. Southern Illinois University Press. https://lccn.loc.gov/82019333";
const BROOK = "Brook, P. (1968). *The empty space*. MacGibbon & Kee. https://lccn.loc.gov/76367365";
const BONNEY =
  "Bonney, J. (Ed.). (2000). *Extreme exposure: An anthology of solo performance texts from the twentieth century*. Theatre Communications Group. https://lccn.loc.gov/98049391";
const BECKETT =
  "Beckett, S. (1960). *Krapp's last tape, and other dramatic pieces*. Grove Press. https://lccn.loc.gov/60008388";
const ROYAL_COURT_KRAPP =
  "Royal Court Theatre. (n.d.-a). *Krapp's Last Tape* [Production record, 1958]. Royal Court Living Archive. Retrieved December 25, 2026, from https://livingarchive.royalcourttheatre.com/plays/krapps-last-tape/";
const ROYAL_COURT_NOT_I =
  "Royal Court Theatre. (n.d.-b). *Not I* [Production record, 1973]. Royal Court Living Archive. Retrieved December 25, 2026, from https://livingarchive.royalcourttheatre.com/plays/not-i/";
const ELAM =
  "Elam, K. (2012). «Extraordinary silence this evening»: Beckett, the Royal Court Theatre and Krapp's Last Tape. *Status Quaestionis*, (2), 41-51. https://doi.org/10.13133/2239-1983/10064";
const CONCORD_KRAPP =
  "Concord Theatricals. (n.d.-a). *Krapp's Last Tape* [Licensing page; a Samuel French Ltd title]. Retrieved December 25, 2026, from https://www.concordtheatricals.co.uk/p/980/krapps-last-tape";
const CONCORD_NOT_I =
  "Concord Theatricals. (n.d.-b). *Not I* [Licensing page; a Samuel French Ltd title]. Retrieved December 25, 2026, from https://www.concordtheatricals.co.uk/p/9817/not-i";
const SMITH =
  "Smith, A. D. (1993). *Fires in the mirror: Crown Heights, Brooklyn, and other identities*. Anchor Books/Doubleday. https://lccn.loc.gov/93010121";
const CSM =
  "Barr, C. (1992, June 15). One-woman gallery of voices. *The Christian Science Monitor*. https://www.csmonitor.com/1992/0615/15101.html";
const NEH_SMITH =
  "National Endowment for the Humanities. (n.d.). *Anna Deavere Smith* [Jefferson Lecture 2015 biography]. Retrieved December 25, 2026, from https://www.neh.gov/about/awards/jefferson-lecture/anna-deavere-smith-biography";
const HUMANITIES =
  "Adams, W. D. (2015). America, word for word: An interview with 2015 Jefferson Lecturer Anna Deavere Smith. *Humanities*, 36(2). https://www.neh.gov/humanities/2015/marchapril/conversation/america-word-word";
const SIGNATURE =
  "Signature Theatre. (2019). *Fires in the Mirror: Study guide*. https://signaturetheatre.org/wp-content/uploads/2024/03/FIMStudyGuide.pdf";
const WRIGHT =
  "Wright, D. (2004). *I am my own wife: Studies for a play about the life of Charlotte von Mahlsdorf*. Faber and Faber. https://lccn.loc.gov/2003021583";
const PLAYWRIGHTS_HORIZONS =
  "Playwrights Horizons. (n.d.). *I Am My Own Wife* [Production history, 2002-03 season]. Retrieved December 25, 2026, from https://www.playwrightshorizons.org/shows/production-history/2000s/200203/i-am-my-own-wife";
const PLAYBILL = "Tallmer, J. (2004, January 22). Shades of gray. *Playbill*. https://playbill.com/article/shades-of-gray-com-117502";
const WINDY_CITY =
  "Reed, R. (2003, March 12). I Am My Own Wife [Review]. *Windy City Times*. https://windycitytimes.com/2003/03/12/i-am-my-own-wife/";
const MACMILLAN =
  "Macmillan, D., with Donahoe, J. (2015). *Every brilliant thing*. Oberon Books. https://eld.bl.uk/catalog/019941923";
const PAINES_PLOUGH =
  "Paines Plough. (n.d.). *Every Brilliant Thing*. Retrieved December 25, 2026, from https://painesplough.com/productions/every-brilliant-thing/";
const STATE_THEATRE =
  "State Theatre Company South Australia. (2023). *What to expect: Every Brilliant Thing* [Access guide]. https://statetheatrecompany.com.au/wp-content/uploads/2023/04/What-to-Expect-Every-Brilliant-Thing.pdf";
const STRINDBERG =
  "Strindberg, A. (1912). The stronger (E. Oland & W. Oland, Trans.). In *Plays: The father, Countess Julie, The outlaw, The stronger* (pp. 1-9, separately paginated). John W. Luce and Company. https://archive.org/details/playsfathercoun00strigoog";
const BROWNING =
  "Browning, R. (n.d.). My last duchess (F. E. L. Priestley, Ed.). In *Representative Poetry Online*. University of Toronto Libraries. Retrieved December 25, 2026, from https://rpo.library.utoronto.ca/content/my-last-duchess (Original work published 1842)";
const OHA_PRINCIPLES =
  "Oral History Association. (2018a). *OHA principles and best practices*. https://oralhistory.org/principles-and-best-practices-revised-2018/";
const OHA_ETHICS = "Oral History Association. (2018b). *OHA statement on ethics*. https://oralhistory.org/oha-statement-on-ethics/";
const LERMAN =
  "Lerman, L. (n.d.). *Liz Lerman's Critical Response Process®*. Retrieved December 25, 2026, from https://lizlerman.com/critical-response-process/";

/** The help lines page this school carries (src/lib/support-resources.ts), linked from every content note. */
const CONTENT_NOTE = `> **Content note.** This lesson discusses *Every Brilliant Thing*, a play about depression, self-harm and suicide. If you need to talk to someone now, the [help lines page](/support) lists free, confidential lines.`;

export const MONODRAMA_WRITING_COURSE: AuthoredCourse = {
  title: "Monodrama I: Writing the Solo Piece",
  description:
    "One performer, no scene partner, nowhere to hide. A monodrama is the hardest place to bury a weak story, which makes it the best place to learn how stories work. This course teaches the six decisions this whole series uses (the change, the owner, want and obstacle, withholding, scene and summary, the turn) on the form that exposes all six at once. You read two complete solo pieces free, Strindberg's The Stronger and Browning's My Last Duchess, and study five modern plays from their producers' own records, from Beckett's Krapp's Last Tape to Anna Deavere Smith's Fires in the Mirror. You decide who your audience is to your speaker, build a place with words on an empty stage, let the audience see more than your speaker does, choose a structure and an ending, revise in five passes, and finish a performable draft. For grades 11 and 12 and adults. Part one of two: performing it is Monodrama II.",
  lessons: [
    // ══════════════ MODULE 1 · THE FORM ══════════════
    {
      slug: "mono-what-this-is",
      title: "1 · Why one performer is the hardest place to hide",
      section: "Module 1 · The form",
      objectives: [
        { text: "Explain why a solo piece exposes a weak story, naming two supports a cast gives a writer that a solo piece takes away." },
        { text: "Tell this course's own argument apart from a claim a source makes." },
      ],
      successCriteria: ["You can answer the self-check and the Module 1 quiz items on why the form is a teaching instrument."],
      body: `Most people meet the solo show as a curiosity: the one-hander, the fringe piece, the actor's calling card. This course starts from the opposite view, and it is worth saying plainly that it is a view, the course's own argument, not a finding from a source.

**The argument: a monodrama takes away every structural support at once.**

- No scene partner, so no dialogue to hide exposition inside.
- No second character, so nobody else can want something on your speaker's behalf.
- No subplot, so nothing can change the subject when the main story sags.
- No ensemble, so no one can cover a weak passage with stage business.

What is left is the story and one person telling it. If the story does not work, nothing on stage disguises that. That makes the form a good test: **a writer who can hold an audience alone has learned something about holding one with help.** The reverse is not always true. That last sentence is opinion, and you are welcome to argue with it by the end.

**Two voices that agree, in their own words.** William Archer, in *Play-making*, a playwriting manual he signed in London in 1912 and which you can read free, put the whole of drama into one word: "the essence of drama is *crisis*." He went on: "A play is a more or less rapidly-developing crisis in destiny or circumstance, and a dramatic scene is a crisis within a crisis, clearly furthering the ultimate event" (Archer, 1912/2004, ch. III). A solo piece has to make that crisis visible with one body. Samuel Beckett, writing for a single actor in 1958, built his play around what the scholar Keir Elam calls "the image of a solitary figure brightly illuminated on an otherwise dark stage" (Elam, 2012, p. 43). One figure, one light, and nothing else to look at.

**What you will be able to do at the end**

- Name the change and the owner of any story, your own included, in one sentence each.
- Decide who your audience is to your speaker, the question that decides tone, tense and what can be said aloud.
- Read a complete solo piece and find its turn on the page.
- Build a place and a time with words alone, on an empty stage.
- Choose between scene and summary on purpose.
- Place a turn and write an ending about the change, not one that merely stops.
- Finish a performable draft.

**What this course is not.** It is not a performance course: standing in a room, speaking to an audience as a physical act, and rehearsing alone are Monodrama II. It is not a course in autobiography either. Your own life is a fair source and not the only one, and lesson 7 explains why "it really happened" is not a reason to keep something.

**How the examples work.** Five modern plays are named in this course, and all five are protected by copyright, so this course does not quote their scripts. Everything it says about them (who first performed them, where, when, for how long) comes from the record their producers or scholars published, and each lesson says where. Two complete pieces are free to read today: Strindberg's *The Stronger* and Browning's *My Last Duchess*. You read both in lesson 4, and the course comes back to them again and again.

**Further reading.** Jo Bonney's anthology *Extreme Exposure* (2000) collects American solo performance texts from the twentieth century. It is a book to buy or borrow; nothing in this course rests on it.

:::reveal Why does this course argue that a solo piece is a better place to LEARN structure than a fully cast play? ||| Because a cast gives a writer places to hide a weak story: dialogue can bury exposition, a second character can carry the want, a subplot can change the subject, and stage business can cover a sagging passage. A monodrama takes all of those away at once, so a weakness in the story has nothing in front of it. The story either holds an audience alone or it does not. That is the course's own argument, and it is offered as an argument.

## Sources
- ${ARCHER} Locator: ch. III, "Dramatic and Undramatic". [Found with AI]
- ${ELAM} Locator: p. 43 (PDF p. 3). [Found with AI]
- ${BONNEY} Locator: further reading; nothing in this course is drawn from it. [Found with AI]`,
    },
    {
      slug: "mono-the-six-terms",
      title: "2 · The six words this whole series uses",
      section: "Module 1 · The form",
      objectives: [
        { text: "Define the six terms and apply each one to a solo piece.", standardCode: "11-12.RC.3" },
        { text: "Match Aristotle's reversal and recognition to the turn and to the end of a piece of withholding." },
        { text: "Explain Archer's difference between interest and curiosity, and how it fits withholding as a question of timing." },
      ],
      successCriteria: ["You can answer the self-check and the Module 1 quiz items on the six terms and the older words they map onto."],
      recallContent: [
        {
          prompt: "Name three supports a cast gives a writer that a monodrama takes away, and say what that makes the form useful for.",
          answer:
            "Any three of: dialogue to hide exposition in, a second character to carry the want, a subplot to change the subject, an ensemble to cover a weak passage. Taking them away makes the form a test: a weakness in the story has nothing standing in front of it.",
        },
      ],
      body: `Six terms. Every course in this series uses these words and no synonyms, so a learner who moves from monodrama to documentary to news storytelling is not relearning one idea under three names.

**1. The change.** What is different at the end from the beginning. **A story with no change is an anecdote.** This is the first question asked of any draft, in any course, and it is the one most drafts fail. "Something happened to me" is not a change. "I stopped believing my father" is.

**2. The owner.** Whose change it is. Not necessarily the narrator, and not the most interesting person in the room: the one the change happens to. In a monodrama the speaker and the owner are usually the same person, which is exactly why the form shows it so clearly when they are not. A speaker can narrate someone else's change. You will meet one in lesson 4.

**3. Want and obstacle.** What the owner is trying to get, and what is in the way. Both must be concrete enough to point at. "Happiness" is not a want. "To get through the funeral without speaking to my brother" is.

**4. Withholding.** What the audience does not know yet, and when they learn it. An audience leans in because something is missing. In a solo piece the decision is entirely yours, because no other character is there to ask the question the audience is asking.

**5. Scene and summary.** Scene is real time, shown, with the words as they were said. Summary is compressed, told. Choosing between them is a decision you make on every page, and a solo speaker can move between them in the middle of a sentence.

**6. The turn.** The moment the change becomes irreversible. It is not the ending, which is what the story says about the change. A piece can turn on page three and spend twenty pages on what it means, or turn on the last line.

**The oldest names for two of them.** Aristotle's *Poetics*, in S. H. Butcher's translation, which you can read free, divides a plot at the turn: "By the Complication I mean all that extends from the beginning of the action to the part which marks the turning-point to good or bad fortune. The Unravelling is that which extends from the beginning of the change to the end" (Aristotle, trans. 1999, ch. XVIII). He names two kinds of turn. "Reversal of the Situation is a change by which the action veers round to its opposite," and "Recognition, as the name indicates, is a change from ignorance to knowledge" (ch. XI). In this series a reversal is a **turn**, and a recognition is the **end of a piece of withholding**: the moment someone learns what was kept from them.

**The oldest objection to withholding.** Archer warned writers in 1912 against confusing withholding with keeping secrets: "dramatic *interest* is entirely distinct from mere *curiosity*, and survives when curiosity is dead." His example: "When Othello comes on the scene, radiant and confident in Desdemona's love, our knowledge of the fate awaiting him makes him a hundred times more interesting than could any mere curiosity as to what was about to happen" (Archer, 1912/2004, ch. IX). He went further, calling the keeping of a real secret from an audience "practically impossible, and, when possible, unworthy of serious art" (ch. XVII).

That does not cancel withholding; it sharpens it. **Withholding is a question of timing**, and Archer's point is that the strongest timing is often to tell the audience early and let them watch a character who does not know. Both choices are withholding decisions: what the audience knows, and when.

**Where theater's own words fit.** Dramaturgy has good words: *beat*, *button*, *reveal*, *reversal*. This course names them. When one of them means one of the six, the six is what gets written down: a reversal is a turn, and a reveal is the end of a piece of withholding. One set of words is worth more than three.

**If you want a manual for reading plays.** David Ball's *Backwards and Forwards* (1983), from his work at the Guthrie Theater, has chapters whose titles name four of these ideas: "Stasis and Intrusion" (ch. 4), "Obstacle, Conflict" (ch. 5), "Forwards: Hungry for Next" (ch. 9) and "Climax" (ch. 19). It is a book to buy or borrow; this course cites it by chapter only.

:::reveal A drafted piece opens with a woman describing the summer her mother died and ends with her still describing it, movingly. Diagnose it using the six terms. ||| It probably has no CHANGE, which makes it an anecdote however well written it is. The test: what is different at the end from the beginning? If the only answer is that the audience now knows more, the change belongs to the audience, not to the owner. The fix is to find what the summer changed in her (what she stopped believing, started admitting, or could no longer do) and make that the spine, with the death as the circumstance rather than the subject.

## Sources
- ${ARISTOTLE} Locator: chs. XI and XVIII. [Found with AI]
- ${ARCHER} Locator: ch. IX, '"Curiosity" and "Interest"', and ch. XVII, "Keeping a Secret". [Found with AI]
- ${BALL} Locator: chs. 4, 5, 9 and 19, by title. [Found with AI]`,
    },
    {
      slug: "mono-the-forms",
      title: "3 · Four kinds of solo piece, and what each one buys",
      section: "Module 1 · The form",
      objectives: [
        { text: "Sort a solo piece into one of four kinds and say what each kind buys and costs.", standardCode: "CCSS.ELA-Literacy.RL.11-12.3" },
        { text: "Describe each worked example from its production record: who first performed it, where and when." },
      ],
      successCriteria: ["You can answer the Module 1 quiz items that name a play's kind, its year and its first producer."],
      body: `${CONTENT_NOTE}

"Monodrama" covers several different machines. Knowing which one you are building saves a great deal of rewriting.

| Kind | What it is | What it buys | What it costs |
| --- | --- | --- | --- |
| **The dramatic monologue** | One character, in a situation, speaking to someone in the scene. The audience overhears | Immediacy, and a clear present-tense situation | Everything must be motivated by the moment. Hard to range across years |
| **The direct-address solo show** | The performer speaks to the audience, knowing they are there | Freedom of time and place, and warmth | The audience must be given a role (lesson 6), or the piece feels like a lecture |
| **The testimony or verbatim piece** | Built from interviews or documents, performed by one person | Authority, and a real subject | You do not own the material. Lesson 7 covers what you owe |
| **The fractured memory piece** | Out of order, the speaker circling something | Accuracy about how memory works | Very easy to write a piece with no change, only mood |

**Five modern plays worth knowing, from their records.** All five are in copyright, so this course describes them and does not quote them.

- **Krapp's Last Tape** (Samuel Beckett). First performed at the Royal Court Theatre in London on 28 October 1958, with Patrick Magee, directed by George Devine and Donald McWhinnie (Royal Court Theatre, n.d.-a). Beckett wrote it for Magee: the first draft was "provisionally called Magee Monologue" (Elam, 2012, p. 43). The Royal Court's record describes a "69-year-old writer" who "sits alone on his birthday", listening to a tape he made "30 years prior". Elam's reading is the reason it belongs in this lesson: "Beckett turns the machine into a second character, a second self" (p. 44). One actor, about an hour (Concord Theatricals, n.d.-a).
- **Not I** (Samuel Beckett). First performed in New York at Lincoln Center's Forum Theatre in 1972, with Jessica Tandy as the Mouth and Henderson Forsythe "in the silent role of the Auditor" (Concord Theatricals, n.d.-b). The licensing house lists the cast as one woman and one man and describes the play this way: "a woman's mouth is illuminated only by a single beam of light as she rapidly relates four incidents from her life" (Concord Theatricals, n.d.-b). The Royal Court's record of the London production in 1973 names the second figure, the Auditor, "a silent figure who stands cloaked" (Royal Court Theatre, n.d.-b). It marks the edge of the form: one voice, two figures, and a running time the licensing house lists as ten minutes.
- **Fires in the Mirror** (Anna Deavere Smith). Performed at the Joseph Papp Public Theater in New York in 1992 (Barr, 1992). It grew out of the events of 1991 in Crown Heights, Brooklyn, when, in the words of the National Endowment for the Humanities, "a seven-year-old African-American boy named Gavin Cato was killed ... by an out-of-control car that was part of a motorcade for a prominent Hasidic rabbi," and Yankel Rosenbaum "was killed nearby in an act of revenge and several days of rioting ensued" (National Endowment for the Humanities, n.d.). Smith interviewed people and performed them herself; as the *Monitor* put it in 1992, "the words of 'Fires in the Mirror' are not Smith's." In 2019 Signature Theatre staged it with "ALL CHARACTERS PLAYED BY Michael Benjamin Washington" (Signature Theatre, 2019, p. 3): a solo script can outlive its first performer.
- **I Am My Own Wife** (Doug Wright). A trial run in Chicago early in 2003 (Reed, 2003), then Playwrights Horizons in New York from May to August 2003, directed by Moises Kaufman, with Jefferson Mays. The theater calls it "a tour de force for one actor" (Playwrights Horizons, n.d.). It is built from Wright's interviews with Charlotte von Mahlsdorf, who, as one reviewer put it, "was a real person, who managed to survive Nazism and Communism" (Reed, 2003).
- **Every Brilliant Thing** (Duncan Macmillan with Jonny Donahoe). First performed at the Ludlow Fringe in 2013 (State Theatre Company South Australia, 2023), "a Paines Plough and Pentabus Theatre Company production" in its producer's words (Paines Plough, n.d.). One actor tells the story "with the assistance of audience members" (State Theatre Company South Australia, 2023).

**And two you can read today, free.** *The Stronger* (August Strindberg, in Edith and Warner Oland's 1912 translation) has two actresses in a café and only one of them speaks. *My Last Duchess* (Robert Browning, 1842) is a dramatic monologue in verse: a duke speaks to a visitor who never answers. Both sit in the first row of the table. Lesson 4 reads them whole.

**Choosing.** Ask what the material needs, not what sounds impressive. If the story lives in one hour of one night, the dramatic monologue is doing you a favor. If it ranges over decades, direct address will stop you fighting the form. If it is somebody else's testimony, you are in the third row of the table, and the duties in lesson 7 come with it.

:::reveal Your material ranges over twenty years and needs the speaker to comment on their younger self. Which kind fits, and what does it require you to decide? ||| Direct address, because a dramatic monologue has to motivate everything from the present situation and would fight a twenty-year range. It requires you to decide who the audience IS to the speaker, because direct address with no defined listener drifts into lecture. Krapp's Last Tape solves the same problem another way: Beckett gives the old man a tape of his younger voice, which Elam calls "a second character, a second self". Study it if you want the range without speaking to the audience.

## Sources
- ${ROYAL_COURT_KRAPP} Locator: "Play Details" and "Synopsis". [Found with AI]
- ${ROYAL_COURT_NOT_I} Locator: "Synopsis". [Found with AI]
- ${ELAM} Locator: pp. 43 to 44 (PDF pp. 3 to 4). [Found with AI]
- ${CONCORD_KRAPP} Locator: the cast and duration listing. [Found with AI]
- ${CONCORD_NOT_I} Locator: the history paragraph, the summary, and the cast and duration listing. [Found with AI]
- ${CSM} Locator: the opening paragraphs. [Found with AI]
- ${NEH_SMITH} Locator: the paragraphs on Fires in the Mirror. [Found with AI]
- ${SIGNATURE} Locator: p. 3. [Found with AI]
- ${PLAYWRIGHTS_HORIZONS} Locator: the production header. [Found with AI]
- ${WINDY_CITY} Locator: the production box and the opening paragraphs. [Found with AI]
- ${STATE_THEATRE} Locator: the first-performance sentence and the paragraph on the audience. [Found with AI]
- ${PAINES_PLOUGH} Locator: the "Overview" panel. [Found with AI]
- ${BECKETT} Locator: the text of Krapp's Last Tape, to read it whole. [Found with AI]
- ${SMITH} Locator: the published text, to read it whole. [Found with AI]
- ${WRIGHT} Locator: the published text, to read it whole. [Found with AI]
- ${MACMILLAN} Locator: the published text, to read it whole. [Found with AI]`,
    },
    {
      slug: "mono-read-two-pieces",
      title: "4 · Read two whole solo pieces",
      section: "Module 1 · The form",
      objectives: [
        {
          text: "Name the change, the owner, the listener and the turn in The Stronger and My Last Duchess, citing the page or the line.",
          standardCode: "11-12.RC.1",
        },
        { text: "Explain what a silent listener does in each piece.", standardCode: "CCSS.ELA-Literacy.RL.11-12.1" },
      ],
      successCriteria: ["Your answers to the four self-checks point to the same pages and lines the answers do."],
      body: `Every modern play in lesson 3 has to be bought or seen. These two do not. Read both in full before you go on: *The Stronger* is nine printed pages, *My Last Duchess* is 56 lines. Keep them open; the rest of the course points back to them.

**Where to read them**

- *The Stronger*, by August Strindberg, in Edith and Warner Oland's translation (Boston: John W. Luce and Company, 1912). The scanned 1912 volume is on the Internet Archive (the play is printed pages 1 to 9, which are pages 209 to 218 of the scan), and the same translation is Project Gutenberg eBook 8499.
- *My Last Duchess*, by Robert Browning, on Representative Poetry Online, edited by F. E. L. Priestley, with line numbers and notes. The editor notes that it was "First published in Dramatic Lyrics, 1842; given its present title in 1849."

**While you read, answer four questions for each piece.** Who is the owner? What is the change? Who is listening, and what do they do? Where is the turn? Write your answers down before you open the checks below.

**The Stronger: what to notice.** The cast list names "MME. X., an actress, married" and "MLLE. Y., an actress, unmarried", and a waitress. The place is "The corner of a ladies' cafe", on "Christmas eve". Mlle. Y. never speaks a word. Every line given to her is a stage direction: she "Looks up scornfully," "Makes a startled gesture," "Shrieks with laughter." The 1912 publisher's note calls the play "a splendid test of the dramatic ability of the actors, only one of whom speaks," because the author "has boldly thrown on the other the burden of maintaining her share in the development of the action by pantomime, facial expression, and an occasional laugh." Notice, too, what Mme. X. says early, while she unpacks the slippers she embroidered for her husband: "I can't bear tulips, but he wants tulips on everything."

**My Last Duchess: what to notice.** The speaker is the Duke of Ferrara. His listener never speaks either, but the Duke keeps telling us he is there: "Will 't please you sit and look at her?" (l. 5); "Sir, 'twas not / Her husband's presence only" (ll. 13 to 14); "Will 't please you rise?" (l. 47). Near the end we learn who the listener is and why he has come: "The Count your Master's known munificence / Is ample warrant that no just pretence / Of mine for dowry will be disallowed" (ll. 49 to 51). The Duke is negotiating his next marriage.

:::reveal In The Stronger, where is the turn, and how do you know? ||| On printed page 5. Mme. X. has been chattering about her husband and the past, and she says she has never thought about it until this moment; the stage direction reads "[Rises suddenly.]" and she asks, "Why are you silent? You haven't said a word this whole time, but you have let me go on talking!" From here she cannot un-know it: the tulips, the summers at the lake, even her son's name all turn out to have come from the woman across the table. The change becomes irreversible while she is speaking, which only a solo speaker can do in front of us.

:::reveal In The Stronger, who owns the change, and what is it? ||| Mme. X. owns it. She arrives pitying Mlle. Y., discovers in the middle of her own talk that her husband's tastes, and hers, came from her rival, and leaves declaring, "Perhaps, take it all in all, I am at this moment the stronger one" (p. 8), going "home to love him" (p. 9). Whether she IS the stronger one is the question the title leaves to you. That doubt is the reliability problem of lesson 9, on nine pages.

:::reveal In My Last Duchess, where is the turn, and whose change is it? ||| The turn is at lines 45 to 46: "This grew; I gave commands; / Then all smiles stopped together." The change belongs to the Duchess, not the speaker: she goes from a living woman who smiled at everyone to a portrait on a wall. The Duke narrates her change. That is the case lesson 2 promised, a speaker telling someone else's story, and the Duke never says what his commands were. As the poem's editor puts it, "What Ferrara's commands were, he does not say."

:::reveal What does each silent listener do for the piece? ||| In The Stronger, Mlle. Y.'s silence is the engine: Mme. X. reads meaning into every look and laugh, and her own words convict her ("You haven't said a word this whole time, but you have let me go on talking!", p. 5). In My Last Duchess, the listener gives the Duke a reason to speak at all: he is a servant of the Count whose daughter the Duke means to marry next (ll. 49 to 53), so every line about the last Duchess is also a warning to the next one. Neither listener says a word; both decide what the speech is FOR.

## Sources
- ${STRINDBERG} Locator: printed pp. 1 to 9 (scan pp. 209 to 218); the turn on p. 5; "the stronger one" on p. 8; the exit on p. 9. Same translation: Project Gutenberg eBook 8499, https://www.gutenberg.org/ebooks/8499. [Found with AI]
- ${BROWNING} Locator: ll. 5, 13 to 14, 45 to 47, 49 to 53, and the editor's notes and commentary. [Found with AI]`,
    },
    {
      slug: "mono-quiz-1",
      title: "5 · Knowledge check: the form",
      section: "Module 1 · The form",
      objectives: [{ text: "Check that you can use the six terms, sort the four kinds, and read the two free texts closely." }],
      successCriteria: ["Eight of ten correct (80 percent)."],
      quiz: QUIZ_FORM,
    },

    // ══════════════ MODULE 2 · THE DECISIONS ══════════════
    {
      slug: "mono-who-is-the-audience",
      title: "6 · Who is the audience to your speaker?",
      section: "Module 2 · The decisions",
      objectives: [
        { text: "Choose an address for a speaker and say what it makes possible and impossible.", standardCode: "11-12.W.3" },
        { text: "Answer Archer's objection to the soliloquy for your own draft: why this person speaks aloud, and to whom." },
      ],
      successCriteria: ["You can write the address line for a draft and answer the Module 2 quiz items on the five addresses."],
      recallContent: [
        {
          prompt: "Name the four kinds of solo piece and one thing each buys you.",
          answer:
            "The dramatic monologue buys immediacy and a clear present situation. The direct-address solo show buys freedom of time and place. The testimony or verbatim piece buys authority and a real subject. The fractured memory piece buys accuracy about how memory works.",
        },
      ],
      body: `${CONTENT_NOTE}

This is the question that decides more than any other, and most drafts have never answered it. Your speaker is talking. **To whom?** Not in general: in the room, tonight, who does the speaker think those people are?

**The oldest objection, and why it is your first question.** Archer, writing in 1912 about the plays of his day, was blunt: "In modern serious drama, therefore, the soliloquy can only be regarded as a disturbing anachronism." He allowed one excuse, that a speech alone is "an externalization of thought which would in reality remain unuttered," and one exception: a character in "such a crisis" may "risk a soliloquy, not only without reproach, but with conspicuous psychological justification" (Archer, 1912/2004, ch. XXIII). Every solo piece since has had to answer him. **Why is this person speaking aloud, and to whom?** If you can answer that, the objection falls away.

**The options, and what each one does to the writing**

| The audience is... | What becomes possible | What becomes impossible | A piece that does it |
| --- | --- | --- | --- |
| **Nobody. They overhear** | Total privacy. The speaker can be wrong about themselves | Asking anything of the audience | Krapp, alone with his tapes on his birthday |
| **A specific person in the scene** | Focus. Every line is aimed | Anything the speaker would not say to that person | The Duke's "Sir" in *My Last Duchess*; Mlle. Y. in *The Stronger* |
| **A general listener** ("you") | Warmth, and range across time | Precision. Easy to slide into lecture | Most direct-address shows |
| **Themselves** | Self-deception becomes visible | Sustained plot. It tends to circle | A speaker arguing with their own memory |
| **A crowd with a job** | A real event, and real risk | Control. The piece must survive their choices | *Every Brilliant Thing* |

**The last row, from the record.** A producing company's guide to *Every Brilliant Thing* describes it this way: "some audience members are called upon to read out loud items from the list of brilliant things, which have been handed to them by the actor. At other times, audience members are enrolled as characters in the story, and are invited to play a role in a scene. These scenes are improvised, but directed by the actor" (State Theatre Company South Australia, 2023). The play is about keeping someone alive, and the audience takes part in it rather than watching it described. The form is doing the argument.

**The first row, in two free texts.** Notice that the two pieces you read in lesson 4 use the second row, not the first. Mme. X. and the Duke both talk to someone in the scene who never answers. That is the dramatic monologue's oldest trick: a listener who cannot reply makes the speaker reveal more than they mean to.

**The two failure modes.**

**Undefined address** produces the piece that sounds like a good personal essay read aloud: fluent, warm, and inert, because nothing is at stake in the telling. If the speaker would say this the same way to a mirror, a diary and a stadium, they are not talking to anyone.

**Address that drifts.** Page two is a confession to a jury, page nine is a chat with the crowd, page fourteen is private thought, and none of the shifts are marked. The audience does not consciously notice; they simply stop leaning in.

**Deciding it.** Write the answer at the top of the page before you draft: *"She is talking to the daughter who did not come."* Then every line has a test. Would she say that to her? Would she say it that way?

**You may change it on purpose.** A piece can begin in private thought and break into direct appeal at the turn. That works when it is a decision and fails when it is drift.

:::reveal A draft is fluent and moving, yet inert on stage, and the writer never decided who the speaker is talking to. Why does an undefined listener make a piece inert? ||| With no defined listener, nothing is at stake in the act of telling: the speaker would say the same words the same way to a mirror, a diary or a stadium, so speaking costs them nothing. Drama needs the telling itself to be hard or risky, which is how a solo piece answers Archer's objection. Defining the listener ("she is talking to the daughter who did not come") gives every line a test and makes the speech an action, not a delivery.

## Sources
- ${ARCHER} Locator: ch. XXIII, "Dialogue and Details", the passage on the soliloquy. [Found with AI]
- ${STATE_THEATRE} Locator: the paragraph on the audience. [Found with AI]
- ${ROYAL_COURT_KRAPP} Locator: "Synopsis". [Found with AI]
- ${BROWNING} Locator: ll. 5, 13 and 53 to 54. [Found with AI]
- ${STRINDBERG} Locator: the stage directions for Mlle. Y., pp. 1 to 9. [Found with AI]`,
    },
    {
      slug: "mono-truth-and-permission",
      title: "7 · True stories, other people, and what you owe them",
      section: "Module 2 · The decisions",
      objectives: [
        { text: "Tell shaping real material apart from inventing a real person's words, using a producing theater's definition of verbatim theater." },
        { text: "Apply the Oral History Association's consent, review and context rules to a plan for an interview-based piece." },
      ],
      successCriteria: ["You can answer the Module 2 quiz items on the line between shaping and inventing, and write the capstone's real-people paragraph."],
      body: `Most solo pieces draw on something real. That is a strength, and it arrives with two problems, one of craft and one of ethics.

**The craft problem: "it really happened" is not an argument.** Real events come with a built-in defense that ruins drafts. A scene is doing nothing, and the writer keeps it because it is what occurred. But an audience cannot see what occurred, only what is on stage. **Every element still has to earn its place against the change**, as if you had invented it.

The reverse is also true: **shaping real material is not lying.** Compressing three conversations into one, moving an event, cutting a person: all ordinary and fair. What is not fair is putting words in a real person's mouth and presenting them as what that person said.

**The line, as a producing theater draws it.** Signature Theatre's study guide for *Fires in the Mirror* defines verbatim theater as work that "relies on verbatim (word-for-word) performances of recorded conversations." Its makers "may edit the text down to shape its form. Like in journalism, however, verbatim theatre artists never create new text for the people they portray" (Signature Theatre, 2019, p. 8). That is this course's line too: you may shape; you may not invent a real person's words.

**How Anna Deavere Smith works.** "I record it, and then I learn what people have told me," she told the chairman of the National Endowment for the Humanities in 2015 (Adams, 2015). The NEH describes her treating an interview the way an actor treats a Shakespeare speech, assuming the story as told, "complete with false starts, coughs, laughter, and so on," is "the truest and best way to present a character," and quotes her: "If they said 'um' . . . I don't take the 'um' out" (National Endowment for the Humanities, n.d.). Keeping the hesitations keeps her visibly in the position of passing words on, not writing them.

**How Doug Wright put himself in the play.** *Playbill* reported in 2004 that Wright "weaves in and out of I Am My Own Wife as both narrator and participant," and quoted him on why the play took eight years: "My ambivalence about the Stasi question is what kept me blocked from writing this play for eight years." Charlotte von Mahlsdorf had shown him her files, and what he found there went against what he had believed about her (Tallmer, 2004). Wright made his own doubt about his subject part of what the audience sees. This course uses she and her for Charlotte von Mahlsdorf, as the play's 2003 Chicago reviewer chose to (Reed, 2003).

**The ethical problem: your story contains other people.** Yours is the only consent you hold. For rules, this course borrows from oral historians, whose profession records people's words for a living, and it says plainly that the rules are borrowed. The Oral History Association adopted its principles and best practices in October 2018 (Oral History Association, 2018a). Their statement on ethics asks that:

- "Prior to beginning the interview, the interviewer obtains the narrator's informed consent," and during it communicates "the narrator's right to refuse to answer questions."
- "the narrator be given the opportunity to review the interview (recording and/or transcript) and approve what was said for public release or other use."
- whoever uses the words keeps them "true to the words and meanings offered by the narrator" and takes "care to not quote words out of context or otherwise contort the original meaning" (Oral History Association, 2018b).

No source this course read says whether Smith or Wright followed these steps, so this lesson does not claim they did. The rules are offered as your standard. This catalog's course *Oral history* teaches them in full in its lesson 7, "The deed of gift, and the ethics that outlive the interview".

**Questions to answer before you draft, not after.**

- **Are they identifiable?** Not named: identifiable. A sister is identifiable to everyone who knows you have one.
- **Is the least flattering thing about them necessary to the change?** If it is, it stays. If it is there because it is true and vivid, that is not enough.
- **Would you perform this with them in the audience?** Not "will they be there." Could you?
- **Can they answer?** The dead and the very young cannot. That does not forbid it; it raises the standard.

:::reveal A vivid scene in your draft shows your father at his worst. It is true, and it is the best writing in the piece. What is the test? ||| Whether it is necessary to the change. True and vivid is not enough: everything on stage has to earn its place against what the piece is about, and real material gets no exemption. If the scene carries the change, it stays and you accept what it costs. If it is there because it is strong writing about a real person at his worst, it is doing you a favor and doing him harm, and it goes.

## Sources
- ${SIGNATURE} Locator: p. 8. [Found with AI]
- ${HUMANITIES} Locator: Smith's answers on recording and learning interviews. [Found with AI]
- ${NEH_SMITH} Locator: the paragraphs on her interview method. [Found with AI]
- ${PLAYBILL} Locator: the paragraphs on the interview transcripts and the Stasi files. [Found with AI]
- ${WINDY_CITY} Locator: the reviewer's note on referring to the central character in the feminine. [Found with AI]
- ${OHA_ETHICS} Locator: the paragraphs on informed consent, narrator review, and using oral sources. [Found with AI]
- ${OHA_PRINCIPLES} Locator: the heading, "Adopted October, 2018", and the list of the documents it holds. [Found with AI]`,
    },
    {
      slug: "mono-place-and-time",
      title: "8 · Building a world with no set",
      section: "Module 2 · The decisions",
      objectives: [
        { text: "Build a place and a time with named details, with nothing on the stage.", standardCode: "11-12.RC.13" },
        { text: "Write a transition that moves the audience in place or time without a blackout.", standardCode: "11-12.W.3" },
      ],
      successCriteria: ["You can answer the Module 2 quiz items on the named detail, the transition signal and the cost of atmosphere."],
      body: `${CONTENT_NOTE}

You have an empty stage, one body, and language. That is enough.

**The bare stage.** Peter Brook's book *The Empty Space* (1968) opens, as its publisher prints it, with this sentence: "I can take any empty space and call it a bare stage." Start there. What follows for a writer is practical: **a named detail is stronger than a built set**, because the audience builds the rest from their own memories, and what they build belongs to them. That is the course's advice, drawn from the craft, not from Brook's later pages.

**Two plays that light the room in opposite ways.** Beckett's stage for *Krapp's Last Tape* is mostly dark. Elam describes "the image of a solitary figure brightly illuminated on an otherwise dark stage," and notes that Beckett set the play "a late evening in the future" (Elam, 2012, pp. 43 to 44). *Every Brilliant Thing* does the reverse: "The house lights remain on during the performance, as stipulated by the playwright," and the playwright's note says "the play should always be set in the country it's being performed in" (State Theatre Company South Australia, 2023). One play shuts the audience out of the room; the other puts them in it. Both are decisions about place.

**Three techniques, from least to most powerful.**

**1. The single named detail.** Not "the kitchen." The cracked tile by the fridge that nobody ever fixed. One detail with texture does more than five general ones, because a general word gives the audience nothing to build with. Mme. X.'s embroidered slippers in *The Stronger* are this kind of detail: a reader can see them, and they come back.

**2. The body as the set.** The speaker's physical relationship to a thing that is not there. Reaching up for a shelf tells the audience the height of the room. Monodrama II works on this; even in writing you can specify it.

**3. Transition by language, not by blackout.** A solo piece can move from a hospital to a beach in the middle of a sentence. The tools are simple and must be deliberate: a shift in tense, a repeated phrase that returns you, a named object carried across. **A blackout is what you use when you have not solved it.**

**Time is the same problem, and easier.** A monodrama can hold three times at once with nothing but tense: present for now, past for then, and one steady marker for the third. The rule is consistency. Whatever signals "we have moved," use it every time, or the audience stops trusting the signal and simply waits.

**The most common failure here** is atmosphere without change: rooms, weather and mood beautifully evoked, and nothing different at the end. **Atmosphere is not free.** Every minute spent building a world is a minute not spent on the change.

:::reveal Your piece moves between a hospital corridor and a childhood kitchen, again and again. What must you decide, and what happens if you do not? ||| You must fix one consistent signal for the move (a tense shift, a repeated phrase, a carried object) and use it every time. If the signal varies, the audience stops trusting it and stops trying to track where they are; they wait politely instead of following. The second decision is what each place is FOR: if the kitchen only supplies mood and carries no part of the change, it is spending time the change needs.

## Sources
- ${BROOK} Locator: the opening sentence, as the publisher prints it at https://www.nickhernbooks.co.uk/the-empty-space. [Found with AI]
- ${ELAM} Locator: pp. 43 to 44 (PDF pp. 3 to 4). [Found with AI]
- ${STATE_THEATRE} Locator: the paragraphs on the house lights and the setting. [Found with AI]
- ${STRINDBERG} Locator: the slippers, pp. 1 to 9. [Found with AI]`,
    },
    {
      slug: "mono-scene-and-summary",
      title: "9 · Scene, summary, and the reliability problem",
      section: "Module 2 · The decisions",
      objectives: [
        { text: "Decide between scene and summary for a passage, and defend the choice.", standardCode: "11-12.W.3" },
        {
          text: "Show where an audience understands more than the speaker, with evidence from the text.",
          standardCode: "CCSS.ELA-Literacy.RL.11-12.6",
        },
      ],
      successCriteria: ["You can answer the Module 2 quiz items on the scene rule and on reading an unreliable speaker."],
      body: `**Scene** is real time: the words as they were said, the moment as it happened. **Summary** is compressed: months in a clause, a relationship in a sentence.

Most drafts lean too hard on summary, because summary is what happens when you tell someone about your life. Scene is what happens when you show it, and it costs more words per minute of story, which is exactly why it is worth saving.

**The rule.** Scene the moments the change runs through. Summarize everything else. If a passage is not carrying the change, it does not need real time.

**What a monodrama can do that almost nothing else can:** move between the two in the middle of a sentence, and let the speaker comment on a scene while playing it. *"He said, and I remember thinking he had never once used my name, he said..."* is summary, scene and comment in one breath.

**And its biggest temptation.** Because the speaker can always step out and explain, a writer can lean on explanation and never dramatize anything. The audience is told the father was cold instead of being shown one cold thing he did. **Telling is faster and weaker**, and in a solo piece nothing stops you doing it for forty minutes.

**The reliability problem, the form's other gift.** Your speaker is the only witness. The audience has no one to check them against. That makes a solo piece the natural home of the unreliable speaker, and it gives you a tool almost nothing else does: **the audience can understand something the speaker does not.**

You have already watched it happen twice.

- **The Duke.** He claims he lacks "skill / In speech" (*My Last Duchess*, ll. 35 to 36), in a speech that proves the opposite. The poem's editor calls it "an excuse that the poem itself disproves," and says of the whole poem: "The more he talks, the more his contempt and self-justifying anger show, and the more he endears the Duchess to us" (Browning, 1842/n.d.).
- **Mme. X.** She ends by telling her silent rival, "Perhaps, take it all in all, I am at this moment the stronger one" (*The Stronger*, p. 8). The audience has just watched her discover that her husband, her tastes and her son's name all bear her rival's mark. Is she stronger? She says so; the play leaves you to judge.
- **And at the edge of the form,** the speaker of Beckett's *Not I*, who, in her licensing publisher's words, "continually denies her participation in the very stories she tells" (Concord Theatricals, n.d.-b): the owner refusing to say "I".

**It only works if the audience can tell.** Unreliability that nobody detects is not unreliability; it is a story the writer privately knows is false. The evidence has to be on stage, planted early enough that the audience can look back and see it was always there. Archer saw why this works: knowledge beats curiosity, and an audience that knows more than a character watches that character with far more interest (Archer, 1912/2004, ch. IX). That is a withholding decision, made in reverse: what the audience knows that the speaker does not, and when.

:::reveal How do you write a speaker the audience can see through, without the speaker ever admitting anything? ||| Put the evidence in their own account and let them fail to notice it: a detail reported flatly that contradicts their claim, an insistence repeated more often than a secure person would need, a subject they always route around. The Duke's "skill / In speech" excuse inside an expert speech is the model. Plant it early and clearly enough that the audience can look back and see it was always there. Unreliability the audience cannot detect is only a story the writer privately knows is false.

## Sources
- ${BROWNING} Locator: ll. 35 to 36 and the editor's commentary. [Found with AI]
- ${STRINDBERG} Locator: p. 8. [Found with AI]
- ${CONCORD_NOT_I} Locator: the summary paragraph. [Found with AI]
- ${ARCHER} Locator: ch. IX, '"Curiosity" and "Interest"'. [Found with AI]`,
    },
    {
      slug: "mono-quiz-2",
      title: "10 · Knowledge check: the decisions",
      section: "Module 2 · The decisions",
      objectives: [{ text: "Check that you can choose an address, handle real people fairly, build a place with words, and read an unreliable speaker." }],
      successCriteria: ["Eight of ten correct (80 percent)."],
      quiz: QUIZ_DECISIONS,
    },

    // ══════════════ MODULE 3 · BUILDING IT ══════════════
    {
      slug: "mono-structures",
      title: "11 · Four structures that hold a solo piece up",
      section: "Module 3 · Building it",
      objectives: [
        { text: "Pick one of four structures for a draft and say what it buys and costs.", standardCode: "11-12.W.3" },
        {
          text: "Explain how a play's structure decides what its audience is waiting for, with one of the four texts as evidence.",
          standardCode: "11-12.RC.3",
        },
      ],
      successCriteria: ["You can answer the Module 3 quiz items on the four structures, and the capstone's structure note names yours."],
      recallContent: [
        {
          prompt: "State the rule for choosing between scene and summary.",
          answer:
            "Scene the moments the change runs through, and summarize everything else. Scene costs more words per minute of story, so it is saved for what carries the change; a passage that is not carrying it does not need real time.",
        },
      ],
      body: `${CONTENT_NOTE}

Structure is not a template. It is the answer to one question: **what makes the audience want the next minute?** David Ball's manual for reading plays gives that pull a chapter of its own, "Forwards: Hungry for Next" (ch. 9). Here are four answers, each on a piece you can study.

**1. The single sitting.** The whole piece happens in one continuous stretch of real time: a wait, a vigil, a confession, one chance meeting. *The Stronger* is built this way. One scene, "The corner of a ladies' cafe", on "Christmas eve", and nothing is skipped: the audience watches Mme. X. find out the truth at the speed of her own talk.

*Buys:* built-in tension, and no transitions to solve.
*Costs:* everything must be motivated by that one situation. Strindberg's answer is a rival who shares the café corner and never says a word.

**2. The frame and the excavation.** The speaker is in a present-tense situation and keeps going back. The present is the frame; the past is what is really being examined. *Krapp's Last Tape* is this structure in its plainest form. The Royal Court's record has the old man sitting "alone on his birthday", listening to tapes of his younger self. Elam gives the two ages: "a 69-year-old man" (p. 44) listening "to the voice of a younger, 39-year-old Krapp who is situated in the past, but whom we can hear in the present" (p. 45). The question this structure keeps asking is, in Elam's words, "Who is speaking when?" (p. 45).

*Buys:* range across years, with a present-tense engine.
*Costs:* the frame has to change too, or the present becomes a device for delivering the past.

**3. The list, the lesson, or the tour.** The speaker has an organizing pretext: a list they are reading, a subject they are explaining, a place they are showing you. *Every Brilliant Thing* runs on a list. One of its first producers sums it up: "You make a list of everything that's brilliant about the world. Everything worth living for." The same page calls it "A play about depression and the lengths we go to for those we love" (Paines Plough, n.d.). The list is the pretext; what is happening to the people underneath it is the story.

*Buys:* freedom of movement, and an easy relationship with the audience.
*Costs:* a list is not a story. **The change has to run underneath it**, and if it does not, you have a very good talk.

**4. The circle.** The speaker keeps returning to one thing they cannot approach directly, getting closer each time. The structure IS the avoidance. The Duke in *My Last Duchess* circles his late wife's looks and smiles; the poem's editor notes that his repeated words "define his idiolect but also his mind, circling back to the same topic again and again" (Browning, 1842/n.d.). He arrives, at lines 45 to 46, at "I gave commands", and even then he does not say what they were.

*Buys:* honesty about how people approach what they cannot say, and a strong ending when they finally arrive.
*Costs:* in this course's view, the riskiest of the four. Circling without progress is only repetition, and a writer usually cannot tell the difference from inside the draft.

**How to choose.** Ask what your material's engine already is. If there is a deadline or one meeting, use the single sitting. If the speaker is examining something, use the frame. If the piece wants to move freely, find the pretext. If it is about something unspeakable, the circle is honest, and set yourself a test: **name what is different on each pass.** If you cannot, you are repeating.

**What all four share.** In each one, the audience always knows what it is waiting for: Mme. X. to understand, the old Krapp to hear what his younger self recorded, the list to add up to something, the Duke to say it. That is the job of structure, and any shape that does it will work.

:::reveal Your piece uses a list as its organizing pretext, and audiences say it is charming but they drift. Diagnose it. ||| The list is probably carrying the piece on its own, with no change running underneath it. A list gives you freedom of movement and an easy relationship with the audience, and it is not a story: nothing about item nine makes an audience need item ten. The fix is to find what is changing in the owner ACROSS the list and make the items reveal it in an order that only works that way, so the sequence becomes necessary rather than pleasant. Paines Plough's own summary shows the two layers: the list is "everything worth living for"; the play is "about depression and the lengths we go to for those we love".

## Sources
- ${BALL} Locator: ch. 9, "Forwards: Hungry for Next", by title. [Found with AI]
- ${STRINDBERG} Locator: the cast list and the opening scene direction, p. 1. [Found with AI]
- ${ROYAL_COURT_KRAPP} Locator: "Synopsis". [Found with AI]
- ${ELAM} Locator: pp. 44 to 45 (PDF pp. 4 to 5). [Found with AI]
- ${PAINES_PLOUGH} Locator: the "Overview" panel. [Found with AI]
- ${BROWNING} Locator: ll. 45 to 46 and the editor's commentary on the Duke's repetitions. [Found with AI]`,
    },
    {
      slug: "mono-endings",
      title: "12 · Endings, and how long a solo piece runs",
      section: "Module 3 · Building it",
      objectives: [
        { text: "Write an ending that follows from the change instead of stopping or explaining.", standardCode: "11-12.W.3" },
        {
          text: "Explain how an author's choice of ending shapes a play's meaning, using The Stronger's last action as evidence.",
          standardCode: "CCSS.ELA-Literacy.RL.11-12.5",
        },
        { text: "Report a play's running time as its producer gives it, without turning four figures into a rule." },
      ],
      successCriteria: ["You can answer the Module 3 quiz items on the three failures and the three shapes of an ending, and the capstone's ending meets the rubric."],
      body: `${CONTENT_NOTE}

**An ending is not where the story stops. It is what the story says about the change.**

The turn is where the change becomes irreversible. The ending is what it meant. Aristotle's definition of an end has two halves: "An end, on the contrary, is that which itself naturally follows some other thing, either by necessity, or as a rule, but has nothing following it." A plot, he goes on, "must neither begin nor end at haphazard" (Aristotle, trans. 1999, ch. VII). An ending has to follow from what came before, and nothing can be left that needs to come after.

**Three ways an ending fails.**

**Failure one: it stops.** The events conclude and the lights go down, and the audience is left with information rather than a feeling. Archer told the story of Brieux's early play *Blanchette*, whose first third act was found too cynical and whose second was condemned as an anticlimax, so for a time the play was performed with no third act at all. "It did not end, but simply left off," Archer wrote, and he called the expedient "an evasion, not a solution, of the artist's problem" (Archer, 1912/2004, ch. XXI).

**Failure two: it explains.** The speaker tells the audience what the piece was about. Because a solo speaker can always turn and address the audience, this is very easy to do, and it takes away the one thing the audience came for, which is arriving at the meaning themselves.

**Failure three: a death the story has not earned.** Archer again: "A very great play may, and often must, end in death; but you cannot make a play great by simply killing off your protagonist" (ch. XXI). An ending that kills the speaker to avoid deciding what the change meant is the first failure in disguise.

**What works, in three shapes.**

- **The image.** A picture that holds the meaning without stating it, ideally an object or gesture set up earlier so that its return does the work.
- **The small action.** The speaker does one thing they could not have done at the start: the change made physical. It is often the strongest ending a solo piece has.
- **The withheld thing, finally said.** If the piece has been circling, arrival is the ending. It works once, and only if the withholding was real.

**One ending you can open today.** *The Stronger* ends on an image and a small action at once. Early in the play, unpacking the slippers she embroidered for her husband, Mme. X. says, "I can't bear tulips, but he wants tulips on everything." By the end she knows whose taste the tulips really were. The direction reads "[Rises and picks up slippers.]" (p. 8), she takes them, tulips and all, and her last line is "Now I'm going home to love him. [Goes.]" (p. 9). Nothing is explained. Whether that exit is strength or surrender is left to the audience: it is the question the play's title leaves open.

**The rule against explaining has one exception**, the rupture: a speaker who has avoided direct address all evening turns to the audience and says the thing plainly. That lands because the FORM changes, not because the content is stated.

**How long a solo piece runs.** A monodrama asks a lot of an audience: one voice, one rhythm, one point of view, and no relief from a second actor. Here are the running times of four plays in this course, each as its producer's page gave it when this course checked on December 25, 2026:

| Play | Running time | As given by |
| --- | --- | --- |
| *Not I* | "Duration 10 minutes" | its licensing house (Concord Theatricals, n.d.-b) |
| *Krapp's Last Tape* | "Duration 60 minutes (1 hour)", "No Intermission" | its licensing house (Concord Theatricals, n.d.-a) |
| *Every Brilliant Thing* | "approximately 75 minutes with no interval" | the State Theatre Company South Australia, for its 2023 production (State Theatre Company South Australia, 2023) |
| *Fires in the Mirror* | "a 90-minute performance" | *The Christian Science Monitor*, 1992 (Barr, 1992) |

Four plays are not a sample, so this course draws no rule from them about how long most solo pieces run, and a given production may run longer or shorter than its licensing page says. What the figures do show is range: these four run from ten minutes to ninety, and the length is a decision.

**The course's own advice, for any length:** mark every point in your draft where the texture changes, whether that is the address, the tense, the energy, or who the speaker is being. When a reader tells you they drifted, the long unmarked stretches are the first place to look.

:::reveal Why is "the small action" often the strongest ending available to a solo piece? ||| Because it makes the change physical and lets the audience arrive at the meaning themselves. The speaker does one thing they could not have done at the start, and the audience understands what it costs without being told. It avoids the first two failures at once: it is not merely stopping, because something happens, and it is not explaining, because nothing is stated. Mme. X. picking up the slippers and going home "to love him" is the model: one action, and the audience is left to judge it.

## Sources
- ${ARISTOTLE} Locator: ch. VII. [Found with AI]
- ${ARCHER} Locator: ch. XXI, "The Full Close". [Found with AI]
- ${STRINDBERG} Locator: the slippers early in the play; pp. 8 to 9 for the ending. [Found with AI]
- ${CONCORD_NOT_I} Locator: the cast and duration listing. [Found with AI]
- ${CONCORD_KRAPP} Locator: the cast and duration listing. [Found with AI]
- ${STATE_THEATRE} Locator: the running-time line. [Found with AI]
- ${CSM} Locator: the paragraph on the interviews and the 90-minute performance. [Found with AI]
- ${BALL} Locator: ch. 20, "Beginnings/Endings", by title. [Found with AI]`,
    },
    {
      slug: "mono-revision",
      title: "13 · Revision: the five passes",
      section: "Module 3 · Building it",
      objectives: [
        { text: "Run the five revision passes on a draft, in order.", standardCode: "11-12.W.4" },
        {
          text: "Ask a reader the two questions, and say how they differ from Liz Lerman's Critical Response Process.",
          standardCode: "CCSS.ELA-Literacy.W.11-12.5",
        },
      ],
      successCriteria: ["You can answer the Module 3 quiz items on the order of the passes and the two kinds of feedback, and the capstone's revision record names a real cut."],
      body: `A first draft of a solo piece is almost always too long, too explained, and too kind to its own best writing. Five passes, in order, because the order matters: structure first, sentences last.

**Pass 1: The change.** Write, in one sentence, what is different at the end. If you cannot, stop revising and solve that; nothing else will fix it. Then go through and mark every passage that carries the change. What is unmarked is now on trial.

**Pass 2: The address.** Read it as the listener you defined. Would the speaker say this, to them, this way? Mark every line that breaks it. Then check for drift: does the address change without a decision behind it?

**Pass 3: Scene and summary.** Find every summary passage doing work a scene should do, and every scene that is not carrying the change. Convert or cut. This is where a draft usually gets shorter and better at the same time.

**Pass 4: Explaining.** Hunt for the places you told the audience what to feel or what something meant. Cut them and see whether the piece still lands. It usually does, and the moment usually improves. **Keep the ones where removing them genuinely breaks understanding**, which is rarer than it feels.

**Pass 5: Sentences.** Only now. Rhythm, cuts, the shape of a line in a mouth. Do this before pass 1 and you will polish material that should not be there, then find you cannot cut it because it is beautiful.

**Then read it aloud, standing, in one go.** Not at a desk. It is the bridge into Monodrama II. Things you will only learn standing up: where you run out of breath, where you get bored of your own voice, where a transition that reads fine has no physical logic, and how long the piece actually runs.

**Two questions for a first reader, and only these two.** Give a draft to someone with: *"Where did you stop following?"* and *"What did you think it was about?"* The first tells you whether the withholding worked; the second, whether the change landed. Anything more invites them to redesign your piece.

**A fuller method, when you have a room.** Liz Lerman's Critical Response Process® is a structured feedback session with three roles (the artist or maker, the responders, and a facilitator) and "4 core steps":

1. **Statements of Meaning.** Responders say what was "meaningful, evocative, interesting, exciting, and/or striking" in the work.
2. **Maker as Questioner.** The maker asks the questions, and responders answer on topic.
3. **Neutral Questions.** Responders ask questions about the work. "Questions are neutral when they do not have an opinion couched in them."
4. **Permissioned Opinions.** Responders offer opinions only with the maker's permission, in the form "I have an opinion about _____, would you like to hear it?", and "The artist/maker has the option to say no" (Lerman, n.d.).

**Where the two differ.** The two questions need one reader and two minutes, and they test exactly two things, the withholding and the change, on a first draft. Lerman's process needs a group and a facilitator, starts from what the responders found meaningful, puts the maker's own questions first, and holds opinions back until the maker asks for them. Both protect the writer from having the piece redesigned by someone else: the two questions do it by being narrow, the Critical Response Process by its structure. Use the two questions on a first draft, and the full process when a group can give it the time.

**Revision does not end at the premiere.** Beckett kept revising *Krapp's Last Tape* after it opened. Elam writes that "He was continually changing Krapp's Last Tape, restlessly revising and adapting it for new productions" (p. 45), and that it was "probably the first time that Beckett realised that a text for the stage is not a fixed literary object but a kind of provisional artefact, that has to be reinvented every time it goes on stage" (Elam, 2012, p. 46). A solo script is revised again every time someone stands up to perform it, so your draft is a draft for longer than you think.

**If you want a manual.** Ball's *Backwards and Forwards* closes with a chapter called "Rereading" (ch. 21). This course cites it by title only.

:::reveal Why does the revision order put sentences last, and what goes wrong if you do them first? ||| Because polishing produces attachment. A passage you have made beautiful is much harder to cut, so if you do sentence work before structural work, you build sunk cost into exactly the material that structural revision would remove. You then find yourself defending a scene because the writing is good rather than because it carries the change, which is the "it really happened" error from lesson 7 in a different costume.

## Sources
- ${LERMAN} Locator: the roles and the "4 core steps". [Found with AI]
- ${ELAM} Locator: pp. 45 to 46 (PDF pp. 5 to 6). [Found with AI]
- ${BALL} Locator: ch. 21, "Rereading", by title. [Found with AI]`,
    },
    {
      slug: "mono-drill",
      title: "14 · Drill: diagnose the draft",
      section: "Module 3 · Building it",
      objectives: [{ text: "Diagnose a draft against the six terms and the five passes.", standardCode: "11-12.W.4" }],
      successCriteria: ["Eight of the ten items answered with the term, the diagnosis or the fix."],
      body: `Short typed answers, checked forgivingly. Each prompt is a failure that shows up in solo drafts, and each one points back to the lesson that teaches the fix.`,
      exercise: {
        instructions: "Name the term, the diagnosis or the fix, in a few words.",
        items: [
          {
            prompt: "A moving piece where nothing is different at the end. What is missing?",
            answer: "the change",
            accept: ["change", "there is no change", "a change"],
            explanation:
              "A story with no change is an anecdote, however well written. It is the first question asked of any draft in this series (lesson 2).",
          },
          {
            prompt: "The speaker would say these words identically to a mirror or a stadium. What is undefined?",
            answer: "the audience, who the speaker is talking to",
            accept: ["the address", "who they are talking to", "the listener", "the audience"],
            explanation:
              "With no defined listener nothing is at stake in the telling, so the speech is a delivery rather than an action (lesson 6).",
          },
          {
            prompt: "The audience is told the mother was cruel, never shown it. Which pair is out of balance?",
            answer: "scene and summary, too much summary",
            accept: ["scene and summary", "too much summary", "summary over scene"],
            explanation:
              "Telling is faster and weaker. Scene the moments the change runs through; a solo speaker can explain endlessly, and nothing stops them (lesson 9).",
          },
          {
            prompt: "What do you call the moment the change becomes irreversible?",
            answer: "the turn",
            accept: ["turn", "the reversal", "reversal"],
            explanation:
              "It is distinct from the ending, which is what the story says about the change. Aristotle's older name for one kind of turn is the reversal, \"a change by which the action veers round to its opposite\" (lesson 2).",
          },
          {
            prompt: "A list-structured piece is charming but audiences drift. What is missing underneath?",
            answer: "the change running under the list",
            accept: ["a change", "the change", "nothing changes across the list"],
            explanation:
              "A list gives freedom of movement and is not a story. Nothing about item nine makes an audience need item ten unless something is changing across them (lesson 11).",
          },
          {
            prompt: "The piece ends with the speaker explaining what it all meant. What should replace it?",
            answer: "an image or a small action",
            accept: ["a small action", "an image", "show it, do not state it", "an action"],
            explanation:
              "Explaining takes away the audience's chance to arrive at the meaning themselves. A small action the speaker could not have done at the start is often the strongest option (lesson 12).",
          },
          {
            prompt: "Your piece moves between two times but the signal keeps changing. What breaks?",
            answer: "the audience stops trusting the signal",
            accept: ["they stop following", "the audience stops tracking", "trust in the signal"],
            explanation:
              "Fix one consistent marker and use it every time. When it varies, the audience waits politely instead of following (lesson 8).",
          },
          {
            prompt: "In the revision order, which pass comes LAST and why?",
            answer: "sentences, because polishing creates attachment",
            accept: ["sentences", "sentence work last", "line editing last"],
            explanation:
              "Polish first and you build sunk cost into material that structural revision should remove, then defend it for being beautiful (lesson 13).",
          },
          {
            prompt: "Name one of the two questions worth asking a first reader.",
            answer: "where did you stop following",
            accept: ["what did you think it was about", "where they stopped following", "where did you lose the thread"],
            explanation:
              "Those two test whether the withholding worked and whether the change landed. Anything more invites the reader to redesign your piece (lesson 13).",
          },
          {
            prompt: "A speaker circles a subject repeatedly. What test tells you it is progressing rather than repeating?",
            answer: "name what is different on each pass",
            accept: ["what changes each time", "say what is new on each pass", "each pass must add something"],
            explanation:
              "The circle is the riskiest structure, and a writer usually cannot tell repetition from progress from inside the draft (lesson 11).",
          },
        ],
      },
    },
    {
      slug: "mono-quiz-3",
      title: "15 · Knowledge check: building it",
      section: "Module 3 · Building it",
      objectives: [{ text: "Check that you can choose a structure, end on the change, report a runtime honestly, and revise in order." }],
      successCriteria: ["Eight of ten correct (80 percent)."],
      quiz: QUIZ_BUILDING,
    },

    // ══════════════ MODULE 4 · CLOSE ══════════════
    {
      slug: "mono-capstone",
      title: "16 · Capstone: a performable draft",
      section: "Module 4 · Close",
      lessonType: "assignment",
      objectives: [
        { text: "Finish a performable solo draft with its five supporting notes.", standardCode: "11-12.W.3" },
        {
          text: "Write a narrative that orients the listener, sequences events toward a turn, and ends on what the change meant.",
          standardCode: "CCSS.ELA-Literacy.W.11-12.3",
        },
      ],
      successCriteria: ["Your submission meets every row of the rubric below."],
      body: `One solo piece, finished enough to stand up and perform. Not a full-length play: the short form is where the decisions are visible and where you can actually complete a draft.

**Choose a length.**

- **Class track: 8 to 10 minutes** of stage time. Written for a class period and a class's reading load.
- **Open track: 15 to 20 minutes.** For a writer working alone or toward a festival slot.

Both tracks hand in the same six things and are judged on the same rubric.

**What to hand in.**

**1. The one-line spine.** Before anything else: *the change* in one sentence, and *the owner* in one phrase. If these are not clear, the rest will not be either, and this is the part most worth a second opinion.

**2. The address, named.** Who the audience is to your speaker, in one sentence, at the top of the script. Say also whether it changes at any point, and why.

**3. The draft itself.** At your track's length. Include whatever staging notes you need to make the text readable, and no more.

**4. A structure note.** Which of the four structures you used (lesson 11), and where your turn is: which line, and why that is where the change becomes irreversible.

**5. The revision record.** What you cut, and what it cost you to cut it. **Name one passage you removed that you liked**, because that is the pass most writers skip and the one that most improves a draft.

**6. If real people are in it**, a paragraph on how you handled them, against the Oral History Association's points from lesson 7: who is identifiable; whether you sought their consent and told them they could refuse; whether you offered them the chance to review what you wrote; and how you kept their words "true to the words and meanings offered by the narrator" (Oral History Association, 2018b). Say too whether the least flattering material is necessary to the change, and whether you could perform this with them in the room.

**Read it aloud, standing, before you hand it in.** Not optional, and it will change the draft. Say in your submission what standing up taught you that the page did not.

**The rubric.**

| Criterion | Meets the standard when | Standard |
| --- | --- | --- |
| Orientation | the opening sets out the situation and its significance, establishes the speaker's point of view, and names or implies the listener | 11-12.W.3a; W.11-12.3a |
| Sequence | events build on one another toward the turn, and the structure note names the structure and the turn's line | 11-12.W.3b, d; W.11-12.3c |
| Technique | at least one moment is scened rather than summarized; place and time come from named details, not a set | 11-12.W.3c, e; W.11-12.3b, d |
| Ending | the ending follows from the change and does not explain itself | 11-12.W.3f; W.11-12.3e |
| Revision | the record shows a real cut and a new approach tried | 11-12.W.4a; W.11-12.5 |
| Real people | identifiable people are handled to the OHA points in lesson 7: consent sought, review offered, words not twisted | this course's own standard (no state code) |

**Two things that fail the rubric outright:** a script with no change, and a script that puts invented words in a real, identifiable person's mouth. The first is an anecdote; the second crosses the line lesson 7 draws between shaping and inventing.

**What a strong submission looks like.** A clear change, a listener you can name, at least one moment scened rather than summarized, an ending that does not explain itself, and honesty about what did not work. **A draft with an admitted weakness scores better than one claiming none**, because the first can be revised and the second cannot.

**Monodrama II** takes this draft and puts it on its feet: direct address as a physical problem, staging with nothing, rehearsing alone, and what changes when the audience is real.

## Sources
- ${OHA_ETHICS} Locator: the paragraphs on informed consent, narrator review, and using oral sources. [Found with AI]`,
    },
    {
      slug: "mono-review-and-sources",
      title: "17 · Cumulative review and sources",
      section: "Module 4 · Close",
      objectives: [{ text: "Open each source this course cites and find the place it points to." }],
      successCriteria: ["You can follow any locator below to the page, chapter or line it names."],
      body: `**The six terms**, which every course in this series shares: the change (what is different at the end), the owner (whose change it is), want and obstacle (both concrete enough to point at), withholding (what the audience does not know yet, and when), scene and summary (real time against compressed), and the turn (when the change becomes irreversible).

**A story with no change is an anecdote.** First question, every draft.

**One performer removes every support a cast gives**, which is this course's argument for teaching the six terms on a monodrama first.

**Four kinds:** the dramatic monologue, the direct-address solo show, the testimony or verbatim piece, and the fractured memory piece. Choose by what the material needs.

**Two whole pieces, free:** *The Stronger*, which turns on printed page 5, and *My Last Duchess*, which turns at lines 45 to 46. In both, a listener who never speaks decides what the speech is for.

**Who the audience is to your speaker decides everything else**, and it is your answer to Archer's 1912 objection to the soliloquy. Undefined address produces fluent, inert work. Drifting address loses people without their noticing.

**"It really happened" is not an argument for keeping something**, and shaping real material is not lying. The line is inventing a real person's words. For the people in your story, the Oral History Association's consent, review and context rules are the standard this course borrows.

**A named detail beats a built set**, because the audience builds the rest. Fix one transition signal and never vary it.

**Scene what the change runs through; summarize the rest.** A solo speaker can always explain, which is the form's biggest temptation.

**Unreliability only works if the audience can detect it.** Plant the evidence early, as Browning does with the Duke's "skill / In speech".

**Four structures:** the single sitting, the frame and the excavation, the list or tour, and the circle. All four work by making the audience always know what it is waiting for.

**An ending is what the story says about the change**, not where it stops. Image, small action, or the withheld thing finally said. Do not explain.

**Length is a decision.** The course's examples run from ten minutes to ninety, as their producers list them. Mark every change of texture in your draft.

**Revise structure first, sentences last**, or you will polish what should be cut and then defend it.

:::reveal Without looking back, name the six terms and give the one-sentence test for the first one. ||| The change, the owner, want and obstacle, withholding, scene and summary, and the turn. The test for the change: what is different at the end from the beginning? If the only thing that changed is that the audience now knows more, the change belongs to them rather than to the owner, and what you have is an anecdote rather than a story.

**How to open each source.** Free to read online: Aristotle and Archer (Project Gutenberg), *The Stronger* (the Internet Archive scan and Project Gutenberg eBook 8499), *My Last Duchess* (Representative Poetry Online), Elam's article (open access), and every theater, newspaper, magazine and association page below. Books to buy or borrow from a library: Ball, Brook, Bonney, and the published scripts of the five modern plays (Beckett, Smith, Wright, Macmillan). Each entry says where in the source to look.

## Sources
- ${ARISTOTLE} Locator: chs. VII, XI and XVIII. [Found with AI]
- ${ARCHER} Locator: chs. III, "Dramatic and Undramatic"; IX, '"Curiosity" and "Interest"'; XVII, "Keeping a Secret"; XXI, "The Full Close"; XXIII, "Dialogue and Details". [Found with AI]
- ${BALL} Locator: chs. 4, 5, 9, 19, 20 and 21, by title; a book to buy or borrow. [Found with AI]
- ${BROOK} Locator: the opening sentence, as the publisher prints it; a book to buy or borrow. [Found with AI]
- ${BONNEY} Locator: further reading; a book to buy or borrow. [Found with AI]
- ${STRINDBERG} Locator: printed pp. 1 to 9 (scan pp. 209 to 218). [Found with AI]
- ${BROWNING} Locator: ll. 1 to 56 and the editor's notes and commentary. [Found with AI]
- ${ELAM} Locator: pp. 43 to 46 (PDF pp. 3 to 6). [Found with AI]
- ${ROYAL_COURT_KRAPP} Locator: "Play Details" and "Synopsis". [Found with AI]
- ${ROYAL_COURT_NOT_I} Locator: "Synopsis". [Found with AI]
- ${CONCORD_KRAPP} Locator: the cast and duration listing. [Found with AI]
- ${CONCORD_NOT_I} Locator: the history paragraph, the summary, and the cast and duration listing. [Found with AI]
- ${BECKETT} Locator: the published text of Krapp's Last Tape; a book to buy or borrow. [Found with AI]
- ${CSM} Locator: the opening paragraphs. [Found with AI]
- ${NEH_SMITH} Locator: the paragraphs on Fires in the Mirror and on her interview method. [Found with AI]
- ${HUMANITIES} Locator: Smith's answers on recording and learning interviews. [Found with AI]
- ${SIGNATURE} Locator: pp. 3 and 8. [Found with AI]
- ${SMITH} Locator: the published text; a book to buy or borrow. [Found with AI]
- ${PLAYWRIGHTS_HORIZONS} Locator: the production header. [Found with AI]
- ${PLAYBILL} Locator: the paragraphs on the interview transcripts and the Stasi files. [Found with AI]
- ${WINDY_CITY} Locator: the production box, the opening paragraphs, and the note on the feminine. [Found with AI]
- ${WRIGHT} Locator: the published text; a book to buy or borrow. [Found with AI]
- ${STATE_THEATRE} Locator: the first-performance sentence, the paragraphs on the audience, the house lights and the setting, and the running-time line. [Found with AI]
- ${PAINES_PLOUGH} Locator: the "Overview" panel. [Found with AI]
- ${MACMILLAN} Locator: the published text; a book to buy or borrow. [Found with AI]
- ${OHA_PRINCIPLES} Locator: the heading, "Adopted October, 2018", and the list of the documents it holds. [Found with AI]
- ${OHA_ETHICS} Locator: the paragraphs on informed consent, narrator review, and using oral sources. [Found with AI]
- ${LERMAN} Locator: the roles and the "4 core steps". [Found with AI]`,
    },
    {
      slug: "mono-final",
      title: "18 · Final assessment",
      section: "Module 4 · Close",
      objectives: [{ text: "Show that you can use the six terms, read a solo piece closely, and make the writing decisions this course teaches." }],
      successCriteria: ["Eight of ten correct (80 percent)."],
      quiz: QUIZ_FINAL,
    },
  ],

  // The course glossary (brief question 3, rubric D2a), seeded to course_glossary_terms by seedAuthoredCourse. "Beat" and
  // "button", named in lesson 2, are left out: no approved source defines them, and the course does not either.
  glossary: [
    {
      term: "the change",
      definition: "What is different at the end of a story from the beginning. A story with no change is an anecdote.",
      lessonSlug: "mono-the-six-terms",
    },
    {
      term: "the owner",
      definition: "Whose change it is: the one the change happens to, who is not always the speaker.",
      lessonSlug: "mono-the-six-terms",
    },
    {
      term: "want and obstacle",
      definition: "What the owner is trying to get, and what is in the way. Both must be concrete enough to point at.",
      lessonSlug: "mono-the-six-terms",
    },
    {
      term: "withholding",
      definition:
        "What the audience does not know yet, and when they learn it. A question of timing: telling the audience early and letting them watch a character who does not know is a withholding decision too.",
      lessonSlug: "mono-the-six-terms",
    },
    {
      term: "scene and summary",
      definition:
        "Scene is real time, shown, with the words as they were said; summary is compressed and told. Scene the moments the change runs through, and summarize the rest.",
      lessonSlug: "mono-scene-and-summary",
    },
    {
      term: "the turn",
      definition: "The moment the change becomes irreversible. It is not the ending, which is what the story says about the change.",
      lessonSlug: "mono-the-six-terms",
    },
    {
      term: "reversal",
      definition:
        "Aristotle's word, in Butcher's translation, for \"a change by which the action veers round to its opposite\". In this series, a reversal is a turn.",
      lessonSlug: "mono-the-six-terms",
    },
    {
      term: "recognition",
      definition:
        "Aristotle's word, in Butcher's translation, for \"a change from ignorance to knowledge\". In this series, a recognition is the end of a piece of withholding.",
      lessonSlug: "mono-the-six-terms",
    },
    {
      term: "reveal",
      definition: "Theater's word for the moment the audience or a character learns what was kept from them: in this series, the end of a piece of withholding.",
      lessonSlug: "mono-the-six-terms",
    },
    {
      term: "monodrama",
      definition: "A play for one performer. This course treats it as the form that exposes all six terms at once, because no cast is there to hide a weak story.",
      lessonSlug: "mono-what-this-is",
    },
    {
      term: "dramatic monologue",
      definition:
        "One character, in a situation, speaking to someone in the scene while the audience overhears. Browning's My Last Duchess is one.",
      lessonSlug: "mono-the-forms",
    },
    {
      term: "direct address",
      definition: "A performer speaking to the audience, knowing they are there. It needs the audience to be given a role, or it drifts into lecture.",
      lessonSlug: "mono-the-forms",
    },
    {
      term: "soliloquy",
      definition:
        "A speech a character makes alone, speaking thoughts aloud. Archer called it an anachronism in the serious drama of 1912 except in a crisis; a solo piece answers him by deciding why its speaker speaks, and to whom.",
      lessonSlug: "mono-who-is-the-audience",
    },
    {
      term: "verbatim theater",
      definition:
        "Theater built from the recorded words of real people. Its makers may edit to shape the form but, in Signature Theatre's definition, \"never create new text for the people they portray\".",
      lessonSlug: "mono-truth-and-permission",
    },
    {
      term: "unreliable speaker",
      definition:
        "A speaker the audience can see through: the evidence is in their own account, and the audience understands something they do not. It only works if the audience can detect it.",
      lessonSlug: "mono-scene-and-summary",
    },
  ],
};

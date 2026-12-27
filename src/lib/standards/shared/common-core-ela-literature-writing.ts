// Common Core ELA, grades 11-12: the Reading Standards for Literature and the Writing Standards, mapped once and adopted
// by the states that carry them.
//
// WHY A SECOND COMMON CORE FILE. common-core-ela.ts holds the literacy strands (RH, RI, WHST) that the history courses
// earned, read on thecorestandards.org in July 2026, and every state's adoption of it says those are the strands this
// catalog touches. These six codes came with Monodrama I (2026-12-26) and were read on a different document, the CCSSO's
// own PDF (thecorestandards.org answered with a verification page that day). Keeping them in their own framework gives
// them their own source link and fetch date, and gives each state an adoption note that says what was checked for THESE
// codes in THAT state's document, rather than stretching notes written for other strands.
//
// Each adopting state's document was read for these six codes on 2026-12-26 (notes:
// plans/sources-packets/_monodrama-writing-build-notes.md, "Common Core by state"). States whose text differs carry an
// `exclude` with the state's own wording; states that replaced the Common Core (Washington in 2026, Rhode Island in 2021)
// do not adopt this file and say so under "What we don't claim". The W.11-12.5 parenthetical's page reference ("on page
// 55") is a cross-reference inside each printed document and differs from one document to the next; it is not treated as
// a variance.

import type { SharedFramework } from "../types";

export const COMMON_CORE_ELA_LITERATURE_WRITING: SharedFramework = {
  id: "ccss-ela-lit-w",
  subject: "English/Language Arts",
  name: "Common Core State Standards for English Language Arts & Literacy",
  publisher: "Common Core State Standards Initiative (CCSSO and NGA Center)",
  version: "Grades 11-12: Reading Standards for Literature and Writing Standards",
  sourceUrl: "https://learning.ccsso.org/wp-content/uploads/2022/11/ADA-Compliant-ELA-Standards.pdf",
  fetchedOn: "2026-12-26",
  standards: [
    {
      code: "CCSS.ELA-Literacy.RL.11-12.1",
      text: "Cite strong and thorough textual evidence to support analysis of what the text says explicitly as well as inferences drawn from the text, including determining where the text leaves matters uncertain.",
      claimIds: ["storytelling.stated-versus-meant"],
      coverage: "full",
      note: "Monodrama I's self-checks are graded against printed pages of Strindberg's The Stronger and line numbers of Browning's My Last Duchess, including what each text leaves open (the Duke never says what his commands were). PDF p. 38.",
    },
    {
      code: "CCSS.ELA-Literacy.RL.11-12.3",
      text: "Analyze the impact of the author's choices regarding how to develop and relate elements of a story or drama (e.g., where a story is set, how the action is ordered, how the characters are introduced and developed).",
      claimIds: ["storytelling.structure-choices"],
      coverage: "full",
    },
    {
      code: "CCSS.ELA-Literacy.RL.11-12.5",
      text: "Analyze how an author's choices concerning how to structure specific parts of a text (e.g., the choice of where to begin or end a story, the choice to provide a comedic or tragic resolution) contribute to its overall structure and meaning as well as its aesthetic impact.",
      claimIds: ["storytelling.structure-choices"],
      coverage: "full",
    },
    {
      code: "CCSS.ELA-Literacy.RL.11-12.6",
      text: "Analyze a case in which grasping point of view requires distinguishing what is directly stated in a text from what is really meant (e.g., satire, sarcasm, irony, or understatement).",
      claimIds: ["storytelling.stated-versus-meant"],
      coverage: "full",
      note: "The unreliable speaker is taught on two complete texts: the Duke's claim to lack \"skill / In speech\" inside an expert speech, and Mme. X.'s claim to be \"the stronger one\".",
    },
    {
      code: "CCSS.ELA-Literacy.W.11-12.3",
      text: "Write narratives to develop real or imagined experiences or events using effective technique, well-chosen details, and well-structured event sequences. a. Engage and orient the reader by setting out a problem, situation, or observation and its significance, establishing one or multiple point(s) of view, and introducing a narrator and/or characters; create a smooth progression of experiences or events. b. Use narrative techniques, such as dialogue, pacing, description, reflection, and multiple plot lines, to develop experiences, events, and/or characters. c. Use a variety of techniques to sequence events so that they build on one another to create a coherent whole and build toward a particular tone and outcome (e.g., a sense of mystery, suspense, growth, or resolution). d. Use precise words and phrases, telling details, and sensory language to convey a vivid picture of the experiences, events, setting, and/or characters. e. Provide a conclusion that follows from and reflects on what is experienced, observed, or resolved over the course of the narrative.",
      claimIds: ["storytelling.solo-narrative-writing"],
      coverage: "full",
      note: "Monodrama I's capstone is a complete solo narrative scored on a rubric whose rows follow a to e. PDF p. 46.",
    },
    {
      code: "CCSS.ELA-Literacy.W.11-12.5",
      text: "Develop and strengthen writing as needed by planning, revising, editing, rewriting, or trying a new approach, focusing on addressing what is most significant for a specific purpose and audience. (Editing for conventions should demonstrate command of Language standards 1–3 up to and including grades 11–12 on page 55.)",
      claimIds: ["storytelling.solo-revision"],
      coverage: "partial",
      note: "Partial: Monodrama I teaches planning, revising, rewriting and trying a new approach (five ordered passes, two reader questions, a revision record naming a real cut); it does not teach editing for conventions, the Language standards the parenthetical names.",
    },
  ],
};

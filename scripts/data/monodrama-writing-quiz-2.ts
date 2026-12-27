// Module 2 quiz for "Monodrama I: Writing the Solo Piece" (scripts/data/monodrama-writing-course.ts): the
// decisions, lessons 6 to 9 (who the audience is to the speaker; true stories and what you owe the people in
// them; building a place and a time with no set; scene, summary and the reliability problem).
//
// Written 2026-12-26 from the rebuilt lesson text, which rests on the sources packet BAM approved (task 489) and
// the brief he approved (task 492). Every question cites the lesson that teaches it (sourceLessonSlug), and every
// fact, quotation and page reference in a prompt, option or explanation is one the lesson itself prints.
// Options are written to full length balance (scripts/check-length-balance.ts); to fix a question, edit option
// text only, never the prompt (questionKey hashes it) or the order.

import type { QuizContent } from "../../src/lib/quiz";

export const QUIZ_DECISIONS: QuizContent = {
  passingScore: 80,
  questionsPerAttempt: 10,
  shuffleOptions: true,
  questions: [
    {
      prompt: "The lesson names one question that decides more than any other in a solo draft, and that most drafts have never answered. What is it?",
      options: [
        "Who the speaker thinks the audience is, tonight",
        "How many minutes the finished piece should run",
        "Which of the four structures the draft follows",
        "Whether the material really happened as told",
      ],
      correctIndex: 0,
      explanation:
        "The lesson opens on it: your speaker is talking, so to whom, in the room, tonight? Running time and structure are later decisions, and whether the material happened is lesson 7's question, where \"it really happened\" is not an argument for anything.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "Archer, writing in 1912 about the plays of his day, called the soliloquy what, in modern serious drama?",
      options: [
        "The purest form of drama",
        "A disturbing anachronism",
        "A device fit only for verse",
        "The actor's finest test",
      ],
      correctIndex: 1,
      explanation:
        "His words: \"In modern serious drama, therefore, the soliloquy can only be regarded as a disturbing anachronism\" (ch. XXIII). He did not praise it as pure drama or as a test of acting; he allowed it only one excuse and one exception.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "What one exception did Archer allow, under which a character may risk a soliloquy?",
      options: [
        "A play written in verse rather than in plain prose",
        "A speech given to the audience by a narrator",
        "A character in a crisis that justifies speaking",
        "A comic scene where realism matters much less",
      ],
      correctIndex: 2,
      explanation:
        "A character in \"such a crisis\" may \"risk a soliloquy, not only without reproach, but with conspicuous psychological justification\". Verse, narrators and comedy are not what he named: the exception rests on the character's crisis.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "Archer allowed one excuse for a speech made alone. How did he describe such a speech?",
      options: [
        "A confession owed to the audience which would otherwise be withheld",
        "A summary of the plot which the audience would otherwise have missed",
        "A rehearsal of speech which the character means to deliver later on",
        "An externalization of thought which would in reality remain unuttered",
      ],
      correctIndex: 3,
      explanation:
        "The lesson quotes him: a speech alone is \"an externalization of thought which would in reality remain unuttered\". It is thought made audible, not a plot summary or a confession owed to anyone.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "According to the lesson, how does a solo piece answer Archer's objection to the soliloquy?",
      options: [
        "By deciding why this person speaks aloud, and to whom",
        "By writing every speech in verse, as older plays did",
        "By cutting the speech to under ten minutes of stage time",
        "By giving the speaker a second actor who answers back",
      ],
      correctIndex: 0,
      explanation:
        "\"Why is this person speaking aloud, and to whom? If you can answer that, the objection falls away.\" Adding a second actor who answers would stop it being a solo piece; length and verse do not touch Archer's point.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "In the lesson's table, what becomes possible when the audience is \"Nobody. They overhear\"?",
      options: [
        "Warmth, and a range of movement across time and place",
        "Total privacy, and the speaker can be wrong about themselves",
        "A real event with real risk, because the crowd has a job",
        "Focus, because every single line is aimed at one person",
      ],
      correctIndex: 1,
      explanation:
        "The overheard row buys \"Total privacy. The speaker can be wrong about themselves\". Warmth and range belong to the general listener, focus to a specific person in the scene, and real risk to a crowd with a job.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "In the same table, what becomes impossible when the audience only overhears?",
      options: [
        "Being wrong about yourself",
        "Ranging across the years",
        "Asking anything of the audience",
        "Letting self-deception show",
      ],
      correctIndex: 2,
      explanation:
        "If nobody is being spoken to, nobody can be asked for anything. Being wrong about yourself is what this row makes possible, and visible self-deception belongs to the row where the speaker talks to themselves.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "Which piece does the lesson give as its example of the audience being \"Nobody. They overhear\"?",
      options: [
        "The Duke, speaking to his silent visitor",
        "Every Brilliant Thing, with its house lights on",
        "Mme. X., talking to her silent rival, Mlle. Y.",
        "Krapp, alone with his tapes on his birthday",
      ],
      correctIndex: 3,
      explanation:
        "Krapp is alone with his tapes, so the audience overhears. The Duke and Mme. X. are the table's examples of a specific person in the scene: each speaks to someone present who never answers.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "What does the address \"A specific person in the scene\" make impossible?",
      options: [
        "Anything the speaker would not say to that person",
        "Any line aimed at a single, focused listener",
        "Any shift in time from the present into the past",
        "Any detail the audience would need to build a set",
      ],
      correctIndex: 0,
      explanation:
        "Every line is aimed at that person, so nothing the speaker would not say to them can be said. Aimed lines are what this address makes possible, not what it rules out.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "Which two pieces does the table give for the address \"A specific person in the scene\"?",
      options: [
        "Krapp's Last Tape and Not I",
        "My Last Duchess and The Stronger",
        "Every Brilliant Thing and Not I",
        "Fires in the Mirror and Krapp",
      ],
      correctIndex: 1,
      explanation:
        "The table names the Duke's \"Sir\" in My Last Duchess and Mlle. Y. in The Stronger. Krapp is the overheard example, and Every Brilliant Thing is the crowd with a job.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "What does a general listener (\"you\") buy, and what does it cost, according to the table?",
      options: [
        "Total privacy; it costs any request of the audience",
        "Focus on one person; it costs range across years",
        "Warmth and range across time; it costs precision",
        "A real event and risk; it costs control of the piece",
      ],
      correctIndex: 2,
      explanation:
        "The general listener buys \"Warmth, and range across time\" and costs \"Precision. Easy to slide into lecture\". The other pairs belong to the overheard row, the specific person and the crowd with a job.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "When the audience is the speaker themselves, what does the table say becomes possible, and what is lost?",
      options: [
        "Warmth becomes possible; precision is lost entirely",
        "Real risk becomes possible; control is lost to others",
        "Focus becomes possible; free movement in time is lost",
        "Self-deception becomes visible; sustained plot is lost",
      ],
      correctIndex: 3,
      explanation:
        "Talking to oneself makes \"Self-deception\" visible and costs \"Sustained plot. It tends to circle\". Warmth for precision is the general listener's trade, and risk for control is the crowd's.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "Why does the lesson say that in Every Brilliant Thing \"The form is doing the argument\"?",
      options: [
        "The audience takes part in keeping someone alive",
        "The house lights stay on so the audience can read",
        "The actor improvises every word of the script nightly",
        "The audience votes on how the story should end",
      ],
      correctIndex: 0,
      explanation:
        "\"The play is about keeping someone alive, and the audience takes part in it rather than watching it described.\" The guide says the scenes are improvised but directed by the actor, which is not the same as improvising every word, and it describes no vote.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "According to the State Theatre Company South Australia's guide, how are the scenes in which audience members play roles run?",
      options: [
        "Scripted, and rehearsed before the show",
        "Improvised, but directed by the actor",
        "Improvised, and run by a stage manager",
        "Scripted, but read from cards by the crowd",
      ],
      correctIndex: 1,
      explanation:
        "The guide: \"These scenes are improvised, but directed by the actor.\" Nothing is rehearsed with the audience beforehand, and the actor, not a stage manager, directs them.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "In Every Brilliant Thing, what do some audience members read out loud, per the guide the lesson quotes?",
      options: [
        "Letters written by the narrator's mother",
        "Lines from a script handed out at the door",
        "Items from the list of brilliant things",
        "Their own reasons, written on the night",
      ],
      correctIndex: 2,
      explanation:
        "Some audience members \"read out loud items from the list of brilliant things, which have been handed to them by the actor\". The items come from the actor, not from a script handed out at the door or from the audience's own writing.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "Mme. X. and the Duke both talk to someone in the scene who never answers. What does the lesson call that?",
      options: [
        "The soliloquy Archer called an anachronism",
        "Direct address with no defined listener",
        "A crowd with a job, reduced to one person",
        "The dramatic monologue's oldest trick",
      ],
      correctIndex: 3,
      explanation:
        "The lesson: \"That is the dramatic monologue's oldest trick.\" It is not a soliloquy, because someone is listening, and it is not undefined address, because the listener is named and present.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "Why, according to the lesson, does a listener who cannot reply help a dramatic monologue?",
      options: [
        "It makes the speaker reveal more than they mean to",
        "It lets the actor rest while the listener is silent",
        "It spares the writer from writing any real dialogue",
        "It keeps the audience from noticing the speaker lies",
      ],
      correctIndex: 0,
      explanation:
        "\"A listener who cannot reply makes the speaker reveal more than they mean to.\" The silence draws the speaker out; it does not hide anything from the audience, which learns more, not less.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "The lesson says the two pieces read in lesson 4 use the second row of the table, not the first. Why not the first?",
      options: [
        "Both speakers talk straight out to the theater crowd",
        "Both speakers talk to someone present, not to nobody",
        "Both speakers talk only to themselves, in private",
        "Both speakers hand their audience a job to perform",
      ],
      correctIndex: 1,
      explanation:
        "The first row is \"Nobody. They overhear\". Mme. X. and the Duke each address a specific person in the scene, which is the second row. Neither speaks to the theater audience or gives it a job.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "A draft sounds like a good personal essay read aloud: fluent, warm, and inert. Which failure mode does the lesson name?",
      options: [
        "Address that drifts",
        "Too much scene",
        "Undefined address",
        "Unearned ending",
      ],
      correctIndex: 2,
      explanation:
        "Undefined address \"produces the piece that sounds like a good personal essay read aloud: fluent, warm, and inert, because nothing is at stake in the telling.\" Drift is the other failure: an address that keeps changing without a decision.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "What test does the lesson give for undefined address?",
      options: [
        "Would the speaker say it the same way on page two and page nine?",
        "Would a stranger in the audience know the speaker's real name?",
        "Would the piece still run under an hour with the lights down?",
        "Would the speaker say it the same way to a mirror or a stadium?",
      ],
      correctIndex: 3,
      explanation:
        "\"If the speaker would say this the same way to a mirror, a diary and a stadium, they are not talking to anyone.\" Saying it the same way across pages is consistency, not the test; the lesson's test is about the listener.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "\"Page two is a confession to a jury, page nine is a chat with the crowd, page fourteen is private thought, and none of the shifts are marked.\" What does the lesson say the audience does?",
      options: [
        "They simply stop leaning in, without noticing why",
        "They complain that the piece has no clear ending",
        "They follow easily, because variety holds them",
        "They try to answer the speaker out loud in the hall",
      ],
      correctIndex: 0,
      explanation:
        "\"The audience does not consciously notice; they simply stop leaning in.\" Unmarked shifts do not hold them with variety: drift loses them quietly.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "What does the lesson tell you to write at the top of the page before you draft?",
      options: [
        "The running time you are aiming for, in minutes",
        "Who the speaker is talking to, in one sentence",
        "The turn, quoted as the speaker will say it",
        "A list of every real person who appears in it",
      ],
      correctIndex: 1,
      explanation:
        "\"Write the answer at the top of the page before you draft\", the answer to whom the speaker is talking, as in \"She is talking to the daughter who did not come.\" The turn and the running time are later decisions.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "A piece begins in private thought and breaks into direct appeal at the turn. What does the lesson say about this?",
      options: [
        "It always fails, because address must never change",
        "It works only if a blackout marks the change",
        "It works when it is a decision, and fails as drift",
        "It fails unless the audience is given a job",
      ],
      correctIndex: 2,
      explanation:
        "\"You may change it on purpose ... That works when it is a decision and fails when it is drift.\" The lesson does not forbid a change of address; it forbids an unchosen one.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "The lesson's sample address line is \"She is talking to the daughter who did not come.\" What does such a line give every later line?",
      options: [
        "A rule that the daughter must speak by the end",
        "A reason to cut every reference to the past",
        "A setting the audience can picture at once",
        "A test: would she say that to her, that way?",
      ],
      correctIndex: 3,
      explanation:
        "\"Then every line has a test. Would she say that to her? Would she say it that way?\" The daughter need never appear or speak; she is the listener every line is measured against.",
      sourceLessonSlug: "mono-who-is-the-audience",
    },
    {
      prompt: "Why does the lesson say \"it really happened\" is not an argument for keeping a scene?",
      options: [
        "The audience sees only what is on stage, not what occurred",
        "Audiences tend to distrust any story that claims to be true",
        "Real events are protected by law and cannot be staged freely",
        "A true scene always runs longer than an invented one does",
      ],
      correctIndex: 0,
      explanation:
        "\"An audience cannot see what occurred, only what is on stage.\" A scene doing nothing does nothing whether it happened or not. The lesson says nothing about audiences distrusting true stories.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "What standard does the lesson set for every element of a piece built from real events?",
      options: [
        "It must be kept in the order in which it really happened",
        "It must earn its place against the change, as if invented",
        "It must be checked with a second witness before staging",
        "It must be flagged to the audience as true before it starts",
      ],
      correctIndex: 1,
      explanation:
        "\"Every element still has to earn its place against the change, as if you had invented it.\" The lesson also says moving an event is fair, so the real order is not binding.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "Which of these does the lesson call ordinary and fair when shaping real material?",
      options: [
        "Writing new lines for a real person to say",
        "Quoting a real person's words out of context",
        "Compressing three conversations into one",
        "Presenting invented words as what was said",
      ],
      correctIndex: 2,
      explanation:
        "\"Compressing three conversations into one, moving an event, cutting a person: all ordinary and fair.\" Writing new lines for a real person and presenting them as said is the one thing the lesson calls unfair.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "What, according to the lesson, is not fair when shaping real material?",
      options: [
        "Moving a real event to a different point in time",
        "Cutting a real person out of the story entirely",
        "Compressing several real scenes into a single one",
        "Putting words in a real person's mouth as theirs",
      ],
      correctIndex: 3,
      explanation:
        "\"What is not fair is putting words in a real person's mouth and presenting them as what that person said.\" Moving events, cutting people and compressing scenes are all shaping, which the lesson allows.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "How does Signature Theatre's study guide define verbatim theater?",
      options: [
        "Work relying on word-for-word performances of recorded conversations",
        "Work relying on actors improvising from notes on real conversations",
        "Work relying on a writer's memory of what real people once said",
        "Work relying on letters and diaries read aloud on a bare stage",
      ],
      correctIndex: 0,
      explanation:
        "The guide: work that \"relies on verbatim (word-for-word) performances of recorded conversations\". Improvising from notes or writing from memory would create new text, which verbatim artists never do.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "According to Signature Theatre, what may verbatim theater makers do, and what do they never do?",
      options: [
        "Add new lines for clarity; never cut what a person said",
        "Edit the text to shape it; never create new text for people",
        "Invent minor characters; never change a real person's name",
        "Reorder speeches freely; never perform a person on stage",
      ],
      correctIndex: 1,
      explanation:
        "They \"may edit the text down to shape its form\", and \"verbatim theatre artists never create new text for the people they portray\". Adding lines is exactly what is ruled out, and cutting is allowed.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "Which line does the lesson say is also this course's own line on real people?",
      options: [
        "You may invent; you may not cut a real person's words",
        "You may stage only people who are no longer living",
        "You may shape; you may not invent a real person's words",
        "You may use real names only with written permission",
      ],
      correctIndex: 2,
      explanation:
        "\"That is this course's line too: you may shape; you may not invent a real person's words.\" The lesson allows cutting and says the dead raise the standard rather than being the only fair subjects.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "What did Anna Deavere Smith tell the chairman of the National Endowment for the Humanities in 2015 about how she works?",
      options: [
        "I take notes, and then I write what people meant to say",
        "I record it, and then I rewrite it in my own voice",
        "I listen once, and then I improvise what I remember",
        "I record it, and then I learn what people have told me",
      ],
      correctIndex: 3,
      explanation:
        "Her words, as the lesson quotes them: \"I record it, and then I learn what people have told me.\" She learns the recording; she does not rewrite it in her own voice or write what people meant.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "The NEH quotes Smith: \"If they said 'um' . . . I don't take the 'um' out.\" What does the lesson say keeping the hesitations does?",
      options: [
        "Keeps her visibly passing words on, not writing them",
        "Makes the performance long enough for a full evening",
        "Hides how heavily she had edited all the interviews",
        "Lets the audience laugh at how ordinary people talk",
      ],
      correctIndex: 0,
      explanation:
        "\"Keeping the hesitations keeps her visibly in the position of passing words on, not writing them.\" It shows the words are the speakers', which is the opposite of hiding edits.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "How does the NEH describe Smith treating an interview?",
      options: [
        "The way a reporter treats an anonymous tip",
        "The way an actor treats a Shakespeare speech",
        "The way an editor treats a rough first draft",
        "The way a lawyer treats a witness statement",
      ],
      correctIndex: 1,
      explanation:
        "The NEH describes her treating an interview the way an actor treats a Shakespeare speech, taking the story as told as \"the truest and best way to present a character\". An editor's rough draft is the wrong picture: she does not rewrite.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "Playbill reported in 2004 that Doug Wright appears in I Am My Own Wife as what?",
      options: [
        "A silent figure on the stage",
        "A voice heard only on tape",
        "Both narrator and participant",
        "The director, seen at the end",
      ],
      correctIndex: 2,
      explanation:
        "Wright \"weaves in and out of I Am My Own Wife as both narrator and participant\". He tells part of the story and takes part in it; he is not silent and not a recorded voice.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "According to Wright, as Playbill quoted him, what kept him blocked from writing the play for eight years?",
      options: [
        "His fear of a lawsuit from her family",
        "His trouble finding an actor to play her",
        "His loss of the original interview tapes",
        "His ambivalence about the Stasi question",
      ],
      correctIndex: 3,
      explanation:
        "\"My ambivalence about the Stasi question is what kept me blocked from writing this play for eight years.\" The lesson mentions no lawsuit, casting problem or lost tapes.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "What did Wright do with his own doubt about his subject, according to the lesson?",
      options: [
        "He made it part of what the audience sees",
        "He kept it out of the play and the press",
        "He resolved it before the play opened",
        "He gave it to a minor character instead",
      ],
      correctIndex: 0,
      explanation:
        "\"Wright made his own doubt about his subject part of what the audience sees.\" He spoke about it to Playbill, so he did not keep it out of the press either.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "What led Wright to doubt what he had believed about Charlotte von Mahlsdorf, according to the lesson?",
      options: [
        "A reviewer in Chicago wrote that she was not real",
        "She showed him her files, and they went against it",
        "Her neighbors told him a different story about her",
        "He found a second set of tapes made by another writer",
      ],
      correctIndex: 1,
      explanation:
        "\"Charlotte von Mahlsdorf had shown him her files, and what he found there went against what he had believed about her.\" The doubt came from her own files; the lesson names no reviewer's doubt, neighbors or second set of tapes.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "Which pronouns does this course use for Charlotte von Mahlsdorf, and why?",
      options: [
        "She and her, because the course uses them for everyone",
        "Neither: the course avoids pronouns for her entirely",
        "She and her, as the play's 2003 Chicago reviewer chose",
        "They and them, to avoid choosing for a real person",
      ],
      correctIndex: 2,
      explanation:
        "\"This course uses she and her for Charlotte von Mahlsdorf, as the play's 2003 Chicago reviewer chose to (Reed, 2003).\" The choice follows a named source; it is not a blanket rule for everyone.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "Whose consent does the lesson say you hold for a story that contains other people?",
      options: [
        "Your family's",
        "The audience's",
        "Your producer's",
        "Only your own",
      ],
      correctIndex: 3,
      explanation:
        "\"Yours is the only consent you hold.\" Everyone else in your story has to be asked, which is why the lesson borrows the oral historians' rules.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "Why does the course borrow its rules on real people from oral historians?",
      options: [
        "Their profession records people's words for a living",
        "Their rules are required by law for every stage play",
        "Smith and Wright followed their rules on both plays",
        "Their rules were written for solo performers in 2018",
      ],
      correctIndex: 0,
      explanation:
        "The course borrows from \"oral historians, whose profession records people's words for a living\", and says so. No source it read says whether Smith or Wright followed these steps, and the lesson does not claim they did.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "When, according to the lesson, did the Oral History Association adopt the principles and best practices it cites?",
      options: [
        "October 2008",
        "October 2018",
        "May 2003",
        "June 2015",
      ],
      correctIndex: 1,
      explanation:
        "\"The Oral History Association adopted its principles and best practices in October 2018 (Oral History Association, 2018a).\" The statement on ethics the lesson quotes is part of that set.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "According to the OHA statement on ethics, when does the interviewer obtain the narrator's informed consent?",
      options: [
        "After the recording is transcribed",
        "Before the work is first performed",
        "Prior to beginning the interview",
        "Once the narrator has seen the script",
      ],
      correctIndex: 2,
      explanation:
        "\"Prior to beginning the interview, the interviewer obtains the narrator's informed consent.\" Consent comes first, before anything is recorded, not once a script or a performance exists.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "What right does the OHA statement say the interviewer communicates to the narrator during the interview?",
      options: [
        "The right to a share of any ticket sales",
        "The right to choose who plays them on stage",
        "The right to rewrite the finished script",
        "The right to refuse to answer questions",
      ],
      correctIndex: 3,
      explanation:
        "During the interview the interviewer communicates \"the narrator's right to refuse to answer questions\". The statement as the lesson quotes it says nothing about money, casting or rewriting a script.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "After the interview, what does the OHA statement ask that the narrator be given?",
      options: [
        "The chance to review the interview and approve its release",
        "A copy of every performance that uses their recorded words",
        "A credit as co-writer on any script built from the interview",
        "The right to cast the actor who will speak their words aloud",
      ],
      correctIndex: 0,
      explanation:
        "The narrator should \"be given the opportunity to review the interview (recording and/or transcript) and approve what was said for public release or other use.\" Review and approval, not credit or casting.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "You are building a piece from an interview. Which plan breaks the OHA rule on using oral sources, as the lesson quotes it?",
      options: [
        "Cutting a long answer down to its central sentence",
        "Cutting a sentence so it seems to say the opposite",
        "Keeping every 'um' and false start in the speech",
        "Asking the narrator to review the edited version",
      ],
      correctIndex: 1,
      explanation:
        "Users keep words \"true to the words and meanings offered by the narrator\" and take \"care to not quote words out of context or otherwise contort the original meaning\". Cutting a long answer down is shaping, which Signature Theatre's definition allows; reversing its meaning is not.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "What does the lesson say about whether Anna Deavere Smith and Doug Wright followed the OHA steps?",
      options: [
        "Both followed them, which is why their plays are trusted",
        "Smith followed them, and Wright did not, per Playbill",
        "No source it read says whether they did, so it makes no claim",
        "Neither followed them, because those rules came later",
      ],
      correctIndex: 2,
      explanation:
        "\"No source this course read says whether Smith or Wright followed these steps, so this lesson does not claim they did.\" The rules are offered as your standard, not as a description of either play.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "Before you draft, the lesson asks \"Are they identifiable?\" What does it mean by identifiable?",
      options: [
        "Named in the script by their full legal name",
        "Famous enough that strangers would know them",
        "Listed in a public record you could look up",
        "Recognizable to people who know you, even unnamed",
      ],
      correctIndex: 3,
      explanation:
        "\"Not named: identifiable. A sister is identifiable to everyone who knows you have one.\" Leaving out a name does not make a real person unrecognizable.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "The least flattering material about a real person in your draft is true and vivid. What does the lesson say decides whether it stays?",
      options: [
        "Whether it is necessary to the change",
        "Whether the person is still living",
        "Whether it is the best writing in it",
        "Whether a second witness confirms it",
      ],
      correctIndex: 0,
      explanation:
        "\"Is the least flattering thing about them necessary to the change? If it is, it stays. If it is there because it is true and vivid, that is not enough.\" Being the best writing in the draft is no defense either.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "The lesson asks \"Can they answer?\" Who does it say cannot, and what follows?",
      options: [
        "The dead and the very young; they may not appear",
        "The dead and the very young; the standard rises",
        "Public figures; their words are free to invent",
        "Strangers; you need not think about them at all",
      ],
      correctIndex: 1,
      explanation:
        "\"The dead and the very young cannot. That does not forbid it; it raises the standard.\" They may appear, and no one's words are free to invent.",
      sourceLessonSlug: "mono-truth-and-permission",
    },
    {
      prompt: "What sentence opens Peter Brook's The Empty Space (1968), as its publisher prints it?",
      options: [
        "A stage is only a space until an actor walks across it.",
        "Every theater begins with one person standing in a room.",
        "I can take any empty space and call it a bare stage.",
        "The empty stage is the hardest place for an actor to be.",
      ],
      correctIndex: 2,
      explanation:
        "The lesson quotes the opening sentence: \"I can take any empty space and call it a bare stage.\" It quotes nothing else from Brook.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "The lesson says \"a named detail is stronger than a built set.\" Whose claim is that?",
      options: [
        "Brook's argument, from the later pages of his book",
        "Elam's reading of how Beckett chose to stage Krapp",
        "The State Theatre guide's note on the house lights",
        "This course's own advice, drawn from the craft",
      ],
      correctIndex: 3,
      explanation:
        "\"That is the course's advice, drawn from the craft, not from Brook's later pages.\" The lesson quotes Brook for his first sentence only, so the advice is not attributed to him.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "Why does the lesson say a named detail is stronger than a built set?",
      options: [
        "The audience builds the rest from their own memories",
        "A built set costs more than a solo production can pay",
        "Named details are faster to say than sets are to move",
        "Critics prefer bare stages to realistic scenery today",
      ],
      correctIndex: 0,
      explanation:
        "\"The audience builds the rest from their own memories, and what they build belongs to them.\" The lesson's reason is the audience's imagination, not cost or critics.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "How does Elam describe the image at the center of Krapp's Last Tape?",
      options: [
        "A crowded room lit only by the glow of a single tape machine",
        "A solitary figure brightly illuminated on an otherwise dark stage",
        "A solitary figure in full house light among the seated audience",
        "Two figures facing each other across a dimly lit kitchen table",
      ],
      correctIndex: 1,
      explanation:
        "Elam: \"the image of a solitary figure brightly illuminated on an otherwise dark stage.\" Full house light is Every Brilliant Thing, the opposite choice.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "When did Beckett set Krapp's Last Tape, as Elam notes?",
      options: [
        "An early morning in the past",
        "Christmas eve, in a cafe",
        "A late evening in the future",
        "A summer night in 1958",
      ],
      correctIndex: 2,
      explanation:
        "Beckett set the play \"a late evening in the future\" (Elam, 2012). The lesson gives no other time for it, and no past or holiday setting.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "What did the playwright stipulate about the house lights in Every Brilliant Thing, according to the State Theatre guide?",
      options: [
        "They go down at the start of each scene",
        "They are off except for one single beam",
        "They dim slowly over the last ten minutes",
        "They remain on during the performance",
      ],
      correctIndex: 3,
      explanation:
        "\"The house lights remain on during the performance, as stipulated by the playwright.\" Keeping them on is how the play puts the audience in the room, the opposite of Krapp's dark stage.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "Where does the playwright's note say Every Brilliant Thing should always be set?",
      options: [
        "In the country it's being performed in",
        "In the town where the playwright grew up",
        "In a hospital, wherever it is performed",
        "In no named place, so it could be anywhere",
      ],
      correctIndex: 0,
      explanation:
        "The note says \"the play should always be set in the country it's being performed in\". The setting moves with each production rather than staying fixed or unnamed.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "The lesson says Krapp's Last Tape and Every Brilliant Thing light the room in opposite ways. What is the contrast?",
      options: [
        "One uses a set built in full; the other uses no set at all",
        "One shuts the audience out of the room; one puts them in it",
        "One is set in the past; the other is set in the far future",
        "One is lit by daylight; the other by candles on the stage",
      ],
      correctIndex: 1,
      explanation:
        "Krapp's dark stage and lit figure shut the audience out; Every Brilliant Thing's house lights put them in the room. \"Both are decisions about place.\" Neither is described with a full built set.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "Which of these is a \"single named detail\" in the lesson's sense?",
      options: [
        "The kitchen, which was where everything happened",
        "A sad and lonely room in a house full of memory",
        "The cracked tile by the fridge that nobody fixed",
        "The whole house, described room by room in order",
      ],
      correctIndex: 2,
      explanation:
        "\"Not 'the kitchen.' The cracked tile by the fridge that nobody ever fixed.\" A general word or a room-by-room tour gives the audience less to build with than one textured detail.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "Why, according to the lesson, does one detail with texture do more than five general ones?",
      options: [
        "Five details take too long to say on an empty stage",
        "Audiences can only hold one image in mind at a time",
        "Textured details are the only ones a critic will quote",
        "A general word gives the audience nothing to build with",
      ],
      correctIndex: 3,
      explanation:
        "\"Because a general word gives the audience nothing to build with.\" The point is what the audience can construct, not how long the details take to say.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "Which object does the lesson name as a single named detail that a reader can see and that comes back?",
      options: [
        "Mme. X.'s embroidered slippers",
        "Krapp's spools of recorded tape",
        "The Duke's painted portrait",
        "The list of brilliant things",
      ],
      correctIndex: 0,
      explanation:
        "\"Mme. X.'s embroidered slippers in The Stronger are this kind of detail: a reader can see them, and they come back.\" The tapes, the portrait and the list are not the example the lesson gives.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "What does the lesson mean by \"the body as the set\"?",
      options: [
        "The actor's costume standing in for all the scenery",
        "The speaker's physical relation to a thing not there",
        "A dancer's movement replacing the spoken words",
        "The audience's own bodies used as props on stage",
      ],
      correctIndex: 1,
      explanation:
        "\"The speaker's physical relationship to a thing that is not there.\" Reaching for an absent shelf places the room; costume and dance are not what the lesson describes.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "In the lesson's example, what does reaching up for a shelf tell the audience?",
      options: [
        "The age of the speaker",
        "The time of day it is",
        "The height of the room",
        "What is on the shelf",
      ],
      correctIndex: 2,
      explanation:
        "\"Reaching up for a shelf tells the audience the height of the room.\" The gesture builds the space, with no set at all.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "According to the lesson, which tools move a solo piece from one place to another without a blackout?",
      options: [
        "A sound cue, a lighting change, a costume change",
        "A pause, a bow, and a new chair set by a stagehand",
        "A projected caption naming the new time and place",
        "A tense shift, a returning phrase, a carried object",
      ],
      correctIndex: 3,
      explanation:
        "\"A shift in tense, a repeated phrase that returns you, a named object carried across.\" Transition by language, not by technical cues or captions.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "What does the lesson say a blackout is?",
      options: [
        "What you use when you have not solved the move",
        "The cleanest way to mark a jump in time or place",
        "Required by most theaters between two scenes",
        "The only tool a solo piece has for a new place",
      ],
      correctIndex: 0,
      explanation:
        "\"A blackout is what you use when you have not solved it.\" The lesson's tools are language: tense, a returning phrase, a carried object.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "How many times can a monodrama hold at once with nothing but tense, according to the lesson, and how?",
      options: [
        "Two: present for now and past for then, and never any more",
        "Three: present for now, past for then, one marker for the third",
        "One: a solo piece must stay in a single time to be followed",
        "Four: each needs its own tense, including the future perfect",
      ],
      correctIndex: 1,
      explanation:
        "\"A monodrama can hold three times at once with nothing but tense: present for now, past for then, and one steady marker for the third.\" The rule that makes it work is consistency.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "What is \"the rule\" for signaling a move in time, according to the lesson?",
      options: [
        "Variety: change the signal so it stays fresh",
        "Silence: let the audience work it out alone",
        "Consistency: use the same signal every time",
        "Speed: move as quickly as the speech allows",
      ],
      correctIndex: 2,
      explanation:
        "\"The rule is consistency. Whatever signals 'we have moved,' use it every time.\" Varying the signal is exactly what breaks the audience's trust.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "What happens, according to the lesson, if the signal for a move varies?",
      options: [
        "The audience enjoys the surprise of each shift",
        "The audience assumes the speaker is unreliable",
        "The audience asks the actor where they are now",
        "The audience stops trusting it and simply waits",
      ],
      correctIndex: 3,
      explanation:
        "Use it every time, \"or the audience stops trusting the signal and simply waits.\" Unreliability is a different matter, built from evidence the speaker fails to notice.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "What is the most common failure in building place and time, according to the lesson?",
      options: [
        "Atmosphere without change",
        "Change without atmosphere",
        "Too many named details",
        "A set that is too bare",
      ],
      correctIndex: 0,
      explanation:
        "\"The most common failure here is atmosphere without change: rooms, weather and mood beautifully evoked, and nothing different at the end.\" A bare stage is the lesson's starting point, not a failure.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "Why does the lesson say \"Atmosphere is not free\"?",
      options: [
        "Atmosphere needs lighting and sound that cost money",
        "Every minute building a world is a minute off the change",
        "Audiences tire of description faster than of action",
        "Critics punish plays that spend time on the weather",
      ],
      correctIndex: 1,
      explanation:
        "\"Every minute spent building a world is a minute not spent on the change.\" The cost is stage time, not money.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "Your piece moves between a hospital corridor and a childhood kitchen, again and again. Besides fixing one signal for the move, what must you decide about each place?",
      options: [
        "How it looked, in enough detail to build the set",
        "Whether it is real or invented, and say so aloud",
        "What it is for: what part of the change it carries",
        "Which actor will stand in for the people in it",
      ],
      correctIndex: 2,
      explanation:
        "The lesson's self-check: decide \"what each place is FOR: if the kitchen only supplies mood and carries no part of the change, it is spending time the change needs.\" A full description of the room is atmosphere, which is not free.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "Which writing choice best follows the lesson's advice for putting a kitchen on an empty stage?",
      options: [
        "Describe each cupboard, chair and window in turn",
        "Ask the designer to build the kitchen on the stage",
        "Just say the kitchen and trust the audience",
        "Name the cracked tile by the fridge, then move on",
      ],
      correctIndex: 3,
      explanation:
        "One textured detail does more than five general ones, and a general word like \"the kitchen\" gives the audience nothing to build with. A built set is what the lesson says a named detail beats.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "Why does the lesson call The Stronger's embroidered slippers a strong named detail?",
      options: [
        "A reader can see them, and they come back",
        "They are the only object the play names",
        "They are described in a long stage direction",
        "They tell the audience it is a cold winter",
      ],
      correctIndex: 0,
      explanation:
        "\"A reader can see them, and they come back.\" A detail that returns does work twice; the lesson does not claim they are the only object in the play.",
      sourceLessonSlug: "mono-place-and-time",
    },
    {
      prompt: "How does the lesson define scene and summary?",
      options: [
        "Scene is dialogue only; summary is everything else",
        "Scene is real time, shown; summary is compressed, told",
        "Scene is set in the present; summary is in the past",
        "Scene is staged with a set; summary is on a bare stage",
      ],
      correctIndex: 1,
      explanation:
        "\"Scene is real time: the words as they were said, the moment as it happened. Summary is compressed: months in a clause.\" A scene can be set in the past; what makes it a scene is real time.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "Why, according to the lesson, do most drafts lean too hard on summary?",
      options: [
        "Summary is what audiences prefer when a play has only one actor",
        "Summary is the only way to cover years of time on a bare stage",
        "Summary is what happens when you tell someone about your life",
        "Summary is what Archer recommended for modern serious drama",
      ],
      correctIndex: 2,
      explanation:
        "\"Summary is what happens when you tell someone about your life. Scene is what happens when you show it.\" Habit, not audience preference, pulls drafts toward summary.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "What is the lesson's rule for choosing between scene and summary?",
      options: [
        "Scene the opening and the ending; summarize the whole middle",
        "Scene every moment with dialogue; summarize every description",
        "Summarize the change itself; scene the moments around it",
        "Scene the moments the change runs through; summarize the rest",
      ],
      correctIndex: 3,
      explanation:
        "\"Scene the moments the change runs through. Summarize everything else. If a passage is not carrying the change, it does not need real time.\" The change gets real time, not its surroundings.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "Scene costs more words per minute of story than summary. What does the lesson conclude from that?",
      options: [
        "That is exactly why it is worth saving",
        "That is why a solo piece should avoid it",
        "That is why scenes belong only at the end",
        "That is why summary should be cut first",
      ],
      correctIndex: 0,
      explanation:
        "Scene \"costs more words per minute of story, which is exactly why it is worth saving.\" Expensive means spend it on the change, not avoid it.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "\"He said, and I remember thinking he had never once used my name, he said...\" What does the lesson say this sentence holds?",
      options: [
        "Scene alone, played in strict real time",
        "Summary, scene and comment in one breath",
        "Summary alone, with the dialogue removed",
        "A transition between two separate places",
      ],
      correctIndex: 1,
      explanation:
        "The lesson calls it \"summary, scene and comment in one breath\": a solo speaker can move between them mid-sentence and comment on a scene while playing it.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "What does the lesson call a monodrama's biggest temptation?",
      options: [
        "Scening everything, because real time feels vivid",
        "Changing address, because the audience is right there",
        "Explaining, because the speaker can always step out",
        "Over-describing places, because the stage is empty",
      ],
      correctIndex: 2,
      explanation:
        "\"Because the speaker can always step out and explain, a writer can lean on explanation and never dramatize anything.\" Too much scene is not the danger the lesson names; too much telling is.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "In a draft, the audience is told that the father was cold. What does the lesson say should happen instead?",
      options: [
        "Tell it twice, for emphasis",
        "Cut the father from the piece",
        "Let a second actor say it",
        "Show one cold thing he did",
      ],
      correctIndex: 3,
      explanation:
        "\"The audience is told the father was cold instead of being shown one cold thing he did.\" Telling it twice is still telling.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "\"Telling is faster and weaker.\" What does the lesson add about telling in a solo piece?",
      options: [
        "Nothing stops you doing it for forty minutes",
        "Its audience prefers telling to scene anyway",
        "Telling is the only choice with one performer",
        "A director will cut most of the telling for you",
      ],
      correctIndex: 0,
      explanation:
        "\"In a solo piece nothing stops you doing it for forty minutes.\" With no other character to interrupt, the speaker can always explain, which is why the writer has to choose scene on purpose.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "Why does the lesson call a solo piece the natural home of the unreliable speaker?",
      options: [
        "Solo performers are trained to lie convincingly",
        "The speaker is the only witness; no one checks them",
        "Audiences assume every solo speaker is a liar",
        "The form began as a way to stage false confessions",
      ],
      correctIndex: 1,
      explanation:
        "\"Your speaker is the only witness. The audience has no one to check them against.\" The lesson says nothing about audiences assuming lies or about the form's origins.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "What tool does the reliability problem give a writer, according to the lesson?",
      options: [
        "The speaker can tell the audience what is true at the end",
        "The writer can hide the truth from the audience forever",
        "The audience can understand something the speaker does not",
        "The speaker can contradict the playwright in the program",
      ],
      correctIndex: 2,
      explanation:
        "\"The audience can understand something the speaker does not.\" Hiding the truth forever is the opposite: unreliability the audience cannot detect is only a story the writer privately knows is false.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "In *My Last Duchess* the Duke tells his listener he lacks \"skill / In speech\" (ll. 35 to 36). The poem's editor at Representative Poetry Online calls that \"an excuse that the poem itself disproves\". What does the gap between the claim and the speech give the audience?",
      options: [
        "Proof that every fact the Duke reports is false",
        "A sign that Browning wrote the Duke carelessly",
        "Evidence that the listener has interrupted him",
        "Knowledge the Duke never chose to give them",
      ],
      correctIndex: 3,
      explanation:
        "In a dramatic monologue the audience reads past what the speaker says to what he is: the reliability problem. An unreliable speaker is not a liar about every fact; the gap is built by the poet on purpose, not careless writing; and the listener never interrupts, since the text holds no such event.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "What does the poem's editor say happens the more the Duke talks?",
      options: [
        "His contempt shows, and he endears the Duchess to us",
        "His grief shows, and he wins the listener's sympathy",
        "His charm shows, and the Duchess seems more to blame",
        "His fear shows, and he begs the listener to keep quiet",
      ],
      correctIndex: 0,
      explanation:
        "\"The more he talks, the more his contempt and self-justifying anger show, and the more he endears the Duchess to us.\" His talk works against him, not in his favor.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "The Duke claims he lacks \"skill / In speech\". In what kind of speech does he say it, according to the lesson?",
      options: [
        "In a letter he reads out to the Count",
        "In a speech that proves the opposite",
        "In a pause after his listener laughs",
        "In his very last line, as he leaves",
      ],
      correctIndex: 1,
      explanation:
        "He claims it \"in a speech that proves the opposite\", which is why the editor calls it \"an excuse that the poem itself disproves.\" The claim and the evidence against it sit in the same speech.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "What does Mme. X. end by telling her silent rival, as the lesson quotes it?",
      options: [
        "Perhaps, take it all in all, you were always the stronger one",
        "Now, at last, I can see clearly that I was never the stronger one",
        "Perhaps, take it all in all, I am at this moment the stronger one",
        "Take it all in all, neither of us has ever been the stronger one",
      ],
      correctIndex: 2,
      explanation:
        "She says, \"Perhaps, take it all in all, I am at this moment the stronger one\" (The Stronger, p. 8). She claims the strength for herself; whether she has it is left to the audience.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "Before Mme. X. claims to be the stronger one, what has the audience just watched her discover?",
      options: [
        "Her rival has decided to leave the theater for good",
        "Her husband has left her for a waitress at the cafe",
        "Her rival has never once met her husband in person",
        "Her husband, tastes and son's name bear her rival's mark",
      ],
      correctIndex: 3,
      explanation:
        "\"The audience has just watched her discover that her husband, her tastes and her son's name all bear her rival's mark.\" That discovery is what makes her claim doubtful.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "How does the lesson treat Mme. X.'s claim to be the stronger one?",
      options: [
        "She says so; the play leaves you to judge",
        "It is true: her rival admits it at the end",
        "It is false: the waitress tells us so",
        "It is the playwright's own stated view",
      ],
      correctIndex: 0,
      explanation:
        "\"Is she stronger? She says so; the play leaves you to judge.\" Her rival never speaks, so no one on stage confirms or denies it.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "How does Not I's licensing publisher describe its speaker, as the lesson quotes it?",
      options: [
        "She continually admits her part in stories that everyone else denies",
        "She continually denies her participation in the very stories she tells",
        "She continually repeats one single story without changing a word of it",
        "She continually asks the silent Auditor to tell the stories for her",
      ],
      correctIndex: 1,
      explanation:
        "She \"continually denies her participation in the very stories she tells\" (Concord Theatricals). The lesson calls her \"the owner refusing to say 'I'\".",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "The lesson calls Not I's speaker \"the owner refusing to say 'I'\". Which of the six terms does that connect to?",
      options: [
        "The turn: when change is fixed",
        "The address: who is listening",
        "The owner: whose change it is",
        "The change: what is different",
      ],
      correctIndex: 2,
      explanation:
        "The owner is whose change it is. A speaker who denies her part in her own stories is refusing to own them, which is why the lesson puts her at the edge of the form.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "Why does the lesson say unreliability that nobody detects is not unreliability?",
      options: [
        "It is a twist the audience will resent once they learn",
        "It is a mistake in the facts that an editor should catch",
        "It is a fault in the actor rather than in the writing",
        "It is only a story the writer privately knows is false",
      ],
      correctIndex: 3,
      explanation:
        "\"Unreliability that nobody detects is not unreliability; it is a story the writer privately knows is false.\" The audience has to be able to see it for it to do any work.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "Where does the lesson say the evidence of a speaker's unreliability has to be?",
      options: [
        "On stage, planted early enough to look back and see",
        "In the program notes, so readers know the truth",
        "In a final speech where the speaker confesses",
        "Hidden until the last line, so it surprises",
      ],
      correctIndex: 0,
      explanation:
        "\"The evidence has to be on stage, planted early enough that the audience can look back and see it was always there.\" A confession or a program note is the speaker or writer explaining, which the lesson warns against.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "Which writing choice lets an audience see through a speaker who never admits anything?",
      options: [
        "A final line in which the speaker confesses the whole truth",
        "A detail reported flatly that contradicts their own claim",
        "A second actor who enters at the end to correct the record",
        "A note in the program explaining what really happened",
      ],
      correctIndex: 1,
      explanation:
        "The lesson's self-check: \"Put the evidence in their own account and let them fail to notice it: a detail reported flatly that contradicts their claim.\" A confession would be the speaker admitting it.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "Lesson 9 uses Archer to explain why an audience that knows more than a character watches with more interest. What is the principle?",
      options: [
        "Curiosity beats knowledge",
        "Surprise beats suspense",
        "Knowledge beats curiosity",
        "Mystery beats certainty",
      ],
      correctIndex: 2,
      explanation:
        "\"Archer saw why this works: knowledge beats curiosity, and an audience that knows more than a character watches that character with far more interest.\" Curiosity is what he ranked lower.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "The lesson calls the reliability problem \"a withholding decision, made in reverse.\" What is being decided?",
      options: [
        "What the speaker knows that the audience never learns at all",
        "What the actor knows that the director has not been told",
        "What the listener knows that neither speaker has admitted",
        "What the audience knows that the speaker does not, and when",
      ],
      correctIndex: 3,
      explanation:
        "\"That is a withholding decision, made in reverse: what the audience knows that the speaker does not, and when.\" Ordinary withholding keeps something from the audience; this gives the audience something the speaker lacks.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "A speaker insists, more often than a secure person would need to, that they have forgiven their brother. In the lesson's terms, what can that repetition be?",
      options: [
        "Evidence the audience can use to see through them",
        "A sign the writer has lost track of the draft",
        "A summary that should be turned into a scene",
        "Proof that the brother is the owner of the change",
      ],
      correctIndex: 0,
      explanation:
        "The self-check lists \"an insistence repeated more often than a secure person would need\" among the ways to let an audience see through a speaker who never admits anything.",
      sourceLessonSlug: "mono-scene-and-summary",
    },
    {
      prompt: "In which two pieces does the lesson say you have already watched an unreliable speaker?",
      options: [
        "Not I and Krapp's Last Tape",
        "My Last Duchess and The Stronger",
        "Fires in the Mirror and Not I",
        "The Stronger and Krapp's Last Tape",
      ],
      correctIndex: 1,
      explanation:
        "\"You have already watched it happen twice\": the Duke in My Last Duchess and Mme. X. in The Stronger. Not I comes after them, \"at the edge of the form\".",
      sourceLessonSlug: "mono-scene-and-summary",
    },
  ],
};

// Module 3 knowledge check for "Monodrama I: Writing the Solo Piece" (lessons 11 to 14: the four structures, endings and
// running times, the five revision passes, and the drill's diagnoses). Every question names the lesson that teaches its
// answer in `sourceLessonSlug`, and every fact, quotation and page in it is printed in that lesson. Written 2026-12-26 from
// the approved sources packet (task 489) and brief (task 492). Options in each question are kept close in length and the
// keyed position rotates, so neither length nor position gives the answer away; options shuffle on every attempt.

import type { QuizContent } from "../../src/lib/quiz";

export const QUIZ_BUILDING: QuizContent = {
  passingScore: 80,
  questionsPerAttempt: 10,
  shuffleOptions: true,
  questions: [
    // ── Lesson 11 · mono-structures ──────────────────────────────────────────────────────────────
    {
      prompt: "According to lesson 11, structure is the answer to which one question?",
      options: [
        "What makes the audience want the next minute?",
        "How many scenes does the stage need to hold?",
        "Which template has the best record onstage?",
        "How long can one performer hold a crowd?",
      ],
      correctIndex: 0,
      explanation:
        "Lesson 11 opens: structure is not a template but the answer to what makes the audience want the next minute. A proven template is exactly what the lesson says structure is not.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "Which chapter of David Ball's manual does lesson 11 cite for the pull toward the next minute?",
      options: ["Stasis and Intrusion", "Forwards: Hungry for Next", "Obstacle, Conflict", "Beginnings/Endings"],
      correctIndex: 1,
      explanation:
        "Lesson 11 says Ball gives that pull a chapter of its own, \"Forwards: Hungry for Next\" (ch. 9). \"Stasis and Intrusion\" is another of Ball's chapters, named in lesson 2, not the one lesson 11 cites for the pull forward.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "In a single-sitting structure, how is the stretch of time handled?",
      options: [
        "It jumps between years through a tape",
        "It keeps returning to a single subject",
        "It runs in one unbroken stretch of time",
        "It moves freely through a list of items",
      ],
      correctIndex: 2,
      explanation:
        "The single sitting happens in one continuous stretch of real time, and in The Stronger nothing is skipped. Jumping between years through a tape describes the frame and the excavation in Krapp's Last Tape.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "Which play does lesson 11 use as its example of the single sitting?",
      options: ["Beckett's Krapp's Last Tape", "Every Brilliant Thing", "Browning's My Last Duchess", "Strindberg's The Stronger"],
      correctIndex: 3,
      explanation:
        "The Stronger is one scene in a cafe on Christmas eve, with nothing skipped. Krapp's Last Tape is the lesson's example of the frame and the excavation, because the old man keeps going back to the past.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "What does lesson 11 say the single sitting buys a writer?",
      options: [
        "Built-in tension, and no transitions to solve",
        "Range across years, with a present engine",
        "Freedom of movement, and an easy audience",
        "Honesty about what a speaker cannot say",
      ],
      correctIndex: 0,
      explanation:
        "One continuous stretch gives built-in tension and leaves no transitions to solve. Range across years is what the frame buys.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "What does the single sitting cost, according to lesson 11?",
      options: [
        "The frame has to change along with the past",
        "Everything must be motivated by one situation",
        "The change has to run underneath the items",
        "Circling can slide into plain repetition",
      ],
      correctIndex: 1,
      explanation:
        "With no jumps in time, everything must be motivated by that one situation. A frame that has to change is the cost of the frame and the excavation, not of the single sitting.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "How does lesson 11 say Strindberg meets the single sitting's cost in The Stronger?",
      options: [
        "A tape recorder brings the past into the room",
        "A list of reasons gives each minute a purpose",
        "A rival shares the café corner and never speaks",
        "The speaker keeps circling one unsaid event",
      ],
      correctIndex: 2,
      explanation:
        "The situation that motivates everything is a rival who shares the cafe corner and never says a word. A tape recorder bringing in the past is Beckett's device in Krapp's Last Tape.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "Where and when does The Stronger take place, as lesson 11 quotes it?",
      options: [
        "A theater dressing room, on opening night",
        "A lakeside summer house, on a birthday",
        "A railway station, on New Year's morning",
        "The corner of a ladies' cafe, Christmas eve",
      ],
      correctIndex: 3,
      explanation:
        "Lesson 11 quotes the scene as \"The corner of a ladies' cafe\", on \"Christmas eve\". A birthday is Krapp's occasion in Krapp's Last Tape, not the setting of Strindberg's play.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "In the frame and the excavation, what is the frame?",
      options: [
        "The speaker's present-tense situation",
        "The past the speaker keeps examining",
        "The list the speaker reads from aloud",
        "The silent listener at the same table",
      ],
      correctIndex: 0,
      explanation:
        "The present is the frame; the past is what is really being examined, which makes it the excavation rather than the frame. A list read aloud belongs to the third structure.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "Which play does lesson 11 call the frame and the excavation \"in its plainest form\"?",
      options: ["Strindberg's The Stronger", "Beckett's Krapp's Last Tape", "Browning's My Last Duchess", "Smith's Fires in the Mirror"],
      correctIndex: 1,
      explanation:
        "Krapp's Last Tape sets an old man alone on his birthday listening to tapes of his younger self: a present frame and a past under examination. The Stronger is the lesson's single sitting.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "What two ages does Elam give for Krapp, as lesson 11 quotes him?",
      options: ["69 now, and 30 on the tape", "69 now, and 49 on the tape", "69 now, and 39 on the tape", "59 now, and 39 on the tape"],
      correctIndex: 2,
      explanation:
        "Elam describes \"a 69-year-old man\" listening to \"a younger, 39-year-old Krapp\" (pp. 44 to 45). The 30 confuses how far back the tape was made (\"30 years prior\", lesson 3) with how old the younger Krapp is.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "What question does Elam say the frame in Krapp's Last Tape keeps asking, as lesson 11 quotes him?",
      options: ["Who is listening, and why?", "What did the tape say?", "Where was it recorded?", "Who is speaking when?"],
      correctIndex: 3,
      explanation:
        "In Elam's words the structure keeps asking \"Who is speaking when?\" (p. 45), because the past voice is heard in the present. Who is listening is the address question of lesson 6, not Elam's question.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "What does the frame and the excavation cost, per lesson 11?",
      options: [
        "The frame must change too, or it becomes a device",
        "Everything must be motivated by one situation",
        "A list cannot carry a story without a change",
        "It can turn into repetition without progress",
      ],
      correctIndex: 0,
      explanation:
        "If the present never changes, it becomes a device for delivering the past. Motivating everything from one situation is the single sitting's cost, and repetition is the circle's.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "What does the frame and the excavation buy a writer, per lesson 11?",
      options: [
        "Freedom of movement and an easy audience bond",
        "Range across years with a present-tense engine",
        "Built-in tension with no transitions to solve",
        "A strong ending when the speaker arrives at last",
      ],
      correctIndex: 1,
      explanation:
        "The frame buys range across years, with a present-tense engine driving it. Freedom of movement and an easy relationship with the audience are what the list buys.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "In the Royal Court's record as lesson 11 quotes it, where is Krapp?",
      options: [
        "At a café table, facing a silent rival",
        "Before an audience that reads out a list",
        "Alone on his birthday, with his tapes",
        "In a palace, showing a visitor a portrait",
      ],
      correctIndex: 2,
      explanation:
        "The record has him sitting \"alone on his birthday\", listening to tapes of his younger self. A silent rival at a cafe table is Mme. X.'s situation in The Stronger.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "Every Brilliant Thing runs on which structure, per lesson 11?",
      options: [
        "The single sitting in one stretch of time",
        "The frame around a past being excavated",
        "The circle around an unspeakable thing",
        "The list, used as an organizing pretext",
      ],
      correctIndex: 3,
      explanation:
        "Lesson 11 says Every Brilliant Thing runs on a list, the organizing pretext of the third structure. The circle is the lesson's fourth structure, shown on the Duke in My Last Duchess.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "In lesson 11's account of Every Brilliant Thing, what is the story, as opposed to the pretext?",
      options: [
        "What happens to the people under the list",
        "The items, in the order they are read out",
        "The audience members who read items out",
        "The house lights that stay on throughout",
      ],
      correctIndex: 0,
      explanation:
        "\"The list is the pretext; what is happening to the people underneath it is the story.\" The items in their order are the pretext itself, which is the misreading the lesson warns against.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "What does the list structure cost, per lesson 11?",
      options: [
        "The frame must change, or the present is a device",
        "A list is not a story; the change must run under it",
        "Everything has to be motivated by one situation",
        "A writer cannot tell circling from progress inside",
      ],
      correctIndex: 1,
      explanation:
        "A list is not a story, so the change has to run underneath it. The changing frame is the cost of the frame and the excavation, a different structure.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "If a list-based piece has no change running underneath it, what does lesson 11 say you have?",
      options: ["A fractured memory piece", "A dramatic monologue", "A very good talk", "An unreliable speaker"],
      correctIndex: 2,
      explanation:
        "Without the change underneath, \"you have a very good talk\": pleasant, and not a story. A fractured memory piece is one of the four kinds from lesson 3, not the result lesson 11 names.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "What is the defining move of the circle structure?",
      options: [
        "Reading items from a list in a fixed order",
        "Going back to the past from a present frame",
        "Holding one continuous stretch of real time",
        "Returning to what it cannot approach directly",
      ],
      correctIndex: 3,
      explanation:
        "In the circle the speaker keeps returning to one thing they cannot approach directly, getting closer each time; the structure is the avoidance. Going back from a present frame is the excavation.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "Which speaker does lesson 11 give as its example of the circle?",
      options: ["The Duke in My Last Duchess", "Mme. X. in The Stronger", "Krapp in Krapp's Last Tape", "Mlle. Y. in The Stronger"],
      correctIndex: 0,
      explanation:
        "The Duke circles his late wife's looks and smiles before arriving at \"I gave commands\". Mme. X. is the lesson's single-sitting speaker, and Mlle. Y. never speaks at all.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "According to the poem's editor, quoted in lesson 11, what do the Duke's repeated words show?",
      options: [
        "His nerves, since he expects an interruption",
        "His mind, circling back to the same topic",
        "His grief for a wife he misses every day",
        "His wish to sell the portrait to the Count",
      ],
      correctIndex: 1,
      explanation:
        "The editor says the repeated words \"define his idiolect but also his mind, circling back to the same topic again and again\". Nothing in the lesson presents the Duke as grieving.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "Where does the Duke's circling finally arrive, according to lesson 11?",
      options: [
        "At the dowry, which he refuses to name",
        "At an apology he cannot finish saying",
        "At \"I gave commands\", left unexplained",
        "At her name, which he never once says",
      ],
      correctIndex: 2,
      explanation:
        "He arrives, at lines 45 to 46, at \"I gave commands\", and even then he does not say what they were. The lesson describes no apology; arrival without explanation is the point.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "What does lesson 11 say the circle buys?",
      options: [
        "Built-in tension and no transitions to solve",
        "Range across years with a present-tense engine",
        "Freedom of movement and an easy audience bond",
        "Honesty about approaching what cannot be said",
      ],
      correctIndex: 3,
      explanation:
        "The circle buys honesty about how people approach what they cannot say, and a strong ending when they arrive. Built-in tension with no transitions is the single sitting's gain.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "Why does lesson 11 call the circle, in the course's view, the riskiest of the four?",
      options: [
        "Repetition and progress look alike from inside",
        "It needs a silent listener in the scene",
        "It cannot hold a story longer than ten minutes",
        "It forces the speaker into direct address",
      ],
      correctIndex: 0,
      explanation:
        "Circling without progress is only repetition, and a writer usually cannot tell the difference from inside the draft. The lesson sets no time limit on the circle.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt:
        "Your speaker keeps returning to the night of an accident, getting closer each time. What test does lesson 11 give for whether it is working?",
      options: [
        "Count how many times the subject returns",
        "Name what is different on each pass",
        "Check that each return uses the same words",
        "Make sure the listener interrupts each time",
      ],
      correctIndex: 1,
      explanation:
        "\"Name what is different on each pass.\" If you cannot, you are repeating. Counting the returns measures how often the speaker circles, not whether each pass gets closer.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt:
        "A playwright's material is one tense hour while a family waits for a verdict. Which structure does lesson 11's advice on choosing point to?",
      options: [
        "The circle around an unspeakable thing",
        "The list used as an organizing pretext",
        "The single sitting in one stretch of time",
        "The frame around a past being excavated",
      ],
      correctIndex: 2,
      explanation:
        "\"If there is a deadline or one meeting, use the single sitting.\" A wait for a verdict is a built-in deadline. The frame fits a speaker examining the past, which this material does not center on.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt:
        "A speaker records a message on the anniversary of her divorce and keeps going back to the years of the marriage. Which structure fits, per lesson 11?",
      options: [
        "The single sitting in one stretch of time",
        "The circle around an unspeakable thing",
        "The list used as an organizing pretext",
        "The frame around a past being excavated",
      ],
      correctIndex: 3,
      explanation:
        "\"If the speaker is examining something, use the frame\": a present-tense situation, and a past she keeps going back to. A single sitting would hold one stretch of real time without the excavation.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "What does lesson 11 say all four structures share?",
      options: [
        "The audience always knows what it is waiting for",
        "The speaker always talks to someone in the scene",
        "The piece always happens in one stretch of time",
        "The ending always returns to the opening image",
      ],
      correctIndex: 0,
      explanation:
        "In each one the audience always knows what it is waiting for, and that is the job of structure. One stretch of time is true of the single sitting only.",
      sourceLessonSlug: "mono-structures",
    },
    {
      prompt: "In The Stronger, what is the audience waiting for, by lesson 11's account?",
      options: ["Mlle. Y. to finally speak", "Mme. X. to understand", "The waitress to bring news", "Mme. X.'s husband to arrive"],
      correctIndex: 1,
      explanation:
        "Lesson 11 names what each structure makes us wait for, and for The Stronger it is Mme. X. to understand. Mlle. Y. never says a word, so her speaking is not what the play builds toward.",
      sourceLessonSlug: "mono-structures",
    },

    // ── Lesson 12 · mono-endings ─────────────────────────────────────────────────────────────────
    {
      prompt: "What is an ending, according to lesson 12?",
      options: [
        "The moment the change becomes irreversible",
        "The point where the events stop happening",
        "What the story says about the change",
        "The last thing the speaker explains aloud",
      ],
      correctIndex: 2,
      explanation:
        "\"An ending is not where the story stops. It is what the story says about the change.\" The moment the change becomes irreversible is the turn, which the lesson keeps separate from the ending.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "How does lesson 12 tell the turn apart from the ending?",
      options: [
        "The turn comes last; the ending sits in the middle",
        "The turn is a summary; the ending is always a scene",
        "The turn is spoken aloud; the ending is stage business",
        "The turn makes it final; the ending says what it meant",
      ],
      correctIndex: 3,
      explanation:
        "The turn is where the change becomes irreversible; the ending is what it meant. An ending in the middle cannot be what the story says about the change; lesson 2 says a piece may even turn on its last line, so position is not the difference.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Aristotle's definition of an end, quoted in lesson 12, has two halves. Which pair is it?",
      options: [
        "It follows from what came before, and nothing follows it",
        "It repeats the opening, and it resolves every question",
        "It arrives by surprise, and it reverses the beginning",
        "It is spoken by the hero, and it closes with a death",
      ],
      correctIndex: 0,
      explanation:
        "An end \"naturally follows some other thing\" but \"has nothing following it\" (ch. VII). Arriving by surprise contradicts the first half, which asks that the end follow from what came before.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Lesson 12 quotes Aristotle saying a plot \"must neither begin nor end at\" what?",
      options: ["a climax", "haphazard", "a reversal", "a recognition"],
      correctIndex: 1,
      explanation:
        "A plot \"must neither begin nor end at haphazard\" (ch. VII): an ending has to follow from what came before. Reversal and recognition are Aristotle's kinds of turn, from lesson 2.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Which failure does Archer's account of Brieux's Blanchette illustrate in lesson 12?",
      options: [
        "The ending that explains itself",
        "The ending with an unearned death",
        "The ending that simply stops",
        "The ending that ruptures the form",
      ],
      correctIndex: 2,
      explanation:
        "Blanchette was performed for a time with no third act: \"It did not end, but simply left off.\" That is failure one, the ending that stops. A rupture is the lesson's one allowed exception, not a failure.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Why, by Archer's account in lesson 12, was Blanchette performed for a time with no third act?",
      options: [
        "The censor banned the third act after the first night",
        "Brieux died before he could finish the third act",
        "The actors refused to perform the cynical ending",
        "One third act was too cynical, the next an anticlimax",
      ],
      correctIndex: 3,
      explanation:
        "Its first third act was found too cynical and its second was condemned as an anticlimax, so it ran without one. The lesson mentions no actors refusing; the cynical act was rejected, not refused.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "What did Archer call the expedient of a play that \"did not end, but simply left off\"?",
      options: ["An evasion, not a solution", "A bold and modern solution", "A necessary anticlimax", "A full close in disguise"],
      correctIndex: 0,
      explanation:
        "Archer called it \"an evasion, not a solution, of the artist's problem\" (ch. XXI). He did not praise it as a solution of any kind.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Why does lesson 12 say explaining is especially easy to fall into in a solo piece?",
      options: [
        "Solo pieces are too short to show anything in a scene",
        "A solo speaker can always turn and address the audience",
        "A lone actor has no set to carry the meaning instead",
        "Audiences at solo shows expect a lecture at the end",
      ],
      correctIndex: 1,
      explanation:
        "Because a solo speaker can always turn and address the audience, telling them what it meant is very easy. The lesson never says solo pieces are too short for scenes; the four plays in its table run from ten minutes to ninety.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "What does an explaining ending take away from the audience, per lesson 12?",
      options: [
        "The chance to see a second actor",
        "A clear statement of the theme",
        "Arriving at the meaning themselves",
        "Information about what happened",
      ],
      correctIndex: 2,
      explanation:
        "Explaining takes away the one thing the audience came for, arriving at the meaning themselves. A clear statement of the theme is what an explaining ending supplies, not what it removes.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Lesson 12 quotes Archer: \"you cannot make a play great by simply\" doing what?",
      options: [
        "adding a fourth and fifth act",
        "leaving the ending to the crowd",
        "explaining what it all meant",
        "killing off your protagonist",
      ],
      correctIndex: 3,
      explanation:
        "\"A very great play may, and often must, end in death; but you cannot make a play great by simply killing off your protagonist\" (ch. XXI). Explaining is failure two, but it is not what this quotation is about.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Why does lesson 12 call an unearned death \"the first failure in disguise\"?",
      options: [
        "It dodges what the change meant, so it only stops",
        "It states the meaning aloud in a final speech",
        "It breaks the form by turning to the audience",
        "It drags the story on long after the turn",
      ],
      correctIndex: 0,
      explanation:
        "An ending that kills the speaker to avoid deciding what the change meant is just a stop with a death attached. Stating the meaning aloud is failure two, the opposite move.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Which of these is one of the three shapes of ending that lesson 12 says work?",
      options: [
        "The speaker explaining the lesson",
        "The withheld thing, finally said",
        "A death that settles the problem",
        "The lights going down on events",
      ],
      correctIndex: 1,
      explanation:
        "The three shapes are the image, the small action, and the withheld thing, finally said. The lights going down on concluded events is failure one, the ending that only stops.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "What makes an image ending work best, per lesson 12?",
      options: [
        "A new object appears in the final minute",
        "The speaker describes the image in detail",
        "An object or gesture set up earlier returns",
        "The lights shift to a different color",
      ],
      correctIndex: 2,
      explanation:
        "The image works best when an object or gesture set up earlier returns, so its return does the work. A brand-new object at the end has no set-up to pay off.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "How does lesson 12 define the small action?",
      options: [
        "One line the speaker repeats from the opening scene",
        "One gesture the speaker makes toward the audience",
        "One prop the speaker introduces in the last minute",
        "One thing the speaker could not have done at the start",
      ],
      correctIndex: 3,
      explanation:
        "The small action is one thing the speaker could not have done at the start: the change made physical. Repeating an opening line shows no change in what the speaker can do.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "When does \"the withheld thing, finally said\" work as an ending, per lesson 12?",
      options: [
        "Once, and only if the withholding was real",
        "Whenever the speaker has an audience role",
        "Only in pieces shorter than ten minutes",
        "Every time, as long as it is said plainly",
      ],
      correctIndex: 0,
      explanation:
        "\"It works once, and only if the withholding was real.\" Saying it plainly is not enough on its own; the audience must have been waiting for it.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Which line of The Stronger does lesson 12 treat as the set-up for its ending?",
      options: [
        "Her claim to be the stronger one at last",
        "Her line about the tulips on the slippers",
        "Her question about why her rival is silent",
        "Her memory of the summers at the lake",
      ],
      correctIndex: 1,
      explanation:
        "Early on, unpacking the slippers, Mme. X. says, \"I can't bear tulips, but he wants tulips on everything.\" The slippers return in the last action. Her question to the silent rival is the turn of lesson 4, not the set-up.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "How does The Stronger end, as lesson 12 describes it?",
      options: [
        "She tears up the slippers and stays put",
        "She turns to the audience and explains",
        "She picks up the slippers and goes home",
        "She waits until her rival finally speaks",
      ],
      correctIndex: 2,
      explanation:
        "\"[Rises and picks up slippers.]\" (p. 8), and her last line is \"Now I'm going home to love him. [Goes.]\" (p. 9). Nothing is explained to the audience.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Lesson 12 says The Stronger ends on which two shapes at once?",
      options: [
        "A small action and an explanation",
        "A death and a withheld thing said",
        "An image and a rupture of form",
        "An image and a small action",
      ],
      correctIndex: 3,
      explanation:
        "The slippers with their tulips are the image, and picking them up and going home is the small action. Nothing is explained, so an explanation is exactly what the ending avoids.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "What question does lesson 12 say The Stronger's exit leaves to the audience?",
      options: [
        "Whether her exit is strength or surrender",
        "Whether her husband will ever come home",
        "Whether her rival will forgive her",
        "Whether the slippers were a gift at all",
      ],
      correctIndex: 0,
      explanation:
        "Whether that exit is strength or surrender is left to the audience: the question the play's title leaves open. The lesson raises no question about the husband; the one it names is strength or surrender.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "What is the one exception lesson 12 allows to the rule against explaining?",
      options: [
        "The epilogue, where a narrator sums up",
        "The rupture, where the form changes",
        "The finale, where the lights go down",
        "The encore, where the actor bows",
      ],
      correctIndex: 1,
      explanation:
        "The rupture: a speaker who has avoided direct address all evening turns and says the thing plainly. An epilogue that sums up is the explaining ending the rule forbids.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Why does the rupture land, according to lesson 12?",
      options: [
        "Because the speaker finally explains what it all meant",
        "Because a second actor walks on to say the last line",
        "Because the form changes, not because content is stated",
        "Because the audience was waiting for a death all along",
      ],
      correctIndex: 2,
      explanation:
        "\"That lands because the FORM changes, not because the content is stated.\" A speaker explaining what it meant is failure two, which the rupture only resembles.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "What running time does Not I's licensing house list, as lesson 12 reports it?",
      options: ["Duration 30 minutes", "Duration 45 minutes", "Duration 60 minutes", "Duration 10 minutes"],
      correctIndex: 3,
      explanation:
        "Concord Theatricals lists Not I at \"Duration 10 minutes\". Sixty minutes is the figure the same licensing house gives for Krapp's Last Tape.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Which play's 60-minute running time comes with the note \"No Intermission\", per lesson 12?",
      options: ["Krapp's Last Tape", "Every Brilliant Thing", "Fires in the Mirror", "Beckett's Not I"],
      correctIndex: 0,
      explanation:
        "Concord Theatricals lists Krapp's Last Tape at \"Duration 60 minutes (1 hour)\", \"No Intermission\". Not I is the other Beckett play in the table, at ten minutes.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Who gave Every Brilliant Thing's running time of \"approximately 75 minutes with no interval\", per lesson 12?",
      options: [
        "Its licensing house, Concord Theatricals, undated",
        "The State Theatre Company South Australia, for 2023",
        "The Christian Science Monitor, in its 1992 article",
        "Paines Plough, on the page for its first production",
      ],
      correctIndex: 1,
      explanation:
        "The figure is the State Theatre Company South Australia's, for its 2023 production. The Monitor's 1992 figure is for Fires in the Mirror.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Where does lesson 12's figure for Fires in the Mirror, \"a 90-minute performance\", come from?",
      options: [
        "Its licensing house's duration listing",
        "The State Theatre Company's 2023 guide",
        "The Christian Science Monitor, 1992",
        "Signature Theatre's 2019 study guide",
      ],
      correctIndex: 2,
      explanation:
        "The table credits The Christian Science Monitor, 1992. The licensing-house listings in the table are for the two Beckett plays.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "What rule does lesson 12 draw from the four running times it reports?",
      options: [
        "Most solo pieces should run between forty-five and ninety",
        "A solo piece should never run any longer than an hour",
        "Pieces with audience parts run longer than the others",
        "None: four plays are not a sample, and length is a decision",
      ],
      correctIndex: 3,
      explanation:
        "\"Four plays are not a sample, so this course draws no rule from them about how long most solo pieces run.\" A forty-five-to-ninety range is exactly the kind of rule the lesson declines to draw.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "What does lesson 12 say the four running times do show?",
      options: [
        "Range: these four run from ten minutes to ninety",
        "Trend: solo pieces have grown longer since 1972",
        "Limit: no solo piece has run past ninety minutes",
        "Norm: about an hour is the standard solo length",
      ],
      correctIndex: 0,
      explanation:
        "\"What the figures do show is range: these four run from ten minutes to ninety, and the length is a decision.\" A standard length is a norm the lesson refuses to claim from four plays.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "What caution does lesson 12 attach to a licensing page's running time?",
      options: [
        "Licensing houses always round up to the hour",
        "A given production may run longer or shorter",
        "The figure includes the interval and the bows",
        "The figure only applies to the first production",
      ],
      correctIndex: 1,
      explanation:
        "A given production may run longer or shorter than its licensing page says. Not I's listing of ten minutes shows the figures are not rounded to the hour.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "What is lesson 12's own advice for a draft of any length?",
      options: [
        "Cut any stretch longer than eight minutes",
        "Keep the piece under one hour in all cases",
        "Mark every point where the texture changes",
        "Add an interval once it passes one hour",
      ],
      correctIndex: 2,
      explanation:
        "Mark every point in your draft where the texture changes. The lesson gives no fixed number of minutes for a stretch, so an eight-minute rule is not its advice.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "A reader says they drifted halfway through your draft. Where does lesson 12 say to look first?",
      options: [
        "The opening lines, which set out the address",
        "The sources, to see whether a fact is wrong",
        "The ending, which may explain far too much",
        "The long stretches where no texture changes",
      ],
      correctIndex: 3,
      explanation:
        "When a reader says they drifted, the long unmarked stretches, where no texture changes, are the first place to look.",
      sourceLessonSlug: "mono-endings",
    },
    {
      prompt: "Which changes count as changes of texture in lesson 12's advice?",
      options: [
        "Address, tense, energy, or who the speaker is being",
        "Lighting cues, sound cues, costume and the set",
        "Only new scenes, marked by a blackout each time",
        "Only entrances and exits of other characters",
      ],
      correctIndex: 0,
      explanation:
        "The lesson lists the address, the tense, the energy, or who the speaker is being. Lighting cues, sound cues and costume are not on the lesson's list.",
      sourceLessonSlug: "mono-endings",
    },

    // ── Lesson 13 · mono-revision ────────────────────────────────────────────────────────────────
    {
      prompt: "Why does lesson 13 say the five revision passes must go in order?",
      options: [
        "Each pass takes the same time, so order is fair",
        "Structure comes first and sentences come last",
        "The reader's two questions must come first",
        "Sentences come first so the draft reads well",
      ],
      correctIndex: 1,
      explanation:
        "\"Five passes, in order, because the order matters: structure first, sentences last.\" Putting sentences first is the mistake the order exists to prevent.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "In lesson 13's order, what is Pass 1?",
      options: ["The address", "Sentences", "The change", "Explaining"],
      correctIndex: 2,
      explanation:
        "Pass 1 is the change: write, in one sentence, what is different at the end. The address is Pass 2, checked only once the change is settled.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "In Pass 1, what should you do if you cannot write the change in one sentence?",
      options: [
        "Move on to Pass 2 and return later",
        "Polish the sentences until it appears",
        "Accept a piece with no change at all",
        "Stop revising and solve that first",
      ],
      correctIndex: 3,
      explanation:
        "\"If you cannot, stop revising and solve that; nothing else will fix it.\" Moving on to Pass 2 would revise a draft whose change is still unknown.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "After Pass 1, what is the status of every passage you did not mark as carrying the change?",
      options: ["They are now on trial", "They are cut at once", "They are kept as mood", "They move to the end"],
      correctIndex: 0,
      explanation:
        "\"What is unmarked is now on trial.\" Lesson 13 does not cut unmarked passages at once; the later passes decide what stays.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What does Pass 2 check?",
      options: [
        "That every scene carries the change forward",
        "That every line fits the listener you defined",
        "That every sentence has rhythm in the mouth",
        "That every meaning is stated for the audience",
      ],
      correctIndex: 1,
      explanation:
        "Pass 2 is the address: read it as the listener you defined and ask whether the speaker would say this, to them, this way. Scenes that do not carry the change are Pass 3's job.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "Besides single lines that break the address, what does Pass 2 check for?",
      options: [
        "A tense that stays the same for the whole piece",
        "A listener who is named at the top of the script",
        "An address that changes with no decision behind it",
        "A structure that repeats the same subject twice",
      ],
      correctIndex: 2,
      explanation:
        "Pass 2 checks for drift: does the address change without a decision behind it? Naming the listener at the top of the script is what lesson 6 asks you to do, not a fault to find.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "In Pass 3, which two kinds of passage do you look for?",
      options: [
        "Lines that break the address, and drift",
        "Stated meanings, and feelings told outright",
        "Clumsy rhythm, and lines hard to speak",
        "Summary doing scene work, and idle scenes",
      ],
      correctIndex: 3,
      explanation:
        "Pass 3 finds summary doing work a scene should do, and scenes that are not carrying the change, then converts or cuts. Stated meanings are what Pass 4 hunts.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "Which pass does lesson 13 say is where a draft usually gets shorter and better at the same time?",
      options: ["Pass 3: Scene and summary", "Pass 1: The change", "Pass 5: Sentences", "Pass 2: The address"],
      correctIndex: 0,
      explanation:
        "Of Pass 3 the lesson says: \"This is where a draft usually gets shorter and better at the same time.\" Pass 5 works on rhythm and lines, after the big cuts are made.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What do you hunt for in Pass 4?",
      options: [
        "Places where the address drifts unmarked",
        "Places you told the audience what to feel",
        "Places where summary should be a scene",
        "Places where the rhythm trips the tongue",
      ],
      correctIndex: 1,
      explanation:
        "Pass 4 is explaining: the places you told the audience what to feel or what something meant. Summary that should be a scene belongs to Pass 3.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "Which explaining lines does Pass 4 tell you to keep?",
      options: [
        "Those that make the theme clear for a younger crowd",
        "Those the writer finds the most beautiful lines",
        "Those whose removal genuinely breaks understanding",
        "Those that come at the very end of the piece",
      ],
      correctIndex: 2,
      explanation:
        "Keep the ones where removing them genuinely breaks understanding, which is rarer than it feels. Keeping lines because they are beautiful is the attachment the order of passes guards against.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What goes wrong if you do Pass 5, sentences, before Pass 1?",
      options: [
        "You lose track of who the speaker is talking to",
        "You cannot find the line where the turn happens",
        "You cut too much and the piece runs too short",
        "You polish material that should not be there",
      ],
      correctIndex: 3,
      explanation:
        "You will polish material that should not be there, then find you cannot cut it because it is beautiful. The risk is keeping too much, not cutting too much.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "Why does a polished passage become hard to cut, per lesson 13's self-check?",
      options: [
        "Polishing produces attachment, a kind of sunk cost",
        "Readers always ask for the best lines to be kept",
        "Beautiful passages usually carry the change",
        "Cutting a polished line breaks the address",
      ],
      correctIndex: 0,
      explanation:
        "Polishing produces attachment, which builds sunk cost into material structural revision would remove. Good writing does not mean a passage carries the change, which is the self-check's whole point.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "Lesson 13's self-check compares defending a scene because it is well written to which earlier error?",
      options: [
        "Undefined address in a different costume",
        "\"It really happened\" in a different costume",
        "The circle without progress, in disguise",
        "An ending that explains, in a new form",
      ],
      correctIndex: 1,
      explanation:
        "Defending a scene because the writing is good is \"the 'it really happened' error from lesson 7 in a different costume\": keeping something for a reason other than the change.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What does lesson 13 tell you to do once the five passes are done?",
      options: [
        "Read it silently, twice, at a desk",
        "Give it to a group for opinions first",
        "Read it aloud, standing, in one go",
        "Record it and listen back the next day",
      ],
      correctIndex: 2,
      explanation:
        "\"Then read it aloud, standing, in one go. Not at a desk.\" A silent read at a desk is exactly what the lesson rules out.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "Which of these does lesson 13 say you will only learn standing up?",
      options: ["Where a sentence is misspelled", "Which sources need a locator", "Who your listener should be", "Where you run out of breath"],
      correctIndex: 3,
      explanation:
        "Standing up teaches where you run out of breath, where you get bored of your own voice, where a transition has no physical logic, and how long the piece runs. Choosing the listener comes before drafting, in lesson 6.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What are the two questions lesson 13 says to ask a first reader?",
      options: [
        "Where did you stop following? What did you think it was about?",
        "What did you like most? What would you change if it were yours?",
        "Was the ending clear enough? Should the speaker explain more?",
        "Did the characters feel real? Was it the right length for you?",
      ],
      correctIndex: 0,
      explanation:
        "The two questions are \"Where did you stop following?\" and \"What did you think it was about?\" Asking what a reader would change invites them to redesign your piece.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What does \"Where did you stop following?\" tell the writer, per lesson 13?",
      options: ["Whether the change landed", "Whether the withholding worked", "Whether the address held", "Whether the length was right"],
      correctIndex: 1,
      explanation:
        "\"The first tells you whether the withholding worked; the second, whether the change landed.\" Whether the change landed is the other question's job.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What does \"What did you think it was about?\" tell the writer, per lesson 13?",
      options: ["Whether the withholding worked", "Whether the listener was clear", "Whether the change landed", "Whether the sentences flowed"],
      correctIndex: 2,
      explanation:
        "The second question tells you whether the change landed. Whether the withholding worked is what \"Where did you stop following?\" tests.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "Why does lesson 13 say to ask a first reader only those two questions?",
      options: [
        "Readers cannot judge an unperformed draft",
        "Two questions are all the time a reader gives",
        "Other questions belong only to a facilitator",
        "Anything more invites them to redesign your piece",
      ],
      correctIndex: 3,
      explanation:
        "\"Anything more invites them to redesign your piece.\" The lesson says nothing about how much time a reader will give; the limit protects the piece, not the reader's schedule.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "How many roles does lesson 13 say Lerman's Critical Response Process has, and what are they?",
      options: [
        "Three: the maker, the responders, a facilitator",
        "Two: the maker and a panel of trained critics",
        "Four: writer, director, actor, and audience",
        "Three: the maker, an editor, and a mentor",
      ],
      correctIndex: 0,
      explanation:
        "Three roles: the artist or maker, the responders, and a facilitator. The lesson names no editor or mentor, and no panel of critics.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "Which is the first of the \"4 core steps\" in Lerman's process, as lesson 13 lists them?",
      options: ["Permissioned Opinions", "Statements of Meaning", "Neutral Questions", "Maker as Questioner"],
      correctIndex: 1,
      explanation:
        "Step 1 is Statements of Meaning: responders say what was meaningful or striking in the work. Permissioned Opinions is the last of the four steps.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "When is a question neutral, in Lerman's process as lesson 13 quotes it?",
      options: [
        "When the facilitator has approved it",
        "When it can be answered yes or no",
        "When it has no opinion couched in it",
        "When it is asked by the maker alone",
      ],
      correctIndex: 2,
      explanation:
        "\"Questions are neutral when they do not have an opinion couched in them.\" The lesson sets no yes-or-no test; a neutral question is defined by the absence of an opinion.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What happens in the Permissioned Opinions step, as lesson 13 describes it?",
      options: [
        "Responders vote on which opinions to share",
        "The facilitator chooses which opinions count",
        "The maker gives opinions on the responders",
        "Responders ask first, and the maker may say no",
      ],
      correctIndex: 3,
      explanation:
        "Responders ask \"I have an opinion about _____, would you like to hear it?\", and \"The artist/maker has the option to say no.\" The maker, not the facilitator, decides.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "How does lesson 13 say the two questions and Lerman's process both protect the writer?",
      options: [
        "The questions by being narrow, the process by its structure",
        "The questions by being kind, the process by its trained critics",
        "Both forbid opinions of any kind from the reader or group",
        "Both keep the writer out of the room during the feedback",
      ],
      correctIndex: 0,
      explanation:
        "Both protect the writer from having the piece redesigned: the two questions by being narrow, the Critical Response Process by its structure. Lerman's process allows opinions, with permission, so neither forbids them outright.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "You have a first draft and one friend with two minutes. Which feedback does lesson 13 point you to?",
      options: ["Lerman's full process", "The two questions", "A group vote on cuts", "A facilitated session"],
      correctIndex: 1,
      explanation:
        "The two questions need one reader and two minutes and suit a first draft. Lerman's process needs a group and a facilitator, which one friend cannot supply.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "Which is a way lesson 13 says Lerman's process differs from the two questions?",
      options: [
        "It tests just two things, withholding and the change",
        "It is meant only for a first draft and nothing else",
        "It holds opinions back until the maker asks for them",
        "It needs only one reader and about two minutes",
      ],
      correctIndex: 2,
      explanation:
        "Lerman's process holds opinions back until the maker asks for them. Testing just the withholding and the change describes the two questions, not Lerman's process.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What did Elam write about Beckett and Krapp's Last Tape after it opened, as lesson 13 quotes him?",
      options: [
        "He refused to let anyone change a word of it",
        "He withdrew it after the first run in London",
        "He rewrote it only once, for a single revival",
        "He was continually changing it for new productions",
      ],
      correctIndex: 3,
      explanation:
        "\"He was continually changing Krapp's Last Tape, restlessly revising and adapting it for new productions\" (p. 45). Continually is the opposite of a single rewrite.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What did Beckett realize about a text for the stage, in Elam's account in lesson 13?",
      options: [
        "It is provisional, reinvented every time it is staged",
        "It is a fixed literary object, finished at the premiere",
        "It belongs to the director once rehearsals begin",
        "It should be published before it is ever performed",
      ],
      correctIndex: 0,
      explanation:
        "Elam says a text for the stage \"is not a fixed literary object but a kind of provisional artefact, that has to be reinvented every time it goes on stage\" (p. 46). A fixed literary object is what Elam says the text is not.",
      sourceLessonSlug: "mono-revision",
    },
    {
      prompt: "What does lesson 13 conclude from Beckett's revisions for a solo writer?",
      options: [
        "Revision should stop on the night of the premiere",
        "Your draft stays a draft for longer than you think",
        "Only the first production's text should be printed",
        "A writer should revise only before casting begins",
      ],
      correctIndex: 1,
      explanation:
        "A solo script is revised again every time someone stands up to perform it, \"so your draft is a draft for longer than you think.\" Revision does not end at the premiere.",
      sourceLessonSlug: "mono-revision",
    },

    // ── Lesson 14 · mono-drill ───────────────────────────────────────────────────────────────────
    {
      prompt:
        "A student's piece describes one summer beautifully, and nothing about the speaker is different at the end. What does the drill name as missing?",
      options: ["A second actor", "A longer ending", "The change", "More description"],
      correctIndex: 2,
      explanation:
        "A piece where nothing is different at the end is missing the change: however well written, it is an anecdote. More description would add atmosphere, not a change.",
      sourceLessonSlug: "mono-drill",
    },
    {
      prompt:
        "A speaker would say the same words, the same way, to a mirror or a stadium. Which decision has the writer skipped?",
      options: ["Which structure to build on", "How long the piece should run", "Where the turn should fall", "Who the speaker is talking to"],
      correctIndex: 3,
      explanation:
        "The undefined thing is the audience, who the speaker is talking to. With no defined listener nothing is at stake in the telling, whatever the structure.",
      sourceLessonSlug: "mono-drill",
    },
    {
      prompt:
        "A draft tells us the brother was selfish but never shows one selfish thing he did. Which pair is out of balance?",
      options: [
        "Too much summary, too little scene",
        "Too much scene, too little summary",
        "Too much address, too little place",
        "Too much turn, too little change",
      ],
      correctIndex: 0,
      explanation:
        "Telling instead of showing is too much summary. Telling is faster and weaker; scene the moments the change runs through. Too much scene is the reverse of this draft's problem.",
      sourceLessonSlug: "mono-drill",
    },
    {
      prompt: "A list piece charms audiences, but they drift by the middle. What does the drill say is missing underneath?",
      options: [
        "More items, read at a faster pace",
        "A change running under the list",
        "A second list in reverse order",
        "A blackout between the items",
      ],
      correctIndex: 1,
      explanation:
        "Nothing about item nine makes an audience need item ten unless something is changing across the items. More items at a faster pace still give no reason to need the next one.",
      sourceLessonSlug: "mono-drill",
    },
    {
      prompt: "A piece ends with the speaker telling us what it all meant. What does the drill say should replace that?",
      options: ["A longer, clearer explanation", "A blackout before the last line", "An image or a small action", "A death to close the story"],
      correctIndex: 2,
      explanation:
        "Replace the explanation with an image or a small action, so the audience arrives at the meaning themselves. A death used to close the story is the unearned ending of lesson 12.",
      sourceLessonSlug: "mono-drill",
    },
    {
      prompt: "A piece moves between two times, but the signal for each move keeps changing. What breaks, per the drill?",
      options: [
        "The speaker loses track of the listener",
        "The turn arrives too early in the piece",
        "The running time goes past one hour",
        "The audience stops trusting the signal",
      ],
      correctIndex: 3,
      explanation:
        "When the marker varies, the audience stops trusting it and waits politely instead of following. The fix is one consistent signal, used every time.",
      sourceLessonSlug: "mono-drill",
    },
    {
      prompt:
        "A writer polishes every sentence first, then cannot bear to cut any of them. Which rule from the drill was broken?",
      options: [
        "Sentences come last, after structure",
        "Read it aloud before any other pass",
        "Ask the reader for opinions first",
        "Fix the address before the change",
      ],
      correctIndex: 0,
      explanation:
        "Sentences come last, because polishing creates attachment to material that structural revision should remove. The change comes before the address, not after it.",
      sourceLessonSlug: "mono-drill",
    },
    {
      prompt:
        "A speaker circles the same subject five times. How do you tell, per the drill, whether the piece is progressing?",
      options: [
        "Count the number of times it returns",
        "Name what is different on each pass",
        "Check that the wording stays the same",
        "Time each return with a stopwatch",
      ],
      correctIndex: 1,
      explanation:
        "Name what is different on each pass; if you cannot, it is repetition. Counting the returns says how often the speaker circles, not whether each pass gets closer.",
      sourceLessonSlug: "mono-drill",
    },
    {
      prompt:
        "Besides \"the turn\", which older name does the drill accept for the moment the change becomes irreversible?",
      options: ["The button", "The summary", "The reversal", "The beat"],
      correctIndex: 2,
      explanation:
        "The drill accepts \"the reversal\", Aristotle's \"change by which the action veers round to its opposite\". Summary is half of the scene-and-summary pair, a different term entirely.",
      sourceLessonSlug: "mono-drill",
    },
  ],
};

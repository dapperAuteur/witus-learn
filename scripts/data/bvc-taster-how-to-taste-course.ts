// Authored "BVC Taster: How to Taste Anything" (TASTE-00), the method course under every BVC Taster, on
// Better Vice Club. Free, not age-gated: every drill uses foods and soft drinks.
//
// Brief: plans/future-courses/bvc-taster/2026-12-14-bvc-taster-how-to-taste-brief.md (approved by BAM
// 2026-12-16: "create the taster course first"; A9 level the IFST Foundation Certificate in Sensory Science).
// Sources packet: plans/sources-packets/bvc-taster-how-to-taste.md (26 entries approved 2026-12-17; A1, Pires
// et al. 2020, added during writing, approved the same day).
// Research notes: plans/future-courses/bvc-taster/research/bvc-taster-how-to-taste-notes.md.
//
// BUILD STATE (2026-12-17): modules 1 to 3 written (lessons 1 to 5, their key terms and quizzes) and approved by
// BAM. Modules 4 to 6 (the mind in the cup, words and method, the capstone) follow once BAM says go (BAM,
// 2026-12-17: "don't start modules 4 to 6 yet"). The brief's question 2, which decides how much of each Taster's
// opening this course replaces, and with it the CYOA introduction to the Tasters (the brief's answer 1), is open
// (task 474).
//
// Read-through (rubric D4): modules 1 to 3 read by BAM on 2026-12-17, every lesson, flight, key-terms lesson and
// quiz with its answers, in the PDF reading copy (`pnpm export:pdf bvc-taster-how-to-taste`), and approved ("I read
// content/pdf/bvc-taster-how-to-taste.pdf. its approved."). Modules 4 to 6 need their own before vetting (E1).
//
// Sourcing discipline (the load-bearing part of this file):
//   * Only what the packet's sources say is asserted. The papers the packet marks "Abstract only" (Small 2005,
//     Shepherd 2006, Spence 2015b, Chandrashekar 2006, Hummel 2009, Sorokowska 2017, Parr 2002 in modules 1 to 3)
//     are used only for what their abstracts say.
//   * The tongue map (lesson 3) is taught from Spence (2022), CC BY 4.0, re-read in full on 2026-12-17 (NCBI
//     E-utilities, PMC8956797) and every quote matched to its section. Bartoshuk (1978, 1993), Collings (1974),
//     Feeney and Hayes (2014) and Marshall (2013) are cited "as cited in" Spence, because only Spence was read.
//     Its Figure 1 is NOT reproduced: panel B is "Reprinted from Marshall (2013), with permission", outside the
//     license. The lesson links to the figure and describes it.
//   * Astringency (lessons 2 and 4) rests on Pires et al. (2020), section 1.1, re-read 2026-12-17 (PMC7465539,
//     CC BY 4.0). It is packet entry A1, added during writing and approved by BAM on 2026-12-17.
//   * "75 to 95 percent of taste is smell" is taught as a claim to retire (Spence, 2015b), never as a fact.
//   * Lesson 5's smell-training research was done on patients with smell loss. It is held to the Tier 2 rule:
//     peer-reviewed only, described as research on patients, no treatment advice.
//   * No affiliation with IFST, the SCA, the Cicerone Certification Program or SSI is claimed, and nothing here
//     is exam preparation. Lesson 1 says so.
//   * No brand is named or recommended. Every flight uses grocery-store items and has an alternate (the shared
//     Flight type makes `alternate` required).
//   * Sources found by an AI search carry [Found with AI]; the ISO previews and Pinto et al. (2025) came from
//     BAM's files and do not. No AI tool is cited.
//
// House rule: no em dashes or en dashes in prose (quotations keep their printed punctuation).

import type { AuthoredCourse } from "./authored-course";
import { flightCard, type Flight } from "../lib/sommelier";

const ALT = "If you cannot have these";

/** The standing food-safety and method note, stated once in lesson 1 and meant for every flight. */
const TASTE_METHOD_NOTE = `> **Small amounts, your own limits.** Every flight lists what it uses. Skip anything you are allergic to, cannot eat, or simply do not want, and run the alternate at the bottom of the flight instead: it teaches the same thing. Taste a little at a time, rinse with water between samples, and spit into a cup when a flight has many samples. No flight needs a particular brand, and none needs alcohol or caffeine.`;

// ─────────────────────────────── SOURCES (APA 7) ───────────────────────────────
// Each entry is the packet's reference. A lesson's ## Sources line adds a Locator and, where the packet records
// that an AI search found it, the [Found with AI] tag, in that order.

const IFST =
  "Institute of Food Science & Technology. (2023, April 1). *Sensory training accreditation*. https://www.ifst.org/node/7533";
const SCA_QGRADER =
  "Specialty Coffee Association. (n.d.). *Q Grader*. SCA Education. Retrieved December 16, 2026, from https://sca.coffee/education/q-grader";
const CICERONE =
  "Cicerone Certification Program. (n.d.). *Titles, trademarks & proper use*. Retrieved December 17, 2026, from https://cicerone.org/us-en/node/866";
const SSI =
  "Sake Service Institute International. (n.d.). *SSI International*. Retrieved December 14, 2026, from https://ssiintl.jp/";
const SMALL_2005 =
  "Small, D. M., Gerber, J. C., Mak, Y. E., & Hummel, T. (2005). Differential neural responses evoked by orthonasal versus retronasal odorant perception in humans. *Neuron, 47*(4), 593-605. https://doi.org/10.1016/j.neuron.2005.07.022";
const SHEPHERD_2006 =
  "Shepherd, G. M. (2006). Smell images and the flavour system in the human brain. *Nature, 444*(7117), 316-321. https://doi.org/10.1038/nature05405";
const SPENCE_2015B =
  "Spence, C. (2015b). Just how much of what we taste derives from the sense of smell? *Flavour, 4*, 30. https://doi.org/10.1186/s13411-015-0040-2";
const SPENCE_2022 =
  "Spence, C. (2022). The tongue map and the spatial modulation of taste perception. *Current Research in Food Science, 5*, 598-610. https://doi.org/10.1016/j.crfs.2022.02.004";
const CHANDRASHEKAR_2006 =
  "Chandrashekar, J., Hoon, M. A., Ryba, N. J. P., & Zuker, C. S. (2006). The receptors and cells for mammalian taste. *Nature, 444*(7117), 288-294. https://doi.org/10.1038/nature05401";
const BUCK_AXEL_1991 =
  "Buck, L., & Axel, R. (1991). A novel multigene family may encode odorant receptors: A molecular basis for odor recognition. *Cell, 65*(1), 175-187. https://doi.org/10.1016/0092-8674(91)90418-X";
const NOBEL_2004 =
  "NobelPrize.org. (n.d.). *The Nobel Prize in Physiology or Medicine 2004*. Nobel Prize Outreach. Retrieved December 16, 2026, from https://www.nobelprize.org/prizes/medicine/2004/summary/";
const PIRES_2020 =
  "Pires, M. A., Pastrana, L. M., Fuciños, P., Abreu, C. S., & Oliveira, S. M. (2020). Sensorial perception of astringency: Oral mechanisms and current analysis methods. *Foods, 9*(8), 1124. https://doi.org/10.3390/foods9081124";
const HUMMEL_2009 =
  "Hummel, T., Rissom, K., Reden, J., Hähner, A., Weidenbecher, M., & Hüttenbrink, K.-B. (2009). Effects of olfactory training in patients with olfactory loss. *The Laryngoscope, 119*(3), 496-499. https://doi.org/10.1002/lary.20101";
const SOROKOWSKA_2017 =
  "Sorokowska, A., Drechsler, E., Karwowski, M., & Hummel, T. (2017). Effects of olfactory training: A meta-analysis. *Rhinology, 55*(1), 17-26. https://doi.org/10.4193/Rhino16.195";
const PARR_2002 =
  "Parr, W. V., Heatherbell, D., & White, K. G. (2002). Demystifying wine expertise: Olfactory threshold, perceptual skill and semantic memory in expert and novice wine judges. *Chemical Senses, 27*(8), 747-755. https://doi.org/10.1093/chemse/27.8.747";
const PINTO_2025 =
  "Pinto, M., Barros, P., Correia, E., & Vilela, A. (2025). Triangle test in sensory analysis: Approaches and challenges in the context of proficiency testing. *Ciência e Técnica Vitivinícola, 40*(1), 10-28. https://doi.org/10.1051/ctv/ctv2025400110";

// ─────────────────────────────── FLIGHTS ───────────────────────────────

const FLIGHT_A: Flight = {
  n: 1,
  title: "The nose pinch",
  teaches: "Which part of a candy's flavor reaches you through the nose from inside the mouth, by closing that route and then opening it.",
  tier: "core",
  bottles: [
    { role: "The samples", target: "Jelly beans or hard candies in three fruit flavors, one color if you can find it", priceUsd: "2-5", substitute: "Any fruit-flavored candy, handed to you by a helper so you do not see it" },
    { role: "A rinse", target: "A glass of water", priceUsd: "0", substitute: "Any plain drinking water" },
    { role: "A helper", target: "Anyone who can hand you a candy without telling you its flavor", priceUsd: "0", substitute: "Put the candies in a bag and draw one with your eyes closed" },
  ],
  procedure: [
    "Ask your helper to pick a candy without showing you its color or telling you its flavor.",
    "Pinch your nose shut before the candy goes in your mouth. Chew. Write down what you can name: sweet, sour, and the flavor, if you can say it.",
    "Keep chewing and let go of your nose. Write down what changes in the first few seconds.",
    "Rinse with water. Repeat with the other two candies, then do one more with your nose open the whole time, for comparison.",
    "Write one sentence for each candy: what you had with the nose closed, and what arrived when you opened it.",
  ],
  lookFor: "You can say, from your own notes, what you could name with your nose closed and what changed when air could move again, and you can name the route that change took: retronasal.",
  alternate: "Sugar-free: stir a pinch of ground cinnamon into a spoonful of plain unsweetened yogurt, or into unsweetened applesauce if you avoid dairy, and run the same pinch and release.",
};

const FLIGHT_B: Flight = {
  n: 2,
  title: "The calibration set",
  teaches: "The five basic tastes, one at a time and at rising strength, and astringency as something you feel rather than taste.",
  tier: "core",
  bottles: [
    { role: "Sweet", target: "Table sugar", priceUsd: "0-2", substitute: "Any plain white sugar" },
    { role: "Sour", target: "One lemon", priceUsd: "1-2", substitute: "Bottled lemon juice" },
    { role: "Salty", target: "Table salt", priceUsd: "0-1", substitute: "Any plain salt without added flavors" },
    { role: "Bitter, and the grip of astringency", target: "Plain black tea bags", priceUsd: "3-5", substitute: "Decaffeinated black tea, steeped the same way" },
    { role: "Umami (savory)", target: "Low-sodium vegetable or mushroom broth", priceUsd: "2-4", substitute: "Any plain savory broth, diluted with water" },
    { role: "Weight in the mouth", target: "Skim milk and whole milk", priceUsd: "3-6", substitute: "A thin and a thick unsweetened plant drink" },
  ],
  procedure: [
    "Line up three small cups of water for each taste. Sweet: a quarter, a half and a whole teaspoon of sugar per cup. Sour: a few drops, a teaspoon and a tablespoon of lemon juice. Salty: a pinch, a quarter teaspoon and a half teaspoon of salt. Taste each set weakest first, rinsing with plain water between cups.",
    "Steep one tea bag in a cup of hot water for two minutes, another for five, another for ten. Let them cool. Sip each and hold it. Note two things separately: the bitter taste, and any drying or rough feeling on your gums and tongue after you swallow or spit.",
    "Warm a little broth. Taste it, then taste a cup of water salted to about the same saltiness. Write down whether the broth gives you something the salt water does not.",
    "Sip skim milk, then whole milk. Note what changes. Decide whether it is a taste, a smell, or a feeling of weight.",
    "For each of the five tastes and for astringency, write one sentence in your own words. Not a word from a wine or coffee note: your word.",
  ],
  lookFor: "You can name each of the five basic tastes in your own words, point to astringency as a feeling rather than a taste, and say at which cup each taste first became clear to you.",
  alternate: "Low-sodium: use a quarter of the salt and stop at the first cup you can taste; skip the broth's salt comparison. Lower caffeine: decaffeinated black tea for the tea steps. No dairy: a thin and a thick unsweetened plant drink for the weight step. No citrus: a splash of plain white vinegar in water for sour.",
};

const FLIGHT_C: Flight = {
  n: 3,
  title: "Two weeks of smell training, the kitchen version",
  teaches: "Whether practice changes how quickly and surely you recognize four everyday smells, measured by a blind check at the end.",
  tier: "core",
  bottles: [
    { role: "Four smells", target: "A lemon (for zest), whole cloves, fresh mint leaves, ground cinnamon", priceUsd: "6-12", substitute: "Any four distinct kitchen smells: coffee beans, an orange, dried rosemary, cocoa powder" },
    { role: "Four jars", target: "Small jars or cups with lids, or cups covered with foil", priceUsd: "0-5", substitute: "Four small cups, each with a saucer on top" },
    { role: "A log", target: "A notebook or a note on your phone", priceUsd: "0", substitute: "Any sheet of paper, kept in one place" },
  ],
  procedure: [
    "Put a little of each smell in its own jar. Mark a code on the bottom of each jar (A, B, C, D) and write down which is which on a separate page.",
    "Twice a day, morning and evening, open each jar, sniff it for a few slow breaths, and say its name. Write the date, the time, and one word for how clear each smell was.",
    "Refresh the lemon zest and mint every few days, because they fade.",
    "At the end of the two weeks, ask a helper to set the four jars in front of you in a random order. With your eyes closed, sniff and name each one. Your helper writes down what you said and checks the codes.",
    "Write two sentences: what changed over two weeks, and what you would need before you could call the change real rather than a feeling.",
  ],
  lookFor: "You have two weeks of entries and one blind result, and you can explain why a single person's log is a record and not a study.",
  alternate: "If your sense of smell is reduced or gone, this flight is not a treatment and the course gives no medical advice. Keep the log as a record you could bring to a clinician, and run every later flight on the taste and touch lines alone. If any of the four smells bothers you, swap it for another kitchen smell.",
};

// ─────────────────────────────── GLOSSARY (rubric D2a) ───────────────────────────────
// Written by scripts/seed-sommelier.ts to course_glossary_terms, upserted by (course, term). Each definition is
// written from a source in the packet; the lesson that teaches it is named.

export const HOW_TO_TASTE_GLOSSARY: { term: string; definition: string }[] = [
  { term: "Basic tastes", definition: "The five qualities the tongue's taste cells report: sweet, sour, bitter, salty and umami. Each is detected by its own kind of receptor cell (Chandrashekar et al., 2006). Lesson 2." },
  { term: "Umami", definition: "The savory taste, the fifth basic taste beside sweet, sour, bitter and salty (Chandrashekar et al., 2006). Lessons 2 and 4." },
  { term: "Orthonasal smell", definition: "Smell that reaches you through the nostrils, as when you sniff. Odors smelled this way are referred to the world outside you (Small et al., 2005). Lesson 2." },
  { term: "Retronasal smell", definition: "Smell that reaches you from inside the mouth, as you eat or drink. Odors smelled this way are referred to the mouth, so they feel like taste (Small et al., 2005). Lesson 2." },
  { term: "Flavor", definition: "What you perceive when you eat or drink, built from almost all the senses and from smell above all (Shepherd, 2006). Lesson 2." },
  { term: "Astringency", definition: "A drying, puckering, rough feeling in the mouth, understood as a tactile sensation rather than a taste (Pires et al., 2020). Lessons 2 and 4." },
  { term: "Threshold", definition: "The weakest concentration of a substance a person can detect. Sensitivity is its reciprocal: the lower the threshold, the higher the sensitivity, which is how Hänig's and Boring's plots are read (Spence, 2022). Lesson 3." },
  { term: "Tongue map", definition: "The false picture of separate zones for sweet, sour, salty and bitter, traced to Boring's 1942 replotting of Hänig's 1901 threshold data; every basic taste can be detected across the tongue (Spence, 2022). Lesson 3." },
  { term: "Calibration", definition: "In this course, tasting known samples at known strengths so you have a fixed reference for each taste before you judge an unknown one. Lesson 4." },
  { term: "Smell training", definition: "Sniffing a fixed set of odors on a schedule. Studied mainly in patients with smell loss, where it improved test scores (Hummel et al., 2009; Sorokowska et al., 2017). Lesson 5." },
  { term: "Recognition (of a smell)", definition: "Knowing a smell you have met before. Wine experts beat novices at recognizing wine odors while their detection thresholds were similar (Parr et al., 2002). Lesson 5." },
];

// ─────────────────────────────── COURSE ───────────────────────────────

export const BVC_TASTER_HOW_TO_TASTE_COURSE: AuthoredCourse = {
  title: "BVC Taster: How to Taste Anything",
  description:
    "The method under every BVC Taster, taught with foods and soft drinks so anyone can run it at a kitchen table. Learn where flavor comes from (five tastes, smell by two routes, and touch), why the tongue map is wrong and what replaced it, how to calibrate your palate and train your nose, how expectations change what you taste, and how to run a fair tasting and write a note you can defend. Free, and the place to start before any product Taster.",
  lessons: [
    // ═══════════════════════════════════════════════════════════════════════════════════════
    // MODULE 1 · What this course is
    // ═══════════════════════════════════════════════════════════════════════════════════════
    {
      slug: "taste-how-this-works",
      title: "1 · What this course is, and what it refuses to be",
      section: "Module 1 · What this course is",
      objectives: [
        { text: "Say what this course teaches, and name the four things it refuses to be." },
        { text: "Tell a protected professional title from a plain description of the skill, using the credential table." },
      ],
      successCriteria: ["You can answer the Module 1 quiz on the course's limits and on who issues each title."],
      body: `**This is the method under every BVC Taster.** Wine, coffee, chocolate, tea and the rest each have a Taster of their own, and each of those teaches one product. This course teaches the tasting itself, with foods and soft drinks, so that anyone can run every drill at a kitchen table.

## What you will be able to do

- Say where flavor comes from: five basic tastes on the tongue, smell by two routes, and touch.
- Explain why the tongue map is wrong, where it came from, and which small differences across the tongue are real.
- Calibrate your palate on known samples, and describe what research on smell training does and does not show.
- Set up a tasting so that labels, colors and prices do not do the tasting for you.
- Use a flavor vocabulary from the inside out, run a triangle test at home, and write a note you can defend line by line.

The last two items arrive in Modules 4 to 6.

## What it refuses to be

- **Not a credential.** Finishing it lets you call yourself nothing new. The table below shows why that matters.
- **Not exam preparation.** It names real programs so you know they exist. None of them is affiliated with this course, and none has reviewed or endorsed it.
- **Not health advice.** Lesson 5 describes research on people who lost their sense of smell. It describes that research; it does not treat anyone.
- **Not a shopping list.** No brand is named. Every flight uses things from a grocery store, and every flight has an alternate.

## The real titles, and who owns them

Several tasting trades have a professional title, and some of those titles belong to the program that awards them.

| Trade | The title | What its owner says |
| --- | --- | --- |
| Coffee | **Q Grader** | A license "Issued by the Specialty Coffee Association (SCA)", renewable every three years (Specialty Coffee Association, n.d.) |
| Beer | **Certified Cicerone®** | The program's own rule: "It is not appropriate to refer to an individual simply as a 'cicerone.'" (Cicerone Certification Program, n.d.) |
| Sake | **Kikisake-shi** | "the first professional certification in Japan dedicated to sake", awarded by the Sake Service Institute (Sake Service Institute International, n.d.) |
| Sensory science | **IFST Foundation Certificate in Sensory Science** | The entry level of the UK Institute of Food Science & Technology's sensory training scheme (Institute of Food Science & Technology, 2023) |

Each product Taster carries the rows for its own trade. **The plain words underneath these titles belong to nobody**: taster, cupper, panelist. Use them.

## The level this course aims at

A course is easier to judge when it names the level it aims for. This one aims at the IFST Foundation level. The Institute aims that level at three kinds of people: those starting a career in sensory science, technicians who want a refresher, and food managers who want an overview. Its examination mixes multiple-choice and short-answer questions, and the Foundation paper takes about 45 minutes (Institute of Food Science & Technology, 2023).

So the depth here is method and evidence, the overview a food manager would need, not statistics tables. **This course is not affiliated with IFST and does not prepare you for its examination.** The level is a yardstick, not a promise.

## How the flights work

Each teaching module has at least one flight: a short set of samples, a numbered procedure, and a line telling you when you have got it. Every flight lists a price band, and every flight ends with an alternate for anyone who cannot have what it uses.

${TASTE_METHOD_NOTE}

## How this course fits the other Tasters

It is free, and it is the place to start. Each product Taster still opens with its own short version of lessons 2 to 4, so a learner who arrives at one from a Better Vice Club episode is not sent away first. If you have taken this course, you can move through those openings quickly.

:::reveal Who issues the Q Grader license today, according to the issuer's own page? ||| The Specialty Coffee Association: "Issued by the Specialty Coffee Association (SCA)", renewable every three years.

:::reveal Why does this course name the IFST Foundation level? ||| As a yardstick for depth: an overview of sensory method and evidence. The course is not affiliated with IFST and does not prepare anyone for its examination.

## Sources
- ${CICERONE} Locator: the page's first section. [Found with AI]
- ${IFST} Locator: the page's "Foundation" section. [Found with AI]
- ${SSI} Locator: the home page's introduction. [Found with AI]
- ${SCA_QGRADER} Locator: the page's opening section. [Found with AI]`,
    },
    {
      slug: "taste-quiz-1",
      title: "Quiz: what this course is",
      section: "Module 1 · What this course is",
      objectives: [{ text: "Check that you can state the course's limits and read the credential table." }],
      successCriteria: ["Three of four correct."],
      quiz: {
        shuffleOptions: true,
        passingScore: 75,
        questions: [
          {
            prompt: "A friend finishes this course and wants to put a title on a business card. Which is honest?",
            options: [
              "Q Grader, since the course covers the same sensory skills the license tests",
              "Taster, a plain word for the skill that no program owns",
              "Cicerone, with a note saying not certified",
              "IFST Foundation Certificate holder, since the course aims at that level",
            ],
            correctIndex: 1,
            explanation:
              "The course grants no title, and the plain words (taster, cupper, panelist) belong to nobody. Q Grader is a license the SCA issues after its own course and assessments. The Cicerone program says it is not appropriate to call an individual simply a cicerone. The IFST level is a yardstick for depth; the course does not award or prepare for that certificate.",
            sourceLessonSlug: "taste-how-this-works",
          },
          {
            prompt: "Who issues the Q Grader license, according to the issuer's own page?",
            options: [
              "The Coffee Quality Institute, under contract to the coffee importers",
              "The Institute of Food Science & Technology",
              "The Specialty Coffee Association",
              "Each national coffee board, country by country",
            ],
            correctIndex: 2,
            explanation:
              "The SCA's page says the license is \"Issued by the Specialty Coffee Association (SCA)\" and is renewable every three years. IFST runs a sensory science scheme, not a coffee license, and no source read for this course says national boards issue it.",
            sourceLessonSlug: "taste-how-this-works",
          },
          {
            prompt: "Why does lesson 1 name the IFST Foundation level?",
            options: [
              "To show the depth the course aims at, with no affiliation",
              "Because finishing the course earns the IFST certificate",
              "Because IFST reviewed the course and approved its lessons for use",
              "To prepare learners for the IFST examination",
            ],
            correctIndex: 0,
            explanation:
              "Naming a level makes a course easier to judge. The course is not affiliated with IFST, awards nothing, has not been reviewed by IFST, and is not preparation for its examination.",
            sourceLessonSlug: "taste-how-this-works",
          },
          {
            prompt: "Which of these is the course's rule for a flight you cannot eat or drink?",
            options: [
              "Buy the brand the course names, because that brand has no allergens",
              "Skip the module, since its quiz still passes without the flight",
              "Run the flight anyway in very small sips, since amounts are tiny",
              "Run the alternate at the bottom of the flight, which teaches the same thing",
            ],
            correctIndex: 3,
            explanation:
              "Every flight ends with an alternate, and the method note says to skip anything you are allergic to or cannot eat. The course names no brands, and it never asks you to taste something you should not have.",
            sourceLessonSlug: "taste-how-this-works",
          },
        ],
      },
    },

    // ═══════════════════════════════════════════════════════════════════════════════════════
    // MODULE 2 · The equipment
    // ═══════════════════════════════════════════════════════════════════════════════════════
    {
      slug: "taste-smell-twice",
      title: "2 · Taste, smell twice, and touch",
      section: "Module 2 · The equipment",
      objectives: [
        { text: "Name the five basic tastes, and explain the two routes by which smell reaches you." },
        { text: "Explain why \"most of flavor is smell\" is right in direction but has no honest percentage." },
        { text: "Tell astringency, a feeling, from bitterness, a taste." },
      ],
      successCriteria: ["You can run Flight 1 and explain your notes using the words orthonasal and retronasal.", "You can answer the Module 2 quiz's questions on lesson 2."],
      body: `**When you say a strawberry tastes like strawberry, you are reporting three senses at once.** Taste, smell and touch all meet in the mouth, and the brain hands you one experience called flavor. Flavor perception "involves almost all of the senses, particularly the sense of smell" (Shepherd, 2006, p. 316). Tasting well starts with pulling those three apart again.

## Taste: five reports from the tongue

The tongue's taste cells report five qualities: **sweet, sour, bitter, salty and umami** (savory). Each is detected by its own kind of receptor cell, so the five are separate channels rather than shades of one sense (Chandrashekar et al., 2006).

Five is a short list. It cannot tell a strawberry from a raspberry: both are sweet and a little sour. The difference between them comes from smell.

## Smell: two routes, two feelings

Smell reaches you by two routes:

| Route | How it gets there | Where it seems to come from |
| --- | --- | --- |
| **Orthonasal** | Through the nostrils, when you sniff | The world outside you |
| **Retronasal** | From inside the mouth, as you eat or drink | Your mouth, so it feels like taste |

That last column is the finding. "Odors perceived through the mouth (retronasally) as flavor are referred to the oral cavity, whereas odors perceived through the nose (orthonasally) are referred to the external world" (Small et al., 2005, p. 593). In the same study's brain scans, a chocolate odor drew different responses depending on the route it took, while three odors that are not foods did not (Small et al., 2005).

So the strawberry in your mouth is mostly a smell that does not feel like one. **That is why you cannot taste much with a cold that blocks your nose**: the retronasal route is closed.

## The receptors behind it

In 1991 Linda Buck and Richard Axel described a large family of genes for odor receptors (Buck & Axel, 1991). The 2004 Nobel Prize in Physiology or Medicine went to them jointly "for their discoveries of odorant receptors and the organization of the olfactory system" (NobelPrize.org, n.d.).

## The number nobody can source

You will hear that 75, 80 or 95 percent of taste is really smell. Charles Spence went looking for the evidence. The claim is "frequently asserted", he wrote, but evidence for "such a precise-sounding quantitative claim is rarely, if ever, cited", and the study usually credited with it "simply does not support the claim as made". What researchers do agree on is that smell plays a "dominant" role (Spence, 2015b, abstract).

**So say "most of flavor is smell" if you like. Do not put a number on it.** That habit, checking whether a confident number has a source, is half of what this course teaches.

## Touch: astringency is felt, not tasted

Strong black tea, an unripe fruit, a young red wine: each can leave your mouth dry and rough. That is **astringency**, and it is not a sixth taste. A review of the research says it "was understood as a tactile sensation due to the mechanical effect of the decreased salivary lubrication", and that Bate-Smith and colleagues called it "a feeling, not a taste" (Pires et al., 2020, section 1.1).

The definition that review quotes from the American Society for Testing and Materials (ASTM) is "the complex of sensations due to shrinking, drawing or puckering of the epithelium as a result of exposure to substances such as alums or tannins". How it works is not settled: the review says "it became unclear whether astringent compounds trigger mechanosensation, chemosensation, or a combination of both" (Pires et al., 2020, section 1.1).

For a taster, the practical point is simple. **Bitter is a taste on the tongue; astringency is a feeling on the gums and the inside of the cheeks.** Many foods give you both at once, and a good note keeps them apart.

${flightCard(FLIGHT_A, ALT)}

:::reveal What is the difference between orthonasal and retronasal smell? ||| Orthonasal smell comes in through the nostrils when you sniff, and seems to come from the world outside. Retronasal smell comes from inside the mouth as you eat, and seems to come from the mouth, so it feels like taste (Small et al., 2005).

:::reveal Why does this course refuse to say "80 percent of taste is smell"? ||| Because no study supports a percentage. Spence (2015b) found the 75 to 95 percent figure is rarely, if ever, backed by cited evidence, while researchers agree smell plays a dominant role.

:::reveal Is astringency a taste? ||| No. It is a drying, puckering, rough feeling that researchers describe as tactile, and how it is sensed is still not settled (Pires et al., 2020).

## Sources
- ${BUCK_AXEL_1991} Locator: title and abstract, p. 175. [Found with AI]
- ${CHANDRASHEKAR_2006} Locator: abstract, p. 288. [Found with AI]
- ${NOBEL_2004} Locator: the summary page's prize motivation. [Found with AI]
- ${PIRES_2020} Locator: section 1.1, "Astringency". [Found with AI]
- ${SHEPHERD_2006} Locator: abstract, p. 316. [Found with AI]
- ${SMALL_2005} Locator: Summary, p. 593. [Found with AI]
- ${SPENCE_2015B} Locator: Abstract. [Found with AI]`,
    },
    {
      slug: "taste-the-tongue-map",
      title: "3 · The tongue map: where it came from, and what replaced it",
      section: "Module 2 · The equipment",
      objectives: [
        { text: "Trace the tongue map from Hänig's 1901 thresholds through Boring's 1942 replot to the textbooks." },
        { text: "Say which differences across the tongue are real and how large the evidence says they are." },
        { text: "Read a graph's vertical axis before believing its shape." },
      ],
      successCriteria: ["You can explain what Boring's division did to Hänig's data, in one sentence.", "You can answer the Module 2 quiz's questions on lesson 3."],
      body: `**You have probably seen the map: sweet on the tip, sour along the sides, bitter at the back.** It sat in textbooks for decades, and it is wrong. Its story is worth learning, because it shows how a small finding becomes a large myth through one graph.

## 1901: a careful measurement

David Hänig measured **taste thresholds** at several places on the tongue: the weakest concentration of a substance a person could detect there. His thesis data appeared in a German text whose title translates as "The psychophysics of taste" (Spence, 2022, section 1). He found the greatest sensitivity to sweet on the tip, to bitter at the back, and to sour on the sides (Spence, 2022, section 3.1).

Two details matter. First, Hänig "meant to show how sensitivity ... changed across the various tongue loci": differences in sensitivity, not zones where one taste worked and the others did not. Second, he did not plot salt at all, because it "was perceived approximately equally on all loci tested on the tongue" (Spence, 2022, Fig. 1 caption).

## 1942: one graph changes the meaning

Linda Bartoshuk, a taste researcher, linked the map's rise to Edwin G. Boring's 1942 textbook *Sensation and Perception in the History of Experimental Psychology*, in which Boring "redescribed" Hänig's thesis data (Bartoshuk, 1978, as cited in Spence, 2022, section 1). For each taste, Boring "calculated the reciprocals of Hänig's thresholds and then divided them by the maximum reciprocal" (Spence, 2022, Fig. 1 caption).

That division is the whole story. Every curve now tops out at the same height somewhere on the tongue, so the vertical axis no longer shows how big the differences are. Bartoshuk put it this way: "On Boring's figure, there is no way to tell how meaningful the sizes of the variations are on the ordinate" (Bartoshuk, 1993, p. 23, as cited in Spence, 2022, Fig. 1 caption). The caption's own example: for sweet, the threshold at one place was "a third of what it was" at another, "a relatively small change in sensitivity" that the graph makes look large.

## 1952 and after: the map spreads

Bartoshuk also suggested that Boring's book may have been behind the map's appearance in articles, such as a 1952 *Scientific American* article by Haagen-Smit, and "in many textbooks that appeared over the following decades" (Spence, 2022, section 1). Haagen-Smit, a professor of bio-organic chemistry at the California Institute of Technology, put bitter at the back, sour on the sides and sweet at the front, but he "doesn't provide any references to support the claims made in his article" (Spence, 2022, section 1.1).

In 1978 Bartoshuk summed up what Collings had shown: the "fact" that sweet is strongest at the tip and bitter at the back "is actually an exaggeration of the early work by Hanig" (Bartoshuk, 1978, p. 1074, as cited in Spence, 2022, section 1.1).

## What replaced it

Two kinds of evidence:

- **Receptors.** "Recent molecular and functional data have revealed that, contrary to popular belief, there is no tongue 'map': responsiveness to the five basic modalities ... is present in all areas of the tongue" (Chandrashekar et al., 2006, p. 288, as cited in Spence, 2022, section 1.1).
- **Careful tasting.** Collings (1974) confirmed Hänig's results for sweet, salty and sour, but found sensitivity to bitter greatest on the **tip** of the tongue, the opposite of the map (as cited in Spence, 2022, section 3.1). Feeney and Hayes (2014) found bitter and umami rated "significantly more intense when presented on the back of the tongue", while "no difference was reported for sweet, sour, or salty" (as cited in Spence, 2022, section 3.2).

So **every basic taste can be detected across the tongue, and the differences from place to place are real but small**. In Spence's words, the evidence shows "significant (albeit small) differences in taste sensitivity across the tongue, soft palate, and pharynx" (Spence, 2022, abstract).

## Why it lasted

The map made a tidy classroom demonstration. "The apparent simplicity of the tongue map has made it a popular laboratory demonstration in children's biology classes," Bartoshuk wrote, and its popularity was "particularly amazing considering that it must fail to produce the expected results quite regularly" (Bartoshuk, 1993, p. 23, as cited in Spence, 2022, section 1).

There is a twist. When high-school groups at a Science Olympiad in Arizona were asked to test the map, "a large number of the groups did find support for the suggestion that each of the basic taste qualities is experienced somewhat differently on different parts of the tongue" (Spence, 2022, section 1). That fits the small, real differences above. **The map's mistake was never that the tongue is the same everywhere. It was turning "somewhat differently" into "only here".**

## The document to examine

Open **Figure 1 of Spence (2022)**: https://pmc.ncbi.nlm.nih.gov/articles/PMC8956797/ (the figure is in section 1). Panel A shows where Hänig measured and his summary of the results; panel B shows Boring's version. Part of the figure is reprinted there with another publisher's permission, so this course links to it rather than copying it.

Look at the vertical axis of each panel before you look at the curves.

:::reveal In Figure 1, what did Boring's calculation do to the vertical axis? ||| He turned each threshold into a sensitivity (its reciprocal) and divided by the largest one, so every curve tops out at the same value. The axis stops showing how large the differences between places are, which is how small differences came to look like zones.

## Try it with a cotton swab

Dip a cotton swab in sugar water (a teaspoon of sugar in a quarter cup of water). Touch it to the tip of your tongue, rinse, then touch it gently to the back and to the sides. The map says you will taste nothing sweet at the back. The receptor evidence says you can taste sweetness everywhere the swab touches. Write down what you notice, including any difference in strength. Skip this if you have a strong gag reflex; the tip and sides are enough.

:::reveal Which differences across the tongue does the evidence accept as real? ||| Small ones. Feeney and Hayes (2014) found bitter and umami rated more intense at the back, with no difference for sweet, sour or salty; Collings (1974) found bitter sensitivity greatest at the tip. None of it amounts to zones.

## Sources
- ${CHANDRASHEKAR_2006} Locator: p. 288, as cited in Spence (2022), section 1.1. [Found with AI]
- ${SPENCE_2022} Locator: abstract; sections 1 and 1.1 (the history); 3.1 and 3.2 (the threshold and intensity studies); Figure 1 and its caption. [Found with AI]`,
    },
    {
      slug: "taste-key-terms-equipment",
      title: "Key terms: the equipment",
      section: "Module 2 · The equipment",
      objectives: [{ text: "Define each Module 2 term in your own words and name the lesson that teaches it." }],
      successCriteria: ["You can answer each recall card before revealing it."],
      body: `Every term here is also in the course glossary. Say each definition aloud before you reveal the card.

| Term | Meaning | Lesson |
| --- | --- | --- |
| **Basic tastes** | Sweet, sour, bitter, salty and umami, each detected by its own kind of receptor cell (Chandrashekar et al., 2006) | 2 |
| **Umami** | The savory taste, the fifth basic taste | 2 |
| **Orthonasal smell** | Smell through the nostrils; seems to come from outside you (Small et al., 2005) | 2 |
| **Retronasal smell** | Smell from inside the mouth; seems to come from the mouth, so it feels like taste (Small et al., 2005) | 2 |
| **Flavor** | The whole experience of eating or drinking, built from almost all the senses, smell above all (Shepherd, 2006) | 2 |
| **Astringency** | A drying, puckering, rough feeling, understood as touch rather than taste (Pires et al., 2020) | 2 |
| **Threshold** | The weakest concentration a person can detect; sensitivity is its reciprocal (Spence, 2022) | 3 |
| **Tongue map** | The false picture of taste zones, traced to Boring's 1942 replot of Hänig's 1901 data (Spence, 2022) | 3 |

## Sources
- ${CHANDRASHEKAR_2006} Locator: abstract, p. 288. [Found with AI]
- ${PIRES_2020} Locator: section 1.1, "Astringency". [Found with AI]
- ${SHEPHERD_2006} Locator: abstract, p. 316. [Found with AI]
- ${SMALL_2005} Locator: Summary, p. 593. [Found with AI]
- ${SPENCE_2022} Locator: section 1 and Figure 1. [Found with AI]`,
      recallContent: [
        { prompt: "Name the five basic tastes.", answer: "Sweet, sour, bitter, salty and umami." },
        { prompt: "Which route of smell makes an odor feel like a taste?", answer: "Retronasal: smell from inside the mouth, which seems to come from the mouth itself." },
        { prompt: "Is astringency a taste?", answer: "No. It is a drying, puckering feeling, described as tactile." },
        { prompt: "What is a threshold?", answer: "The weakest concentration of a substance a person can detect. A lower threshold means higher sensitivity." },
        { prompt: "Whose 1942 graph turned small differences in sensitivity into the tongue map?", answer: "Edwin Boring's, which normalized Hänig's 1901 threshold data." },
      ],
    },
    {
      slug: "taste-quiz-2",
      title: "Quiz: the equipment",
      section: "Module 2 · The equipment",
      objectives: [{ text: "Check that you can explain taste, smell by two routes, astringency, and the tongue map's history." }],
      successCriteria: ["Six of eight correct."],
      quiz: {
        shuffleOptions: true,
        passingScore: 75,
        questions: [
          {
            prompt: "You pinch your nose, chew a jelly bean, and then let go. Which route does the flavor that arrives take?",
            options: [
              "Retronasal, from inside the mouth",
              "Orthonasal, in through the nostrils from the air in the room",
              "Through the taste buds at the back of the tongue, released by chewing",
              "Through the cheeks, as astringency that is felt rather than tasted",
            ],
            correctIndex: 0,
            explanation:
              "With the nose open again, odors from the candy reach smell receptors from inside the mouth: the retronasal route. Small et al. (2005) found odors perceived that way are referred to the mouth, which is why they feel like taste. Orthonasal smell is sniffing from outside, and astringency is a feeling, not a flavor.",
            sourceLessonSlug: "taste-smell-twice",
          },
          {
            prompt: "What did Spence (2015b) conclude about the claim that 75 to 95 percent of taste is smell?",
            options: [
              "It is accurate for adults and too high for children, whose tongues are more sensitive",
              "Smell is dominant, but no evidence supports the precise number",
              "It is accurate, and comes from a 1990s brain-imaging study of flavor",
              "It is too low: later studies put the share of smell above 98 percent",
            ],
            correctIndex: 1,
            explanation:
              "Spence found the figure is rarely, if ever, backed by cited evidence, and that the study usually credited with it does not support it, while researchers agree smell plays a dominant role. The other options all keep a precise number, which is exactly what the paper rejects.",
            sourceLessonSlug: "taste-smell-twice",
          },
          {
            prompt: "Which pair is a taste and a touch, in that order?",
            options: ["Salty, then umami", "Astringent, then bitter", "Bitter, then astringent", "Retronasal, then sour"],
            correctIndex: 2,
            explanation:
              "Bitter is one of the five basic tastes. Astringency is a drying, puckering feeling that researchers describe as tactile (Pires et al., 2020). Salty and umami are both tastes, retronasal is a route of smell, and \"astringent, then bitter\" has the order reversed.",
            sourceLessonSlug: "taste-smell-twice",
          },
          {
            prompt: "Buck and Axel shared the 2004 Nobel Prize in Physiology or Medicine for what?",
            options: [
              "Discovering odorant receptors and how the olfactory system is organized",
              "Proving that taste is detected only in zones on the tongue",
              "Measuring the share of flavor that comes from smell",
              "Identifying umami as a fifth basic taste",
            ],
            correctIndex: 0,
            explanation:
              "The prize motivation reads \"for their discoveries of odorant receptors and the organization of the olfactory system\", following their 1991 paper on a large family of odor receptor genes. Tongue zones are a myth, the smell percentage has no source, and umami was not their work.",
            sourceLessonSlug: "taste-smell-twice",
          },
          {
            prompt: "What did Hänig actually measure in 1901?",
            options: [
              "Which single taste each part of the tongue could detect, and which it could not",
              "Taste thresholds at several places, showing differences in sensitivity",
              "How many taste buds sit on each region, counted under a microscope",
              "Brain responses, recorded with electrodes, to sweet and bitter solutions on the tongue",
            ],
            correctIndex: 1,
            explanation:
              "Hänig measured thresholds, the weakest detectable concentration, at several places, and found differences in sensitivity, not zones where a taste was absent. He did not plot salt at all, because it was perceived about equally everywhere (Spence, 2022).",
            sourceLessonSlug: "taste-the-tongue-map",
          },
          {
            prompt: "Why did Boring's 1942 version of Hänig's data look like a map of zones?",
            options: [
              "He added new measurements from his own students that showed sharper borders",
              "He counted only the tastes each person reported first, and dropped the rest",
              "He divided each curve by its own maximum, so the axis hid how small the differences were",
              "He mislabeled the tip and the back of the tongue when copying Hänig's figure into his textbook",
            ],
            correctIndex: 2,
            explanation:
              "Boring took the reciprocals of Hänig's thresholds and divided them by the maximum, so every curve peaks at the same height. As Bartoshuk put it, there is then no way to tell how meaningful the variations are on the vertical axis. He added no data and mislabeled nothing.",
            sourceLessonSlug: "taste-the-tongue-map",
          },
          {
            prompt: "Which finding about place on the tongue does current evidence support?",
            options: [
              "Sweet can be tasted only at the tip, though sour reaches the sides",
              "There are no differences of any size between places on the tongue",
              "Each taste bud responds to only one basic taste, so taste zones form wherever those buds cluster together",
              "Bitter and umami were rated more intense at the back; sweet, sour and salty did not differ",
            ],
            correctIndex: 3,
            explanation:
              "Feeney and Hayes (2014) found bitter and umami rated more intense on the back of the tongue, with no difference for sweet, sour or salty. Spence (2022) calls such differences significant but small. Receptor work finds every basic taste across the tongue, so there are no zones, and no differences at all is too strong.",
            sourceLessonSlug: "taste-the-tongue-map",
          },
          {
            prompt: "Before trusting the shape of a graph, what does lesson 3 tell you to read first?",
            options: [
              "The title",
              "The vertical axis",
              "The author's university",
              "The color of the curves",
            ],
            correctIndex: 1,
            explanation:
              "Boring's graph looked like zones because its vertical axis no longer showed how large the differences were. Reading the axis first is how you catch that. A title, an affiliation or a color can all look convincing on a graph that misleads.",
            sourceLessonSlug: "taste-the-tongue-map",
          },
        ],
      },
    },

    // ═══════════════════════════════════════════════════════════════════════════════════════
    // MODULE 3 · Calibrate and train
    // ═══════════════════════════════════════════════════════════════════════════════════════
    {
      slug: "taste-calibration-set",
      title: "4 · The calibration set",
      section: "Module 3 · Calibrate and train",
      objectives: [
        { text: "Taste each of the five basic tastes at three strengths and describe each in your own words." },
        { text: "Separate bitterness from astringency, and taste from weight in the mouth, on known samples." },
      ],
      successCriteria: ["You complete Flight 2 and write one sentence for each taste and for astringency.", "You can answer the Module 3 quiz's questions on lesson 4."],
      body: `**A scale is useless until you have weighed something you know.** A palate is the same. Before you judge an unknown cup, you need a fixed reference for each taste: what sour is at three strengths, where bitter stops and the drying grip of astringency starts. That is calibration, and this lesson is the drill.

## What you are calibrating

Five basic tastes, each detected by its own kind of receptor cell: sweet, sour, bitter, salty and umami (Chandrashekar et al., 2006). Then one thing that is not a taste: **astringency**, the drying, puckering feeling that researchers describe as tactile (Pires et al., 2020). And one more you will meet in every Taster: the sense of a drink's weight in the mouth, which you will test for yourself with two kinds of milk.

The Wine, Coffee and Chocolate Tasters each run a calibration flight before their first product flight. None of them includes salty or umami. This one does, because a method for tasting anything has to cover all five.

## Why three strengths

A single cup tells you what a taste is. Three cups tell you where you start to notice it, and how it grows. Many people find they notice one taste long before another: that is your own starting point, and the log you keep is the point of the drill. Lesson 3 called that starting point a **threshold**: the weakest concentration you can detect.

## Why your own words

Professional vocabularies exist, and Module 5 teaches them. They work only when each word is tied to something you have actually tasted. So the last step of the flight asks for **your** word for each taste, before anyone hands you theirs.

${flightCard(FLIGHT_B, ALT)}

## What to do with the results

Keep the page. When a later flight asks whether a sample is more sour or more astringent, go back to your notes from this flight and compare. Repeat the flight in a month: your notes will tell you whether your starting points have moved.

:::reveal In the tea step, how do you tell bitterness from astringency? ||| Bitterness is a taste on the tongue. Astringency is a drying, rough feeling on the gums and the inside of the cheeks, often clearest after you swallow or spit. Long-steeped tea can give you both, which is why the flight asks you to note them separately.

:::reveal Why does this calibration set include salty and umami when the product Tasters' first flights do not? ||| Because a method for tasting anything has to cover all five basic tastes, and salty and umami matter in foods such as broths, cheeses and cured meats.

## Sources
- ${CHANDRASHEKAR_2006} Locator: abstract, p. 288. [Found with AI]
- ${PIRES_2020} Locator: section 1.1, "Astringency". [Found with AI]
- ${SPENCE_2022} Locator: section 3.1 (thresholds). [Found with AI]`,
    },
    {
      slug: "taste-can-smell-be-trained",
      title: "5 · Can smell be trained?",
      section: "Module 3 · Calibrate and train",
      objectives: [
        { text: "Describe what the smell-training studies did, on whom, and what they found." },
        { text: "Explain what wine experts were found to do better than novices, and what they did not do better." },
        { text: "Keep a two-week smell log and say why it is a record, not a study." },
      ],
      successCriteria: ["You complete Flight 3's two-week log and blind check.", "You can answer the Module 3 quiz's questions on lesson 5."],
      body: `**Can you get better at smelling?** The honest answer has two parts: research on people who lost their sense of smell, and research on experts.

> **About this lesson.** The smell-training studies below were done on patients with smell loss. This lesson describes that research. It is not treatment advice. If your sense of smell has changed, talk to a clinician.

## The training studies

In a 2009 study, 40 patients with smell loss sniffed four odors (rose, eucalyptus, lemon and cloves) twice a day for twelve weeks; 16 patients did not train. The trained group's scores on a standard smell test improved, and the comparison group's did not. The authors concluded that "structured, short-term exposure to selected odors may increase olfactory sensitivity" (Hummel et al., 2009, abstract).

A later meta-analysis pooled 13 studies. Smell training had a significant positive effect on identifying and telling odors apart, a large one, and a small to moderate effect on threshold, the weakest smell detected (Sorokowska et al., 2017, abstract).

**What this does and does not show.** It shows that people with smell loss who trained improved on smell tests. It does not show what training does for someone whose sense of smell works normally, because that is not who was studied.

## What experts do better

A 2002 study compared 11 wine experts with 11 novices. The experts showed "superior olfactory recognition" of wine odors, "despite their olfactory sensitivity and bias measures being similar to those of novices". They did not beat the novices on verbal memory tasks, and recognizing a smell and naming it were not positively correlated (Parr et al., 2002, abstract).

**Put plainly: the experts did not have better noses. They were better at recognizing what they smelled.** Recognition is learned. That is the reason a Taster course exists at all.

Practice shows up in panels too. In a sensory proficiency program that uses the triangle test (Module 5), assessors' performance improved, "especially when they face the same challenge a second time" (Pinto et al., 2025, p. 10).

## Your own two weeks

Flight 3 borrows the structure of the training studies, four odors twice a day, and shrinks it to two weeks with kitchen smells. It is a practice routine, not a trial: one person, no comparison group, and you know which jar is which every time but the last.

${flightCard(FLIGHT_C, ALT)}

:::reveal Who were the participants in the smell-training studies, and why does that matter? ||| Patients with smell loss. The results show that they improved on smell tests after training; they do not tell you what training does for someone whose sense of smell is normal.

:::reveal What did the wine experts in Parr et al. (2002) do better than novices? ||| They recognized wine odors better. Their detection thresholds were similar to the novices', and they did no better on verbal memory tasks.

## Sources
- ${HUMMEL_2009} Locator: abstract. [Found with AI]
- ${PARR_2002} Locator: abstract. [Found with AI]
- ${PINTO_2025} Locator: Summary, PDF p. 1 (printed p. 10).
- ${SOROKOWSKA_2017} Locator: abstract. [Found with AI]`,
    },
    {
      slug: "taste-key-terms-calibrate",
      title: "Key terms: calibrate and train",
      section: "Module 3 · Calibrate and train",
      objectives: [{ text: "Define each Module 3 term in your own words and name the lesson that teaches it." }],
      successCriteria: ["You can answer each recall card before revealing it."],
      body: `Every term here is also in the course glossary.

| Term | Meaning | Lesson |
| --- | --- | --- |
| **Calibration** | Tasting known samples at known strengths, so you have a fixed reference before you judge an unknown one | 4 |
| **Threshold** | The weakest concentration you can detect; your starting point for each taste (Spence, 2022) | 3 and 4 |
| **Astringency** | A drying, puckering feeling, understood as touch rather than taste (Pires et al., 2020) | 2 and 4 |
| **Smell training** | Sniffing a fixed set of odors on a schedule; studied mainly in patients with smell loss (Hummel et al., 2009; Sorokowska et al., 2017) | 5 |
| **Recognition** | Knowing a smell you have met before. Experts beat novices at it while their thresholds were similar (Parr et al., 2002) | 5 |

## Sources
- ${HUMMEL_2009} Locator: abstract. [Found with AI]
- ${PARR_2002} Locator: abstract. [Found with AI]
- ${PIRES_2020} Locator: section 1.1, "Astringency". [Found with AI]
- ${SOROKOWSKA_2017} Locator: abstract. [Found with AI]
- ${SPENCE_2022} Locator: section 3.1. [Found with AI]`,
      recallContent: [
        { prompt: "Why taste each basic taste at three strengths?", answer: "To find where you start to notice it (your threshold) and how it grows, so you have a reference for unknown samples." },
        { prompt: "In the 2009 training study, who trained, with what, and for how long?", answer: "Patients with smell loss, with four odors (rose, eucalyptus, lemon, cloves), twice a day for twelve weeks." },
        { prompt: "What did wine experts do better than novices in Parr et al. (2002)?", answer: "Recognize wine odors. Their detection thresholds were similar to the novices'." },
        { prompt: "Why is your two-week smell log a record and not a study?", answer: "It is one person, with no comparison group, and you know which jar is which on every day but the last." },
      ],
    },
    {
      slug: "taste-quiz-3",
      title: "Quiz: calibrate and train",
      section: "Module 3 · Calibrate and train",
      objectives: [{ text: "Check that you can explain calibration and what the smell-training and expertise research shows." }],
      successCriteria: ["Six of eight correct."],
      quiz: {
        shuffleOptions: true,
        passingScore: 75,
        questions: [
          {
            prompt: "Why does the calibration set include salty and umami?",
            options: [
              "Because they are the two tastes wine and coffee experts are tested on",
              "Because salt and broth are the cheapest items in the flight",
              "Because a method for tasting anything has to cover all five basic tastes",
              "Because sweet, sour and bitter cannot be calibrated with kitchen ingredients",
            ],
            correctIndex: 2,
            explanation:
              "The product Tasters' first flights skip salty and umami, but this course is the method for any food, so it covers all five basic tastes. The other reasons are invented: sweet, sour and bitter are calibrated in the same flight with kitchen ingredients.",
            sourceLessonSlug: "taste-calibration-set",
          },
          {
            prompt: "In the tea step of Flight 2, where should you look for astringency?",
            options: [
              "In the smell of the tea, sniffed before the first sip",
              "As a drying, rough feeling on the gums and cheeks",
              "As the bitter taste on the middle and back of the tongue",
              "As the tea's color when held to the light",
            ],
            correctIndex: 1,
            explanation:
              "Astringency is a feeling, described as tactile (Pires et al., 2020), and it shows up as dryness and roughness, often clearest after you swallow or spit. Bitterness is the taste on the tongue, which is why the flight asks you to note the two separately.",
            sourceLessonSlug: "taste-calibration-set",
          },
          {
            prompt: "Why does Flight 2 ask for your own word for each taste before any professional vocabulary?",
            options: [
              "Because professional words are trademarks that learners may not use",
              "Because the Module 3 quiz grades your written notes against a fixed list of approved words",
              "Because the professional vocabularies were shown to be unreliable",
              "Because a vocabulary works only when each word is tied to something you have tasted",
            ],
            correctIndex: 3,
            explanation:
              "Module 5 teaches the professional vocabularies, and they work when each term is anchored to a real sensation. Writing your own words first ties each taste to your own experience. Nothing grades your notes, and the vocabularies are not trademarks.",
            sourceLessonSlug: "taste-calibration-set",
          },
          {
            prompt: "Who took part in the 2009 smell-training study by Hummel and colleagues?",
            options: [
              "Patients with smell loss, 40 trained and 16 not",
              "Wine experts and novices, eleven of each, tested on wine odors",
              "Trained sensory assessors in a proficiency testing program",
              "Healthy adults who wanted to become better at smelling",
            ],
            correctIndex: 0,
            explanation:
              "The study trained 40 patients with smell loss with four odors twice a day for twelve weeks, against 16 who did not train. The experts and novices were Parr et al. (2002); the assessors were Pinto et al. (2025). No study in this lesson trained healthy adults.",
            sourceLessonSlug: "taste-can-smell-be-trained",
          },
          {
            prompt: "What did the 2017 meta-analysis of smell training find?",
            options: [
              "No effect on any measure once the small studies were removed from the pooled analysis",
              "An effect on threshold only, with no change in identification or discrimination scores",
              "Large effects on identification and discrimination, small to moderate on threshold",
              "Effects in healthy adults that were larger than in patients",
            ],
            correctIndex: 2,
            explanation:
              "Pooling 13 studies, Sorokowska et al. (2017) found significant positive effects of training on identification and discrimination (large) and on threshold (small to moderate). The studies were of smell disorders, so the result says nothing about healthy adults.",
            sourceLessonSlug: "taste-can-smell-be-trained",
          },
          {
            prompt: "What did Parr et al. (2002) find wine experts did better than novices?",
            options: [
              "Detecting fainter odors, with lower thresholds than novices",
              "Recognizing wine odors, with similar thresholds",
              "Remembering long lists of wine words and descriptions",
              "Every task the study measured",
            ],
            correctIndex: 1,
            explanation:
              "Experts showed superior recognition of wine odors despite sensitivity measures similar to the novices', and they did not beat novices on verbal memory. So the advantage was recognition, which is learned, not a better nose.",
            sourceLessonSlug: "taste-can-smell-be-trained",
          },
          {
            prompt: "Your two-week smell log shows you naming all four jars faster. What can you honestly conclude?",
            options: [
              "That training improves smell in everyone, as the 2009 study showed",
              "That your sense of smell has become more sensitive",
              "That you need twelve weeks before any change is real",
              "That your own recognition of these four smells changed, which is a record, not a study",
            ],
            correctIndex: 3,
            explanation:
              "One person with no comparison group can record a change in their own recognition, nothing more. The 2009 study was of patients with smell loss, a faster naming time is not a measure of sensitivity, and nothing in the lesson says a change before twelve weeks is unreal.",
            sourceLessonSlug: "taste-can-smell-be-trained",
          },
          {
            prompt: "What does this course say to a learner whose sense of smell has changed?",
            options: [
              "Talk to a clinician; the smell flight is not a treatment",
              "Run the smell flight for twelve weeks instead of two, as the patients in the study did",
              "Use stronger smells in the jars until the log shows improvement",
              "Stop the course, since the later flights need a full sense of smell",
            ],
            correctIndex: 0,
            explanation:
              "Lesson 5 describes research and gives no treatment advice: it says to talk to a clinician and to keep the log as a record. The later flights can be run on the taste and touch lines alone, so nobody has to stop.",
            sourceLessonSlug: "taste-can-smell-be-trained",
          },
        ],
      },
    },
  ],
};

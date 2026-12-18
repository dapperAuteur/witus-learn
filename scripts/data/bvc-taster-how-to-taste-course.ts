// Authored "BVC Taster: How to Taste Anything" (TASTE-00), the method course under every BVC Taster, on
// Better Vice Club. Free, not age-gated: every drill uses foods and soft drinks.
//
// Brief: plans/future-courses/bvc-taster/2026-12-14-bvc-taster-how-to-taste-brief.md (approved by BAM
// 2026-12-16: "create the taster course first"; A9 level the IFST Foundation Certificate in Sensory Science).
// Sources packet: plans/sources-packets/bvc-taster-how-to-taste.md (26 entries approved 2026-12-17; A1, Pires
// et al. 2020, added during writing, approved the same day).
// Research notes: plans/future-courses/bvc-taster/research/bvc-taster-how-to-taste-notes.md.
//
// BUILD STATE (2026-12-17): all six modules written. Modules 1 to 3 (lessons 1 to 5, their key terms and quizzes)
// approved by BAM and merged (held). Modules 4 to 6 (lessons 6 to 11: the mind in the cup, words and method, the
// capstone; flights 4 to 6; two key-terms lessons; quizzes 4 and 5; the cumulative review and a final check) written
// the same day on BAM's go ("start modules 4 to 6"), from approved packet entries only. Lesson 7 uses no new source:
// BAM's note on the packet's "Still to open" table says "I'll try to find these later. Use in next version.", so its
// rules rest on Pinto 2025 and Spencer 2016 (new uses of approved entries, listed in the packet for BAM). The brief's question 2 is answered: option (b), "the Tasters assume this
// course" (BAM, 2026-12-17: "yes to option b"). Each Taster keeps its lesson 1 and its Flight 0, and its physiology
// lesson becomes a short recap linking here, starting with the Coffee Taster's rebuild; Wine and Chocolate follow as
// each is rebuilt. The CYOA introduction to the Tasters (the brief's answer 1) is built on that.
//
// Read-through (rubric D4): modules 1 to 3 read by BAM on 2026-12-17, every lesson, flight, key-terms lesson and
// quiz with its answers, in the PDF reading copy (`pnpm export:pdf bvc-taster-how-to-taste`), and approved ("I read
// content/pdf/bvc-taster-how-to-taste.pdf. its approved."). Modules 4 to 6: not yet read through; needed before
// vetting (E1).
//
// Sourcing discipline (the load-bearing part of this file):
//   * Only what the packet's sources say is asserted. The papers the packet marks "Abstract only" (Small 2005,
//     Shepherd 2006, Spence 2015b, Chandrashekar 2006, Hummel 2009, Sorokowska 2017, Parr 2002 in modules 1 to 3;
//     Morrot 2001, Plassmann 2008, Spence 2015a, Meilgaard 1979 and Noble 1987 in modules 4 to 6) are used only for
//     what their abstracts say, each re-read on 2026-12-17 (PubMed for Morrot and Plassmann, the Semantic Scholar
//     API for the rest). Noble 1984 is cited for its date and title only.
//   * Modules 4 to 6 rest mostly on two full texts, both re-read 2026-12-17: Spencer et al. (2016), PMC5215420
//     (CC BY-NC-ND, linked, never hosted), and Pinto et al. (2025) from BAM's copy (CC BY 4.0; printed page = PDF
//     page + 9). No flavor wheel is reproduced: lesson 8 links Spencer's Figure 5 and the WCR lexicon page.
//   * The ISO standards (lesson 9) are sold. They are named with their editions and scopes, read on the previews in
//     BAM's folder, and the course never teaches from their text; ISO 8586's definitions of an assessor and its
//     "measuring instrument" phrase are the only words quoted.
//   * The triangle-test luck table (lesson 10) is arithmetic on Pinto's one-in-three chance, worked in the lesson so
//     a learner can check it: 1/27; 7/27; 13/729; 73/729.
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
const MORROT_2001 =
  "Morrot, G., Brochet, F., & Dubourdieu, D. (2001). The color of odors. *Brain and Language, 79*(2), 309-320. https://doi.org/10.1006/brln.2001.2493";
const PLASSMANN_2008 =
  "Plassmann, H., O'Doherty, J., Shiv, B., & Rangel, A. (2008). Marketing actions can modulate neural representations of experienced pleasantness. *Proceedings of the National Academy of Sciences, 105*(3), 1050-1054. https://doi.org/10.1073/pnas.0706929105";
const SPENCE_2015A =
  "Spence, C. (2015a). On the psychological impact of food colour. *Flavour, 4*, 21. https://doi.org/10.1186/s13411-015-0031-3";
const MEILGAARD_1979 =
  "Meilgaard, M. C., Dalgliesh, C. E., & Clapperton, J. F. (1979). Beer flavour terminology. *Journal of the Institute of Brewing, 85*(1), 38-42. https://doi.org/10.1002/j.2050-0416.1979.tb06826.x";
const NOBLE_1984 =
  "Noble, A. C., Arnold, R. A., Masuda, B. M., Pecore, S. D., Schmidt, J. O., & Stern, P. M. (1984). Progress towards a standardized system of wine aroma terminology. *American Journal of Enology and Viticulture, 35*(2), 107-109. https://doi.org/10.5344/ajev.1984.35.2.107";
const NOBLE_1987 =
  "Noble, A. C., Arnold, R. A., Buechsenstein, J., Leach, E. J., Schmidt, J. O., & Stern, P. M. (1987). Modification of a standardized system of wine aroma terminology. *American Journal of Enology and Viticulture, 38*(2), 143-146. https://doi.org/10.5344/ajev.1987.38.2.143";
const SPENCER_2016 =
  "Spencer, M., Sage, E., Velez, M., & Guinard, J.-X. (2016). Using single free sorting and multivariate exploratory methods to design a new coffee taster's flavor wheel. *Journal of Food Science, 81*(12). https://doi.org/10.1111/1750-3841.13555";
const WCR_LEXICON =
  "World Coffee Research. (n.d.). *Sensory lexicon*. Retrieved December 17, 2026, from https://worldcoffeeresearch.org/resources/sensory-lexicon";
const ISO_5492 =
  "International Organization for Standardization. (2016). *Sensory analysis: Vocabulary. Amendment 1* (ISO 5492:2008/Amd 1:2016). https://www.iso.org/standard/38051.html";
const ISO_8586 =
  "International Organization for Standardization. (2023). *Sensory analysis: Selection and training of sensory assessors* (ISO 8586:2023). https://www.iso.org/standard/76667.html";
const ISO_4120 =
  "International Organization for Standardization. (2021). *Sensory analysis: Methodology: Triangle test* (ISO 4120:2021). International Organization for Standardization.";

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

const FLIGHT_D: Flight = {
  n: 4,
  title: "Expectation",
  teaches: "Whether a color or a label changes what you write about a drink that has not changed.",
  tier: "core",
  bottles: [
    { role: "The drink", target: "One clear, colorless drink: lemon-lime soda, flavored sparkling water, or water with a little sugar and lemon", priceUsd: "1-3", substitute: "Any clear drink you can have, sweetened or not" },
    { role: "The color", target: "Liquid food coloring, red and yellow", priceUsd: "2-4", substitute: "Any two food colorings you have" },
    { role: "The label test", target: "One carton of apple juice", priceUsd: "2-4", substitute: "Any juice, or the clear drink again" },
    { role: "Cups and labels", target: "Five identical clear cups, masking tape and a marker", priceUsd: "0-3", substitute: "Any five matching glasses and slips of paper" },
    { role: "A helper", target: "Anyone who can pour and color cups out of your sight", priceUsd: "0", substitute: "Prepare the cups yourself, then have someone shuffle them while you look away" },
  ],
  procedure: [
    "Out of your sight, your helper pours the clear drink into three cups, adds a drop or two of red coloring to one and yellow to another, and leaves the third clear. Nothing else changes: same drink, same amount.",
    "Look, then taste each cup. For each, write the flavor you get and one word for how strong it is.",
    "Close your eyes. Your helper hands you the three cups again in a new order. Taste and write again without looking.",
    "Compare the two sets of notes. Write down any cup whose flavor changed between sighted and blind.",
    "Rinse. Out of your sight, your helper pours the same apple juice into two cups and labels one \"premium, $12\" and the other \"store brand, $2\". Taste both, score how much you like each from 1 to 9, and write one line on each.",
    "Your helper tells you both cups held the same juice. Write one sentence: did the label move your score, and by how much?",
  ],
  lookFor: "You can say, from your own notes, whether color or a label changed what you wrote, and why one run shows your own response on one day, not a rule about everyone.",
  alternate: "Dye-free: your helper pours the same drink into an opaque cup and a clear cup and you taste both sighted, then run the label test alone. Any drink you can have works for every step.",
};

const FLIGHT_E: Flight = {
  n: 5,
  title: "Words from the inside out",
  teaches: "How to move from a broad word to a specific one only when a reference you can smell backs it up.",
  tier: "core",
  bottles: [
    { role: "Three samples of one food", target: "Three kinds of apple, as different as the store offers", priceUsd: "3-6", substitute: "Three honeys, three pears, or three plain crackers" },
    { role: "A pantry reference kit", target: "A lemon, a ripe banana, honey, ground cinnamon, a sprig of parsley or another fresh herb", priceUsd: "4-8", substitute: "Any five distinct smells from your kitchen, each in its own cup" },
    { role: "Cups and codes", target: "Small cups or plates, masking tape and a marker", priceUsd: "0-3", substitute: "Any matching plates with a code written beside each" },
    { role: "A helper", target: "Anyone who can cut and code the samples", priceUsd: "0", substitute: "Cut and code them yourself, then shuffle the plates with your eyes closed" },
  ],
  procedure: [
    "Your helper cuts a slice of each apple onto a coded plate (codes such as 318, 742, 506) and keeps the key.",
    "Set out the reference kit: lemon zest, a slice of banana, a spoon of honey, a pinch of cinnamon, a crushed herb leaf, each in its own cup and labeled.",
    "For each sample, start broad. Write one or two words from the center of any wheel: fruity, sweet, sour, green, spicy.",
    "Then go one step narrower, and only with a reference: smell the reference cups and write a specific word (lemon, banana, honey) only if one of them matches something in the sample. Give each word an intensity from 0 to 5.",
    "Write your three notes in full, then ask your helper for the key.",
    "Underline every specific word you could point to a reference for. Cross out any you could not.",
  ],
  lookFor: "You have three notes in which every specific word is backed by a reference you smelled, and you can say which broad word each specific one sits under.",
  alternate: "Any three samples of one food you can eat and any five kitchen smells: the method needs no particular product.",
};

const FLIGHT_F: Flight = {
  n: 6,
  title: "A triangle test at home",
  teaches: "Whether two very similar products taste different to your household, judged against what luck alone would give.",
  tier: "core",
  bottles: [
    { role: "Two similar products", target: "Regular and reduced-salt crackers of one brand", priceUsd: "4-8", substitute: "Two plain sparkling waters, two brands of the same juice, or tap and filtered water" },
    { role: "Cups or plates and codes", target: "Three matching cups or plates per taster, masking tape and a marker", priceUsd: "0-3", substitute: "Any matching dishes with codes on slips of paper" },
    { role: "Tasters", target: "Three to six people who are not the helper", priceUsd: "0", substitute: "If only you can taste, run six rounds on different days and read the result as weaker evidence" },
    { role: "A helper", target: "One person who sets up every cup and keeps the key", priceUsd: "0", substitute: "No substitute: the taster cannot also be the helper" },
  ],
  procedure: [
    "The helper writes the six possible orders on slips (AAB, ABA, BAA, ABB, BAB, BBA) and draws one at random for each taster, putting the slip back after each draw.",
    "For each taster, the helper sets out three coded cups in that order, so two hold one product and one holds the other. The cups must look the same, and the samples are prepared the same way.",
    "Each taster tastes in the order given, left to right, with water between cups, and writes the code of the cup that is different. If they cannot tell, they must still choose one: a guess counts.",
    "The helper checks each answer against the key and counts how many tasters picked the odd cup.",
    "Compare the count with the table in lesson 10 to see how often luck alone gives that many.",
    "Reveal the products. Then every taster writes a short grid note on each product.",
  ],
  lookFor: "You have a count of correct answers, you can say how often luck alone would give that count, and you can say what the result does and does not show.",
  alternate: "Any two similar foods or drinks your tasters can have. The method needs no particular product, and two waters work as well as anything.",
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
  { term: "Expectation", definition: "What you believe a food or drink will taste like before it reaches you. Color is the strongest cue a product itself gives, and changing it can change the experience (Spence, 2015a). Lesson 6." },
  { term: "Coded sample", definition: "A sample marked with a code instead of its name, so the taster cannot know what it is until the helper reveals the key (Pinto et al., 2025). Lesson 7." },
  { term: "Adaptation", definition: "A smell or taste seeming weaker under steady exposure. With fatigue and carryover, one of the effects that can bias a tasting (Spencer et al., 2016; Pinto et al., 2025). Lesson 7." },
  { term: "Carryover", definition: "What one sample leaves behind that changes how the next one tastes; one reason serving order is randomized (Spencer et al., 2016; Pinto et al., 2025). Lesson 7." },
  { term: "Fatigue", definition: "A palate that has tasted too much to judge well; with adaptation and carryover, one of the effects that can bias a tasting (Spencer et al., 2016; Pinto et al., 2025). Lesson 7." },
  { term: "Lexicon", definition: "A list of the words used to describe a product, with a description of each and instructions for preparing a reference for it (Spencer et al., 2016). Lesson 8." },
  { term: "Flavor wheel", definition: "A lexicon arranged in rings, broad words at the center and the most specific at the outer ring. The beer, wine and coffee trades each built one (Spencer et al., 2016). Lesson 8." },
  { term: "Reference standard", definition: "A physical sample that defines a word, so that two tasters who use the word mean the same thing (Noble et al., 1987; World Coffee Research, n.d.). Lesson 8." },
  { term: "Sensory assessor", definition: "Any person taking part in a sensory test. A trained assessor has been trained for a method (ISO 8586:2023). Lesson 9." },
  { term: "Difference test", definition: "A test of whether two samples can be told apart, without asking which is better; the triangle test is one (Pinto et al., 2025). Lessons 9 and 10." },
  { term: "Chance level", definition: "In a triangle test, one correct answer in three: what a guess gets when there is no difference at all. A result counts only when it beats luck by enough (Pinto et al., 2025). Lesson 10." },
  { term: "Triangle test", definition: "Three coded samples, two identical and one different, tasted in a given order; the taster names the odd one. Luck alone picks it one time in three (Pinto et al., 2025; ISO 4120:2021). Lesson 10." },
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

It is free, and it is the place to start. The product Tasters build on it: each keeps its own first lesson and its own calibration flight, and recaps lessons 2 to 4 of this course briefly with a link back here, so a learner who arrives at a Taster from a Better Vice Club episode is not sent away first. The Tasters written before this course still carry a longer version of that opening until each is rebuilt.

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

    // ═══════════════════════════════════════════════════════════════════════════════════════
    // MODULE 4 · The mind in the cup
    // ═══════════════════════════════════════════════════════════════════════════════════════
    {
      slug: "taste-color-price-labels",
      title: "6 · Color, price and labels",
      section: "Module 4 · The mind in the cup",
      objectives: [
        { text: "Describe what the dyed-wine, price and food-color research found, and what each study changed." },
        { text: "Run Flight 4 and say whether color or a label changed your own notes." },
      ],
      successCriteria: ["You complete Flight 4 and write one sentence on each of its two tests.", "You can answer the Module 4 quiz's questions on lesson 6."],
      body: `**Your eyes and your wallet taste before your tongue does.** This lesson describes three findings about what happens before a sample reaches you, and Flight 4 lets you test them on yourself.

> **About these studies.** Two of them used wine, because that is where these effects were first measured. Describing a study asks no one to drink: Flight 4 uses juice and a soft drink.

## The red-dyed white wine

In a study published in 2001, Morrot and colleagues analyzed experts' wine-tasting comments and found that "the odors of a wine are, for the most part, represented by objects that have the color of the wine". Then they tested it: "A white wine artificially colored red with an odorless dye was olfactory described as a red wine by a panel of 54 tasters." The dye had no smell. What changed was what the tasters saw, and the authors concluded that "the tasters discounted the olfactory information" (Morrot et al., 2001, abstract).

The authors place the effect in "the verbalization phase of odor determination": the moment of putting a smell into words. A tasting note is exactly that, a smell put into words.

## The price tag

In 2008, Plassmann and colleagues scanned people's brains while they tasted wines "that, contrary to reality, they believed to be different and sold at different prices". Raising the stated price raised how pleasant people said the flavor was, and it raised activity in the medial orbitofrontal cortex, a brain area "widely thought to encode for experienced pleasantness" (Plassmann et al., 2008, abstract).

Put plainly: the price did not only change what people said. It also changed a brain measure that researchers link to how pleasant an experience is.

## Color, the loudest cue

A 2015 review by Spence calls color "the single most important product-intrinsic sensory cue" for setting expectations about taste and flavor. Changing a food's hue or the strength of its color can have "a sometimes dramatic impact on the expectations, and hence on the subsequent experiences" of the people eating it. When the color does not match the taste, the result can be disappointment: in the review's words, "a negatively valenced disconfirmation of expectation". And a color does not mean the same thing to everyone. Its meaning differs between age groups and between cultures (Spence, 2015a, abstract).

## What this means for a taster

The fix is not to try harder. Nobody in these studies was careless. The fix is to set up the tasting so the cues are not there: the same cups, codes instead of names, and a helper who keeps the key. That is lesson 7.

First, find out whether it happens to you.

${flightCard(FLIGHT_D, ALT)}

:::reveal What changed in the dyed-wine study, and what stayed the same? ||| Only the color changed, with an odorless red dye. The wine stayed the same, and a panel of 54 tasters described its smell as a red wine's.

:::reveal In the price study, what did a higher price change besides what people said? ||| Activity in the medial orbitofrontal cortex, a brain area widely thought to encode how pleasant an experience is.

:::reveal Your Flight 4 notes changed when the cups were dyed. Why is that not proof about everyone? ||| It is one person on one day, who knew what the test was about. And Spence's review notes that what a color means differs by age and by culture.

## Sources
- ${MORROT_2001} Locator: abstract. [Found with AI]
- ${PLASSMANN_2008} Locator: abstract. [Found with AI]
- ${SPENCE_2015A} Locator: Abstract. [Found with AI]`,
    },
    {
      slug: "taste-a-fair-tasting",
      title: "7 · A fair tasting",
      section: "Module 4 · The mind in the cup",
      objectives: [
        { text: "Set up a tasting with identical cups, coded samples, a random order and a helper who keeps the key." },
        { text: "Explain how adaptation, carryover and fatigue can bias a tasting, and what a fair tasting does about each." },
      ],
      successCriteria: ["You can list the six-step set-up checklist from memory.", "You can answer the Module 4 quiz's questions on lesson 7."],
      body: `**A fair tasting is one where any difference you find belongs to the samples.** That is how a 2025 paper on sensory proficiency testing states the purpose of standard procedures: to keep them consistent "so that any observed differences can be ascribed to the samples" (Pinto et al., 2025, p. 13). Everything in this lesson serves that one aim.

## Hide the cues

Lesson 6 showed three cues that can do the tasting for you: color, price and the label. A fair tasting hides all three.

- **Identical cups.** Same size, same color, the same amount in each. If the samples differ in color and you cannot hide it, use opaque cups.
- **Codes instead of names.** Panels taste coded samples (Pinto et al., 2025, p. 13). Write a code such as 318 or 742 on each cup.
- **Prepared the same way.** Samples "must be representative of the product and prepared similarly" (Pinto et al., 2025, p. 15): the same temperature, the same cut, the same time out of the fridge.
- **A helper who keeps the key.** The person who pours knows what is in each cup. The taster does not, until every note is written.

## Order matters

Tasting changes the taster. Spencer and colleagues, who built the 2016 coffee flavor wheel by sorting words rather than tasting coffee, pointed out what that spared them: "Since there was no tasting, fatigue, adaptation, and carryover effects did not bias the data" (Spencer et al., 2016, Materials and Methods). Pinto and colleagues list the same limits for the triangle test. It is used only when products "do not cause excessive sensory fatigue, saturation, and/or adaptation", and its other limits include memory effects and "psychological factors" (Pinto et al., 2025, pp. 18-19).

Three words, then:

- **Adaptation:** a smell or taste seeming weaker while you keep meeting it.
- **Carryover:** what one sample leaves behind that changes the next.
- **Fatigue:** a palate that has tasted too much to judge well.

You cannot switch these off. A fair tasting keeps them from always landing on the same sample:

- **A random order for each taster,** so no sample always comes first or last. Panels present samples in a randomized order, and tasters taste them "in the order given" (Pinto et al., 2025, p. 13).
- **Water between samples,** small sips, and a cup to spit in when there are many.
- **Short flights.** This course's flights use three to six samples.

## Watch adaptation happen

Take one jar from Flight 3, or any strong kitchen smell. Sniff it with slow, steady breaths for thirty seconds and note whether and when it seems to fade. Step away for two minutes, breathe room air, and sniff it again. Write down what you noticed. You have just watched the thing a random order is there to spread out.

## Write before you talk

Once someone at the table says "cherry", everyone else is tasting with that word in mind. So every taster writes a note before anyone speaks, and the notes are read out only after the helper reveals the key. It is the rule about hiding the label, applied to words.

## More than one taster

One taster can be off on the day. Pinto and colleagues work through the numbers and show that spreading the same number of judgments across many people gives a far more reliable answer than one person repeating them, because of "the risk that the single assessor might be insensitive and, therefore, merely guessing" (Pinto et al., 2025, p. 26). At home, that means asking a few people, not tasting the same pair ten times yourself.

## The set-up checklist

Flights 5 and 6 and the capstone all use it.

1. The same cups and amounts, with every sample prepared the same way.
2. A code on every cup, and a helper who keeps the key.
3. A random order for each taster.
4. Water to rinse, and a cup to spit in.
5. Notes written before anyone speaks.
6. The key revealed last.

:::reveal Why does a fair tasting use codes and a helper instead of labels? ||| Because labels, prices and colors change what tasters report (lesson 6). With codes and a helper who keeps the key, any difference you find can be put down to the samples.

:::reveal Why give each taster a random order? ||| Adaptation, carryover and fatigue depend on what came before. A random order for each taster keeps those effects from always landing on the same sample.

:::reveal Why does every taster write before anyone talks? ||| A word said aloud works like a label: once someone says "cherry", everyone else tastes with that word in mind.

## Sources
- ${PINTO_2025} Locator: printed pp. 13, 15, 18-19 and 26 (PDF pp. 4, 6, 9-10 and 17).
- ${SPENCER_2016} Locator: Materials and Methods. [Found with AI]`,
    },
    {
      slug: "taste-key-terms-mind",
      title: "Key terms: the mind in the cup",
      section: "Module 4 · The mind in the cup",
      objectives: [{ text: "Define each Module 4 term in your own words and name the lesson that teaches it." }],
      successCriteria: ["You can answer each recall card before revealing it."],
      body: `Every term here is also in the course glossary.

| Term | Meaning | Lesson |
| --- | --- | --- |
| **Expectation** | What you believe a sample will taste like before it reaches you. Color is the strongest cue a product itself gives (Spence, 2015a) | 6 |
| **Coded sample** | A sample marked with a code instead of its name; the helper keeps the key (Pinto et al., 2025) | 7 |
| **Adaptation** | A smell or taste seeming weaker while you keep meeting it (Spencer et al., 2016; Pinto et al., 2025) | 7 |
| **Carryover** | What one sample leaves behind that changes the next (Spencer et al., 2016; Pinto et al., 2025) | 7 |
| **Fatigue** | A palate that has tasted too much to judge well (Spencer et al., 2016; Pinto et al., 2025) | 7 |

## Sources
- ${PINTO_2025} Locator: printed pp. 13 and 18-19 (PDF pp. 4 and 9-10).
- ${SPENCE_2015A} Locator: Abstract. [Found with AI]
- ${SPENCER_2016} Locator: Materials and Methods. [Found with AI]`,
      recallContent: [
        { prompt: "In the 2001 dyed-wine study, what changed and what did 54 tasters do?", answer: "Only the color, with an odorless red dye in a white wine. The tasters described its smell as a red wine's." },
        { prompt: "What did a higher stated price change in the 2008 study?", answer: "How pleasant people said the flavor was, and activity in a brain area widely thought to encode experienced pleasantness." },
        { prompt: "Name the six steps of the set-up checklist.", answer: "Same cups and preparation; codes and a helper with the key; a random order per taster; water and a spit cup; notes before talk; the key revealed last." },
        { prompt: "Why do several tasters beat one taster repeating a test?", answer: "One taster may be insensitive to the difference on the day and merely guessing; spreading judgments across people makes the answer more reliable (Pinto et al., 2025)." },
      ],
    },
    {
      slug: "taste-quiz-4",
      title: "Quiz: the mind in the cup",
      section: "Module 4 · The mind in the cup",
      objectives: [{ text: "Check that you can explain how expectation changes tasting and how a fair tasting controls for it." }],
      successCriteria: ["Six of eight correct."],
      quiz: {
        shuffleOptions: true,
        passingScore: 75,
        questions: [
          {
            prompt: "In Morrot et al. (2001), what did the researchers change about the white wine?",
            options: [
              "Its color, with an odorless red dye",
              "Its smell, with an added red-wine aroma",
              "Its price, printed on a card by each glass",
              "Its label, which named a red grape variety",
            ],
            correctIndex: 0,
            explanation:
              "Only the color changed: an odorless red dye. A panel of 54 tasters then described the wine's smell as a red wine's. No aroma, price or label was changed in that study; price was tested by Plassmann et al. (2008).",
            sourceLessonSlug: "taste-color-price-labels",
          },
          {
            prompt: "In Plassmann et al. (2008), what did raising the stated price of a wine do?",
            options: [
              "Raised reported pleasantness but left the brain measures unchanged",
              "Raised reported pleasantness and a brain measure linked to it",
              "Made the tasters better at telling the wines apart",
              "Lowered pleasantness, since tasters expected more for the money",
            ],
            correctIndex: 1,
            explanation:
              "Higher prices raised how pleasant people said the flavor was and raised activity in the medial orbitofrontal cortex, an area widely thought to encode experienced pleasantness. The study did not test whether tasters could tell the wines apart.",
            sourceLessonSlug: "taste-color-price-labels",
          },
          {
            prompt: "According to Spence's 2015 review, which of a product's own sensory cues does most to set expectations of its taste and flavor?",
            options: [
              "Its smell, sniffed before the first taste",
              "Its temperature in the hand",
              "Its color",
              "The sound it makes when bitten or poured",
            ],
            correctIndex: 2,
            explanation:
              "The review calls color \"the single most important product-intrinsic sensory cue\" for setting expectations about taste and flavor, and notes that what a color means differs by age and culture. Smell, temperature and sound are not what it names.",
            sourceLessonSlug: "taste-color-price-labels",
          },
          {
            prompt: "In Flight 4, the yellow cup tasted of lemon with your eyes open but not with them closed. What is the best reading?",
            options: [
              "The dye itself added a lemon flavor to the drink",
              "Your palate is badly calibrated and needs Flight 2 again",
              "Everyone tastes yellow drinks as lemon in the same way",
              "The color changed what you wrote about this drink on this day",
            ],
            correctIndex: 3,
            explanation:
              "The blind round is the check. If the lemon disappears with your eyes closed, the color, not a flavor in the dye, was doing it. One run says something about you on one day, and Spence's review notes that color meanings differ by age and culture.",
            sourceLessonSlug: "taste-color-price-labels",
          },
          {
            prompt: "What do Pinto et al. (2025) give as the purpose of keeping tasting procedures standard?",
            options: [
              "So that any differences found can be ascribed to the samples",
              "So that every taster reaches the same score",
              "So that the panel can taste more samples in a session",
              "So that the most experienced taster's view prevails over the rest",
            ],
            correctIndex: 0,
            explanation:
              "The paper says procedures are standardized \"so that any observed differences can be ascribed to the samples\". Tasters are not meant to agree on a score, and nothing in it ranks one taster's view above the rest.",
            sourceLessonSlug: "taste-a-fair-tasting",
          },
          {
            prompt: "Why does each taster in a fair tasting get a random order?",
            options: [
              "So the helper can remember which cup holds which product",
              "Because tasters are allowed to taste in any order they like",
              "So effects of earlier samples do not always land on the same one",
              "So tasters cannot compare their answers with each other afterward",
            ],
            correctIndex: 2,
            explanation:
              "Adaptation, carryover and fatigue depend on what was tasted before. A random order for each taster spreads them out. Tasters still taste in the order given, and the helper relies on the key, not on memory.",
            sourceLessonSlug: "taste-a-fair-tasting",
          },
          {
            prompt: "Why does every taster write a note before anyone speaks?",
            options: [
              "Because talking spreads palate fatigue around the table",
              "Because a word said aloud works like a label stuck on the cup",
              "Because spoken notes cannot be scored by the helper",
              "Because the helper needs silence to keep the key",
            ],
            correctIndex: 1,
            explanation:
              "Once someone says \"cherry\", everyone else tastes with that word in mind, which is the label problem from lesson 6 in spoken form. Talking does not spread fatigue, and the helper's key does not depend on silence.",
            sourceLessonSlug: "taste-a-fair-tasting",
          },
          {
            prompt: "Why do Pinto et al. (2025) prefer several tasters to one taster repeating the same test?",
            options: [
              "Because repeating a test more than once breaks the international standard",
              "Because one taster always adapts to the samples by the second round",
              "Because several tasters finish sooner than one",
              "Because one taster may be insensitive to it and merely guessing",
            ],
            correctIndex: 3,
            explanation:
              "The paper's worked example shows judgments spread across many people give a far more reliable answer, because of \"the risk that the single assessor might be insensitive and, therefore, merely guessing\". It does not say repeats break a standard or that adaptation always arrives by round two.",
            sourceLessonSlug: "taste-a-fair-tasting",
          },
        ],
      },
    },

    // ═══════════════════════════════════════════════════════════════════════════════════════
    // MODULE 5 · Words and method
    // ═══════════════════════════════════════════════════════════════════════════════════════
    {
      slug: "taste-vocabularies-and-wheels",
      title: "8 · Why vocabularies and wheels exist",
      section: "Module 5 · Words and method",
      objectives: [
        { text: "Say why the beer, wine and coffee trades built shared vocabularies, and what a lexicon adds to a list of words." },
        { text: "Use a flavor wheel from the inside out, backing each specific word with a reference you have smelled." },
      ],
      successCriteria: ["You complete Flight 5 with every specific word backed by a reference.", "You can answer the Module 5 quiz's questions on lesson 8."],
      body: `**Two tasters can agree about a sample and still disagree about the words.** Every trade that tastes for a living has met that problem, and each reached for the same fix: a shared vocabulary.

## Beer, 1979

The oldest of the three here is the brewers'. In 1979, joint working groups of the European Brewery Convention, the American Society of Brewing Chemists and the Master Brewers Association of the Americas published a flavor terminology built for two needs: to let brewers "communicate effectively about flavour", and to name and define "each separately identifiable flavour note in beer". It held 44 terms for the first need and 78 more for the second (Meilgaard et al., 1979, abstract).

## Wine, 1984 and 1987

Noble and colleagues proposed a standardized system of wine aroma terms in 1984 (Noble et al., 1984). In 1987 they published "a modified version of the wine aroma wheel", built "to clarify and improve the proposed list", and suggested reference standards to define its terms (Noble et al., 1987, abstract).

## Coffee, 2016

The Specialty Coffee Association of America's original Coffee Taster's Flavor Wheel was more than twenty years old when a team at the University of California, Davis, rebuilt it (Spencer et al., 2016, abstract). The new wheel came from a lexicon of about 110 attributes developed with trained panels at Kansas State University and Texas A&M University. Seventy-two experts sorted the lexicon's flavor words into groups online, without tasting anything, and statistics on how they grouped them set the wheel's clusters and levels (Spencer et al., 2016, abstract and Introduction).

The authors say what a wheel is for: "The words (attributes) in a flavor wheel serve to standardize training and aid in education and discussion." They also list earlier wheels for "beer, wine, tea, spices, and even drinking water" (Spencer et al., 2016, Introduction).

## Words tied to things

A wheel is the part you see. Underneath it is a **lexicon**: "a list of vocabulary developed using sensory descriptive analysis methods used to describe a product, along with descriptions of each attribute and reference preparation instructions" (Spencer et al., 2016, Introduction, citing Lawless and Civille).

The reference is what makes a word shareable. A **reference standard** is a physical sample that defines a word, so two tasters who use the word mean the same thing by it. The coffee lexicon, created at the Sensory Analysis Center at Kansas State University, "identifies 110 flavor, aroma, and texture attributes present in coffee, and provides references for measuring their intensity". Its second version, published in October 2017, added new references for 24 attributes that can be found worldwide, and World Coffee Research makes it free to download and print for personal use (World Coffee Research, n.d.): [the Sensory Lexicon page](https://worldcoffeeresearch.org/resources/sensory-lexicon).

This course does not reproduce any wheel: each belongs to the trade that built it. The 2016 coffee paper is free to read and prints the new wheel as its Figure 5: [Spencer et al. (2016) on PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC5215420/).

## Inside out

On a wheel, broad words sit at the center and the most specific ones on the outer ring (Spencer et al., 2016, Discussion). Use it from the inside out. Start with a broad word you are sure of, such as fruity. Go one ring out, to citrus, only when you can. Stop at the outer ring, at lemon, only when a reference you have smelled matches. A broad word that is right is worth more than a specific word that is a guess.

## Your own references

You do not need a laboratory. A pantry reference kit is a set of smells you can name for certain because you put them in the cups yourself: lemon zest, a slice of banana, a spoon of honey, a pinch of cinnamon, a crushed herb leaf. Flight 5 uses one.

## Further reading for club members of age

Better Vice Club's Episode 9, *Wine: Blood of the Earth*, has a lesson called "The Language of Wine", on wine criticism as a genre that builds the experience out of words. That episode sits behind the club's age check and this course does not, so it is further reading, not a prerequisite.

${flightCard(FLIGHT_E, ALT)}

:::reveal What two needs did the 1979 beer terminology meet? ||| Letting brewers communicate about flavor (44 terms), and naming and defining each separately identifiable flavor note in beer (78 more terms).

:::reveal What makes a word in a lexicon shareable between two tasters? ||| A reference: a physical sample, with instructions for preparing it, that defines the word, so both tasters mean the same thing by it.

:::reveal Why use a wheel from the inside out? ||| Broad words sit at the center and specific ones on the outer ring. Starting broad keeps you right, and you go further out only when a reference backs the more specific word.

## Sources
- ${MEILGAARD_1979} Locator: abstract. [Found with AI]
- ${NOBLE_1984} Locator: title (date only). [Found with AI]
- ${NOBLE_1987} Locator: abstract. [Found with AI]
- ${SPENCER_2016} Locator: abstract; Introduction; Discussion; Figure 5. [Found with AI]
- ${WCR_LEXICON} Locator: the page's opening paragraphs. [Found with AI]`,
    },
    {
      slug: "taste-standards-and-panels",
      title: "9 · The standards and the panels",
      section: "Module 5 · Words and method",
      objectives: [
        { text: "Name three international sensory-analysis standards and say what each covers." },
        { text: "Explain what a trained sensory panel is, and how an analytical test differs from an affective one." },
      ],
      successCriteria: ["You can answer the Module 5 quiz's questions on lesson 9."],
      body: `**Behind the trades' wheels sits a quieter set of rules: international standards for sensory analysis.** You do not need to buy one to take this course. It is enough to know what they cover and what a trained panel is.

## Three standards worth knowing by name

| Standard | What it covers | Edition |
| --- | --- | --- |
| **ISO 5492** | The vocabulary of sensory analysis: the agreed meanings of its terms | Second edition, October 2008, amended December 2016 |
| **ISO 8586** | How to select and train sensory assessors | Second edition, April 2023, replacing the 2012 edition |
| **ISO 4120** | The triangle test: a procedure for finding out whether people perceive a difference, or a similarity, between samples of two products | Third edition, March 2021, replacing the 2004 edition |

ISO 8586 sets out criteria for choosing, and procedures for training, "trained sensory assessors and expert sensory assessors for food and beverages, as well as home and personal care products" (ISO 8586:2023, clause 1). The standards are sold, and this course names them so you know they exist. It does not teach from their text.

## What a panel is

In ISO 8586, a **sensory assessor** is "any person taking part in a sensory test", and a trained assessor is one who has been trained for a method or methods (ISO 8586:2023, clauses 3.1 and 3.3). The standard's introduction calls a sensory panel a true "measuring instrument", whose results depend on its members (ISO 8586:2023, Introduction).

That is the shift from tasting for yourself to tasting as a panel. A panel is not a group of people who like the product. Pinto and colleagues divide sensory tests into "analytical tests (trained panels) and affective tests (consumers)". A **difference test** is analytical: it asks whether a sample can be told apart from another, not whether anyone likes it (Pinto et al., 2025, p. 11).

## Panels are tested too

A measuring instrument has to be checked. Pinto and colleagues describe a proficiency program for wine laboratories that has run since 2009: between 2009 and 2022, 54 organizations and 831 assessors took triangle tests on smells at rising strengths. Each assessor could follow their own results over time under a private code (Pinto et al., 2025, pp. 10, 12 and 13). Their performance improved, "especially when they face the same challenge a second time" (lesson 5).

## What you can borrow at home

- **One word for one thing.** Write down what you mean by each word you use, and tie it to a reference (lesson 8).
- **Calibrate before you judge,** and keep a log (lessons 4 and 5).
- **Test for a difference before you argue about which is better** (lesson 10).

:::reveal What does ISO 8586 cover? ||| Criteria for selecting, and procedures for training, trained and expert sensory assessors, for food and beverages and for home and personal care products.

:::reveal How does an analytical test differ from an affective test? ||| Analytical tests use trained panels; affective tests use consumers. A difference test, which asks whether samples can be told apart, is analytical.

## Sources
- ${ISO_4120} Locator: cover and Foreword (preview PDF pp. 1 and 4); clause 1, Scope (preview PDF p. 5).
- ${ISO_5492} Locator: cover page of the amendment.
- ${ISO_8586} Locator: cover and Foreword; Introduction; clauses 1, 3.1 and 3.3 (preview PDF pp. 1, 5, 7 and 9).
- ${PINTO_2025} Locator: printed pp. 10 to 13 (PDF pp. 1 to 4).`,
    },
    {
      slug: "taste-grid-note-and-triangle",
      title: "10 · The grid for anything, the written note, and the triangle test",
      section: "Module 5 · Words and method",
      objectives: [
        { text: "Taste anything with the seven-step grid and write a note in which every line points at a sensation." },
        { text: "Run a triangle test and judge its count against what luck alone would give." },
      ],
      successCriteria: ["You complete Flight 6 and write a grid note on each product.", "You can answer the Module 5 quiz's questions on lesson 10."],
      body: `**Everything so far comes together in two tools:** a grid that tells you what to notice, in order, and a test that tells you whether a difference is real.

## The grid

Taste in the same order every time, so nothing gets skipped.

| Step | What you note | Lessons |
| --- | --- | --- |
| **Look** | Color and clarity. Note them, then set them aside: they set expectations | 6 |
| **Sniff** | Smell through the nose (orthonasal). A broad word first, then narrower only with a reference | 2 and 8 |
| **Taste** | The five basic tastes, each with an intensity from 0 to 5 | 2 and 4 |
| **Breathe out** | Smell from inside the mouth (retronasal): what arrives when you breathe out with the sample in your mouth | 2 |
| **Feel** | Touch: astringency, and weight in the mouth | 2 and 4 |
| **Finish** | What stays after you swallow or spit, and for how long | this lesson |
| **Conclude** | One sentence of description. Then, separately, how much you like it | 9 |

## A note you can defend

Every line of a note should point at something you sensed, so that someone else could check it. Give tastes a number. Give specific smells the reference that backs them. Keep what the sample is apart from whether you like it, the way panels keep analytical and affective tests apart. Then cross out any word you cannot point to.

> **Sample 742 (an apple).** Look: pale flesh (set aside). Sniff: fruity, sweet; honey, matched to the honey cup, 1 of 5. Taste: sweet 3, sour 2, bitter 0, salty 0, umami 0. Breathe out: fruity, a faint lemon matched to the zest, 1 of 5. Feel: crisp and juicy, no astringency. Finish: the sourness fades first and the sweetness stays. Description: a sweet apple, low in sourness, with a faint honey note. Liking, separately: 6 of 9.

## The triangle test

Two products, three cups: "two are identical, and one is different". The taster tastes "in the order given" and answers one question: "Which sample is different?" (Pinto et al., 2025, p. 13). ISO 4120 is the international standard for the method (ISO 4120:2021).

The test tells you whether people can perceive a difference. It "does not identify or determine the difference's nature, size, or direction" (Pinto et al., 2025, p. 13): not what the difference is, not how big it is, and not which product is better.

Two rules make it work:

- **No "no difference" answers.** "Responses indicating 'no difference' are not counted as valid." A taster who cannot find the odd sample should guess, "as the analysis accounts for the possibility of correct responses occurring by chance" (Pinto et al., 2025, p. 13).
- **Codes and a random order for each taster,** from lesson 7.

## Luck, counted

If there is no difference at all, a taster still picks the odd cup one time in three: "The probability of giving a correct answer (p) is one-third" (Pinto et al., 2025, p. 13). So the question is never "did anyone get it right?" It is "did more people get it right than luck would give?" Panels answer it with the binomial distribution, and difference tests usually draw the line at a 5 percent significance level: the result counts when luck alone would produce it less than 5 times in 100 (Pinto et al., 2025, pp. 10 and 11).

You can work out the small cases yourself by multiplying one-in-three chances:

| Tasters | Correct answers | How often luck alone gives at least that many |
| --- | --- | --- |
| 3 | 3 of 3 | 1 time in 27 (1/3 × 1/3 × 1/3) |
| 3 | 2 or 3 of 3 | 7 times in 27, about 1 in 4 |
| 6 | 5 or 6 of 6 | 13 times in 729, about 1 in 56 |
| 6 | 4 or more of 6 | 73 times in 729, about 1 in 10 |

Read it this way. With three tasters, only a clean sweep clears the 5 percent line. With six, five right answers clear it; four right answers come from luck alone about one time in ten, which is not enough.

## What a small test cannot show

- **A "yes" says people could tell the products apart.** It does not say what the difference is, or which product is better.
- **A "no" from three or six tasters does not prove the products are the same.** A small test can miss a real difference. Pinto and colleagues show how much more reliable the answer becomes when judgments are spread across many people (Pinto et al., 2025, p. 26).
- **One person repeating the test is weaker evidence than several people once,** because one person may simply be insensitive to this difference (Pinto et al., 2025, p. 26).

${flightCard(FLIGHT_F, ALT)}

:::reveal Three tasters all pick the odd cup. How often would luck alone do that? ||| One time in 27: one chance in three, three times over (1/3 × 1/3 × 1/3).

:::reveal Why must a taster who cannot tell still choose a cup? ||| Because the analysis already allows for guessing: a guess is right one time in three, and the luck table counts that. A "no difference" answer is not counted.

:::reveal Your triangle test finds a difference. Which product is better? ||| The test cannot say. It shows only that the products can be told apart, not what the difference is, how big it is, or which way it runs. Liking is a separate question.

## Sources
- ${ISO_4120} Locator: clause 1, Scope (preview PDF p. 5).
- ${PINTO_2025} Locator: printed pp. 10, 11, 13 and 26 (PDF pp. 1, 2, 4 and 17).`,
    },
    {
      slug: "taste-key-terms-words",
      title: "Key terms: words and method",
      section: "Module 5 · Words and method",
      objectives: [{ text: "Define each Module 5 term in your own words and name the lesson that teaches it." }],
      successCriteria: ["You can answer each recall card before revealing it."],
      body: `Every term here is also in the course glossary.

| Term | Meaning | Lesson |
| --- | --- | --- |
| **Lexicon** | A list of the words used to describe a product, with a description of each and instructions for preparing a reference for it (Spencer et al., 2016) | 8 |
| **Flavor wheel** | A lexicon arranged in rings: broad words at the center, the most specific at the outer ring (Spencer et al., 2016) | 8 |
| **Reference standard** | A physical sample that defines a word, so two tasters mean the same thing by it (Noble et al., 1987; World Coffee Research, n.d.) | 8 |
| **Sensory assessor** | Any person taking part in a sensory test; a trained assessor has been trained for a method (ISO 8586:2023) | 9 |
| **Difference test** | A test of whether two samples can be told apart, without asking which is better (Pinto et al., 2025) | 9 and 10 |
| **Triangle test** | Three coded samples, two identical, tasted in a given order; the taster names the odd one (Pinto et al., 2025; ISO 4120:2021) | 10 |
| **Chance level** | In a triangle test, one correct answer in three, which a guess gets with no difference at all (Pinto et al., 2025) | 10 |

## Sources
- ${ISO_4120} Locator: clause 1, Scope (preview PDF p. 5).
- ${ISO_8586} Locator: clauses 3.1 and 3.3 (preview PDF p. 9).
- ${NOBLE_1987} Locator: abstract. [Found with AI]
- ${PINTO_2025} Locator: printed pp. 11 and 13 (PDF pp. 2 and 4).
- ${SPENCER_2016} Locator: Introduction; Discussion. [Found with AI]
- ${WCR_LEXICON} Locator: the page's opening paragraphs. [Found with AI]`,
      recallContent: [
        { prompt: "What does a lexicon add to a plain list of words?", answer: "A description of each word and instructions for preparing a reference for it, so tasters can tie each word to a sample." },
        { prompt: "On a flavor wheel, where are the broad words and where are the specific ones?", answer: "Broad words at the center, the most specific at the outer ring. Use it from the inside out." },
        { prompt: "In a triangle test, how often does a guess pick the odd sample?", answer: "One time in three." },
        { prompt: "With six tasters, how many correct answers clear the 5 percent line?", answer: "Five or six. Four correct answers come from luck alone about one time in ten." },
      ],
    },
    {
      slug: "taste-quiz-5",
      title: "Quiz: words and method",
      section: "Module 5 · Words and method",
      objectives: [{ text: "Check that you can explain flavor vocabularies, the sensory standards and the triangle test." }],
      successCriteria: ["Six of eight correct."],
      quiz: {
        shuffleOptions: true,
        passingScore: 75,
        questions: [
          {
            prompt: "What two needs did the 1979 beer flavor terminology set out to meet?",
            options: [
              "Talking about flavor, and naming each flavor note",
              "Ranking beers for competitions, and setting minimum prices for them",
              "Training home brewers, and labeling beer for shoppers in stores",
              "Replacing the wine wheel, and adding the coffee trade's terms",
            ],
            correctIndex: 0,
            explanation:
              "Meilgaard and colleagues built it to let brewers communicate effectively about flavor (44 terms) and to name and define each separately identifiable flavor note in beer (78 more). The beer terminology came before the wine wheel, and nothing in it ranks beers or sets prices.",
            sourceLessonSlug: "taste-vocabularies-and-wheels",
          },
          {
            prompt: "What does a lexicon add to a plain list of flavor words?",
            options: [
              "A score for how pleasant each flavor tastes to experts and to consumers",
              "A description of each word and how to prepare its reference",
              "A ranking of which words experts use most often",
              "A translation into several languages, so the trades share it",
            ],
            correctIndex: 1,
            explanation:
              "A lexicon is \"a list of vocabulary ... along with descriptions of each attribute and reference preparation instructions\" (Spencer et al., 2016). The reference is what lets two tasters mean the same thing by a word.",
            sourceLessonSlug: "taste-vocabularies-and-wheels",
          },
          {
            prompt: "In Flight 5 you smell something like lemon in an apple but none of your reference cups matches it. What should your note say?",
            options: [
              "Lemon, because a taster's first impression is usually the right one",
              "Nothing about the smell at all",
              "Lemon, marked 5 of 5 so that it stands out clearly in the note",
              "A broader word you are sure of, such as fruity or citrus",
            ],
            correctIndex: 3,
            explanation:
              "Use the wheel from the inside out: go to a specific word only when a reference backs it. A broad word that is right beats a specific guess, and saying nothing throws away what you did sense.",
            sourceLessonSlug: "taste-vocabularies-and-wheels",
          },
          {
            prompt: "What does ISO 8586 cover?",
            options: [
              "The vocabulary of sensory analysis",
              "The triangle test procedure",
              "Selecting and training sensory assessors",
              "The shape of an official tasting glass",
            ],
            correctIndex: 2,
            explanation:
              "ISO 8586:2023 covers criteria for selecting, and procedures for training, trained and expert sensory assessors. The vocabulary is ISO 5492 and the triangle test is ISO 4120.",
            sourceLessonSlug: "taste-standards-and-panels",
          },
          {
            prompt: "According to Pinto et al. (2025), what kind of test is a difference test?",
            options: [
              "An affective test, run with consumers to find which sample they like",
              "An analytical test, run to find whether samples can be told apart",
              "A preference test that a panel of experts scores for quality",
              "A pricing test that compares a sample with its market rivals",
            ],
            correctIndex: 1,
            explanation:
              "The paper divides sensory tests into analytical tests (trained panels) and affective tests (consumers). Difference tests are analytical: they ask whether a sample can be distinguished, not whether anyone likes it.",
            sourceLessonSlug: "taste-standards-and-panels",
          },
          {
            prompt: "In a triangle test, a taster says \"they all taste the same to me\". What should happen?",
            options: [
              "They choose one cup anyway, as a guess",
              "Their answer is recorded as \"no difference\"",
              "They are dropped from the panel for that test",
              "The helper tells them which cup to try again",
            ],
            correctIndex: 0,
            explanation:
              "\"No difference\" answers are not counted as valid, and a taster who cannot tell should guess, because the analysis already allows for correct answers by chance. The helper never hints, and nobody is dropped for not knowing.",
            sourceLessonSlug: "taste-grid-note-and-triangle",
          },
          {
            prompt: "Four of six tasters pick the odd cup. What does the luck table say?",
            options: [
              "Four of six clears the 5 percent line, so the difference is shown",
              "Luck alone gives four or more about one time in ten, so it is not enough",
              "Any result above one in three proves the products differ",
              "Six tasters are too few for any triangle test to tell us anything at all",
            ],
            correctIndex: 1,
            explanation:
              "Four or more correct out of six happens by luck alone 73 times in 729, about one in ten, which is above the 5 percent line; five or six would clear it. A small test can still show a difference, as long as the count is judged against luck.",
            sourceLessonSlug: "taste-grid-note-and-triangle",
          },
          {
            prompt: "Your triangle test shows that tasters can tell the regular crackers from the reduced-salt ones. What else does it show?",
            options: [
              "Which of the two crackers the tasters prefer",
              "How large the difference in saltiness is",
              "Which cracker is the higher quality product",
              "Nothing more: only that the two can be told apart",
            ],
            correctIndex: 3,
            explanation:
              "The triangle test \"does not identify or determine the difference's nature, size, or direction\" (Pinto et al., 2025). Preference and size are separate questions that need other tests.",
            sourceLessonSlug: "taste-grid-note-and-triangle",
          },
        ],
      },
    },

    // ═══════════════════════════════════════════════════════════════════════════════════════
    // MODULE 6 · Close
    // ═══════════════════════════════════════════════════════════════════════════════════════
    {
      slug: "taste-capstone",
      title: "11 · Capstone: taste something new, with the whole method",
      section: "Module 6 · Close",
      lessonType: "assignment",
      objectives: [
        { text: "Run the full method on a food or drink you have never compared: calibration, a fair set-up, grid notes, a triangle test and a two-part conclusion." },
        { text: "Defend every line of a tasting note by pointing at a sensation or a reference." },
      ],
      successCriteria: ["Your submission has all six parts, and every specific word in your notes points at a reference or a sensation."],
      body: `One assignment, three samples, and notes you can defend line by line. Nobody can finish it by reading, and every part works with foods you can eat.

**The brief.** Pick one kind of food or drink you have never compared side by side: apples, honeys, olive oils, plain yogurts, teas, cheeses, breads. Choose three samples of it, as different as you can find. Then run the whole method.

**What to submit.**

**1. A calibration warm-up.** Before you start, run a short version of Flight 2: one cup each of sweet, sour, salty and bitter. Say which taste you noticed first today.

**2. A fair set-up.** Use the checklist from lesson 7: the same cups, codes, a helper who keeps the key, and a random order. Say who helped; a role is enough (a housemate, a friend).

**3. Three grid notes.** One for each sample, on the grid from lesson 10. Every specific word must be backed by a reference you smelled, as in Flight 5. Cross out any word you could not back.

**4. One triangle test.** On the two samples that seemed closest, with as many tasters as you can find. Report the count and judge it against the luck table in lesson 10.

**5. A conclusion in two parts.** First a description of how the three differ. Then, separately, which you liked and why.

**6. One thing that went wrong.** Every real tasting has one. Name it and say what you would change next time.

**If you cannot have a particular food,** choose a kind you can: the method needs no particular product. **If you taste alone,** run the triangle test as six rounds on different days with someone else setting up the cups, and say why that is weaker evidence than six people (lesson 7).

**What a strong submission looks like.** Specific, with every word backed by something you sensed or smelled, honest about what went wrong, and clear about what the triangle test can and cannot show. A submission where everything worked the first time probably did not test much.`,
    },
    {
      slug: "taste-review-and-sources",
      title: "Cumulative review and sources",
      section: "Module 6 · Close",
      objectives: [{ text: "Recall the course's main findings and say which source carries each." }],
      successCriteria: ["You can answer each self-check before revealing it."],
      body: `**Flavor is built from five tastes, smell by two routes, and touch.** Sweet, sour, bitter, salty and umami each have their own receptor cells (Chandrashekar et al., 2006). Smell reaches you through the nose and from inside the mouth, and the brain treats the two routes differently (Small et al., 2005). Astringency is a feeling, not a taste (Pires et al., 2020). "Most of taste is smell" points the right way, but no study supports a figure such as 75 to 95 percent (Spence, 2015b).

**The tongue map is wrong.** It came from Boring's 1942 replotting of Hänig's 1901 threshold data. Every basic taste can be detected across the tongue, and the small regional differences that do exist are not zones (Spence, 2022).

**Calibrate before you judge.** Five tastes at three strengths, astringency and weight in the mouth, in your own words first (lesson 4).

**Smell training was studied in patients with smell loss,** who improved on smell tests (Hummel et al., 2009; Sorokowska et al., 2017). Experts beat novices at recognizing wine odors, not at detecting them (Parr et al., 2002). Recognition is learned.

**Color, price and labels change what people report.** A white wine dyed red was described as a red wine (Morrot et al., 2001); a higher price raised reported pleasantness and a brain measure linked to it (Plassmann et al., 2008); color is the strongest cue a product itself gives (Spence, 2015a).

**A fair tasting puts any difference down to the samples:** the same cups, codes, a random order, a helper with the key, notes before talk (Pinto et al., 2025). Adaptation, carryover and fatigue are why the order is randomized (Spencer et al., 2016).

**A word is only as good as its reference.** Beer (1979), wine (1987) and coffee (2016) each built a shared vocabulary; a lexicon ties each word to a reference you can prepare (Meilgaard et al., 1979; Noble et al., 1987; Spencer et al., 2016). Use a wheel from the inside out.

**The triangle test asks one question:** can people tell these apart? A guess is right one time in three, so the count is judged against luck (Pinto et al., 2025; ISO 4120:2021).

:::reveal Without looking back, name the five basic tastes and the one sensation the calibration set treats as touch. ||| Sweet, sour, bitter, salty and umami. Astringency is the one treated as touch.

:::reveal Three tasters, three correct answers in a triangle test. How often does luck alone do that, and does it clear the 5 percent line? ||| One time in 27, which is under 5 times in 100, so it clears the line. Two of three would not: luck gives that about one time in four.

:::reveal Why does a wheel work from the inside out? ||| Broad words sit at the center and specific ones on the outer ring. You go to a specific word only when a reference you have smelled backs it.

## Sources

Every source this course cites, with the lessons that cite it. Each lesson's own list gives the exact page or section.

- ${BUCK_AXEL_1991} Locator: lesson 2. [Found with AI]
- ${CHANDRASHEKAR_2006} Locator: lessons 2 to 4. [Found with AI]
- ${CICERONE} Locator: lesson 1. [Found with AI]
- ${HUMMEL_2009} Locator: lesson 5. [Found with AI]
- ${IFST} Locator: lesson 1. [Found with AI]
- ${ISO_5492} Locator: lesson 9.
- ${ISO_4120} Locator: lessons 9 and 10.
- ${ISO_8586} Locator: lesson 9.
- ${MEILGAARD_1979} Locator: lesson 8. [Found with AI]
- ${MORROT_2001} Locator: lesson 6. [Found with AI]
- ${NOBEL_2004} Locator: lesson 2. [Found with AI]
- ${NOBLE_1984} Locator: lesson 8. [Found with AI]
- ${NOBLE_1987} Locator: lesson 8. [Found with AI]
- ${PARR_2002} Locator: lesson 5. [Found with AI]
- ${PINTO_2025} Locator: lessons 5, 7, 9 and 10.
- ${PIRES_2020} Locator: lessons 2 and 4. [Found with AI]
- ${PLASSMANN_2008} Locator: lesson 6. [Found with AI]
- ${SSI} Locator: lesson 1. [Found with AI]
- ${SHEPHERD_2006} Locator: lesson 2. [Found with AI]
- ${SMALL_2005} Locator: lesson 2. [Found with AI]
- ${SOROKOWSKA_2017} Locator: lesson 5. [Found with AI]
- ${SCA_QGRADER} Locator: lesson 1. [Found with AI]
- ${SPENCE_2015A} Locator: lesson 6. [Found with AI]
- ${SPENCE_2015B} Locator: lesson 2. [Found with AI]
- ${SPENCE_2022} Locator: lessons 3 and 4. [Found with AI]
- ${SPENCER_2016} Locator: lessons 7 and 8. [Found with AI]
- ${WCR_LEXICON} Locator: lesson 8. [Found with AI]`,
    },
    {
      slug: "taste-final-check",
      title: "Final check",
      section: "Module 6 · Close",
      objectives: [{ text: "Check that you can use the whole method, from where flavor comes from to judging a triangle test." }],
      successCriteria: ["Seven of ten correct."],
      quiz: {
        shuffleOptions: true,
        passingScore: 70,
        questions: [
          {
            prompt: "Finishing this course lets you call yourself what?",
            options: [
              "Nothing new: it is not a credential",
              "A Certified Taster, under the course's own title",
              "An IFST-certified taster",
              "A Q Grader in training, pending the exam",
            ],
            correctIndex: 0,
            explanation:
              "Lesson 1 says the course is not a credential and not exam preparation. The IFST level is named only as a yardstick, and the Q Grader is a license issued by the Specialty Coffee Association.",
            sourceLessonSlug: "taste-how-this-works",
          },
          {
            prompt: "What is retronasal smell?",
            options: [
              "Smell that reaches you through the nostrils when you sniff a glass",
              "Smell that reaches you from inside the mouth as you eat or drink",
              "A smell remembered from an earlier tasting",
              "Taste picked up by receptors at the back of the tongue",
            ],
            correctIndex: 1,
            explanation:
              "Retronasal smell comes from inside the mouth, and its odors are referred to the mouth, so they feel like taste (Small et al., 2005). Smell through the nostrils is orthonasal.",
            sourceLessonSlug: "taste-smell-twice",
          },
          {
            prompt: "What does the evidence in lesson 3 say replaced the tongue map?",
            options: [
              "A five-zone map with umami added at the center",
              "Proof that only the nose, not the tongue, can detect bitterness",
              "Each basic taste detected across the whole tongue",
              "A newer map in which bitter is tasted only at the tip of the tongue",
            ],
            correctIndex: 2,
            explanation:
              "Receptor cells for each basic taste are found across the tongue (Chandrashekar et al., 2006), and the regional differences that remain are small (Spence, 2022). No newer map of zones replaced the old one.",
            sourceLessonSlug: "taste-the-tongue-map",
          },
          {
            prompt: "Why does Flight 2 steep black tea for two, five and ten minutes?",
            options: [
              "To find the steeping time that tastes best",
              "To compare three different kinds of black tea leaf side by side",
              "To raise the caffeine to a level you can taste",
              "To separate bitterness from the drying feel of astringency",
            ],
            correctIndex: 3,
            explanation:
              "Longer steeping gives more bitterness and more of the drying, rough feeling, so the flight asks you to note the taste and the feeling separately. Liking is not the point, the leaf is the same in every cup, and caffeine is not what you are tasting for.",
            sourceLessonSlug: "taste-calibration-set",
          },
          {
            prompt: "Who improved in the smell-training studies in lesson 5?",
            options: [
              "Healthy adults, who doubled their sensitivity within twelve weeks of training",
              "Every patient studied, whose smell loss was cured",
              "Patients with smell loss, who scored better on smell tests",
              "Wine experts, whose detection thresholds fell with training",
            ],
            correctIndex: 2,
            explanation:
              "The studies trained patients with smell loss, who improved on smell tests (Hummel et al., 2009; Sorokowska et al., 2017). They say nothing about healthy adults, cure no one, and the wine experts in Parr et al. (2002) had thresholds like the novices'.",
            sourceLessonSlug: "taste-can-smell-be-trained",
          },
          {
            prompt: "Why does lesson 6 say the fix for expectation is not to try harder?",
            options: [
              "Because the cues worked on careful tasters too, so the set-up has to hide them",
              "Because experts are immune and only beginners are fooled",
              "Because expectation improves a tasting and should be kept",
              "Because color and price have no measurable effect",
            ],
            correctIndex: 0,
            explanation:
              "Nobody in the studies was careless: a panel of 54 tasters described a dyed white wine as red. So a fair tasting hides color, price and labels instead of relying on willpower.",
            sourceLessonSlug: "taste-color-price-labels",
          },
          {
            prompt: "Which of these is carryover?",
            options: [
              "A smell fading while you keep sniffing it",
              "A taster tiring after too many samples",
              "What one sample leaves behind that changes the next",
              "A label's effect on what a taster writes",
            ],
            correctIndex: 2,
            explanation:
              "Carryover is what one sample leaves behind. A smell fading under steady exposure is adaptation, tiring is fatigue, and a label's effect is expectation (lesson 6).",
            sourceLessonSlug: "taste-a-fair-tasting",
          },
          {
            prompt: "On a flavor wheel, where are the most specific words?",
            options: [
              "At the center, where you start",
              "On the outer ring",
              "Spread evenly across every ring of the wheel",
              "In a separate list printed beside the wheel",
            ],
            correctIndex: 1,
            explanation:
              "Broad words sit at the center and the most specific on the outer ring (Spencer et al., 2016), which is why the wheel is used from the inside out.",
            sourceLessonSlug: "taste-vocabularies-and-wheels",
          },
          {
            prompt: "What does ISO 4120 describe?",
            options: [
              "The vocabulary of sensory analysis",
              "How to select and train sensory assessors",
              "The design of a tasting room",
              "The triangle test",
            ],
            correctIndex: 3,
            explanation:
              "ISO 4120:2021 is the triangle test. The vocabulary is ISO 5492 and assessor selection and training is ISO 8586.",
            sourceLessonSlug: "taste-standards-and-panels",
          },
          {
            prompt: "With three tasters in a triangle test, what result clears the 5 percent line?",
            options: [
              "Two of the three picking the odd cup",
              "All three picking the odd cup",
              "Any one taster picking it twice in a row",
              "No result, since three tasters can never show a difference",
            ],
            correctIndex: 1,
            explanation:
              "Luck alone gives three of three one time in 27, under 5 in 100. Two of three happens by luck about one time in four, and one taster's repeats are weaker evidence than several tasters.",
            sourceLessonSlug: "taste-grid-note-and-triangle",
          },
        ],
      },
    },
  ],
};

/** Every flight in this course, in order. Read by the Taster's Journal ebook (scripts/build-tasters-journal.ts),
 *  so the journal's flight pages print what the course itself asks for; nothing is seeded from it. */
export const HOW_TO_TASTE_FLIGHTS: readonly Flight[] = [FLIGHT_A, FLIGHT_B, FLIGHT_C, FLIGHT_D, FLIGHT_E, FLIGHT_F];

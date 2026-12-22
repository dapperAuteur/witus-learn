// Authored "BVC Taster: Coffee" (TASTE-02), on Better Vice Club. Sequel to BVC Season 1, Episode 1, "Coffee: The
// Daily Global Connection" (history and the price story), and built on How to Taste Anything (TASTE-00), the method
// course under every Taster. Not age-gated (scripts/seed-sommelier.ts: "that omission is the decision").
//
// Brief: plans/future-courses/bvc-taster/2026-12-16-bvc-taster-coffee-brief.md (a rebuild brief for a course written
// 2026-08-02, before the course-brief rule; approved by BAM 2026-12-16, task 470: "yes to 1-3 and 5, no to adding
// folmer, 6. build after tasting course"; A9 level the SCA Sensory Skills Foundation).
// Sources packet: plans/sources-packets/bvc-coffee.md: entries 1 to 23 approved 2026-12-16 (task 449), candidates 24 to
// 34 approved 2026-12-16, and the tasting addendum T1 to T12 and T14 to T36 approved 2026-12-17 (task 472; T13, Lawless
// and Heymann, dropped). Research notes: plans/future-courses/bvc-taster/research/bvc-taster-coffee-t14-origin-notes.md,
// -t14-method-notes.md, and -rebuild-reread-notes.md (the passages re-read while writing).
//
// BUILD STATE (2026-12-17): rebuilt in place on BAM's go ("yes start the coffee taster rebuild"), after How to Taste
// Anything. Same slug, same 24 lessons in the same order, same 8 flights, so enrollments and progress survive the
// re-seed. Option (b) of the How to Taste Anything brief (BAM, 2026-12-17: "yes to option b"): lesson 3 is now a short
// recap linking to that course's lessons 2 to 4, and keeps Flight 0. Read-through (rubric D4): read by BAM in the
// reading copy (`content/pdf/bvc-taster-coffee.pdf`, 88 pages) and approved on 2026-12-21 (task 477, step 1:
// "APPROVED"), with the packet's "Also used for" block (step 2: "APPROVED"). Vetting (E1) is next.
//
// Sourcing discipline (the load-bearing part of this file):
//   * Cupping is taught from SCA Standard 102-2024 (T1) and the CVA forms (T2), re-read from BAM's copies on
//     2026-12-17. The course used to say a four-minute steep and water "just off the boil": wrong on the 2024 standard
//     (crust unbroken 3 to 5 minutes, water at 93 ± 3°C) and on the 2015 SCAA protocol it replaced (T24: also 3 to 5
//     minutes, 200°F). The 100-point form is taught as history (brief answer 2): 80 was specialty on the 2015 form, and
//     the SCA's 2021 white paper (T25) lists that definition among those that "generally failed".
//   * Brewing rests on the Golden Cup standard (T26) and Liang et al. 2021 (T27). Liang's introduction reports that
//     bitterness goes with high strength and sourness with low extraction at high strength, and its experiments found
//     full-immersion extraction near 21 percent whatever the ratio, grind or temperature (80 to 99°C). The old table
//     ("bitter and drying = over-extracted"; "grind is the first lever") is replaced by what these sources say.
//     Research check sca-extraction-window, answered by this rebuild and deleted 2026-12-17: the 18 to 22 percent and
//     1.15 to 1.35 percent window is the SCAA Golden Cup Standard's (T26, p. 2), not "the SCA's brewing control work";
//     SCA 102-2024 keeps the 8.25 g per 150 mL cupping ratio (T1, p. 9) and restates no brewing window. The quiz
//     question that named "the SCA's brewing control work" in its prompt was retired for that reason.
//   * Dated figures (Fairtrade, Fair Trade USA, ICO, Kona) are re-read under research check
//     bvc-coffee-dated-figures-2027.
//   * Folmer (2017) and Lawless and Heymann (2010) are no longer cited (BAM, 2026-12-16: "no to adding folmer"; T13).
//     Every claim they carried is sourced from an opened document or cut. Cut: "one of the most traded commodities";
//     the "$2-a-day farmers behind a $5 cup" line (BVC-01 tells the price story); "a grinder improves coffee more than
//     better beans"; "drying ruins more coffee than any stage"; "a mountain narrows as it rises" (not in Bunn 2015);
//     "quakers" as a term (the SCA's physical form says "Immature / Unripe"); "blackcurrant" for SL28 and SL34 (WCR gives
//     no flavor note); Guatemala's altitude grades; the wet-hulling and anaerobic profile claims (no approved source
//     covers them); "distilled water tastes hollow and sour"; "decaf stales faster"; "first crack" and "second crack" as
//     roast-level landmarks (Olechno 2021 sources only the audible cracking).
//   * Abstract-only sources are used only for what their abstracts say: Hu 2024 (T10), Scalabrin 2020 (T8), Bratthäll
//     2024 (T36), Rune 2023 (T32; its introduction's sugar sentence rests on the packet's one reading).
//   * Quizzes are seeded. A kept question keeps its prompt, its option order and its correctIndex; only option text
//     and explanations were edited (D3). A question whose PROMPT asserts something no approved source supports was
//     retired and a sourced question added in its place (the list is in the brief's build note and the packet).
//   * Caffeine is Tier 2: FDA only (T5), no health benefit claimed. ALT is "Lower caffeine, or none": decaf coffee
//     "typically has 2 to 15 milligrams in an 8-fluid-ounce cup".
//   * Prices: every flight's band is the author's December 2026 estimate of US retail, said so in lesson 1; the
//     Fairtrade, Fair Trade USA and ICO figures carry their dates (D11).
//   * No roaster, cafe or brand is named. No affiliation with the SCA or any program is claimed; nothing here is exam
//     preparation. Lesson 1 says so.
//   * Sources found by an AI search carry [Found with AI]. Hu 2024, Bacon 2008, the USDA FAS Colombia report, the ICO's
//     November 2026 report and the Coffee Barometer 2026 came from BAM's files and do not. No AI tool is cited.
//
// House rule: no em dashes or en dashes in prose (quotations keep their printed punctuation).

import type { AuthoredCourse } from "./authored-course";
import { flightCard, type Flight } from "../lib/sommelier";

const ALT = "Lower caffeine, or none";

/** The coffee method note: slurp and spit as the standard does, and the FDA's caffeine figures. Stated in lesson 1. */
const COFFEE_METHOD_NOTE = `> **Slurp, spit, and know your limit.** The SCA's standard has cuppers slurp from a spoon "in such a way as to cover as much area as possible, especially the tongue and upper palate", then eject the coffee "to avoid swallowing too much caffeine in a cupping session" (Specialty Coffee Association, 2024, p. 10). Do the same: a flight is many cups, so spit into a cup. For most healthy adults, the U.S. Food and Drug Administration says 400 milligrams of caffeine a day, "about two to three 12-fluid-ounce cups of coffee", is "not generally associated with negative effects", and that decaf coffee "typically has 2 to 15 milligrams in an 8-fluid-ounce cup" (U.S. Food and Drug Administration, 2024). If you are pregnant, sensitive to caffeine, on a medicine that interacts with it, or simply do not want it, run the alternate at the bottom of each flight.`;

// ─────────────────────────────── SOURCES (APA 7) ───────────────────────────────
// Each entry is the packet's reference. A lesson's ## Sources line adds a tier, a Locator and, where the packet records
// that an AI search first found it, the [Found with AI] tag, in that order.

const SCA_102 =
  "Specialty Coffee Association. (2024). *SCA standard 102-2024: Coffee value assessment: Sample preparation and tasting mechanics*. https://static1.squarespace.com/static/69fdd798dd17f065f214726e/t/6a56754db5794c71f982106c/1784051021152/AW_SCA-102_Sample-Preparation_28.10.24_Secured.pdf";
const SCA_CVA_FORMS =
  "Specialty Coffee Association. (2024-2025). *Coffee value assessment forms: Physical (Alpha V1.1, May 2025), Descriptive, Affective (Version 2, June 2024), Extrinsic*. https://static1.squarespace.com/static/69fdd798dd17f065f214726e/t/6a5677809f571362e9246640/1784051584307/CVA+Cupping+Forms+%28EN%29.pdf";
const SCA_CVA_PAGE =
  "Specialty Coffee Association. (n.d.-a). *Coffee value assessment*. Retrieved December 16, 2026, from https://sca.coffee/value-assessment";
const SCA_QGRADER =
  "Specialty Coffee Association. (n.d.-b). *Q Grader*. SCA Education. Retrieved December 16, 2026, from https://sca.coffee/education/q-grader";
const CICERONE =
  "Cicerone Certification Program. (n.d.). *Titles, trademarks & proper use*. Retrieved December 17, 2026, from https://cicerone.org/us-en/node/866";
const SSI =
  "Sake Service Institute International. (n.d.). *SSI International*. Retrieved December 14, 2026, from https://ssiintl.jp/";
const FDA_CAFFEINE =
  "U.S. Food and Drug Administration. (2024, August 28). *Spilling the beans: How much caffeine is too much?* https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much";
const SCAA_CUPPING_2015 =
  "Specialty Coffee Association of America. (2015a). *SCAA protocols: Cupping specialty coffee* (Version 16DEC2015). Wayback Machine capture of March 14, 2023: http://web.archive.org/web/20230314035923/http://scaa.org/PDF/resources/cupping-protocols.pdf";
const SCAA_GOLDEN_CUP_2015 =
  "Specialty Coffee Association of America. (2015b). *SCAA standard: Golden cup* (Version 23DEC2015). Wayback Machine capture of May 10, 2023: http://web.archive.org/web/20230510044145/https://www.scaa.org/PDF/resources/golden-cup-standard.pdf";
const SCAA_WATER_2009 =
  "Specialty Coffee Association of America. (2009). *SCAA standard: Water for brewing specialty coffee* (Version 21NOV2009A). Wayback Machine capture of July 21, 2023: http://web.archive.org/web/20230721130916/http://www.scaa.org/PDF/resources/water-standards.pdf";
const GIULIANO_2021 =
  "Giuliano, P., von der Lieth, K. J., Fernández-Alduenda, M. R., Apostolopoulos, Y., Ionescu, K. E., & Rugolo, J. (2021). *Towards a definition of specialty coffee: Building an understanding based on attributes* [White paper]. Specialty Coffee Association. https://sca.coffee/s/Towards-a-Definition-of-Specialty-Coffee-White-Paper.pdf";
const RUNE_2023 =
  "Rune, C. J. B., Giacalone, D., Steen, I., Duelund, L., Münchow, M., & Clausen, M. P. (2023). Acids in brewed coffees: Chemical composition and sensory threshold. *Current Research in Food Science, 6*, 100485. https://doi.org/10.1016/j.crfs.2023.100485";
const OLECHNO_2021 =
  "Olechno, E., Puścion-Jakubik, A., Zujko, M. E., & Socha, K. (2021). Influence of various factors on caffeine content in coffee brews. *Foods, 10*(6), 1208. https://doi.org/10.3390/foods10061208";
const SENINDE_2020 =
  "Seninde, D. R., & Chambers, E., IV. (2020). Coffee flavor: A review. *Beverages, 6*(3), 44. https://doi.org/10.3390/beverages6030044";
const SHEN_2023 =
  "Shen, X., Zi, C., Yang, Y., Wang, Q., Zhang, Z., Shao, J., Zhao, P., Liu, K., Li, X., & Fan, J. (2023). Effects of different primary processing methods on the flavor of *Coffea arabica* beans by metabolomics. *Fermentation, 9*(8), 717. https://doi.org/10.3390/fermentation9080717";
const CAMERON_2020 =
  "Cameron, M. I., Morisco, D., Hofstetter, D., Uman, E., Wilkinson, J., Kennedy, Z. C., Fontenot, S. A., Lee, W. T., Hendon, C. H., & Foster, J. M. (2020). Systematically improving espresso: Insights from mathematical modeling and experiment. *Matter, 2*(3), 631-648. https://doi.org/10.1016/j.matt.2019.12.019 (accepted manuscript: https://www.osti.gov/servlets/purl/1973594)";
const SMRKE_2022 =
  "Smrke, S., Adam, J., Mühlemann, S., Lantz, I., & Yeretzian, C. (2022). Effects of different coffee storage methods on coffee freshness after opening of packages. *Food Packaging and Shelf Life, 33*, 100893. https://doi.org/10.1016/j.fpsl.2022.100893";
const SMRKE_2018 =
  "Smrke, S., Wellinger, M., Suzuki, T., Balsiger, F., Opitz, S. E. W., & Yeretzian, C. (2018). Time-resolved gravimetric method to assess degassing of roasted coffee. *Journal of Agricultural and Food Chemistry, 66*(21), 5293-5300. https://doi.org/10.1021/acs.jafc.7b03310";
const LIANG_2021 =
  "Liang, J., Chan, K. C., & Ristenpart, W. D. (2021). An equilibrium desorption model for the strength and extraction yield of full immersion brewed coffee. *Scientific Reports, 11*, 6904. https://doi.org/10.1038/s41598-021-85787-1";
const HENDON_2014 =
  "Hendon, C. H., Colonna-Dashwood, L., & Colonna-Dashwood, M. (2014). The role of dissolved cations in coffee extraction. *Journal of Agricultural and Food Chemistry, 62*(21), 4947-4950. https://doi.org/10.1021/jf501687c (publisher's PDF, reprinted with permission: https://purehost.bath.ac.uk/ws/files/59229026/jafc_2014.pdf)";
const BRATTHALL_2024 =
  "Bratthäll, T., Figueira, J., & Nording, M. L. (2024). Influence of divalent cations on the extraction of organic acids in coffee determined by GC-MS and NMR. *Heliyon, 10*(5), e26625. https://doi.org/10.1016/j.heliyon.2024.e26625";
const SCALABRIN_2020 =
  "Scalabrin, S., Toniutti, L., Di Gaspero, G., Scaglione, D., Magris, G., Vidotto, M., Pinosio, S., Cattonaro, F., Magni, F., Jurman, I., Cerutti, M., Suggi Liverani, F., Navarini, L., Del Terra, L., Pellegrino, G., Ruosi, M. R., Vitulo, N., Valle, G., Pallavicini, A., ... Bertrand, B. (2020). A single polyploidization event at the origin of the tetraploid genome of *Coffea arabica* is responsible for the extremely low genetic variation in wild and cultivated germplasm. *Scientific Reports, 10*, 4642. https://doi.org/10.1038/s41598-020-61216-7";
const DAVIS_2012 =
  "Davis, A. P., Gole, T. W., Baena, S., & Moat, J. (2012). The impact of climate change on indigenous Arabica coffee (*Coffea arabica*): Predicting future trends and identifying priorities. *PLOS ONE, 7*(11), e47981. https://doi.org/10.1371/journal.pone.0047981";
const BUNN_2015 =
  "Bunn, C., Läderach, P., Ovalle Rivera, O., & Kirschke, D. (2015). A bitter cup: Climate change profile of global production of Arabica and Robusta coffee. *Climatic Change, 129*(1-2), 89-101. https://doi.org/10.1007/s10584-014-1306-x";
const HU_2024 =
  "Hu, R., Xu, F., Chen, X., Kuang, Q., Xiao, X., & Dong, W. (2024). The growing altitude influences the flavor precursors, sensory characteristics and cupping quality of the Pu'er coffee bean. *Foods, 13*(23), 3842. https://doi.org/10.3390/foods13233842";
const WCR_GEISHA =
  "World Coffee Research. (n.d.-a). *Geisha (Panama)*. Arabica coffee varieties. Retrieved December 16, 2026, from https://varieties.worldcoffeeresearch.org/varieties/geisha-panama";
const WCR_SL =
  "World Coffee Research. (n.d.-b). *SL28*; *SL34*. Arabica coffee varieties. Retrieved December 16, 2026, from https://varieties.worldcoffeeresearch.org/varieties/sl28 and https://varieties.worldcoffeeresearch.org/varieties/sl34";
const WCR_PTD =
  "World Coffee Research. (2023). *Potato taste defect: Impacts of the Antestia bug and overview of mitigation efforts* [White paper]. https://worldcoffeeresearch.org/resources/potato-taste-defect";
const HALE_2022 =
  "Hale, A. R., Ruegger, P. M., Rolshausen, P., Borneman, J., & Yang, J. I. (2022). Fungi associated with the potato taste defect in coffee beans from Rwanda. *Botanical Studies, 63*, 17. https://doi.org/10.1186/s40529-022-00346-9";
const ICAFE =
  "Instituto del Café de Costa Rica. (n.d.). *Procedimiento llenado de recibos de café* (Código 2-P-3.1, Versión 1). http://www.icafe.cr/wp-content/uploads/disposiciones/documentos/D4.6/D4.6-3/D4.6-3-3-2-P-3.1.pdf";
const HRS_486 =
  "Hawaii Revised Statutes § 486-120.6. Retrieved December 16, 2026, from https://data.capitol.hawaii.gov/hrscurrent/Vol11_Ch0476-0490/HRS0486/HRS_0486-0120_0006.htm";
const CORKER_2019 =
  "*Corker v. Costco Wholesale Corp.*, No. 2:19-cv-00290-RSL (W.D. Wash. Nov. 12, 2019) (order, Dkt. 155). https://cases.justia.com/federal/district-courts/washington/wawdce/2:2019cv00290/270370/155/0.pdf";
const CORKER_2022 =
  "*Corker v. Costco Wholesale Corp.*, No. 2:19-cv-00290-RSL (W.D. Wash. June 3, 2022) (final judgment and order of dismissal, Dkt. 663). https://cases.justia.com/federal/district-courts/washington/wawdce/2:2019cv00290/270370/663/0.pdf";
const JACRA_2018 =
  "Jamaica Agricultural Commodities Regulatory Authority Regulations, 2018 (Jam.). FAOLEX copy, retrieved December 16, 2026, from https://faolex.fao.org/docs/pdf/jam221800.pdf";
const EU_1050_2007 =
  "Commission Regulation (EC) No 1050/2007 of 12 September 2007 registering certain names in the Register of protected designations of origin and protected geographical indications. (2007). *Official Journal of the European Union*, L 240, 7-8. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32007R1050";
const USPTO_COLOMBIAN =
  "U.S. Patent and Trademark Office. (n.d.). *COLOMBIAN* (U.S. Reg. No. 1,160,492; Serial No. 73199563) [Trademark status record]. Retrieved December 16, 2026, from https://tsdr.uspto.gov/statusview/sn73199563";
const FI_PRICES =
  "Fairtrade International. (2026, November 16). *Fairtrade minimum price and Fairtrade premium table*. https://www.fairtrade.net/content/dam/fairtrade/global/minimum-price-table/Fairtrade_Minimum_Price_and_Premium_Table_EN_PUBLIC.pdf";
const FTUSA_2026 =
  "Fair Trade USA. (2026, October 16). Fair Trade USA raises coffee minimum price to $2.00 per pound. In *Fair Trade coffee innovation*. https://www.fairtradecertified.org/what-we-do/fair-trade-innovation/coffee/";
const BACON_2008 =
  "Bacon, C. M., Méndez, V. E., Flores Gómez, M. E., Stuart, D., & Díaz Flores, S. R. (2008). Are sustainable coffee certifications enough to secure farmer livelihoods? The Millenium Development Goals and Nicaragua's Fair Trade cooperatives. *Globalizations, 5*(2), 259-274. https://doi.org/10.1080/14747730802057688";
const ICO_NOV_2026 =
  "International Coffee Organization. (2026, November). *Coffee market report: November 2026*. https://ico.org/documents/cy2026-27/cmr-1126-e.pdf";
const BAROMETER_2026 =
  "Panhuysen, S., & De Vries, F. (2026). *Coffee barometer 2026*. Ethos Agriculture. https://coffeebarometer.org/wp-content/uploads/2026/06/Coffee-Barometer-2026.pdf";
const USDA_COLOMBIA =
  "U.S. Department of Agriculture, Foreign Agricultural Service. (2026, November 18). *Coffee semi-annual: Colombia* (GAIN Report CO2026-0036). https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=Coffee%20Semi-annual_Bogota_Colombia_CO2026-0036";

/** How to Taste Anything, the method course this one builds on (option b). Live lesson pattern /bam/<course>/lesson/<slug>. */
const HTTA = "/bam/bvc-taster-how-to-taste";
const HTTA_LESSON = (slug: string) => `${HTTA}/lesson/${slug}`;
/** BVC Season 1, Episode 1, which tells coffee's history, climate and price story. */
const BVC_01 = "/bam/coffee";

// ─────────────────────────────── GLOSSARY (rubric D2a) ───────────────────────────────
// Written by scripts/seed-sommelier.ts to course_glossary_terms, upserted by (course, term). Each definition is
// taught in a lesson and sourced there.

export const COFFEE_GLOSSARY: { term: string; definition: string }[] = [
  { term: "Cupping", definition: "Tasting coffee to a fixed protocol, so the brewing method is held still and a difference you taste belongs to the coffee. The current standard is SCA 102-2024 (lesson 5)." },
  { term: "Cupper", definition: "The plain word for a person who cups coffee; the SCA's own standard uses it. Nobody owns it (lesson 1)." },
  { term: "Q Grader", definition: "A license issued by the Specialty Coffee Association, renewable every three years (lesson 1)." },
  { term: "Fragrance", definition: "The smell of the dry grounds, before any water (lesson 5)." },
  { term: "Aroma", definition: "The smell of the brew: at the undisturbed crust, and again as the crust is broken (lesson 5)." },
  { term: "Crust", definition: "The layer of grounds and water that forms on top of a cupping bowl when hot water is poured to the rim (lesson 5)." },
  { term: "Break", definition: "Stirring the crust about three times, after three to five minutes, while sniffing the aroma it releases (lesson 5)." },
  { term: "Liquoring", definition: "Tasting the brew in the mouth from a spoon, starting once it cools to about 70°C, in at least three rounds (lesson 5)." },
  { term: "Flavor", definition: "Taste and the brew's retronasal smell, perceived together while the brew is in the mouth (lessons 3 and 6)." },
  { term: "Acidity", definition: "In SCA 102-2024, the gustative perceptions structured around the brew's sourness, judged for intensity and character (lesson 2)." },
  { term: "Mouthfeel", definition: "The tactile feel of the brew: its weight and viscosity, its texture, and sensations such as astringency (lesson 6)." },
  { term: "Astringency", definition: "A mouth-drying sensation, filed under mouthfeel: a touch, not a taste (lessons 3 and 6)." },
  { term: "Aftertaste", definition: "What remains after the brew is spat out or swallowed, including how long it lasts (lesson 6)." },
  { term: "Uniformity", definition: "How alike the cups of one coffee taste. The 2024 standard counts the non-uniform cups out of five (lesson 5)." },
  { term: "Defect", definition: "A sensory characteristic broadly considered undesirable in coffee. The affective form names three: moldy, phenolic and potato (lesson 20)." },
  { term: "Coffee Value Assessment (CVA)", definition: "The SCA's current method, in four assessments on four forms: physical, descriptive, affective and extrinsic (lesson 5)." },
  { term: "Descriptive assessment", definition: "The CVA form for what is in the cup and how intense it is, including the two main tastes you notice (lesson 6)." },
  { term: "Affective assessment", definition: "The CVA form for your impression of quality, from 1 (extremely low) to 9 (extremely high) (lesson 6)." },
  { term: "Strength (TDS)", definition: "How concentrated a brew is, measured as total dissolved solids. The Golden Cup window is 1.15 to 1.35 percent (lesson 14)." },
  { term: "Extraction yield", definition: "The share of the coffee's mass that ends up dissolved in the brew. The Golden Cup window is 18 to 22 percent (lesson 14)." },
  { term: "Brew ratio", definition: "Coffee to water. The Golden Cup recommends 55 g per liter, plus or minus 10 percent; the ratio sets strength (lesson 14)." },
  { term: "Washed (wet process)", definition: "Cherries de-pulped, fermented under water, washed and dried (lesson 11)." },
  { term: "Natural (dry process)", definition: "Whole cherries dried and then peeled, so fermentation and drying happen together (lesson 11)." },
  { term: "Honey (semi-dry process)", definition: "Cherries de-pulped and dried with some mucilage still on the bean (lesson 11)." },
  { term: "Anaerobic", definition: "A label word for a fermentation step done without air. The SCA's extrinsic form leaves such details to a free process description, so read them as the producer's claim (lesson 11)." },
  { term: "Underdeveloped roast", definition: "A roast not taken far enough. A review describes such brews as earthy, grassy and cereal-like; the SCA rejects underdeveloped, burnt or baked batches (lesson 12)." },
  { term: "Immature / unripe bean", definition: "A green bean from fruit picked before it ripened: a category 2 defect on the SCA's physical form (lessons 12 and 20)." },
  { term: "Degassing", definition: "The release of carbon dioxide made during roasting: about a month in whole beans, and most of it within minutes once ground (lesson 16)." },
  { term: "C price", definition: "The Arabica futures benchmark, as the Coffee Barometer names it. The ICO reports Arabica prices on the New York ICE market (lesson 19)." },
  { term: "Minimum price", definition: "A certifier's floor price for certified producers. Fairtrade International's and Fair Trade USA's are different floors (lesson 19)." },
  { term: "Fairtrade Premium", definition: "Money paid on top of the price to certified producer organizations: USD 0.20 a pound for coffee in Fairtrade International's table of 16 November 2026 (lesson 19)." },
  { term: "Arabica", definition: "*Coffea arabica*: an allotetraploid species with very low genetic variation, lower in caffeine than Robusta (lesson 9)." },
  { term: "Robusta", definition: "*Coffea canephora*: about 1.4 to 1.8 times Arabica's caffeine, more tolerant of heat, and putatively one of Arabica's two parent species (lesson 9)." },
];

// ─────────────────────────────── FLIGHTS ───────────────────────────────

const FLIGHT_0: Flight = {
  n: 0,
  title: "The calibration set (no coffee required)",
  teaches: "What sourness, bitterness, sweetness and body feel like as SENSATIONS, and how bitterness differs from astringency, before any coffee is involved.",
  tier: "core",
  bottles: [
    { role: "Sour, three strengths", target: "One lemon and a glass of water", priceUsd: "1-2" },
    { role: "Bitterness, three strengths", target: "A box of plain black tea, and a bar of unsweetened baking chocolate", priceUsd: "4-8" },
    { role: "Sweetness, three strengths", target: "Table sugar you already own", priceUsd: "0-2" },
    { role: "Body, three weights", target: "Skim milk, whole milk, half and half", priceUsd: "4-8" },
  ],
  procedure: [
    "Three cups of water with a quarter, a half and a full teaspoon of sugar. Taste in order. Notice how quickly sweetness arrives and how it fades.",
    "Lemon into three cups at rising strength. Notice how quickly you salivate. Sour is one of the main tastes the SCA's descriptive form asks about, and in coffee the standard calls the brew's structured sourness its acidity.",
    "Steep one tea bag for four, eight and twelve minutes, then taste a shaving of unsweetened chocolate. You are separating two things people run together: BITTERNESS (a taste) from ASTRINGENCY (the mouth-drying feel).",
    "Sip skim, then whole, then half and half. Notice that flavor barely moves while WEIGHT does. That weight is part of what the coffee forms call mouthfeel.",
    "Write one sentence per component in your own words. Not a coffee word, your word.",
  ],
  lookFor:
    "You can tell bitterness apart from astringency out loud, and describe each of the four in your own words.",
  alternate: "There is no coffee in this flight, but the black tea in the bitterness cups has caffeine. Brew a decaffeinated black tea for lower caffeine, or use a caffeine-free herbal tea that dries the mouth when oversteeped. This flight is the foundation for every later one, so run it first either way.",
};

const FLIGHT_1: Flight = {
  n: 1,
  title: "Your first cupping",
  teaches: "The cupping protocol itself, to the SCA's 2024 numbers scaled to your kitchen: the one repeatable way to compare coffees without a brewing method in the way.",
  tier: "core",
  bottles: [
    {
      role: "A washed coffee",
      target: "A bag stating WASHED process, from anywhere",
      priceUsd: "16-22",
      substitute: "Any single origin whose bag names one country and one farm or cooperative",
    },
    {
      role: "A natural coffee",
      target: "A bag stating NATURAL or dry process",
      priceUsd: "16-24",
      substitute: "A honey or pulped natural, which sits between the two",
    },
    {
      role: "A supermarket blend, as the control",
      target: "Any pre-ground supermarket coffee with no roast date",
      priceUsd: "6-10",
      substitute: "The oldest bag already in your cupboard",
    },
  ],
  procedure: [
    "Fill one cup to the rim with water and weigh the water: a gram is about a milliliter. Use 8.25 g of coffee per 150 mL of that, weighed for each cup separately. Use three matching cups of each coffee if you have nine, at least one of each if you do not.",
    "Grind each cup separately, just before you start, a little coarser than you would for a paper-filter drip brewer. Smell the dry grounds of each and write what you get: that is fragrance.",
    "Pour water at about 93°C to the rim of every cup. Smell the undisturbed crust. Leave it unbroken for three to five minutes.",
    "BREAK the crust: nose over the cup, stir about three times, and smell what rises. Write it down. Skim off the grounds and foam with two spoons, rinsing the spoon in hot water before it touches the next cup.",
    "When the cups have cooled to about 70°C, slurp from a spoon, spit, and write the descriptive notes first (flavor, aftertaste, acidity, sweetness, mouthfeel, two main tastes), then a 1-to-9 impression of quality. Come back at about ten and twenty minutes and write again.",
  ],
  lookFor:
    "You can name at least one clear difference between the washed and the natural coffee from your own notes, and you wrote the description before the score each time.",
  alternate:
    "Buy the same three as decaf where you can, for lower caffeine. For none, run the whole protocol with three caffeine-free herbal teas: two fresh boxes of different kinds and one stale box from the back of the cupboard. The protocol, the crust break and the cooling rounds are the lesson.",
};

const FLIGHT_2: Flight = {
  n: 2,
  title: "Process, tasted side by side",
  teaches: "That how the fruit came off the seed changes the cup, and that a label's process predicts the direction of acidity and body.",
  tier: "core",
  bottles: [
    { role: "Washed", target: "A washed coffee from East Africa or Central America", priceUsd: "18-24" },
    { role: "Natural", target: "A natural (dry-processed) coffee from Ethiopia or Brazil", priceUsd: "18-24" },
    { role: "In between", target: "A honey or pulped natural", priceUsd: "18-26" },
    {
      role: "An extra fermentation step, optional",
      target: "A lot whose label names an added fermentation choice (anaerobic, carbonic maceration, or a named yeast)",
      priceUsd: "22-30",
      substitute: "Skip it rather than substitute: the comparison needs the real thing or nothing",
    },
  ],
  procedure: [
    "Cup all of them together using the Flight 1 protocol. Same grind, same ratio, same water, same time. Process is the only variable you are allowing.",
    "Mark acidity and mouthfeel intensity on all of them FIRST, before any flavor note.",
    "Check your marks against lesson 11: washed coffee is described as higher in acidity and lighter in body, natural as lower in acidity with more body. Did your cups agree?",
    "Ask of each: how much does this taste like FRUIT, and how much does it taste FERMENTED? The descriptive form's Fruity and Sour/Fermented groups are the boxes for this.",
    "Taste again as they cool, and write whether each holds together or changes.",
  ],
  lookFor:
    "You can predict, on a fresh bag you have not tasted, which way its process should push acidity and body, and say whether your cupping agreed.",
  alternate:
    "If you can find decaf washed and natural coffees, run the flight on them for lower caffeine. For none, compare fresh grapes, raisins and a fruit that has begun to ferment: the axis from fresh fruit to dried fruit to fermented fruit is the one this flight trains.",
};

const FLIGHT_3: Flight = {
  n: 3,
  title: "Roast, and what it hides",
  teaches: "Separating the taste of the BEAN from the taste of the roaster's decision.",
  tier: "core",
  bottles: [
    { role: "Light roast", target: "A light roast single origin", priceUsd: "18-24" },
    { role: "Medium roast, same origin if possible", target: "A medium roast of the same country, ideally the same roaster", priceUsd: "16-22" },
    { role: "Dark roast", target: "A dark roast or espresso roast", priceUsd: "14-20" },
  ],
  procedure: [
    "Look at the beans before you grind. Write the color, and whether the surface looks dry or oily.",
    "Cup all three. Mark acidity, bitterness, mouthfeel and sweetness intensity before any quality score.",
    "Watch acidity as the roast darkens: in one study, citric and malic acid fell as roasts got darker. Write what happens to body as well.",
    "Look for the roast notes a review found higher in dark roasts than in medium ones: smoky, ashy, roasted, acrid, bitter. Then ask: on the dark roast, can you still tell anything about where the coffee came from?",
    "Write which one you actually want to drink tomorrow morning. It is allowed to be the dark one.",
  ],
  lookFor:
    "You can say what roast level a cup is from taste alone, and name what the roast took away as well as what it added.",
  alternate:
    "Buy the same three roast levels in decaf for lower caffeine. For none, compare raw almonds, lightly toasted almonds and darkly toasted almonds, and write how the toasting moves the taste from raw toward roasty.",
};

const FLIGHT_4: Flight = {
  n: 4,
  title: "One coffee, four grinds",
  teaches: "Strength and extraction, felt directly: what changing only the grind does in a drip brewer.",
  tier: "core",
  bottles: [
    { role: "The only coffee you need", target: "One bag of fresh single origin, plus access to a grinder", priceUsd: "16-22" },
  ],
  procedure: [
    "Brew the same coffee four times in the same drip brewer, changing ONLY the grind: very coarse, coarse, medium, fine. Keep the dose, the water and its temperature the same.",
    "Time each brew from the first pour to the last drip, and write the time beside the grind.",
    "Taste them in order. Write one word for each before you analyze anything.",
    "Place each cup on lesson 14's table: bitter and roasty, sour and citrus, weak, or sweet. Then compare each grind's contact time with the Golden Cup pairings: fine 1 to 4 minutes, drip 4 to 6, coarse 6 to 8.",
    "Pick the one you would drink again and write its grind setting and time. That pair is your starting recipe.",
  ],
  lookFor:
    "You can taste a cup and say whether the next change should be the ratio (for strength) or the grind and time (for extraction).",
  alternate:
    "Decaf works the same way, for lower caffeine. For none, run it with a loose caffeine-free herbal tea at four steep times, two minutes, four, eight and twelve, and write what changes.",
};

const FLIGHT_5: Flight = {
  n: 5,
  title: "Water, the ingredient nobody buys",
  teaches: "That changing only the water changes the cup, and how to read a water's mineral figures against the two standards.",
  tier: "core",
  bottles: [
    { role: "The constant", target: "One bag of coffee, ground the same for every brew", priceUsd: "16-22" },
    { role: "Water 1", target: "Distilled or deionized water, from a supermarket or pharmacy", priceUsd: "2-4" },
    { role: "Water 2", target: "Your tap water", priceUsd: "0" },
    { role: "Water 3", target: "A bottled mineral water with the mineral content printed on the label", priceUsd: "2-5" },
  ],
  procedure: [
    "Brew the same coffee three times, identically, changing only the water.",
    "Taste the distilled brew first and write what you notice. Then taste the tap and the mineral brews against it.",
    "Note which one gives more sweetness and more body, in your own words.",
    "Write each water's figures beside your notes: from the bottle's label, or your water utility's report for the tap. Compare them with lesson 15's two standards.",
    "Keep these notes together over a few months: they become your own reference for which water suits which coffee.",
  ],
  lookFor:
    "You can explain to someone, with figures, why the same beans can taste different at two houses.",
  alternate: "Decaf gives you lower caffeine. For none, run the three waters through a caffeine-free herbal tea, brewed the same way each time.",
};

const FLIGHT_6: Flight = {
  n: 6,
  title: "Freshness, the cheapest upgrade available",
  teaches: "What staling tastes like, and why the roast date is the first thing to read on a bag.",
  tier: "core",
  bottles: [
    { role: "Fresh", target: "A bag roasted within the last two weeks, with the roast date printed", priceUsd: "16-22" },
    { role: "Old", target: "A bag of the same or similar coffee roasted two or more months ago", priceUsd: "10-18", substitute: "Any supermarket bag with only a best-before date" },
    { role: "Pre-ground", target: "A pre-ground bag, opened a week before the flight and left in the cupboard", priceUsd: "6-10" },
  ],
  procedure: [
    "Smell all three dry, side by side, before brewing, and write what you notice.",
    "Brew all three identically. Describe aroma, flavor, acidity and aftertaste before you score anything.",
    "Look for what the storage studies in lesson 16 report: staleness, woody notes, more sourness and bitterness, and less coffee character.",
    "Note how far the pre-ground bag has fallen behind the whole-bean bags. Grinding releases most of the gas trapped in the beans within minutes.",
    "If you can get a bag roasted the day before, brew it too and watch the bloom: that is carbon dioxide from roasting still leaving. The SCA rests its cupping samples 8 to 24 hours before tasting them.",
  ],
  lookFor:
    "You can describe staleness from your own notes, and you check the roast date before anything else on a bag.",
  alternate: "Runs unchanged with decaf, for lower caffeine. For none, run the same three-way comparison with a caffeine-free herbal tea: a fresh box, an old box, and tea from a bag left open for a week.",
};

const FLIGHT_7: Flight = {
  n: 7,
  title: "Origin, blind",
  teaches: "Deduction: calling roast, process and rough origin from evidence, in that order, and being wrong usefully.",
  tier: "core",
  bottles: [
    { role: "East African", target: "An Ethiopian or Kenyan", priceUsd: "18-24" },
    { role: "Central American", target: "A Guatemalan, Costa Rican or Honduran", priceUsd: "16-22" },
    { role: "South American", target: "A Colombian or Brazilian", priceUsd: "14-20" },
    { role: "Indonesian", target: "A Sumatran, or another Indonesian coffee", priceUsd: "16-22" },
  ],
  procedure: [
    "Someone else labels the cups. If you are alone, number the bags, cup them in a shuffled order and do not look until you have committed everything to paper.",
    "Describe each cup in silence on the descriptive form's sections: fragrance, aroma at the break, flavor, aftertaste, acidity, sweetness, mouthfeel.",
    "Commit in writing on each cup to: roast level, process, and rough origin region, in that order.",
    "Reveal all four at once, never one at a time, so an early miss does not distort the rest.",
    "For every wrong call, write the ONE observation that should have redirected you. That sentence is the actual output of the flight.",
  ],
  lookFor:
    "You hedged origin to a region when the evidence was thin, and you can name your own recurring error by type.",
  alternate:
    "Decaf single origins exist from several of these regions, for lower caffeine. For none, run the same blind protocol on four caffeine-free herbal teas of different kinds. The deduction discipline, commit in writing, reveal at once, log errors by type, is what the flight trains, and it works with any drink.",
};

// ─────────────────────────────── COURSE ───────────────────────────────

export const BVC_SOMMELIER_COFFEE_COURSE: AuthoredCourse = {
  title: "BVC Taster: Coffee",
  description:
    "Learn to taste coffee to a standard and brew it repeatably. Cup to the Specialty Coffee Association's 2024 standard, describe a coffee before you judge it, and read the old 100-point form as history. Learn what acidity, sweetness, bitterness and astringency are in a cup, what the two commercial species and a few named varieties are, what altitude, processing and roasting do and what the studies leave open, how strength and extraction differ and what each tastes like, what water and storage change, what a bag's origin name and certification legally promise, and which defects are worth recognizing. Then call four coffees blind. The sequel to Better Vice Club Season 1, Episode 1, which tells coffee's history and price story, and built on How to Taste Anything. Eight flights with price bands and an alternate for each, lower in caffeine or free of it. Not affiliated with, and not exam preparation for, any certifying body.",
  lessons: [
    // ══════════════ MODULE 1 · BEFORE YOU BREW ══════════════
    {
      slug: "coffee-how-this-works",
      title: "1 · What this course is, and what it refuses to be",
      section: "Module 1 · Before you brew",
      objectives: [
        { text: "Say what this course teaches, and name the four things it refuses to be." },
        { text: "Name who issues the Q Grader license, and the plain word for the skill that nobody owns." },
        { text: "State the FDA's caffeine figures that set this course's spit-and-alternate rule." },
      ],
      successCriteria: ["You can answer the Module 1 quiz's questions on the course's limits, the Q Grader license and caffeine."],
      body: `**This course is the tasting half of coffee.** [Episode 1 of Better Vice Club](${BVC_01}) tells coffee's history and its price story. This course is about tasting coffee, brewing it, and buying it with your eyes open. It is built on [How to Taste Anything](${HTTA}), the method course under every BVC Taster, and it links back there rather than teaching the same physiology twice.

## What you will be able to do

- Run a cupping to the Specialty Coffee Association's 2024 standard, scaled to a kitchen.
- Describe a coffee first and judge it second, the order the SCA's current forms use.
- Taste a brew and say whether to change its strength or its extraction, and which lever does which.
- Tell a roast decision apart from a bean, and a process apart from an origin.
- Read a bag: what its origin name legally promises, and what a certification does.
- Sit in front of four unlabeled cups and call roast, process and rough origin from evidence.

## What it refuses to be

- **Not a credential.** Finishing it lets you call yourself nothing new.
- **Not exam preparation.** It names real programs so you know they exist. None of them is affiliated with this course, and none has reviewed or endorsed it.
- **Not health advice.** Caffeine figures come from the U.S. Food and Drug Administration, and the course makes no claim that coffee is good or bad for you.
- **Not a shopping list.** No roaster, cafe or brand is named. Lots sell out in weeks, and a list of favorites would read like advertising.

## The real titles, and who owns them

| Trade | The title | What its owner says |
| --- | --- | --- |
| Coffee | **Q Grader** | A license "Issued by the Specialty Coffee Association (SCA)", renewable every three years (Specialty Coffee Association, n.d.-b) |
| Beer | **Certified Cicerone®** | The program's own rule: "It is not appropriate to refer to an individual simply as a 'cicerone.'" (Cicerone Certification Program, n.d.) |
| Sake | **Kikisake-shi** | "the first professional certification in Japan dedicated to sake", awarded by the Sake Service Institute (Sake Service Institute International, n.d.) |

**The plain word underneath the coffee title is *cupper*.** The SCA's own standard uses it for the person at the table (Specialty Coffee Association, 2024), and nobody owns it. This course is called a Taster course for the same reason: it is a plain word for what you are doing.

## How the flights work

Eight flights. Each lists what to buy, a price band, what to accept instead, a numbered procedure, and a line telling you when you have got it. **The price bands are this course's own estimates of US retail prices in December 2026**, not quotes from any store, and they will drift. Several flights reuse bags from earlier ones, so the real total is lower than the sum.

Every flight ends with an alternate: lower in caffeine, or with none at all. Decaf still lets you taste process, roast, grind, water and freshness, and where a flight needs something decaf cannot give, its alternate uses a caffeine-free tea or a food instead.

${COFFEE_METHOD_NOTE}

:::reveal Who issues the Q Grader license today, according to the issuer's own page? ||| The Specialty Coffee Association: "Issued by the Specialty Coffee Association (SCA)", renewable every three years. The plain word for the skill is cupper, and nobody owns it.

:::reveal How much caffeine does the FDA say decaf coffee typically has? ||| 2 to 15 milligrams in an 8-fluid-ounce cup. That is why each flight's alternate says lower in caffeine, or none, rather than caffeine free.

## Sources
- ${SCA_QGRADER} Locator: the page's opening section. [Found with AI]
- ${CICERONE} Locator: the page's first section. [Found with AI]
- ${SSI} Locator: the home page's introduction. [Found with AI]
- ${SCA_102} Locator: p. 10, liquoring (slurp and eject). [Found with AI]
- ${FDA_CAFFEINE} Locator: the paragraph on the 400 mg level and the paragraph on decaf. [Found with AI]`,
    },
    {
      slug: "coffee-acidity-is-not-a-defect",
      title: "2 · Acidity, dark roast, espresso and freshness: four things to relearn",
      section: "Module 1 · Before you brew",
      objectives: [
        { text: "Define acidity as the SCA's 2024 standard does, and say how it differs from a sour brewing fault." },
        { text: "Explain why a dark roast is not higher in caffeine, and what roasting does change." },
        { text: "Say what espresso is, and why the freshest bag is not automatically the best one." },
      ],
      successCriteria: ["You can correct each of the four beliefs in one sentence, naming the source."],
      recallContent: [
        {
          prompt: "This course names four things it refuses to be. Name them.",
          answer:
            "Not a credential, not exam preparation (no program is affiliated with it), not health advice (caffeine figures come from the FDA), and not a shopping list (no roaster or brand is named).",
        },
      ],
      body: `Four beliefs get in the way of tasting coffee. Each is worth correcting with a source before you cup anything.

## 1. Acidity is a taste the trade judges, not a fault

The SCA's 2024 standard defines acidity as "the perception of sour taste provoked by the brew, which may vary in intensity and character" (Specialty Coffee Association, 2024, p. 8). So acidity *is* sourness, and the skill is judging how much of it there is and what it is like. The older SCAA protocol put it this way: acidity is "often described as 'brightness' when favorable or 'sour' when unfavorable", and at its best it "contributes to a coffee's liveliness, sweetness, and fresh-fruit character" (Specialty Coffee Association of America, 2015a, pp. 7 to 8).

Two facts keep this honest:

- **Roast changes it.** A 2023 study found "a clear correlation between the roast level and perceived acidity"; citric and malic acid fell as roasts got darker, while acetic, lactic and phosphoric acid rose (Rune et al., 2023).
- **Brewing changes it.** A brewing study reports earlier experiments in which a strong brew with low extraction tasted more sour (Liang et al., 2021). Module 4 shows you how to tell that kind of sour from the coffee's own acidity.

The same study's experts could not pick out any single acid spiked into a brewed coffee (Rune et al., 2023). Acidity is something you judge in the whole cup.

## 2. Dark roast is not higher in caffeine

"Caffeine is an alkaloid that is thermally stable," and most studies in a 2021 review found no significant difference in caffeine between roast degrees; a few found less after roasting (Olechno et al., 2021, §2.5). What people call strength in a dark roast is the roast's own taste: a review of coffee flavor studies reports dark roasts higher than medium in smoky, ashy, roasted, acrid and bitter notes (Seninde & Chambers, 2020, §6.4). There is nothing wrong with wanting that. There is something wrong with a shop implying you get more caffeine for it.

## 3. Espresso is a brewing method, not a bean

In espresso, hot water is forced through a packed bed of finely ground coffee under pressure: 9 to 10 bar, in the description that opens a 2020 study of the method (Cameron et al., 2020, p. 631). That describes how it is brewed, not what is brewed. "Espresso roast" on a bag is the roaster's suggestion for that method.

## 4. Freshness has a floor as well as a ceiling

Roasted coffee keeps releasing the carbon dioxide made during roasting: in one study, for about a month in whole beans (Smrke et al., 2022). Even the SCA's cupping standard rests its samples: "Coffee should rest for 8 to 24 hours after roasting" before they are cupped (Specialty Coffee Association, 2024, p. 9). So a roast date is information, not a countdown, and Flight 6 lets you taste both ends.

:::reveal Someone avoids light roasts because they find them too acidic and drinks dark roast because it is stronger. What would you tell them, with sources? ||| Acidity is a sour taste judged for amount and character, and lighter roasts keep more citric and malic acid (Rune et al., 2023), so that part may be a real preference. If the brew is harshly sour, the brewing may be at fault too. And dark roast is not higher in caffeine: caffeine is thermally stable, and most studies find no clear difference by roast (Olechno et al., 2021). What they call strength is the roast's own smoky, bitter taste.

## Sources
- ${SCA_102} Locator: p. 8 (attribute definitions); p. 9 (rest after roasting). [Found with AI]
- ${SCAA_CUPPING_2015} Locator: pp. 7 to 8, Acidity. [Found with AI]
- ${RUNE_2023} Locator: abstract and highlights. [Found with AI]
- ${LIANG_2021} Locator: Introduction. [Found with AI]
- ${OLECHNO_2021} Locator: section 2.5, "The Impact of Roasting". [Found with AI]
- ${SENINDE_2020} Locator: section 6.4, "Impact of Roasting". [Found with AI]
- ${CAMERON_2020} Locator: p. 631, the article's opening. [Found with AI]
- ${SMRKE_2022} Locator: Introduction (degassing) and abstract. [Found with AI]`,
    },
    {
      slug: "coffee-your-palate-is-trainable",
      title: "3 · Your palate: a recap, and the calibration set",
      section: "Module 1 · Before you brew",
      objectives: [
        { text: "Say what the SCA's standard means by flavor and by astringency, and why cuppers slurp." },
        { text: "Use a broad-to-specific flavor list from the inside out." },
        { text: "Run Flight 0 and tell bitterness from astringency out loud." },
      ],
      successCriteria: ["You can run Flight 0 and describe each of its four components in your own words."],
      body: `How taste and smell work is taught once, in How to Taste Anything, for every Taster. Here is the short version, with the coffee standard's own words beside it. Follow the links for the evidence.

## The recap

- **Flavor is mostly smell.** The tongue reports a short list of tastes; the rest of what you call flavor is smell arriving from the back of the mouth. The SCA's standard defines flavor the same way: the brew's taste plus "the brew's retronasal olfactory component" (Specialty Coffee Association, 2024, p. 8). [Taste, smell twice, and touch](${HTTA_LESSON("taste-smell-twice")}).
- **There is no tongue map.** Every taste is sensed across the tongue. [The tongue map](${HTTA_LESSON("taste-the-tongue-map")}).
- **Touch is part of it.** The standard files "astringency (mouth-drying property)" under mouthfeel, not under taste (Specialty Coffee Association, 2024, p. 8). Astringency is a feeling; bitterness is a taste.
- **Calibrate before you judge.** Tasting known samples first gives your words fixed points. [The calibration set](${HTTA_LESSON("taste-calibration-set")}).

## Why cuppers slurp

The standard has the cupper aspirate the coffee from a spoon "in such a way as to cover as much area as possible, especially the tongue and upper palate" (Specialty Coffee Association, 2024, p. 10). Spreading it over the whole mouth reaches every taste and carries aroma up the back of the throat to the nose. It is loud because it works.

## Use a flavor list from the inside out

The SCA's descriptive form lists flavors from broad to specific: *Fruity*, then *Berry*, *Dried Fruit* or *Citrus Fruit*; *Roasted*, then *Cereal*, *Burnt* or *Tobacco*; and so on (Specialty Coffee Association, 2024-2025, p. 2). Coffee's flavor wheel has the same shape. Use either from the INSIDE OUT: commit to a broad group you are sure of, then move outward only as far as your nose honestly takes you. Why vocabularies are built that way is [How to Taste Anything, lesson 8](${HTTA_LESSON("taste-vocabularies-and-wheels")}).

## Rules for every flight

1. **Describe before you judge.** The SCA's current forms do it in that order (lesson 6).
2. **Taste side by side.** One coffee alone teaches little. Two show the difference.
3. **Hold everything else still.** The standard calls for cups of "identical volume, dimensions, and material of manufacture" (Specialty Coffee Association, 2024, p. 9). Same grind, ratio, water and timing, so the only variable is the one you are testing.
4. **Write before you speak.** In a group, the first voice sets everyone's note. [A fair tasting](${HTTA_LESSON("taste-a-fair-tasting")}) explains why.
5. **Taste again as it cools.** The standard liquors at least three times as the cup cools (lesson 5).

Now run Flight 0. It needs no coffee, and every later flight leans on it.

${flightCard(FLIGHT_0, ALT)}

:::reveal Why does slurping from a cupping spoon change what you perceive? ||| It spreads the coffee over as much of the mouth as possible, especially the tongue and upper palate, and carries aroma up the back of the throat to the nose. Most of what people call flavor arrives by that route, so the slurp delivers most of the information.

## Sources
- ${SCA_102} Locator: p. 8 (flavor, mouthfeel); p. 9 (identical vessels); p. 10 (aspirating). [Found with AI]
- ${SCA_CVA_FORMS} Locator: p. 2, descriptive assessment (flavor groups). [Found with AI]`,
    },
    {
      slug: "coffee-quiz-1",
      title: "4 · Knowledge check: before you brew",
      section: "Module 1 · Before you brew",
      objectives: [{ text: "Check that you can state the course's limits and correct the four beliefs from lesson 2." }],
      successCriteria: ["Seven of ten correct."],
      quiz: {
        passingScore: 70,
        shuffleOptions: true,
        questions: [
          {
            prompt: "What does acidity mean in coffee tasting?",
            options: [
              "The sour taste of the brew's acids, judged for amount and character",
              "A defect caused by under-roasting the beans before they are ground",
              "The sourness produced when a brew is left standing on a hot plate",
              "The measurable pH of the finished cup once it has cooled fully",
            ],
            correctIndex: 0,
            explanation:
              "The SCA's 2024 standard defines acidity as the perception of sour taste provoked by the brew, varying in intensity and character. The older protocol called it brightness when favorable and sour when not. It is judged by taste, not measured as pH.",
            sourceLessonSlug: "coffee-acidity-is-not-a-defect",
          },
          {
            prompt: "Is a dark roast stronger in caffeine than a light roast?",
            options: [
              "Yes, roasting concentrates caffeine substantially in the bean",
              "No: caffeine is heat-stable, and studies mostly find no difference",
              "Yes, but only when the beans are ground finer than filter grind",
              "No, because roasting destroys all the caffeine in the bean",
            ],
            correctIndex: 1,
            explanation:
              "A 2021 review calls caffeine thermally stable, and most of the studies it compared found no significant difference by roast degree. What people call strength in a dark roast is its smoky, ashy, bitter roast taste.",
            sourceLessonSlug: "coffee-acidity-is-not-a-defect",
          },
          {
            prompt: "What is espresso?",
            options: [
              "A species of coffee plant grown mainly in Brazil and Vietnam",
              "A specific dark roast level defined by the Specialty Coffee Association",
              "A brewing method: hot water forced through fine grounds under pressure",
              "A blend that must contain at least some Robusta to brew at all",
            ],
            correctIndex: 2,
            explanation:
              "Espresso forces hot water through a packed bed of fine grounds at about 9 to 10 bar. It names how coffee is brewed. Espresso roast on a bag is the roaster's suggestion for that method, not a species or a standard.",
            sourceLessonSlug: "coffee-acidity-is-not-a-defect",
          },
          {
            prompt: "Why do cuppers slurp coffee loudly from a spoon?",
            options: [
              "It cools the coffee quickly to the correct assessment temperature",
              "It spreads the brew over the palate and carries aroma to the nose",
              "It removes suspended grounds before they reach the palate",
              "It lets the cupper swallow the whole sample in a single sip",
            ],
            correctIndex: 1,
            explanation:
              "The SCA's standard has cuppers aspirate the coffee to cover as much of the tongue and upper palate as possible. Most of flavor is smell arriving from the back of the mouth, and the slurp sends more of it there. Cuppers spit, not swallow, to limit caffeine.",
            sourceLessonSlug: "coffee-your-palate-is-trainable",
          },
          {
            prompt: "How does the course tell you to use the coffee flavour wheel?",
            options: [
              "From the outside in, starting with the most specific descriptor available",
              "By selecting exactly three descriptors from the outer rim every time",
              "By matching your note to the descriptor another taster used first",
              "From the inside out, as far outward as your nose honestly goes",
            ],
            correctIndex: 3,
            explanation:
              "Committing to a broad group you are sure of, such as fruity, and then narrowing keeps a note honest. Reaching straight for a specific descriptor produces notes that impress people and teach the taster nothing. The SCA's descriptive form runs broad to specific too.",
            sourceLessonSlug: "coffee-your-palate-is-trainable",
          },
          {
            prompt: "What does the course say about freshness having a floor as well as a ceiling?",
            options: [
              "Coffee is undrinkable until it has rested for at least one month",
              "Fresh coffee is still degassing, and even cuppers rest it first",
              "Coffee tastes identical for the first six months after roasting",
              "Freshness matters only for espresso and never for filter brewing",
            ],
            correctIndex: 1,
            explanation:
              "Whole beans give off carbon dioxide for about a month after roasting, and the SCA's standard rests cupping samples 8 to 24 hours before tasting. So the morning after roasting is not automatically the best day, and a roast date is information rather than a countdown.",
            sourceLessonSlug: "coffee-acidity-is-not-a-defect",
          },
          {
            prompt: "Why does the course insist on identical cups, grind, ratio and water across a flight?",
            options: [
              "Cupping scores are invalid unless the equipment is certified",
              "Identical equipment is required to calculate an extraction yield",
              "So the one variable that changes is the one being tested",
              "Because coffee absorbs flavor from differently shaped ceramics",
            ],
            correctIndex: 2,
            explanation:
              "A flight is an experiment with one variable. The SCA's standard asks for cups of identical volume, dimensions and material for the same reason: letting anything else drift adds a difference you will taste and wrongly credit to the coffee.",
            sourceLessonSlug: "coffee-your-palate-is-trainable",
          },
          {
            prompt: "What does this course explicitly refuse to claim about itself?",
            options: [
              "That an ordinary drinker can learn to cup coffee reliably",
              "That comparative tasting beats tasting a single coffee alone",
              "That a coffee should be described before it is judged",
              "That a certifying body endorses it or that it is exam preparation",
            ],
            correctIndex: 3,
            explanation:
              "Lesson 1 says no program is affiliated with the course or has reviewed it, and that it prepares no one for an exam. The other three are things the course teaches.",
            sourceLessonSlug: "coffee-how-this-works",
          },
          {
            prompt: "Why does the course name no roasters?",
            options: [
              "Named favorites would go stale in weeks and read as advertising",
              "Roasters legally prohibit being named in educational material",
              "Specialty roasters all produce indistinguishable coffee anyway",
              "The flights are designed to use only supermarket coffee",
            ],
            correctIndex: 0,
            explanation:
              "Lots sell out within weeks and roasters change, so a named list would date fast and read as endorsement. The flights ask for categories instead, and one flight uses a supermarket bag on purpose, as a control.",
            sourceLessonSlug: "coffee-how-this-works",
          },
          {
            prompt: "Who issues the Q Grader license, according to the issuer's own page?",
            options: [
              "The Specialty Coffee Association",
              "The International Coffee Organization, the treaty body of exporting countries",
              "World Coffee Research, through its catalog of Arabica varieties",
              "Every coffee-growing country's own national coffee board",
            ],
            correctIndex: 0,
            explanation:
              "The SCA's Q Grader page says the license is issued by the Specialty Coffee Association and renewed every three years. The plain word for the skill, cupper, belongs to nobody.",
            sourceLessonSlug: "coffee-how-this-works",
          },
          {
            prompt: "How much caffeine does the FDA say an 8-fluid-ounce cup of decaf coffee typically has?",
            options: [
              "None at all, which is what the word decaf promises",
              "2 to 15 milligrams",
              "About the same as regular coffee, since only the flavor is changed",
              "Exactly 400 milligrams, the FDA's daily level for most healthy adults",
            ],
            correctIndex: 1,
            explanation:
              "The FDA says decaf typically has 2 to 15 milligrams in an 8-fluid-ounce cup. 400 milligrams is its figure for a whole day for most healthy adults, not a cup. That is why each alternate says lower in caffeine, or none.",
            sourceLessonSlug: "coffee-how-this-works",
          },
        ],
      },
    },

    // ══════════════ MODULE 2 · THE CUP ══════════════
    {
      slug: "coffee-the-cupping-protocol",
      title: "5 · The cupping protocol",
      section: "Module 2 · The cup",
      objectives: [
        { text: "Run the steps of a cupping in order, with the SCA's 2024 numbers for each." },
        { text: "Name the four forms of the SCA's Coffee Value Assessment and what each records." },
        { text: "Explain why a cupping uses five cups of each coffee." },
      ],
      successCriteria: ["You can list the cupping sequence from memory, with the crust time and the liquoring temperature."],
      recallContent: [
        {
          prompt: "Name the four components isolated in Flight 0, and say which two people most often confuse.",
          answer:
            "Sourness, bitterness, sweetness and body. The pair people confuse is bitterness and astringency: bitterness is a taste, astringency is the mouth-drying feel, and the long-steeped tea in Flight 0 delivers both at once so you can pull them apart.",
        },
      ],
      body: `Cupping is how the coffee trade compares coffees without a brewing method in the way. Every cup is made the same way, so a difference you taste belongs to the coffee.

## The standard in use today

The current method is the SCA's **Coffee Value Assessment** (CVA). Its sample preparation and tasting steps are set out in **SCA Standard 102-2024**, which supersedes the older standards, including the "SCA Cupping Protocol (2004 and any later editions)" (Specialty Coffee Association, 2024, p. 5). The CVA records a coffee on four forms, so that no single score stands for it (Specialty Coffee Association, n.d.-a; 2024-2025):

| Form | What it records |
| --- | --- |
| **Physical** | The green coffee itself: defects counted in a 350 g sample, by category |
| **Descriptive** | What is in the cup and how intense it is: fragrance, aroma, flavor, aftertaste, acidity, sweetness, mouthfeel, and two main tastes |
| **Affective** | Your impression of quality, from 1 ("Extremely low") to 9 ("Extremely high"), plus counts of non-uniform and defective cups |
| **Extrinsic** | What the bag and the paperwork say: origin, variety, process, certifications, price paid at the farm gate |

## The sequence, with the standard's numbers

| Step | What the standard says (Specialty Coffee Association, 2024, pp. 9 to 11) |
| --- | --- |
| **Sample** | Roasted for cupping, then rested 8 to 24 hours |
| **Dose** | 8.25 g of coffee per 150 mL of water (±0.2 g), in cups of 200 to 350 mL, all identical |
| **Grind** | Each cup ground separately, 70 to 75 percent passing a 20-mesh sieve: "slightly coarser than typically used for paper filter drip brewing" |
| **Fragrance** | Smell the dry grounds "as soon as it is practical" after grinding |
| **Pour** | Water at 93 ± 3°C, poured to the rim |
| **Crust** | Left unbroken for 3 to 5 minutes. Smell the aroma above it |
| **Break** | Stir the crust about three times, nose over the cup, and smell the aroma it releases. Spoons are rinsed in hot water between cups |
| **Skim** | Lift off the grounds and foam with one or two spoons |
| **Liquor** | Once the cup cools to about 70°C, slurp from a spoon and spit, "to avoid swallowing too much caffeine" |
| **Repeat** | At least three rounds as the coffee cools |

A session holds up to six coffees. The older SCAA protocol used the same 93°C water and the same 3 to 5 minute crust (Specialty Coffee Association of America, 2015a, pp. 4 to 5), so a "four-minute steep in water just off the boil" was never the standard.

## Why five cups of each coffee

For the affective assessment, each coffee is brewed in five cups "so that uniformity can be evaluated consistently" (Specialty Coffee Association, 2024, p. 11). Uniformity is counted as "number of non-uniform cups", an indicator of "the coffee lot's homogeneity" (p. 8). One bad bean can spoil one cup without saying anything about the lot; five cups let you tell an unlucky cup from a flawed coffee.

## The two forms before it, as history

Before the CVA, the trade scored coffee on a 100-point form; the SCAA's 2015 edition lists eleven attributes: "Fragrance/Aroma, Flavor, Aftertaste, Acidity, Body, Balance, Uniformity, Clean Cup, Sweetness, Defects, and Overall" (Specialty Coffee Association of America, 2015a, p. 5). Two of its definitions are still useful words:

- **Clean cup:** "a lack of interfering negative impressions from first ingestion to final aftertaste, a 'transparency' of cup" (pp. 8 to 9).
- **Uniformity:** consistency across the cups, scored in full "if all 5 cups are the same" (p. 9).

On that form, 80 to 84.99 points was "Very Good" and the floor of specialty; below 80 was "Not Specialty" (p. 10). The SCA's own 2021 white paper lists "above 80 points on a 100 point scale" among definitions of specialty that "generally failed", and defines specialty by its distinctive attributes instead (Giuliano et al., 2021, pp. 2 and 10). You will still see 80-point scores quoted on bags. Read them as the old form's verdict.

## Sources
- ${SCA_102} Locator: p. 5 (scope; standards superseded); p. 8 (uniformity); pp. 9 to 11 (preparation and tasting). [Found with AI]
- ${SCA_CVA_FORMS} Locator: pp. 1 to 4, one form per page. [Found with AI]
- ${SCA_CVA_PAGE} Locator: the page's opening section. [Found with AI]
- ${SCAA_CUPPING_2015} Locator: pp. 4 to 5 (preparation); pp. 8 to 9 (clean cup, uniformity); p. 10 (final scoring). [Found with AI]
- ${GIULIANO_2021} Locator: p. 2 (earlier definitions); p. 10 (the proposed definition). [Found with AI]`,
    },
    {
      slug: "coffee-scoring-the-cup",
      title: "6 · Describing and judging a cup, and telling bitter from astringent",
      section: "Module 2 · The cup",
      objectives: [
        { text: "Fill in the descriptive form's sections before giving a 1-to-9 impression of quality." },
        { text: "Tell bitterness from astringency, and name compounds the sources link to each." },
        { text: "Explain how a cup can taste sweet when little sugar is left in it." },
      ],
      successCriteria: ["You can describe a cup on the descriptive form's sections and defend each mark by pointing at a sensation."],
      body: `The CVA splits what older forms did in one pass: first you **describe** the coffee, then you **judge** it. Keeping the two apart is the habit that stops a tasting note from turning into sales copy.

## The descriptive form, section by section

| Section | What the standard means (Specialty Coffee Association, 2024, pp. 8 and 10) |
| --- | --- |
| **Fragrance** | The smell of the dry grounds |
| **Aroma** | The smell of the brew, right after brewing and while the crust is broken |
| **Flavor** | Taste plus "the brew's retronasal olfactory component" |
| **Aftertaste** | What stays after the coffee is gone, including "a length in time" |
| **Acidity** | "gustative perceptions structured around the brew's sourness" |
| **Sweetness** | Sweetness perceived by taste or by smell: "gustatory or retronasal" |
| **Mouthfeel** | The feel of the brew, including "astringency (mouth-drying property)" |

For each, the descriptive form gives an intensity scale and boxes to tick: flavor groups from broad to specific, mouthfeel boxes (*Metallic*, *Rough*, *Oily*, *Smooth*, *Mouth-Drying*), and a box for the **two main tastes** you notice among salty, sour, sweet, bitter and umami (Specialty Coffee Association, 2024-2025, p. 2).

## Then the judgment

The affective form asks for an **impression of quality** for each section, from 1 ("Extremely low") through 5 ("Neither high nor low") to 9 ("Extremely high"), plus the count of non-uniform and defective cups out of five (Specialty Coffee Association, 2024-2025, p. 3). Its overall section includes "balance and personal preference" (Specialty Coffee Association, 2024, p. 8). The old SCAA form defined balance as "how well the Flavor, Aftertaste, Acidity, and Body fit together" (Specialty Coffee Association of America, 2015a, p. 6), which is still a good question to ask.

So a coffee can be very intense in acidity and still get a low impression of quality, and a gentle coffee can get a high one. The SCAA protocol said the same of two famous origins: a Kenya expected high in acidity and a Sumatra expected low "can receive equally high preference scores although their intensity rankings will be quite different" (Specialty Coffee Association of America, 2015a, p. 8).

## Bitter is a taste; astringent is a feeling

| | Bitterness | Astringency |
| --- | --- | --- |
| **What it is** | A taste, one of the five main tastes on the form | A mouth-drying feel, filed under mouthfeel |
| **Where you notice it** | On the tongue, while the coffee is in your mouth | Across gums and cheeks, often after you spit |
| **Compounds the sources name** | Caffeine is bitter; chlorogenic acids contribute "to the bitter taste, acidity, and astringent flavor" (Seninde & Chambers, 2020, §1.3) | Chlorogenic acids again; immature beans in one study gave "a more bitter and astringent flavor profile" (§4.1) |

Chlorogenic acids fall to "about 50% at the medium roast level and to small quantities at the dark roast level" (§1.3), yet dark roasts taste more bitter: the review reports them higher in smoky, ashy, acrid and bitter notes (§6.4). Bitterness in a cup has more than one source, which is why you describe it first and explain it later.

## Sweetness without much sugar

Roasting uses up most of a bean's sugar: "The sugar content decreased with an increasing roast degree" (Rune et al., 2023). Yet coffee can taste sweet. The SCA's own definition explains how: sweetness can be "gustatory or retronasal" (Specialty Coffee Association, 2024, p. 8), so part of what you call sweet arrives as smell. When you mark sweetness, you are marking a perception, not a sugar content.

:::reveal A cup leaves your gums dry and rough after you spit. Which section of the descriptive form does that go in, and which main taste does it NOT belong to? ||| Mouthfeel: the standard files astringency, the mouth-drying property, there, and the form has a Mouth-Drying box. It is not bitterness, which is a taste on the tongue.

## Sources
- ${SCA_102} Locator: p. 8 (attribute definitions); p. 10 (acidity, aftertaste). [Found with AI]
- ${SCA_CVA_FORMS} Locator: p. 2 (descriptive); p. 3 (affective). [Found with AI]
- ${SCAA_CUPPING_2015} Locator: p. 6 (balance); pp. 7 to 8 (acidity, Kenya and Sumatra). [Found with AI]
- ${SENINDE_2020} Locator: §1.3 (chlorogenic acids, caffeine); §4.1 (immature beans); §6.4 (roasting). [Found with AI]
- ${RUNE_2023} Locator: abstract. [Found with AI]`,
    },
    {
      slug: "coffee-first-cupping",
      title: "7 · Your first cupping",
      section: "Module 2 · The cup",
      objectives: [
        { text: "Scale the SCA's cupping dose to the cups you own, and run the protocol at home." },
        { text: "Write a descriptive note on each coffee before giving it an impression of quality." },
      ],
      successCriteria: ["You can complete Flight 1 and name one difference between the washed and the natural coffee from your notes."],
      body: `Everything in this module is now something you do rather than read. Three coffees, one protocol, and a deliberately unfair control.

## Scale the dose to your cups

The standard's ratio is 8.25 g of coffee per 150 mL of water (Specialty Coffee Association, 2024, p. 9). Your cups will not hold exactly 150 mL, so scale it:

| Your cup holds | Coffee |
| --- | --- |
| 150 mL | 8.25 g |
| 200 mL | 11 g |
| 250 mL | 13.75 g, call it 14 g |
| 300 mL | 16.5 g |

Weigh the water once by filling a cup to the rim on a kitchen scale: the standard works at "a density of 1 g/mL water", so grams of water are milliliters. Use the same cups all session.

## Why the cheap bag is there

The supermarket blend with no roast date is a **control**. Without something flat beside them, "clean" and "fruity" are words rather than sensations. It is also a fair test: if the cheap bag holds up for you, that is a useful result and it saves you money.

${flightCard(FLIGHT_1, ALT)}

:::reveal Your cups hold 250 mL. How much coffee goes in each, at the SCA's cupping ratio? ||| About 13.75 g, since the ratio is 8.25 g per 150 mL. Call it 14 g, and keep it the same for every cup.

## Sources
- ${SCA_102} Locator: pp. 9 to 11 (preparation, ratio, grind, water, crust, liquoring). [Found with AI]`,
    },
    {
      slug: "coffee-quiz-2",
      title: "8 · Knowledge check: the cup",
      section: "Module 2 · The cup",
      objectives: [{ text: "Check that you can run the cupping sequence and use the descriptive and affective forms correctly." }],
      successCriteria: ["Seven of ten correct in an attempt."],
      quiz: {
        passingScore: 70,
        shuffleOptions: true,
        questionsPerAttempt: 10,
        questions: [
          {
            prompt: "What is the purpose of breaking the crust during a cupping?",
            options: [
              "It stops the grounds from over-extracting into the water below",
              "It releases the aroma held under the crust, to smell as it rises",
              "It cools the cup to the temperature required for accurate scoring",
              "It separates the defective beans so they can be removed by hand",
            ],
            correctIndex: 1,
            explanation:
              "The crust is left unbroken for 3 to 5 minutes. Stirring it about three times with your nose over the cup releases the aroma underneath. Cooling to about 70°C comes later, before you taste.",
            sourceLessonSlug: "coffee-the-cupping-protocol",
          },
          {
            prompt: "What score defines specialty coffee on the classic SCA cupping form?",
            options: [
              "70 or above out of one hundred",
              "75 or above out of one hundred",
              "80 or above out of one hundred",
              "90 or above out of one hundred",
            ],
            correctIndex: 2,
            explanation:
              "On the old 100-point SCAA form, 80 to 84.99 was Very Good and the specialty floor. The SCA's 2021 white paper lists that definition among those that generally failed, and the current CVA does not rest on a single score.",
            sourceLessonSlug: "coffee-the-cupping-protocol",
          },
          {
            prompt: "What does clean cup actually measure?",
            options: [
              "No interfering negative impressions, from first sip to aftertaste",
              "How pleasant the coffee tastes to the majority of a tasting panel",
              "Whether the cupping vessels were sterilized before the session",
              "The clarity of the liquid once the grounds have fully settled",
            ],
            correctIndex: 0,
            explanation:
              "The old SCAA form defined clean cup as a lack of interfering negative impressions from first ingestion to final aftertaste, a transparency of cup. It is not the same as tasty, and it has nothing to do with how clear the liquid looks.",
            sourceLessonSlug: "coffee-the-cupping-protocol",
          },
          {
            prompt: "How do you distinguish bitterness from astringency?",
            options: [
              "Bitterness is felt on the gums, astringency across the back of the tongue",
              "Bitterness appears only when hot, astringency only once the cup is cold",
              "Bitterness is a taste on the tongue; astringency is a drying feel in the mouth",
              "Bitterness comes from the water, astringency comes from the beans",
            ],
            correctIndex: 2,
            explanation:
              "Bitterness is one of the five main tastes on the descriptive form. The SCA's standard files astringency, the mouth-drying property, under mouthfeel. You notice it across gums and cheeks, often after you spit.",
            sourceLessonSlug: "coffee-scoring-the-cup",
          },
          {
            prompt: "What does uniformity compare in a cupping?",
            options: [
              "Five cups of one coffee, counting any that taste different from the rest",
              "The current lot against the same farm's crop from the previous year",
              "Each coffee on the table against the highest scoring one present",
              "The dry fragrance against the aroma released at the crust break",
            ],
            correctIndex: 0,
            explanation:
              "The 2024 standard brews five cups of each coffee and records the number of non-uniform cups, an indicator of the lot's homogeneity. One bad bean can spoil one cup without saying anything about the lot.",
            sourceLessonSlug: "coffee-the-cupping-protocol",
          },
          {
            prompt: "Coffee reads as sweet even though little measurable sugar survives roasting. Why does that matter?",
            options: [
              "Because sweetness proves sugar was added at origin",
              "Because sweetness can be perceived through smell as well as taste",
              "Because sweetness only appears in coffees scoring above ninety points",
              "Because sweetness must be corrected for before any other attribute is scored",
            ],
            correctIndex: 1,
            explanation:
              "Roasting uses up most of the sugar, yet the SCA's standard defines sweetness as gustatory or retronasal. Part of the sweetness you mark arrives as smell, so you are marking a perception, not a sugar content.",
            sourceLessonSlug: "coffee-scoring-the-cup",
          },
          {
            prompt: "Why does the course tell you to taste each cup again at ten and twenty minutes?",
            options: [
              "Scores are only valid once the coffee reaches room temperature",
              "The caffeine content changes measurably as the cup sits and cools",
              "It allows the grounds to settle enough for an accurate body score",
              "The standard tastes in rounds as the cup cools",
            ],
            correctIndex: 3,
            explanation:
              "The SCA's standard liquors at least three times as the coffee cools from about 70°C, and the older protocol scored preference two or three times for the same reason. Caffeine does not change as a cup cools.",
            sourceLessonSlug: "coffee-the-cupping-protocol",
          },
          {
            prompt: "What is the stated reason the first cupping includes a cheap bag with no roast date?",
            options: [
              "It is a control, so the other coffees have something flat beside them",
              "It is required by the cupping protocol as a calibration standard",
              "It demonstrates that inexpensive coffee is always inferior",
              "It provides enough volume to fill the remaining cupping bowls",
            ],
            correctIndex: 0,
            explanation:
              "Without something flat beside them, clean and fruity are words rather than sensations. It is a fair test too: if the cheap bag holds up for you, that is a useful and money-saving result.",
            sourceLessonSlug: "coffee-first-cupping",
          },
          {
            prompt: "Why does the newer Coffee Value Assessment separate description from preference?",
            options: [
              "Because preference cannot be measured by any trained sensory panel",
              "Because describing and judging are different acts, and merging them produces marketing",
              "Because the older hundred-point form was found to be mathematically invalid",
              "Because buyers are legally barred from stating a preference for a lot",
            ],
            correctIndex: 1,
            explanation:
              "The CVA's descriptive form records what is in the cup and how intense it is; the affective form records your impression of quality. A coffee can be intense in acidity and still be judged low, which a single merged score hides.",
            sourceLessonSlug: "coffee-scoring-the-cup",
          },
          {
            prompt: "What is balance asking about in a cupping score?",
            options: [
              "How well flavor, aftertaste, acidity and body fit together",
              "Whether the coffee weighs the correct dose for the water volume",
              "Whether every cup of the sample scored within one point",
              "Whether acidity and caffeine content are proportionate",
            ],
            correctIndex: 0,
            explanation:
              "The old SCAA form defined balance in those words, and the CVA's overall section includes balance and personal preference. Comparing cups of one coffee is uniformity, a different attribute.",
            sourceLessonSlug: "coffee-scoring-the-cup",
          },
          {
            prompt: "In the SCA's 2024 cupping standard, how long is the crust left unbroken?",
            options: [
              "3 to 5 minutes",
              "30 seconds",
              "Exactly ten minutes, until the cup has cooled to about 70°C",
              "Until the first liquoring round has been completed and scored",
            ],
            correctIndex: 0,
            explanation:
              "SCA 102-2024 leaves the crust unbroken for 3 to 5 minutes, and the 2015 SCAA protocol said the same. The cup is tasted later, once it has cooled to about 70°C.",
            sourceLessonSlug: "coffee-the-cupping-protocol",
          },
          {
            prompt: "At about what temperature does the 2024 standard begin tasting the brew from the spoon?",
            options: [
              "Boiling, straight after the crust is broken",
              "About 70°C",
              "Room temperature, once the cup has fully cooled",
              "About 93°C, the same as the water poured onto the grounds",
            ],
            correctIndex: 1,
            explanation:
              "The standard cools the cup to about 70°C before liquoring, then tastes it at least three times as it cools. 93°C is the temperature of the water poured onto the grounds.",
            sourceLessonSlug: "coffee-the-cupping-protocol",
          },
          {
            prompt: "Why does the SCA's standard brew five cups of each coffee for the affective assessment?",
            options: [
              "So there is enough brew for every cupper at the table",
              "So that uniformity can be evaluated consistently across cups",
              "Because five cups are needed to dilute the coffee to the right strength",
              "So the coffee can be tasted at five different water temperatures",
            ],
            correctIndex: 1,
            explanation:
              "The standard says five cups are used so uniformity can be evaluated consistently. The affective form has five boxes each for non-uniform and defective cups.",
            sourceLessonSlug: "coffee-the-cupping-protocol",
          },
        ],
      },
    },

    // ══════════════ MODULE 3 · THE BEAN ══════════════
    {
      slug: "coffee-species-and-varieties",
      title: "9 · Two species, and the varieties worth knowing",
      section: "Module 3 · The bean",
      objectives: [
        { text: "Compare Arabica and Robusta on caffeine, temperature and taste, citing a study for each." },
        { text: "Explain why Arabica has so little genetic variation, and what breeders do about it." },
        { text: "Say what the variety catalog records about Gesha, SL28 and SL34, and what it does not." },
      ],
      successCriteria: ["You can fill in the species table from memory, with a source for each row."],
      recallContent: [
        {
          prompt: "Name the three smells a cupper notes before tasting anything, in order.",
          answer:
            "Fragrance from the dry grounds; aroma above the unbroken crust after water at about 93°C is poured to the rim; and aroma at the break, stirring the crust about three times after 3 to 5 minutes, nose over the cup.",
        },
      ],
      body: `Coffee is the seed of a fruit tree. Two species supply almost all of it.

:::figure https://res.cloudinary.com/devdash54321/image/upload/v1786418271/witus/courses/sommelier/bvc-taster-coffee/coffea-arabica-kohler-plate.jpg ||| A color botanical plate of a coffee branch, headed Rubiaceae and captioned Coffea arabica L. The branch carries long glossy dark green leaves in opposite pairs, clusters of white five-petaled flowers at the leaf joints, and oval fruits ripening from green to dark red. Along the lower edge are separate enlarged studies: a flower opened out, stamens, a cross-section of a fruit showing two seeds face to face, and two whole beans in side and grooved view. ||| Look at the bottom right of the plate: the fruit is cut open, and two seeds lie against each other, flat sides in. The plant is a fruit tree, and what you grind is its seed. ||| Köhler. Coffea arabica -Köhler.jpg. Public domain. Via Wikimedia Commons. https://commons.wikimedia.org/wiki/File:Coffea_arabica_-K%C3%B6hler.jpg

## The two species

| | Arabica (*Coffea arabica*) | Robusta (*Coffea canephora*) |
| --- | --- | --- |
| **Caffeine in green beans** | 0.9 to 1.5 percent of dry weight | 1.2 to 2.4 percent; "about 1.4 to 1.8 times" Arabica's, as most researchers find (Olechno et al., 2021, §1) |
| **Temperature** | Best at 18 to 21°C, tolerable to about 24°C, in a 2012 paper's summary of earlier work (Davis et al., 2012) | Can stand higher temperatures than Arabica (Bunn et al., 2015, p. 90) |
| **Wild home** | The highland forests of Ethiopia, at about 950 to 1,950 m (Davis et al., 2012) | |
| **Taste, in one study** | Higher in nutty, sweet aromatic, floral and fruity notes, sweet taste and balance | Higher in woody, smoky, ashy, burnt and bitter notes (a cold-brew comparison reported by Seninde & Chambers, 2020, §2) |

The altitude band in that table is for **wild** Arabica in Ethiopia, not for farmed coffee everywhere. Farms grow it wherever the climate suits, which is lesson 10's subject.

## Why Arabica is so uniform

Arabica is an allotetraploid: it carries two sets of chromosomes from two parent species, putatively *C. canephora* and *C. eugenioides*. A 2020 genome study traced it to "a single polyploidization event", which accounts for its "extremely low genetic variation" in wild and cultivated plants alike. The authors conclude that breeders need to bring in "new variability from the diploid progenitors", its parent species, because there is little to work with inside Arabica itself (Scalabrin et al., 2020).

## The varieties worth knowing by name

Within Arabica, a **variety** is a named line of plants. World Coffee Research keeps a public catalog of them. Three names turn up on bags often enough to know:

| Variety | What the catalog records |
| --- | --- |
| **Gesha** (the catalog lists it as Geisha (Panama)) | Collected in Ethiopia in the 1930s; rose to prominence in 2005 at the Best of Panama competition (World Coffee Research, n.d.-a) |
| **SL28** | "selected in 1935 from a single tree in a population called Tanganyika Drought Resistant", in Kenya (World Coffee Research, n.d.-b) |
| **SL34** | "originally selected in Kenya the late 1930s at the Scott Agricultural Laboratories" (World Coffee Research, n.d.-b) |

The catalog rates SL28 and SL34 "Exceptional" for quality potential at high altitude. **It gives no flavor note for either**, so this course gives none: a flavor promised by a variety name alone is a label claim, and lesson 19 is about reading those.

How much should variety drive what you buy? Process and roast change a cup in ways you will taste in Flights 2 and 3. Variety names are worth knowing mainly when a catalog or a competition has given one a record, as with the three above.

## Sources
- ${OLECHNO_2021} Locator: section 1, Introduction; section 2.1. [Found with AI]
- ${DAVIS_2012} Locator: Introduction, paragraphs 1 and 2. [Found with AI]
- ${BUNN_2015} Locator: section 1, p. 90. [Found with AI]
- ${SENINDE_2020} Locator: section 2, "Impact of Coffee Species". [Found with AI]
- ${SCALABRIN_2020} Locator: abstract. [Found with AI]
- ${WCR_GEISHA} Locator: the variety page's history section. [Found with AI]
- ${WCR_SL} Locator: each page's History section and quality rating. [Found with AI]`,
    },
    {
      slug: "coffee-altitude-and-place",
      title: "10 · Altitude, climate, and what place does to a cup",
      section: "Module 3 · The bean",
      objectives: [
        { text: "Explain why altitude matters to Arabica, through temperature." },
        { text: "Describe what two altitude studies found, and where they disagree." },
        { text: "Read an altitude grade such as Strictly Hard Bean, and say what a 2015 climate study projects." },
      ],
      successCriteria: ["You can explain, with sources, why a bag's altitude is evidence rather than a verdict."],
      body: `A bag's altitude is the most common "place" fact printed on it. Here is what that number can and cannot tell you.

## Altitude is a way to find the right temperature

Arabica grows best at 18 to 21°C and tolerates up to about 24°C, in a 2012 paper's summary of earlier work (Davis et al., 2012). In the tropics, temperatures like these are found on high ground: wild Arabica in Ethiopia grows at about 950 to 1,950 m (Davis et al., 2012). So altitude is a stand-in for temperature, and it is only as good a stand-in as the local climate makes it.

## What studies find, and where they disagree

| Study | What it compared | What it found |
| --- | --- | --- |
| Réunion Island (reported by Seninde & Chambers, 2020, §4.1) | One Arabica variety on 16 plots from 150 to 1,032 m | Higher plots had more glucose; cooler plots had more of the aroma compounds linked to acidity and fruity flavor |
| Yunnan, China (Hu et al., 2024) | Coffee from farms at different altitudes in Pu'er | Cupping aroma and flavor scores rose with altitude, but "no obvious trend in either organic acids or monosaccharides" |

So the chemistry is not settled: one study found more sugar higher up, the other found no clear trend in sugars or acids, while the cup still scored higher. Treat a high altitude on a bag as a reason to expect a livelier cup, not a promise of one.

## Altitude as a grade

Some producing countries grade coffee by where it grows. Costa Rica's coffee institute, ICAFE, lists **"STRICTLY HARD BEAN"** for named regions, such as Los Santos (Dota, Tarrazú and León Cortés), at "Altitud 1200 a 1700 m": altitude 1,200 to 1,700 meters (Instituto del Café de Costa Rica, n.d., pp. 4 to 5). That is one country's grade in its own document. Other countries use similar words with their own rules, so read an altitude grade against the country that issued it.

## Climate, and why growers are moving

A 2015 study projected that climate change "will reduce the global area suitable for coffee by about 50 % across emission scenarios", with the impacts "highest at low latitudes and low altitudes". Some regions in East Africa and Asia may become more suitable, "but these are partially in forested areas". Coffee could move higher, the authors note, but that "would not benefit current producers" (Bunn et al., 2015, pp. 89 to 90). The farm on the bag cannot simply walk uphill. [Episode 1](${BVC_01}) tells the rest of that story.

## Sources
- ${DAVIS_2012} Locator: Introduction, paragraphs 1 and 2. [Found with AI]
- ${SENINDE_2020} Locator: §4.1, "Impact of Climatic Factors". [Found with AI]
- ${HU_2024} Locator: abstract.
- ${ICAFE} Locator: PDF pp. 4 to 5, the grade table. [Found with AI]
- ${BUNN_2015} Locator: abstract, p. 89; section 1, p. 90. [Found with AI]`,
    },
    {
      slug: "coffee-processing",
      title: "11 · Process: what happens to the fruit",
      section: "Module 3 · The bean",
      objectives: [
        { text: "Describe the natural, washed and honey processes, step by step." },
        { text: "Predict which way a process pushes acidity and body, and test it in Flight 2." },
        { text: "Read a process word on a bag as the producer's description, and say what it does not prove." },
      ],
      successCriteria: ["You can complete Flight 2 and say whether your cups matched the processing table."],
      body: `Between the tree and the roaster, the fruit has to come off the seed and the seed has to be dried. How that is done is the **process**, and it is one of the loudest things in a cup.

## The three main processes

A 2023 study sets them out (Shen et al., 2023, p. 2):

| | **Natural** (dry process) | **Washed** (wet process) | **Honey** (semi-dry process) |
| --- | --- | --- | --- |
| **What happens** | Whole fruit is dried, about 10 to 25 days, then peeled. It "combines fermentation and drying" | The fruit is pulped off, the beans ferment under water for 12 to 36 hours, are washed, and dry for 5 to 10 days | The fruit is pulped off and the beans dry "while beans are still partially covered by mucilage": "a hybrid of the wet and dry" methods |
| **What the study reports in the cup** | "low acidity, exotic flavors, and more body" | "cleaner, lighter, slightly fruity", with "a light and soft body and a higher level of acidity" | Between the two |

Notice the word **fermentation** in both the natural and the washed rows. Every process involves some fermentation. What differs is how, and for how long.

## Fermentation and drying choices

Producers can steer fermentation. A review reports studies in which adding a chosen yeast or other starter culture during processing changed the flavor of the cup, toward caramel in one study and toward vanilla and floral notes in another (Seninde & Chambers, 2020, §6.1). Drying matters too: in one study, a year after processing, mechanically dried coffee tasted of "reduced acidity, woody flavor, and dry cloying aftertaste" while sun-dried coffee kept "a heavy body, sweet taste, and orange-like acidity" (§5.2).

**Words such as *anaerobic*, *carbonic maceration*, or a named yeast** on a bag describe an extra fermentation choice. The SCA's extrinsic form has three process boxes (washed, natural, decaffeinated) and a free line for the process description (Specialty Coffee Association, 2024-2025, p. 4). So anything beyond those three words is the producer's own description. Taste it on its merits: if the process is louder than the coffee, you are tasting the process.

${flightCard(FLIGHT_2, ALT)}

## Sources
- ${SHEN_2023} Locator: section 1, Introduction (p. 2). [Found with AI]
- ${SENINDE_2020} Locator: §6.1, "Impact of Fermentation"; §5.2, "Impact of Shelf Life". [Found with AI]
- ${SCA_CVA_FORMS} Locator: p. 4, extrinsic assessment (processing). [Found with AI]`,
    },
    {
      slug: "coffee-roasting",
      title: "12 · Roasting: the decision you taste most",
      section: "Module 3 · The bean",
      objectives: [
        { text: "Describe what roasting does to a bean's size, weight, sugars and acids." },
        { text: "Say how the SCA's standard sets a roast level, and name the roast faults it rejects." },
        { text: "Tell a roast's taste apart from the bean's in Flight 3." },
      ],
      successCriteria: ["You can complete Flight 3 and name what the dark roast took away as well as what it added."],
      body: `Roasting turns a hard, grassy green seed into something you can brew. It is also where the roaster's taste meets the farmer's work, and it can hide that work.

## What heat does to a bean

- **It swells and lightens.** Beans "almost double their volume" and lose about 15 to 25 percent of their weight, "most of which is vaporized water" (Olechno et al., 2021, §2.5).
- **It cracks.** Pressure builds inside the bean until it cracks, with "characteristic crackling sounds" (§2.5). Roasters name these sounds, and you will hear the first called *first crack*, but none of this course's sources gives that moment a temperature.
- **It builds flavor and spends sugar.** Flavor comes from "caramelization and the Maillard reaction" (§2.5); the Maillard reactions use amino acids and sucrose (Seninde & Chambers, 2020, §6.4). In a 2023 study, "The sugar content decreased with an increasing roast degree" (Rune et al., 2023).
- **It shifts the acids.** In the same study, citric, malic and chlorogenic acid fell as roasts got darker, while acetic, lactic and phosphoric acid rose, and perceived acidity tracked roast level (Rune et al., 2023).
- **It leaves caffeine alone, mostly.** Caffeine is "thermally stable" (Olechno et al., 2021, §2.5), as lesson 2 said.

## How the standard sets a roast level: by color

The SCA's standard does not define a roast by a temperature or a crack. It sets the cupping roast by **color**: ground coffee with a lightness (L*) of 26 to 29, or a reading of 63 on the Agtron "Gourmet" scale, what has mostly been called "medium" (Specialty Coffee Association, 2024, p. 8). Light and dark are directions away from that.

## Roast faults

The standard names two common roasting problems, roasting "too fast or too slow", and rejects batches with "underdeveloped, burnt, or baked characteristics" (Specialty Coffee Association, 2024, p. 9).

- **Underdeveloped:** not taken far enough. In a study of under-roasting reported by Seninde and Chambers (2020, §6.4), raising the roast temperature turned *earthy*, *grassy* and *nutshell* notes down and *burnt* and *bitter* ones up. The descriptive form's *Green/Vegetative* and *Cereal* boxes are where such notes go.
- **Burnt:** taken too far. Dark roasts in the same review were higher in smoky, ashy, roasted, acrid and bitter notes than medium ones (§6.4).
- **Baked:** the third named fault. The standard names it without describing its taste, so this course does not describe it either.

A fault can also start before the roaster. **Immature, unripe beans** are a defect on the SCA's physical form (Specialty Coffee Association, 2024-2025, p. 1), and in one study they gave "a more bitter and astringent flavor profile" (Seninde & Chambers, 2020, §4.1). Lesson 20 returns to them.

${flightCard(FLIGHT_3, ALT)}

## Sources
- ${OLECHNO_2021} Locator: section 2.5, "The Impact of Roasting". [Found with AI]
- ${SENINDE_2020} Locator: §4.1 (immature beans); §6.4, "Impact of Roasting". [Found with AI]
- ${RUNE_2023} Locator: abstract. [Found with AI]
- ${SCA_102} Locator: p. 8, 5.1.1 Roast Level; p. 9, 5.1.2 Avoiding Roasting Problems. [Found with AI]
- ${SCA_CVA_FORMS} Locator: p. 1 (physical: Immature / Unripe); p. 2 (descriptive flavor groups). [Found with AI]`,
    },
    {
      slug: "coffee-quiz-3",
      title: "13 · Knowledge check: the bean",
      section: "Module 3 · The bean",
      objectives: [{ text: "Check that you can explain species, altitude, process and roast with a source for each." }],
      successCriteria: ["Seven of ten correct in an attempt."],
      quiz: {
        passingScore: 70,
        shuffleOptions: true,
        questionsPerAttempt: 10,
        questions: [
          {
            prompt: "Which statement about arabica and robusta is correct?",
            options: [
              "Robusta has about 1.4 to 1.8 times the caffeine and stands more heat",
              "Arabica carries more caffeine and tolerates more heat than Robusta",
              "Both species carry identical caffeine and differ only in bean size",
              "Robusta has no caffeine at all, so it is sold as decaf",
            ],
            correctIndex: 0,
            explanation:
              "A 2021 review gives Robusta 1.2 to 2.4 percent caffeine against Arabica's 0.9 to 1.5, about 1.4 to 1.8 times as much. A 2015 climate study notes Robusta can sustain higher temperatures than Arabica.",
            sourceLessonSlug: "coffee-species-and-varieties",
          },
          {
            prompt: "What distinguishes a washed coffee from a natural one?",
            options: [
              "Washed coffees are rinsed after roasting to remove surface oils",
              "Natural coffees are fermented and washed coffees never ferment at all",
              "Washed coffees use only arabica while naturals use only robusta",
              "Washed coffee loses its fruit before drying; natural dries whole",
            ],
            correctIndex: 3,
            explanation:
              "In the washed process the fruit is pulped off and the beans ferment under water before drying; in the natural process the whole fruit dries, which combines fermentation and drying. Both ferment. A 2023 study reports washed coffee lighter in body and higher in acidity.",
            sourceLessonSlug: "coffee-processing",
          },
          {
            prompt: "Why does this course refuse to state the temperature of first crack?",
            options: [
              "Because the figure is a trade secret held by roasting equipment makers",
              "The SCA's standard sets roast level by color, not temperature",
              "Because first crack is a visual event rather than a thermal one",
              "Because temperature has no relationship to roast development at all",
            ],
            correctIndex: 1,
            explanation:
              "The SCA's standard defines the cupping roast by the ground coffee's color, a lightness of 26 to 29 or 63 on the Agtron Gourmet scale, and none of the course's sources gives the cracking a temperature. The cracking is a sound you hear, not something you see.",
            sourceLessonSlug: "coffee-roasting",
          },
          {
            prompt: "What is an under-developed roast, and how does it taste?",
            options: [
              "A roast taken very dark, tasting smoky, ashy and bitter",
              "A roast rested 8 to 24 hours before cupping, as the standard asks",
              "A roast not taken far enough, with earthy and grassy notes",
              "A green bean that was never roasted and is blended in for body",
            ],
            correctIndex: 2,
            explanation:
              "In a study of under-roasting, raising the temperature turned earthy, grassy and nutshell notes down and burnt and bitter ones up. Smoky, ashy and bitter is the dark end. Resting 8 to 24 hours is what the SCA asks of every cupping sample.",
            sourceLessonSlug: "coffee-roasting",
          },
          {
            prompt: "According to World Coffee Research, when did the Gesha variety rise to prominence?",
            options: [
              "In 2005, at the Best of Panama",
              "In 1935, as a selection from a single tree in Kenya",
              "In the 1930s, when it was first planted on Panama's farms",
              "In 2024, when the SCA published its Coffee Value Assessment",
            ],
            correctIndex: 0,
            explanation:
              "The catalog says Gesha was collected in Ethiopia in the 1930s and rose to prominence in 2005 at the Best of Panama competition. The 1935 Kenyan selection from a single tree is SL28.",
            sourceLessonSlug: "coffee-species-and-varieties",
          },
          {
            prompt: "What does World Coffee Research's catalog record about SL28?",
            options: [
              "A Robusta line selected for farms at low altitude",
              "Selected in 1935 from one tree of Tanganyika Drought Resistant",
              "A blackcurrant flavor note that every SL28 coffee shows in the cup",
              "Collected wild in Ethiopia and made famous by a competition in Panama",
            ],
            correctIndex: 1,
            explanation:
              "SL28 was selected in 1935 from a single tree in a population called Tanganyika Drought Resistant. The catalog rates its quality potential at high altitude as Exceptional and gives no flavor note. Collected in Ethiopia, famous in Panama, is Gesha.",
            sourceLessonSlug: "coffee-species-and-varieties",
          },
          {
            prompt: "What did a 2024 study of coffee grown at different altitudes in Yunnan find?",
            options: [
              "Altitude made no difference to any part of the cupping score",
              "Every sugar and acid measured rose steadily with altitude",
              "Higher farms grew coffee with less caffeine and no acidity",
              "Aroma and flavor scores rose with altitude; acids and sugars showed no clear trend",
            ],
            correctIndex: 3,
            explanation:
              "Hu and colleagues found cupping aroma and flavor rising with altitude, but no obvious trend in organic acids or monosaccharides. A Réunion study found more glucose higher up, so the chemistry is not settled.",
            sourceLessonSlug: "coffee-altitude-and-place",
          },
          {
            prompt: "What is the honey, or semi-dry, process?",
            options: [
              "Beans soaked in honey before roasting",
              "Whole fruit dried for weeks, then peeled",
              "The fruit is pulped off and the beans dry with some mucilage still on",
              "The beans ferment under water for a day and are then washed clean",
            ],
            correctIndex: 2,
            explanation:
              "In the semi-dry or honey method, berries are de-pulped and dried while the beans are still partly covered by mucilage, a hybrid of the wet and dry methods. Whole fruit drying is natural; fermenting under water and washing is washed.",
            sourceLessonSlug: "coffee-processing",
          },
          {
            prompt: "Why does a 2020 genome study say Arabica breeders must look to its parent species?",
            options: [
              "Arabica cannot be grown from seed",
              "One polyploidization event left Arabica with very little genetic variation",
              "Both of Arabica's parent species died out in the wild long ago",
              "Arabica already has more caffeine than breeders want",
            ],
            correctIndex: 1,
            explanation:
              "Scalabrin and colleagues traced Arabica to a single polyploidization event, which explains its extremely low genetic variation, and stress the need to bring in new variability from the diploid progenitors. Those parent species, C. canephora and C. eugenioides, still exist.",
            sourceLessonSlug: "coffee-species-and-varieties",
          },
          {
            prompt: "In Costa Rica's ICAFE document, what is the grade Strictly Hard Bean tied to?",
            options: [
              "Named regions growing at 1,200 to 1,700 meters",
              "A score of 80 or above on the old 100-point cupping form",
              "Any coffee roasted to a dark color before export",
              "Beans small enough to pass a 20-mesh sieve",
            ],
            correctIndex: 0,
            explanation:
              "ICAFE lists Strictly Hard Bean for named regions, such as Los Santos, at altitude 1,200 to 1,700 m. The 80-point line belongs to the old SCAA cupping form, and the 20-mesh sieve to the cupping grind.",
            sourceLessonSlug: "coffee-altitude-and-place",
          },
          {
            prompt: "Where did a 2015 climate study project coffee's losses to be highest?",
            options: [
              "On high mountain farms close to the summits",
              "At low latitudes and low altitudes",
              "Evenly in every producing region, by the same share",
              "Only in regions that grow Robusta rather than Arabica",
            ],
            correctIndex: 1,
            explanation:
              "Bunn and colleagues projected about a 50 percent loss of suitable area across emission scenarios, with impacts highest at low latitudes and low altitudes and less pronounced higher up.",
            sourceLessonSlug: "coffee-altitude-and-place",
          },
          {
            prompt: "What happened to the sugar content of coffee beans as roasts got darker, in a 2023 study?",
            options: [
              "It rose, which is why dark roasts taste sweeter",
              "It stayed the same at every roast level the study tested",
              "It decreased as the roast degree increased",
              "It all turned into caffeine during the roast",
            ],
            correctIndex: 2,
            explanation:
              "Rune and colleagues report that the sugar content decreased with increasing roast degree. Caffeine is thermally stable and is not made from sugar in the roaster.",
            sourceLessonSlug: "coffee-roasting",
          },
        ],
      },
    },

    // ══════════════ MODULE 4 · BREWING ══════════════
    {
      slug: "coffee-extraction",
      title: "14 · Strength and extraction: the two numbers behind every brew",
      section: "Module 4 · Brewing",
      objectives: [
        { text: "Define strength and extraction yield, and give the Golden Cup window for each." },
        { text: "Match a taste (sour, bitter and roasty, weak and sweet) to the numbers the studies tie it to." },
        { text: "Say which lever changes strength and which changes extraction, in drip and in immersion." },
      ],
      successCriteria: ["You can taste a brew and say whether the next change should be the ratio or the grind and contact time."],
      recallContent: [
        {
          prompt: "Name the two reactions that build flavor during roasting, and what happens to the bean's sugar.",
          answer:
            "Caramelization and the Maillard reaction, which uses amino acids and sucrose. The sugar content falls as the roast gets darker, so little of it is left in the cup.",
        },
      ],
      body: `Every brewed coffee can be described by two numbers. Keeping them apart is the one idea that fixes the most bad coffee.

## The two numbers

| | What it measures | The Golden Cup window |
| --- | --- | --- |
| **Strength** | How concentrated the brew is: the dissolved solids in it, called TDS | 1.15 to 1.35 percent (11.5 to 13.5 g per liter) |
| **Extraction yield** | How much of the coffee's own mass ended up dissolved in the brew | 18 to 22 percent |

The window comes from the **Golden Cup Standard** of the Specialty Coffee Association of America (SCAA), whose cupping protocol the SCA's 2024 standard supersedes (Specialty Coffee Association of America, 2015b, p. 2). The same standard gives a brew ratio of 55 g of coffee per liter of water, plus or minus 10 percent; water at 93°C, plus or minus 3, at the grounds; and a contact time matched to the grind: "1-4 minutes Fine, 4-6 minutes Drip, 6-8 minutes Coarse". It also asks for turbulence, mixing, so the grounds extract evenly. A later study notes that a strength near 1.25 percent and an extraction near 20 percent have long been "identified as 'ideal'" (Liang et al., 2021).

## What each number tastes like

Liang, Chan and Ristenpart (2021) summarize earlier tasting experiments this way: "higher TDS is strongly associated with increased bitterness, smoky, and roast-like aromas; higher TDS and low E is associated with higher sourness and citrus; while lower TDS is associated with increased sweetness and tea-like/floral" notes. (E is extraction yield.)

An earlier version of this course taught that a bitter, drying cup is "over-extracted". The studies above tie bitterness to strength instead, so the table changed:

| You taste | What the studies tie it to | What to try |
| --- | --- | --- |
| **Sour and citrus-sharp, in a strong cup** | High strength with low extraction | Extract more: in a drip brewer, grind finer or give it longer contact |
| **Bitter, smoky, roast-heavy** | High strength | More water for the same coffee: change the ratio |
| **Weak, but sweet, tea-like or floral** | Low strength | If you want it stronger, more coffee for the same water |

## Which lever does what

- **The ratio sets strength.** In their experiments, "the brewer can arbitrarily vary the strength of the brew ... simply by altering the brew ratio" (Liang et al., 2021).
- **In an immersion brewer**, where the grounds sit in all the water, extraction settled near 21 percent whatever the ratio, and the balance point was "insensitive to grind size, roast level, and brew temperature" between 80 and 99°C. At that point, extraction "is adjustable only by altering the ingredients" (Liang et al., 2021). So if your immersion brew tastes underdone, let it steep to the end before blaming the grind.
- **In a drip brewer**, where water passes through the bed, the grind controls how long the water stays in contact with the coffee, which is why the Golden Cup pairs each grind with a contact time. Flight 4 lets you taste that directly.

${flightCard(FLIGHT_4, ALT)}

:::reveal A strong drip brew tastes sour and citrus-sharp. Which number is low, and what do you change? ||| Extraction is low (with strength high, in the studies Liang and colleagues summarize). Extract more: grind finer or give the brew longer contact. If it is bitter and roasty instead, the strength is high, so change the ratio.

## Sources
- ${SCAA_GOLDEN_CUP_2015} Locator: p. 2, the standard's numbered points. [Found with AI]
- ${LIANG_2021} Locator: Introduction (tastes); abstract and Results (immersion experiments). [Found with AI]`,
    },
    {
      slug: "coffee-water-and-method",
      title: "15 · Water, and choosing a method",
      section: "Module 4 · Brewing",
      objectives: [
        { text: "Show from the Golden Cup window that a filter cup is almost entirely water." },
        { text: "Read a water's figures against the 2009 water standard and the 2024 cupping table." },
        { text: "Describe immersion, drip and espresso by how water meets the coffee." },
      ],
      successCriteria: ["You can complete Flight 5 and explain, with figures, why the same beans taste different at two houses."],
      body: `## A cup of coffee is almost all water

If a filter brew is 1.15 to 1.35 percent dissolved coffee (lesson 14), the rest, about 98.7 to 98.9 percent, is water. So the water you use is most of what you drink.

## Two standards for brewing water

| | SCAA water standard, 2009 | SCA cupping standard, 2024 |
| --- | --- | --- |
| **Total dissolved solids** | Target 150 mg/L, acceptable from 75 to 250 | Not set |
| **Calcium hardness** | | 50 to 175 ppm (as calcium carbonate) |
| **Alkalinity** | | At or near 40 to 70 ppm (as calcium carbonate) |
| **pH** | | 6 to 8 |
| **Chlorine** | | None |

Sources: Specialty Coffee Association of America (2009, p. 2); Specialty Coffee Association (2024, p. 11). For your own water, check a bottle's label or ask your water utility for these figures.

## How much do minerals matter to extraction?

Here the research disagrees, so this course gives both sides.

- A 2014 study, which modeled how dissolved minerals bind coffee compounds, concluded that "Mg2+-rich water is paramount if increasing extraction yield is important", and also that "there is not one particular composition of water that produces consistently flavorsome extractions" (Hendon et al., 2014, p. 4).
- A 2024 experiment measured the acids extracted into coffee brewed with waters of different mineral content and found that their extraction "proceeds independent of the water composition" at the levels tested (Bratthäll et al., 2024).

What is not in dispute is that water changes the cup you drink. Flight 5 lets you taste that without settling the argument.

## Methods, by how the water meets the coffee

| Method | How it works | What the sources say |
| --- | --- | --- |
| **Immersion** (French press, cupping bowl, steeping brewers) | The grounds sit in all the water for the whole brew | Extraction settles near 21 percent; the ratio sets strength (Liang et al., 2021) |
| **Drip** (pour-over cones, batch brewers) | Water passes through a bed of grounds and out | Grind and contact time are paired: fine 1 to 4 minutes, drip grind 4 to 6, coarse 6 to 8 (Specialty Coffee Association of America, 2015b) |
| **Espresso** | Hot water forced through a packed bed of fine grounds | The method's usual description is 9 to 10 bar of pressure; the authors of a 2020 study brewed at 6 bar in their own work (Cameron et al., 2020, p. 631) |

Which method is best is a matter of taste, not of standards. The question to ask of any method is how it sets the ratio, the grind and the contact time, because those are the levers from lesson 14.

${flightCard(FLIGHT_5, ALT)}

## Sources
- ${SCAA_GOLDEN_CUP_2015} Locator: p. 2 (strength window; grind and contact time). [Found with AI]
- ${SCAA_WATER_2009} Locator: p. 2, the standard's table. [Found with AI]
- ${SCA_102} Locator: p. 11, Table 2: Specifications of Water for Cupping. [Found with AI]
- ${HENDON_2014} Locator: PDF p. 4, Conclusions. [Found with AI]
- ${BRATTHALL_2024} Locator: abstract. [Found with AI]
- ${LIANG_2021} Locator: abstract. [Found with AI]
- ${CAMERON_2020} Locator: p. 631. [Found with AI]`,
    },
    {
      slug: "coffee-freshness-and-storage",
      title: "16 · Freshness, storage, and the roast date",
      section: "Module 4 · Brewing",
      objectives: [
        { text: "Describe what staling does to coffee, citing the storage studies." },
        { text: "Explain degassing, and why grinding just before brewing matters." },
        { text: "Store an opened bag the way a 2022 study found best, and say what the sources leave open about cold storage." },
      ],
      successCriteria: ["You can complete Flight 6 and describe staleness from your own notes."],
      body: `## What staling tastes like

A review of coffee flavor studies reports what storage does (Seninde & Chambers, 2020, §5.2):

- **Ground dark-roast coffee** grew more sour over six days.
- **Vacuum-packed roasted coffee**, at 18 months, had more "sourness and bitterness, staleness, woody" character than fresh.
- **Green coffee stored 15 months** brewed "woody and stale", with "lower coffee flavor".

So staleness is less of what made the coffee good, plus woody and stale notes and more sourness. It is easy to miss without a fresh cup beside it, which is why Flight 6 puts them together.

## Degassing

Roasting makes carbon dioxide, and the beans keep releasing it for about a month as whole beans (Smrke et al., 2022). Grinding lets most of it out at once: in a 2018 study, up to 75 percent of the gas left within 90 seconds of grinding (Smrke et al., 2018, p. 6). That is one reason to grind just before you brew, and the reason a just-roasted coffee bubbles hard when water hits it. The SCA's standard rests cupping samples 8 to 24 hours after roasting (Specialty Coffee Association, 2024, p. 9).

## Storing an opened bag

A 2022 study opened bags of coffee and stored the beans in different ways. "The screw cap packaging was the best performing storage method. Using a clip, re-closing with tape or transferring beans into a container resulted in a faster loss of freshness" (Smrke et al., 2022). The SCA stores its cupping samples airtight, "in a cool, dark place" (Specialty Coffee Association, 2024, p. 9).

**What the sources leave open: the fridge and the freezer.** The 2015 SCAA protocol kept cupping samples "not refrigerated or frozen" (Specialty Coffee Association of America, 2015a, p. 3). A research lab, by contrast, vacuum-sealed its roasted coffee and froze it at −20°C to hold it steady between experiments (Liang et al., 2021). Neither is a study of home storage, so this course sets no fridge or freezer rule. If you freeze coffee, test it against a fresh bag in Flight 6's way.

${flightCard(FLIGHT_6, ALT)}

## Sources
- ${SENINDE_2020} Locator: §5.2, "Impact of Shelf Life". [Found with AI]
- ${SMRKE_2022} Locator: abstract; Introduction (degassing). [Found with AI]
- ${SMRKE_2018} Locator: PDF p. 6, results on ground coffee. [Found with AI]
- ${SCA_102} Locator: p. 9, 5.1.3 (storage, rest after roasting). [Found with AI]
- ${SCAA_CUPPING_2015} Locator: p. 3, sample storage. [Found with AI]
- ${LIANG_2021} Locator: Methods (sample preparation). [Found with AI]`,
    },
    {
      slug: "coffee-brewing-drill",
      title: "17 · Drill: diagnose the cup",
      section: "Module 4 · Brewing",
      objectives: [
        { text: "Name the number behind a taste, and the lever that changes it, without looking back." },
        { text: "Recall the storage, freshness and defect facts from lessons 12 to 16." },
      ],
      successCriteria: ["Eight of ten answers correct."],
      body: `Read the symptom, name the cause or the fix. Type short answers, checked forgivingly.

Diagnosing a cup is the difference between owning a coffee habit and being at its mercy. Every answer is in lessons 12 to 16.`,
      exercise: {
        instructions: "Answer in a few words. Where a lever is asked for, name the lever and, if asked, the direction.",
        items: [
          {
            prompt: "A strong cup tastes sour and citrus-sharp. In the studies Liang and colleagues summarize, which number is low: strength or extraction?",
            answer: "extraction",
            accept: ["extraction yield", "the extraction", "low extraction", "extraction is low"],
            explanation:
              "Higher strength with low extraction is associated with sourness and citrus. Extract more: grind finer or give it longer contact.",
          },
          {
            prompt: "A cup tastes bitter, smoky and roast-heavy. Which number do the same studies tie that to?",
            answer: "strength",
            accept: ["high strength", "tds", "high tds", "the strength", "total dissolved solids"],
            explanation:
              "Higher TDS is strongly associated with bitterness and smoky, roast-like aromas. More water for the same coffee lowers it.",
          },
          {
            prompt: "Same coffee, same grind, but you want a more intense cup. Which lever, and which direction?",
            answer: "ratio, use more coffee per water",
            accept: [
              "ratio, more coffee",
              "change the ratio",
              "tighter ratio",
              "more coffee, tighter ratio",
              "more coffee",
            ],
            explanation:
              "Intensity is strength, and the ratio sets strength. Liang and colleagues found the brewer can vary strength simply by altering the brew ratio.",
          },
          {
            prompt: "The cup tastes off, and the same beans taste fine at a friend's house. Which ingredient do you compare first?",
            answer: "the water",
            accept: ["water", "water mineral content", "your water", "the water's minerals"],
            explanation:
              "A filter cup is about 98.7 to 98.9 percent water, so the water is most of what you drink. Compare its figures against the 2009 standard and the 2024 cupping table.",
          },
          {
            prompt: "Coffee roasted yesterday makes the grounds bubble hard when the water hits them. What gas is still leaving the beans?",
            answer: "carbon dioxide",
            accept: ["co2", "carbon dioxide gas", "co₂"],
            explanation:
              "Roasting makes carbon dioxide, and whole beans keep releasing it for about a month. The SCA rests its cupping samples 8 to 24 hours after roasting.",
          },
          {
            prompt: "What does the SCA's physical form call a green bean from fruit picked before it ripened?",
            answer: "immature",
            accept: ["immature / unripe", "unripe", "immature bean", "immature beans", "immature/unripe", "immature or unripe"],
            explanation:
              "Immature / Unripe is a category 2 defect on the physical form. In one study such beans gave a more bitter and astringent flavor profile.",
          },
          {
            prompt: "A bag shows only a best-before date a year away. Which date is missing?",
            answer: "the roast date",
            accept: ["roast date", "roasting date", "date of roasting", "the roasting date"],
            explanation:
              "Without a roast date you cannot tell how far the coffee has degassed or staled. Read it first on any bag.",
          },
          {
            prompt: "After opening a bag, which way of closing it did a 2022 storage study find best?",
            answer: "screw cap",
            accept: ["a screw cap", "screw-cap", "screw cap packaging", "the screw cap"],
            explanation:
              "Smrke and colleagues found screw cap packaging the best performing storage method. A clip, tape, or moving the beans to a container lost freshness faster.",
          },
          {
            prompt: "A coarse-ground drip brew runs through fast and tastes sour. Which lever do you change: the grind or the ratio?",
            answer: "the grind",
            accept: ["grind", "grind finer", "finer grind", "the grind, finer", "make the grind finer"],
            explanation:
              "Sour with low extraction calls for more extraction. In a drip brewer the grind controls contact time: the Golden Cup pairs a coarse grind with 6 to 8 minutes.",
          },
          {
            prompt: "A cup leaves your gums dry and rough after you spit. Which section of the descriptive form does that go in?",
            answer: "mouthfeel",
            accept: ["mouth feel", "the mouthfeel", "mouth-feel"],
            explanation:
              "The SCA's standard files astringency, the mouth-drying property, under mouthfeel. It is a feel, not the bitter taste.",
          },
        ],
      },
    },
    {
      slug: "coffee-quiz-4",
      title: "18 · Knowledge check: brewing",
      section: "Module 4 · Brewing",
      objectives: [{ text: "Check that you can use the Golden Cup numbers, the extraction studies, and the water and storage findings." }],
      successCriteria: ["Seven of ten correct in an attempt."],
      quiz: {
        passingScore: 70,
        shuffleOptions: true,
        questionsPerAttempt: 10,
        questions: [
          {
            prompt: "What is the difference between extraction yield and strength?",
            options: [
              "Yield is how much coffee dissolved; strength is how concentrated",
              "Yield measures caffeine, strength measures total dissolved solids",
              "Yield applies to filter brewing, strength applies only to espresso",
              "They are two names for the same measurement taken at different times",
            ],
            correctIndex: 0,
            explanation:
              "Extraction yield is how much of the coffee's mass ended up dissolved; strength is the dissolved solids in the brew. The Golden Cup gives windows for both, and in immersion experiments the ratio changed strength while extraction stayed near 21 percent.",
            sourceLessonSlug: "coffee-extraction",
          },
          {
            prompt: "A cup is sour, thin, salty and finishes fast. What is the fix?",
            options: [
              "Grind coarser and shorten the brew time",
              "Extract more: grind finer, or give it longer contact",
              "Brew with water at about 60°C instead",
              "Stir in sugar until the sourness is completely covered up",
            ],
            correctIndex: 1,
            explanation:
              "Sourness goes with low extraction in the studies Liang and colleagues summarize, so extract more. A coarser grind, a shorter time or water far below the Golden Cup's 93°C all extract less, and sugar hides the taste without fixing the brew.",
            sourceLessonSlug: "coffee-extraction",
          },
          {
            prompt: "What does staling do to coffee?",
            options: [
              "Nothing, as long as the bag stays sealed",
              "It makes the coffee brighter and fruitier",
              "It raises the caffeine as the beans dry out",
              "Stale, woody, sour notes grow",
            ],
            correctIndex: 3,
            explanation:
              "Storage studies report more sourness and bitterness, staleness and woody notes over time, even in vacuum-packed coffee at 18 months. Caffeine is thermally stable and does not rise as beans age.",
            sourceLessonSlug: "coffee-freshness-and-storage",
          },
          {
            prompt: "Which storage advice does the course give?",
            options: [
              "A tight-closing pack, cool and dark; grind just before brewing",
              "Leave the bag open so the beans can finish degassing",
              "Decant into a clear glass jar so you can monitor the bean color",
              "Grind the whole bag at once to minimize exposure during use",
            ],
            correctIndex: 0,
            explanation:
              "A 2022 study found screw cap packaging best, and moving beans into a container or closing with a clip worse. The SCA stores samples airtight in a cool, dark place, and grinding releases up to 75 percent of the trapped gas within 90 seconds.",
            sourceLessonSlug: "coffee-freshness-and-storage",
          },
          {
            prompt: "What extraction and strength window does the SCAA's Golden Cup Standard give?",
            options: [
              "8 to 12 percent extraction at 3 to 5 percent strength",
              "18 to 22 percent extraction at 1.15 to 1.35 percent strength",
              "30 to 35 percent extraction at 0.5 to 0.7 percent strength",
              "Exactly 20 percent extraction, no more and no less, at any strength",
            ],
            correctIndex: 1,
            explanation:
              "The Golden Cup's window is a strength of 1.15 to 1.35 percent from an extraction yield of 18 to 22 percent. It is a window to steer within, not a single target.",
            sourceLessonSlug: "coffee-extraction",
          },
          {
            prompt: "What water temperature at the grounds does the Golden Cup Standard call for?",
            options: [
              "93°C, plus or minus 3",
              "Exactly 100°C, at a full rolling boil",
              "About 70°C, the temperature at which cuppers start tasting",
              "Room temperature, as in a cold brew",
            ],
            correctIndex: 0,
            explanation:
              "The standard says 200°F plus or minus 5, which is 93.0°C plus or minus 3, at the point of contact. 70°C is when a cupper begins tasting, not brewing.",
            sourceLessonSlug: "coffee-extraction",
          },
          {
            prompt: "What brew ratio does the Golden Cup Standard recommend?",
            options: [
              "10 g of coffee per liter",
              "55 g of coffee per liter of water, plus or minus 10 percent",
              "150 g of coffee per liter, for a stronger cup",
              "One scoop per cup, whatever the scoop's size",
            ],
            correctIndex: 1,
            explanation:
              "The standard gives 55 g per liter, plus or minus 10 percent. The ratio sets strength, so it is the lever for a stronger or weaker cup.",
            sourceLessonSlug: "coffee-extraction",
          },
          {
            prompt: "In a 2021 full-immersion study, what happened to extraction yield when the brew ratio changed?",
            options: [
              "It doubled whenever the ratio was halved",
              "It stayed near 21 percent; the strength changed instead",
              "It fell to zero at the weakest ratio",
              "It rose and fell with the water temperature alone",
            ],
            correctIndex: 1,
            explanation:
              "Liang and colleagues found extraction yield independent of the brew ratio, at about 21 percent, and the balance point insensitive to grind, roast and temperature from 80 to 99°C. The ratio changed strength.",
            sourceLessonSlug: "coffee-extraction",
          },
          {
            prompt: "What total dissolved solids target did the SCAA's 2009 water standard set for brewing water?",
            options: [
              "Zero, since pure water is the ideal",
              "150 mg/L, within a range of 75 to 250",
              "1,000 mg/L or more, for a much fuller body",
              "Whatever the local tap happens to provide",
            ],
            correctIndex: 1,
            explanation:
              "The 2009 standard's target is 150 mg/L with an acceptable range of 75 to 250. The 2024 cupping standard steers by calcium hardness, alkalinity and pH instead.",
            sourceLessonSlug: "coffee-water-and-method",
          },
          {
            prompt: "What did a 2024 experiment find about water minerals and the extraction of coffee's acids?",
            options: [
              "Hard water extracted every acid twice as fast",
              "Distilled water extracted no acids at all",
              "Their extraction proceeded largely independent of the water composition",
              "Only magnesium-free water extracted any acid",
            ],
            correctIndex: 2,
            explanation:
              "Bratthäll and colleagues found the extraction of the acids proceeds independent of the water composition at the levels tested. A 2014 modeling study argued minerals matter, so the lesson gives both.",
            sourceLessonSlug: "coffee-water-and-method",
          },
          {
            prompt: "For about how long do whole roasted beans keep releasing carbon dioxide, according to a 2022 study?",
            options: [
              "Minutes",
              "About a month",
              "About ten years, as long as the bag stays sealed",
              "None is released until the beans are ground",
            ],
            correctIndex: 1,
            explanation:
              "Smrke and colleagues describe whole beans degassing for about a month. Grinding speeds it up: up to 75 percent of the gas left ground coffee within 90 seconds in a 2018 study.",
            sourceLessonSlug: "coffee-freshness-and-storage",
          },
          {
            prompt: "How much of its trapped gas did ground coffee release within 90 seconds of grinding, in a 2018 study?",
            options: [
              "Up to 75 percent",
              "None at all",
              "Less than one percent",
              "All of it, and then it kept making more",
            ],
            correctIndex: 0,
            explanation:
              "Smrke and colleagues measured up to 75 percent of the gas released within 90 seconds of grinding, which is one reason to grind just before brewing.",
            sourceLessonSlug: "coffee-freshness-and-storage",
          },
        ],
      },
    },

    // ══════════════ MODULE 5 · BUYING AND DEDUCTION ══════════════
    {
      slug: "coffee-reading-a-bag",
      title: "19 · Reading a bag, and what certifications do",
      section: "Module 5 · Buying and deduction",
      objectives: [
        { text: "Read a bag in a useful order, using the fields of the SCA's extrinsic form." },
        { text: "Say what the Kona, Jamaica Blue Mountain and Colombian origin names legally promise." },
        { text: "Explain what the two fair trade minimum prices are, and what one study found they do and do not change." },
      ],
      successCriteria: ["You can read a real bag aloud and say which claims are law, which are certified, and which are the seller's own words."],
      recallContent: [
        {
          prompt: "State the two numbers that describe any brew, and which lever sets each.",
          answer:
            "Strength, the dissolved solids in the brew (Golden Cup window 1.15 to 1.35 percent), which the ratio sets; and extraction yield, the share of the coffee's mass dissolved (18 to 22 percent), which in a drip brewer the grind and contact time control.",
        },
      ],
      body: `A coffee bag carries three kinds of claim: things the law defines, things a certifier checks, and things the seller says. Reading a bag well means knowing which is which.

## What to read, in order

1. **The roast date.** Freshness changes the whole cup (lesson 16). A bag with only a best-before date has left out the one date you need.
2. **How specific the origin is.** The SCA's extrinsic form asks for country, region, farm or cooperative, producer, species, variety and harvest (Specialty Coffee Association, 2024-2025, p. 4). The more of those a bag fills in, the more there is to check.
3. **Process.** Washed, natural, or a description (lesson 11).
4. **Variety and altitude.** Useful, and read as lessons 9 and 10 taught: evidence, not a promise.
5. **The price paid at the farm gate,** if the seller publishes it. The extrinsic form has a line for it. It is the only figure on a bag that says what the farmer was paid.

Adjectives such as *premium* and *artisan* are the seller's own words. No source this course uses defines them.

## Origin names that are law

| Name | What the law says |
| --- | --- |
| **Kona** (Hawaii) | A blend may not use a Hawaii origin name unless it holds at least "ten per cent coffee by weight from that geographic origin" until June 30, 2027, and "fifty-one per cent" on or after July 1, 2027 (Hawaii Revised Statutes § 486-120.6(d)(2)). The rule changes while this course is live. |
| **Jamaica Blue Mountain** | Coffee "grown in the Blue Mountain area of Jamaica", an area the regulations map out; a blend must hold at least 30 percent; selling other coffee under a "Blue Mountain" name without the regulator's written consent is an offence (Jamaica Agricultural Commodities Regulatory Authority Regulations, 2018, regs. 2 and 21; First Schedule) |
| **Colombian** | In the US, "COLOMBIAN" is a certification mark owned by the Republic of Colombia, live and renewed on January 18, 2022 (U.S. Patent and Trademark Office, n.d.). In the EU, "Café de Colombia" is a protected geographical indication (Commission Regulation (EC) No 1050/2007, 2007, Annex) |

**A case worth knowing.** In 2019, Kona coffee farmers sued sellers of coffee labeled "Kona", alleging "that the products carrying the Kona label actually contain little to no coffee from the Kona District" (*Corker v. Costco*, 2019, p. 2). Several defendants settled, and the court's final judgment records that the settling defendants "made no admissions" (*Corker v. Costco*, 2022, p. 2). So: an allegation, and settlements, not a finding of fraud.

## What the fair trade minimums are

Two different organizations run fair trade coffee programs, with different floors. Do not mix them up.

| | Fairtrade International | Fair Trade USA |
| --- | --- | --- |
| **Washed Arabica, conventional** | USD 2.00 a pound from 1 December 2026 (USD 1.80 before) | USD 1.40 a pound; USD 2.00 for new contracts signed on or after February 1, 2027 |
| **Natural Arabica, conventional** | USD 1.95 from 1 December 2026 (USD 1.75 before) | |
| **Premium on top** | USD 0.20 a pound | USD 0.20 a pound |
| **Organic** | Plus USD 0.40 | Plus USD 0.30 |
| **Who it covers** | Small producer organizations | Its certified producers |

Sources: Fairtrade International (2026, pp. 9 to 10), the table of 16 November 2026, which is updated in place; Fair Trade USA (2026). Both are floors under the price, not quality marks: neither says anything about how the coffee tastes.

**What a floor does and does not do.** A survey of 177 households in Nicaragua found that those tied to Fair Trade cooperatives had "positive impacts in education, infrastructure investment, and monetary savings", while "low incomes, high emigration, and food insecurity, persisted among all small-scale producers" (Bacon et al., 2008, p. 259). That is one study, in one country, but it is a fair summary of what a floor can and cannot carry.

The extrinsic form lists other certifications too, such as 4C, Organic and Rainforest Alliance (Specialty Coffee Association, 2024-2025, p. 4). Each certifies its own standard. Read the certifier's own page for what that is.

## The C price, and why the farm sees it last

The best-known benchmark is the **Arabica C price** (Panhuysen & De Vries, 2026, p. 6). Arabica futures trade on the ICE exchanges, and in February 2025 they reached "an unprecedented $4.40 per pound" (p. 12). By November 2026, the International Coffee Organization reported New York ICE Arabica at 268.98 US cents a pound and London ICE Robusta at 138.94; its composite indicator price averaged 246.00 cents, down 5.8 percent from October (International Coffee Organization, 2026, pp. 1 to 2).

That price does not track any farm's costs. The Coffee Barometer 2026 says farmgate prices "rise more slowly than retail prices, but fall more sharply", and that prices "are shaped by supply imbalances, speculative capital and shipping costs: not by the cost of producing coffee sustainably for people and planet" (Panhuysen & De Vries, 2026, p. 13). [Episode 1](${BVC_01}) tells that story in full.

## Sources
- ${SCA_CVA_FORMS} Locator: p. 4, extrinsic assessment. [Found with AI]
- ${HRS_486} Locator: subsection (d)(2)(A) and (B). [Found with AI]
- ${JACRA_2018} Locator: reg. 2 (PDF pp. 1 to 2); reg. 21(1) (PDF p. 11); First Schedule (PDF p. 16). [Found with AI]
- ${USPTO_COLOMBIAN} Locator: the Status and Owner sections. [Found with AI]
- ${EU_1050_2007} Locator: Annex, p. 8, "COLOMBIA / Café de Colombia (PGI)". [Found with AI]
- ${CORKER_2019} Locator: Dkt. 155 at 2. [Found with AI]
- ${CORKER_2022} Locator: Dkt. 663 at 1 and 2. [Found with AI]
- ${FI_PRICES} Locator: pp. 9 to 10, coffee. [Found with AI]
- ${FTUSA_2026} Locator: "Fair Trade Coffee Program Updates", October 16, 2026. [Found with AI]
- ${BACON_2008} Locator: abstract, p. 259; Conclusions. Tier C: cite only.
- ${ICO_NOV_2026} Locator: p. 1 (composite indicator); p. 2 (ICE Arabica and Robusta).
- ${BAROMETER_2026} Locator: p. 6 (the Arabica C price); p. 12 (February 2025 futures); p. 13 (price transmission).`,
    },
    {
      slug: "coffee-faults-and-defects",
      title: "20 · Defects worth recognizing",
      section: "Module 5 · Buying and deduction",
      objectives: [
        { text: "Name the three defects on the SCA's affective form, and tell a taint from a fault." },
        { text: "Describe the potato taste defect: what it smells like, where it is common, and what is not yet known." },
        { text: "Tell a defect apart from a descriptor you may simply dislike." },
      ],
      successCriteria: ["You can sort a list of cup characteristics into defects and non-defects, naming the form or source for each."],
      body: `A **defect**, in the SCA's standard, is a characteristic "broadly considered as undesirable" in coffee (Specialty Coffee Association, 2024, p. 8). That is narrower than "something I do not like".

## Where defects live on the forms

| Form | What it records |
| --- | --- |
| **Physical** (green coffee) | Defective beans in a 350 g sample. Category 1 includes Full Black, Full Sour, Dried Cherry and Fungus Damage; Category 2 includes Partial Black, Partial Sour, Floater, **Immature / Unripe**, Withered, and Broken / Chipped / Cut |
| **Affective** (the cup) | Up to five defective cups, and the defect named: **Moldy**, **Phenolic** or **Potato** |

Source: Specialty Coffee Association (2024-2025, pp. 1 and 3).

The older SCAA protocol drew a useful line: a **taint** is noticeable but not overwhelming, a **fault** is overwhelming or makes the cup unpalatable. Its examples: "sour," "rubbery," "ferment," "phenolic" (Specialty Coffee Association of America, 2015a, p. 9).

## The potato taste defect

World Coffee Research describes it (World Coffee Research, 2023, pp. 4 to 5):

- Affected beans "smell like freshly peeled potatoes when roasted and ground".
- It is "very often encountered in coffee from the Great Lakes region of Central Africa, mainly Rwanda, Burundi, Congo, Uganda".
- "A single bean exhibiting PTD can ruin an entire bag of coffee." It sits in single beans, which is one reason a cupping brews five cups of each coffee (lesson 5).
- It is linked to two compounds, 2-isopropyl-3-methoxypyrazine and 2-isobutyl-3-methoxypyrazine, and "the exact biochemical mechanism behind PTD are still under study".

**What causes it is not settled.** A 2022 study notes that "although several causes for PTD have been proposed, none of them have been confirmed"; the antestia bug "has also been implicated", and the authors offer a fungal link of their own as a hypothesis (Hale et al., 2022).

## Other faults you will meet

- **Immature beans:** in one study, "a more bitter and astringent flavor profile" (Seninde & Chambers, 2020, §4.1).
- **Roast faults:** underdeveloped, burnt or baked, which the SCA keeps out of cupping (lesson 12).
- **Staleness:** woody and stale notes and more sourness with time (lesson 16). Not on the defect boxes, but worth recognizing.

## Not defects

- **A descriptor you dislike.** *Fermented* is a box on the descriptive form under *Sour/Fermented* (Specialty Coffee Association, 2024-2025, p. 2). Record it there first; judge separately, on the affective form, whether it is pleasant or a fault.
- **Oil on the surface of a dark roast.** None of the CVA's forms lists it as a defect.

:::reveal A coffee tastes sharply sour and fermented. How do you decide whether that is a defect? ||| Describe first: mark Sour and Fermented on the descriptive form. Then judge on the affective form. If it is overwhelming or makes the cup unpalatable, that is what the old protocol called a fault. Also check the brew: sourness with a strong, under-extracted cup is a brewing problem (lesson 14), not the coffee's.

## Sources
- ${SCA_102} Locator: p. 8, definition of defect. [Found with AI]
- ${SCA_CVA_FORMS} Locator: p. 1 (physical defects); p. 2 (descriptive flavor groups); p. 3 (affective defects). [Found with AI]
- ${SCAA_CUPPING_2015} Locator: p. 9, Defects. [Found with AI]
- ${WCR_PTD} Locator: PDF pp. 4 to 5. [Found with AI]
- ${HALE_2022} Locator: Background. [Found with AI]
- ${SENINDE_2020} Locator: §4.1, "Impact of Climatic Factors". [Found with AI]`,
    },
    {
      slug: "coffee-origins-blind",
      title: "21 · The origins, and calling them blind",
      section: "Module 5 · Buying and deduction",
      objectives: [
        { text: "Use a few sourced reference points for origins, and say what each rests on." },
        { text: "Call a coffee blind in order (roast, then process, then region) and record errors by type." },
      ],
      successCriteria: ["You can complete Flight 7 and write the one observation that should have redirected each wrong call."],
      body: `Origin is the hardest thing to call blind, because the same country grows many coffees and processes them many ways. So this lesson gives a few **reference points**, each with its source, and an order of deduction that puts origin last.

## Reference points, and what each rests on

| Origin | What a source says | Source |
| --- | --- | --- |
| **Ethiopia** | The wild home of Arabica, in highland forests at about 950 to 1,950 m | Davis et al. (2012) |
| **Kenya** | A coffee the old SCAA protocol used as its example of one "expected to be high in Acidity" | Specialty Coffee Association of America (2015a, p. 7) |
| **Sumatra** | The same protocol's example of a coffee expected "low in Acidity" and high in body | Specialty Coffee Association of America (2015a, pp. 7 to 8) |
| **Colombia** | All Arabica: the USDA's November 2026 report puts Colombia's Robusta production at zero | U.S. Department of Agriculture, Foreign Agricultural Service (2026, p. 2) |
| **Costa Rica** | Grades named regions at 1,200 to 1,700 m as Strictly Hard Bean | Instituto del Café de Costa Rica (n.d., pp. 4 to 5) |
| **Rwanda, Burundi, Congo, Uganda** | Where the potato taste defect is "very often encountered" | World Coffee Research (2023, p. 4) |

These are expectations to test, not fingerprints. Process (lesson 11) and roast (lesson 12) can move any coffee a long way from its reference point.

## The order of deduction

1. **Roast first.** You can see it and taste it: color, the roast notes from lesson 12, and how much acidity is left.
2. **Process second.** The direction of acidity and body (lesson 11), and how much the cup tastes of fruit or of fermentation.
3. **Region last, and hedge it.** Say "East Africa" before you say "Kenya" unless the evidence is strong.

Commit to all three in writing before anyone reveals anything, reveal every cup at once, and record each miss **by type**: "I call naturals washed when the roast is light" is something you can fix; "I said Colombia and it was Guatemala" is not. [How to Taste Anything, lesson 10](${HTTA_LESSON("taste-grid-note-and-triangle")}) covers writing a note you can defend line by line.

${flightCard(FLIGHT_7, ALT)}

:::reveal Why does this course call roast and process before region? ||| Roast and process change a cup in directions the sources describe and you can taste, while one country grows many coffees processed many ways. Calling the readable things first, and hedging region, keeps one early guess from steering everything else.

## Sources
- ${DAVIS_2012} Locator: Introduction, paragraphs 1 and 2. [Found with AI]
- ${SCAA_CUPPING_2015} Locator: pp. 7 to 8, Acidity and Body. [Found with AI]
- ${USDA_COLOMBIA} Locator: p. 2, the production table.
- ${ICAFE} Locator: PDF pp. 4 to 5. [Found with AI]
- ${WCR_PTD} Locator: PDF p. 4. [Found with AI]`,
    },
    {
      slug: "coffee-quiz-5",
      title: "22 · Knowledge check: buying and deduction",
      section: "Module 5 · Buying and deduction",
      objectives: [{ text: "Check that you can read a bag's claims, name the defects, and run a blind call in order." }],
      successCriteria: ["Seven of ten correct in an attempt."],
      quiz: {
        passingScore: 70,
        shuffleOptions: true,
        questionsPerAttempt: 10,
        questions: [
          {
            prompt: "What should you read first on a bag of coffee?",
            options: [
              "The roast date, since staling changes the whole cup",
              "The tasting notes, since they describe what you will experience",
              "The certification logos, which indicate the quality tier",
              "The roaster's name, which is the most reliable quality signal",
            ],
            correctIndex: 0,
            explanation:
              "Staling brings stale, woody and sour notes, and degassing runs about a month, so the roast date frames everything else. Certifications are price and practice standards, not quality tiers.",
            sourceLessonSlug: "coffee-reading-a-bag",
          },
          {
            prompt: "What does Fairtrade certification address?",
            options: [
              "A verified cup quality score above the specialty threshold",
              "A minimum price and a premium for certified producer groups",
              "A guarantee that the roaster paid above the market rate",
              "An independent audit of the roasting process and freshness",
            ],
            correctIndex: 1,
            explanation:
              "Fairtrade International's table sets minimum prices and a USD 0.20 premium for small producer organizations. It says nothing about how the coffee tastes, and one study found low incomes persisted among all small-scale producers.",
            sourceLessonSlug: "coffee-reading-a-bag",
          },
          {
            prompt: "What is the C price?",
            options: [
              "The retail ceiling price set by importing countries for green coffee",
              "The certified minimum price agreed under the organic standard",
              "The benchmark price for Arabica, moved by supply and speculation",
              "The average price paid by specialty roasters for traceable lots",
            ],
            correctIndex: 2,
            explanation:
              "The Coffee Barometer names the Arabica C price and says prices are shaped by supply imbalances, speculative capital and shipping costs, not by the cost of producing coffee. Farmgate prices rise more slowly than retail prices and fall more sharply.",
            sourceLessonSlug: "coffee-reading-a-bag",
          },
          {
            prompt: "Why can one cup of a coffee show the potato defect while the next does not?",
            options: [
              "The defect develops only in cups left to cool below room temperature",
              "It sits in single beans, so one cup can catch it and the next not",
              "It appears only when the grind is finer than filter setting",
              "It is caused by the water rather than by the coffee itself",
            ],
            correctIndex: 1,
            explanation:
              "World Coffee Research says a single bean with the potato defect can ruin an entire bag. That bean-by-bean pattern is one reason a cupping brews five cups and counts defective ones.",
            sourceLessonSlug: "coffee-faults-and-defects",
          },
          {
            prompt: "How do you distinguish a ferment defect from a well made natural process coffee?",
            options: [
              "By the color of the brewed liquid in the cup",
              "Defective ferment appears only in washed coffees",
              "A natural coffee never shows any fruit character at all",
              "Mark fermented as a flavor first; judge separately if it is a fault",
            ],
            correctIndex: 3,
            explanation:
              "Fermented is a box on the descriptive form; whether it is pleasant or a fault is judged on the affective form. The old protocol called a defect a fault when it was overwhelming or made the cup unpalatable. Both naturals and washed coffees ferment.",
            sourceLessonSlug: "coffee-faults-and-defects",
          },
          {
            prompt: "Which of these is NOT a defect?",
            options: [
              "Oil on the surface of a dark roasted bean",
              "A medicinal, disinfectant-like phenolic note",
              "A moldy, damp-cellar smell in the cup",
              "A baked character from a roast that went wrong",
            ],
            correctIndex: 0,
            explanation:
              "None of the CVA's forms lists surface oil as a defect. Phenolic and moldy are defect boxes on the affective form, and the SCA keeps baked roasts out of cupping.",
            sourceLessonSlug: "coffee-faults-and-defects",
          },
          {
            prompt: "What is the most informative thing a specialty roaster can put on a bag, per this course?",
            options: [
              "The price paid at the farm gate, for a lot traced to a producer",
              "A certification logo from a recognized international scheme",
              "A cupping score printed to one decimal place",
              "A detailed list of tasting notes from the head roaster",
            ],
            correctIndex: 0,
            explanation:
              "The SCA's extrinsic form has a line for the farm gate price, and it is the only figure on a bag that says what the farmer was paid. Farmgate prices rise more slowly than retail and fall more sharply.",
            sourceLessonSlug: "coffee-reading-a-bag",
          },
          {
            prompt: "How should errors be recorded after a blind tasting?",
            options: [
              "As a running accuracy percentage across all sessions",
              "By coffee, so you can avoid origins you consistently misjudge",
              "By type, such as calling naturals washed at light roasts",
              "Only when the error concerns origin, since process is easy",
            ],
            correctIndex: 2,
            explanation:
              "A recurring error type is something you can fix. A single wrong country, with no pattern behind it, is not actionable.",
            sourceLessonSlug: "coffee-origins-blind",
          },
          {
            prompt: "Under Hawaii's labeling law, how much Kona coffee must a blend called Kona hold from July 1, 2027?",
            options: [
              "At least 51 percent by weight",
              "At least 10 percent, the same as before",
              "Any amount, as long as the bag says blend",
              "100 percent: blends may not use the name at all",
            ],
            correctIndex: 0,
            explanation:
              "Hawaii Revised Statutes § 486-120.6 requires 10 percent until June 30, 2027, and 51 percent on or after July 1, 2027.",
            sourceLessonSlug: "coffee-reading-a-bag",
          },
          {
            prompt: "Under Jamaica's 2018 regulations, how much Blue Mountain coffee must a Blue Mountain blend hold?",
            options: [
              "Any amount at all",
              "At least 30 percent",
              "At least 90 percent by weight",
              "None, if the roaster is outside Jamaica",
            ],
            correctIndex: 1,
            explanation:
              "The regulations require a blend to hold at least 30 percent, and make selling other coffee under a Blue Mountain name without the regulator's written consent an offence.",
            sourceLessonSlug: "coffee-reading-a-bag",
          },
          {
            prompt: "Who owns the COLOMBIAN certification mark in the United States?",
            options: [
              "The Republic of Colombia",
              "The Specialty Coffee Association",
              "Whichever importer first registers a Colombian lot",
              "Nobody: the name of a country cannot be protected in the US",
            ],
            correctIndex: 0,
            explanation:
              "The USPTO record shows a certification mark owned by the Republic of Colombia, live and renewed in 2022. In the EU, Café de Colombia is a protected geographical indication.",
            sourceLessonSlug: "coffee-reading-a-bag",
          },
          {
            prompt: "Which three defects does the SCA's affective form name?",
            options: [
              "Moldy, phenolic and potato",
              "Sour, bitter and salty",
              "Acidity, body and sweetness",
              "Washed, natural and decaffeinated",
            ],
            correctIndex: 0,
            explanation:
              "The affective form's defect boxes are Moldy, Phenolic and Potato. Sour, bitter and salty are tastes; washed, natural and decaffeinated are the extrinsic form's process boxes.",
            sourceLessonSlug: "coffee-faults-and-defects",
          },
          {
            prompt: "What is known about the cause of the potato taste defect?",
            options: [
              "It is proven to come from roasting too slowly",
              "Several causes have been proposed, and none has been confirmed",
              "It is caused only by hard brewing water",
              "It comes from adding potato starch during processing",
            ],
            correctIndex: 1,
            explanation:
              "Hale and colleagues write that several causes have been proposed and none confirmed; the antestia bug has been implicated. World Coffee Research says the exact mechanism is still under study.",
            sourceLessonSlug: "coffee-faults-and-defects",
          },
          {
            prompt: "What did a 2008 survey of 177 Nicaraguan coffee households find about Fair Trade cooperatives?",
            options: [
              "Members were lifted out of every hardship the survey measured",
              "Gains in education, investment and savings, while low incomes persisted for all",
              "No difference of any kind between members and non-members",
              "Members' coffee scored higher in cupping",
            ],
            correctIndex: 1,
            explanation:
              "Bacon and colleagues found positive impacts in education, infrastructure investment and savings, while low incomes, high emigration and food insecurity persisted among all small-scale producers. It is one study in one country.",
            sourceLessonSlug: "coffee-reading-a-bag",
          },
        ],
      },
    },
    {
      slug: "coffee-capstone",
      title: "23 · Capstone: buy, brew, and defend three coffees",
      section: "Module 5 · Buying and deduction",
      lessonType: "assignment",
      objectives: [
        { text: "Buy three coffees for stated reasons, and cup them to the course's protocol." },
        { text: "Dial in a brew for each, explaining each change as strength or extraction." },
        { text: "Call one coffee blind, and say what you can establish about who was paid what." },
      ],
      successCriteria: ["A submission that covers all six parts, defends every mark with a sensation or a source, and names at least one thing that went wrong."],
      body: `One assignment, three bags, and a written defense. Nobody can complete it by reading, and the lower-caffeine path completes it fully.

**The brief.** You are choosing coffee for yourself for a month. Set a budget for three bags; at this course's December 2026 estimates, about sixty US dollars covers three specialty bags. Buy, brew, cup and defend.

**What to submit.**

**1. Three bags, with reasoning.** For each: what you bought, what it cost, and WHY, citing at least one thing you read off the label in lesson 19's order (roast date, origin, process, variety and altitude, farm gate price). Say for each claim whether it is law, certified, or the seller's own words.

**2. A cupping of all three**, on the protocol from Module 2, scaled to your cups. Describe first: fragrance, aroma at the break, flavor, aftertaste, acidity, sweetness, mouthfeel, and two main tastes. Then judge: a 1-to-9 impression of quality, and how many of your cups were not uniform. Taste in at least three rounds as the cups cool.

**3. A dialed-in brew recipe for each.** Dose, water, ratio, grind, temperature, time. Show at least one change you made and WHY, in lesson 14's terms: what you tasted, whether you read it as strength or extraction, what you changed, and what happened.

**4. A blind call on one of the three.** Have someone pour it among two others, or shuffle samples yourself. Work lesson 21's order, commit in writing to roast, process and rough region, then reveal. If you were wrong, name the ONE observation that should have redirected you.

**5. The money, honestly.** For one bag, write what you can establish about who was paid what. If nothing is published and you could not find out, say so: that is a legitimate finding and scores as well as a fully traceable lot.

**6. Your price ceiling.** Across the three, where did more money stop buying you pleasure? Give a number and the evidence.

**The lower-caffeine version.** The same structure with three decaf coffees, which works for process and roast comparisons. Where you cannot find a decaf to match, use a caffeine-free herbal tea of a contrasting kind and say what you substituted and why. Graded the same way.

**What a strong submission looks like.** Specific, evidenced, and honest about at least one thing that went wrong. A submission where every brew was perfect on the first try did not test anything.`,
    },
    {
      slug: "coffee-review-and-sources",
      title: "24 · Cumulative review and sources",
      section: "Module 5 · Buying and deduction",
      objectives: [
        { text: "Restate the course's main findings, each with its source." },
        { text: "Find any source in the bibliography, with where to look in it." },
      ],
      successCriteria: ["You can answer the review card without looking back, and find the source for any claim in the bibliography."],
      body: `**Acidity is a sour taste, judged for amount and character.** The 2024 standard defines it that way; the old protocol called it brightness when favorable and sour when not. Lighter roasts keep more citric and malic acid.

**Dark roast is not higher in caffeine.** Caffeine is thermally stable; dark roasts taste more smoky, ashy and bitter.

**Cupping holds everything still.** 8.25 g per 150 mL, a grind slightly coarser than paper-filter drip, water at 93 ± 3°C, a crust unbroken for 3 to 5 minutes, a break with your nose over the cup, tasting from about 70°C in at least three rounds, five cups of each coffee.

**Describe, then judge.** The CVA's descriptive form records what is there; the affective form records your 1-to-9 impression of quality. The 80-point specialty line belongs to the old form.

**Bitterness is a taste; astringency is a feel,** filed under mouthfeel.

**Two species.** Robusta has about 1.4 to 1.8 times Arabica's caffeine and stands more heat; Arabica's single origin left it with very little genetic variation.

**Altitude is a stand-in for temperature,** and the studies of what it does to sugars and acids disagree. Climate change is projected to cut suitable area by about half, most at low latitudes and altitudes.

**Process:** natural dries the whole fruit, washed ferments the pulped beans under water, honey dries them with some mucilage on. All of them ferment.

**Roast level is set by color,** not by a temperature or a crack. The standard rejects underdeveloped, burnt and baked batches.

**Strength and extraction are different numbers.** The ratio sets strength. Sour goes with low extraction at high strength; bitter and roasty goes with high strength; weaker goes sweeter. Golden Cup: 1.15 to 1.35 percent strength, 18 to 22 percent extraction, 55 g per liter, 93°C.

**A filter cup is about 99 percent water,** and whether minerals change extraction itself is still argued.

**Freshness has a floor and a ceiling.** Whole beans degas for about a month; grinding releases most of the gas in minutes; a screw-cap pack kept its coffee freshest in one study.

**Origin names can be law** (Kona, Jamaica Blue Mountain, Colombian), **certifications set floors** (two different fair trade minimums), and the C price does not track a farm's costs.

**Blind: roast, then process, then region, hedged,** and record errors by type.

:::reveal Without looking back, name the three tastes in lesson 14's table, the number each is tied to, and the lever for each. ||| Sour and citrus-sharp in a strong cup: low extraction, so extract more (finer grind or longer contact in a drip brewer). Bitter, smoky and roasty: high strength, so more water for the same coffee. Weak but sweet: low strength, so more coffee if you want it stronger.

## Sources

**Cupping and the forms**
- ${SCA_102} Tier B, link. Locator: pp. 5 and 8 to 11. [Found with AI]
- ${SCA_CVA_FORMS} Tier A, may be reproduced without modification. Locator: pp. 1 to 4. [Found with AI]
- ${SCA_CVA_PAGE} Tier B, link. Locator: the page's opening section. [Found with AI]
- ${SCA_QGRADER} Tier B, link. Locator: the page's opening section. [Found with AI]
- ${SCAA_CUPPING_2015} Tier B, link to the archived copy. Locator: pp. 3 to 10. [Found with AI]
- ${GIULIANO_2021} Tier B, link. Locator: pp. 2 and 10. [Found with AI]

**Titles in other trades**
- ${CICERONE} Tier B, link. Locator: the page's first section. [Found with AI]
- ${SSI} Tier B, link. Locator: the home page's introduction. [Found with AI]

**Caffeine**
- ${FDA_CAFFEINE} Tier A, US federal work. Locator: the paragraphs on the 400 mg level and on decaf. [Found with AI]
- ${OLECHNO_2021} Tier A, CC BY 4.0. Locator: sections 1, 2.1 and 2.5. [Found with AI]

**The bean: species, place, process, roast**
- ${SCALABRIN_2020} Tier A, CC BY 4.0. Locator: abstract. [Found with AI]
- ${DAVIS_2012} Tier A, CC BY 4.0. Locator: Introduction, paragraphs 1 and 2. [Found with AI]
- ${BUNN_2015} Tier A, CC BY 4.0. Locator: abstract, p. 89; section 1, p. 90. [Found with AI]
- ${HU_2024} Tier A, CC BY 4.0. Locator: abstract.
- ${WCR_GEISHA} Tier B, link. Locator: the history section. [Found with AI]
- ${WCR_SL} Tier B, link. Locator: each page's History section and quality rating. [Found with AI]
- ${ICAFE} Tier B, link. Locator: PDF pp. 4 to 5. [Found with AI]
- ${SHEN_2023} Tier A, CC BY 4.0. Locator: section 1, p. 2. [Found with AI]
- ${SENINDE_2020} Tier A, CC BY 4.0. Locator: §1.3, §2, §4.1, §5.2, §6.1 and §6.4. [Found with AI]
- ${RUNE_2023} Tier A, CC BY 4.0. Locator: abstract and highlights. [Found with AI]

**Brewing, water and storage**
- ${SCAA_GOLDEN_CUP_2015} Tier B, link to the archived copy. Locator: p. 2. [Found with AI]
- ${LIANG_2021} Tier A, CC BY 4.0. Locator: abstract; Introduction; Methods. [Found with AI]
- ${SCAA_WATER_2009} Tier B, link to the archived copy. Locator: p. 2. [Found with AI]
- ${HENDON_2014} Tier B, link. Locator: PDF p. 4. [Found with AI]
- ${BRATTHALL_2024} Tier B, link. Locator: abstract. [Found with AI]
- ${CAMERON_2020} Tier B, link. Locator: p. 631. [Found with AI]
- ${SMRKE_2022} Tier A, CC BY 4.0. Locator: abstract; Introduction. [Found with AI]
- ${SMRKE_2018} Tier B, link. Locator: PDF p. 6. [Found with AI]

**Defects**
- ${WCR_PTD} Tier B, link (non-commercial license). Locator: PDF pp. 4 to 5. [Found with AI]
- ${HALE_2022} Tier A, CC BY 4.0. Locator: Background. [Found with AI]

**Labels, law and money**
- ${HRS_486} Tier B, link. Locator: subsection (d)(2)(A) and (B). [Found with AI]
- ${CORKER_2019} Tier B, link. Locator: Dkt. 155 at 2. [Found with AI]
- ${CORKER_2022} Tier B, link. Locator: Dkt. 663 at 1 and 2. [Found with AI]
- ${JACRA_2018} Tier B, link. Locator: regs. 2 and 21(1); First Schedule. [Found with AI]
- ${EU_1050_2007} Tier B, link. Locator: Annex, p. 8. [Found with AI]
- ${USPTO_COLOMBIAN} Tier A, linked rather than hosted. Locator: the Status and Owner sections. [Found with AI]
- ${USDA_COLOMBIA} Tier A, US federal work. Locator: p. 2.
- ${FI_PRICES} Tier B, link. Locator: pp. 9 to 10. [Found with AI]
- ${FTUSA_2026} Tier B, link. Locator: "Fair Trade Coffee Program Updates". [Found with AI]
- ${BACON_2008} Tier C, cite only. Locator: abstract, p. 259; Conclusions.
- ${ICO_NOV_2026} Tier B, link. Locator: pp. 1 to 2.
- ${BAROMETER_2026} Tier B, link. Locator: pp. 6, 12 and 13.`,
    },
  ],
};

/** Every flight in this course, in order. Read by the Taster's Journal ebook (scripts/build-tasters-journal.ts),
 *  so the journal's flight pages print what the course itself asks for; nothing is seeded from it. */
export const COFFEE_FLIGHTS: readonly Flight[] = [FLIGHT_0, FLIGHT_1, FLIGHT_2, FLIGHT_3, FLIGHT_4, FLIGHT_5, FLIGHT_6, FLIGHT_7];

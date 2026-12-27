// Source-verification checks — the committed index of facts in the catalog that need a PRIMARY
// source, and that Claude could not get to.
//
// THE PROBLEM THIS SOLVES. This catalog's rule is that every claim is cited. Some claims can only be
// pinned by someone with access Claude does not have: a paywalled code section, a phone call to a
// county clerk, a regulator who answers email, a trade body's current standard behind a login. Until
// now those were prose caveats inside a lesson ("verify before relying on this"), which is honest and
// unactionable: no list exists, nothing records whether it was ever done, and the hedge ships to
// learners forever.
//
// HOW IT WORKS. Check definitions live here, committed, so the editorial call is reviewable in a
// diff. BAM answers them at /admin/research, which writes status and answer to
// `course_research_checks`. Claude reads the answers back with `pnpm research:list`, updates the
// lesson, and DELETES the check from this file. The list shrinking is the progress bar, exactly like
// the standards-coverage and length-tell ratchets.
//
// TO ADD A CHECK: append an entry. Do it whenever you write a lesson sentence containing a hedge you
// cannot resolve yourself. A hedge in a lesson without a check here is a hedge nobody will ever
// clear.

export type ResearchCheckStatus = "open" | "verified" | "corrected" | "blocked";

export const RESEARCH_CHECK_STATUS_LABEL: Record<ResearchCheckStatus, string> = {
  open: "Open, nobody has looked",
  verified: "Verified against a primary source",
  corrected: "Course was wrong, corrected",
  blocked: "Tried, could not settle it",
};

export interface ResearchCheck {
  /** Stable key and the join key for course_research_checks.check_key. Never renumber. */
  key: string;
  /** Course slug this affects, or a group label when it spans several. */
  course: string;
  /**
   * Slug of the lesson the hedge is actually in, when it is known. OPTIONAL, and unset means
   * "nobody recorded it", which /admin/research says in those words.
   *
   * WHY IT IS FILLED IN BY HAND. A reviewer is being asked to settle a hedge and cannot read the
   * sentence that hedges, so the board needs to link to the lesson. A check only carries a course,
   * so the lesson has to come from somewhere, and keyword-matching one and printing it as fact is
   * the worst option available: a wrong location sends the reviewer to the wrong page and they have
   * no reason to doubt it. `pnpm locate:research-checks` reports which lessons contain a check's
   * quoted phrases and statute numbers, WITH the matching sentence, and a human writes this field
   * after reading that evidence. Some checks span a whole course, or name a course that does not
   * exist yet, and those legitimately stay unset forever.
   */
  lesson?: string;
  /**
   * The verbatim hedging sentence from the lesson, when one was recorded.
   *
   * The board verifies it against the live lesson before showing it, and says plainly when it no
   * longer appears: a check whose sentence has been rewritten out of the course is stale, and that
   * is worth knowing before spending an afternoon on a phone call to settle it.
   */
  quote?: string;
  /** Short label for the list. */
  title: string;
  /** How urgent, in terms of what is at stake if the current text is wrong. */
  severity: "high" | "medium" | "low";
  /** The precise question. One question, answerable. */
  question: string;
  /** The sentence or claim currently in the course, so BAM can see exactly what is at stake. */
  claim: string;
  /** What breaks, or who is misled, if the current text is wrong. */
  stakes: string;
  /** Exactly what Claude needs back to close this. Be specific: a quote, a number, a URL, a date. */
  needs: string[];
  /** Where to look. Primary sources first. */
  where: string[];
}

export const RESEARCH_CHECKS: ResearchCheck[] = [
  {
    key: "ga-ssepf8-gloss",
    title: "What does Georgia SSEPF8 actually say?",
    course: "banking-and-the-unbanked",
    severity: "medium",
    claim:
      "src/lib/standards/data/ga.ts glosses Georgia SSEPF8 as (investing) inside a notClaimed body that is published to teachers.",
    question:
      "What does Georgia SSEPF8 actually say? The gloss has flipped between 'how earnings are determined' and 'investing' three times inside merge conflict resolutions, and it is currently 'investing' with no evidence behind it either way.",
    stakes:
      "It is UNFALSIFIABLE inside this repo, which is why it survived. SSEPF8 is unclaimed, so fetch-or-do-not-cite means no verbatim text for it exists anywhere in the codebase, and the string SSEPF8 appears EXACTLY ONCE in the whole repository: in that parenthesis, describing itself. Nothing can contradict it, no guard can see it, and it is asserted to Georgia teachers as a reason the catalog does not claim that standard. A wrong gloss makes the refusal read as a refusal of something else.",
    needs: [
      "The verbatim text of SSEPF8 from the Georgia Standards of Excellence, Personal Finance and Economics, course code 45.061",
      "Whether the gloss should be corrected, or dropped entirely since the standard is unclaimed and the parenthetical adds nothing a reader can verify",
    ],
    where: [
      "The canonical GaDOE PDF at lor2.gadoe.org, which resolved for the housing-standards pass on 2026-08-28",
      "src/lib/standards/data/ga.ts, the notClaimed entry listing the unclaimed SSEPF standards",
    ],
  },
  // ── Surplus Funds Basics ──────────────────────────────────────────────────────────────────────
  {
    key: "ga-pay-direct-rule",
    course: "surplus-funds-basics",
    lesson: "surplus-georgia",
    quote:
      'Located funds must be paid directly to the owner and may not be paid to the finder, "whether pursuant to a duly executed power of attorney or otherwise"',
    title: "Georgia: must recovered funds be paid directly to the owner?",
    severity: "high",
    question:
      "Does O.C.G.A. § 44-12-224 (or a related provision) actually require that located property be paid directly to the owner and NOT to the finder, including under a power of attorney? Quote the operative sentence.",
    claim:
      "The course states, marked as reported rather than verified, that funds must be paid directly to the owner and may not be paid to the finder, 'whether pursuant to a duly executed power of attorney or otherwise.'",
    stakes:
      "This is the single most operationally consequential item in the course. If it holds, an operator cannot net their fee at source: they invoice and carry collection risk on every file, which changes cash flow, the contract and how much working capital is needed before the first fee arrives. Teaching the wrong answer sends someone into Georgia with a business model that does not work.",
    needs: [
      "The exact statutory sentence, quoted, with the code section and subsection",
      "Whether it applies only to property already delivered to the commissioner, or more broadly",
      "The URL of the primary source you read it in, and the date you read it",
    ],
    where: [
      "Georgia General Assembly's own code site, rather than Justia or FindLaw",
      "Georgia Department of Revenue unclaimed property program, which may state it plainly",
      "A call to the Georgia DOR unclaimed property office",
    ],
  },
  {
    key: "ga-county-held-finder-rules",
    course: "surplus-funds-basics",
    lesson: "surplus-georgia",
    quote:
      "Whether Georgia regulates finders for county-held excess funds, as distinct from state-held unclaimed property, is not established here.",
    title: "Georgia: are finders regulated for COUNTY-held excess funds?",
    severity: "high",
    question:
      "Does any Georgia rule cap fees, require registration, or impose a waiting period for someone assisting with COUNTY-held excess funds under O.C.G.A. § 48-4-5, as distinct from state-held unclaimed property under § 44-12-224?",
    claim:
      "The course says plainly that this is not established, and treats the 10 percent cap and 24-month unenforceability as applying to state-held property only.",
    stakes:
      "It is the one hole in the three-state comparison table. If county-held funds are unregulated, Georgia is a materially better market than the course implies before the five-year cliff. If they are regulated and the course says nothing, a learner could charge an unlawful fee.",
    needs: [
      "Yes or no, with the code section if yes",
      "If yes: the cap, any registration requirement, and any waiting period",
      "Whether the Claimant Designated Representative registration introduced 1 July 2024 reaches county-held funds",
    ],
    where: [
      "Georgia code, Title 48 Chapter 4 and Title 44 Chapter 12",
      "Georgia DOR guidance on Claimant Designated Representatives",
      "A call to one county tax commissioner's office, which will know what they require in practice",
    ],
  },
  {
    key: "fl-197582-tax-deed-clock",
    course: "surplus-funds-basics",
    lesson: "surplus-florida",
    quote:
      "Reported requirements, and this one has not been read against the primary text yet, so verify before relying on it: claimants have 120 days from the date of the notice to file with the clerk, and claims other than the property owner's that miss the 120th day are barred.",
    title: "Florida: the 120-day tax deed surplus clock",
    severity: "medium",
    question:
      "In Fla. Stat. § 197.582, is the claim period 120 days from the date of the NOTICE, and are non-owner claims barred after it while the property owner is treated differently? Quote the operative subsection.",
    claim:
      "The course states this as reported from secondary sources, and explicitly says it has not been read against the primary text.",
    stakes:
      "A wrong deadline is the failure mode that permanently costs a homeowner their money, and it is the number a learner is most likely to repeat to someone.",
    needs: [
      "The operative sentence quoted, with the subsection",
      "Confirmation of what event starts the clock, notice date versus sale date",
      "How the property owner's position differs from other claimants",
    ],
    where: [
      "flsenate.gov statutes for the current year, section 197.582",
      "A Florida clerk of court's tax deed surplus page, which usually restates the rule",
    ],
  },
  {
    key: "tx-attorney-referral-fees",
    course: "surplus-funds-basics",
    lesson: "surplus-texas",
    quote:
      "Note that attorneys generally may not split fees with non-lawyers under the rules of professional conduct, so a referral-fee arrangement needs its own check with a Texas lawyer.",
    title: "Texas: can a non-attorney take a referral fee from an attorney?",
    severity: "medium",
    question:
      "Under the Texas Disciplinary Rules of Professional Conduct, may a Texas attorney pay a referral fee to a non-attorney who sends them an excess-proceeds client, and if not, what arrangements are permitted?",
    claim:
      "The course offers 'free information plus referral to an attorney' as one of three lawful Texas models, and flags that fee-splitting with non-lawyers is generally prohibited and needs its own check.",
    stakes:
      "It determines whether Texas can be a revenue market at all for a non-attorney, or only a goodwill one. The course currently leaves it open, which is honest but unhelpful to someone planning.",
    needs: [
      "The rule number and what it permits or prohibits",
      "Whether any arrangement, such as employment or a marketing fee, is permitted instead",
      "A Texas lawyer's read, since this is a professional-conduct question rather than a statute lookup",
    ],
    where: [
      "State Bar of Texas, Disciplinary Rules of Professional Conduct",
      "The lawyer you engage for the review, as question one",
    ],
  },

  // ── Sommelier series ──────────────────────────────────────────────────────────────────────────
  {
    key: "rioja-ageing-ladder",
    course: "bvc-taster-wine",
    lesson: "somm-reading-old-world-labels",
    quote:
      "For red Rioja the ladder runs roughly two, three and five years total, with one, one and two of those in oak, and the exact requirements are set and periodically revised by the Consejo Regulador",
    title: "Rioja: current minimum ageing for Crianza, Reserva, Gran Reserva",
    severity: "medium",
    question:
      "What are the CURRENT minimum total ageing and minimum barrel ageing periods for red Rioja at Crianza, Reserva and Gran Reserva, per the Consejo Regulador?",
    claim:
      "The lesson gives the ladder as 'broadly two, three and five years total, with one, one and two of those in barrel' and tells the reader to check the current rules because they are periodically revised.",
    stakes:
      "Low harm, since the lesson already hedges and the ladder's ORDER is the teaching point. But a course that prints approximate numbers when exact ones exist is doing less than it could.",
    needs: [
      "The current figures for red, and whether white and rosado differ",
      "The date of the most recent revision",
      "A link to the Consejo Regulador's own statement of them",
    ],
    where: ["Consejo Regulador DOCa Rioja, riojawine.com", "The DOCa Rioja reglamento itself"],
  },
  {
    key: "taster-tongue-locations",
    course: "bvc-taster-wine",
    lesson: "somm-the-grid",
    quote: "Sweetness at the tip of the tongue, arriving first.",
    title: "Tasters: is sweetness really felt \"at the tip of the tongue\"?",
    severity: "medium",
    question:
      "Does current taste research support teaching that sweetness is felt at the tip of the tongue, or is that the old \"tongue map\" error, with receptors for every basic taste found across the whole tongue and regional differences modest?",
    claim:
      "The Wine Taster's recall card for Flight 0 answers \"where in the mouth each is felt\" with \"Sweetness at the tip of the tongue, arriving first\". The Coffee Taster's Flight 0 said sweetness \"lands at the front of the tongue\" until 2026-12-14, when that location was taken out.",
    stakes:
      "The How to Taste Anything brief (2026-12-14) found the tongue map to be a long-repeated error, traced to a 1901 thesis replotted in a 1942 textbook. A tasting series that teaches it in its first flight undercuts the course meant to correct it. The card's prompt asks for a location, so the fix is a rewritten answer (never a reworded prompt, which would reset learners' history), made when the Wine Taster is rebuilt in wave 4.",
    needs: [
      "What the receptor and psychophysics literature says about regional differences in sweet sensitivity, with the passage",
      "A replacement answer for the card that is true and still answers its prompt (where acidity, tannin and body are felt is a separate question: salivation, drying and weight are not tastes)",
    ],
    where: [
      "Spence, C. (2022). The tongue map and the spatial modulation of taste perception. Current Research in Food Science, 5 (open access)",
      "Chandrashekar, J., Hoon, M. A., Ryba, N. J. P., & Zuker, C. S. (2006). The receptors and cells for mammalian taste. Nature, 444, 288-294",
      "plans/future-courses/bvc-taster/2026-12-14-bvc-taster-how-to-taste-brief.md, section 2, lesson 3, and its research notes",
    ],
  },
  {
    key: "bvc-coffee-dated-figures-2027",
    course: "bvc-taster-coffee",
    lesson: "coffee-reading-a-bag",
    quote: "USD 1.40 a pound; USD 2.00 for new contracts signed on or after February 1, 2027",
    title: "Coffee Taster: re-read the dated prices and the Kona rule in 2027",
    severity: "low",
    question:
      "Are lesson 19's dated figures still current: Fairtrade International's minimum price table, Fair Trade USA's floor after February 1, 2027, the ICO's latest monthly prices, Hawaii's Kona blend rule after July 1, 2027, and the flights' December 2026 price bands?",
    claim:
      "Lesson 19 prints each figure with its date, and lesson 1 says the flight price bands are this course's own December 2026 estimates of US retail.",
    stakes:
      "LOW while the dates are printed: a dated figure is old, not wrong. Two rules change on known dates in 2027 (Fair Trade USA's floor on February 1, Hawaii's Kona minimum on July 1), and after each the lesson should state the rule in force rather than the one coming. Rubric D11.",
    needs: [
      "Fairtrade International's current table, its version date, and the coffee rows (pp. 9 to 10 in the 16 November 2026 edition)",
      "Fair Trade USA's floor after February 1, 2027",
      "The ICO's latest Coffee Market Report: composite indicator, New York ICE Arabica and London ICE Robusta",
      "Hawaii Revised Statutes 486-120.6(d)(2) after July 1, 2027",
      "A spot check of the flights' price bands against US retail",
    ],
    where: [
      "fairtrade.net, Fairtrade minimum price and premium table",
      "fairtradecertified.org, Fair Trade coffee program updates",
      "ico.org, Coffee Market Report",
      "data.capitol.hawaii.gov, HRS 486-120.6",
    ],
  },
  {
    key: "norc-child-labour-figure",
    course: "bvc-taster-chocolate",
    lesson: "choc-ethics",
    quote:
      "estimated approximately 1.56 million children in child labor in cocoa production in those two countries in the 2018/19 season, with a large majority engaged in hazardous work as defined by the survey",
    title: "Chocolate: the 1.56 million child labor figure and its survey years",
    severity: "high",
    question:
      "Does the NORC at the University of Chicago report state approximately 1.56 million children in child labor in cocoa production in Côte d'Ivoire and Ghana, and for which survey year?",
    claim:
      "The course states roughly 1.56 million children in child labor in cocoa in those two countries in 2018/19, with a large majority in hazardous work.",
    stakes:
      "This is the most serious factual claim in the sommelier series and it concerns real harm to real children. Getting the number or the years wrong, in either direction, is worse than not citing a number at all. It is also the claim most likely to be quoted back at BAM.",
    needs: [
      "The figure as the report states it, with the page or table",
      "The exact survey year or years it covers",
      "Whether a more recent NORC or successor survey has since superseded it",
    ],
    where: ["norc.org, the cocoa child labor report", "US Department of Labor, which commissioned it"],
  },

  // ── Better Vice Club, Episode 13: Sake (found by the Sake Taster brief, 2026-12-14) ──────────
  {
    key: "bvc-sake-polishing-ratio-label-law",
    course: "sake",
    quote: "The polishing ratio is required on the label by law.",
    title: "Sake: is the polishing ratio required on every label?",
    severity: "medium",
    question:
      "Does Japanese law require the rice polishing ratio on every sake label, or only on special designation sake (tokutei meishoshu)?",
    claim: "Episode 13, \"The Polishing Ratio\": \"The polishing ratio is required on the label by law.\"",
    stakes:
      "The Sake Taster brief read the National Tax Agency's labeling standard: since the 2003 revision (in force 2004) the ratio is required next to the ingredients on special designation sake, and the NTA's list of items required on every sake does not include it. A learner told every bottle must show it will misread an ordinary bottle that lawfully does not.",
    needs: ["The NTA labeling standard's passage on which sake must show the polishing ratio, with its section", "The corrected sentence for the episode's rebuild"],
    where: [
      "National Tax Agency, labeling standards for sake (seishu no hyoji kijun), English and Japanese pages",
      "plans/future-courses/bvc-taster/2026-12-14-bvc-taster-sake-brief.md, section 4, and its research notes",
    ],
  },
  {
    key: "bvc-sake-table-sake-70-percent",
    course: "sake",
    quote: "Basic table sake leaves 70 percent or more of the grain.",
    title: "Sake: is any grade defined by \"70 percent or more\"?",
    severity: "medium",
    question:
      "Is any sake grade defined as keeping 70 percent or more of the grain, or does the standard set honjozo at 70 percent or less, with ordinary sake only described as about 70 percent?",
    claim:
      "Episode 13, \"The Polishing Ratio\": \"Basic table sake leaves 70 percent or more of the grain\", and its takeaway that the ratio \"defines the grades: table sake at 70 percent or more.\"",
    stakes:
      "The brief found no designation defined by \"70 percent or more\": honjozo must be 70 percent or less, the NTA's 2026 training text calls ordinary sake \"about 70 percent\" (p. 56), and the NTA overview says rice for sake is often milled to 75 percent or less. The episode states a threshold as a definition the law does not contain.",
    needs: ["The NTA's designation table with the honjozo threshold", "The NTA training text's wording for ordinary sake, with its page", "The corrected sentence and takeaway"],
    where: ["National Tax Agency, special designation sake standards", "National Tax Agency, 2026 sake training text, p. 56"],
  },
  {
    key: "bvc-sake-daiginjo-twice-the-rice",
    course: "sake",
    quote: "So to make the same amount of daiginjo as basic sake, you need roughly twice the rice (Gauntner, 2002).",
    title: "Sake: does daiginjo need \"roughly twice the rice\"?",
    severity: "low",
    question:
      "Compared with an ordinary sake milled to about 70 percent, how much more brown rice does a daiginjo milled to 50 percent need for the same amount of milled rice, and what does Gauntner (2002) actually say?",
    claim:
      "Episode 13, \"The Polishing Ratio\" and \"The Toji Guild\": daiginjo needs \"roughly twice the rice\" of basic sake (Gauntner, 2002).",
    stakes:
      "From the verified ratios, the same weight of milled rice takes about 1.4 times the brown rice (70 / 50), not twice; it is twice only against unmilled rice. The real gap may be larger because ginjo brewing leaves more lees, but no source the brief opened gives \"twice\". Gauntner (2002) was not opened.",
    needs: ["Gauntner (2002)'s passage, with the page", "Whether any primary source supports \"twice\" for the finished volume", "The corrected sentence in both lessons"],
    where: ["Gauntner, J. (2002), the book the episode cites", "National Tax Agency, 2026 sake training text, on lees and yields"],
  },
  {
    key: "bvc-sake-national-mold",
    course: "sake",
    quote: "It named a national mold.",
    title: "Sake: did \"Japan\" name a national mold in 2006?",
    severity: "medium",
    question:
      "Who named koji fungi \"the national fungi\" in 2006: the Japanese state, or the Brewing Society of Japan's scientific conference, and was it one species or koji fungi as a group?",
    claim:
      "Episode 13, \"Koji, the National Mold\": \"In 2006, Japan did something no other country has done. It named a national mold.\"",
    stakes:
      "The peer-reviewed account the brief read (Yamashita, 2021) says \"the Scientific Conference of Brewing Society of Japan deemed koji fungi 'the national fungi' in 2006\": a scientific society, not the state, and a group, not one species. The episode turns a society's declaration into a national act, the kind of overstatement the rebuild exists to remove.",
    needs: ["The Brewing Society of Japan's own record of the 2006 declaration, or Yamashita (2021) with its page", "The corrected sentence"],
    where: ["Brewing Society of Japan (Nihon Jozo Kyokai), its 2006 declaration", "Yamashita, H. (2021), the peer-reviewed account the Sake Taster brief cites"],
  },

  // ── Storytelling / Documentarian ──────────────────────────────────────────────────────────────
  {
    key: "documenters-permission",
    course: "civic-documentation (planned)",
    title: "Documenters: tell City Bureau and Mirror Indy the course exists",
    severity: "medium",
    question:
      "Are City Bureau and Mirror Indy content for a paid course to teach the Documenters practice from their published Field Guide, citing it and directing learners to apply to the real program?",
    claim:
      "The planned Civic Documentation course is built on the Field Guide's structure and standards, cites them, and sends learners to documenters.org to apply. It claims no endorsement and no affiliation.",
    stakes:
      "The course is a benefit to them, since it produces trained applicants for a program that trains and pays people. That is exactly why it should not arrive as a surprise. It is also a rights question about how much of the Guide may be quoted rather than taught.",
    needs: [
      "A reply from City Bureau (documenters@citybureau.org) and Mirror Indy (documenters@mirrorindy.org)",
      "Any wording they want used, or want avoided, when the course names them",
      "Whether they object to the course pointing learners at the Indianapolis program",
    ],
    where: [
      "documenters@citybureau.org and documenters@mirrorindy.org",
      "The Field Guide's own Contact us section",
    ],
  },

  // ── Civics ────────────────────────────────────────────────────────────────────────────────────
  {
    key: "trump-v-barbara-status",
    course: "citizenship-naturalization",
    lesson: "birthright-citizenship",
    quote:
      "the Supreme Court struck down a 2025 executive order that had sought to limit birthright citizenship",
    title: "Trump v. Barbara: current status and whether the lesson still holds",
    severity: "high",
    question:
      "What is the current procedural status of Trump v. Barbara (decided 30 June 2026), including any rehearing petition or further proceedings, and does the lesson's description of the holding and the vote split remain accurate?",
    claim:
      "The lesson describes the Court striking down the 2025 executive order 6-3, splitting 5-4 on the underlying constitutional question, and itself tells the reader to confirm the current status because further proceedings were reported as of July 2026.",
    stakes:
      "A civics course teaching birthright citizenship is exactly where being out of date is least acceptable, and the lesson currently carries its own hedge, which is a signal it is unfinished rather than a solution.",
    needs: [
      "Current status: final, rehearing pending, or further proceedings",
      "Confirmation of the vote split as described",
      "Whether anything in the holding has been narrowed or clarified since",
    ],
    where: ["supremecourt.gov docket for the case", "The Court's opinion and any subsequent orders"],
  },
  {
    key: "baltimore-grant-figures",
    course: "baltimore-chain",
    title: "Baltimore: are the grant figures still current?",
    severity: "low",
    question:
      "Are the grant amounts and program names cited in the Baltimore course still accurate, and are the programs still running?",
    claim:
      "The course tells the learner to re-check every figure before relying on it, since grants change.",
    stakes:
      "Grant programs change or close, and a learner acting on a closed program wastes real effort. Low severity only because the lesson already tells them to check.",
    needs: [
      "For each program named: still running, yes or no",
      "Current amounts if changed",
      "The program page URL and the date checked",
    ],
    where: ["The administering agency's own site for each program"],
  },

  // ── Pricing anchors (src/lib/market-comparison.ts) ───────────────────────────────────────────
  // These differ from every other check in this file: they do not fix a sentence in a lesson, they
  // clear a number used to REASON about our own prices, and gate whether that number may ever be
  // quoted publicly. BAM said he would verify prices himself, so they live on the same list he
  // already works, /admin/research, rather than in a separate doc nobody opens.
  //
  // Each `price-*` key matches a MarketComparison `key`. When one is answered, update the entry's
  // price + gatheredOn, flip `needsVerification` to false, and DELETE the check from this file.
  {
    key: "price-dla-part-107",
    course: "pricing: market anchors",
    title: "Drone Launch Academy, Part 107 exam prep, current price?",
    severity: "medium",
    question:
      "What does Drone Launch Academy charge TODAY for its FAA Part 107 Exam Prep course, at full list price and at any standing discount?",
    claim:
      "market-comparison.ts records $199 as of 2026-08-04, and the Drone Services bundle's justification says $99 'undercuts their $199 exam prep ALONE'.",
    stakes:
      "This is the single comparison the drone bundle's price is argued from. If their real price is $99 on a standing sale, our headline is wrong and the bundle is mispriced. It is also the number most likely to end up in marketing copy, where a wrong figure about a named competitor is worse than no figure.",
    needs: [
      "Current list price in USD",
      "Any standing or seasonal discount, and what it reduces to",
      "The URL and the date checked",
    ],
    where: ["dronelaunchacademy.com course/pricing pages", "Their checkout, which is the only authoritative price"],
  },
  {
    key: "price-dla-roof-inspection",
    course: "pricing: market anchors",
    title: "Drone Launch Academy, Aerial Roof Inspection Pro: price, and what $499 actually buys",
    severity: "medium",
    question:
      "What is the current price of Aerial Roof Inspection Pro, and what does it include that our planned drone-roof-property-and-claims course does not, sample reports, client deliverables, an industry affiliation, live support?",
    claim:
      "market-comparison.ts records $499 as of 2026-08-04 and notes the $499-vs-$29 gap is 'worth investigating rather than boasting about'.",
    stakes:
      "The widest gap in the comparison table, so it is both our best marketing line and our biggest blind spot. If $499 buys sample deliverables and report templates, that is a real product gap in course 07 worth closing before launch, a competitive-intelligence answer, not just a price.",
    needs: [
      "Current price",
      "The course's syllabus or module list",
      "Whether it ships templates, sample reports, or any credential",
      "URL and date checked",
    ],
    where: ["dronelaunchacademy.com", "Their sales page's curriculum section", "Buying it once is a legitimate way to answer this"],
  },
  {
    key: "price-pilot-institute-part-107",
    course: "pricing: market anchors",
    title: "Pilot Institute, Part 107 and the Part 107 + Business bundle: standing prices?",
    severity: "medium",
    question:
      "What are Pilot Institute's standing (non-promotional) prices for the Part 107 course and for the Commercial Drone Pilot Bundle (Part 107 + Drone Business)?",
    claim:
      "market-comparison.ts records ~$149 as of 2026-08-04 with a note that it was 'reported as a LIMITED-TIME reduction', and that the full bundle price could not be established.",
    stakes:
      "The least reliable figure in the table, and the most structurally relevant one: their Part 107 + business bundle is EXACTLY the shape of our Drone Services bundle, so it is the closest thing to a direct competitor our $99 has. Getting this wrong misprices the flagship bundle.",
    needs: [
      "Standing price of the Part 107 course",
      "Price of the Part 107 + Drone Business bundle",
      "What the business half covers, module by module",
      "URL and date checked",
    ],
    where: ["pilotinstitute.com course and bundle pages"],
  },
  {
    key: "price-udemy-virtual-tours",
    course: "pricing: market anchors",
    title: "Udemy 360/virtual-tour courses, what do they ACTUALLY sell for?",
    severity: "low",
    question:
      "What is the typical effective (post-discount) price of the main 360 / virtual-property-tour courses on Udemy, observed across a few visits rather than at one moment?",
    claim:
      "market-comparison.ts records a $49.99 list price and already warns that 'Udemy's real price after discount is frequently under $20, so the honest comparison for our $19 fundamentals course is about the same money, much more course'.",
    stakes:
      "Our $19 fundamentals course and the $49 360 bundle are both anchored here. Udemy list prices are close to fictional; if the real price is $15, the 360 bundle is competing on volume and quality rather than on price, which changes how it should be marketed.",
    needs: [
      "Observed effective prices on 2-3 separate days",
      "The course URLs",
      "Dates checked",
    ],
    where: ["udemy.com, checked logged-out, on more than one day"],
  },
  {
    key: "price-dla-connect-membership",
    course: "pricing: market anchors",
    title: "Drone Launch Connect, what does the $348/year membership actually include?",
    severity: "low",
    question:
      "What does Drone Launch Academy's Connect community membership include at $348/12 months, job leads, referrals, live calls, course access?",
    claim:
      "market-comparison.ts records $348/12mo and states plainly that 'theirs buys a PEER COMMUNITY... ours buys a CONTENT CATALOG. Do not present $99 vs $348 as like-for-like.'",
    stakes:
      "This is the clearest case of a competitor charging more for something we do not offer at all. The answer decides a product question, not just a price one: whether all-access should ever include a community, and whether $99/year is underpriced if it did.",
    needs: [
      "Current price and term",
      "What membership includes",
      "Whether course access is bundled with it",
      "URL and date checked",
    ],
    where: ["dronelaunchacademy.com membership/community pages"],
  },
  {
    key: "price-coursera-range",
    course: "pricing: market anchors",
    title: "Coursera single-course range, is $39-79 still right?",
    severity: "low",
    question:
      "What is the current price range for a single self-paced Coursera course with a certificate, and has the model shifted further toward subscription-only (Coursera Plus)?",
    claim:
      "course-pricing.ts has anchored the whole catalog's tier ladder on 'Coursera $39-79 (with a certificate)' since the original pricing turn, and market-comparison.ts flags the range as predating this turn.",
    stakes:
      "This anchor sets the ceiling for the ENTIRE catalog, not just this series, every Core and Premium price is justified relative to it. If Coursera has moved to subscription-only, the comparison our tier ladder rests on no longer exists and the ladder needs rethinking.",
    needs: [
      "Current single-course price range",
      "Whether single-course purchase is still offered at all",
      "Coursera Plus pricing, since that is now the closer analogue to our all-access",
      "Date checked",
    ],
    where: ["coursera.org, logged out"],
  },

  // ── Here Be Dragons: Writing the World (plans/58) ──────────────────────────────────────────────
  // Both filed by the course's own author, who flagged them rather than shipping a citation it could
  // not stand behind. This is the rule working as intended: a hedge with no check is a hedge nobody
  // will ever clear.
  {
    key: "wtw-nasa-alh84001-release-title",
    course: "writing-the-world",
    lesson: "press-release-institutional-voice",
    quote:
      "On 7 August 1996, more than a week before the paper appeared in print, NASA held a press conference at its Washington headquarters to announce the ALH84001 findings.",
    title: "Exact title of the 1996 NASA ALH84001 press release",
    severity: "medium",
    question:
      "What was the exact title and release date of the NASA press release announcing the ALH84001 Martian meteorite findings in August 1996?",
    claim:
      "Lesson 5 (the press release) cites it as: National Aeronautics and Space Administration. (1996, August 7). Meteorite yields evidence of primitive life on early Mars. The date and the event are solid. The exact release TITLE is the part that was not verified against NASA's own archive.",
    stakes:
      "Lesson 5 is the course's worked example of institutional voice, and it teaches students to trace a claim back to its source document. A misquoted title in the one lesson about citing precisely would be the most self-undermining error the course could ship. It is also an ELA capstone whose standards claims rest on modeling WHST.11-12.8.",
    needs: [
      "The verbatim release title",
      "The release date and any release number",
      "A stable URL in NASA's newsroom or history archive",
    ],
    where: [
      "NASA newsroom archive, nasa.gov",
      "NASA History Division online reference collection",
      "The Internet Archive capture of nasa.gov from August 1996",
    ],
  },
  {
    key: "wtw-orwell-horizon-citation",
    course: "writing-the-world",
    lesson: "the-missing-actor",
    quote: "Orwell, G. (1946). Politics and the English language. Horizon, 13(76), 252-265.",
    title: "Volume, issue and page range for Orwell's Politics and the English Language",
    severity: "low",
    question:
      "What are the correct volume, issue and page numbers for George Orwell's Politics and the English Language as first published in Horizon in April 1946?",
    claim:
      "Lesson 9 (the passive voice and the missing actor) and lesson 10 cite it as Horizon, 13(76), 252-265. The essay, the journal and the year are not in doubt; the volume, issue and page range were not confirmed against the issue itself.",
    stakes:
      "Low stakes for the argument, which does not depend on the pagination, but this is the lesson that teaches citation as an instruction to a reader with a job. A wrong page range here is a small error in exactly the place a sharp student will check.",
    needs: ["Volume number", "Issue number", "First and last page"],
    where: [
      "A library copy or scan of Horizon vol. 13 (1946)",
      "The Orwell Foundation, which reproduces the essay with publication details",
      "Any scholarly edition of Orwell's essays, which will carry the original citation",
    ],
  },

  // ── Here Be Dragons: Wrong for Good Reasons (plans/58) ─────────────────────────────────────────
  {
    key: "wfgr-tharp-dismissal-quotation",
    course: "wrong-for-good-reasons",
    lesson: "who-gets-believed",
    quote:
      "Working that way she identified the mid-ocean rift valley and argued it was continuous, and by her own account the finding was initially waved off.",
    title: "What Marie Tharp was actually told when she first mapped the rift valley",
    severity: "medium",
    question:
      "Is there a documented, sourceable quotation for the reaction Marie Tharp received when she first identified the rift valley in the Mid-Atlantic Ridge, and what exactly was said?",
    claim:
      "Lesson 15 (who gets believed) currently PARAPHRASES the reaction as her being waved off, rather than quoting the widely repeated line, because the famous wording is reported in secondary retellings more often than it is documented.",
    stakes:
      "Lesson 15 is the course's who-gets-believed lesson, and lesson 9 of course 1 teaches that repetition is not corroboration. Printing a much-repeated quotation without a source would break the series' own rule in the lesson least able to afford it. The paraphrase is safe but weaker than the real thing would be.",
    needs: [
      "A quotation with a documented source (Tharp's own writing, an interview transcript, or an archival record)",
      "Or confirmation that no such documented wording exists, in which case the paraphrase stays and this check closes as blocked",
    ],
    where: [
      "Tharp, M. (1999). Connect the dots: Mapping the seafloor and discovering the mid-ocean ridge, in Lamont-Doherty's own published memoir collection",
      "Lamont-Doherty Earth Observatory archives, Columbia University",
      "Hali Felt's biography Soundings (2012), checking ITS sourcing rather than treating it as the source",
    ],
  },
  {
    key: "wfgr-letronne-1834-citation",
    course: "wrong-for-good-reasons",
    lesson: "irving-1828",
    quote:
      "In 1834, the French scholar Antoine-Jean Letronne published an influential essay arguing that the Church Fathers had held a flat earth.",
    title: "Full citation for Letronne's 1834 essay on medieval cosmography",
    severity: "low",
    question:
      "What are the journal, volume and page numbers for J. A. Letronne's 1834 essay on the cosmographical opinions of the Church Fathers?",
    claim:
      "Lesson 4 credits Letronne (1834) alongside Washington Irving as a co-originator of the flat-earth myth, so the story is not told as a single-author invention. The citation currently omits volume and page numbers rather than guessing them.",
    stakes:
      "Low: the argument does not depend on the pagination, and naming Letronne at all is what keeps the lesson from oversimplifying its own myth-busting. But an incomplete citation in a course about tracing claims to their origin is a visible weak spot for a careful reader.",
    needs: ["Journal title", "Volume and year", "First and last page"],
    where: [
      "Russell, J. B. (1991). Inventing the flat earth, whose notes cite Letronne directly",
      "Revue des Deux Mondes archives for 1834",
      "Gallica, the Bibliothèque nationale de France digital library",
    ],
  },

  // ── How We Know What's Out There (SCI-02) ─────────────────────────────────────────────────────
  // The physics in this course is settled and citable. The BIOGRAPHY is where the risk is, and the
  // She Did the Work audit is the precedent: 14 factual errors in one social calendar, several
  // about living people. Popular science history is worse, because a good anecdote gets repeated
  // for a century before anyone checks it. Each lesson below HEDGES IN THE TEXT rather than
  // asserting, and tells the learner it is hedging, which is the subject of the course being
  // modelled rather than a disclaimer bolted on. Close a check by fixing the lesson and DELETING
  // the entry.
  {
    key: "banneker-lenfant-plan",
    course: "how-we-know-whats-out-there",
    lesson: "banneker-and-the-almanac",
    quote:
      "Treat that story as unestablished. It is widely repeated, and historians have questioned whether it holds up.",
    title: "Banneker and the reconstruction of the Washington plan from memory",
    severity: "high",
    question:
      "What does the primary record support about Benjamin Banneker's role in the survey of the federal district, and specifically about the claim that he reconstructed L'Enfant's plan from memory after L'Enfant left with the drawings?",
    claim:
      "The lesson states his documented work (almanac ephemerides, the 1791 letter to Jefferson, the boundary survey under Andrew Ellicott) and explicitly declines to repeat the reconstruction story, telling the learner it is contested and that an already-remarkable life acquiring a better story is a reason to check.",
    stakes:
      "HIGH, in two directions. Asserting a likely-false story in a course about evidence would be self-refuting. But under-crediting him would be its own error, and this is a Black scientist whose reputation has been both inflated by admirers and attacked by detractors. Getting the line exactly right matters more here than almost anywhere in the catalog.",
    needs: [
      "What the surviving survey records show about his actual role and dates",
      "The earliest known appearance of the reconstruction story, and whether any contemporary source supports it",
      "A citable statement from a historian or holding institution on its status",
    ],
    where: [
      "Library of Congress, Banneker and early District of Columbia survey records",
      "Maryland Center for History and Culture",
      "National Park Service history of the L'Enfant plan",
    ],
  },
  {
    key: "payne-thesis-retraction",
    course: "how-we-know-whats-out-there",
    lesson: "cecilia-payne-and-what-stars-are-made-of",
    quote:
      "The compressed version is doing several things at once, and this course flags rather than repeats it.",
    title: "Cecilia Payne's 1925 thesis: what actually happened with the hedged conclusion",
    severity: "medium",
    question:
      "What do the 1925 thesis and the surrounding correspondence actually show about how the hydrogen-abundance conclusion came to be described as almost certainly not real, and what was Henry Norris Russell's documented role?",
    claim:
      "The lesson states that the published thesis contains language stepping back from the result, that she was correct, and that the widely told forced-to-retract version compresses several things. It deliberately does not narrate the sequence.",
    stakes:
      "MEDIUM. The science is not in question and the lesson is honest as written. But this is one of the most-repeated stories in popular astronomy and the popular version may be unfair to one or both parties. A course about evidence should tell it accurately or not at all.",
    needs: [
      "The exact hedging sentence in the published thesis, with its page",
      "What the surviving correspondence shows about who advised the hedge",
      "How Russell's own later publication treated her priority",
    ],
    where: [
      "The published 1925 thesis, Stellar Atmospheres, Radcliffe College",
      "Harvard College Observatory archives and the Payne-Gaposchkin papers",
    ],
  },
  {
    key: "leavitt-nobel-anecdote",
    course: "how-we-know-whats-out-there",
    lesson: "rung-two-leavitts-yardstick",
    quote:
      "That story is usually told inaccurately, and this course leaves it out pending a check against primary sources.",
    title: "The Henrietta Leavitt Nobel nomination anecdote",
    severity: "low",
    question:
      "What is the documented basis for the story that Henrietta Swan Leavitt was going to be nominated for a Nobel Prize, and is the usual telling accurate?",
    claim:
      "The lesson mentions the anecdote exists, says it is usually told inaccurately, omits it, and argues that introducing her through a prize she did not receive makes the prize the measure of the work.",
    stakes:
      "LOW for the astronomy, which is unaffected. Worth settling anyway: it is repeated everywhere, and this course tells the learner it is unreliable, so it should be able to say why.",
    needs: [
      "The documented origin of the story and who recorded it",
      "Whether any nomination or intent to nominate is evidenced",
      "Whether the usual retelling misstates the dates",
    ],
    where: ["The Nobel Foundation nomination archive", "Harvard College Observatory archives"],
  },
  {
    key: "hubble-tension-current-values",
    course: "how-we-know-whats-out-there",
    lesson: "the-hubble-tension",
    quote:
      "This course does not print current values for the expansion rate, because they are actively revised and a course is a poor place for a number that moves.",
    title: "Current expansion-rate values from both method families",
    severity: "medium",
    question:
      "What are the current published values, with uncertainties and dates, for the Hubble constant from the distance-ladder family and from the early-universe family, and has the tension narrowed?",
    claim:
      "The lesson describes the disagreement and its three candidate explanations, and deliberately prints NO numbers, telling the learner to go to a current source and note which method produced the figure.",
    stakes:
      "MEDIUM. The lesson is honest and durable as written, which was the point of omitting the numbers. But a course about how we know things is stronger if it can show the reader the actual gap, and this is live enough to need a date attached and a plan to revisit.",
    needs: [
      "One current representative value plus uncertainty from each family, with publication and date",
      "Whether the gap has narrowed, widened, or held",
      "A note on when this should next be re-checked",
    ],
    where: [
      "NASA and ESA mission pages",
      "The most recent peer-reviewed determinations from each method family",
    ],
  },
  {
    key: "iau-hubble-lemaitre-resolution",
    course: "how-we-know-whats-out-there",
    lesson: "redshift-and-an-expanding-universe",
    quote:
      "The International Astronomical Union has recommended the name Hubble-Lemaitre law, and this course uses it.",
    title: "The IAU resolution on the Hubble-Lemaitre law: exact status and wording",
    severity: "low",
    question:
      "What did IAU Resolution B4 (2018) actually say, what was the outcome of the member vote, and is the recommendation binding or advisory?",
    claim:
      "The lesson states that Lemaitre published the relationship in 1927, two years before Hubble, that the IAU has recommended the name Hubble-Lemaitre law, and that this course uses it.",
    stakes:
      "LOW. The priority fact is well documented and is the teaching point. But the lesson makes a claim about what a scientific body decided, and recommended versus voted-to-rename is exactly the distinction this course teaches learners to notice. It should be right about its own example.",
    needs: [
      "The resolution's operative wording",
      "The vote outcome and whether it is advisory",
      "Confirmation of the 1927 publication details",
    ],
    where: [
      "iau.org, Resolution B4 (2018)",
      "Lemaitre 1927, Annales de la Societe Scientifique de Bruxelles",
    ],
  },

  // ── The River and the Watershed (SCI-03) ──────────────────────────────────────────────────────
  {
    key: "gulf-hypoxic-zone-extent",
    course: "the-river-and-the-watershed",
    lesson: "why-the-oxygen-runs-out",
    quote:
      "The affected area varies from year to year and is measured by survey each summer.",
    title: "Gulf of Mexico hypoxic zone: the current measured extent",
    severity: "medium",
    question:
      "What was the measured extent of the Gulf of Mexico hypoxic zone in the most recent annual summer survey, and what is the five-year average the Hypoxia Task Force reports against its own reduction target?",
    claim:
      "The lesson describes the mechanism in four steps and states that the affected area varies year to year and is measured each summer. It deliberately prints NO figure.",
    stakes:
      "MEDIUM. The lesson is honest and durable as written, and the mechanism is the teaching point. But the size is the fact everyone wants, a course that can give it with a year attached is stronger, and printing a typical size from memory would be exactly the fake precision this track's courses teach against.",
    needs: [
      "The most recent survey's measured extent, with its year",
      "The five-year running average and the Task Force's stated target",
      "A note on when to re-check, since this is annual",
    ],
    where: [
      "NOAA annual hypoxia survey announcements",
      "Mississippi River/Gulf of Mexico Hypoxia Task Force reports, epa.gov/ms-htf",
    ],
  },
  {
    key: "mississippi-basin-drainage-share",
    course: "the-river-and-the-watershed",
    lesson: "you-live-in-a-watershed",
    quote:
      "The Mississippi basin drains a very large share of the continental United States",
    title: "What share of the continental United States the Mississippi basin drains",
    severity: "low",
    question:
      "What share of the land area of the continental United States does the Mississippi River basin drain, per the USGS or another primary authority, and how is the basin boundary defined for that figure?",
    claim:
      "Lesson 1 says the basin drains 'a very large share' of the continental United States and names the Rockies and Appalachians as the reach of its tributaries, without giving a percentage.",
    stakes:
      "LOW. The teaching point is that a watershed is the land that drains to a place, not the exact fraction. But the commonly quoted figure varies between sources depending on how the basin is delimited, and a course whose first lesson is about what a watershed IS should be able to state the number and say how it was defined.",
    needs: [
      "A figure from a primary authority, with the definition of the basin used",
      "Whether the commonly quoted variants differ because of boundary definition or because of error",
    ],
    where: ["U.S. Geological Survey", "U.S. Army Corps of Engineers, Mississippi Valley Division"],
  },
  // ── WELL-08 Context, Equity, and the Coaching Agreement ───────────────────────────────────────
  {
    key: "well08-appreciative-inquiry-health-coaching-evidence",
    course: "well-context-equity",
    lesson: "appreciative-inquiry",
    quote:
      "this program could not locate randomized evidence for it as a one-to-one health-coaching intervention comparable to the trials behind motivational interviewing",
    title: "Appreciative Inquiry: is there trial evidence in one-to-one health coaching?",
    severity: "medium",
    question:
      "Does randomized evidence exist for Appreciative Inquiry as a one-to-one health-coaching or health-behavior-change intervention, with a health or behavioral outcome, rather than as an organizational-development or team-level method? If it does, give the trial, the outcome, and the effect size.",
    claim:
      "The lesson teaches Appreciative Inquiry as a framing device with a plausible mechanism and a good fit to the rest of the program, and states explicitly that it is NOT an evidence-backed protocol, because no comparable randomized health-coaching evidence was located.",
    stakes:
      "The NBHWC competency list names Appreciative Inquiry (2.9), so a coach will meet it as though it were established. If good trial evidence exists, the lesson is under-claiming a technique the handbook expects and should say what the trials show. If it does not, the honest label stays and the lesson is the only place a learner will be told so. Either way the label should reflect what is actually there, which is the rule the whole curriculum runs on.",
    needs: [
      "A randomized or otherwise controlled trial with individual participants, not an organizational case study",
      "The outcome measured and its effect size, so the lesson can quote it the way it quotes the MI trials",
      "Or a definite negative: a systematic review reporting that no such trials exist",
    ],
    where: [
      "PubMed and PsycINFO for Appreciative Inquiry with health coaching, behavior change, or self-management",
      "The Cooperrider-associated literature, checking whether individual-level outcomes were ever measured",
      "Any NBHWC-approved program's own reading list, which may cite the evidence the handbook relies on",
    ],
  },
  // ── He Did the Work ───────────────────────────────────────────────────────────────────────────
  {
    key: "naacp-1919-lynching-report-total",
    course: "naacp-learned-to-win",
    lesson: "hdw-counting-as-evidence",
    quote:
      "So the lesson describes the report's structure and method, and prints no total. A course that teaches counting as a discipline and then reprints an unchecked number would be arguing against itself.",
    title: "The 1919 NAACP lynching report: what does its headline total count?",
    severity: "medium",
    question:
      "In Thirty Years of Lynching in the United States, 1889-1918, what total does the report itself give, and does that figure count ALL persons lynched in the period or only Black victims? What is the breakdown by race?",
    claim:
      "No total. The lesson describes the report's structure (arranged by year, state, race, sex and alleged offense, naming victims where a name could be established) and deliberately prints no number, saying why.",
    stakes:
      "This is the lesson that teaches counting and the burden of correction. Printing a number the course has not checked would refute the lesson in its own body, and the ambiguity is real: secondary accounts describe the same headline figure as both the total lynched and the number of Black victims, which cannot both be true.",
    needs: [
      "The report's own total for 1889 to 1918, quoted from its summary tables",
      "The race breakdown as the report states it, in the report's own terms",
      "The page or table the figures come from, so the lesson can cite it precisely",
    ],
    where: [
      "The digitized original at https://archive.org/details/thirtyyearsoflyn00nati (the summary tables sit in the opening pages, before the state-by-state listing)",
      "The Library of Congress scan in its NAACP exhibition, https://www.loc.gov/exhibits/naacp/",
      "Any library holding the 1919 printing or the Lawbook Exchange reprint edited by Paul Finkelman",
    ],
  },
  // ── She Did the Work ──────────────────────────────────────────────────────────────────────────
  {
    key: "kennedy-rose-parade-emmy-year",
    course: "she-took-the-seat",
    lesson: "sts-trial-contract",
    quote:
      "Her Emmy for Rose Parade coverage is real; the year is not settled, so this course does not print one.",
    title: "Jayne Kennedy's Rose Parade Emmy: which year?",
    severity: "medium",
    question:
      "In which year did Jayne Kennedy win an Emmy for her Rose Parade coverage, and in which category?",
    claim:
      "The course states that the Emmy is real and deliberately prints NO year, because the circulating years are mutually incompatible and none is confirmed by an awards database.",
    stakes:
      "A course about ordinal and date precision that guesses a date has failed its own lesson. Printing a wrong year for a living subject's award is the exact error the course was built to correct, and it would be quoted back at every other claim in it.",
    needs: [
      "The award year, from an Emmy awards database or the awarding chapter's own records",
      "The exact category (a local or regional chapter award and a National Academy award are different things and should not be printed as the same)",
      "Whether the award was to her personally or to the broadcast, which several secondary accounts conflate",
    ],
    where: [
      "Her 2025 memoir Plain Jayne (Andscape Books), which is now the best primary record of her career",
      "The National Academy of Television Arts and Sciences and its Los Angeles chapter award archives",
      "The National Sports Media Association, which carries her biography and honored her in 2022",
    ],
  },
  {
    key: "hobson-financial-literacy-own-words",
    course: "she-did-the-work (Hobson course, not yet built)",
    title: "Mellody Hobson on financial literacy: her own sourced words",
    severity: "high",
    question:
      "Is there a primary, quotable Mellody Hobson statement on FINANCIAL LITERACY (as distinct from racial candor in business), and what is its exact wording and source?",
    claim:
      "Nothing. No Hobson course has been built and no Hobson quotation appears anywhere in the catalog. This check exists because the source calendar attributes a financial-literacy position to her (\"know your numbers, face your numbers, act on your numbers\", and a line about visibility problems rather than income problems) that the verification pass could not tie to anything she is recorded as saying. Her verifiable public words are about racial candor in business, in the 2014 TED talk.",
    stakes:
      "She is a living asset manager. Putting an unsourced financial-literacy position in her mouth is the single most damaging fabrication available in this project, and the calendar's framing makes it easy to do by accident. Until this is answered, any Hobson course must be built on the color-brave material where her voice is documented, or not built.",
    needs: [
      "A direct quotation with its source, date and context, or a clear finding that none exists",
      "If it exists: whether it is in an Ariel shareholder letter, an Ariel-Schwab Black Investor Survey release, a Good Morning America segment, or a filmed talk",
      "A decision from BAM on which basis a Hobson course would be built if the dig comes back empty",
    ],
    where: [
      "Ariel Investments shareholder letters and the Ariel-Schwab Black Investor Survey releases",
      "The 2014 TED talk transcript, which is the one verified body of her public speech (it is about race in business, not financial literacy)",
      "Archived ABC Good Morning America financial segments she presented",
    ],
  },

  // ── Acting ────────────────────────────────────────────────────────────────────────────────────
  {
    key: "sag-aftra-self-tape-terms",
    course: "acting",
    lesson: "the-self-tape",
    quote:
      "The specific numbers change with each bargaining cycle, so this course does not quote them; read the current terms on SAG-AFTRA's own self-tape guidelines page before you accept an unreasonable request as normal",
    title: "SAG-AFTRA: what do the current self-tape audition protections actually say?",
    severity: "medium",
    question:
      "Under the CURRENT SAG-AFTRA TV/Theatrical and Commercials agreements, what are the actual self-tape audition terms: the maximum pages for a first audition and for a callback, the minimum preparation time, whether memorization can be required, and any technical or resolution ceiling? Quote the operative language and name the agreement and its effective dates.",
    claim:
      "The course states only that protections EXIST and names the four things they cover (pages, notice, memorization, technical standard), and deliberately quotes no number, pointing the learner at sagaftra.org instead.",
    stakes:
      "A performer who does not know the terms accepts a 20-page overnight self-tape as normal, which is exactly what the protections were bargained to stop. Naming the numbers in the lesson would make it materially more useful. Quoting a stale number would be worse than the current hedge, because a learner would cite it to a producer and be wrong.",
    needs: [
      "The page limits for a first audition and for a callback, quoted, with the agreement they come from",
      "The minimum preparation time and how weekends are handled",
      "Whether memorization can be required, and what happens if it is",
      "Any technical or resolution ceiling, stated as a ceiling or a floor",
      "The effective dates of the agreement these come from, so the lesson can say when they were current",
    ],
    where: [
      "https://www.sagaftra.org/self-tape-guidelines-members (the member page; it returns 403 to automated fetches, so a human with a browser is needed)",
      "The SAG-AFTRA contract bulletin PDFs under sagaftra.org/sites/default/files/sa_documents/",
      "A SAG-AFTRA member services call, which will state the current terms and the agreement they sit in",
    ],
  },

  // ── The Negro Leagues: Who Owned the Game ─────────────────────────────────────────────────────
  // Six hedges written into the course on purpose. Each is a sentence a learner reads as "the
  // record does not settle this", and each names the document that would settle it. All six sit
  // behind paper that exists and is offline, scanned without a text layer, or behind a rendering
  // no automated fetcher could read.
  {
    key: "nl-abc-name-origin",
    course: "negro-leagues",
    lesson: "nl-abcs",
    quote:
      "This course does not pick. You are looking at a real, ordinary problem in business history: a sponsorship name is evidence of a relationship whose direction the record does not fix.",
    title: "Indianapolis ABCs: what did the letters actually stand for?",
    severity: "low",
    question:
      "Does any contemporaneous document establish whether the ABCs were named for the American Brewing Company, or for the initials of George Abrams, Ran Butler and a co-manager named Conoyer?",
    claim:
      "The lesson gives the brewery reading as the majority account (Encyclopedia of Indianapolis), gives the three-initials reading as a live alternative, notes that the club's own historian Paul Debono hedges even the brewery version because a sponsor can attach to a name that already exists, and refuses to pick.",
    stakes:
      "Low stakes factually and high stakes pedagogically: this is the course's first worked example of a claim held open. If a primary document settles it, the lesson should say so and the example has to be replaced with one that is genuinely open. If nothing settles it, the hedge is exactly right and the lesson should cite whatever Debono says about why.",
    needs: [
      "What Paul Debono, The Indianapolis ABCs (McFarland, 1997), says on the name, quoted with a page number",
      "Any 1900s or 1910s Indianapolis newspaper item naming the sponsor, or an American Brewing Company advertisement carrying the club",
      "The provenance of the 1905 team photograph said to show an ABC Beer sign",
    ],
    where: [
      "Paul Debono, The Indianapolis ABCs: History of a Premier Team in the Negro Leagues (McFarland, 1997; 2nd ed. 2007), on the shelf at IU Indianapolis or via interlibrary loan",
      "The Indianapolis Recorder, 1899 to 2005, at Hoosier State Chronicles: https://newspapers.library.in.gov/",
      "The Indiana Historical Society photograph collections, for the 1905 team image",
    ],
  },
  {
    key: "nl-taylor-avenue-business",
    course: "negro-leagues",
    lesson: "nl-avenue-and-the-ground",
    quote:
      "He built changing space into his own business on Indiana Avenue, had his players dress there, and turned the walk to the ballpark into parades down the Avenue",
    title: "What was C. I. Taylor's Indiana Avenue business?",
    severity: "medium",
    question:
      "What trade did C. I. Taylor's own Indiana Avenue business carry on, and at what address, in the years the ABCs dressed there because Washington Park's locker rooms were closed to them?",
    claim:
      "The lesson states, sourced to the Encyclopedia of Indianapolis, that Taylor created changing space in his Indiana Avenue business and paraded his players to the ballpark from it. It never says what the business was, because no source reached names it.",
    stakes:
      "This is the load-bearing fact of the course's whole Indianapolis argument, that exclusion generated its own infrastructure on a Black business street. Naming the trade and the address turns a good sentence into a documented one, and would let the course place it on the same block map the Indiana Avenue course already teaches. Guessing would be worse than the gap.",
    needs: [
      "The trade (saloon, pool hall, restaurant, other) and the street address",
      "The source that carries it, with a page or a directory year",
      "Whether the premises appear in an Indianapolis city directory under Taylor's name",
    ],
    where: [
      "Paul Debono, The Indianapolis ABCs (McFarland, 1997), the likeliest place this is written down",
      "Geri Strecker and Christopher Baas, Batter UP! Professional Black Baseball at Indianapolis Ballparks, in Traces of Indiana and Midwestern History 23, no. 4 (Fall 2011), pages 27 to 30",
      "Indianapolis city directories for 1915 to 1922, at the Indiana State Library",
    ],
  },
  {
    key: "nl-ballpark-rental-terms",
    course: "negro-leagues",
    lesson: "nl-avenue-and-the-ground",
    quote:
      "Taylor reached an agreement with the Indianapolis Indians to lease Washington Park, at 1200 West Washington Street, occasionally",
    title: "What did a Negro League club actually pay to rent an Indianapolis ballpark?",
    severity: "high",
    question:
      "What were the rental terms, flat fee or percentage of the gate, that the Indianapolis ABCs paid the Indianapolis Indians for Washington Park, or that the Indianapolis Clowns paid for Perry Stadium?",
    claim:
      "The course teaches that renting the ballpark was the structural weakness of the whole industry, and that the Indianapolis lease excluded the locker rooms. It gives NO dollar figure or percentage anywhere, because no source reached documents one.",
    stakes:
      "The highest-value gap in the course. A single sourced rental term would turn the central argument from a well-supported generalization into an arithmetic a student can do: gate receipts in, rent out, what is left. Without it the money section is qualitative where it could be quantitative. It also affects the write assignment, which asks students for exactly this and currently cannot show them a worked example.",
    needs: [
      "A lease, a percentage, a per-date guarantee, or a reported figure, with the year it applied",
      "The source document and where it is held",
      "Whether the terms differed between the ABCs at Washington Park and the Clowns at Perry Stadium",
    ],
    where: [
      "The National Register nomination for Bush Stadium, NRHP reference 95000703, a scanned PDF with no text layer that needs OCR: https://npgallery.nps.gov/NRHP/GetAsset/NRHP/95000703_text",
      "Library of Congress HALS IN-6, Bush Stadium and the Landscape of Black Baseball in Indianapolis, whose URLs return 403 to automated fetchers: https://www.loc.gov/pictures/item/in0534/",
      "The Indianapolis Recorder business coverage at Hoosier State Chronicles, and Strecker and Baas in Traces 23, no. 4 (Fall 2011)",
    ],
  },
  {
    key: "nl-aaron-contract-price",
    course: "negro-leagues",
    lesson: "nl-clowns",
    quote: "It is reported here as commonly reported and not as established.",
    title: "What did the Braves pay the Indianapolis Clowns for Hank Aaron's contract?",
    severity: "medium",
    question:
      "Is there a primary record, a contract, a league transaction record, or a contemporaneous 1952 news report, establishing what the Boston Braves paid the Indianapolis Clowns for Hank Aaron?",
    claim:
      "The lesson gives $10,000 as commonly reported, notes that the Encyclopedia of Indianapolis carries it, and states that no primary record for it was located and that SABR's biography of Aaron gives no figure at all.",
    stakes:
      "This is the course's single most concrete example of a contract sale, and it is the number a student will want when writing the capstone. If a primary record exists, the lesson should quote it and the hedge comes out. If none does, the hedge is the finding and belongs in the lesson permanently, since a figure repeated everywhere with no document behind it is exactly what the course teaches students to notice.",
    needs: [
      "A 1952 Boston, Milwaukee or Indianapolis newspaper report naming a figure, with date and page",
      "Or a Negro American League or Braves transaction record",
      "Confirmation of the date, since the Encyclopedia of Indianapolis dates the sale to late 1953 while SABR has Aaron signing with a Braves scout on 14 June 1952",
    ],
    where: [
      "The Boston Globe, the Boston Herald and the Indianapolis Recorder for June 1952",
      "The National Baseball Hall of Fame Giamatti Research Center, which holds contract and transaction files",
      "The Negro Leagues Baseball Museum in Kansas City",
    ],
  },
  {
    key: "nl-gibson-plaque-text",
    course: "negro-leagues",
    lesson: "nl-what-is-contested",
    quote:
      "Josh Gibson's Hall of Fame plaque estimates that he hit almost 800 home runs; Baseball Reference's documented total is 176",
    title: "The verbatim inscription on Josh Gibson's Hall of Fame plaque",
    severity: "low",
    question:
      "What is the full verbatim text of Josh Gibson's National Baseball Hall of Fame plaque, and does it attribute the home run estimate to league play, independent play, or both?",
    claim:
      "The lesson quotes the phrase 'almost 800 home runs' as the plaque's estimate. The phrase itself is attested three times independently (Baseball Reference quoting the plaque, MLB's Negro Leagues Statistical Review Committee report, and the Heinz History Center), but the surrounding sentences were never read on an authoritative page.",
    stakes:
      "Low, but it is the course's headline example of the gap between a legend and a documented record, so the quotation should be exact and its scope stated. If the plaque itself already says 'in league and independent baseball', that materially strengthens the lesson's argument that the legend and the record measure different universes, and the lesson should say so.",
    needs: [
      "The complete inscription, transcribed",
      "The induction year as the Hall states it",
      "Whether the plaque itself names the scope of the estimate",
    ],
    where: [
      "The plaque gallery at the National Baseball Hall of Fame in Cooperstown, or the Hall of Fame Explorer, whose plaque text is rendered client-side and is not in the HTML a fetcher receives",
      "https://baseballhall.org/hall-of-famers/gibson-josh",
    ],
  },
  {
    key: "nl-paige-legend-numbers",
    course: "negro-leagues",
    lesson: "nl-what-is-contested",
    quote:
      "the Satchel Paige claims of roughly 2,000 wins and 55 no-hitters, whose origin this course could not trace to a primary source and therefore does not repeat",
    title: "Where do the Satchel Paige 2,000-wins and 55-no-hitters figures come from?",
    severity: "low",
    question:
      "What is the earliest traceable source of the claim that Satchel Paige pitched about 2,500 games, won about 2,000 and threw 55 no-hitters? Is it his 1962 autobiography, a press account, or his own promotional material?",
    claim:
      "The lesson says these figures could not be traced to a primary source and does not repeat them as fact, giving MLB's documented 125 career wins instead.",
    stakes:
      "The course argues that promotional exaggeration was a business function of a league with no central statistical office, which is a claim about WHY the folklore exists. Tracing one famous number to its actual origin would turn that argument from plausible to demonstrated, and it is the single best illustration available.",
    needs: [
      "The earliest printed appearance of the figures, with publication and date",
      "Whether Paige himself is the source, and in what venue",
      "What the National Baseball Hall of Fame says, given that its own Paige page declines to give totals",
    ],
    where: [
      "Leroy Paige with David Lipman, Maybe I'll Pitch Forever (Doubleday, 1962)",
      "The Sporting News and Pittsburgh Courier archives for Paige profiles, 1930s to 1950s",
      "https://baseballhall.org/hall-of-famers/paige-satchel",
    ],
  },
  // ── Section 7, Outside the league (added 2026-08-29) ──────────────────────────────────────────
  // Five more hedges, written on purpose, from the HBCU and international research. Two of them are
  // the highest-value unread documents in the whole subject: a Black college conference's own
  // eligibility rules, and Landis's own words about why he capped barnstorming teams.
  {
    key: "nl-ciaa-eligibility-rules",
    course: "negro-leagues",
    lesson: "nl-college-and-club",
    quote:
      "Their eligibility articles between 1912 and 1950 would settle whether the missing games are a rule or a gap, and this course has not read them.",
    title: "Did the CIAA, SIAC or SWAC write and enforce an amateur eligibility rule?",
    severity: "high",
    question:
      "What did the Colored Intercollegiate Athletic Association, the Southern Intercollegiate Athletic Conference and the Southwestern Athletic Conference actually say in their constitutions and eligibility articles, between 1912 and 1950, about a student playing professional baseball?",
    claim:
      "The lesson argues that the assumed names Larry Doby and Monte Irvin used are the signature of a rule being broken, so the absence of any documented game between a Negro League club and a Black college team may be a finding rather than a gap. It labels that as a hypothesis, states that Oriard's amateur-code evidence describes the NCAA and white colleges, and says plainly that the Black conferences' own rules have not been read.",
    stakes:
      "The single highest-value missing document in this subject. If a Black college conference wrote and enforced an amateur rule, the relationship between the two games was regulated and adversarial exactly where they touched, the missing games become evidence, and the lesson can state its argument instead of hedging it. If no such rule existed, the missing games are a gap in newspaper indexing and the hedge stays permanently. Either answer improves the lesson; guessing would wreck it.",
    needs: [
      "The text of the eligibility article on professionalism, with the year it was adopted and any later amendment",
      "Any recorded enforcement: a player ruled ineligible, a protest, a forfeited game",
      "Whether the rule distinguished summer baseball for expense money from a signed professional contract, which is the distinction the pseudonyms turn on",
    ],
    where: [
      "Hampton University archives, where the CIAA was founded in 1912, and the CIAA's own records",
      "Virginia Union and Howard university archives, both charter CIAA members",
      "The SWAC's centennial materials and its founding minutes, and the SIAC's own records",
    ],
  },
  {
    key: "nl-forty-percent-college",
    course: "negro-leagues",
    lesson: "nl-college-and-club",
    quote:
      "No published methodology, roster count or study appears with it anywhere, and the comparison usually printed beside it, less than 5 percent of white major leaguers, has no source at all.",
    title: "Is there any basis for 'about 40 percent of Negro League players were college educated'?",
    severity: "medium",
    question:
      "Does Bob Kendrick, or the Diverse: Issues In Higher Education article that reports him, name any roster count, study or methodology behind the estimate that about 40 percent of Negro League players were college educated? And where does the companion figure for white major leaguers come from?",
    claim:
      "The lesson names Kendrick and the outlet, states that no methodology is published with the figure anywhere, records that the article returns HTTP 403 to automated fetching and was NOT read in full for this course, and refuses to print the number as a count. It treats it as the same class of figure as the unfootnoted $100,000 a year the course already refuses.",
    stakes:
      "It is the only quantified claim in the whole HBCU story, so every popular retelling rests on it. If a methodology exists, the lesson should report the number properly and the refusal comes out. If none does, the refusal is the finding and should be stated more sharply than it currently is. Separately, a roster-based count is genuinely doable from Seamheads or the Baseball Reference Negro Leagues register and does not appear to have been published by anyone, which would make it original work worth commissioning.",
    needs: [
      "The article read in full, with its author and publication date",
      "Kendrick's exact words and whether he or the reporter names any basis for 40 percent",
      "Any source at all for the 'less than 5 percent of white major leaguers' comparison",
    ],
    where: [
      "diverseeducation.com/article/71229/, which 301s to theeduledger.com and returns 403 to automated fetchers but should resolve in a browser",
      "The Negro Leagues Baseball Museum in Kansas City, directly",
      "Seamheads' Negro Leagues Database and the Baseball Reference Negro Leagues register, for a roster-based count nobody appears to have run",
    ],
  },
  {
    key: "nl-landis-barnstorming-motive",
    course: "negro-leagues",
    lesson: "nl-playing-the-majors",
    quote:
      "The claim that they were aimed at interracial games is an interpretation that appears in secondary writing without a citation to Landis's own words, and this course states the rule, says who reads a motive into it, and stops.",
    title: "Were the 1922 barnstorming limits aimed at interracial games?",
    severity: "medium",
    question:
      "Is there any document in Kenesaw Mountain Landis's own hand, or in the major-league code itself, showing that the three-player cap, the 31 October cutoff or the All-Star billing requirement were adopted in response to Black clubs beating major-league squads?",
    claim:
      "The lesson states the rules as documented general barnstorming rules, sourced to the Hall of Fame, and explicitly declines to assert the motive that secondary writing attaches to them. It names the documents that would settle it.",
    stakes:
      "The motive is repeated as fact almost everywhere and it changes the meaning of the whole exhibition record: a rule adopted to hide results is a different object from a rule adopted to protect the World Series brand. Asserting it without a document would be exactly the failure this course teaches students to catch, and refusing it without looking would be lazy.",
    needs: [
      "The text of the major-league code provisions as amended in 1922, in full",
      "Any Landis office correspondence, memorandum or public statement bearing on interracial exhibitions",
      "The earliest secondary source to attach the motive, and what it cites",
    ],
    where: [
      "The Chicago History Museum, which holds a Kenesaw Mountain Landis collection",
      "The National Baseball Hall of Fame Giamatti Research Center, for the code text and commissioner's office files",
      "Contemporaneous coverage in The Sporting News and the Pittsburgh Courier for 1921 and 1922",
    ],
  },
  {
    key: "nl-wells-courier-interview",
    course: "negro-leagues",
    lesson: "nl-market-was-international",
    quote:
      "The version that circulates adds a reporter, Wendell Smith, and a year, 1944. The reference this course could open names neither, so the byline and the date are not stated here and are filed as a source check.",
    title: "Which issue of the Pittsburgh Courier carries the Willie Wells interview?",
    severity: "medium",
    question:
      "What is the exact date, page and byline of the Pittsburgh Courier item in which Willie Wells said he had found freedom and democracy in Mexico, and what is the full unelided quotation?",
    claim:
      "The lesson quotes one sentence, attributes it to the Pittsburgh Courier through Eric Enders's encyclopedia entry, and states that the reference it could open names neither the reporter nor the year, so it prints neither. The circulating version credits Wendell Smith in 1944.",
    stakes:
      "It is the strongest single piece of testimony in the international lesson: a named player, in a Black-owned paper, in the period, explaining his own employment decision. A course that leans on a quotation this hard should be able to say which issue it came out of. The quotation also circulates at several different lengths, and the versions differ, so the ellipses matter.",
    needs: [
      "The issue date and page, and the reporter's byline",
      "The full quotation as printed, with nothing elided",
      "Whether the widely quoted line 'Here in Mexico, I am a man' is from the same item",
    ],
    where: [
      "The Pittsburgh Courier for 1944, on microfilm or in ProQuest's Historical Black Newspapers",
      "The Wendell Smith Papers at the National Baseball Hall of Fame",
      "Eric Enders, who wrote the encyclopedia entry the course cites",
    ],
  },
  {
    key: "nl-peterson-interracial-record",
    course: "negro-leagues",
    lesson: "nl-playing-the-majors",
    quote:
      "The page carrying the first two figures returned HTTP 403 to this course's fetching and the book itself was not read here. The review was. So .527 and nearly 55 percent are reported as attributed rather than as verified.",
    title: "Verify Peterson's interracial won-lost figures and their two denominators",
    severity: "medium",
    question:
      "In Todd Peterson's work, what exactly is the 315-282-20 record measured against and over what corpus, what is the 'nearly 55 percent' figure measured against, and how does the 325-314 record for 1885 to 1948 that Leslie Heaphy's review reports at page 94 relate to both?",
    claim:
      "The lesson prints all three numbers, says they have three different scopes, warns against the blended sentence that circulates, and labels the first two as attributed rather than verified because the page carrying them returns 403 and the book was not read for this course.",
    stakes:
      "This is the number the whole 'they were good enough' argument rests on, and the course uses it while telling students that a rate without a denominator is not a fact. Getting the scopes exactly right, from the book itself, is the difference between the lesson modelling the discipline and merely describing it. It also matters that this is a figure that FLATTERS the course's own argument, which is precisely when the discipline is hardest to hold.",
    needs: [
      "The 315-282-20 record and its stated opponent population and years, quoted from the source",
      "The 'nearly 55 percent' figure and its stated population, quoted from the source",
      "How the appendix defines an interracial game, and what produced the 2,000-plus game corpus",
    ],
    where: [
      "Todd Peterson (Ed.), The Negro Leagues Were Major Leagues: Historians Reappraise Black Baseball (McFarland, 2019), read directly",
      "baseball-reference.com/articles/negro-leagues-major-leagues-todd-peterson.shtml, which returns 403 to automated fetch but should resolve in a browser",
      "Leslie Heaphy's review at ussporthistory.com, 11 July 2020, which was read and supplies the 325-314 figure at page 94",
    ],
  },
  // ── Who Gets the Credit (Black inventors and attribution) ────────────────────────────────────
  {
    key: "blair-colored-man-notation",
    course: "who-gets-the-credit",
    lesson: "free-patentees-and-the-first-problem",
    quote:
      "He is very widely described as the only inventor whose Patent Office record identifies him as a colored man; this course repeats that description as a widely reported claim rather than as a verified one",
    title: "Is Henry Blair really the only inventor the Patent Office recorded as a colored man?",
    severity: "medium",
    question:
      "Does any Patent Office record, index, or annual report actually identify Henry Blair as 'a colored man', and is he demonstrably the only inventor so identified?",
    claim:
      "The course states the claim is very widely repeated and explicitly declines to assert it as verified, because the author could not check it against the Patent Office's own indexes.",
    stakes:
      "It is one of the most-repeated single facts about Blair. If it is a modern accretion rather than a record entry, the course should say so plainly rather than passing it along hedged. If it is real, the hedge is unnecessary and weakens a genuinely striking fact.",
    needs: [
      "A citation to the specific Patent Office document (index, annual report, or file wrapper) carrying the notation, with a page or image",
      "Whether any OTHER inventor carries a comparable racial notation, which is what the word 'only' turns on",
      "If no such record exists, the earliest source that makes the claim and what it cites",
    ],
    where: [
      "USPTO historical patent records and the annual reports of the Commissioner of Patents for 1834-1836",
      "National Archives, Records of the Patent and Trademark Office (Record Group 241)",
      "Portia P. James, The Real McCoy (Smithsonian, 1989), which surveys the nineteenth-century record",
    ],
  },
  {
    key: "edison-woods-litigation",
    course: "who-gets-the-credit",
    lesson: "documented-cases-nineteenth-century",
    quote:
      "The much more famous story, that Thomas Edison sued Woods twice and lost and then offered him a partnership, is repeated nearly everywhere and this course does not assert it",
    title: "Did Edison actually sue Granville Woods, and did he offer him a partnership?",
    severity: "medium",
    question:
      "Is there a docket, a Patent Office interference record, or a contemporary newspaper report establishing that Thomas Edison (or an Edison company) brought suit against Granville T. Woods over the induction telegraph patents, and that Woods prevailed?",
    claim:
      "The course teaches only the documented interference against Lucius Phelps and explicitly declines to assert the Edison litigation or the partnership offer.",
    stakes:
      "This is the single most repeated anecdote about Woods and it is the kind of claim a hostile reader checks first. If it is documented, the course is underselling a strong fact. If it is not, the course is right to withhold it and should say why in the lesson.",
    needs: [
      "A case name and court, or an interference number, for any Edison v. Woods proceeding",
      "A contemporary (1880s-1890s) newspaper or trade-press report of the suit or its outcome",
      "Any primary evidence for the partnership offer, as opposed to later biographical retellings",
      "What Rayvon Fouché concluded about this specific story in Black Inventors in the Age of Segregation (2003)",
    ],
    where: [
      "Rayvon Fouché, Black Inventors in the Age of Segregation (Johns Hopkins UP, 2003), chapter on Woods",
      "Patent Office interference records for the 1887 induction telegraphy patents (373,383 and 373,915)",
      "Contemporary electrical trade press: Electrical World, Electrical Review, 1887-1893",
    ],
  },
  {
    key: "cleveland-1916-rescue-counts",
    course: "who-gets-the-credit",
    lesson: "documented-cases-twentieth-century",
    quote:
      "Accounts differ on how many were rescued alive and how many bodies were recovered, and this course gives no number for that reason",
    title: "How many men did Garrett Morgan bring out of the Cleveland waterworks tunnel in 1916?",
    severity: "low",
    question:
      "What do contemporary Cleveland newspaper accounts and the city's own records say about the number of men rescued alive and the number of bodies recovered on 25 July 1916, and about whether Morgan was denied recognition others received?",
    claim:
      "The course names the date, the event, and Morgan's and his brother Frank's participation using the safety hoods, but gives no rescue figures because published accounts conflict.",
    stakes:
      "The event is the strongest human story attached to a verified patent in this course. Leaving it numberless is honest but flat, and a sourced figure would make the lesson materially better. A wrong figure would be exactly the error the course spends a section warning against.",
    needs: [
      "Cleveland newspaper coverage from late July 1916 with figures for survivors and bodies recovered",
      "Whether the city or the waterworks produced an official casualty report",
      "Documentary basis for the widely repeated claim that Morgan was passed over for a Carnegie Medal or comparable recognition",
    ],
    where: [
      "Cleveland Plain Dealer and Cleveland Press, 26-31 July 1916",
      "Cleveland Public Library, Cleveland Memory Project",
      "Carnegie Hero Fund Commission award records for 1916-1917",
      "USPTO, 'Of courage and caution' (Journeys of Innovation), which narrates the rescue",
    ],
  },
  {
    key: "gladys-west-recognition",
    course: "who-gets-the-credit",
    lesson: "credit-without-a-patent",
    quote: "Public recognition came decades after the work itself, which is the pattern this lesson exists to name.",
    title: "What exactly did Gladys West's Dahlgren work contribute to GPS, and when was she recognized?",
    severity: "low",
    question:
      "What is the precise technical description of Gladys West's contribution at the Naval Surface Warfare Center at Dahlgren, and what are the dates and forms of the recognition she eventually received?",
    claim:
      "The course says she worked on satellite geodesy, the computations behind an accurate mathematical model of the shape of the Earth, that this fed into what became GPS, and that public recognition came decades later. It gives no recognition date.",
    stakes:
      "Vagueness here is a weakness in a course whose whole argument is that specific, checkable claims beat impressive ones. A precise technical statement and a dated recognition would let the lesson make its point with the same rigor it demands elsewhere.",
    needs: [
      "A Navy or Dahlgren publication describing her role and the geodetic model she worked on",
      "The date and name of the formal recognition she received, with the awarding body",
      "Her own account, if published, of which computations she was responsible for",
    ],
    where: [
      "Naval Surface Warfare Center Dahlgren Division historical office and its published histories",
      "US Air Force Space and Missiles Pioneers Hall of Fame induction records",
      "Gladys West's memoir and interviews given after her public recognition",
    ],
  },
  {
    key: "ibn-firnas-corroboration",
    course: "the-moors",
    lesson: "where-the-claims-outrun-the-evidence",
    quote:
      "The account of a controlled flight appears in al-Maqqari, a North African writer of the late sixteenth and early seventeenth centuries, roughly seven hundred years after the event. No independent contemporary source describes it.",
    title: "Does any source independent of al-Maqqari describe the Ibn Firnas flight?",
    severity: "low",
    question:
      "Is there any ninth-, tenth-, or eleventh-century Arabic source that describes Abbas ibn Firnas attempting flight, independent of the tradition al-Maqqari transmits?",
    claim:
      "The course states that Ibn Firnas was a real and inventive figure of ninth-century Cordoba, that the flight account rests on al-Maqqari writing roughly seven centuries later, and that the contemporary verse by Mumin ibn Said is satire rather than a flight report.",
    stakes:
      "This is the course's flagship example of a claim outrunning its evidence, so it has to be right. If an independent early source exists, the lesson is teaching a correction that is itself wrong, which would be worse than teaching the myth.",
    needs: [
      "Any pre-1200 Arabic text mentioning the flight, with an edition and a folio or page reference",
      "A specialist assessment of whether Mumin ibn Said's verse can bear the weight sometimes placed on it",
      "The scholarly consensus on al-Maqqari's sources for the Ibn Firnas material",
    ],
    where: [
      "Al-Maqqari, Nafh al-Tib, and Pascual de Gayangos's translation (Oriental Translation Fund, 1840-1843)",
      "Encyclopaedia of Islam entries for Abbas ibn Firnas and for al-Maqqari",
      "Specialist literature on Andalusi science and on popular misrepresentations of medieval Muslim technology",
    ],
  },

  // ── Reporter track (plans/68) ─────────────────────────────────────────────────────────────────
  {
    key: "fpi-posting-still-live",
    course: "reporter-what-a-beat-is",
    lesson: "beat-memo",
    quote:
      "The Free Press Indiana posting that prompted this track asks for someone relentless about building relationships built on equal trust, and describes travel across the state as part of the job rather than an expense line.",
    title: "Free Press Indiana women and girls reporter posting: does the URL still resolve?",
    severity: "low",
    question:
      "Does https://www.freepressindiana.org/jobs/women-girls-reporter still resolve, and does the posting text still contain the phrase about relationships built on equal trust and the description of statewide travel? If the posting has been taken down, what is the correct citation for an archived copy?",
    claim:
      "REPORT-00 cites the posting twice as a public document, once for the equal-trust phrase and once for statewide travel as part of the job. It is cited as a public document only, with the course's disclosure making clear that Free Press Indiana has not reviewed, endorsed, or sponsored the course.",
    stakes:
      "Job postings are taken down when the role is filled, and a dead citation in a course about sourcing is exactly the failure the course teaches learners to catch. If the URL is gone, the reference should point at an archived capture with its capture date, or the phrasing should be attributed more generally.",
    needs: [
      "Whether the URL currently resolves, and the date checked",
      "The two quoted characteristics confirmed against the live or archived posting text",
      "An archive.org capture URL and capture date if the original is gone",
    ],
    where: [
      "The posting URL itself",
      "web.archive.org for a capture of the same URL",
      "Free Press Indiana's careers or jobs index, in case the posting moved rather than closed",
    ],
  },
  {
    key: "report-cyberbullying-ratio-source",
    course: "reporter-reading-a-report",
    lesson: "locating-the-table",
    quote:
      "The correct conclusion is NOT that the report is wrong. It is that the summary's ratio does not follow from the chart on page 59, so it comes from somewhere else: another source, a different measure of cyberbullying, or a different population.",
    title: "Indiana Girl Report: which table supports the three-times cyberbullying ratio?",
    severity: "medium",
    question:
      "Page 7 of the 2025 Indiana Girl Report states that girls experience bullying at twice the rate of boys and cyberbullying at three times the rate. Which table, source, year, and population produce those two ratios? The Youth Risk Behavior Survey chart on page 59 gives 25.3 percent of female against 20.7 percent of male high school students electronically bullied in 2023, which is roughly 1.2, so the summary must rest on something else.",
    claim:
      "REPORT-02 lesson 6 works this sentence end to end as its demonstration of tracing. It states plainly that the ratio does not follow from the page 59 chart, that this does NOT mean the report is wrong, and that the correct next action is to ask the publisher which table supports the sentence. Until an answer exists the course tells learners they may report the page 59 figures and may not report the three times.",
    stakes:
      "The lesson is the course's worked example and its most memorable teaching moment, so it has to be exactly right about what it does and does not assert. If the publisher identifies the supporting table, the lesson becomes stronger: it shows the method producing an answer rather than a doubt, and the answer goes into the text. If the ratio turns out to rest on a different measure or population, that is also worth naming precisely. Either way, a course that teaches tracing should not leave its own trace unfinished.",
    needs: [
      "The specific source, year, population, and measure behind the twice and three-times ratios",
      "Whether the ratios are drawn from the report's own tables or from an external source not reproduced",
      "The publisher's own wording of the answer, so it can be quoted in the lesson",
      "The date the publisher was asked and the date they replied",
    ],
    where: [
      "Indiana Youth Institute directly, which compiled the report and will know the provenance of each summary line",
      "The Girl Coalition of Indiana, co-publisher, at girlcoalitionindiana.org/report",
      "The report's own endnotes for the bullying section, pages 75 and 76, which may name a source not charted on page 59",
    ],
  },
  {
    key: "report-endnote-8-resolves",
    course: "reporter-reading-a-report",
    lesson: "chasing-the-endnote",
    quote:
      "Treat that as an exercise rather than a verdict: search the journal by volume and article number, search the title, search the authors, and see what comes back.",
    title: "Indiana Girl Report endnote: does the Cai and Liu (2024) citation resolve?",
    severity: "low",
    question:
      "Does the article cited in the report's endnotes as Cai, J., and Liu, Y. (2024), The impact of social media on mental health: A longitudinal study, Journal of Health Economics, 95, 102456 exist? Give the DOI and the article's actual title and abstract if it resolves, or a definite negative if a search of the journal's volume 95 and of the authors turns up nothing.",
    claim:
      "REPORT-02 lesson 10 uses this citation as the worked exercise in resolving a journal endnote and deliberately reaches NO verdict, telling the learner to search and report what they find, and stating both outcomes: a resolved citation gives you a paper to read yourself, an unresolved one gives you a question for the publisher and a reason not to build a paragraph on it.",
    stakes:
      "The lesson is deliberately verdict-free, which is the honest position for a course that cannot check a paywalled journal index. But an unresolvable citation inside the document this whole course teaches from would be a genuinely important teaching point, and a resolvable one would let the lesson show the happy path with a real paper. Asserting either without checking would be exactly the failure the course warns about.",
    needs: [
      "Whether an article with that title, those authors, or that article number exists in Journal of Health Economics volume 95",
      "If it exists: the DOI, the actual title, and one sentence on what it found",
      "If it does not: what a search of the journal volume, the title, and the author names returned, and the date searched",
    ],
    where: [
      "The Journal of Health Economics table of contents for volume 95 on the publisher's site",
      "Crossref, which resolves DOIs and indexes article numbers",
      "PubMed and Google Scholar for the title and the author names",
    ],
  },
  {
    key: "report-in-shield-scope",
    course: "reporter-media-law",
    lesson: "shield-and-privilege",
    quote:
      "Read Indiana Code 34-46-4-1 for the covered list before you rely on your own place in it, and a narrowed source check is filed asking for exactly that verbatim text.",
    title: "Indiana shield law: the verbatim text of the covered-persons list, 34-46-4-1",
    severity: "high",
    question:
      "What is the exact current text of Ind. Code 34-46-4-1, listing who the shield covers? Quote it in full, and give the URL on the Indiana General Assembly's own site plus the date you read it.",
    claim:
      "The lesson now teaches, on the Reporters Committee's authority, that the privilege is absolute as to state matters, protects the SOURCE'S IDENTITY only rather than notes or unpublished material, and defines its covered class by EMPLOYMENT with newspapers, periodicals of regular circulation, press associations, wire services, or licensed broadcasters, as owner, editor or reporter. It warns that a freelancer, newsletter writer, podcaster or civic Documenter may fall outside that list.",
    stakes:
      "This is the check where being wrong hurts a third party rather than the course. A reporter who believes the statute covers them may promise a source confidentiality they cannot deliver, and the person exposed is the source, not the journalist. The lesson currently rests on an expert secondary reading because iga.in.gov serves an application rather than a document to an automated reader. The verbatim list would let the course state the covered categories as law rather than as summary.",
    needs: [
      "The full current text of Ind. Code 34-46-4-1, quoted",
      "Whether the list has been amended since 1941, and if so when and how",
      "Any Indiana appellate decision applying it to a freelancer, blogger, or non-employee",
    ],
    where: [
      "iga.in.gov, opened in a browser rather than fetched, since the site serves an app",
      "The Indiana Supreme Court's opinion search for cases citing 34-46-4",
      "law.justia.com carries the section but returns 403 to automated requests; it opens fine in a browser",
    ],
  },
  {
    key: "report-in-recording",
    course: "reporter-media-law",
    lesson: "recording-consent",
    quote:
      "Indiana is commonly described as a one-party consent state for the recording of conversations, and this course does not print a statutory section or the operative language for that proposition because this pass could not read the current Indiana text against a primary source.",
    title: "Indiana recording: which statute, and what does it actually say?",
    severity: "medium",
    question:
      "Which Indiana statutory provision governs the recording of conversations, is Indiana correctly described as a one-party consent state, and what is the operative language? Give the code section and quote the sentence that establishes the consent rule.",
    claim:
      "REPORT-05 says Indiana is commonly described as a one-party consent state and prints no section number or operative language, sending the reader to the current statute and to the RCFP recording guide before relying on any characterization including the course's own.",
    stakes:
      "Recording is the legal question a reporter meets most often, and in all-party states the penalties can be criminal. Printing a wrong section number would send a reporter to the wrong text at the moment they most need the right one. Once verified, the lesson can name the provision and stop hedging.",
    needs: [
      "The Indiana code section governing interception or recording of conversations",
      "The operative sentence establishing whose consent is required",
      "Whether the rule differs for in-person conversation and electronic communication",
      "The URL on iga.in.gov and the date read",
    ],
    where: [
      "iga.in.gov, searching the criminal code for interception of communications",
      "The Reporters Committee's Reporter's Recording Guide entry for Indiana",
      "The Indiana attorney general's published guidance, if any exists on the point",
    ],
  },
  {
    key: "report-sojo-evidence",
    course: "reporter-solutions-journalism",
    lesson: "why-a-method",
    quote:
      "The course does NOT print audience-effect figures or efficacy statistics: the research exists and is growing, this pass could not read the underlying studies against their primaries.",
    title: "Solutions journalism: what does the audience research actually show?",
    severity: "low",
    question:
      "What does the published research on solutions journalism actually establish about audience effects, and with what effect sizes? Name two or three studies that can be read in full, give what each measured, in what population, and what it found, including any null or negative results.",
    claim:
      "REPORT-06 teaches solutions journalism as a method defined by four qualities and makes NO empirical claim about how audiences respond to it. The course deliberately prints no engagement figures, efficacy statistics, or effect sizes anywhere.",
    stakes:
      "Two-sided. If good evidence exists, a course that teaches rigor about other people's evidence should be able to state its own subject's evidence with the same discipline, and the omission currently makes the form look less established than it may be. If the evidence is thinner than advocates suggest, that is worth saying plainly in a course whose whole argument is that a claim gets labeled by the strength of what supports it. Either way the current silence is honest and incomplete.",
    needs: [
      "Two or three studies readable in full, with what each measured and in what population",
      "The effect sizes, and whether the outcome was self-reported or behavioral",
      "Any null or negative findings, which matter as much as the positive ones here",
      "Whether the research was funded by an organization that advocates for the form, and whether that was disclosed",
    ],
    where: [
      "The Solutions Journalism Network's own research page, read alongside who funded each item",
      "Journalism studies journals, searching for solutions journalism and constructive journalism",
      "Any systematic review or meta-analysis, which would settle the question faster than individual trials",
    ],
  },
  // ── Who Gets Named (CREDIT-00) ────────────────────────────────────────────────────────────────
  // Six hedges the course states in its own prose. Each one is a sentence in a lesson that says
  // out loud that this could not be settled, which is only useful once it is filed here.
  {
    key: "credit00-murray-robinson-wager",
    course: "who-gets-named",
    lesson: "pauli-murray-the-argument-before-the-case",
    quote:
      "It traces to Murray's own recollection rather than to a contemporaneous record, so it is flagged here and filed as an open question rather than printed as fact.",
    title: "Pauli Murray: is the ten dollar wager with Spottswood Robinson documented anywhere?",
    severity: "medium",
    question:
      "Is there a contemporaneous record (a letter, a class record, a newspaper item, a paper in the Murray or Robinson papers) of Murray betting Spottswood Robinson ten dollars in 1944 that Plessy would fall within twenty five years, and of Robinson paying it in the 1960s? Or does every published account trace back to Murray's own later memoir?",
    claim:
      "The lesson names the story as widely repeated, says it traces to Murray's own recollection rather than a contemporaneous record, and explicitly declines to assert it.",
    stakes:
      "It is the single most repeated anecdote about Murray and it is the kind of detail a reader will quote in an argument. If a primary record exists the lesson should print it, because it dates the moment the argument was taken seriously. If none exists, the current refusal is right and should stay, and the course has a worked example of a beloved story that cannot be sourced.",
    needs: [
      "Either a citation to a contemporaneous document, with the archive, collection and folder",
      "Or a statement from an archivist that the story appears only in Murray's own retrospective account",
      "The page of Murray's autobiography where Murray tells it, so the lesson can attribute it precisely",
    ],
    where: [
      "The Pauli Murray Papers at the Schlesinger Library, Radcliffe Institute, Harvard",
      "The Spottswood W. Robinson III papers, and the Howard University School of Law archives",
      "The Pauli Murray Center for History and Social Justice, which answers research questions",
    ],
  },
  {
    key: "credit00-traag-version-of-record",
    course: "who-gets-named",
    lesson: "the-footnote-inside-the-paper",
    quote:
      "That study is an eLife reviewed preprint rather than a version of record, so treat the citation as provisional.",
    title: "Matthew effect replication: has the Traag et al. study reached a version of record?",
    severity: "medium",
    question:
      "Has 'The Matthew effect and early-career setbacks in research funding: a replication study' (Traag, Brady, Vincent-Lamarre, Bidel, Lopes-Bento, Andersen and Bloch, eLife Reviewed Preprint 109042, posted 13 October 2025) since been published as a version of record, and did any of its numbers change? Specifically the 109,624 applications, the 14 programs and the six funders.",
    claim:
      "The lesson reports that the Matthew effect replicated and generalized while the early-career-setback claim did not, cites the reviewed preprint, and tells the learner to treat the citation as provisional.",
    stakes:
      "This is the only measured replication in the course and the lesson leans on it to teach that reporting the finding which did NOT survive is part of honest citation. If the numbers moved between preprint and final version, a course that teaches source discipline would be quoting stale figures, which is the exact failure it warns against.",
    needs: [
      "The final citation if one exists: journal, volume, pages, DOI and year",
      "Confirmation of the three figures (109,624 applications, 14 programs, six funders) in that version",
      "Whether the conclusion about the early-career-setback claim is unchanged",
    ],
    where: [
      "eLife's page for Reviewed Preprint 109042, which links any later version",
      "The DOI 10.7554/eLife.109042 and its version history",
      "The corresponding author's institutional page at Leiden CWTS",
    ],
  },
  {
    key: "credit00-hela-pseudonym-origin",
    course: "who-gets-named",
    lesson: "henrietta-lacks-and-the-substituted-name",
    quote:
      "Who introduced the false name, and why, is not settled by the record, and this course does not guess.",
    title: "HeLa: who first published the name Helen Lane, and in what document?",
    severity: "medium",
    question:
      "What is the earliest published appearance of 'Helen Lane' or 'Helen Larson' as the source of the HeLa cell line, and is there any documentary evidence of who introduced the substitution and why?",
    claim:
      "The lesson states that for roughly two decades the line was attributed in print to a person who did not exist, that the substitution ended with a 1973 query in Nature, and that who introduced the false name is not settled by the record.",
    stakes:
      "The substituted name is the load-bearing example in the archive-silences section, where the course argues that a plausible wrong answer is worse than a blank space because it stops the question being asked. Naming the earliest source would turn a general claim into a dated one. Guessing at a motive would be exactly the assertion the course forbids.",
    needs: [
      "The earliest citation using the false name, with journal, year and page",
      "The 1973 Nature item that recovered the real name, with its full citation",
      "Any archival evidence about who introduced the pseudonym, or a scholar's statement that none exists",
    ],
    where: [
      "The Johns Hopkins Medicine Henrietta Lacks pages and the university's own archives",
      "Nature's 1973 volumes, searching for the query that obtained her name",
      "Hannah Landecker's and Rebecca Skloot's published notes, which cite the early literature directly",
    ],
  },
  {
    key: "credit00-poro-college-year",
    course: "who-gets-named",
    lesson: "the-eminent-name-absorbs-the-story",
    quote:
      "Sources differ on whether the Poro complex opened in 1917 or 1918. This course follows the State Historical Society of Missouri and says 1918.",
    title: "Poro College: did the St. Louis complex open in 1917 or 1918?",
    severity: "low",
    question:
      "What year did Annie Turnbo Malone's Poro College complex at 4300 St. Ferdinand Avenue actually open, according to a contemporaneous source such as a city directory, a building permit, a deed, or the St. Louis Argus?",
    claim:
      "The lesson says 1918, following the State Historical Society of Missouri, and tells the reader other sources say 1917.",
    stakes:
      "Low on its own, and the lesson already reports the disagreement rather than hiding it. It matters because this course uses the Malone record as its example of documentation asymmetry, so a settled date from a contemporaneous St. Louis source would strengthen exactly the claim the lesson makes about which records survive.",
    needs: [
      "A contemporaneous document naming the opening year, with its archive and date",
      "Whether 1917 refers to the school's founding and 1918 to the building, which would explain both",
      "The citation for whichever source settles it",
    ],
    where: [
      "The Missouri Historical Society and the St. Louis city building permit records",
      "The St. Louis Argus, searched around 1917 and 1918",
      "The City of St. Louis page on the site of Poro College, and the National Register nomination if one exists",
    ],
  },
  {
    key: "credit00-colvin-death-date",
    course: "who-gets-named",
    lesson: "claudette-colvin-and-the-choice-not-to-name",
    quote:
      "She died in January 2026, aged eighty six; sources give slightly different days for her death and this course does not pick one.",
    title: "Claudette Colvin: what is the correct date of death?",
    severity: "medium",
    question:
      "On what date did Claudette Colvin die? Published reports in January 2026 give 13 and 14 January, and at least one account pairs 14 January with a day of the week that does not match it.",
    claim:
      "The lesson gives the month and year, states her age as eighty six, and says outright that sources disagree on the day.",
    stakes:
      "A date of death is exactly the kind of fact a reader assumes a cited course has right, and Colvin is one of the six people the course is built on. It is also a live example of the course's own rule: report the disagreement rather than picking. Once a family statement or an obituary of record settles it, the lesson should carry the day.",
    needs: [
      "The date given by the family, a funeral home notice, or an obituary of record",
      "The place of death, if the family has stated one",
      "The citation, so the lesson can attribute the date rather than assert it",
    ],
    where: [
      "A family statement, or the funeral home's published notice",
      "The New York Times or Associated Press obituary, which usually names its source for the date",
      "The Equal Justice Initiative and the National Museum of African American History and Culture, both of which published remembrances",
    ],
  },
  {
    key: "credit00-states-laws-imprint-year",
    course: "who-gets-named",
    lesson: "pauli-murray-the-argument-before-the-case",
    quote:
      "The imprint reads 1950 and library catalogs record it as 1950, corrected to 1951, and the Pauli Murray Center dates it 1951.",
    title: "States' Laws on Race and Color: 1950 or 1951?",
    severity: "low",
    question:
      "Was Pauli Murray's States' Laws on Race and Color actually issued in 1950 or 1951? Library catalogs record the imprint as 1950 with a bracketed correction to 1951, and secondary accounts use both years and occasionally 1948.",
    claim:
      "The lesson reports the disagreement rather than choosing, naming the imprint, the catalog correction, and the Pauli Murray Center's date.",
    stakes:
      "Small in itself, and the lesson is already honest about it. Worth closing because the book is the single most cited thing Murray produced and the course quotes Thurgood Marshall's description of it, so a reader chasing the citation should land on the right year the first time.",
    needs: [
      "The actual issue date, from the publisher's records or a contemporaneous review",
      "Why library catalogs bracket the correction, which usually indicates a known imprint error",
      "Whether any 1948 edition or precursor compilation exists, which would explain the third date",
    ],
    where: [
      "The HathiTrust and Library of Congress catalog records, including their notes fields",
      "The American Political Science Review's contemporaneous notice of the book, which carries its own date",
      "The archives of the Woman's Division of Christian Service of the Methodist Church, the publisher",
    ],
  },

  // ── The Editor of The Crisis (DIDWORK-SHE2) ─────────────────────────────────────────────────────
  {
    key: "jrf-birthplace",
    course: "the-editor-of-the-crisis",
    lesson: "jrf-the-life-in-one-primary-note",
    quote:
      "The note says she was born in Philadelphia. Modern reference works generally place her birth in Camden County, New Jersey, in April 1882, with the family moving to Philadelphia. Both cannot be right, and this course prints neither as settled.",
    title: "Fauset: was she born in Philadelphia or in Camden County, New Jersey?",
    severity: "medium",
    question:
      "Where was Jessie Redmon Fauset born? Her employer's own staff note in The Crisis for November 1919 says Philadelphia. Most modern reference works say Camden County, New Jersey (variously Fredericksville, Snow Hill, or what is now Lawnside). What does a primary vital or census record show?",
    claim:
      "The course quotes the 1919 note verbatim, states the disagreement, prints neither version as settled, and uses the case to teach that proximity is not the same as being in a position to know.",
    stakes:
      "Low stakes for the argument and high stakes for the course's credibility, because this is the lesson in which the course tells a learner how to handle exactly this kind of disagreement. If a birth record settles it, the lesson gets a real answer instead of a worked example, and the example can be replaced with one that is genuinely open.",
    needs: [
      "A primary record: a birth or baptismal record, or the earliest census entry naming her, with the enumeration district",
      "What that record gives as the place of birth, quoted",
      "If New Jersey, which municipality, and what it is called today",
      "Whether Carolyn Wedin Sylvander's biography cites a primary record for its date and place, and which one",
    ],
    where: [
      "New Jersey State Archives vital records, and Camden County municipal records for Lawnside",
      "The 1900 United States federal census, which should name her in the household",
      "Carolyn Wedin Sylvander, Jessie Redmon Fauset, Black American Writer (1981), and its notes",
    ],
  },
  {
    key: "jrf-acquisitions-beyond-hughes",
    course: "the-editor-of-the-crisis",
    lesson: "jrf-acquired-versus-published",
    quote:
      "Countee Cullen, Jean Toomer, Anne Spencer, Georgia Douglas Johnson, Arna Bontemps and Gwendolyn Bennett all appear in The Crisis while she ran the literary pages ... Whether she solicited a given poem, or Du Bois handed it to her, or it arrived unsolicited and she said yes, is a question the contents page cannot answer.",
    title: "Fauset: is there correspondence documenting any acquisition besides Hughes?",
    severity: "high",
    question:
      "Does surviving correspondence document Fauset soliciting, accepting or editing a specific piece by any writer other than Langston Hughes? Name the writer, the piece, the date, and the repository and collection where the letter sits.",
    claim:
      "The course teaches Hughes as the one fully documented acquisition, on his own account in The Big Sea, and states plainly that for every other name the record shows appearance during her tenure and not who chose the piece.",
    stakes:
      "This is the course's central evidentiary claim and the thing that separates it from the secondary literature, which conflates appeared with acquired. If letters exist in the Du Bois papers at Massachusetts or in the Cullen, Toomer or Bennett collections, the course is understating her documented record and should be corrected. If they do not, the refusal is the finding and should be stated even more firmly.",
    needs: [
      "For each documented case: the writer, the specific piece, the date, and the archive, collection and box or folder",
      "A quoted sentence from the letter showing the editorial act, not merely that the two corresponded",
      "Whether any marked typescript survives showing her revisions to a submitted piece",
      "Whether the W. E. B. Du Bois Papers include Crisis editorial correspondence distinguishing her decisions from his",
    ],
    where: [
      "W. E. B. Du Bois Papers, Special Collections and University Archives, University of Massachusetts Amherst (digitised finding aid and images)",
      "Countee Cullen Papers, Amistad Research Center; Jean Toomer Papers, Beinecke Library, Yale",
      "Gwendolyn Bennett Papers, Schomburg Center; Langston Hughes Papers, Beinecke Library",
    ],
  },
  {
    key: "jrf-civic-club-what-she-said",
    course: "the-editor-of-the-crisis",
    lesson: "jrf-the-civic-club-dinner",
    quote:
      "This is a fact about the notice and not proof that she was silent, and the distinction matters: a news column lists who was notable, not who spoke.",
    title: "Civic Club dinner, March 1924: did Fauset speak, and what is the source?",
    severity: "medium",
    question:
      "Did Jessie Fauset address the Civic Club dinner held in her honour on or about 21 March 1924, and what is the primary evidence? Contemporary press accounts, the Writers' Guild's own record, or a participant's letter would all count. Separately: is the widely repeated account that Alain Locke as master of ceremonies marginalised her at her own event traceable to a specific document?",
    claim:
      "The course quotes the May 1924 Crisis notice, observes that it names six male speakers and does not list the honoree among them, and explicitly refuses the stronger claim that she was silenced. It attributes no motive to Locke.",
    stakes:
      "The dinner is the course's central illustration and the point where an author is most tempted to overreach. David Levering Lewis's When Harlem Was in Vogue is the standard account and is often cited for a 1933 Fauset letter to Locke about the evening. This pass could not read that letter, so the course teaches only what the contemporaneous notice supports. If the letter is real and quotable, the lesson can say considerably more and should. If it is not, the refusal is correct and worth stating.",
    needs: [
      "Any contemporaneous account naming who spoke, from Opportunity, the New York Age, the Amsterdam News or the Survey",
      "The 1933 Fauset letter to Locke, if it exists: its repository, its date, and the passage about the dinner quoted verbatim",
      "The page reference in Lewis (1981) for the account of Locke's handling of the evening, and the source Lewis himself cites",
      "Whether the Writers' Guild left any minutes or programme for the evening",
    ],
    where: [
      "Alain Locke Papers, Moorland-Spingarn Research Center, Howard University",
      "Opportunity for April and May 1924, and the Black weekly press for late March 1924",
      "David Levering Lewis, When Harlem Was in Vogue (1981), and its notes",
    ],
  },
  {
    key: "jrf-du-bois-editorial-control",
    course: "the-editor-of-the-crisis",
    lesson: "jrf-whose-magazine-was-it",
    quote:
      "Nobody has produced a document showing Du Bois overruling her on a specific poem, and nobody has produced one showing her overruling him.",
    title: "The Crisis: is there a document showing who decided a specific literary acceptance?",
    severity: "medium",
    question:
      "Does any surviving document show W. E. B. Du Bois and Jessie Fauset disagreeing about, or separately deciding, a specific submission to The Crisis between October 1919 and April 1926? An office memorandum, a marked submission, or a letter to a contributor would settle it in either direction.",
    claim:
      "The course states that her authority over the literary pages is documented in title, in a legal filing and in her employer's own farewell, and that it was exercised inside an editorial line another person set. It calls the question serious, documented on both sides, and unresolved.",
    stakes:
      "This is the strongest objection to the course's thesis and the course answers it by holding it open. Holding a question open is only honest if nobody has in fact closed it. If a document exists in either direction and the course did not find it, the lesson is presenting a settled matter as contested, which is the mirror of the error the catalogue's rules exist to prevent.",
    needs: [
      "Any document naming a specific piece and who decided it, with repository and collection",
      "Whether Crisis office files for 1919 to 1926 survive anywhere as a body, or only as scattered correspondence",
      "Whether any scholar has published on the division of editorial labour at The Crisis in these years, and what they concluded",
      "Fauset's own account, if she left one, of how much latitude the post carried",
    ],
    where: [
      "W. E. B. Du Bois Papers, University of Massachusetts Amherst, correspondence 1919-1926",
      "NAACP Records, Manuscript Division, Library of Congress, for the magazine's administrative files",
      "Carolyn Wedin Sylvander (1981) and Cheryl A. Wall, Women of the Harlem Renaissance (1995)",
    ],
  },
  {
    key: "jrf-chinaberry-tree-foreword",
    course: "the-editor-of-the-crisis",
    lesson: "jrf-four-novels",
    quote:
      "Section 13 lists the four novels and their publishers and says nothing about the circumstances in which any of them was accepted.",
    title: "The Chinaberry Tree: is the story about the publisher's reader's report documented?",
    severity: "low",
    question:
      "Is there a documented source for the widely repeated account that Frederick A. Stokes required a foreword by the white novelist Zona Gale for The Chinaberry Tree (1931), on the ground that a reader had objected that no such Black people existed? The report is often quoted as saying there \"ain't no such colored people as these\". What is the primary source, and is the quotation accurate?",
    claim:
      "The course says nothing about it. Section 13 gives the four novels, their publishers and their dates, and Section 14 documents the reception problem from a 1925 Chicago Tribune objection reported in The Crisis rather than from this anecdote.",
    stakes:
      "If documented, this is the single sharpest illustration in the whole subject of the mechanism Fauset herself described in the 1926 Crisis symposium, that publishers refused the variant on commercial grounds. It would strengthen Section 14 considerably. It is omitted for now precisely because the quotation circulates without a primary attribution, and a fabricated-sounding quotation in a course about quotation drift would be self-refuting.",
    needs: [
      "The primary source for the reader's report or the publisher's requirement, quoted, with a repository",
      "Whether Zona Gale's foreword itself, in the 1931 first edition, says anything about why it was written",
      "Whether Fauset described the episode in correspondence or in an interview, and where",
      "Confirmation of the exact wording, since the version in circulation may be a paraphrase",
    ],
    where: [
      "The 1931 Frederick A. Stokes first edition of The Chinaberry Tree, read for Gale's foreword",
      "Zona Gale Papers, Wisconsin Historical Society",
      "Carolyn Wedin Sylvander (1981), and Deborah E. McDowell's introductions to the Beacon Press reissues",
    ],
  },
  // ── Shirley Graham Wrote the Opera First (DIDWORK-SHE3) ─────────────────────────────────────────
  // Nine hedges, all of them written into lessons rather than left implicit. The pattern worth
  // noticing: this subject shaved years off her own age in print, so the ordinary trick of
  // preferring the earliest source fails on her, and several of these can only be closed by a
  // registry, a transcript or a page image.
  {
    key: "sg-tomtom-broadcast",
    course: "shirley-graham",
    lesson: "sg-tom-tom",
    quote:
      "The NBC attribution traces to weak sources, and her radio play Track Thirteen really was an NBC broadcast in 1940, which is an easy thing to slide backwards onto the opera. Unverified, so not taught.",
    title: "Tom-Tom: was the 1932 premiere broadcast on radio at all?",
    severity: "medium",
    question:
      "Was any performance of Shirley Graham's opera Tom-Tom, at Cleveland Municipal Stadium on 30 June 1932 or later that season, carried on radio? If so, by which station or network, on what date, and what is the evidence?",
    claim:
      "Lesson 3 states that TIME's contemporaneous account mentions no broadcast, names the NBC claim as unverified, and suggests it migrated from her 1940 radio play Track Thirteen, which genuinely was an NBC broadcast. The course teaches the absence of evidence rather than a denial.",
    stakes:
      "The broadcast is one of the four premiere details the course publicly refuses to print, and lesson 3 is the course's worked example of how a retelling accretes false detail. If a broadcast IS documented, the course is teaching a real fact as a myth, which is the worst possible failure for a lesson about verification. If it is not, the refusal should stay and the reasoning is confirmed.",
    needs: [
      "A contemporaneous listing, log or newspaper radio page for late June or early July 1932 in Cleveland",
      "The station's call letters, and whether any relay was local, regional or national",
      "If nothing exists, a statement of where you looked, so the negative is recorded rather than reasserted",
    ],
    where: [
      "Cleveland Plain Dealer radio listings for 29 June to 10 July 1932, on microfilm or in a newspaper database",
      "The NBC History Files at the Library of Congress and the NBC collection at the Wisconsin Historical Society",
      "The Encyclopedia of Cleveland History's Stadium Opera entry and whatever it cites",
    ],
  },
  {
    key: "sg-tomtom-second-night",
    course: "shirley-graham",
    lesson: "sg-tom-tom",
    quote:
      "The combined figure above twenty five thousand is repeated everywhere, but the contemporary account puts about fifteen thousand at the premiere itself. The split is not settled and this course does not print it.",
    title: "Tom-Tom: how many performances, on what dates, and what were the attendances?",
    severity: "medium",
    question:
      "How many performances did Tom-Tom receive in the 1932 Stadium Opera season, on which dates, and what attendance figure is recorded for each? The modern account gives 10,000 at the first and 15,000 at the second; TIME on 11 July 1932 puts nearly 15,000 at the performance it calls the first.",
    claim:
      "Lesson 3 gives 30 June 1932 as the premiere and TIME's roughly fifteen thousand for that night, states that the modern 10,000 / 15,000 split is incompatible with the contemporaneous report, and prints neither the split nor a combined total.",
    stakes:
      "The 'more than 25,000' figure is the single most repeated fact about this opera and appears on the Harvard Gazette, Oberlin's own site and the Schlesinger Library's pages. If it is right, the course is being over cautious about a well documented number. If the dates or the split are wrong, a great many institutional pages are propagating one error, which is worth saying in print.",
    needs: [
      "The exact dates of every 1932 Tom-Tom performance",
      "A contemporaneous attendance figure for each, with the source that reported it",
      "Whether the 10,000 figure has any 1932 source at all, or first appears in a later retelling",
    ],
    where: [
      "Cleveland Plain Dealer and Cleveland Press for 29 June to 11 July 1932",
      "The Cleveland Public Library's Cleveland Digital Public Library and its Stadium Opera holdings",
      "Sarah Schmalenberger's 2006 Black Music Research Journal article, which worked the score and the season",
    ],
  },
  {
    key: "sg-sorbonne-record",
    course: "shirley-graham",
    lesson: "sg-training",
    quote:
      "Hold that one loosely: no account names a registration record, and the caution is earned by the next lesson.",
    title: "Did Shirley Graham actually enrol at the Sorbonne?",
    severity: "medium",
    question:
      "Is there any registration record, transcript, certificate or contemporaneous document placing Shirley Graham as a student at the Sorbonne, or at any named Paris institution, between December 1926 and about 1930? Or does the claim rest entirely on her own later accounts?",
    claim:
      "Lesson 2 says she was in France from December 1926 and reported studying music composition there, usually given as the Sorbonne, and states that no account names a registration record, so it is a repeated self report rather than a documented fact.",
    stakes:
      "Every biography of her carries the Sorbonne. If it is documented, the course is casting doubt on a real credential, which is unfair to a woman whose credentials were already discounted in her lifetime. If it is not, the hedge is correct and worth keeping, because this is a subject who demonstrably adjusted her own record and the course says so elsewhere.",
    needs: [
      "A registration or inscription record naming her, with the year and the faculty",
      "Or an explicit statement from a scholar who looked and found nothing",
      "The name of the actual institution, since the Sorbonne of that period covered several distinct faculties and music was not obviously among them",
    ],
    where: [
      "Her papers at the Schlesinger Library, Radcliffe Institute (MC 476)",
      "Gerald Horne's Race Woman and its notes on the Paris years",
      "Archives nationales and the Sorbonne's own registers for the later 1920s",
    ],
  },
  {
    key: "sg-messner-award-year",
    course: "shirley-graham",
    lesson: "sg-the-prize",
    quote:
      "Neither the book nor Horne dates the judging, and it was a manuscript competition, so a 1946 decision with a 1947 publication is plausible and unproven.",
    title: "What year was the Julian Messner Award announced?",
    severity: "low",
    question:
      "In what year was the Julian Messner Award for the best book combating intolerance in America announced to Shirley Graham for the manuscript published in 1947 as There Was Once a Slave?",
    claim:
      "Lesson 10 states the award, its value, its judges and the size of the competition from the book's own copyright page, and deliberately prints NO year, saying that the honest form is 'won the Julian Messner Award; published 1947'.",
    stakes:
      "Low, but the whole lesson is about getting prize records right, so a course that then leaves a date blank should be able to say either what the date is or that it was looked for and not found. Some sources give 1946, which would be consistent with a manuscript competition, and no source seen so far cites anything for it.",
    needs: [
      "A trade press announcement with a date, most likely in Publishers Weekly",
      "Or the terms of the competition, which would say whether the award was announced on submission or on publication",
    ],
    where: [
      "Publishers Weekly for 1946 and 1947",
      "New York Times book pages for the announcement of the award",
      "The Julian Messner imprint records, if any survive with its corporate successors",
    ],
  },
  {
    key: "sg-marriage-date",
    course: "shirley-graham",
    lesson: "sg-february-1951",
    quote:
      "First, a variant wedding date of 14 February circulates. It comes from a reference entry that also gives her birth year as 1907 and her age at death as 69, both demonstrably wrong, so this course prints 27 February and files a source check.",
    title: "Was the Du Bois wedding on 14 or 27 February 1951?",
    severity: "medium",
    question:
      "On what date did W. E. B. Du Bois and Shirley Graham marry? A New York City or New York State marriage record would settle it outright.",
    claim:
      "Lesson 15 prints 27 February 1951, sourced to an item recording the ceremony held with the W. E. B. Du Bois papers at UMass Amherst, and rejects the 14 February variant because its source also gets her birth year and her age at death wrong.",
    stakes:
      "The whole lesson is built on a dated sequence: indictment 9 February, arraignment 16 February, wedding, trial 18 November. The argument that they did NOT marry on the eve of the trial survives either date, but a course that teaches chronological precision cannot itself be loose about the one date at its centre.",
    needs: [
      "A New York marriage licence or certificate number and date",
      "Or a contemporaneous newspaper notice of the ceremony",
      "Confirmation of what the UMass item actually is: a certificate, a photograph, a letter, or a later note",
    ],
    where: [
      "New York City Municipal Archives marriage index for 1951",
      "The W. E. B. Du Bois papers (MS 312) at UMass Amherst, and the Credo digital repository",
      "New York Times and New York Amsterdam News for late February and early March 1951",
    ],
  },
  {
    key: "sg-ghana-citizenship-date",
    course: "shirley-graham",
    lesson: "sg-citizenship-coup",
    quote:
      "So this course prints no settled date and files a source check against the FBI file and the State Department record.",
    title: "When did Shirley Graham Du Bois change her citizenship, and by which act?",
    severity: "high",
    question:
      "When did Shirley Graham Du Bois acquire Ghanaian citizenship, and separately, when and by what act did she cease to be a United States citizen? One account gives 1961; another cites a Justice Department memorandum of 10 October 1963 recording that the American embassy at Accra reported on 4 October 1963 that she had renounced under section 349(a)(6) of the Immigration and Nationality Act of 1952.",
    claim:
      "Lesson 22 prints NO date. It gives both candidate accounts, notes that the 1961 version coincides with her arrival year and that the more specific 1963 version comes from a journalist writing in an article that misstates her death year, and files this check instead of choosing.",
    stakes:
      "The highest severity in this course. 'In 1961 both renounced US citizenship and became Ghanaian citizens' is one of the most repeated sentences about this couple and the course calls it wrong in both halves. If the 1963 renunciation is confirmed, the course should print it and say so plainly. If 1961 turns out to be right after all, a whole lesson's argument about contaminating dates needs rewriting.",
    needs: [
      "A Certificate of Loss of Nationality, or the State Department record of one, with a date",
      "The Ghanaian certificate of citizenship or the Ministry of the Interior letter for HER, as exists for him dated 16 February 1963",
      "The Justice Department memorandum of 10 October 1963 itself, rather than a report of it",
    ],
    where: [
      "Her FBI file, obtainable under the Freedom of Information Act",
      "State Department records at the National Archives, Record Group 59, on loss of nationality",
      "Her papers at the Schlesinger Library and the Du Bois papers at UMass Amherst",
    ],
  },
  {
    key: "sg-ghana-local-content",
    course: "shirley-graham",
    lesson: "sg-ghana-television",
    quote:
      "The share of locally made programming is reported at eighty five per cent in one place and seventy five per cent in another. Both figures circulate, they cannot both be right, and a source check is filed rather than a number chosen.",
    title: "What share of Ghana Television's output was locally produced under Graham Du Bois?",
    severity: "low",
    question:
      "What proportion of Ghana Television's programming was produced in Ghana during Shirley Graham Du Bois's directorship, from 31 July 1965 to February 1966, and what is the primary source for the figure?",
    claim:
      "Lesson 21 states that programming was produced in Ghana to an unusually high degree and prints no percentage, naming the conflict between the 85 and 75 per cent figures in circulation.",
    stakes:
      "Low on its own, but the figure is the main quantitative claim about what she actually achieved in the job, and it is the sort of number that gets repeated forever once a course prints it. A wrong one would also undercut a lesson that spends its length correcting other people's numbers.",
    needs: [
      "A primary figure from the broadcaster's own reporting or from a Ghanaian government publication of 1965 or 1966",
      "The definition being measured: hours, titles, or schedule share, since the three give different answers",
    ],
    where: [
      "Ghana Broadcasting Corporation archives in Accra",
      "Jennifer Blaylock's work on Ghanaian television and its citations",
      "Contemporary Ghanaian press for 1965 and 1966",
    ],
  },
  {
    key: "sg-mccarthy-subpoena",
    course: "shirley-graham",
    lesson: "sg-the-file",
    quote:
      "Whether she appeared before McCarthy's subcommittee on 15 July 1953 is unsettled, and a source check is filed against the Senate's own executive session transcripts, unsealed in 2003.",
    title: "Did Shirley Graham appear before McCarthy's subcommittee on 15 July 1953?",
    severity: "medium",
    question:
      "Did Shirley Graham appear before the Senate Permanent Subcommittee on Investigations on 15 July 1953, as the subpoena of 25 June 1953 required? If she did, what did she say, and did she invoke any privilege?",
    claim:
      "Lesson 17 documents the subpoena and its date, corrects the widespread claim that she testified before HUAC by pointing out that McCarthy chaired a SENATE body, notes she was named on a 1948 HUAC list of fronts, and says no evidence has been located that she testified before HUAC at all.",
    stakes:
      "The HUAC claim is repeated almost everywhere, and this lesson's correction of it is only worth making if the course can also say what DID happen. Leaving the appearance unresolved is honest and incomplete, and the transcripts to settle it were unsealed in 2003, so this is closeable by anyone willing to read them.",
    needs: [
      "The executive session transcript for 15 July 1953, or confirmation that no session took place that day",
      "Whether she appeared at all, and under what name, since she was then Shirley Graham Du Bois",
      "Any contemporaneous press report of an appearance",
    ],
    where: [
      "Executive Sessions of the Senate Permanent Subcommittee on Investigations, 83rd Congress, published by the Government Printing Office in 2003",
      "Her FBI file, which is likely to record any appearance",
      "New York Times and Washington Post for mid July 1953",
    ],
  },
  {
    key: "sg-death-date",
    course: "shirley-graham",
    lesson: "sg-ledger",
    quote:
      "Horne gives 1 April, which may be the memorial rather than the death, so a check is filed.",
    title: "Did Shirley Graham Du Bois die on 27 March or 1 April 1977?",
    severity: "low",
    question:
      "On what date did Shirley Graham Du Bois die in Beijing, and what is the 1 April date that Horne gives? Is it the memorial service, the announcement, or a genuinely different account of the death?",
    claim:
      "Lesson 23 prints 27 March 1977, breast cancer, aged 80, and says Horne gives 1 April, which may be the memorial rather than the death.",
    stakes:
      "Low in isolation, but this course makes a point of the fact that a syndicated reference entry gets her age at death wrong, and a course that says so should be able to state the date without a hedge of its own. It is also a question with a documentary answer somewhere.",
    needs: [
      "A death certificate or a Chinese official record",
      "The date of the Babaoshan memorial service, which would explain the discrepancy if it is 1 April",
      "The date and wording of the New York Times obituary",
    ],
    where: [
      "New York Times and Xinhua reports for late March and early April 1977",
      "Gerald Horne's Race Woman and its source for 1 April",
      "Her papers at the Schlesinger Library, and David Graham Du Bois's own papers",
    ],
  },
  {
    key: "sg-etta-bell-marriage",
    course: "shirley-graham",
    lesson: "sg-training",
    quote:
      "Those two facts cannot both stand beside an 1896 birth. A source check is filed.",
    title: "Etta Bell married David A. Graham in 1905, so who was Shirley Graham's mother?",
    severity: "high",
    question:
      "The 1916 Centennial Encyclopaedia of the A.M.E. Church states that the Reverend David A. Graham married Elizabeth Etta Bell in St. Paul, Minnesota, in November 1905. The Schlesinger Library names Elizabeth Etta (Bell) Graham as Shirley Graham's mother, and dates her birth to approximately November 1896. Which of those is wrong?",
    claim:
      "Lesson 2 prints 11 November 1896 in Indianapolis, names the contradiction openly, says no scholar appears to have addressed it, and files this check rather than choosing a resolution.",
    stakes:
      "High, and it is the strongest existing reason to doubt the 1896 date, which this course prints as fact and builds several arguments on: the nineteen year gap to the marriage, her age of 35 at the Tom-Tom premiere against TIME's 25, and her age at every later milestone. If the 1905 marriage is right and Etta Bell is her mother, the 1907 birth year that a syndicated reference entry gives becomes much harder to dismiss, and a section of this course needs rewriting.",
    needs: [
      "An Indiana birth record for Lola Shirley Graham, or the 1900 census image for the Graham household",
      "A Minnesota marriage record for David A. Graham and Elizabeth Etta Bell, with its actual date",
      "Whether the 1916 encyclopaedia's 1905 is a typographical error for 1895, which would resolve everything",
    ],
    where: [
      "Indiana State Department of Health vital records, and Indianapolis city directories for 1896 to 1900",
      "Minnesota Historical Society marriage records for Ramsey County",
      "The 1900 United States Census, searching the Graham household wherever David A. Graham was then posted",
    ],
  },
  {
    key: "sg-horne-quotations",
    course: "shirley-graham",
    lesson: "sg-fictionalized",
    quote:
      "Her biographies were, in Horne's words, at times criticized sharply for their inclusion of imagined dialogue, and he lists fictionalized dialogue and shimmering prose among her trademarks (Horne, 2000).",
    title: "Confirm the Race Woman quotations and page numbers against a print copy",
    severity: "medium",
    question:
      "Do the phrases this course attributes to Gerald Horne's Race Woman appear as quoted, and on which pages? Specifically: 'criticized sharply for their inclusion of imagined dialogue'; 'fictionalized dialogue and shimmering prose'; the sentence connecting her invented dialogue to her having created and unmade details of her own life; 'a bit unfair'; and the Cayton and Redding review citations.",
    claim:
      "Section 3 quotes and closely paraphrases Race Woman throughout, and cites it as Horne, G. (2000), New York University Press, WITHOUT page numbers, because the wording was read from a digitized copy whose pagination this pass could not confirm.",
    stakes:
      "This is the section where the course judges its own subject's documentation standards, so it is the one place where a loose citation would be self refuting. A missing page number is a lesser fault than a wrong one, which is why none are printed, but a cited quotation in a published course should carry a page a reader can turn to. Also confirm the edition year: most sources give 2000, at least one gives 2002.",
    needs: [
      "Page numbers for each quoted phrase, from a print or properly paginated copy",
      "The correct publication year and edition of Race Woman",
      "The full citations for the Horace Cayton (Chicago Sun, 13 April 1947) and Saunders Redding (Philadelphia Afro-American, 31 August 1946) reviews as Horne gives them",
    ],
    where: [
      "A library copy of Horne, G., Race Woman: The Lives of Shirley Graham Du Bois, New York University Press",
      "The NYU Press catalogue record for the edition and year",
      "The reviews themselves, in the Chicago Sun and Philadelphia Afro-American for those dates",
    ],
  },
  // ── Who Signs the Print (CREDIT-02) ───────────────────────────────────────────────────────────
  {
    key: "wsp-printmaking-workshop-founding-year",
    course: "who-signs-the-print",
    lesson: "the-founding-year-problem",
    quote:
      "Until one of those is on the table this stays open, and this course files it as an open question rather than resolving it in prose.",
    title: "Did the Printmaking Workshop open in late 1947 or in 1948?",
    severity: "medium",
    question:
      "Which year did Robert Blackburn open the Printmaking Workshop? The Library of Congress exhibition says he acquired his own lithographic press by late 1947 and opened his own studio in Chelsea in 1948, and the MacArthur Foundation's 1992 fellowship page also says 1948. The workshop's own successor, the Robert Blackburn Printmaking Workshop at the Elizabeth Foundation for the Arts, says he decided in late winter 1947 and opened on 17th Street.",
    claim:
      "Lesson 11 of the course teaches this as a genuine disagreement. It names both positions and both institutions, explains that the two may be marking different events in one continuous process (press acquired, then studio opened), and deliberately does NOT choose. Every quiz item on the topic asks the learner to report the disagreement rather than to give a year.",
    stakes:
      "Low for the argument and high for the course's own credibility rule, which is that a contested claim is taught as contested. If a dated primary document settles it, the lesson should say so and name the document rather than continuing to present an answered question as open. Note also that two of the three sources now on the 1948 side (Library of Congress, MacArthur Foundation) are not independent of each other if both drew on the same 2003 exhibition research.",
    needs: [
      "A dated primary document: a lease or rent receipt for the Chelsea or 17th Street premises, a dated invoice or bill of sale for the lithographic press, a contemporaneous letter, or a New York City directory listing",
      "Whether the Library of Congress's Printmaking Workshop Records finding aid states a founding date, and which",
      "Whether the workshop's successor can say what evidence its late winter 1947 date rests on",
    ],
    where: [
      "Library of Congress Manuscript Division, Printmaking Workshop Records finding aid",
      "The Robert Blackburn Printmaking Workshop at the Elizabeth Foundation for the Arts, which holds or knows the institutional memory",
      "New York City directories and Manhattan property records for 1947 and 1948",
    ],
  },
  {
    key: "wsp-charles-white-otis-appointment",
    course: "who-signs-the-print",
    lesson: "teaching-with-no-format",
    quote:
      "Otis College's own account says he joined the faculty in 1964. Literature connected with the 2019 LACMA retrospective gives 1965.",
    title: "When did Charles White join the Otis faculty, and was he its first Black faculty member?",
    severity: "medium",
    question:
      "Two questions, both needing Otis College itself. First, did Charles White join the Otis Art Institute faculty in 1964 or 1965? The college's own LibGuide says 1964; coverage connected with the 2019 LACMA retrospective says 1965. Second, is the widely repeated claim that he was the school's first Black faculty member true, and does Otis state it anywhere in its own words?",
    claim:
      "The lesson reports the year as contested, names both positions, and picks neither. It deliberately does NOT print the first-Black-faculty-member claim at all, on the rule that a first claim needs the issuing institution. The lesson says so out loud, so a learner knows the omission is a decision.",
    stakes:
      "Medium. The year changes nothing about the argument and the course says so, but the first claim does matter: it is repeated constantly, it would be a genuinely notable fact, and printing it unverified is exactly the hostage this course warns against in its own final lesson. If Otis confirms it, the lesson should carry it with the citation. If Otis cannot, the refusal should stay and the reason should stay visible.",
    needs: [
      "The year of White's faculty appointment, from an Otis College personnel record, catalogue, or an archivist's written statement",
      "Whether Otis College will state in its own words that he was the first Black member of its faculty, and on what evidence",
      "If the first claim is true, the exact wording Otis uses, so the course can quote rather than paraphrase",
    ],
    where: [
      "Otis College of Art and Design archives and library, which maintain the LibGuide that currently says 1964",
      "The Charles White: A Retrospective catalogue (Museum of Modern Art / LACMA, 2018 to 2019), whose chronology should be dated and sourced",
      "The Charles White Archives, which handle the estate's records",
    ],
  },
  {
    key: "wsp-emma-amos-spiral-year",
    course: "who-signs-the-print",
    lesson: "the-only-woman-in-the-room",
    quote:
      "One detail does remain unsettled: some accounts date her joining to 1963 rather than 1964, and this course follows the Studio Museum's 1964 while filing the discrepancy as an open question rather than smoothing it over.",
    title: "Did Emma Amos join Spiral in 1963 or 1964?",
    severity: "low",
    question:
      "In which year did Emma Amos become a member of Spiral? The Studio Museum in Harlem says 1964, tying the invitation to her master's study at New York University under Hale Woodruff. Several other accounts say 1963, the year the collective was co-founded. Which is right, and is there a contemporaneous record of Spiral's membership?",
    claim:
      "The lesson follows the Studio Museum and prints 1964, states in the lesson body that other accounts say 1963, and does not present the year as settled. The separate and more important claim, that she was the only woman admitted to the group, IS printed, verified against the Studio Museum.",
    stakes:
      "Low. Nothing in the argument turns on the year, and the load bearing claim (only woman admitted, member until the 1965 dissolution) is verified independently. It is filed because the course's rule is that an unresolved point gets written down rather than smoothed over, and because a reader who checks will find the conflict and should find the course already acknowledging it.",
    needs: [
      "A contemporaneous record of Spiral's membership, such as a meeting note, the 1965 First Group Showing catalogue, or correspondence",
      "Amos's own account of the year, from her oral history or published interviews",
      "Whether any account distinguishes the year she was invited from the year she began attending",
    ],
    where: [
      "The Studio Museum in Harlem, which mounted a Spiral exhibition and holds research on the group",
      "Emma Amos's 2011 oral history and the Georgia Museum of Art's Emma Amos: Color Odyssey catalogue",
      "Archives of American Art, for the papers of Spiral members including Bearden, Alston and Woodruff",
    ],
  },
  {
    key: "wsp-africobra-print-price",
    course: "who-signs-the-print",
    lesson: "cheap-multiple-and-portable",
    quote:
      "A dollar figure circulates. No institutional source this course could reach states it, so the lesson says affordably priced and stocked in Black-owned businesses, which the Studio Museum does state.",
    title: "What did AfriCOBRA actually charge for its poster prints?",
    severity: "low",
    question:
      "Did AfriCOBRA sell its poster prints at a fixed price, and if so what was it? A figure of ten dollars circulates widely in secondary writing. Is it stated anywhere by the artists themselves, by a museum, or in a contemporaneous document, and did it apply to all the group's prints or to a particular edition or exhibition?",
    claim:
      "The lesson prints no price at all. It says the works were affordably priced and stocked in Black-owned businesses, which is the Studio Museum in Harlem's own wording, and the dollar figure is deliberately omitted as unverified.",
    stakes:
      "Low, but the detail is the single most vivid thing in the lesson and it would make the argument concrete: a price is what turns 'affordable' from an adjective into evidence about who could own the work. Worth closing precisely because it is the kind of detail a course is tempted to print on the strength of repetition alone.",
    needs: [
      "A price stated by an AfriCOBRA member in a published interview or in Barbara Jones-Hogu's 1973 essay on the group's history, philosophy and aesthetics",
      "Or a museum wall text, catalogue entry or object record that states a price and gives its source",
      "The scope of the figure: all prints, or one portfolio, or one exhibition",
    ],
    where: [
      "Barbara Jones-Hogu, 'The History, Philosophy and Aesthetics of AfriCOBRA', and any reprint of it",
      "The DePaul Art Museum, which mounted a Jones-Hogu exhibition, and the Smart Museum of Art at the University of Chicago",
      "Smithsonian American Art Museum and Studio Museum in Harlem object records for AfriCOBRA prints",
    ],
  },
  // ── The Name on the Door (CREDIT-03) ──────────────────────────────────────────────────────────
  {
    key: "notd-abele-chief-designer-year",
    course: "the-name-on-the-door",
    lesson: "abele-and-the-office",
    quote:
      "Nothing in the argument turns on the year. The course's rule is that an unresolved conflict between institutional sources gets written down rather than smoothed over.",
    title: "Did Julian Abele become Trumbauer's chief designer in 1909 or 1908?",
    severity: "low",
    question:
      "In which year was Julian Francis Abele promoted to chief designer of Horace Trumbauer's office? The University of Pennsylvania's University Archives and Records Center says he advanced to the position in 1909, and Duke University Libraries independently says 1909. The NCSU Libraries' North Carolina Architects and Builders entry says Trumbauer brought him into the firm in 1906 and promoted him to chief designer in 1908.",
    claim:
      "Lesson 9 reports the disagreement, names all three institutions, states that nothing in the argument turns on the year, and deliberately does not choose. Every quiz item on the topic asks the learner to report the disagreement rather than to give a single year.",
    stakes:
      "Low for the argument and high for the course's own credibility rule, which is that a contested claim is taught as contested. If a dated employment record settles it, the lesson should say so and name the document rather than continuing to present an answered question as open. Note also that Penn and Duke may not be independent of each other if both drew on the same biographical research.",
    needs: [
      "A dated primary document: a payroll or personnel record from the Trumbauer office, a contemporaneous city directory or professional register listing his title, or dated correspondence in which he is described as chief designer",
      "Whether Dreck Spurlock Wilson's African American Architects: A Biographical Dictionary 1865-1945 gives a year, and what evidence it cites for it",
      "Whether the NCSU entry's 1908 rests on a source Penn and Duke did not consult, or on a transcription slip",
    ],
    where: [
      "University of Pennsylvania University Archives and Records Center, which holds Abele material and wrote the 1909 biography",
      "The Athenaeum of Philadelphia, which holds Trumbauer office drawings and interview files",
      "Duke University's Julian Abele reference collection in the Rubenstein Library",
    ],
  },
  {
    key: "notd-duke-portrait-year",
    course: "the-name-on-the-door",
    lesson: "corrections-that-happened",
    quote:
      "Three institutional accounts, three years. This course reports the disagreement and does not choose.",
    title: "When was Duke's first portrait of Julian Abele unveiled: 1987, 1988 or 1989?",
    severity: "low",
    question:
      "In which year was the commissioned portrait of Julian Abele first unveiled and hung in the foyer of Duke's Allen Building? Duke University Libraries says the Black Graduate and Professional Student Association unveiled it in 1987. Duke Today's own coverage of the 2016 quad naming says 1988. The NCSU Libraries entry gives a precise date of 21 April 1989.",
    claim:
      "Lesson 22 reports all three years, names the institution behind each, and does not choose. It uses the disagreement as an example of the same discipline the course applies to Abele's promotion year.",
    stakes:
      "Low for the argument and useful as a teaching example, because it is a case where a single university's own publications disagree with each other about an event on its own campus within living memory. If Duke can date the unveiling from an event programme or a campus newspaper report, the lesson should carry the date and name the document, and keep the disagreement only as a footnote about how quickly an institutional record diverges.",
    needs: [
      "A dated event programme, press release, or Duke Chronicle report of the unveiling",
      "Whether the 1989 date in the NCSU entry refers to a second event, such as a formal dedication following an earlier unveiling",
      "Whether the Black Graduate and Professional Student Association's own records date the first Julian Abele Awards banquet, which the accounts tie to the portrait",
    ],
    where: [
      "Duke University Archives in the David M. Rubenstein Rare Book and Manuscript Library",
      "The Duke Chronicle's digitised archive for the years 1987 to 1989",
      "Duke's Office of Institutional Equity or the Black Graduate and Professional Student Association's own records",
    ],
  },
  {
    key: "notd-chase-texas-licence",
    course: "the-name-on-the-door",
    lesson: "what-a-licence-gates",
    quote:
      "The state historical association's entry does not say it, and this course's rule is that a specific claim about what a licensing board did needs the board or an equivalent record.",
    title: "How and when exactly was John S. Chase licensed in Texas?",
    severity: "medium",
    question:
      "What is the documented record of John Saunders Chase's Texas architectural registration? Several accounts say he petitioned the Texas Board of Architectural Examiners to waive an internship requirement he could not satisfy because no white firm would employ him, and give July 1954 as the month of licensure. The Texas State Historical Association's Handbook of Texas entry states only that he was the first African American licensed to practice architecture in Texas, with no month and no procedural detail.",
    claim:
      "Lesson 6 prints the Handbook of Texas facts (Hampton degree in 1948, first African American to enrol at UT Austin's architecture school in 1950, graduated 1952, could not find work at white firms, opened his own practice, first African American licensed in Texas) and deliberately does NOT print the waiver petition or the month. The lesson says out loud that the omission is a decision.",
    stakes:
      "Medium. The waiver detail, if documented, would be the single sharpest illustration in the whole course of how the experience requirement operates as a gate, because it would show a board being asked to set aside a requirement the market had made impossible to meet. Printing it unverified is exactly the hostage the course warns against in lesson 14. If the board's records confirm it, the lesson should carry it with the citation; if they cannot, the refusal should stay and the reason should stay visible.",
    needs: [
      "The Texas Board of Architectural Examiners' registration record for Chase: the date of registration and the certificate or registration number",
      "Any board minute, correspondence or docket entry recording a petition to waive an internship or experience requirement",
      "If the waiver account originates in an interview or a memoir, the exact wording and where it was published",
    ],
    where: [
      "The Texas Board of Architectural Examiners, and its records held by the Texas State Library and Archives Commission",
      "The John S. Chase papers and the Chase family, and the University of Texas at Austin's Alexander Architectural Archives",
      "Texas Southern University, where Chase taught from 1952, and the Houston chapter of the American Institute of Architects",
    ],
  },
  {
    key: "notd-williams-aia-membership-year",
    course: "the-name-on-the-door",
    lesson: "a-door-of-your-own",
    quote:
      "Neither source gives a year for his AIA membership, so this course does not print one.",
    title: "In what year did Paul Revere Williams become a member of the AIA?",
    severity: "low",
    question:
      "In what year did Paul Revere Williams join the American Institute of Architects, and does the institute itself state that he was its first African American member? The Getty Research Institute states the first without a year. The Los Angeles Conservancy dates his fellowship to 1957 and gives no year for ordinary membership. A year of 1923 circulates widely, but that is also the year he opened his own practice, which is the kind of coincidence that suggests a conflation.",
    claim:
      "Lesson 19 prints the three firsts exactly as the Getty states them, with no year attached to the membership, and says in the lesson that neither source gives one. The 1957 fellowship and the 2017 Gold Medal are printed with their sources.",
    stakes:
      "Low for the argument and worth closing because it is a first claim about a named institution, which is the category this course holds to the highest standard. A widely repeated year that turns out to be the year he opened his office would be a small, checkable, and embarrassing error to have printed.",
    needs: [
      "The AIA's own record of Williams's election to membership, with the year",
      "Whether the AIA will state in its own words that he was its first African American member, and on what evidence",
      "The correct year of his election to the College of Fellows, to confirm the Conservancy's 1957",
    ],
    where: [
      "The American Institute of Architects' membership and College of Fellows records in Washington, D.C.",
      "The Getty Research Institute and the USC School of Architecture, joint holders of the Paul Revere Williams archive",
      "Karen Elyse Hudson's published work on her grandfather, which draws on family papers",
    ],
  },
  {
    key: "notd-williams-upside-down-drawing",
    course: "the-name-on-the-door",
    lesson: "a-door-of-your-own",
    quote:
      "It could not locate Williams saying either thing in his own published words, and has filed the question rather than treating an institutional retelling as a first-hand account.",
    title: "Did Paul Revere Williams describe drawing upside down in his own words?",
    severity: "low",
    question:
      "Is there a first-hand statement by Paul Revere Williams that he learned to draw upside down so that white clients could sit across the table from him rather than beside him, and that he toured construction sites with his hands clasped behind his back? The Getty Research Institute states both as fact in its 2020 archive announcement. Does the underlying account come from Williams himself, for example his 1937 essay in The American Magazine, or from family recollection?",
    claim:
      "Lesson 19 prints both details as the Getty states them, attributes them to the Getty by name, and adds explicitly that the course could not locate Williams saying either in his own published words. It does not present them as first-hand testimony.",
    stakes:
      "Low. The detail is true in the sense that an institution holding his archive prints it, and this course says so. But it is one of the most repeated anecdotes in American architectural history and the kind that becomes unfalsifiable through repetition, exactly like the Abele servant story. If Williams wrote it himself, the lesson should quote him instead of the retelling. If the account traces only to family recollection, saying so makes it stronger rather than weaker.",
    needs: [
      "The full text of Paul R. Williams, 'I Am a Negro', The American Magazine, July 1937, and whether either detail appears in it",
      "Whether Karen Elyse Hudson's books cite a source for the upside-down drawing, and what it is",
      "Whether the Getty can say what source its own announcement drew on",
    ],
    where: [
      "The Paul Revere Williams archive at the Getty Research Institute and the USC School of Architecture",
      "Bound volumes of The American Magazine for July 1937, held by major research libraries",
      "Karen Elyse Hudson's published biographies of Williams",
    ],
  },
  {
    key: "notd-daaa-current-count",
    course: "the-name-on-the-door",
    lesson: "counting-who-is-in-the-room",
    quote:
      "That figure belongs to whichever edition of the introduction you are reading, and the page carries no date, so this course reports the sentence and does not treat the number as current.",
    title: "What is the current, dated count in the Directory of African American Architects?",
    severity: "medium",
    question:
      "How many licensed African American architects does the Directory of African American Architects currently list, how many of them are women, and as of what date? The directory's published introduction states that it lists only eighty four women, but the page carries no date and the directory has since moved to the Directories of Diverse Architects and Designers under NOMA, whose own site says the data is a combination of the old and new databases during a migration.",
    claim:
      "Lesson 7 quotes the introduction's sentence about eighty four women, states explicitly that the page is undated and that the number is therefore not treated as current, and carries no live total from the directory at all. The dated figure the lesson relies on is NCARB's two percent from its 2025 edition reporting 2024 data.",
    stakes:
      "Medium. The whole point of that lesson is that a count is only usable with a method and a date attached, so the course would be violating its own rule if it printed a live number it could not date. A dated figure from the directory's maintainers, especially the women's count, would let the lesson show two independent measurements of the same population rather than one.",
    needs: [
      "A current total of licensed African American architects in the directory, with the date the count was taken",
      "The current count of women, with its date",
      "Whether the migration to the new database is complete, and whether the pre-migration and post-migration counts are comparable",
    ],
    where: [
      "The Directories of Diverse Architects and Designers, a project of the National Organization of Minority Architects",
      "Bradford C. Grant and Dennis Alan Mann, the founders, and the University of Cincinnati's School of Architecture and Interior Design",
      "NOMA's national office, which now stewards the directory",
    ],
  },
  // ── Written by Himself (CREDIT-WRI1) ────────────────────────────────────────────────────────────
  {
    key: "wbh-malcolm-x-first-printing-year",
    course: "written-by-himself",
    lesson: "as-told-to-in-the-modern-trade",
    quote:
      "The book is generally dated 1965, and the Internet Archive copy is catalogued as Grove Press, 1966, which is the kind of first-printing-versus-later-printing discrepancy this catalog reports instead of choosing.",
    title: "Is the Grove Press Autobiography of Malcolm X first printing 1965 or 1966?",
    severity: "low",
    question:
      "What year does the FIRST Grove Press printing of The Autobiography of Malcolm X carry on its title page, and does that first printing carry the same credit line as later ones? The book is almost universally dated 1965. The copy digitised at the Internet Archive, which this course read for the title-page wording, is catalogued as Grove Press, 1966. Both can be true if the archived copy is a later printing, but the course has not seen a first printing.",
    claim:
      "Lesson 21 reports the discrepancy in one sentence, states that it is a first-printing-versus-later-printing question, and does not choose a year. The load-bearing claim in that lesson is the title-page PHRASE, which the archived copy carries, not the year.",
    stakes:
      "Low for the argument and real for the course's own method, since the lesson is specifically about a credit line being remembered inaccurately. If the first printing carries a different credit line from the copy this course read, the lesson's correction would need rewriting rather than dating.",
    needs: [
      "The title-page year and the credit-line wording of a verified first Grove Press printing",
      "A national library catalogue record (Library of Congress or British Library) giving the first-publication year and the statement of responsibility as printed",
      "Whether any printing carries the phrase \"as told to Alex Haley\" on the title page rather than on the jacket or cover",
    ],
    where: [
      "The Library of Congress catalogue record for the first Grove Press edition",
      "Grove Atlantic, the successor to Grove Press, which may hold printing records",
      "A rare-book dealer's collation of a verified first printing, which describes the title page in detail",
    ],
  },
  {
    key: "wbh-yellin-1981-pagination",
    course: "written-by-himself",
    lesson: "how-yellin-settled-it",
    quote:
      "In 1981, Yellin published \"Written by Herself: Harriet Jacobs's Slave Narrative\" in the journal American Literature.",
    title: "Confirm the volume, issue, pages and stable link for Yellin's 1981 article",
    severity: "low",
    question:
      "What are the exact volume, issue, page range and DOI or JSTOR stable URL for Jean Fagan Yellin's 1981 article \"Written by Herself: Harriet Jacobs's Slave Narrative\" in American Literature? Secondary listings agree on volume 53, November 1981, pages 479-486, but the course could not open the journal's own record or a JSTOR page to confirm the issue number, the pagination or a stable identifier, so the citation is printed without a URL.",
    claim:
      "Lesson 18 cites Yellin (1981), American Literature, 53(3), 479-486, with no URL, and states the year and journal in the body. Nothing in the argument depends on the page range; the load-bearing facts are the year, the journal and that the article preceded the 1987 edition.",
    stakes:
      "Low for the teaching and material for the citation list, because this catalog's rule is a DOI or stable URL wherever one exists. A confirmed identifier would let a reader check the article rather than take the course's word for it, which is exactly the standard the course teaches.",
    needs: [
      "The issue number, exact page range, and DOI or JSTOR stable URL from Duke University Press or JSTOR",
      "Whether the article title uses \"Jacobs'\" or \"Jacobs's\" as printed in the journal",
      "Whether an open-access version exists that could be linked instead",
    ],
    where: [
      "Duke University Press, which publishes American Literature",
      "JSTOR's record for American Literature volume 53",
      "Any university library's catalogue record for the bound volume",
    ],
  },
  {
    key: "wbh-fisher-1881-imprint",
    course: "written-by-himself",
    lesson: "dictated-and-unattributed",
    quote:
      "San Francisco, 1881. What Mrs. Fisher Knows About Old Southern Cooking, Soups, Pickles, Preserves, Etc., by Mrs. Abby Fisher, late of Mobile, Alabama.",
    title: "Which printing office issued Abby Fisher's 1881 cookbook?",
    severity: "low",
    question:
      "What imprint appears on the title page of the first edition of What Mrs. Fisher Knows About Old Southern Cooking? The full-text copy at the Internet Archive that this course read gives \"Mills's Co-operative Printing Office, 420, 424 & 430 Montgomery Street\". A number of accounts of the book instead name the Women's Co-operative Printing Office of San Francisco. The two may be the same firm under different names, successive firms, or two different issues.",
    claim:
      "Lesson 15 names neither printer. It gives only the city and year, cites the Internet Archive full text, and rests its argument on the Preface and Apology and on the reference-list heading, neither of which is affected by the imprint question.",
    stakes:
      "Low for the argument and worth settling for accuracy, because the Women's Co-operative Printing Office is frequently mentioned as part of the book's significance, and if that attribution is wrong it is being repeated widely. If the two names belong to one firm, saying so would let the lesson name it.",
    needs: [
      "The imprint as printed on a verified first-edition title page",
      "Whether Mills's Co-operative Printing Office and the Women's Co-operative Printing Office were the same business, successive businesses, or unrelated",
      "Whether more than one 1881 issue exists with different imprints",
    ],
    where: [
      "The Library of Congress rare book record for the 1881 edition",
      "The California Historical Society and the San Francisco Public Library's California collection",
      "Michigan State University Libraries' Feeding America digital cookbook collection, which holds the title",
    ],
  },
  {
    key: "wbh-keckley-authorship-doubt-history",
    course: "written-by-himself",
    lesson: "keckley-doubted-and-punished",
    quote:
      "Behind the Scenes was edited by the journalist James Redpath, and there has long been argument about how much of the book is his.",
    title: "What is the documented history of doubt about Elizabeth Keckley's authorship?",
    severity: "medium",
    question:
      "Who publicly questioned Elizabeth Keckley's authorship of Behind the Scenes, when, and on what grounds, and who answered them? This course found second-hand reports of a 1935 Washington Star article by David Barbee attributing the book to Jane Swisshelm and questioning whether Keckley existed at all, answered by John E. Washington in They Knew Lincoln (1942). Neither could be confirmed against a source the course could open, so neither is printed.",
    claim:
      "Lesson 19 says only what Documenting the American South says: that there is speculation about the level of involvement of Keckley's editor James Redpath, and that verifiable facts in the book have affirmed its authenticity. It names no earlier doubter and prints no proportion of the text.",
    stakes:
      "Medium. If the 1935 attempt is real, it is the strongest documented case in this entire course of a Black woman's authorship being denied outright rather than merely doubted, and answered by a named Black scholar seven years later. That is a correction with the same shape as the Jacobs case and it currently sits unprinted because it could not be verified.",
    needs: [
      "The Washington Star article of 11 November 1935, its author, and exactly what it claimed",
      "The passage in John E. Washington's They Knew Lincoln (1942) that answers it, with a page reference",
      "Jennifer Fleischner's scholarly position on Redpath's role, quoted rather than summarised, from Mrs. Lincoln and Mrs. Keckly",
    ],
    where: [
      "The Washington Star's microfilm run, held by the District of Columbia Public Library and the Library of Congress",
      "They Knew Lincoln (1942), reissued by Oxford University Press with a scholarly introduction",
      "Jennifer Fleischner's Mrs. Lincoln and Mrs. Keckly, the scholarly anchor for the authorship question",
    ],
  },
  // ── The Match (WARRANT-01) ────────────────────────────────────────────────────────────────────
  {
    key: "match-1890-annual-appropriation-ended-1995",
    course: "the-match",
    lesson: "cash-not-land",
    quote:
      "That is what the note says. What it did in practice to the institutions, and how it sits beside the capacity grants Section 3 covers, is a question this course has filed rather than answered",
    title: "What did the 1994 provision ending payments under the Act of August 30, 1890 actually do?",
    severity: "medium",
    question:
      "Public Law 103-330, title VII, section 724 (30 September 1994) provided that no funds shall be available in fiscal year 1995 and thereafter for payments under the Act of August 30, 1890 and the tenth and eleventh paragraphs of the 1907 Act (7 U.S.C. 321 et seq.). What happened in practice? Were the 1890 Act's annual $50,000 payments genuinely discontinued from FY1995, were they folded into another appropriation line, and did the change affect the 1890 institutions, the 1862 institutions, or both?",
    claim:
      "Lesson 6 quotes the statutory note verbatim, says that is what the note says, and explicitly declines to interpret it. No consequence is asserted anywhere in the course.",
    stakes:
      "Medium. If the payments simply ended, that is a materially interesting fact about the 1890 Act's own money that sits directly on this course's spine and is currently unsaid. If they were folded into a successor line, a reader who found the note independently would reasonably assume the course had missed something. Either way the gap is visible and unexplained.",
    needs: [
      "What Congress intended by P.L. 103-330 sec. 724, from the appropriations report language for FY1995",
      "Whether payments under 7 U.S.C. 322 appear in any appropriations act after FY1994, and if not, whether a successor line replaced them",
      "Whether the change reached the 1890 institutions' share under 7 U.S.C. 323, the 1862 colleges, or both",
    ],
    where: [
      "The FY1995 Agriculture appropriations act (P.L. 103-330) and its committee reports, on congress.gov",
      "CRS reports on land-grant university funding, particularly R45897 on the land-grant system",
      "USDA NIFA budget justifications for FY1994 and FY1995",
    ],
  },
  {
    key: "match-2026-usda-1890-mou-text",
    course: "the-match",
    lesson: "a-remedy-without-money",
    quote:
      "This course did not read the memorandum itself, so it does not tell you what the text does or does not contain.",
    title: "What does the March 2026 USDA / Council of 1890 Universities memorandum actually say?",
    severity: "medium",
    question:
      "Obtain the text of the memorandum of understanding signed by USDA and the Council of 1890 University Presidents in March 2026. Confirm its exact signing date, the signatories by name and title, and whether the document itself carries any dollar figure, appropriation, funding commitment or measurable target.",
    claim:
      "Lesson 19 dates the signing to 5 March 2026 on West Virginia State University's own announcement, describes the task force and the meeting frequency from that announcement, and says explicitly that neither the parties' announcements nor the trade press names a dollar figure. It does not characterise the text.",
    stakes:
      "Medium. This is the course's closing lesson and its honest ending depends on the distinction between the reporting naming no money and the document containing none. If the memorandum does carry a commitment, the closing lesson understates what happened; if it does not, the lesson can say so directly instead of hedging.",
    needs: [
      "A copy of the memorandum, or USDA's own release describing it",
      "The exact signing date, confirmed against a USDA source rather than a signatory institution's account",
      "Whether the text names any dollar figure, appropriation or measurable target",
      "Whether the claim that USDA has signed such agreements since the Reagan administration can be documented with at least two prior examples and their dates",
    ],
    where: [
      "USDA's newsroom and its Office of Partnerships and Public Engagement (usda.gov returns HTTP 403 to automated fetches, so a browser or a records request may be needed)",
      "The 1890 Universities Foundation and the Council of 1890 University Presidents",
      "Any of the nineteen institutions' government relations offices",
    ],
  },
  {
    key: "match-1994-endowment-mechanism",
    course: "the-match",
    lesson: "three-tiers-in-one-row",
    quote:
      "It does not narrate the 1994 institutions' own story, their endowment arrangements, or what tribal colleges do",
    title: "What is the 1994 institutions' endowment mechanism, and do they receive only the interest?",
    severity: "low",
    question:
      "The Equity in Educational Land-Grant Status Act of 1994 created an endowment arrangement for the 1994 institutions. What amount did Congress authorize, is the principal held by the Treasury with only the income distributed, and what has the annual distribution been in recent years?",
    claim:
      "Lesson 11 says nothing about the endowment. It reports only the CRS Table 1 row, whose 1994 capacity-funding cell is blank because no comparable programmes exist, and says explicitly that the endowment arrangement is not this course's material.",
    stakes:
      "Low for this course, which deliberately declines to narrate it, but the figure is exactly the kind of round number that circulates without provenance and it will be load-bearing for WARRANT-99, where the three tiers are compared directly.",
    needs: [
      "The authorized amount and the statutory mechanism, from the Act as codified in the note to 7 U.S.C. 301",
      "Whether the institutions receive income only, and how the distribution is calculated",
      "The most recent annual distribution total, from the agency's own published letters",
    ],
    where: [
      "USDA NIFA's Tribal College Endowment Program distribution letters, which are published as PDFs",
      "The Equity in Educational Land-Grant Status Act of 1994, Pub. L. 103-382, tit. V, pt. C",
      "The American Indian Higher Education Consortium",
    ],
  },
  {
    key: "match-annual-capacity-and-match-report",
    course: "the-match",
    lesson: "do-it-yourself",
    quote:
      "Section 7116 of the 2018 farm bill, codified at 7 U.S.C. § 2207d, requires USDA to report annually on federal capacity funding allocations and non-federal matching funds by institution and by grant programme",
    title: "Where is the annual capacity-funding-and-match report published, and what is the latest one?",
    severity: "high",
    question:
      "Locate the report 7 U.S.C. 2207d requires USDA to publish annually. What is its stable URL or publication route, which fiscal year does the most recent edition cover, and which institutions does it identify as having received matching fund waivers in that year?",
    claim:
      "Lesson 21's exercise tells a learner to pull this report and names the statute that requires it, but deliberately asserts no URL, because the repo's authoritative-values rule forbids presenting a guessed external location as correct. The course's only waiver count is CRS's FY2020 figure of nine institutions.",
    stakes:
      "High. This is the artifact the course's closing exercise depends on, and a learner who cannot find it cannot do the exercise. It is also the only way to update the FY2020 waiver count, which is now several years old and is the course's most-cited observed fact.",
    needs: [
      "The stable publication location of the report, confirmed by opening it",
      "The most recent fiscal year covered",
      "The institutions identified as receiving waivers in that year, by programme",
      "Whether the report format still matches what CRS described in 2021",
    ],
    where: [
      "USDA NIFA, which administers the capacity grants",
      "7 U.S.C. 2207d and section 7116 of the Agriculture Improvement Act of 2018 for the statutory description",
      "A congressional office, if the report is transmitted rather than posted",
    ],
  },
  {
    key: "match-1994-institution-count",
    course: "the-match",
    lesson: "the-roster-still-changes",
    quote:
      "Those two numbers are counting slightly different things at different dates, and a course that picked whichever one it preferred would be doing the thing this catalog exists to stop.",
    title: "How many 1994 land-grant institutions are there today, and what explains 35 against 36?",
    severity: "low",
    question:
      "CRS reported 35 in June 2021. The statutory definition list printed as a note to 7 U.S.C. 301 currently names 36 colleges. Which is the operative count today, and what accounts for the difference: an institution named in statute but not currently operating or accredited, an amendment after CRS published, or two different definitions of eligibility?",
    claim:
      "Lesson 7 reports both numbers with their sources and dates, states that they count slightly different things, and refuses to give a current count. Lesson 11 repeats CRS's 35 with the June 2021 date attached.",
    stakes:
      "Low, because the course already refuses the count rather than asserting one. Worth closing anyway: the difference is probably instructive about how a statutory roster and an agency list diverge, which is a point this course makes twice about the 1890 group and could make with evidence about the 1994 group.",
    needs: [
      "The agency's current published list of 1994 institutions, with its date",
      "The statutory list as most recently amended, with the amending public law",
      "The reason for any difference between them",
    ],
    where: [
      "USDA NIFA's land-grant institution lists",
      "The note to 7 U.S.C. 301 on uscode.house.gov",
      "The American Indian Higher Education Consortium's member list",
    ],
  },
  {
    key: "territories-us-reports-citations",
    course: "territories-and-representation",
    lesson: "reading-it-yourself",
    quote:
      "The citations here therefore use docket number and decision date, which are exact.",
    title: "United States Reports volume and page for the three modern cases",
    severity: "low",
    question:
      "What are the official United States Reports citations (volume and starting page) for United States v. Vaello Madero (No. 20-303, decided 21 April 2022), Financial Oversight and Management Board for Puerto Rico v. Aurelius Investment, LLC (No. 18-1334, decided 1 June 2020), and the Federal Reporter citation for Fitisemanu v. United States (10th Cir., filed 15 June 2021)?",
    claim:
      "The course cites all three by docket number and decision date, and says in its ledger of refusals that no verified reporter page was found in the sources consulted.",
    stakes:
      "Low, because a docket number plus a decision date identifies a case exactly and every source URL in the course resolves. But an educator quoting the course in a brief or a syllabus will want the reporter citation, and a guessed page is worse than none.",
    needs: [
      "Volume and starting page for each, from a bound reporter or a source that prints the official citation",
      "The source consulted, so the course can cite it",
    ],
    where: [
      "A law library's bound United States Reports, or a Bluebook-accurate database",
      "The Supreme Court's own preliminary print, once issued for the relevant term",
      "The Federal Reporter for the Tenth Circuit opinion",
    ],
  },
  {
    key: "territories-crs-freely-associated-states",
    course: "territories-and-representation",
    lesson: "reading-it-yourself",
    quote:
      "the middle name appears to be a slip, so this course names only the two it can verify and points you at the sentence",
    title: "CRS R44721 names a third freely associated state that may be a slip",
    severity: "low",
    question:
      "In CRS report R44721 (updated 6 June 2024), the sentence explaining free association names the Federated States of Micronesia, the Republic of Micronesia, and the Republic of Palau. Is the middle name an error for the Republic of the Marshall Islands, and has CRS corrected it in a later version?",
    claim:
      "The course names only the Federated States of Micronesia and Palau, states that the third name appears to be a slip, and does not assert what the report meant to say.",
    stakes:
      "Low, and it is a source-quality note rather than a claim the course rests on. Worth closing because the course teaches learners to check sources against each other, and this is the worked example.",
    needs: [
      "Whether a later version of R44721 prints a different third name",
      "Confirmation of which three states currently hold Compacts of Free Association with the United States, from a primary source",
    ],
    where: [
      "A newer version of R44721 on crsreports.congress.gov",
      "The Department of the Interior's Office of Insular Affairs, which administers the Compacts",
    ],
  },
  {
    key: "territories-house-rule-current-congress",
    course: "territories-and-representation",
    lesson: "a-seat-without-a-vote",
    quote:
      "Check the current rules package before relying on it: this is exactly the kind of value that can change every two years without anyone announcing it.",
    title: "Do Delegates still vote in the Committee of the Whole in the current Congress?",
    severity: "medium",
    question:
      "As of today, does clause 3(a) of Rule III still give Delegates and the Resident Commissioner the powers of Members in the Committee of the Whole, and does clause 6(h) of Rule XVIII still require an automatic revote when their votes are decisive? Which Congress's rules package is currently in force, and did it amend either rule?",
    claim:
      "The course states the privilege was granted in the 103rd Congress, revoked in the 104th, reinstated in the 110th, revoked in the 112th and reinstated in the 116th, and that H. Res. 5 of the 119th Congress adopted the 118th Congress's rules without amending either rule.",
    stakes:
      "Medium and recurring. This privilege has flipped five times since 1993, always in the opening rules package of a new Congress, so the sentence goes stale on a predictable schedule rather than at random. A course that teaches the wrong answer here teaches a learner that a delegate has a vote they do not have.",
    needs: [
      "The rules resolution of the current Congress, and whether its amendments touch Rule III or Rule XVIII clause 6",
      "The current edition of the House Rules and Manual, if one has been published for this Congress",
    ],
    where: [
      "rules.house.gov, for the rules of the current Congress",
      "govinfo.gov, for the House Rules and Manual (HMAN) of the current Congress and for the rules resolution as engrossed",
    ],
  },
  // ── The County Committee (WARRANT-02) ─────────────────────────────────────────────────────────
  {
    key: "county-uphpa-current-adoption-count",
    course: "the-county-committee",
    lesson: "the-uniform-act-and-the-farm-number",
    quote:
      "here is what this course will not tell you: how many states have adopted it today",
    title: "How many jurisdictions have enacted the Uniform Partition of Heirs Property Act today?",
    severity: "high",
    question:
      "What is the CURRENT number of jurisdictions that have enacted the Uniform Partition of Heirs Property Act, as the Uniform Law Commission itself states it, and which ones are they? The Commission publishes its enactment map inside an embedded Power BI dashboard that returns nothing to an automated fetch, and its own server-rendered catalog page carries the act description with no count at all. Published secondary counts disagree and count different things: one legal-profession update gives 22 states plus DC and the U.S. Virgin Islands for 2024 and 24 plus DC and USVI for 2025, and a conservation body gives 26 states enacting the act OR a substantially similar law, which sweeps in states that extended similar protections to ALL partition actions rather than adopting the uniform act.",
    claim:
      "Lesson 15 states the four protections from the act's own text and then refuses to print any adoption count, tells the learner to read it from the Commission with the date they read it, and to check their own state's code. Nowhere in the course is a number given.",
    stakes:
      "High, and it is the single most useful practical fact in Section 4. Whether the notice, the undiscounted appraisal and the co-tenant right of first refusal protect a particular family depends entirely on whether that family's state has enacted the act. A learner who assumes their state has it, and does not, will be surprised at the worst possible moment. A stale number presented as current would also be an authoritative-values violation, since this value belongs to the Uniform Law Commission.",
    needs: [
      "The count as the Uniform Law Commission itself states it, read in a browser from its Partition of Heirs Property Act community page",
      "The date it was read, which travels with the number",
      "The list of enacting jurisdictions if the dashboard exposes one",
      "Whether the Commission counts territories and the District of Columbia inside its headline number",
      "The first enacting state and year, which no source consulted could supply",
    ],
    where: [
      "uniformlaws.org, the Partition of Heirs Property Act community page, opened in a real browser so the embedded dashboard renders",
      "The Commission's Legislative Counsel, who is named on the act's catalog page",
      "Your own state legislature's code search, for the enacting section number",
    ],
  },
  {
    key: "county-dfap-appropriated-versus-paid",
    course: "the-county-committee",
    lesson: "the-race-neutral-rewrite",
    quote:
      "this course found no document itemising the difference, so it does not print one",
    title: "What accounts for the gap between the $2.2bn appropriated and the ~$2bn USDA reported paying?",
    severity: "medium",
    question:
      "Congress appropriated $2,200,000,000 at ARPA section 1006(e) as amended by IRA section 22007, and USDA announced awards totalling about $2 billion to over 43,000 recipients on 31 July 2024. What accounts for the roughly $200 million difference, line by line? The statute appropriates for the programme 'including the cost of any financial assistance' and requires delivery 'through 1 or more qualified nongovernmental entities', and a separate subsection appropriates $24,000,000 for USDA's own administrative costs, so the likely answer is payments to the third-party administrators out of the same appropriation. No document stating that was located.",
    claim:
      "Lesson 22 prints $2.2 billion appropriated and about $2 billion in awards, states the statutory reason the two can differ, and explicitly declines to print any breakdown of the difference.",
    stakes:
      "Medium. The two figures are both correct and both circulate, and a reader who meets them without the explanation reasonably concludes that $200 million went missing. The honest answer is probably mundane, and having it would let the lesson say so in one sentence instead of leaving a gap a bad-faith reader can fill.",
    needs: [
      "A USDA or Office of Management and Budget document breaking out programme delivery costs against awards for the Discrimination Financial Assistance Program",
      "Whether any of the $2.2 billion remained unobligated when awards closed, and what happens to it before 30 September 2031",
      "The names of the qualified nongovernmental entities that administered the programme, and what they were paid",
    ],
    where: [
      "usda.gov and farmers.gov, which return HTTP 403 to automated fetch but resolve in a browser",
      "USASpending.gov, which should carry the obligations under the Treasury Account for this appropriation",
      "The Discrimination Financial Assistance Program FOIA page, which USDA maintains",
    ],
  },
  {
    key: "county-arpa-1005-amount-disbursed",
    course: "the-county-committee",
    lesson: "the-race-neutral-rewrite",
    quote:
      "This course found no official document reporting any section 1005 debt relief actually disbursed",
    title: "Was any ARPA section 1005 debt relief ever paid out before the repeal?",
    severity: "medium",
    question:
      "Did USDA disburse any farm loan debt relief under section 1005 of the American Rescue Plan Act between its enactment on 11 March 2021 and its repeal on 16 August 2022, and if so, how much and to how many borrowers? The litigation record makes zero the expected answer, since a temporary restraining order issued on 10 June 2021 and a nationwide preliminary injunction on 23 June 2021, but an expected answer is not a documented one.",
    claim:
      "Lesson 22 says the programme was frozen from the outset and stayed frozen until repeal, and that this course found no official document reporting any amount disbursed. It prints no figure, including no zero.",
    stakes:
      "Medium. Saying 'no money moved' is a strong claim and the course currently reaches it by inference from the injunction dates rather than from a disbursement record. If some payments went out in the weeks before the first order, the lesson's summary is wrong in a way a reader with the payment file could correct in public.",
    needs: [
      "A USDA, GAO or Congressional Budget Office statement of amounts obligated or disbursed under ARPA section 1005",
      "If the answer is zero, a document that says so, rather than the absence of a document saying otherwise",
      "Whether any borrower received a payment between 11 March and 10 June 2021",
    ],
    where: [
      "USASpending.gov, for obligations against the section 1005 appropriation",
      "GAO's reporting on American Rescue Plan implementation",
      "The government's own filings in Wynn, Miller, Faust and Holman, which had to describe the programme's status",
    ],
  },
  {
    key: "county-pigford-fraud-audit-or-prosecution",
    course: "the-county-committee",
    lesson: "the-criticism-in-both-directions",
    quote:
      "This course searched for a substantiating audit or prosecution and did not find one, which is not the same sentence as \"none exists\"",
    title: "Has any audit, inspector general report or prosecution ever substantiated Pigford claim fraud?",
    severity: "high",
    question:
      "Did the USDA Office of Inspector General ever publish an audit making findings of fraud in the Pigford or Pigford II claims processes, and has the Department of Justice ever charged or convicted anyone for defrauding either settlement? CRS records that OIG conducted ongoing monitoring and added auditing to the claims review process, and OIG budget justifications for FY2013 and FY2014 request funds to apply statistical sampling to Pigford II improper payments, but no resulting published report was located. GAO-13-69R examined internal controls, expressly did not examine claimant fraud, tested 150 claims and found no exceptions.",
    claim:
      "Lesson 21 states that no government audit, inspector general report or prosecution that this course could locate ever found the settlements to be characterised by fraud, and says explicitly that 'not found' is not the same sentence as 'does not exist'.",
    stakes:
      "High, and it is the load-bearing sentence of the section that clears the brief's hard gate. The lesson reproduces a named fraud allegation precisely because it can also name the rebuttals and the audit findings, and the closing sentence is what keeps the treatment honest in both directions. If a substantiating report or a prosecution exists and this course says it searched and found none, the course is wrong on the one point where being wrong is least acceptable. If the search can be closed as genuinely exhaustive, the hedge can be tightened into a statement.",
    needs: [
      "Whether USDA OIG ever published an audit of Pigford or Pigford II claim validity, with the report number and date if so",
      "Whether the improper-payment sampling work requested in the OIG FY2013 and FY2014 budget justifications was ever performed and reported",
      "Any federal indictment, information, plea or conviction for fraud against either settlement",
      "Whether the roughly 3,180 claims flagged for potential fraud concerns as of 23 October 2012 were ever adjudicated, and with what outcome",
    ],
    where: [
      "usda.gov/oig, the Office of Inspector General's audit report index",
      "justice.gov press releases, and PACER for the District of Columbia and the districts where claimants were concentrated",
      "The claims administrator's later reports to the district court in In re Black Farmers Discrimination Litigation",
    ],
  },
  {
    key: "county-usccr-1982-printings-erratum",
    course: "the-county-committee",
    lesson: "who-sat-on-it",
    quote:
      "the report contradicts itself about Tennessee, in print, and there are two printings",
    title: "Is there an erratum establishing which USCCR 1982 printing carries the correction?",
    severity: "low",
    question:
      "Did the U.S. Commission on Civil Rights ever publish an erratum, corrigendum or revised-edition notice for The Decline of Black Farming in America (February 1982)? Two settings exist. The February 1982 typescript, held by ERIC as ED222604 and by the Thurgood Marshall Law Library, prints Tennessee in Table 4.1 as 33 to 2 with a change of 93.3 per cent, which does not compute. A Government Printing Office setting carrying 1983 signature marks, which is the copy usccr.gov hosts, prints the same row as 12 to 2 with 83.3 per cent, and its chapter text at page 94 says 83.3, but its Findings at page 188 still say 93.3.",
    claim:
      "Lesson 6 uses 83.3, shows that 12 to 2 is an exact 83.33 per cent fall, states that the report's Findings still print 93.3, and describes the two printings without asserting which is authoritative or why the correction reached some parts of the document and not others.",
    stakes:
      "Low for the figure, which the arithmetic settles, and genuinely useful for the lesson, which is about how to handle a source that disagrees with itself. Establishing that a correction was issued, and that it was applied to the table and the chapter but not to the findings, would turn a careful description into a documented one.",
    needs: [
      "Any Commission erratum, corrigendum or reprint notice for this report",
      "Confirmation of the printing dates of the two settings, since the 1983 dating currently rests on GPO signature marks rather than on a title page",
      "Whether the underlying source, USDA's Equal Opportunity Report: USDA Programs, 1980, at pages 53 and 73 to 76, shows Tennessee as 12 or as 33 for 1979",
    ],
    where: [
      "The Commission's own publications office and its historical publications index at usccr.gov",
      "The Thurgood Marshall Law Library's USCCR digital archive, which holds the February 1982 setting",
      "The National Agricultural Library, for USDA's Equal Opportunity Report series",
    ],
  },

  // ── MONEY-01 · Credit, and the Decisions Made About You ───────────────────────────────────────
  //
  // This course generates more of these than any other in the catalog, and that is correct rather
  // than a smell. Its statutory spine is stable; the things layered on top of it (which score models
  // are in use, what the agencies currently offer above the statutory floor, which body administers
  // which rule this month) all move, and the course's rule is to teach the floor and the method and
  // to DATE every refusal in the lesson. Each check below corresponds to a dated refusal a reader
  // can see on the page, not to a hedge buried in a code comment.
  {
    key: "credit-score-models-in-use",
    course: "credit-decisions",
    lesson: "there-is-no-single-score",
    quote:
      "this course makes no claim about which score models are in general use or which the mortgage market requires",
    title: "Which credit score models are in general use, and which does the mortgage market require?",
    severity: "medium",
    question:
      "As of the date you check, which credit-scoring model families and version numbers are in general use by consumer lenders, and which model or models does the federal housing regulator currently require or permit for conforming mortgage origination? Give the version strings exactly as the publishers and the regulator print them.",
    claim:
      "The course states, dated 28 August 2026, that it makes NO claim about this. It teaches only what the statute guarantees (that a score is a modelled prediction, that models are plural and versioned, and the four things an agency must disclose with one) and tells the reader to read the current picture from the model publishers and the relevant federal housing regulator, with the date attached.",
    stakes:
      "Nothing in the course is wrong today, because it deliberately asserts nothing here. The stakes run the other way: a learner who wants the current picture is sent off-site, and a dated answer would let the lesson say more without becoming a table that goes stale silently. It also decides whether MONEY-06 (housing) can teach the mortgage-model requirement at all.",
    needs: [
      "The model family names and version strings as the publishers themselves print them",
      "The federal housing regulator's own current statement about which models are required or permitted for conforming origination, quoted",
      "The URL of each primary source and the date you read it",
      "Whether any of it is under an announced transition with a future effective date",
    ],
    where: [
      "The model publishers' own product pages, not a comparison site or a lender's blog",
      "The Federal Housing Finance Agency's own announcements and its credit-score pages",
      "The Federal Register, for any rule or notice carrying an effective date",
    ],
  },
  {
    key: "credit-agency-footing",
    course: "credit-decisions",
    lesson: "who-writes-the-rules",
    quote:
      "It will not describe any agency's authorities, funding, staffing or enforcement posture in the present tense",
    title: "Which federal body currently administers and enforces the FCRA, ECOA and TILA rules?",
    severity: "high",
    question:
      "As of the date you check, which federal body is issuing, supervising and enforcing 12 CFR part 1002 (Regulation B), part 1022 (Regulation V) and part 1026 (Regulation Z) for consumer creditors, and are any of those parts stayed, redesignated or transferred? Name the body and quote the source that says so.",
    claim:
      "The course refuses to describe the agency layer in the present tense. It states only that the statutes and regulations it quotes were in force and readable on 28 August 2026, and teaches instead that the statute and regulation layers hold still while the agency layer does not. That refusal is itself the lesson, and it is dated in the text.",
    stakes:
      "This is the load-bearing sourcing decision for the whole MONEY series, not one lesson. The course is built on 15 U.S.C. and 12 CFR precisely because an agency's footing was contested through 2025 and 2026. If a part has been redesignated or a rule stayed, the CITATIONS change even though the rights do not, and every later course in the series inherits the same citations. A wrong part number sends an educator to a rule that is not there.",
    needs: [
      "The issuing body named on each of the three CFR parts, as eCFR currently prints it",
      "Whether any part number has been redesignated, and if so the Federal Register document that did it",
      "Whether the consumer complaint database the recourse material refers to is still operating, and under whom",
      "The date you checked each item",
    ],
    where: [
      "eCFR, for the current authority note on parts 1002, 1022 and 1026",
      "The Federal Register, for any redesignation or stay",
      "The agency's own site, read for what it says about itself rather than for commentary",
    ],
  },
  {
    key: "medical-debt-on-consumer-reports",
    course: "credit-decisions",
    lesson: "what-may-appear-and-for-how-long",
    quote: "this course states the statutory text and nothing about the current practice",
    title: "What medical debt currently appears on consumer reports, and under what rule?",
    severity: "medium",
    question:
      "As of the date you check, what is the current position on medical debt in consumer reports: what does 15 U.S.C. 1681c permit, what rule if any restricts it further, is that rule in force or stayed, and what do the nationwide agencies say their own policies are?",
    claim:
      "The course quotes 15 U.S.C. 1681c(a)(6) verbatim on the naming of a medical information furnisher, then says explicitly, dated 28 August 2026, that whether particular medical debts appear at all has moved repeatedly through both voluntary industry changes and rulemaking, and that it therefore states the statutory text and nothing about current practice.",
    stakes:
      "Medical debt is the most common surprise item in a consumer file and the one a learner is most likely to be looking for. The lesson is honest but thin, and a dated answer would let it say something useful. It also directly affects MONEY-03, which is scheduled to carry medical debt as its strongest original material.",
    needs: [
      "Whether any rule restricting medical debt in consumer reports is currently in force, stayed or vacated, with the Federal Register or court document that settles it",
      "Each nationwide agency's own published policy statement, quoted, with its date",
      "The date you read each one",
    ],
    where: [
      "The Federal Register and the relevant court docket, for the rule's status",
      "Each nationwide consumer reporting agency's own policy page, not a news summary",
      "15 U.S.C. 1681c on uscode.house.gov, to confirm the statute itself has not moved",
    ],
  },
  {
    key: "free-report-frequency-above-the-floor",
    course: "credit-decisions",
    lesson: "getting-your-own-file",
    quote:
      "The floor is the thing to rely on. Anything above it is a bonus that may or may not be there when you look.",
    title: "What do the nationwide agencies currently offer above the one-per-12-months statutory floor?",
    severity: "low",
    question:
      "As of the date you check, how often do the nationwide agencies actually make a file disclosure available through the centralized source, and is that a permanent published policy or a rolling offer? Also confirm the centralized source's current web address and toll-free number from a federal source.",
    claim:
      "The course teaches the statutory floor at 15 U.S.C. 1681j(a)(1)(A) as the reliable fact, notes that the CFPB page it cites says a consumer may be able to view reports more often, and treats that as company practice rather than a right. It cites the CFPB page with BOTH the page's own last-reviewed date of 28 August 2023 and the date this course read it, 28 August 2026.",
    stakes:
      "Low, because the course relies only on the floor and says so. But the cited CFPB page was three years past its own review date when it was read, and the lesson turns on the fact that 12 CFR 1022.136 requires a centralized source WITHOUT naming its address. If the address the federal source publishes ever changes, the lesson's one non-statutory fact changes with it.",
    needs: [
      "The centralized source's current web address and toll-free number, from a federal agency page, quoted with that page's own date",
      "What the centralized source itself currently states about frequency",
      "Whether the CFPB page cited in the lesson has been re-reviewed since 28 August 2023",
    ],
    where: [
      "The federal consumer-facing pages that name the centralized source",
      "The centralized source's own published terms",
      "12 CFR 1022.136 on eCFR, to confirm the rule still does not name an address",
    ],
  },
  {
    key: "il-social-science-2022-edition",
    course: "credit-decisions",
    title:
      "Illinois: did the 2022-23 Social Science edition renumber the SS.CV, SS.EC, SS.G, SS.H and SS.IS codes too?",
    severity: "high",
    question:
      "In ISBE's current Illinois Learning Standards for Social Science (adopted for implementation 2022-2023, document updated 05/05/2025), do the high-school Civics (SS.CV), Economics (SS.EC), Geography (SS.G), History (SS.H) and Inquiry (SS.IS) codes still read as they do in the 2017 printing, or were they renumbered and rewritten the way the Financial Literacy sub-strand was?",
    claim:
      "src/lib/standards/data/il.ts now carries TWO editions at once. Its Financial Literacy framework was re-fetched on 2026-08-28 from the current document and uses SS.9-12.EC.FL codes. Every other Illinois framework in that file still cites the 2017 PDF and its SS.EC.1.9-12 style codes, and was not re-read this pass.",
    stakes:
      "A live risk of showing an Illinois educator a code that no longer exists, which the standards rule treats as worse than showing none. The Financial Literacy strand was renumbered, extended from six standards to nine, and had every standard rewritten, so there is direct evidence the same revision touched other strands. Until this is settled the Illinois file is internally inconsistent about which edition it speaks for.",
    needs: [
      "For each of SS.CV, SS.EC, SS.G, SS.H and SS.IS: whether the code format changed, and whether the verbatim text of the specific codes claimed in il.ts changed",
      "The exact code and text of any claimed standard that moved, so the entries can be corrected rather than deleted",
      "The current document's own version string and the date you read it",
    ],
    where: [
      "https://www.isbe.net/Documents/IL-Social-Science-Standards.pdf, the file ISBE currently links",
      "ISBE's social science standards landing page, for the authoritative current document",
      "The 2017 printing at isbe.net/Documents/SS-Standards-9-12.pdf, for the side-by-side comparison",
    ],
  },
  {
    key: "wv-2520-4-2025-renumbering",
    course: "credit-decisions",
    title: "West Virginia: did the 2025 Policy 2520.4 amendment move the SS.C codes this repo already claims?",
    severity: "high",
    question:
      "Under W. Va. 126CSR44D as filed July 8, 2024 and effective July 1, 2025, do the Civics course standards this repo claims (SS.C.1, SS.C.5, SS.C.13, SS.C.17, SS.C.20, SS.C.26 and the rest in src/lib/standards/data/wv.ts) still carry those code numbers and that verbatim text?",
    claim:
      "wv.ts now carries two editions at once. Its new Appendix A Personal Finance framework was read on 2026-08-28 from the rule effective 2025-07-01. Every SS.C entry above it was transcribed on 2026-07-19 from the 2016 document, which the current rule expressly amends and repeals.",
    stakes:
      "Higher than the Illinois case, because West Virginia's renumbering is PROVEN rather than suspected: the current rule runs the Civics course to SS.C.37 only, SS.C.38 and SS.C.39 no longer exist, and SS.C.30 and SS.C.31 now mean economics standards about business climate and the evolution of currency rather than personal finance. If the lower-numbered codes moved too, this repo is showing West Virginia educators standards under the wrong numbers, which is exactly the failure the standards rule exists to prevent.",
    needs: [
      "For each SS.C code claimed in wv.ts: the code and verbatim text as the current rule prints them",
      "Confirmation of where the Civics course's standards now start and end",
      "Whether the ten Appendix A personal-finance items have since moved again to 126CSR44M, the CTE policy, as the rule anticipates",
    ],
    where: [
      "https://wveis.k12.wv.us/wvboe/policies/policy.php?p=2520.4 — the PDF there is an image-only scan; the same viewer serves a machine-readable DOCX at that URL with the alt parameter set to 1",
      "The West Virginia Secretary of State's CSR reader, for the filed rule and its history",
      "126CSR44M, for whether the personal-finance standards have landed there yet",
    ],
  },
  // ── Banking, and Who Has No Bank (MONEY-02) ───────────────────────────────────────────────────
  // Six checks, which is more than any other single course in the catalog and is CORRECT rather
  // than a smell: this domain runs on figures that reset, agency rules whose status has moved, and
  // one private company's published policy. Every one of them corresponds to a sentence in a lesson
  // that hedges, and none of them may be silently firmed up.
  {
    key: "banking-fdic-2025-survey-edition",
    course: "banking-and-the-unbanked",
    lesson: "the-survey-that-counts",
    quote:
      "The 2023 report is the most recent published edition as of 28 August 2026",
    title: "Has the 2025 FDIC National Survey of Unbanked and Underbanked Households been published?",
    severity: "high",
    question:
      "Has the FDIC published the report of the 2025 wave of its National Survey of Unbanked and Underbanked Households, and if so what are its headline figures? The survey is biennial, the FDIC's own FAQ says a new report is released 'every two years, in the fall of even-numbered years', the 2025 wave was fielded in June 2025, and the 2023 report appeared on 14 November 2024. So a 2025 report was expected in the autumn of 2026, which is after this course was written. Every rate, reason and demographic split in Section 2 comes from the 2023 report and is superseded the day the 2025 one appears.",
    claim:
      "Section 2 names the edition it uses in three separate lessons, states that the 2023 report was the most recent PUBLISHED edition on 28 August 2026, says a 2025 survey has been fielded, and tells the reader to read the new one rather than trusting these figures once it exists. Every figure carries its read date.",
    stakes:
      "High, and it is the single largest maintenance item in the course. Twelve lessons and roughly a hundred quiz questions rest on 2023 figures: the 4.2 and 14.2 per cent rates, Figure 1.8's cited and main reasons, Table 1.1's income and demographic splits, and the money order, check cashing, prepaid and payment app usage series. A stale survey figure presented as current is exactly the failure this domain punishes, and the FDIC's own report is the only thing that can update it.",
    needs: [
      "Whether the 2025 report has been published, and its exact title and publication date",
      "The unbanked, underbanked and fully banked rates and household counts",
      "Figure 1.8's successor: the cited and main reasons for not having an account, both columns",
      "Table 1.1's successor: unbanked rates by income, education, age, disability status, race and ethnicity",
      "Whether any question changed between the 2023 and 2025 waves, which would break the series the way the tax-refund-anticipation-loan question did between 2021 and 2023",
    ],
    where: [
      "fdic.gov/household-survey, the survey's own landing page",
      "The FDIC newsroom press release, which is how the 2023 edition was announced",
      "fdic.gov/household-survey/household-survey-archives, which lists every prior edition",
    ],
  },
  {
    key: "banking-chexsystems-retention-period",
    course: "banking-and-the-unbanked",
    lesson: "getting-and-fixing-your-file",
    quote:
      "the pages read on 28 August 2026 did not state how long an item stays in a file",
    title: "How long does ChexSystems keep an item in a consumer file, and by what authority?",
    severity: "medium",
    question:
      "For how long does ChexSystems retain a reported item in a consumer's file, does Early Warning Services use the same period, and is that period set by the Fair Credit Reporting Act, by the company's own policy, or by both? The FCRA's general obsolescence rule at 15 U.S.C. 1681c bars most adverse items after seven years, but a deposit-screening company's own published retention policy may be shorter, and a widely repeated figure of five years was not found on the company's own pages by this course.",
    claim:
      "Lesson 11 states plainly that the ChexSystems pages read on 28 August 2026 did not state a retention period, and prints no number at all. The lesson teaches the disclosure right, the dispute right and the deletion rule instead.",
    stakes:
      "Medium, and it is the first question a person who has been denied an account asks. Knowing whether an entry disappears in five years or seven changes whether waiting is a strategy at all. A wrong number here would be worse than the current silence, because a learner would plan around it.",
    needs: [
      "The retention period as ChexSystems itself states it, with the page it appears on and the date read",
      "The same for Early Warning Services",
      "Whether the period is the company's policy or a statutory obsolescence limit under 15 U.S.C. 1681c",
      "Whether the period differs by kind of entry, for example an unpaid balance against a suspected-fraud flag",
    ],
    where: [
      "chexsystems.com, its consumer disclosure and frequently-asked-questions pages, opened in a browser",
      "The Early Warning Services consumer site",
      "15 U.S.C. 1681c on uscode.house.gov, for the statutory obsolescence periods",
      "The CFPB's Ask CFPB answers on checking account reporting",
    ],
  },
  {
    key: "banking-cfpb-screening-company-list",
    course: "banking-and-the-unbanked",
    lesson: "getting-and-fixing-your-file",
    quote:
      "its published list of consumer reporting companies, last updated 13 March 2025, showed one company under bank account screening",
    title: "Which companies does the CFPB currently list under deposit account and payments screening?",
    severity: "medium",
    question:
      "The CFPB's Ask CFPB answer on being denied a checking account, last reviewed 18 December 2024, names 'Chex Systems and Early Warning Services'. The CFPB's own List of Consumer Reporting Companies, last updated 13 March 2025, showed a single company under bank account screening when it was read on 28 August 2026. Which is current, and is the shorter list a deliberate narrowing of the published list, an artefact of how the page renders, or a lapse in maintenance? The question matters because the list is the document a consumer is pointed at to find out who holds a file on them.",
    claim:
      "Lesson 11 prints both CFPB pages with their own dates, states that they are not fully consistent, and declines to resolve the disagreement into a single confident sentence. Lesson 9 cites the Ask CFPB answer for the two company names because that is the page that names them.",
    stakes:
      "Medium. A consumer following the published list to find the company holding their file could miss the two companies the agency itself names elsewhere. Smoothing this into one sentence would hide a real inconsistency in a federal consumer resource, which this catalog's rule forbids.",
    needs: [
      "The full current contents of the bank account screening section of the CFPB's List of Consumer Reporting Companies, read in a browser rather than by automated fetch",
      "The list's own last-updated date at the time of reading",
      "Whether the CFPB publishes an explanation of what qualifies a company for inclusion",
      "Whether the Ask CFPB answer still names Chex Systems and Early Warning Services",
    ],
    where: [
      "consumerfinance.gov/consumer-tools/credit-reports-and-scores/consumer-reporting-companies/companies-list/",
      "The downloadable PDF version of the same list, which the CFPB has published in past years",
      "consumerfinance.gov/ask-cfpb, the checking-account-denial answer",
    ],
  },
  {
    key: "banking-cfpb-institutional-status",
    course: "banking-and-the-unbanked",
    lesson: "the-rule-that-was-repealed",
    quote:
      "the CFPB's own regulation pages, which were live and current when this course was written",
    title: "What is the current institutional status of the CFPB, and are the rules this course cites still in force?",
    severity: "high",
    question:
      "Are 12 CFR 1005.17 (the overdraft opt-in), 12 CFR 1005.18 (the prepaid pre-acquisition disclosure), 12 CFR 1030.4 (Truth in Savings account disclosures) and 12 CFR 1002.2 (Regulation B definitions) still in force as published by the Bureau, and is the CFPB still the issuing agency for each? The agency's authorities, staffing and rulemaking have been publicly contested, and this course leans on four of its regulations plus its complaint process and two of its consumer pages. The regulations themselves implement statutes (the Electronic Fund Transfer Act, the Truth in Savings Act, the Equal Credit Opportunity Act) that do not move when an agency does, but the part numbers, the hosting and the complaint route all could.",
    claim:
      "Every CFPB page cited was read on 28 August 2026 and carries its own last-modified or last-reviewed date in the lesson: the regulation pages, the complaint page (modified 15 July 2026), the checking-account answer (reviewed 18 December 2024) and the consumer reporting companies list (updated 13 March 2025). The course states the 2024 overdraft rule as NULLIFIED by Public Law 119-10 rather than describing it in the present tense.",
    stakes:
      "High for the sourcing strategy rather than for any single sentence. If the Bureau's regulation pages stop being maintained or the complaint route changes, the course's citations should move to eCFR and govinfo for the regulation text and name a different complaint route, and the closing lesson's fifth step would need rewriting. The statutory citations (15 U.S.C. 1681, 31 CFR 1020.220, 5 U.S.C. 801) are unaffected either way.",
    needs: [
      "Whether each of the four CFR parts cited is still current and still attributed to the Bureau, checked on eCFR rather than on the Bureau's own site",
      "Whether the CFPB complaint process is still accepting and routing complaints, and its current published response timeframes",
      "Whether any part number has been redesignated to another agency",
      "A fallback complaint or enforcement route to name if the CFPB one is unavailable, for example the FTC, a prudential regulator, or a state attorney general",
    ],
    where: [
      "ecfr.gov, for parts 1002, 1005 and 1030 of title 12, which is the authoritative text",
      "federalregister.gov, for any redesignation or transfer notice",
      "consumerfinance.gov itself, read in a browser with its last-modified dates recorded",
    ],
  },
  {
    key: "banking-ny-check-casher-current-maximum",
    course: "banking-and-the-unbanked",
    lesson: "money-orders-and-check-cashing",
    quote:
      "Its industry letter of 30 January 2023, effective 18 January 2023",
    title: "Is the January 2023 New York check casher fee maximum still the current one?",
    severity: "medium",
    question:
      "Has the New York Department of Financial Services issued a maximum check casher fee superseding the one in its industry letter of 30 January 2023 (effective 18 January 2023: 1.5 per cent on listed government payments, and $1 or 2.2 per cent whichever is greater on all other checks)? The Department published annual maximum-fee letters for many years and then adopted a revised, data-driven methodology under Part 400.11 in January 2023. Whether that methodology produces a new published maximum each year, and whether one has issued since, was not established from the Department's own site by this course.",
    claim:
      "Lesson 17 prints the 2023 rates with both the letter's date and its effective date, names Part 400.11 as the authority, and frames New York as one worked example of a METHOD rather than as a national or current number. Lesson 19 uses those rates in an arithmetic example that carries the same dates.",
    stakes:
      "Medium. New York is the course's only worked state example, and the whole point of using it is to show a learner what a real published cap looks like before sending them to their own regulator. A superseded rate presented with a 2023 date is not dishonest, but a current one would be better teaching, and the arithmetic example in lesson 19 would need updating with it.",
    needs: [
      "Whether an industry letter later than 30 January 2023 sets a maximum check casher fee, and its date and effective date",
      "The current percentages for government assistance checks and for all other checks",
      "Whether the Part 400.11 methodology recalculates the maximum annually or only on the Department's initiative",
      "Whether the greater-of structure ($1 or the percentage) survives in the current letter",
    ],
    where: [
      "dfs.ny.gov, the industry letters index, which lists the maximum check casher fee letters by year",
      "dfs.ny.gov, the check casher licensing pages",
      "Part 400.11 of the Superintendent's Regulations itself",
    ],
  },
  {
    key: "banking-prepaid-pass-through-insurance-conditions",
    course: "banking-and-the-unbanked",
    lesson: "prepaid-cards-and-payment-apps",
    quote:
      "Prepaid cards that are registered with the card issuer are insured when certain FDIC requirements are met",
    title: "What are the 'certain FDIC requirements' that make funds on a prepaid card insured?",
    severity: "medium",
    question:
      "The FDIC's deposit insurance FAQ, read 28 August 2026 and last updated 1 April 2024, says prepaid cards registered with the issuer are insured 'when certain FDIC requirements are met'. What are those requirements, stated by the FDIC? The expected answer involves pass-through coverage of funds held by a third party in a custodial capacity at an insured bank, and the recordkeeping and disclosure conditions attached to it, but this course did not find the FDIC stating those conditions in terms a consumer could check against a particular card.",
    claim:
      "Lesson 18 quotes the FDIC's conditional sentence exactly, points out that it contains two conditions, and says that whether coverage applies to a particular card is a fact about that card's programme rather than about prepaid cards in general. It asserts nothing about pass-through coverage or its conditions.",
    stakes:
      "Medium, and it is the most consequential unresolved item for a learner who is using a prepaid card as their account. The FDIC data quoted in the same lesson shows 44.8 per cent of unbanked prepaid users keeping money on the card, so whether that money is insured, and how a holder can tell, is a live question for a real population rather than a technicality.",
    needs: [
      "The FDIC's own statement of the requirements, from Your Insured Deposits or an FDIC advisory rather than from the FAQ summary",
      "What a consumer can look at on or with a card to tell whether the conditions are met",
      "Whether registration with the issuer is itself one of the requirements or a separate precondition",
      "Whether the same analysis applies to funds stored in a nonbank online payment service account, which the survey treats as a distinct product",
    ],
    where: [
      "fdic.gov, the Your Insured Deposits brochure and the deposit insurance FAQ",
      "12 CFR part 330, for the FDIC's own coverage rules, read on ecfr.gov",
      "Any FDIC advisory or financial institution letter on prepaid and payment app balances",
    ],
  },

  // ── MONEY-03 · Cash Flow, and When the Money Actually Moves ────────────────
  {
    key: "timing-regcc-business-day-juneteenth",
    course: "cash-flow-timing",
    lesson: "business-day-banking-day",
    quote:
      "Regulation CC's definition of a business day does not name June 19, so a day on which a bank is closed for Juneteenth is still a business day for counting an availability deadline",
    title: "Has 12 CFR 229.2's definition of business day been amended to add June 19?",
    severity: "high",
    question:
      "Open the current eCFR text of 12 CFR 229.2 in a browser and read the definition of 'business day' in full. Does its list of excluded dates include June 19, or does it still name only the ten dates (January 1, the third Monday in January, the third Monday in February, the last Monday in May, July 4, the first Monday in September, the second Monday in October, November 11, the fourth Thursday in November, December 25)? If it has been amended, name the Federal Register document that did it and its effective date.",
    claim:
      "The course prints the ten-date list verbatim, prints the eleven legal public holidays of 5 U.S.C. 6103(a) verbatim beside it, and states that June 19 is in the second list and not the first, checked on 28 August 2026 against the Government Publishing Office's Code of Federal Regulations title 12 text and a secondary rendering of the same section. It then draws one conclusion and no more: a day a bank is closed for Juneteenth can be a business day for counting while not being a banking day for depositing.",
    stakes:
      "High, because the comparison is taught twice and used as the course's headline example of why a defined term must be read rather than assumed. Section 1 builds the counting rules on it and Section 5 returns to it when the benefit-payment rule turns out to use the OTHER list. If the Board has since amended the definition, the striking fact becomes a wrong fact in the one place the course asks a learner to trust a close reading.",
    needs: [
      "The current eCFR text of the business-day definition at 12 CFR 229.2, read in a browser, with the date read",
      "The eCFR 'last amended' date shown on that section",
      "If amended, the Federal Register citation and effective date of the amendment",
      "Whether any Board commentary or appendix to part 229 addresses Juneteenth separately",
    ],
    where: [
      "ecfr.gov, title 12, part 229, section 229.2, opened in a browser (automated fetches are refused)",
      "govinfo.gov, the annual Code of Federal Regulations edition for title 12, for a dated snapshot",
      "federalregister.gov, searched for amendments to part 229 since 2021",
    ],
  },
  {
    key: "timing-regcc-threshold-cycle",
    course: "cash-flow-timing",
    lesson: "why-a-schedule-exists",
    quote:
      "the figures in force from 1 July 2025 were $275 for the minimum amount of a day's check deposits that must be available on the next business day, $550 for the amount that must be available for cash withdrawal, and $6,725 for the large-deposit and new-account thresholds",
    title: "Are the Regulation CC dollar thresholds and civil-liability amounts still the 2025 figures, and when is the next adjustment?",
    severity: "high",
    question:
      "Confirm, against the current regulation rather than a summary, the four figures this course prints with a date: the minimum availability amount in 12 CFR 229.10(c)(1)(vii), the cash-withdrawal amount in 229.12(d), the large-deposit and new-account threshold in 229.13, and the civil-liability amounts in 229.21(a) ($125 and $1,350 for an individual action, $672,950 for a class). Then find the date the NEXT five-year adjustment under 12 U.S.C. 4006(f) takes effect, and whether a rule making it has already been published.",
    claim:
      "The course prints each figure with the words 'as read on 28 August 2026' and teaches the adjustment clause itself as the reason no figure in this area should be memorised. It states that the amounts took effect on 1 July 2025 and names the prior figures ($225, $450, $5,525) so a reader can see the direction of travel.",
    stakes:
      "High, and it is a scheduled failure rather than a possible one. The statute guarantees these numbers will move, so the only question is whether the lesson is re-dated before or after they do. An educator planning against a stale threshold is the exact failure the course's own method-not-table rule exists to prevent, and it would be embarrassing for it to happen inside the lesson that teaches the rule.",
    needs: [
      "Each of the four figures as the current regulation prints them, with the section number and the date read",
      "The effective date of the next scheduled adjustment under 12 U.S.C. 4006(f)",
      "Whether a final rule making that adjustment has been published, and its Federal Register citation",
      "Whether the civil-liability amounts in 229.21(a) are adjusted on the same cycle as the availability thresholds",
    ],
    where: [
      "ecfr.gov, title 12, part 229, sections 229.10, 229.12, 229.13 and 229.21",
      "federalregister.gov, searched for 'Availability of Funds and Collection of Checks threshold adjustments'",
      "The Federal Reserve Board's press releases on Regulation CC threshold adjustments",
    ],
  },
  {
    key: "timing-ucc-4-303-state-variation",
    course: "cash-flow-timing",
    lesson: "any-order-convenient",
    quote:
      "the operative rule for you is your own state's enactment of Article 4. The section number is usually the same and the words usually are too",
    title: "Do any states vary U.C.C. 4-303(b), or otherwise constrain posting order on consumer accounts?",
    severity: "medium",
    question:
      "The course quotes the uniform text of U.C.C. 4-303(b) and tells the learner to find their own state's enactment, on the ground that the words are 'usually' the same. Is that hedge right? Identify whether any state has enacted a non-uniform version of section 4-303, and separately whether any state statute, banking regulation or attorney-general settlement constrains the order in which a bank may post consumer transactions. Name any state that does and quote the provision.",
    claim:
      "The course teaches the uniform text as the rule, says explicitly that the code is enacted state by state so the citation that governs an account is a state statute, and sets finding your own state's enactment as the exercise. It surveys no state and publishes no fifty-state table, by the same method-not-table rule it applies to payday statutes.",
    stakes:
      "Medium. The uniform text is the right thing to teach and the arithmetic that follows from it is unaffected either way. But 'usually the same' is a hedge, and if even one state has legislated a posting-order constraint for consumer accounts, that is a genuinely important exception a learner in that state should be pointed at rather than left to discover.",
    needs: [
      "Whether any state has a non-uniform enactment of section 4-303, and the text if so",
      "Whether any state statute or banking rule fixes or constrains consumer posting order",
      "Whether any state attorney-general settlement or consent order does so for a named institution",
      "The date each item was checked",
    ],
    where: [
      "The Uniform Law Commission's enactment map and state variation notes for U.C.C. Article 4",
      "Each candidate state's own code, read on the legislature's site rather than a mirror",
      "State banking department regulations and attorney-general press offices",
    ],
  },
  {
    key: "timing-pay-frequency-distribution",
    course: "cash-flow-timing",
    lesson: "four-different-years",
    quote:
      "it is arithmetic, and it is the most load-bearing arithmetic in this course",
    title: "What is the current published distribution of pay-period lengths among US private establishments?",
    severity: "low",
    question:
      "The Bureau of Labor Statistics publishes a Current Employment Statistics page on the length of pay periods among private establishments, giving the share paid weekly, biweekly, semimonthly and monthly. Retrieve the current figures, the reference period they describe, and the page's own publication or update date, by opening the page in a browser.",
    claim:
      "The course publishes NO distribution figure. It teaches the four annual counts (52, 26, 24, 12) as arithmetic, teaches the mechanism behind each schedule, and says nothing about how common any of them is. The omission is deliberate: the BLS page refused automated retrieval when the lesson was written on 28 August 2026, and the fetch-or-do-not-cite rule then forbids the number.",
    stakes:
      "Low, and it is an enrichment rather than a correction. Nothing in the course depends on the distribution, and the lesson stands without it. But a dated, cited sentence saying which schedule most people are actually on would make the biweekly-against-semimonthly distinction land harder for a reader trying to work out which one applies to them.",
    needs: [
      "The four percentages, with the reference month or period they describe",
      "The exact title of the BLS page and its publication or last-updated date",
      "Whether BLS states any caveat about how the figures are collected",
      "The date you read it",
    ],
    where: [
      "bls.gov/ces/publications/length-pay-period.htm, opened in a browser (automated fetches return 403)",
      "The BLS Current Employment Statistics methods pages, for how the pay period is captured",
      "bls.gov/opub/ted, for any Economics Daily article summarising the same data",
    ],
  },
  {
    key: "timing-ssa-derivative-beneficiary-birth-date",
    course: "cash-flow-timing",
    lesson: "when-a-benefit-arrives",
    quote:
      "Insured individuals born on the 1st through the 10th of the month will be paid on the second Wednesday of each month",
    title: "Whose birth date sets the monthly payment day for a spouse's or child's benefit?",
    severity: "medium",
    question:
      "20 CFR 404.1807 assigns a monthly payment day by reference to a date of birth, and the sentences the course quotes speak of 'insured individuals'. For a benefit paid on another person's earnings record (a spouse, a surviving spouse, a child), whose birth date governs: the beneficiary's own, or that of the worker on whose record entitlement is based? Quote the regulatory text or the agency's own published statement that settles it.",
    claim:
      "The lesson quotes the three bracket sentences and the weekend-and-holiday substitution sentence verbatim, and stops there. It states the rule as the regulation states it and does not address the derivative-beneficiary case in either direction, because it was not resolved verbatim when the lesson was written on 28 August 2026.",
    stakes:
      "Medium, and it lands on exactly the readers this lesson is written for. The point of the lesson is that a benefit date is computable a year ahead by anybody; a reader receiving a spouse's or a child's benefit who computes from the wrong birth date gets a wrong date and, worse, believes the method failed rather than that they applied it wrongly.",
    needs: [
      "The full current text of 20 CFR 404.1807, including any paragraph addressing benefits on another person's record",
      "The agency's own published payment-schedule explanation and which birth date it tells beneficiaries to use",
      "Whether any category of beneficiary is excluded from the birth-date brackets altogether",
      "The date you read each source",
    ],
    where: [
      "ecfr.gov, title 20, section 404.1807, opened in a browser",
      "The Social Security Administration's own published schedule of benefit payment dates",
      "The agency's programme operations manual, for the internal statement of the same rule",
    ],
  },
  {
    key: "timing-instant-payment-reach",
    course: "cash-flow-timing",
    lesson: "instant-and-irrevocable",
    quote:
      "Which institutions offer instant payment, what limits they set, and which competing networks operate alongside the Federal Reserve's service are all things that change",
    title: "How widely available is instant payment to consumers, and what are the current participation figures?",
    severity: "low",
    question:
      "The lesson uses two cited facts from the operator (the live date and the twenty-four-hour business day) and deliberately asserts nothing about reach. Retrieve, with dates: how many financial institutions currently participate in the Federal Reserve's instant payment service, whether the operator publishes a participant list, and whether it publishes any statement about typical consumer send limits. Note also whether the operator describes any competing private instant network in its own materials.",
    claim:
      "The lesson states only that the service went live on 20 July 2023, that it has a twenty-four-hour business day each day of the week including weekends and holidays, and that it settles in near real time on a gross basis, each cited to the operator and dated 28 August 2026. It then tells the learner that participation, limits and hours are a term of their own account documents, and stops.",
    stakes:
      "Low. The lesson's teaching point is the trade between settlement speed and the interval a stop-payment right needs, and that argument is unaffected by how many institutions have joined. A participation figure would make the lesson feel current, which is precisely why it needs a date attached before it goes in.",
    needs: [
      "The current participant count and whether a public participant list exists",
      "Any operator statement about consumer send limits or hours of availability",
      "Whether the operator names competing instant networks in its own published materials",
      "The date each figure was read",
    ],
    where: [
      "federalreserve.gov/paymentsystems, the instant payment service pages",
      "The operator's own service pages for financial institutions, including any published participant list",
      "The Federal Reserve's payments-improvement publications, for dated adoption statements",
    ],
  },
  // ── MONEY-04 · Predatory Products, Priced ─────────────────────────────────────────────────────
  {
    key: "predatory-state-lending-rules-current",
    course: "predatory-products",
    lesson: "find-your-states-rule",
    quote:
      "Both statements are true right now. Neither is the national position, because there is no national position",
    title: "Are the Florida, New York, Virginia and Georgia lending provisions still as quoted?",
    severity: "high",
    question:
      "As of the date you check, do Fla. Stat. 560.404 (the 10 percent fee cap, the 500 dollar face amount, the 7-to-31-day term, the rollover ban and the 60-day grace period), N.Y. Penal Law 190.40 (criminal usury at twenty-five per centum per annum), Va. Code 6.2-2216 (36 percent simple annual on a motor vehicle title loan and its closed list of other charges) and O.C.G.A. 44-12-131 (25 percent per 30-day period for the first 90 days, 12.5 percent thereafter) still read as this course quotes them, and has any of the four been amended or repealed?",
    claim:
      "The course quotes all four verbatim, dates each to 28 August 2026, and uses the Florida and New York pair as its proof that there is no national rule. It prints no national rate or cap anywhere and teaches the method of finding a state's own rule instead, so a change in one of these does not invalidate the method. It does invalidate the specific worked arithmetic in Section 2, which is computed from the Florida and Georgia ceilings.",
    stakes:
      "State small-dollar lending statutes are the most amendment-prone material in the entire MONEY series, and this course leans on four of them to teach that the answers differ. A repealed or amended provision quoted as current would be a false statement of law shown to a learner deciding whether an offer in front of them is lawful, which is the most consequential kind of error this catalog can make.",
    needs: [
      "For each of the four, whether the section is still in force and whether its text has changed",
      "The current fee cap, face-amount ceiling, term range and rollover rule in Fla. Stat. 560.404",
      "The current rate in N.Y. Penal Law 190.40 and its offence grading",
      "The current rate and permitted-charge list in Va. Code 6.2-2216",
      "The current per-period ceilings in O.C.G.A. 44-12-131",
      "The date you read each one",
    ],
    where: [
      "The Florida Senate's own statute pages, flsenate.gov/Laws/Statutes",
      "The New York State Senate's legislation pages, nysenate.gov/legislation/laws/PEN",
      "Virginia Law, law.lis.virginia.gov, for title 6.2 chapter 22",
      "Georgia's published code for title 44 chapter 12, and the Georgia Department of Banking and Finance",
    ],
  },
  {
    key: "predatory-sentinel-current-edition",
    course: "predatory-products",
    lesson: "who-is-targeted-from-the-record",
    quote:
      "was the most recent listed on the Commission's own report index when this course was written",
    title: "Has the FTC published a Consumer Sentinel Network Data Book after the 2024 edition?",
    severity: "medium",
    question:
      "As of the date you check, what is the most recent Consumer Sentinel Network Data Book the FTC lists on its own reports index, and what does that edition say about total reports, fraud reports, identity theft reports through IdentityTheft.gov, total reported losses, and the payment methods behind the largest reported losses? Does it still carry the caution that the data is based on unverified reports and is not a consumer survey?",
    claim:
      "The course states that the 2024 edition, published March 2025, was the most recent listed on the Commission's own report index when it was written on 28 August 2026, and it quotes that edition's figures with that date attached. It quotes the FTC's own caution verbatim before using any figure, and it uses the enforcement record rather than the reports as its primary evidence about who is targeted, so a newer edition changes the numbers rather than the argument.",
    stakes:
      "A course that names a report as the most recent when a newer one exists looks careless in exactly the place it is asking a reader to be careful about evidence. The figures themselves are secondary here, deliberately, but the claim about which edition is current is checkable and should be right.",
    needs: [
      "The most recent Data Book edition and its publication date, from the FTC's own reports index",
      "That edition's totals for consumer reports, fraud reports, identity theft reports and reported losses",
      "Whether the payment-method finding about bank transfers and cryptocurrency still holds",
      "The exact wording of its caution about unverified reports, quoted",
      "The date you checked",
    ],
    where: [
      "ftc.gov/policy/reports, filtered to Consumer Sentinel Network",
      "The Data Book PDF itself, for the caution and the figures",
      "The FTC press release accompanying the current edition",
    ],
  },
  {
    key: "predatory-irs-free-preparation-thresholds",
    course: "predatory-products",
    lesson: "the-refund-loan-and-the-transfer",
    quote: "89,000 dollars on the page read on **28 August 2026**",
    title: "What are the current IRS Free File and VITA eligibility figures, and does Free File still ban RAL sales?",
    severity: "medium",
    question:
      "As of the date you check, what adjusted gross income threshold applies to IRS Free File guided tax software, does Free File Fillable Forms still carry no income limit, what income figure does the VITA page state, does TCE still name people aged 60 and over, and does the Free File program still list the selling of bank products such as a refund anticipation loan among its prohibitions?",
    claim:
      "The course states 89,000 dollars for guided software and generally 69,000 dollars or less for VITA, both dated 28 August 2026 in the lesson, names TCE as particularly serving people aged 60 and over, and quotes the Free File prohibition on selling bank products such as a refund anticipation loan. The prohibition is the load-bearing citation, because it is the tax authority naming this course's subject and excluding it from its own free channel.",
    stakes:
      "The two income figures reset with the filing season, so they will be wrong within a year and the lesson dates them for exactly that reason. The prohibition is the sentence that would matter most if it changed: it is quoted as evidence that the IRS treats the product as something to keep out of a free channel, and the argument in the lesson leans on it.",
    needs: [
      "The current guided-software adjusted gross income threshold on the IRS Free File page",
      "Whether Free File Fillable Forms still has no income limit",
      "The current VITA income figure and the TCE age description",
      "Whether the Free File benefits list still names refund anticipation loans among prohibited bank products, quoted",
      "The date you read each page",
    ],
    where: [
      "irs.gov/filing/irs-free-file-do-your-taxes-for-free",
      "irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers",
    ],
  },
  {
    key: "predatory-reg-e-authority-and-parts",
    course: "predatory-products",
    lesson: "unauthorized-has-a-definition",
    quote: "12 CFR part 1005",
    title: "Is Regulation E still at 12 CFR part 1005, and are 1005.2(m), 1005.6 and 1005.11 unchanged?",
    severity: "high",
    question:
      "As of the date you check, is Regulation E still codified at 12 CFR part 1005 under the same issuing authority, and do 1005.2(m), 1005.3(c), 1005.6, 1005.11 and 1005.17 still read as this course quotes them? Have the official interpretations to 1005.2(m) on a furnished access device and on a device obtained through fraud or robbery been amended? Are the corresponding Regulation Z provisions at 12 CFR 1026.2(a)(16) and 1026.12 unchanged?",
    claim:
      "The course quotes all of these verbatim, read on 28 August 2026, and it deliberately does not describe any agency's current footing in the present tense, for the reason MONEY-01 established and filed as its own check. The entire fifth section, which the course calls the most useful thing it teaches, is built on the 1005.2(m) definition and the machinery that attaches to it.",
    stakes:
      "Higher than the corresponding MONEY-01 check, because this course does not merely cite these parts, it teaches the difference between two outcomes that turn on a single definition. If a part has been redesignated the citations change even though the rights do not, and a learner sent to a rule that is not there loses the one thing this course was written to give them. If the definition or the commentary has been amended, the central lesson needs rewriting rather than renumbering.",
    needs: [
      "The current part number and issuing authority for Regulation E, as eCFR prints it",
      "The current text of 1005.2(m) with its three exclusions",
      "The current text of the official interpretations to 1005.2(m), on a furnished device and on fraud or robbery",
      "The current liability tiers in 1005.6 and clocks in 1005.11",
      "Whether 12 CFR 1026.2(a)(16) and 1026.12(b) and (c) are unchanged",
      "The date you read each one",
    ],
    where: [
      "eCFR, for parts 1005 and 1026 and the supplement I interpretations",
      "The Federal Register, for any redesignation, stay or amendment",
    ],
  },
  {
    key: "predatory-mla-cap-and-coverage",
    course: "predatory-products",
    lesson: "one-class-congress-capped",
    quote: "may not impose an MAPR greater than 36 percent in connection with an extension of consumer credit",
    title: "Is the Military Lending Act cap still 36 percent, and is its coverage unchanged?",
    severity: "medium",
    question:
      "As of the date you check, does 10 U.S.C. 987(b) still cap the annual percentage rate at 36 percent for covered borrowers, does 32 CFR 232.4(b) still state the same figure as an MAPR limit, are the charges 232.4(c) sweeps into the MAPR unchanged, and are the exclusions at 232.3(f) (residential mortgages, purchase-money vehicle loans, credit secured by the personal property it finances) unchanged?",
    claim:
      "The course quotes the statute and the rule verbatim, read on 28 August 2026, and builds a whole lesson on the fact that Congress capped this price for one named class and not for anyone else. The purchase-money exclusion is load-bearing a second time, in the title-lending lesson, because it is what separates a car loan from a loan against a car already owned.",
    stakes:
      "This is the course's sharpest single teaching object and it is quoted three times: in Section 1, in the title-lending lesson, and in the targeting lesson. The figure has been stable, but the Department of Defense rule's coverage has been litigated and interpreted before, and a changed exclusion would make the car-loan-against-title-loan distinction wrong rather than merely stale.",
    needs: [
      "The current text of 10 U.S.C. 987(b), (e) and (i)(1)",
      "The current text of 32 CFR 232.4(b) and the charge list at 232.4(c)",
      "The current exclusions at 32 CFR 232.3(f), quoted",
      "The date you read each one",
    ],
    where: [
      "eCFR, for 32 CFR part 232",
      "The Office of the Law Revision Counsel or Cornell's LII, for 10 U.S.C. 987",
      "The Federal Register, for any amendment to part 232",
    ],
  },
  {
    key: "predatory-path-act-refund-hold",
    course: "predatory-products",
    lesson: "a-refund-is-money-already-owed",
    quote: "shall be made before the 15th day of the second month following",
    title: "Does 26 U.S.C. 6402(m) still hold refunds on returns claiming the section 24(d) and section 32 credits?",
    severity: "medium",
    question:
      "As of the date you check, is 26 U.S.C. 6402(m) still in force with the same date and the same two named credits, and has the IRS published anything that changes when refunds on such returns are actually issued?",
    claim:
      "The course quotes the subsection, names the section 24(d) and section 32 credits, and builds the whole refund-products section on the observation that federal law holds the refunds of a defined population and creates a defined window that a product is sold into. It is careful to call the hold an anti-fraud measure with a stated purpose rather than a scandal.",
    stakes:
      "If the hold were repealed or narrowed, the section's central mechanism would be describing a market condition that no longer exists, and the lesson's claim that the product responds to a statute rather than to chance would stop being supportable.",
    needs: [
      "Whether 26 U.S.C. 6402(m) is still in force and whether its date or its named credits have changed",
      "Any IRS publication on when refunds claiming those credits are issued in the current filing season",
      "The date you checked",
    ],
    where: [
      "The Office of the Law Revision Counsel or Cornell's LII, for 26 U.S.C. 6402",
      "irs.gov, for the current filing season's refund timing guidance",
    ],
  },
  // ── MONEY-06 · housing-decisions ────────────────────────────────────────────
  // Six checks. Every one of them is a hedge that is IN the lessons, in prose, with a date beside
  // it, because this course refuses to print anything on an annual or contested cycle without one.
  {
    key: "housing-pave-action-plan-host",
    course: "housing-decisions",
    lesson: "valuation-is-a-covered-transaction",
    quote:
      "As of 28 August 2026 its published web host did not resolve, so the course does not cite an address it could not open.",
    title: "Where does the 2022 federal appraisal-bias action plan now live, if anywhere?",
    severity: "medium",
    question:
      "The Interagency Task Force on Property Appraisal and Valuation Equity published an action plan in March 2022 at a hud.gov subdomain. As of the date you check, does that subdomain resolve, has the document moved to a permanent archive with a stable address, and is the task force itself still constituted? Give the address you actually opened and the date you opened it.",
    claim:
      "The lesson says, in prose and with the date attached, that the plan exists, that its published host did not resolve on 28 August 2026, and that the course therefore cites the statutes, HUD's regulation and the 2024 interagency automated valuation model rule instead. It cites no address for the plan at all.",
    stakes:
      "This is the strongest secondary evidence in the section on valuation and the only place the course reaches for a document rather than a statute. If the plan is retrievable at a stable address, the lesson gains a real federal finding about the extent of appraisal bias; if it is genuinely gone, the lesson's refusal is the right answer and should be left as it stands. Either way a dead link must never be printed.",
    needs: [
      "Whether the original address resolves, and what it returns",
      "A stable archived or relocated copy, if one exists, with the exact URL you opened",
      "Whether the task force is currently constituted, from a federal source rather than commentary",
      "The date you checked",
    ],
    where: [
      "The federal agency sites named as task force members, for a relocated copy",
      "A permanent web archive, for a byte-faithful snapshot of the original address",
      "The Federal Register, for anything that established or dissolved the task force",
    ],
  },
  {
    key: "housing-mortgage-interest-cap-current",
    course: "housing-decisions",
    lesson: "build-the-comparison-yourself",
    quote: "Read on 28 August 2026, and dated because this provision has been amended more than once.",
    title: "What is the acquisition indebtedness cap in 26 U.S.C. 163(h) for the current tax year?",
    severity: "high",
    question:
      "As of the date you check, what does 26 U.S.C. 163(h)(3) currently provide: what is the acquisition indebtedness limitation, does the substitution for taxable years beginning after 2017 still apply, does it carry a sunset, and is home equity indebtedness currently deductible? Quote the current statutory text and give the date you read it.",
    claim:
      "The lesson quotes 163(h)(1) disallowing personal interest, 163(h)(3)(A) defining qualified residence interest, 163(h)(3)(B)(ii)'s 1,000,000 and 500,000 figures, and the paragraph substituting 750,000 and 375,000 for taxable years beginning after 2017, all read on 28 August 2026 and dated in the lesson. It teaches the deduction as strictly conditional (itemising, income rather than tax, and the cap) and never as a discount on the interest rate.",
    stakes:
      "High, because this is the one place in the course where a wrong figure would change a household's arithmetic rather than merely their vocabulary. The provision has been amended more than once and has carried sunset language in the past. The durable teaching (three conditions, not a discount) survives any change; the numbers do not.",
    needs: [
      "The current text of 26 U.S.C. 163(h)(3)(B)(ii) and of any paragraph substituting different figures",
      "Whether any substitution carries an expiry, and the statute or public law that set it",
      "Whether home equity indebtedness is currently within the definition",
      "The date you read the section",
    ],
    where: [
      "uscode.house.gov, for the current text with its amendment notes",
      "The public law that last amended section 163, for any effective and sunset dates",
    ],
  },
  {
    key: "housing-section-121-exclusion-current",
    course: "housing-decisions",
    lesson: "the-costs-of-getting-in-and-out",
    quote: "Those figures were read on 28 August 2026 and are dated for a reason.",
    title: "Are the 26 U.S.C. 121 exclusion amounts and the two-of-five-years test still as quoted?",
    severity: "medium",
    question:
      "As of the date you check, does 26 U.S.C. 121 still cap the excluded gain at 250,000 dollars with 500,000 dollars substituted on a qualifying joint return, and does subsection (a) still require ownership and use as a principal residence for periods aggregating two years or more within the five-year period ending on the date of sale? Quote the current text and give the date.",
    claim:
      "The lesson quotes 121(a), 121(b)(1) and 121(b)(2)(A) verbatim as read on 28 August 2026, and then says the durable part is the SHAPE rather than the figures: a rule keyed on two years out of five is telling you these decisions are counted in years.",
    stakes:
      "Medium. The lesson's argument survives a change to the dollar figures because it leans on the holding-period condition, but a stale number quoted verbatim from a statute is still a wrong number in a teacher's hands, and this one is used to justify the whole treatment of the horizon.",
    needs: [
      "The current text of 26 U.S.C. 121(a), (b)(1) and (b)(2)(A)",
      "Whether the amounts are indexed or fixed",
      "The date you read the section",
    ],
    where: [
      "uscode.house.gov, for the current text with amendment notes",
      "The IRS publication for the relevant year, only to confirm the statutory figures, never as the primary citation",
    ],
  },
  {
    key: "housing-avm-rule-status",
    course: "housing-decisions",
    lesson: "valuation-is-a-covered-transaction",
    quote:
      "published at 89 Fed. Reg. 64538 on 7 August 2024 and effective 1 October 2025",
    title: "Is the interagency automated valuation model rule in force as published, and where is it codified?",
    severity: "medium",
    question:
      "As of the date you check, is the quality control standards rule for automated valuation models in force as published at 89 Fed. Reg. 64538, has its effective date moved, has it been stayed or amended, and what CFR section does each of the six agencies codify it at? Name the sections and the date you checked.",
    claim:
      "The lesson states the Federal Register citation, the 7 August 2024 publication date, the 1 October 2025 effective date, the six adopting agencies, and quotes the five quality control factors including the nondiscrimination factor, all read from the Bureau's own final rule page on 28 August 2026. It gives no CFR section for the rule, because it did not confirm one.",
    stakes:
      "The nondiscrimination quality control factor is the load-bearing point of the lesson's last third: it is the evidence that the obligation followed the decision when the decision moved from a person to a model. A stayed or amended rule would not change the lesson's argument, but it would change what the course is telling an educator is currently in force, and the course states an effective date in the past tense.",
    needs: [
      "The rule's current status, from the Federal Register or the adopting agencies",
      "The CFR section each agency codified it at",
      "Whether the effective date was changed after publication",
      "The date you checked",
    ],
    where: [
      "The Federal Register document itself, for the codification table",
      "Each adopting agency's own rule page, read for what it says rather than for commentary",
    ],
  },
  {
    key: "housing-arizona-tenancy-currency",
    course: "housing-decisions",
    lesson: "the-deposit-and-the-clock",
    quote:
      "What is true in Arizona is not true in your state unless your state says so.",
    title: "Are A.R.S. 33-1321 and 33-1368 still as quoted, and has the Act been amended since?",
    severity: "medium",
    question:
      "As of the date you check, does A.R.S. 33-1321 still cap security at one and one-half month's rent, still provide that a fee not designated nonrefundable is refundable, and still allow fourteen days excluding weekends and legal holidays for the itemized list? Does A.R.S. 33-1368 still set five days for both the health-and-safety notice and the nonpayment notice? Quote the current text and give the date.",
    claim:
      "The lessons quote both sections verbatim as read on the Arizona State Legislature's own site on 28 August 2026, and label Arizona throughout as ONE state used as a worked example rather than as a national rule. The transferable teaching is a four-question shape (cap, labelling, deadline, remedy) that survives any amendment to the numbers.",
    stakes:
      "Arizona is the only state whose tenancy figures this course prints, and it prints them as quotations. A learner in Arizona would rely on them directly. The course's method survives an amendment; the quoted numbers do not, and a quotation that no longer matches the statute is the worst kind of error because it looks authoritative.",
    needs: [
      "The current text of A.R.S. 33-1321 subsections A, B, C and D",
      "The current text of A.R.S. 33-1368 subsections A and B",
      "Any session law amending either since 2026-08-28",
      "The date you read each section",
    ],
    where: [
      "azleg.gov, the legislature's own current text of Title 33 chapter 10",
      "The Arizona session laws, for any amendment adopted after the fetch date",
    ],
  },
  {
    key: "housing-georgia-gse-version-line",
    course: "housing-decisions",
    // No lesson: this hedge lives in src/lib/standards/data/ga.ts, not in a lesson body.
    title: "Which edition date is correct for the Georgia Personal Finance and Economics standards?",
    severity: "low",
    question:
      "The PDF at the GaDOE lor2 address this catalog cites carries a page footer reading \"December 9, 2021\" and a course header reading \"Course Code: 45.061 effective beginning the 2022-2023 school year\". This repo's framework `version` string additionally says \"Approved June 9, 2016 · Updated November 2, 2023\", which is not printed on the document. Which is the edition a Georgia teacher is answerable to, and where is that stated?",
    claim:
      "The Georgia framework's `version` is left exactly as the earlier pass recorded it, and the discrepancy is written into a comment above the SSEPF1 entry rather than resolved by guessing. Nothing in the catalog asserts an approval or update date that the document itself shows.",
    stakes:
      "Low for a learner and real for a teacher: the version line is provenance rendered on the standards finder, and a date that is not on the document is the sort of small wrongness this module exists to prevent. It affects every Georgia claim in the file, not only the housing one.",
    needs: [
      "The edition date GaDOE itself publishes for course 45.061 on its standards page",
      "Whether the lor2 PDF is the current file that page links to",
      "The date you checked",
    ],
    where: [
      "The GaDOE social studies standards page, read for what it links and what it calls the edition",
      "The lor2 PDF's own footer and header, which is what this repo transcribed",
    ],
  },
  // ── MONEY-05 · Taxes, and the Money Taken Before You See It ───────────────────────────────────
  //
  // FIVE OF THESE SIX ARE SCHEDULED RATHER THAN SPECULATIVE, in the sense MONEY-03's Regulation CC
  // threshold check established: the underlying figure is guaranteed to move on a stated cycle, so
  // the only question is whether the lesson is re-dated before or after it does. Tax is the worst
  // domain in the catalog for this, because almost every number resets by revenue procedure in the
  // autumn for the following year, and because two of the three free-filing routes moved during the
  // eighteen months before the course was written. Every figure in the course already carries its
  // date and its source in the lesson, so nothing here is currently WRONG; these exist so the
  // re-dating happens on purpose.
  {
    key: "taxes-annual-figures-cycle",
    course: "taxes-and-filing",
    lesson: "when-a-credit-is-disallowed",
    quote:
      "The amount actually in force is not 1,000 dollars. It has been set for years at a time by temporary amendments layered over subsection (a), and the refundable portion has its own separately-legislated figure.",
    title: "ANNUAL: which revenue procedure sets this year's brackets, standard deduction and credit amounts?",
    severity: "high",
    question:
      "For the tax year now being filed, find the IRS revenue procedure that sets the inflation-adjusted amounts and note its number and date. Then record four things from it or from the current revision of Publication 17: the basic standard deduction by filing status, the section 24 child tax credit amount actually in force and its refundable ceiling, the section 32 earned income credit maximum and its investment-income limit, and the section 6012 filing thresholds by status and age.",
    claim:
      "The course prints NONE of these figures and says so repeatedly. It teaches the method instead: find the current Publication 17 and note its year, find the annual revenue procedure and cite it by number, write the tax year beside every figure, and re-check anything older than one filing season. Section 3 lesson 3 uses 26 U.S.C. 24(a)'s printed 1,000 dollars as proof that even the Code's own operative sentence can be stale.",
    stakes:
      "Nothing in the course is wrong today, because it deliberately asserts none of these numbers. The stakes run the other way: a teacher or a learner who wants a worked example with real figures has to leave the course to get one, and the answers here would let the lessons demonstrate the method ON a real current figure instead of only describing it. This is also the check that proves the method works, so answering it once is worth more than the figures themselves.",
    needs: [
      "The revenue procedure number, its date, and the tax year it governs",
      "The revision year printed on the cover of the current Publication 17",
      "The section 24 amount actually in force, and whether it still differs from the 1,000 dollars printed in subsection (a)",
      "The section 32 maximum credit and investment-income limit for that year",
    ],
    where: [
      "irs.gov, searched for the annual inflation adjustments revenue procedure for the tax year",
      "IRS Publication 17 for the tax year, downloaded from irs.gov rather than a mirror",
      "uscode.house.gov or law.cornell.edu for 26 U.S.C. 24 and 32, to see whether the printed text has caught up",
    ],
  },
  {
    key: "taxes-direct-file-status",
    course: "taxes-and-filing",
    lesson: "direct-file-and-what-happened",
    quote:
      "What this course will not do is state a present-tense status for the program on the day you happen to be reading. Two documents on two dates are evidence about those dates.",
    title: "Is Direct File available for the filing season now open, and did the supplemental report appear?",
    severity: "high",
    question:
      "As of the date you check: does the IRS publish a Direct File option for the filing season now open, and what does the agency's own page or filing-season news release say? Separately, has Treasury published the supplemental report on the future of free tax filing that Step 4 of its 2 October 2025 report promised, and has the Free Filing Modernization Summit it proposed been convened?",
    claim:
      "The lesson quotes Treasury's Report on the Replacement of Direct File (2 October 2025), including its Step 2 sentence suspending the program, and records that the IRS release opening the 2026 filing season on 26 January 2026 names Free File and the volunteer programs and does not mention Direct File. It states no present-tense status and draws no conclusion about any later date.",
    stakes:
      "High, and it is the reason the lesson is written the way it is. A free filing route was designed, launched in twelve states, expanded to twenty-five, used for 296,531 accepted returns, evaluated in a report to Congress and suspended inside about eighteen months. A course that asserted its status would be wrong within a year. If the program has returned, been replaced, or been formally ended by statute, the lesson can say so with a date instead of teaching only the method for checking.",
    needs: [
      "What the IRS's own filing pages say about Direct File, quoted, with the date read and the page's own review date",
      "Whether Treasury's supplemental report on the future of free tax filing has been published, and its date",
      "Whether the Free Filing Modernization Summit was convened, and what it produced",
      "Any statute enacted after Public Law 119-21 that speaks to a government-run filing service",
    ],
    where: [
      "irs.gov filing pages and the newsroom release opening the current filing season",
      "home.treasury.gov, searched for the supplemental report on free tax filing",
      "congress.gov, for any enactment after Public Law 119-21 section 70607",
    ],
  },
  {
    key: "taxes-free-file-limit-cycle",
    course: "taxes-and-filing",
    lesson: "free-file-is-a-contract",
    quote:
      "Neither figure is the answer to your question, because your question is about a filing season neither of them may cover.",
    title: "ANNUAL: what is the current Free File income limit, and is the ninth memorandum still in force?",
    severity: "high",
    question:
      "For the filing season now open, what adjusted gross income limit does the IRS Free File page state for the guided software, and what is the page's own review date? Separately, is the Ninth Memorandum of Understanding between the IRS and Free File, Inc. still in force, and does Article 3.1 still express the annual limit as a target of making approximately 70 percent of taxpayers eligible?",
    claim:
      "The lesson gives two dated readings of one moving number: Treasury records an adjusted gross income limit of 84,000 dollars for tax year 2024, and the IRS Free File page read on 29 August 2026 (agency review date 12 June 2026) states 89,000 dollars or less. It teaches that the limit is derived from a percentile in a private contract rather than from a statute, and that the memorandum was extended by an amendment dated 30 April 2024 to run to 31 October 2029.",
    stakes:
      "High, and scheduled rather than possible. The limit is contractually recalculated every year, so the only question is whether the lesson is re-dated before or after it moves. The 70 percent mechanism is the more important half: if the memorandum has been renegotiated on a different basis, the lesson's central teaching point about why the number moves stops being true, and a learner sent to reason about a percentile would be reasoning about the wrong thing.",
    needs: [
      "The current adjusted gross income limit for Free File guided software, with the page's review date and the date you read it",
      "Whether the ninth memorandum, as amended 30 April 2024, is still the operative agreement",
      "Whether Article 3.1 still frames the limit as an approximately 70 percent eligibility target",
      "Whether Free File, Inc. is still the IRS's counterparty",
    ],
    where: [
      "irs.gov/filing/irs-free-file-do-your-taxes-for-free, read in a browser with the review date noted",
      "irs.gov/pub/irs-efile, for the memorandum of understanding and any later addendum",
      "home.treasury.gov, for any report describing a renegotiated arrangement",
    ],
  },
  {
    key: "taxes-vita-threshold-cycle",
    course: "taxes-and-filing",
    lesson: "the-volunteer-programs",
    quote:
      "Two figures, two dates, one moving number, and the same method as the last lesson: read the agency's page and write down when you read it.",
    title: "ANNUAL: what is the current VITA income threshold, and are the program scale figures still right?",
    severity: "medium",
    question:
      "For the filing season now open, what adjusted gross income figure does the IRS state for VITA eligibility, and what is the page's review date? Are the TCE age criterion and the scope exclusions unchanged? And has Treasury or the IRS published newer counts of partner organizations, volunteers, sites, eligible tax units and returns prepared than the tax year 2024 figures the lesson uses?",
    claim:
      "The lesson gives the VITA threshold twice with dates: 67,000 dollars for tax year 2024 from Treasury's report, and 69,000 dollars or less from the IRS page read on 29 August 2026 with an agency review date of 12 August 2026. Its scale figures are all attributed to Treasury's October 2025 report: nearly 3,100 partner organizations, more than 76,000 volunteers, more than 5,600 VITA sites and more than 3,900 TCE sites, and approximately 67 million tax units eligible for VITA against about 1.6 million returns filed as of 1 August 2025.",
    stakes:
      "Medium, and the eligibility-against-use gap is the part worth keeping current. The lesson's strongest claim is that roughly 67 million eligible tax units produced about 1.6 million returns, and that the constraint is therefore capacity and awareness rather than eligibility. If a newer edition changes that ratio materially, the argument changes with it, and the argument is what a teacher will carry away from the lesson.",
    needs: [
      "The current VITA adjusted gross income figure, with the page's review date and the date you read it",
      "Whether the TCE age-60 priority and the named scope exclusions are unchanged",
      "Any newer published counts of sites, volunteers, eligible tax units and returns prepared",
      "Whether the section 7526A matching grant program's funding has changed materially",
    ],
    where: [
      "irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers, read in a browser",
      "home.treasury.gov, for any later report carrying updated program figures",
      "irs.gov newsroom, for the annual VITA and TCE grant award announcement",
    ],
  },
  {
    key: "taxes-path-practical-refund-date",
    course: "taxes-and-filing",
    lesson: "the-fifteenth-day-of-the-second-month",
    quote:
      "The practical date is published fresh each year, it sits weeks after the statutory floor, and quoting last year's is exactly the mistake this course exists to prevent.",
    title: "ANNUAL: what date has the IRS published for EITC and ACTC refunds this filing season?",
    severity: "medium",
    question:
      "For the filing season now open, what date does the IRS publish for when most earned income credit and additional child tax credit refunds will be available, and in which news release does it appear? Confirm also that 26 U.S.C. 6402(m) is unamended and still names section 24 by reason of subsection (d) and section 32, and that the IRS still states the hold reaches the entire refund.",
    claim:
      "The lesson quotes 6402(m) in full, explains that the formula produces 15 February for a calendar-year filer, and separately records that for the 2026 filing season, opened 26 January 2026, the IRS expected most affected refunds to be available by 2 March 2026 for direct-deposit filers with no other issues, citing release IR-2026-12. It states in terms that the statutory floor is not the practical date.",
    stakes:
      "Medium. The statutory sentence is durable and is the load-bearing half of the lesson; the practical date is the half that expires. A stale practical date would not make the mechanism wrong, but it would put a wrong number in front of exactly the households the lesson is about, and those are the households for whom a two-week difference is a real one.",
    needs: [
      "The date the IRS published for affected refunds this season, quoted, with the release number and date",
      "Confirmation that 26 U.S.C. 6402(m) has not been amended, and its current text",
      "Whether the IRS still states that the hold applies to the entire refund",
      "The date the current filing season opened",
    ],
    where: [
      "irs.gov newsroom, the release opening the current filing season",
      "The IRS page on when to expect a refund if the earned income or additional child tax credit was claimed",
      "law.cornell.edu or uscode.house.gov for the current text of 26 U.S.C. 6402",
    ],
  },
  {
    key: "taxes-audit-data-currency",
    course: "taxes-and-filing",
    lesson: "the-disparity-and-the-method",
    quote:
      "Those are figures for stated tax years, from a stated dataset, in a dated report. They are not a claim about the current filing season, and this course does not make one.",
    title: "Have newer audit-rate figures or a follow-up to the GAO equity recommendations been published?",
    severity: "medium",
    question:
      "Has the Government Accountability Office, the Treasury Inspector General for Tax Administration, or the IRS Data Book published individual audit-rate figures more recent than the tax year 2010 to 2019 series in GAO-22-104960? And what is the implementation status of the six recommendations in GAO-24-106126, in particular the one asking the IRS to calculate the no-change rate without default audits?",
    claim:
      "Section 6 uses GAO-22-104960 (May 2022) for the audit-rate trend, stating the dataset and the tax years, and GAO-24-106126 (April 2024) for the mechanism, including the 78 percent figure GAO attributes to the academic study, the no-change rate including default audits, the officials' statement about differential response rates, the sex-varying risk scores dating from 2001, and the six recommendations the IRS agreed to. The published study is cited as Elzayn et al. (2025), Quarterly Journal of Economics 140(1), 113-163, with the 2023 working paper cited for the abstract and the methodology.",
    stakes:
      "Medium, and it is about the closing argument rather than about a figure. The lesson's point is that a metric choice produced a measured disparity and that GAO recommended changing the metric. If those recommendations have been implemented, the lesson can end on what changed rather than on what was recommended, which is a materially better ending and a more useful one for a teacher. If newer audit-rate data exists, the trend figures should be re-dated rather than left at 2019.",
    needs: [
      "Any GAO, TIGTA or IRS Data Book publication with individual audit rates by income later than tax year 2019",
      "The recommendation status page for GAO-24-106126, with the date read",
      "Whether the IRS has published a change to how the no-change rate is calculated",
      "Whether the Dependent Database risk scores GAO said dated from 2001 have been updated",
    ],
    where: [
      "gao.gov/products/gao-24-106126, which carries a recommendations status section",
      "gao.gov, searched for later reports on individual audit rates",
      "irs.gov, the annual Data Book examination coverage tables",
      "treasury.gov/tigta, for reports on refundable credit examinations",
    ],
  },
  // ── MONEY-07 · retirement-accounts ──────────────────────────────────────────
  // Seven checks. FIVE OF THEM ARE ANNUAL-CYCLE CHECKS and should be treated as a standing calendar
  // rather than as one-off questions: the contribution figures, the survey editions and the
  // inflation-adjusted penalty all reset on their own schedules, and this course was written to
  // print a method rather than a table precisely so that a stale answer degrades a date rather than
  // a rule. Mark the annual ones as recurring the way MONEY-03 filed the Regulation CC threshold.
  {
    key: "retirement-annual-contribution-figures",
    course: "retirement-accounts",
    lesson: "a-base-amount-and-an-adjustment",
    quote:
      "The operative figures are published each year by the tax authority in an annual notice, alongside the phase-out ranges from the previous lesson.",
    title: "ANNUAL: what are this year's elective deferral, catch-up, IRA and phase-out figures?",
    severity: "high",
    question:
      "For the current tax year, what are the operative elective deferral limit, the age 50 catch-up amount, the individual retirement contribution deductible amount and its catch-up, and the active-participant deduction phase-out ranges by filing situation? Name the annual notice or revenue procedure that sets them, by number, and give the date you read it.",
    claim:
      "The course prints NO current figure. It prints only the statutory base amounts (26 U.S.C. 402(g)(1)(B)'s 15,000, 219(b)(5)(A)'s 5,000 and the 1,000 catch-up), labels each as a base rather than a limit, and teaches the adjustment mechanism (base period, index, rounding to the next lowest multiple of 500 or the lower multiple of 100) plus the instruction to read the year's published notice.",
    stakes:
      "This is the check that has to be re-run every year for as long as the course exists, and the course was designed so that leaving it open costs nothing: no lesson depends on a current figure. The stake is the opposite one. If a later editor ever decides to help by printing this year's numbers, the course acquires the exact defect the method was written to avoid, and this entry is the record of why it does not.",
    needs: [
      "The number of the annual notice or revenue procedure for the year in question",
      "Each operative figure as that document prints it",
      "Confirmation that the statutory base amounts and rounding rules quoted in the lesson are unchanged",
      "The date you read the notice",
    ],
    where: [
      "The tax authority's own annual notice on cost-of-living adjustments for pension plans",
      "26 U.S.C. 402(g) and 219(b)(5) on the Legal Information Institute, for the base amounts",
    ],
  },
  {
    key: "retirement-erisa-penalty-inflation-adjusted",
    course: "retirement-accounts",
    lesson: "the-plan-document-governs",
    quote:
      "the 100 dollars is the figure printed in the statute; federal civil penalties of this kind are adjusted for inflation on their own schedule, so the operative daily maximum is higher than the printed one and must be looked up rather than assumed",
    title: "ANNUAL: what is the current inflation-adjusted daily maximum under ERISA section 502(c)(1)?",
    severity: "medium",
    question:
      "What is the current maximum daily amount a court may impose under 29 U.S.C. 1132(c)(1) for an administrator's failure to furnish requested documents, as adjusted under the Federal Civil Penalties Inflation Adjustment Act? Give the regulation or notice that states it, the effective date, and the date you read it.",
    claim:
      "The lesson quotes the statute's printed figure of up to 100 dollars a day, says in the same paragraph that the operative maximum is higher because penalties of this kind are inflation-adjusted, and dates the reading to 29 August 2026. It asserts no adjusted figure.",
    stakes:
      "Medium. A learner who quotes the printed 100 dollars to a plan administrator is understating their own position, and a learner who quotes a stale adjusted figure is asserting a number that has moved. The lesson currently does neither, which is safe but incomplete: filling this in makes the paragraph genuinely useful rather than merely honest.",
    needs: [
      "The current adjusted daily maximum, as printed by the adjusting authority",
      "The regulation or annual adjustment notice that sets it, cited by number",
      "The effective date of the current figure, and the date you read it",
    ],
    where: [
      "29 CFR part 2575, the civil penalty adjustment regulation for this title",
      "The annual civil penalty inflation adjustment notice published in the Federal Register",
    ],
  },
  {
    key: "retirement-cashout-thresholds-current",
    course: "retirement-accounts",
    lesson: "what-leaving-does",
    quote:
      "Both figures are printed in the statute and were read on 29 August 2026; both have been changed by legislation before, so check them before relying on either.",
    title: "Are the 7,000 and 1,000 dollar mandatory-distribution thresholds still current?",
    severity: "medium",
    question:
      "Do 26 U.S.C. 411(a)(11)(A) and 401(a)(31)(B) still print 7,000 dollars as the consent threshold and 1,000 dollars as the automatic-transfer trigger, and does either carry an indexing provision that has produced a different operative figure? Quote the current text and give the date you read it.",
    claim:
      "The lesson states that a plan may distribute without consent where the present value does not exceed 7,000 dollars, that a mandatory distribution above 1,000 dollars must be transferred to an individual retirement plan of a designated trustee, and that both figures are statutory, dated 29 August 2026, and previously amended.",
    stakes:
      "Medium, and it is the one place in Section 2 where a wrong number changes what happens to somebody's money rather than their vocabulary. The consent threshold decides whether a plan can push a former employee's balance out of the plan at all, and the transfer trigger decides whether what leaves is a cheque or an account.",
    needs: [
      "The current text of both provisions, quoted, with the dollar figures as printed",
      "Whether either figure is indexed, and if so the operative amount for the current year",
      "The public law behind the most recent change to either, and the date you read the sections",
    ],
    where: [
      "26 U.S.C. 411(a)(11) and 401(a)(31)(B) on the United States Code site or the Legal Information Institute",
      "The tax authority's annual cost-of-living notice, if either figure turns out to be indexed",
    ],
  },
  {
    key: "retirement-ncs-current-edition",
    course: "retirement-accounts",
    lesson: "who-has-a-plan-at-all",
    quote:
      "Those figures are from March 2025 and were published on 18 March 2026. Check the current release before you repeat them.",
    title: "ANNUAL: what does the newest employee benefits survey say about access and participation?",
    severity: "high",
    question:
      "What are the most recently published access, participation and take-up figures for private-sector workers overall, by wage quartile, by full-time and part-time status, and by establishment size? Give the survey reference month, the publication date, and the exact figures as published.",
    claim:
      "The course reports 72 percent access and 53 percent participation for private-sector workers in March 2025, with 49 and 23 percent in the lowest-paid quarter of occupations against 91 and 80 in the highest, 47 and 23 for part-time workers against 81 and 62 for full-time, and 55 and 38 at establishments under 50 workers against 90 and 76 at those with 500 or more. It attributes them to a Congressional Research Service reading of the March 2025 National Compensation Survey published 18 March 2026, and says in the lesson to check the current release.",
    stakes:
      "High, because these figures are the spine of the whole course rather than an illustration. Section 1 uses them to establish that access is a fact about employment, Section 4's automatic enrollment lesson refers back to the take-up gap, and the capstone sets them against the wealth distribution. A stale set does not break the argument, since the gradient is structural, but it does date the course visibly.",
    needs: [
      "The reference month and publication date of the newest release",
      "Access and participation overall and for each of the four breakdowns the lesson quotes",
      "Whether the publishing body's own definitions of access, participation and take-up have changed",
      "The date you read it",
    ],
    where: [
      "The Bureau of Labor Statistics employee benefits pages and the news release for the newest reference month",
      "The Congressional Research Service's recurring product on worker participation in employer-sponsored pensions",
    ],
  },
  {
    key: "retirement-scf-2025-edition",
    course: "retirement-accounts",
    lesson: "read-your-own-record",
    quote:
      "Analysing the 2022 Survey of Consumer Finances, the Congressional Research Service reported that 54.3 percent of U.S. households had retirement account assets",
    title: "Has the 2025 Survey of Consumer Finances been published, and does it move these figures?",
    severity: "medium",
    question:
      "Has the Federal Reserve published results from the 2025 Survey of Consumer Finances? If so, what are the current figures for the share of families holding any retirement account, the distribution of balances, and median wealth by race and ethnicity, and what are the exact titles and publication dates of the documents reporting them?",
    claim:
      "The capstone cites the 2022 survey throughout: 54.3 percent of households with retirement account assets, ownership by age band, the four balance ranges, and the Federal Reserve note reporting median White family wealth of 285,000 dollars against a typical Black family's 44,900 (about 15 percent) and a typical Hispanic family at about 20 percent. Every figure is labelled as 2022 and the survey's publication date is named.",
    stakes:
      "Medium. The survey is triennial, so a 2025 edition supersedes every figure in the capstone at once. The teaching point, that the account gap and the wealth gap are one story about employment, does not depend on the vintage, but a course that shows a teacher four-year-old numbers next to a claim about the present is doing the thing this catalog dates figures to avoid.",
    needs: [
      "Whether a 2025 edition exists, and its publication date and exact title",
      "The share of families holding any retirement account in the newest edition",
      "The median wealth figures by race and ethnicity in the newest edition, with the document that reports them",
      "The date you checked",
    ],
    where: [
      "The Federal Reserve's Survey of Consumer Finances index page",
      "The Federal Reserve Bulletin article reporting changes in U.S. family finances for the newest survey pair",
      "Congressional Research Service products analysing retirement account balances from the newest survey",
    ],
  },
  {
    key: "retirement-social-security-reliance-primary",
    course: "retirement-accounts",
    lesson: "retirement-age-and-the-floor",
    quote:
      "That analysis uses data reflecting income received in calendar year 2019 and was updated on 5 August 2025.",
    title: "Is there a newer primary-source measure of how much of aged income Social Security supplies?",
    severity: "medium",
    question:
      "What is the most recent published measure, from the Social Security Administration's own research or from a comparable federal source, of the share of people aged 65 and older receiving Social Security income and the share relying on it for 90 percent or more of household income, broken down by income quintile? Give the publication, its date, and the survey and year the figures come from.",
    claim:
      "The lesson reports approximately 92 percent of individuals aged 65 and older receiving household income from Social Security, about 29.5 percent of aggregate income for that population, and 61.5 percent of the bottom household income quintile relying on it for 90 percent or more, all from a Congressional Research Service analysis of Health and Retirement Study data for calendar year 2019, updated 5 August 2025. The lesson names both the data year and the update date.",
    stakes:
      "Medium, and there is a sourcing point behind it as well as a currency one. The Social Security Administration publishes its own recurring analysis of income of the aged, and this course cites a congressional analysis of a different survey instead, because the agency's site would not serve its pages to the tool used to write the course. A primary-source figure would be the better citation for the same claim even if the number does not move.",
    needs: [
      "The agency's own current publication on income of the aged population, by exact title and date",
      "The receipt rate and the 90-percent-reliance rate as that publication states them, with the survey and year",
      "Whether the agency's figures differ materially from the congressional analysis the lesson currently cites",
      "The date you read it",
    ],
    where: [
      "The Social Security Administration's Office of Retirement and Disability Policy research publications",
      "The agency's annual statistical supplement",
      "Congressional Research Service products on income for the population ages 65 and older, for comparison",
    ],
  },
  {
    key: "retirement-tx-teks-transcription-source",
    course: "retirement-accounts",
    title: "Texas: reconcile the two copies of 19 TAC 113.49(c)(6) and (c)(7)",
    severity: "medium",
    question:
      "Does the Texas Education Agency's own currently-in-effect Chapter 113 Subchapter C PDF print 113.49(c)(6)(A) and (c)(7)(B) in exactly the words this repo has transcribed, and what is the page footer date on the copy you open? If the wording differs at all, quote the agency's text.",
    claim:
      "Both codes were transcribed on 2026-08-29 from the Legal Information Institute's copy of 19 Tex. Admin. Code § 113.49, because the TEA PDF at this framework's sourceUrl was re-downloaded the same day and its text layer would not extract. The framework's fetchedOn was deliberately LEFT at 2026-08-28 rather than stamped with the newer date, and a comment above both entries records exactly this. Every other entry in that framework came from the TEA PDF.",
    stakes:
      "Medium, and it is a provenance problem rather than a substance one. The standards module's rule is fetch-or-do-not-cite from the publisher, and two of the entries in the Texas personal financial literacy framework now come from a secondary copy of the same rule. A teacher reading a verbatim standard is entitled to know it is the publisher's text, and either confirming the wording or correcting it closes the only gap of its kind in this file.",
    needs: [
      "The two provisions as the TEA document prints them, quoted",
      "The page footer date on the TEA PDF you opened, and its URL",
      "Whether the TEA text differs from the transcription in any respect, including punctuation",
      "The date you checked, so the framework's fetchedOn can be updated honestly",
    ],
    where: [
      "The TEA currently-in-effect Chapter 113 Subchapter C PDF, opened in a reader rather than extracted",
      "The Texas Administrative Code as published by the Secretary of State",
    ],
  },
  {
    key: "pan-africanism-uneca-afcfta-start-of-trading",
    course: "pan-africanism",
    title: "Which UNECA publication is \"AfCFTA: Start of trading\"?",
    severity: "medium",
    question:
      "What is the exact UNECA publication the course cites as \"AfCFTA: Start of trading\" (2021): its full title, its document number if it has one, and a URL on uneca.org or repository.uneca.org that serves it? If no such publication exists, what should the entry cite instead for the 1 January 2021 start of trading?",
    claim:
      "The bibliography lists \"United Nations Economic Commission for Africa. (2021). AfCFTA: Start of trading. UNECA.\" It is the only entry in the course carrying no identifier that ought to have one: every other institutional source resolved to an au.int, UN or peaceau.org document during the 2026-08-30 bibliography pass.",
    stakes:
      "Medium. The lesson uses it for the date trading formally opened under the AfCFTA, which is a checkable fact with an obvious primary source (the AU Assembly decision of 5 December 2020, and the agreement itself). A reader who tries to follow the citation finds nothing at uneca.org under that title, which reads as a fabricated source even though the underlying fact is not in doubt.",
    needs: [
      "The publication's exact title and URL, or confirmation that no UNECA publication by that name exists",
      "If it does not exist, the primary source the entry should name instead, with a URL",
    ],
    where: [
      "repository.uneca.org, the UNECA institutional repository",
      "uneca.org publications listing for 2020 and 2021",
      "The AU Assembly 13th Extraordinary Session decision approving 1 January 2021, on au.int",
    ],
  },
  {
    key: "pan-africanism-selassie-1936-league-record",
    course: "pan-africanism",
    title: "The League of Nations record for Haile Selassie's 1936 appeal",
    severity: "low",
    question:
      "What is the League of Nations Official Journal citation (special supplement number, session, date and page) for Haile Selassie's 1936 address to the Assembly, and does the League's own record print the English text the course quotes?",
    claim:
      "The entry reads \"Selassie, H. (1936, June). Appeal to the League of Nations [Address]. League of Nations, Geneva. (Delivered in Amharic; quoted in its standard English rendering.)\" The 2026-08-30 bibliography pass could attach only a secondary full-text source, because the UN Library Geneva League of Nations holdings would not serve an automated request.",
    stakes:
      "Low for the argument and real for the sourcing rule. The course already tells the reader the English is a rendering rather than the delivered words, which is the honest half. The missing half is the record itself: an official-journal citation would let a reader see which English text the League entered, and that is exactly the kind of claim the catalog promises is checkable.",
    needs: [
      "The Official Journal special supplement number and pages for the Assembly session at which the appeal was delivered",
      "The exact date of delivery as the League recorded it",
      "Whether the League printed English matches the wording the lesson quotes, and a stable URL if a digitised copy has one",
    ],
    where: [
      "The UN Library and Archives Geneva, League of Nations Official Journal collection",
      "libraryresources.unog.ch, League of Nations documents",
    ],
  },
  {
    key: "deaf-america-segregation-averages",
    course: "deaf-america",
    title: "Where do the 33-year and 72.8-year Black Deaf school averages come from?",
    severity: "medium",
    question:
      "A draft of this course asserted that the white school opened on average 33 years before the Black school, and that desegregation came on average 72.8 years after the Black school opened. Which published source gives those two averages, over which set of states, and measured how? The likeliest home is Bayley, Lucas, McCaskill and Hill's article on segregation and desegregation of the Southern schools for the deaf in the journal Language, which was not accessible when this was written.",
    claim:
      "Both figures were REMOVED from the course description on 2026-08-30 rather than shipped unverified, and replaced with facts that were confirmed: seventeen states and DC ran separate schools or departments for Black Deaf children beginning in 1869; the last opened in Louisiana in 1938; most resisted Brown v. Board (1954) until the mid-1960s, Louisiana until 1978. The averages are more striking than what replaced them, so they are worth recovering IF a source actually supports them.",
    stakes:
      "Medium. Nothing wrong is on the page now. But a precise-looking average like 72.8 is exactly the kind of number that gets repeated once it appears in a course, and this catalog's whole claim is that a reader can check every figure. Do not restore either number without the source, the state set, and the method.",
    needs: [
      "The published source for the 33-year and 72.8-year averages, with page numbers",
      "Which states each average covers, since 17 states plus DC is not the same set as the six the Black ASL Project interviewed in",
      "Whether the averages count school FOUNDING dates or department-within-a-school dates, which are different events",
    ],
    where: [
      "Bayley, Lucas, McCaskill & Hill, Language (Cambridge), on segregation and desegregation of the Southern schools for the deaf",
      "McCaskill, Lucas, Bayley & Hill (2011), The Hidden Treasure of Black ASL, Gallaudet University Press",
    ],
  },
  {
    key: "compneuro-dayan-abbott-triad",
    course: "computational-neuroscience-foundations",
    title: "Does Dayan and Abbott chapter 1 actually name the descriptive/mechanistic/interpretive triad?",
    severity: "low",
    question:
      "Does chapter 1 of Theoretical Neuroscience name those three model types in those words, and is the mapping onto what / how / why theirs or this course's gloss?",
    claim:
      "The book is paywalled and only its bibliographic record was fetched. The lesson teaches the triad as a standard framing and attributes it to the book, which is the usual attribution, but the exact wording and the what/how/why mapping were not read from the text.",
    stakes:
      "Low. The framing is genuinely standard and no factual claim rests on it. Worth closing because attributing a gloss to an author who did not write it is a small dishonesty that compounds.",
    needs: ["Chapter 1 of Dayan and Abbott, with the three terms and any mapping quoted as printed"],
    where: ["Theoretical Neuroscience, MIT Press, ISBN 9780262041997"],
  },
  {
    key: "compneuro-paninski-2004-result",
    course: "computational-neuroscience-foundations",
    title: "What exactly does Paninski (2004) prove about the likelihood surface?",
    severity: "medium",
    question:
      "What is the theorem's exact statement, and what is the paper's own condition on the nonlinearity?",
    claim:
      "A draft said the log-likelihood is CONCAVE. The abstract is elided by the publisher on every aggregator reached, so that was rewritten to the paper's own weaker claim, a condition on the nonlinearity under which the likelihood has no non-global local maxima, and the weaker wording was propagated through three quiz items.",
    stakes:
      "Medium. Concavity and no-local-maxima are different mathematical claims, and a learner who carries the stronger one into their own work will over-trust an optimiser.",
    needs: ["The theorem as printed, and the condition on the nonlinearity, from the paper itself"],
    where: ["Neural Computation, Paninski 2004"],
  },
  {
    key: "compneuro-ernst-banks-degraded-vision",
    course: "computational-neuroscience-foundations",
    title: "Did Ernst and Banks degrade vision with visual noise, as the lesson describes?",
    severity: "low",
    question:
      "What manipulation did the 2002 experiment actually use to vary visual reliability?",
    claim:
      "The fetched abstract confirms statistically optimal integration of visual and haptic information but does NOT confirm the specific visual-noise manipulation the lesson describes.",
    stakes:
      "Low. The teaching point, that weighting follows reliability, is confirmed. The experimental detail is the unverified part and should either be sourced or dropped.",
    needs: ["The methods section, with the manipulation described as printed"],
    where: ["Nature, Ernst and Banks 2002"],
  },
  {
    key: "compneuro-cunningham-yu-motivation",
    course: "computational-neuroscience-foundations",
    title: "Is the trial-averaging motivation for dimensionality reduction stated in Cunningham and Yu?",
    severity: "low",
    question:
      "Does their review state that dimensionality reduction is motivated by the limits of trial averaging, in those terms?",
    claim:
      "Only the bibliographic record was fetched. The claim is a standard motivation and is attributed to the review, but the review's own framing was not read.",
    stakes:
      "Low, same class as the Dayan and Abbott entry: a standard idea attributed to a specific source without the source having been read.",
    needs: ["The review's introduction, with its stated motivation quoted"],
    where: ["Nature Neuroscience, Cunningham and Yu 2014"],
  },
  {
    key: "climate-preindustrial-baseline-years",
    course: "computational-climate-tools-foundations",
    title: "Which years define the pre-industrial baseline for assessment purposes?",
    severity: "medium",
    question:
      "What reference period does the assessment literature actually mean by relative to pre-industrial levels? The course states the period is earlier than any of the dataset baselines it names (GISTEMP, HadCRUT5) but deliberately prints NO years.",
    claim:
      "The body defining it publishes on ipcc.ch, which returned HTTP 403 to automated retrieval during authoring, and no other source reached in that pass states the definition in its own right. The lesson says so in the text rather than printing a number nobody checked.",
    stakes:
      "Medium, and it is the lesson's own point. The whole lesson is about incomplete statements of what a number is measured against, so a course that quoted an unchecked baseline while teaching that would be refuting itself.",
    needs: [
      "The assessment report's own statement of the reference period, read from the primary document, with the section quoted",
      "Then name the years beside the GISTEMP and HadCRUT5 baselines, where the point lands hardest",
    ],
    where: ["The assessment report itself, not a summary", "Any agency page that states the period in its own right"],
  },
  {
    key: "climate-enso-contribution-magnitude",
    course: "computational-climate-tools-foundations",
    title: "How large is the ENSO contribution to global mean surface temperature?",
    severity: "low",
    question:
      "What is a sourced estimate of how much El Nino or La Nina shifts global mean surface temperature for a year or two, ideally separating the two sides?",
    claim:
      "A draft said a few tenths of a degree. No primary source could be retrieved, so THE NUMBER WAS REMOVED from the lesson, the reveal, the vocabulary entry and two quiz questions rather than shipped unsourced. The lesson still teaches that ENSO moves the number without a change in forcing, which is the teachable part.",
    stakes:
      "Low as written, since nothing unsourced is on the page. Worth closing because the magnitude is what makes the trend-versus-wiggle lesson concrete.",
    needs: [
      "A published estimate of the ENSO contribution to global mean surface temperature, read from the paper or an agency page",
      "Foster and Rahmstorf on removing ENSO, solar and volcanic signals is the obvious first place to look",
    ],
    where: ["Environmental Research Letters", "NOAA or NASA agency pages stating the figure directly"],
  },
  {
    key: "climate-nasem-attribution-confidence-ranking",
    course: "computational-climate-tools-foundations",
    title: "What is the National Academies ranking of attribution confidence by event type?",
    severity: "medium",
    question:
      "What does the National Academies 2016 report print as its own summary of attribution confidence by event class? The course teaches that thermodynamic events give the shortest chain of reasoning and circulation-driven events the hardest, but does NOT print the report's ranking.",
    claim:
      "nationalacademies.org served only the catalogue summary; the report body containing the figure was not retrieved. The lesson uses the sourced thermodynamic-versus-circulation framing instead and says the ranking is absent.",
    stakes:
      "Medium. This is the single most useful thing the attribution lesson is currently missing, and it is exactly the kind of table a learner would want to check a news claim against.",
    needs: ["The report's summary table of attribution confidence by event type, with classes and confidence levels quoted as printed"],
    where: ["National Academies of Sciences, Engineering, and Medicine (2016), the report body"],
  },
  {
    key: "naacp-anti-lynching-without-ida-b-wells",
    course: "naacp-learned-to-win",
    title: "Why does the anti-lynching material never name Ida B. Wells?",
    severity: "high",
    question:
      "The course carries 61 references to lynching and 42 to the Dyer bill, and names Ida B. Wells ZERO times. Was that a deliberate scope decision, on the grounds that the course is about five NAACP careers rather than about the anti-lynching movement, or is it an omission? If deliberate, the course should say so; if not, it needs a lesson.",
    claim:
      "Verified by grep on 2026-09-07. The course teaches the campaign that Wells' investigative work made possible, including a whole section on the Dyer bill, without naming the person who did that work.",
    stakes:
      "HIGH, and higher here than it would be anywhere else in this catalog. This platform exists to teach who gets credit for work. A course about the NAACP's anti-lynching campaign that never names Wells reproduces, in its own structure, exactly the failure it teaches learners to spot. She is also on BAM's own she-did-the-work list, which makes the omission harder to defend as scope.",
    needs: [
      "A decision from BAM: scope statement, or a lesson",
      "If a lesson: Southern Horrors (1892) and A Red Record (1895) read as primary sources, plus her relationship to the NAACP's founding, which was real and contested",
      "Whether the founding-member question is settled enough to state plainly, since accounts differ on how she was treated at and after the founding",
    ],
    where: [
      "Southern Horrors and A Red Record, both out of copyright and reachable",
      "The course's own Dyer-bill section, which is where the gap is most visible",
    ],
  },
  {
    key: "songs-sung-slant-rhyme-forgiveness",
    course: "writing-poems-and-songs",
    title: "Is a sung slant rhyme really easier to get away with than a written one?",
    severity: "low",
    question:
      "Is there a peer-reviewed perception study comparing recognition of perfect versus slant rhyme in SUNG versus SPOKEN delivery? The course claims pitch, duration and the repeated melodic phrase cue the ear that a return happened, so a sung slant rhyme lands where a written one would not.",
    claim:
      "The lesson labels this as craft practice gathered from tradition, NOT a measured finding, and says so in the lesson body rather than in a footnote. Nothing was found while writing the course.",
    stakes:
      "Low. It is hedged where it appears. Worth settling because it is the kind of claim that hardens into fact through repetition in songwriting books.",
    needs: [
      "A perception study on rhyme recognition across sung and spoken delivery",
      "If none exists, that absence is itself worth recording so nobody searches twice",
    ],
    where: ["Music perception journals", "Psychology of music literature"],
  },
  {
    key: "songs-mis-stressing-attention-cost",
    course: "writing-poems-and-songs",
    title: "What is the measured cost of setting an unstressed syllable on a strong beat?",
    severity: "low",
    question:
      "Is there published text-setting research measuring a comprehension or recall cost when a lyric places an unstressed syllable on a strong beat? The course claims a listener hears the wrong pronunciation and spends attention repairing the word.",
    claim:
      "Hedged in the lesson as craft practice. NOTE: the two Music Theory Online articles this course cites are about FORM, not text setting, so they do not support this claim and are not offered as if they did.",
    stakes:
      "Low, and hedged. Worth settling because generative text-setting models exist and may already answer it.",
    needs: [
      "Generative textsetting literature, or work on prosodic alignment in sung text",
      "Any study measuring comprehension or recall against stress alignment",
    ],
    where: ["Music Theory Online", "Linguistics of text setting"],
  },
  {
    key: "songs-metro-poem-line-one-punctuation",
    course: "writing-poems-and-songs",
    title: "Colon or semicolon at the end of line one of In a Station of the Metro?",
    severity: "low",
    question:
      "Does the April 1913 printing in Poetry 2(1), page 6 end the first line with a colon or a semicolon? The University of Toronto's Representative Poetry Online gives a colon and records the original wide internal spacing; many modern reprints show a semicolon.",
    claim:
      "The course follows RPO and CITES RPO explicitly rather than asserting a bare text, so a reader can see which witness is being followed. A page image of the 1913 printing would settle it outright.",
    stakes:
      "Low for the argument, which is about the image doing the work rather than about punctuation. But the course quotes both lines, and a quotation should be right.",
    needs: ["A page image or facsimile of Poetry 2(1), April 1913, page 6"],
    where: ["Modernist Journals Project", "Poetry magazine archive"],
  },
  {
    key: "mesoamerica-arqueologia-mexicana-148-authorship",
    course: "precolumbian-mesoamerica",
    title: "Who wrote the Huei Tzompantli article in Arqueologia Mexicana 148?",
    severity: "medium",
    question:
      "SETTLED on 2026-08-30, and now waiting only on BAM reading the article. The authorship question is closed: Dialnet's full table of contents for Arqueologia Mexicana 25(148) lists fourteen dossier articles, and NO article by Matos Moctezuma and Lopez Lujan appears in the issue at all. Nothing sits at 60-67 either; that range straddles Chavez Balderas and Vazquez Vallin (58-63) and Mendoza (64-69). The only Huei Tzompantli de Tenochtitlan article is Matos Moctezuma, Barrera Rodriguez and Vazquez Vallin at 52-57. So the course entry was a transcription error on ONE article, not a citation of a different piece. What remains open is whether that article actually supports the lesson's specific claim, which needs the text, and the text is paywalled.",
    claim:
      "The bibliography USED to read \"Matos Moctezuma, E., & Lopez Lujan, L. (2017). El Huei Tzompantli de Tenochtitlan. Arqueologia Mexicana, 25(148), 60-67.\" BAM chose on 2026-08-30 to CUT it rather than correct it, so the entry is gone and the tzompantli sentence now cites INAH (2017) alone. RESTORE KIT, one line, once BAM has read the article and confirmed it supports the claim: \"- Matos Moctezuma, E., Barrera Rodriguez, R., & Vazquez Vallin, L. (2017). El Huei Tzompantli de Tenochtitlan. *Arqueologia Mexicana, 25*(148), 52-57.\" Verified independently by Dialnet (dialnet.unirioja.es/servlet/articulo?codigo=6227562, ISSN 0188-8218) and by the magazine's own citation block. Full text is print/digital only: \"Texto completo en la edicion impresa\", buy at tiendadigitales.raices.com.mx.",
    stakes:
      "Low now, and falling. The misattribution is gone, so nothing wrong is on the page. The cost of leaving it cut is that the tzompantli sentence rests on the INAH entry alone, which has its own open check below, so the best-evidenced claim in the lesson currently has the weakest citation in it. That is the argument for restoring once BAM confirms.",
    needs: [
      "DONE 2026-08-30: the issue 148 table of contents, with authors and pages (Dialnet)",
      "DONE 2026-08-30: no Matos Moctezuma and Lopez Lujan article exists in the issue; nothing is at 60-67",
      "OPEN: BAM to read the article and confirm it supports the excavation claim, then restore the corrected entry",
    ],
    where: [
      "dialnet.unirioja.es/ejemplar/474860, the full issue 148 table of contents",
      "tiendadigitales.raices.com.mx, to buy the issue (the text is not online)",
    ],
  },
  {
    key: "mesoamerica-inah-tzompantli-codice-citations",
    course: "precolumbian-mesoamerica",
    title: "Pin the 2017 INAH tzompantli source to an actual INAH document",
    severity: "medium",
    question:
      "Which INAH document is the course citing as the 2017 Programa de Arqueologia Urbana reporting on the Huei Tzompantli? Give the bulletin number or report title, its date, and a URL on inah.gob.mx. If the reporting the lessons rely on is actually the 2015 discovery bulletin or a later one, the entry's year should change to match.",
    claim:
      "The bibliography has \"Instituto Nacional de Antropologia e Historia. (2017). Huei Tzompantli de Tenochtitlan [excavation reporting, Programa de Arqueologia Urbana]. INAH.\" It describes an INAH communication rather than naming one, and no INAH item dated 2017 could be found during the 2026-08-30 bibliography pass: inah.gob.mx refuses automated requests, and a Wayback sweep of the bulletins for 2016 to 2018 surfaced only the 2015 discovery bulletin. Its sibling entry, the 2018 codex authentication, WAS resolved in that pass and now carries the INAH bulletin URL.",
    stakes:
      "Medium. This is the evidence behind what the lessons say about the scale of Mexica skull display, which is exactly the claim a sceptical reader will want to follow to its source. A source described but not named cannot be checked at all.",
    needs: [
      "The INAH bulletin number or report title, its date, and a URL",
      "Whether the excavation reporting the lessons rely on is dated 2017 at all, and the correct year if not",
      "The date you read it",
    ],
    where: [
      "inah.gob.mx boletines, opened in a browser",
      "The Programa de Arqueologia Urbana publications and the Proyecto Templo Mayor reports",
      "lugares.inah.gob.mx node 5907, INAH's own undated page for the Huei Tzompantli",
    ],
  },
  {
    key: "blind-nemeth-code-1951-or-1952",
    course: "blind-and-low-vision-america",
    lesson: "the-private-code-that-became-a-standard",
    title: "Was the Nemeth Code adopted in 1951 or 1952, and by what act?",
    severity: "medium",
    question:
      "The American Foundation for the Blind's obituary of Abraham Nemeth (AccessWorld, November 2013, by Deborah Kendrick) says the code has carried his name \"since its adoption in 1951\" and that he presented it one morning in 1951 and it was unanimously adopted that afternoon. Other accounts date the Nemeth Code to 1952, which appears to be when the American Printing House published it. Which body adopted it, on what date, and on what date was it published? Are these two different events or is one of the dates wrong?",
    claim:
      "The lesson prints AFB's 1951 adoption account, states in the body that other accounts give 1952 for publication by APH, says the two are probably describing different events, and says the course does not know which. A quiz question tests that this course prints the source it read and files the discrepancy rather than choosing.",
    stakes:
      "Medium. Nothing wrong is on the page: the lesson says openly that it does not know. But this course teaches that every date in it is checkable, and a code still in daily use in American mathematics classrooms should have a settled adoption date. The nfb.org interview with Nemeth (nfb.org/history-nemeth-code-interview-dr-abraham-nemeth) is the obvious place to settle it and returned a Cloudflare challenge to this pass.",
    needs: [
      "The date the Joint Uniform Braille Committee adopted the code, from its own minutes or proceedings",
      "The date and imprint of the American Printing House's first published edition",
      "Whether Nemeth's own account, in the NFB interview or elsewhere, gives one date or both",
    ],
    where: [
      "nfb.org/history-nemeth-code-interview-dr-abraham-nemeth, the NFB's interview with Nemeth (blocked to automated fetching)",
      "American Printing House for the Blind, publication records for the Nemeth Code",
      "Braille Authority of North America, for the Joint Uniform Braille Committee's records",
    ],
  },
  {
    key: "blind-lp-developed-for-talking-books",
    course: "blind-and-low-vision-america",
    lesson: "who-is-allowed-to-make-a-copy",
    title: "Was the long-playing record developed for talking books?",
    severity: "medium",
    question:
      "It is widely said that the long-playing record was worked out for the Talking Books programme in the early 1930s, more than a decade before the commercial LP. The Library of Congress's own NLS history establishes that by 1933 AFB had a durable record cut at 150 grooves to the inch running at 33 and a third revolutions per minute, giving thirty minutes a side, with a 60,000-word book on eight or nine double-faced twelve-inch discs. It does NOT establish that the commercial LP descended from that work. Did it?",
    claim:
      "The lesson prints the speed, the groove pitch, the disc count and the date, all from the Library of Congress history, and then says in terms that the course does not assert the causal claim because the source it read establishes the facts and not the causation.",
    stakes:
      "Medium, and the upside is real. If it holds up, \"the format the music industry built itself on in 1948 was worked out for blind readers in the 1930s\" is both true and the single best line available to this course. If it does not, cutting it costs nothing, because the copyright-exception story in the same lesson is just as good. What must not happen is the sentence appearing without the evidence.",
    needs: [
      "Whether Rubery's The Untold Story of the Talking Book (Harvard University Press, 2016) traces a line from the AFB disc to the commercial LP, with page numbers",
      "AFB's own institutional records on the development of the talking-book disc and any contact with commercial record manufacturers",
      "Whether Columbia's 1948 LP development cites or draws on the earlier talking-book work in any documented way",
    ],
    where: [
      "Rubery, M. (2016). The untold story of the talking book. Harvard University Press",
      "American Foundation for the Blind institutional archives, talking-book development records",
      "Library of Congress, NLS history, https://www.loc.gov/nls/about/organization/history/",
    ],
  },
  {
    key: "blind-mainstreaming-and-braille-instruction",
    course: "blind-and-low-vision-america",
    lesson: "the-residential-school-and-the-curriculum",
    title: "Did mainstreaming cause the decline in braille instruction?",
    severity: "medium",
    question:
      "Braille literacy advocates connect the least-restrictive-environment mandate of the 1975 Education for All Handicapped Children Act, and the dispersal of blind students into local districts, directly to a decline in braille instruction, on the argument that a district serving one blind child has no braille teacher and no braille-reading peers. Is there a published study establishing that causal link, as opposed to the correlation? And separately, what does the American Printing House Annual Registry actually measure when it reports a student's reading medium?",
    claim:
      "The lesson states the argument, names who makes it, says explicitly that this is an empirical claim about causation that the authoring pass could not settle, and does not assert it. The course also prints NO braille literacy percentage anywhere, because the commonly quoted \"ten per cent of blind children\" figure turns on whether the registry counts primary reading medium or braille ability at all.",
    stakes:
      "Medium. Nothing wrong is on the page. But this is the single most repeated claim in braille advocacy and a course that teaches the history of the code will be asked about it. Getting it right also means settling what the registry measures, because the ambiguity in that measurement is the reason both sides of the braille-versus-audio argument can quote the same number.",
    needs: [
      "A published study, with citation, establishing causation rather than correlation between placement and braille instruction",
      "The American Printing House Annual Registry methodology: what \"primary reading medium\" records and who is in the counted population",
      "Whether the National Federation of the Blind's 2009 report The Braille Literacy Crisis in America gives a traceable citation chain for its ten per cent figure",
    ],
    where: [
      "American Printing House for the Blind, Annual Registry of Legally Blind Students, methodology documentation",
      "National Federation of the Blind (2009), The Braille Literacy Crisis in America",
      "Journal of Visual Impairment and Blindness, for placement and literacy outcome studies",
    ],
  },
  {
    key: "blind-campsie-full-text-not-read",
    course: "blind-and-low-vision-america",
    lesson: "the-story-that-was-made-up",
    title: "Read Campsie's Barbier article in full, and confirm what this course says about it",
    severity: "low",
    question:
      "Does the full text of Campsie, P. (2021), Charles Barbier: A hidden story, Disability Studies Quarterly 41(2), doi 10.18061/dsq.v41i2.7499, support the four findings as this course states them, and does it say what the course says about Pignier (1859) and Pierre Henri (1952)? Also: does it settle the widely repeated claim that the Paris school suppressed braille after Louis Braille's time, with a director banning it and books burned?",
    claim:
      "The lesson states the four findings and the two distorting accounts from the article's OWN abstract as indexed by the Directory of Open Access Journals, plus Judy Dixon's independent summary published by the American Council of the Blind. The bibliography says in terms that the full text was not retrievable in this pass, because dsq-sds.org served an automated reader a challenge page. The suppression and book-burning story is NOT taught, and the lesson says why.",
    stakes:
      "Low for accuracy and high for the course's own rule. Everything printed comes from the article's abstract or from a summary that quotes it, so the risk of misstatement is small. But this course tells learners that it reads what it cites, and one lesson currently rests on an abstract. Reading the article would either confirm the lesson or improve it, and it is the natural place to settle the suppression story that the lesson refuses to teach.",
    needs: [
      "The full text of the article, read, with confirmation of the four findings as stated",
      "Whether the article treats the post-Braille suppression and book-burning story, and what it concludes",
      "Whether Braille's own 1829 text acknowledges Barbier, and in what words, since this course prints no such quotation",
    ],
    where: [
      "Disability Studies Quarterly, https://dsq-sds.org/article/view/7499 (served a challenge page to automated fetching on 2026-08-30)",
      "Association Valentin Hauy museum, Paris, which holds the Barbier papers donated in 2001",
    ],
  },
  {
    key: "blind-device-credit-archival-work",
    course: "blind-and-low-vision-america",
    lesson: "a-method-for-checking-who-is-named",
    title: "Do the archival work on the device-credit cases this course deliberately did not narrate",
    severity: "medium",
    question:
      "For each of three cases, what do the patent, the acknowledgements, the institutional archive and the press coverage actually establish about the blind people involved? (1) The Optacon, credited to John Linvill and James Bliss: who did the tactile-reading training design, and is that person named anywhere but an acknowledgement? (2) The Perkins Brailler, designed by David Abraham: do the Perkins Archives show blind staff or students shaping key pressure, spacing, noise or reliability? (3) The IBM Screen Reader released in 1984: what was Jesse Wright's role, how did he describe himself, and did Jim Thatcher credit him in his own extensive published accounts?",
    claim:
      "The course teaches the METHOD (four records, and what each does and does not establish) and states plainly that it does not narrate these cases because the archival work was not done in this pass, on the ground that naming a case you have not checked is how a grievance becomes folklore. Nothing about any of the three devices is asserted anywhere in the course.",
    stakes:
      "Medium, and it is an opportunity rather than a risk. Nothing wrong is on the page. But Section 5 currently rests on two code cases and one counter-case, and the device cases are where the argument would be strongest if it holds. The IBM question matters most: if Thatcher himself credited Wright, this is a case of the PRESS dropping a name rather than a colleague doing it, which is a materially different and more interesting finding.",
    needs: [
      "For the Optacon: the 1966 patent, the training-design acknowledgements, and Telesensory or Stanford records naming the blind test subjects and trainers",
      "For the Perkins Brailler: Perkins Archives memos, minutes and correspondence from the 1941 prototype to the 1951 production run",
      "For IBM Screen Reader: IBM records and Jim Thatcher's own published accounts, to establish Jesse Wright's role and whether Thatcher credited him",
    ],
    where: [
      "Perkins School for the Blind Archives, Watertown, Massachusetts",
      "Stanford University archives and the Telesensory Systems corporate record",
      "Jim Thatcher's published writing on the history of screen readers, and IBM's own records",
    ],
  },
  // ── who-built-the-blood-bank (Charles Drew, private, no series code), filed 2026-09-18 with the course ──
  {
    key: "drew-red-cross-director",
    title: "Who directed the first American Red Cross blood bank (1941)?",
    course: "who-built-the-blood-bank",
    lesson: "four-claims-checked",
    quote: "The sources this course read do not say who held the director's post, so this course does not guess.",
    severity: "medium",
    claim:
      "Drew was Assistant Director of the first American Red Cross Blood Bank (Presbyterian Hospital, New York), per NLM's Brief chronology. The course corrects the popular 'first director' claim but does not name the director.",
    question: "Who held the director's post at the first American Red Cross blood bank in 1941, and what document says so?",
    stakes:
      "Naming the director would finish the correction of the 'first director' myth. A wrong name would start a new myth in the lesson written to retire one.",
    needs: ["The director's name and title, with the document that states it"],
    where: [
      "Charles R. Drew Papers, Moorland-Spingarn Research Center, Howard University",
      "Kendrick, Blood Program in World War II (U.S. Army Medical Department), listed on NLM's Further Resources page",
      "American Red Cross records of the 1941 pilot program",
    ],
  },
  {
    key: "drew-red-cross-appointment-month",
    title: "January or February 1941 for Drew's Red Cross appointment?",
    course: "who-built-the-blood-bank",
    lesson: "four-claims-checked",
    quote: "When this course is not quoting, it says early 1941.",
    severity: "low",
    claim:
      "NLM's Biographical overview places the appointment 'When the program ended in January 1941'; NLM's chapter and Brief chronology say February 1941. The course says 'early 1941'.",
    question: "In which month of 1941 was Drew appointed to the Red Cross pilot program?",
    stakes: "Low. The course already hedges honestly; a dated document would let it print the month.",
    needs: ["The date on the appointment letter, or the Red Cross or National Research Council record of it"],
    where: ["Charles R. Drew Papers (Moorland-Spingarn)", "NLM Profiles in Science item-level records for Drew"],
  },
  {
    key: "drew-1941-symposium-race-remark",
    title: "What was Drew answering with 'no distinction made concerning race' (June 1941)?",
    course: "who-built-the-blood-bank",
    lesson: "excluded-then-segregated",
    severity: "medium",
    claim:
      "The course teaches, from NLM and the Science History Institute, that the Red Cross pilot of early 1941 excluded Black donors. It does not print or rely on the symposium remark.",
    question:
      "In the transcript of Drew's comments at the American Human Serum Association symposium of 2 to 3 June 1941 (NLM 101584649X64), he says 'there is no distinction made concerning race' in answer to a question the transcript does not record. Was that about donors, or about pooling plasma regardless of donor race?",
    stakes: "If it was about donors, the timing of the exclusion in New York needs refining in the lesson.",
    needs: ["The full symposium proceedings, including the question put to Drew"],
    where: ["NLM 101584649X64 and its source volume", "American Human Serum Association symposium proceedings, June 1941"],
  },
  {
    key: "drew-barcelona-service-date",
    title: "Founding date and donor count of the Barcelona blood transfusion service",
    course: "who-built-the-blood-bank",
    lesson: "before-drew",
    severity: "low",
    claim:
      "The course prints only '1936' and 'over 9,000 liters', from Drew's dissertation p. 86, whose typescript gives the founding day as 'August 119, 1936' (a typing error) and a donor figure too faint to read with confidence. No day and no donor count are printed.",
    question: "On what date was the Barcelona Blood Transfusion Service founded, and how many donors did it have?",
    stakes: "Low. Nothing wrong is printed; the numbers are simply withheld.",
    needs: ["The founding date and donor figure from a primary account"],
    where: ["Durán Jordà, 'The Barcelona blood-transfusion service', The Lancet, 1939 (cited in the bibliography of Drew 1944, NLM 101584649X9)"],
  },
  {
    key: "drew-presbyterian-nurse-surname",
    title: "Stoddart or Stoddard? The nurse at the 1939 Presbyterian blood bank",
    course: "who-built-the-blood-bank",
    lesson: "banked-blood",
    severity: "low",
    claim:
      "The full-time nurse at the 1939 Presbyterian bank is typed 'Helen Stoddart' in Banked Blood's staff list (p. 211) and 'Stoddard' in its acknowledgements (p. ii). The course prints both.",
    question: "How did the nurse spell her surname?",
    stakes: "Low, but it is a named person the course credits, and crediting her correctly is the course's point.",
    needs: ["The spelling in a Presbyterian Hospital or Columbia nursing record"],
    where: ["Presbyterian Hospital (New York) nursing records", "Columbia University archives"],
  },
  // ── golf-play-know-work, filed 2026-09-18 from a side finding while researching Freedom House ──
  {
    key: "golf-greensboro-six-sentence",
    title: "Greensboro Six: 30 days, or 15?",
    course: "golf-play-know-work",
    lesson: "golf-the-courtroom",
    quote: "They were sentenced to **30 days in jail**, the **statutory maximum**.",
    severity: "medium",
    claim:
      "The lesson says the Greensboro Six, arrested for playing Gillespie Park on 7 December 1955, were sentenced to 30 days in jail, the statutory maximum, and a quiz explanation repeats it.",
    question:
      "What sentence did the Greensboro Six actually receive, and what was the statutory maximum? A research agent reported that UNC's DocSouth describes 15-day sentences. That report has NOT been checked.",
    stakes:
      "The lesson leans on the sentence being the maximum ('Not a fine. Not a warning. The maximum'). If it was 15 days, or if 30 was not the maximum, the rhetorical point is built on a wrong number, in a lesson that itself corrects other publications' errors about the same case.",
    needs: [
      "The sentence as recorded, with its source (court record, contemporary newspaper, or DocSouth's cited source)",
      "The statutory maximum for the trespass charge in North Carolina in 1955",
      "Whether the trial sentence differed from a later one on appeal, which could explain both figures",
    ],
    where: [
      "UNC Libraries DocSouth, its pages on the Greensboro golf case",
      "Greensboro Daily News and Greensboro Record, December 1955 and the trial dates",
      "The appellate record in the Greensboro Six case, if the sentences were reviewed",
    ],
  },
  // ── the-partner-and-the-prize (Denise Scott Brown), filed 2026-09-20 with the course ──
  {
    key: "dsb-pritzker-purpose-1991",
    title: "What did the Pritzker's stated purpose say in 1991?",
    course: "the-partner-and-the-prize",
    lesson: "what-a-prize-names",
    quote:
      "This course quotes the wording as it stands today and does not claim it is the wording that was in force in 1991, because it did not read the 1991 text.",
    severity: "medium",
    claim:
      "Lessons 3 and 13 quote the CURRENT purpose wording, \"To honor a living architect or architects whose built work demonstrates...\", labelled as current, and use the plural as evidence that the format permits more than one name.",
    question:
      "What was the verbatim wording of the prize's purpose statement in force in 1991, and did it then read \"architect or architects\"?",
    stakes:
      "The most load-bearing hedge in the course. Section 4 argues the 1991 refusal was not a format problem. If the 1991 wording was singular, that argument weakens and lesson 13 needs rewriting; if it was already plural, the hedge can go.",
    needs: ["The verbatim purpose sentence as published in or before 1991, with its source and date"],
    where: [
      "The Hyatt Foundation's printed materials for 1991",
      "An archived capture of pritzkerprize.com from the early web",
      "The prize's published monographs and annual ceremony programmes",
    ],
  },
  {
    key: "dsb-pritzker-since-2013",
    title: "Has any Pritzker jury since 2013 acted on the eligibility the letter affirms?",
    course: "the-partner-and-the-prize",
    lesson: "total-body-of-built-work",
    quote:
      "It did not check the years after 2013 for that purpose, and rather than guess, it files the question as an open one.",
    severity: "medium",
    claim:
      "Lesson 15 states the 2013 letter's offer of continued eligibility and says plainly that this course does not know what became of it.",
    question: "Has any Pritzker jury since 2013 awarded the prize to a partnership in a way that acts on that eligibility?",
    stakes: "A learner will ask. Leaving it open is honest; leaving it open forever is a gap.",
    needs: ["The laureate list read year by year from 2013 forward, with the answer stated either way"],
    where: ["pritzkerprize.com/laureates"],
  },
  {
    key: "dsb-vsba-firm-name-years",
    title: "In what years did the firm's name change?",
    course: "the-partner-and-the-prize",
    lesson: "three-words-for-one-person",
    quote:
      "This course does not print the years in which the firm's name changed, because the archive page that would settle them could not be opened.",
    severity: "low",
    claim:
      "The course says only that the name changed over time, and that The Cultural Landscape Foundation records the practice as formerly known as Venturi, Rauch and Scott Brown.",
    question: "In what years did the practice become Venturi, Rauch and Scott Brown, and then Venturi, Scott Brown and Associates?",
    stakes: "Low. Nothing in the argument depends on the dates; they would sharpen lesson 2.",
    needs: ["The two dates, from a record rather than a search summary"],
    where: [
      "The Architectural Archives of the University of Pennsylvania (the page returned 403 on 2026-09-18)",
      "The firm's own published chronology",
    ],
  },
  {
    key: "dsb-petition-laureate-signatories",
    title: "How many Pritzker laureates signed the 2013 petition?",
    course: "the-partner-and-the-prize",
    lesson: "the-2013-petition",
    quote: "A larger figure for laureate signatories circulates in search results; this course prints only the five it read, as of that April date.",
    severity: "low",
    claim:
      "Lesson 9 prints the five laureates Architectural Record named on 9 April 2013 and attaches that date to the figure.",
    question: "How many Pritzker laureates ultimately signed the 2013 petition, and who were they?",
    stakes: "Low, but it is the kind of number that gets repeated. A larger count seen only in a search snippet must not enter the lesson.",
    needs: ["A dated source naming each laureate signatory"],
    where: ["The petition's own signatory list", "Architectural Record's later coverage", "Architects' Journal coverage of the campaign"],
  },
  {
    key: "dsb-room-at-the-top-printed-text",
    title: "The \"nook\" garble in the reprint of \"Room at the Top?\"",
    course: "the-partner-and-the-prize",
    lesson: "the-information-sheet",
    quote: "In the reprint read for this course, the sentence continues \"the person who signed the article or the nook\".",
    severity: "low",
    claim: "The course quotes up to the unambiguous part, prints the garble openly, and says the word is almost certainly \"book\".",
    question: "What does the printed text read at that point, in the 1989 Smithsonian Institution Press edition or the 2009 AA Words Four reprint?",
    stakes: "Low, and the lesson uses the garble deliberately as a fidelity example. Settling it lets the lesson say what the text reads rather than what it probably reads.",
    needs: ["The sentence as printed, with page number and edition"],
    where: [
      "Berkeley and McQuaid (Eds.), Architecture: A Place for Women (1989), pp. 237-246",
      "AA Words Four: Having Words (2009), pp. 79-89",
    ],
  },
  {
    key: "dsb-aia-two-person-rule-date",
    title: "When did the AIA Gold Medal rule change to admit two individuals?",
    course: "the-partner-and-the-prize",
    lesson: "a-format-that-holds-two-names",
    severity: "low",
    claim:
      "The course prints the rule and no date for its adoption, matching the treatment in `the-name-on-the-door` lesson 22, because the AIA's page states the rule and not its history.",
    question: "When was the AIA Gold Medal's eligibility rule changed to admit two individuals?",
    stakes:
      "A date would show whether the two-person rule predated or followed the 2016 award, which is the difference between a format that was already open and one that opened.",
    needs: ["The adoption date, with the AIA document that records it"],
    where: ["AIA board resolutions", "AIA award programme histories and the institute's archives"],
  },
  // ── notes-made-by-mr-george-hunt, filed 2026-09-20 with the course ──
  {
    key: "hunt-kwakiutl-texts-title-page",
    title: "How is George Hunt's credit actually set in type on the Kwakiutl Texts title pages?",
    course: "notes-made-by-mr-george-hunt",
    lesson: "four-rungs-and-two-absences",
    quote:
      "Nobody in this course has read the printed title page.",
    severity: "high",
    claim:
      "Four catalogue records and the Bard curators state Hunt is named on the title pages as author or co-author. The course ATTRIBUTES this and never asserts it, and two quiz questions test the distinction.",
    question:
      "On the printed title pages of Kwakiutl Texts (1902-1905) and Kwakiutl Texts: Second Series (1906), is Hunt named, in the same size type as Boas or smaller, joined by a conjunction or set on a separate line?",
    stakes:
      "The TOP RUNG of the course credit ladder. If the page sets Hunt in smaller type, or omits him from the first series, lesson 2's count of author or co-author on three publications needs revising.",
    needs: [
      "The title pages of both series, read as printed",
    ],
    where: [
      "AMNH Digital Library, handles 2246/23 and 2246/22, downloaded in a BROWSER (the API refuses anonymous requests with HTTP 401; HathiTrust, BHL and Gallica returned 403; the first series is not on the Internet Archive)",
      "BAM's manual link list, task 308",
    ],
  },
  {
    key: "hunt-note-on-a-broken-promise",
    title: "Hunt's note accusing Boas of publishing a promised secret",
    course: "notes-made-by-mr-george-hunt",
    lesson: "who-decides-what-is-published",
    quote:
      "Columbia reports such a note, and what Hunt consented to have published is an open question.",
    severity: "medium",
    claim:
      "Columbia's 2023 post reports a note in which Hunt accuses Boas of publishing information he had promised not to make public. The post does not identify the page, and the course builds nothing on it.",
    question:
      "In which volume and on which page of the Hunt manuscripts does that note appear, and what does it say?",
    stakes:
      "It would be the only evidence in this record where the person being published objects in his own hand while both men were alive.",
    needs: [
      "The volume and page, and the wording as written",
    ],
    where: [
      "Columbia University Rare Book and Manuscript Library; ask RBML which volume",
    ],
  },
  {
    key: "hunt-1929-medal-letter",
    title: "The January 1929 letter about a medal",
    course: "notes-made-by-mr-george-hunt",
    lesson: "who-decides-what-is-published",
    severity: "low",
    claim:
      "Columbia's 2023 post quotes a January 1929 letter in which Hunt writes that he thinks Boas should get him a medal for these writings. The letter is at the APS and was not read for this course.",
    question:
      "What does the January 1929 letter say, in full, and what is its exact date?",
    stakes:
      "Low. It colours how Hunt saw his own standing, and the course reports it as Columbia's report rather than as his words.",
    needs: [
      "The letter itself, with its date and full sentence",
    ],
    where: [
      "American Philosophical Society, Hunt and Boas correspondence, indexed at over 1000 pages",
    ],
  },
  {
    key: "hunt-birth-and-death-dates",
    title: "1854 to 1933, or 1856 to 1931?",
    course: "notes-made-by-mr-george-hunt",
    lesson: "fort-rupert-and-a-record-that-varies",
    quote:
      "The American Philosophical Society gives 1856 to 1931.",
    severity: "medium",
    claim:
      "Bard and the Canadian Encyclopedia give 1854 to 1933; the American Philosophical Society gives 1856 to 1931. The course uses 1854-1933 and names the disagreement in the lesson.",
    question:
      "What years do the records give for George Hunt's birth and death?",
    stakes:
      "A course about a record that cannot spell a name twice the same way should be able to say when the man lived.",
    needs: [
      "A baptismal, census, Hudson's Bay Company post or vital record naming the year",
    ],
    where: [
      "British Columbia vital statistics",
      "Fort Rupert post records",
      "The APS authority record for the collection",
    ],
  },
  {
    key: "columbia-hunt-page-and-volume-count",
    title: "Nearly 8,000 pages in 14 volumes, or about 8,500 in thirty?",
    course: "notes-made-by-mr-george-hunt",
    lesson: "filed-as-boass-gift",
    quote:
      "Two pages from one university, two counts, two volume figures.",
    severity: "low",
    claim:
      "Columbia's RBML post says nearly 8,000 pages in 14 volumes; the same university's 2023 acquisitions list says about 8,500 pages in thirty volumes. The course prints both and teaches the disagreement.",
    question:
      "What do the finding aid's own figures say, and what is its call number?",
    stakes:
      "Low, and the lesson uses the disagreement deliberately. Settling it would let the course state one figure.",
    needs: [
      "The figure in the finding aid itself, and the call number",
    ],
    where: [
      "Columbia RBML finding aid, George Hunt Kwak'wala ethnographic manuscripts",
    ],
  },
  {
    key: "story-box-umista-dates",
    title: "When did The Story Box show at U'mista?",
    course: "notes-made-by-mr-george-hunt",
    lesson: "the-story-box",
    quote:
      "The dates of the Alert Bay showing are not settled by any source this course read.",
    severity: "low",
    claim:
      "The Bard exhibition page gives 14 February to 7 July 2019 for the New York showing and says the exhibition was also at the U'mista Cultural Centre, without dates. Two secondary records disagree about the Alert Bay run.",
    question:
      "What were the dates of The Story Box at the U'mista Cultural Centre in Alert Bay?",
    stakes:
      "Low. The course says plainly that its sources do not settle them.",
    needs: [
      "The U'mista Cultural Centre's own announcement of its run",
    ],
    where: [
      "U'mista Cultural Centre, Alert Bay",
      "The Bard Graduate Center exhibition archive",
    ],
  },
  {
    key: "hunt-600-pages-of-corrections-whereabouts",
    title: "Where are Hunt's 600 pages of corrections?",
    course: "notes-made-by-mr-george-hunt",
    lesson: "six-hundred-pages-of-corrections",
    quote:
      "Whether those six hundred pages were ever printed, and where they are now, is not established by anything read for this course.",
    severity: "medium",
    claim:
      "Bard states that by his death in 1933 Hunt had sent Boas more than 600 pages of corrections and emendations. Nothing fetched says where they are held or whether any were printed.",
    question:
      "Where are those pages now, and was any of that work ever published?",
    stakes:
      "The course's closing argument is that the correcting never stopped. Knowing whether the corrections were printed is the difference between a record that was fixed and one that was filed.",
    needs: [
      "The archival location, and whether the corrections have been or will be published",
    ],
    where: [
      "The Distributed Text project, Bard Graduate Center",
      "APS CNAIR",
      "Columbia RBML",
      "American Museum of Natural History",
    ],
  },
  {
    key: "hunt-1900-potlatching-case-record",
    title: "What did the 1900 court actually find?",
    course: "notes-made-by-mr-george-hunt",
    lesson: "the-book-as-evidence",
    quote:
      "It does not show what the court found decisive, because nobody in this course has read the court record.",
    severity: "low",
    claim:
      "Bard records that after Hunt's arrest for potlatching, Boas mailed a copy of the 1897 book to a colleague in Victoria to be entered in court, and that Hunt was acquitted. The course says the book was entered and an acquittal followed, never that the book saved him.",
    question:
      "What was the charge, and what reason did the court give for the acquittal?",
    stakes:
      "Low, and the lesson is built on the gap. A record would let the course say what the book did rather than what followed it.",
    needs: [
      "The court record, or a contemporary newspaper report naming the charge and the reason",
    ],
    where: [
      "British Columbia Archives, Victoria",
      "Victoria and Vancouver newspapers of 1900",
    ],
  },
  // ── who-may-teach (Emmy Noether), filed 2026-09-20 with the course ──
  {
    key: "noether-1918-paper-as-habilitation-thesis",
    title: "Was the 1918 paper Noether's habilitation thesis?",
    course: "who-may-teach",
    lesson: "the-paper-of-1918",
    quote:
      "None of the sources read for this course says it.",
    severity: "medium",
    claim:
      "Lesson 16 declines the widely repeated claim that the 1918 paper served as her habilitation work, and teaches the dated sequence instead: the paper presented by Klein on 26 July 1918, Einstein to Klein on 27 December 1918, the third application on 18 January 1919, and the trial lecture on 4 June 1919.",
    question:
      "What work was submitted with the January 1919 habilitation application?",
    stakes:
      "The brief's own outline states the link, so a course that silently drops it looks evasive and one that asserts it teaches an unsourced connection. Settling it either restores a good closing beat or confirms a correction worth publishing.",
    needs: [
      "A statement, from the habilitation file or a historian working from it, naming the work submitted with the January 1919 application",
    ],
    where: [
      "Tollmien's 1990 documentary article (its volume and pages are REPORTED only and appear nowhere in the course)",
      "The Goettingen university archive's habilitation file",
    ],
  },
  {
    key: "goettingen-catalogue-fee-words",
    title: "What did gratis, privatim and privatissime mean in the catalogue?",
    course: "who-may-teach",
    lesson: "how-to-read-a-catalogue-entry",
    quote:
      "This course does not tell you what those categories meant in detail, because none of the sources read for it defines the Goettingen fee words.",
    severity: "medium",
    claim:
      "The course teaches only what it can show: gratis appears on many professors' courses on the same pages, MacTutor renders it as no tuition, and one Noether entry reads privatim instead.",
    question:
      "What did the three fee categories mean in a German university course catalogue of the 1910s?",
    stakes:
      "The fourth correction in section 6 turns on the fee word not being a statement about the teacher's pay. The argument holds without definitions, but a documented definition would make section 3 teach the format rather than gesture at it.",
    needs: [
      "A contemporary definition of the three fee categories, with the source that defines them",
    ],
    where: [
      "The front matter of any volume in GDZ PPN654655340",
      "Prussian university regulations of the period",
      "A history of German university teaching practice",
    ],
  },
  {
    key: "noether-pay-1916-1919",
    title: "Was Noether paid anything for the teaching of 1916 to 1919?",
    course: "who-may-teach",
    lesson: "a-title-without-a-salary",
    quote:
      "What Noether was paid, if anything, for the six semesters of teaching between 1916 and 1919 is not settled by anything read for this course.",
    severity: "medium",
    claim:
      "The course refuses both the she-taught-for-free reading of gratis and any claim that she was paid, and says so twice.",
    question:
      "What, if anything, was Noether paid for the six semesters of teaching between 1916 and 1919?",
    stakes:
      "The popular version's most repeated single detail. A pay record would either confirm the substance of a claim whose usual evidence is wrong, or refute it outright.",
    needs: [
      "A university or ministry pay record covering Noether at Goettingen, 1916 to 1919",
      "Who received the fees for the one privatim entry",
    ],
    where: [
      "The Goettingen university archive, curator's accounts",
      "Tollmien's 1990 article",
    ],
  },
  {
    key: "prussian-ministry-change-1917-1919",
    title: "What changed at the ministry between 1917 and 1919?",
    course: "who-may-teach",
    lesson: "einstein-to-klein",
    quote:
      "What the sources read for this course do not contain is any document explaining what changed inside the ministry.",
    severity: "low",
    claim:
      "Lesson 12 states the refusal of 5 November 1917 and the statement of no objection of 8 May 1919, and declines to explain the reversal.",
    question:
      "What decision or change of policy lies behind the ministry's 1919 answer?",
    stakes:
      "The only causal question the course leaves entirely open, and a reader who wants a villain or a hero will fill it in themselves if nobody does.",
    needs: [
      "A ministry document, or a historian's account resting on one",
    ],
    where: [
      "Tollmien's 1990 article",
      "Prussian ministry of education files for 1918 to 1919",
    ],
  },
  {
    key: "goettingen-catalogue-1919-autumn-scan",
    title: "Confirm the autumn 1919 catalogue line against the page image",
    course: "who-may-teach",
    lesson: "her-own-name-in-the-catalogue",
    quote:
      "This one is Tollmien's transcription, not a reading of the page image: the scan for that volume was not opened for this course.",
    severity: "low",
    claim:
      "The course prints the autumn 1919 entry as Tollmien's transcription and marks its evidential level, because that volume's scan was not opened.",
    question:
      "What does the Herbstzwischensemester 1919 entry read, as printed on the page image?",
    stakes:
      "It is the one line in the course that shows the record correcting itself, and the only catalogue line not read on a scan. Section 3 has already shown Tollmien's transcriptions differing from the images in three places.",
    needs: [
      "The page image for the 1919 autumn volume, and the entry as printed",
    ],
    where: [
      "GDZ PPN654655340 for 1919/20 (its manifest returned HTTP 500 on 2026-09-18)",
      "The library reading room, or gdz@sub.uni-goettingen.de",
    ],
  },
  {
    key: "noether-1933-removal-document",
    title: "What document ended Noether's position in 1933?",
    course: "who-may-teach",
    lesson: "nineteen-thirty-three",
    quote:
      "It does not have the document that ended her position at Goettingen, and it does not quote one.",
    severity: "low",
    claim:
      "Lesson 18 gives the sequence (the civil-service law of 7 April 1933, then emigration in October 1933) as a sequence, and asserts no causal link.",
    question:
      "What document ended her position at Goettingen, and what does it say?",
    stakes:
      "The course's last section is deliberately thin. If the dismissal document exists and is quotable, the ending can rest on a document like the rest of the course.",
    needs: [
      "The dismissal document, or a historian quoting it",
    ],
    where: [
      "The Goettingen university archive",
      "Tollmien",
      "Published work on the 1933 dismissals",
    ],
  },
  {
    key: "goettingen-staff-indexes-1917-1919",
    title: "Do the other five staff indexes also omit her?",
    course: "who-may-teach",
    lesson: "the-index-where-the-name-is-not",
    quote:
      "Only the winter 1916/17 index was checked.",
    severity: "low",
    claim:
      "Lesson 10 states the omission for one semester only, the winter of 1916/17, and says so out loud.",
    question:
      "Do the staff indexes for the other five semesters carry a Noether entry?",
    stakes:
      "Six omissions are a pattern and one is an anecdote. It is also the cheapest check in this list: five page images, already digitised and free to read.",
    needs: [
      "The staff index pages for the five remaining semesters, and whether any carries a Noether entry",
    ],
    where: [
      "GDZ PPN654655340, the same series as the entries in section 3",
    ],
  },
  // ── what-the-citation-records (Pert, Robscheit-Robbins), filed 2026-09-20 ──
  {
    key: "citation-records-marx-1979-original",
    title: "Read the 1979 Science news item in print",
    course: "what-the-citation-records",
    lesson: "the-argument-in-print",
    quote:
      "Its text was read for this course in a reprint posted in 2014 on an interested site.",
    severity: "medium",
    claim:
      "The 1979 Science piece was read in a reprint posted on a site devoted to one of the people in the dispute. Every sentence Garfield quotes from it matches the reprint word for word, which is the corroboration the lesson rests on.",
    question:
      "Does the printed Science of 26 January 1979, page 341, match the reprint?",
    stakes:
      "Three claims rest on the reprint alone: the grant protocol, the juror's statement, and the refusal to attend the luncheon. If the reprint was edited where Garfield does not quote, those three move from verified to reported.",
    needs: [
      "The printed page, read against the reprint",
    ],
    where: [
      "A university library's Science holdings",
      "Interlibrary loan",
      "AAAS archive access",
    ],
  },
  {
    key: "citation-records-lasker-formal-cap",
    title: "Did the Lasker award carry a formal limit in 1978?",
    course: "what-the-citation-records",
    lesson: "caps-and-what-they-explain",
    quote:
      "If Garfield is right that the Lasker carried no formal limit, then nothing about the format required the 1978 award to stop at three.",
    severity: "medium",
    claim:
      "That the award had no formal limitation rests on one parenthesis in Garfield (1979). The Foundation's own rules for that period were not read, and the lesson is written conditionally for exactly that reason.",
    question:
      "What did the Lasker award rules say about the number of recipients in 1978?",
    stakes:
      "The 1934-against-1978 contrast is the point of the lesson. If the award did carry a limit, the contrast collapses and the lesson has to be rewritten.",
    needs: [
      "The award rules as they stood in 1978",
    ],
    where: [
      "The Lasker Foundation",
      "Its annual reports of the period",
    ],
  },
  {
    key: "citation-records-1934-committee-record",
    title: "Is there a released 1934 Nobel committee record?",
    course: "what-the-citation-records",
    lesson: "what-these-cases-do-not-prove",
    quote:
      "No released Nobel committee record for 1934 was found.",
    severity: "medium",
    claim:
      "The course asserts no motive for the 1934 committee. A nomination-archive query returned zero results even for the laureate, which means the query failed rather than that nothing exists.",
    question:
      "What does the released record for Physiology or Medicine 1934 contain?",
    stakes:
      "A released committee record could confirm or refute the format-cap reading of 1934. Until one is read, the course says only what the published documents say.",
    needs: [
      "A working search of the nomination archive for 1934",
      "Whatever the institute releases for prizes over fifty years old",
    ],
    where: [
      "nobelprize.org nomination archive (its search returns 200 with the wrong page when parameters are ignored)",
      "Karolinska Institutet archives",
    ],
  },
  {
    key: "citation-records-lasker-essay-date",
    title: "When were the Lasker winner essays written?",
    course: "what-the-citation-records",
    lesson: "the-1978-award-page-exercise",
    quote:
      "The page does not say when the essays themselves were written.",
    severity: "low",
    claim:
      "The award page carries unsigned essays on each winner. Page metadata shows a 2021 posting date, which dates the web page and not the text on it.",
    question:
      "When does the Foundation write its winner essays?",
    stakes:
      "If the essays are contemporaneous, the contradiction with the acceptance remarks belongs to the same moment; if not, it spans four decades. The lesson is valid either way, but the reading changes.",
    needs: [
      "The Foundation's statement of when its essays are written, or a printed 1978 programme carrying the same text",
    ],
    where: [
      "The Lasker Foundation archive",
      "The 1978 awards programme",
    ],
  },
  {
    key: "citation-records-corner-and-mcgrayne",
    title: "Two books read only as transcribed on a university page",
    course: "what-the-citation-records",
    lesson: "citation-speech-and-lecture",
    quote:
      "Those words are a transcription on a university page, not a book this course has read, and that is how they are used here.",
    severity: "low",
    claim:
      "Two books are quoted only as a university campus-history page transcribes them: one on the division of the prize money, one on the count and her rank. The count is independently re-derived in this course, so nothing depends on the transcription for that.",
    question:
      "Do the two books, at the cited pages, say what the transcription says?",
    stakes:
      "The prize-money sentence and the rank sentence depend on the transcription alone.",
    needs: [
      "The two books, at the cited pages",
    ],
    where: [
      "University libraries",
      "The University of Rochester's own holdings",
    ],
  },
  {
    key: "citation-records-robscheit-robbins-dates",
    title: "Her birth year and doctorate date",
    course: "what-the-citation-records",
    lesson: "what-these-cases-do-not-prove",
    quote:
      "The sources read for this course say almost nothing about Frieda Robscheit-Robbins beyond her work.",
    severity: "low",
    claim:
      "Sources give two birth years and two doctorate dates. NONE is printed in the course, because none is settled.",
    question:
      "What are her birth year and the date of her doctorate?",
    stakes:
      "A biography lesson cannot be written until the dates are settled. Until then the thinness is reported as the finding, which is what the course does.",
    needs: [
      "A birth record, and the university's own degree conferral record",
    ],
    where: [
      "University of Rochester registrar and archives",
      "German civil registration",
    ],
  },

  // ── whose-name-is-on-the-score (Zitkala-Sa), filed 2026-09-20 ──
  {
    key: "sun-dance-half-interest-assignment",
    title: "Where is the 1913 assignment of an undivided half interest?",
    course: "whose-name-is-on-the-score",
    lesson: "an-undivided-half-interest",
    quote:
      "Nobody working on this course has seen the document.",
    severity: "high",
    claim:
      "It is known ONLY from one scholar, who reports it was notarized in Uintah County about a month after the premiere and never recorded with the Copyright Office. The lesson refuses to state its date, its terms, or what rights it created.",
    question:
      "Where is that instrument, and what does it say?",
    stakes:
      "It is the single document that decides whether this is a story about an omission or a story about a refusal, and the whole course is built around not guessing which.",
    needs: [
      "The instrument itself, or a reproduction, with its date, parties and terms",
    ],
    where: [
      "The Hanson papers, Brigham Young University",
      "Uintah County notarial records, 1913",
    ],
  },
  {
    key: "sun-dance-which-score-names-her",
    title: "Which manuscript score carries her name?",
    course: "whose-name-is-on-the-score",
    lesson: "1935-1938-and-a-shaky-hand",
    quote:
      "Nobody working on this course has read the scores at Brigham Young University, so the course does not say which score carries which.",
    severity: "medium",
    claim:
      "A Library of Congress post says her name was left off the vocal score; a scholar transcribes a revised piano-vocal score whose first page names her in a collaboration line. The two statements are probably about different manuscripts, and the lesson prints both rather than choosing.",
    question:
      "Which surviving score carries her name, and which does not?",
    stakes:
      "The difference between a name removed and a name never added is the course's subject.",
    needs: [
      "A title page and act I first page from each surviving score, with shelfmarks",
    ],
    where: [
      "William F. Hanson papers and scores, Brigham Young University",
    ],
  },
  {
    key: "sun-dance-1912-registration-number",
    title: "The registration number on the 1912 application card",
    course: "whose-name-is-on-the-score",
    lesson: "four-cards-in-one-catalogue",
    quote:
      "The class is printed; the number is not.",
    severity: "medium",
    claim:
      "The entry stamp reads to two readers as a Class D number with a handwritten mark after it, and a search of the 1912 catalogue's OCR did not find the entry. NO number is printed anywhere in the course, including as a quiz distractor.",
    question:
      "What is the entry number for this work, as the Catalog of Copyright Entries or the Copyright Office index gives it?",
    stakes:
      "A wrong number in a course about a registration record would be the exact defect the course teaches learners to catch.",
    needs: [
      "The entry number from the catalogue or the office index",
    ],
    where: [
      "Catalog of Copyright Entries, Parts 1 and 3, 1912-1913",
      "Copyright Office records",
    ],
  },
  {
    key: "sun-dance-byu-transfer-and-renewal",
    title: "When was the copyright transferred, and was it renewed?",
    course: "whose-name-is-on-the-score",
    lesson: "what-a-correction-can-reach",
    severity: "medium",
    claim:
      "One scholar says he later assigned the copyright to the university, in a clause with no date and no terms, and the course repeats only that. Whether the 1912 registration was renewed in its twenty-eighth year was not searched.",
    question:
      "When was the copyright transferred, on what terms, and was the registration ever renewed?",
    stakes:
      "Who holds a right, and for how long, is what the closing lesson is about.",
    needs: [
      "The transfer instrument or the university's acquisition record",
      "A renewal search for 1939 and 1940",
    ],
    where: [
      "Brigham Young University special collections",
      "Catalog of Copyright Entries, renewals",
    ],
  },
  {
    key: "sun-dance-smith-2001-pages",
    title: "Page numbers for the 2001 article",
    course: "whose-name-is-on-the-score",
    lesson: "four-cards-in-one-catalogue",
    severity: "low",
    claim:
      "Nine references in the course cite the article with its volume and no page range, because the republication actually read carries no pagination. The volume is confirmed twice.",
    question:
      "What are the first and last pages of the article in the printed volume?",
    stakes:
      "Nine references are incomplete until it is answered. A guessed page range would be worse than a missing one.",
    needs: [
      "The first and last page in the printed volume",
    ],
    where: [
      "Project MUSE",
      "A library holding the print run",
    ],
  },
  {
    key: "sun-dance-el-paso-herald-page",
    title: "Read the 1913 newspaper page image directly",
    course: "whose-name-is-on-the-score",
    lesson: "what-the-newspapers-said-in-1913",
    quote:
      "It is uncorrected machine transcription of a scanned newspaper page, not a reading of the page itself.",
    severity: "low",
    claim:
      "The 1913 notice was read as uncorrected machine transcription of a scanned page, not as the page itself. The transcription spells the collaborator's surname differently from the register, which is why the lesson distrusts the wording.",
    question:
      "What does the printed page of 27 December 1913 actually say?",
    stakes:
      "The lesson quotes a newspaper against a register. It should quote the page, not a machine's reading of it.",
    needs: [
      "The page image read directly, and the sentence transcribed from it",
    ],
    where: [
      "chroniclingamerica.loc.gov, the 27 December 1913 page image",
    ],
  },
  {
    key: "sun-dance-musical-america-headline",
    title: "The premiere headline, from the paper itself",
    course: "whose-name-is-on-the-score",
    lesson: "what-the-newspapers-said-in-1913",
    severity: "low",
    claim:
      "The headline is quoted only as one scholar quotes it, and the lesson attributes it to her quotation rather than to the paper. The issue itself was not seen.",
    question:
      "What did the premiere headline say, in the paper?",
    stakes:
      "Low. The lesson already attributes it correctly.",
    needs: [
      "The issue and page carrying the premiere coverage",
    ],
    where: [
      "Musical America, 1913 volumes",
    ],
  },
  // ── who-were-the-computers (the six ENIAC programmers), filed 2026-09-20 ──
  {
    key: "eniac-1946-caption-original",
    title: "Read an original 1946 caption from the Army's ENIAC publicity photographs",
    course: "who-were-the-computers",
    lesson: "the-document-that-would-settle-it",
    quote:
      "The claim is that the 1946 captions named the men and not the women. What would settle it is an original caption, read.",
    severity: "high",
    claim:
      "The course ATTRIBUTES to Kathy Kleiman, in every lesson that touches it, the claim that the 1946 captions named the men and not the women. It asserts it nowhere, which is the condition BAM approved the course on.",
    question:
      "Do the original 1946 captions name the men and not the women? Quote at least one caption verbatim, with its date.",
    stakes:
      "It is the claim the whole subject rests on. Closing it would move the course's central claim from attributed to documented. NOTE: one caption STRENGTHENS the claim and does not prove it, because the 1946 captions is a generalization over a set, and lesson 12 says so in those words.",
    needs: [
      "The verbatim wording of at least one original 1946 caption, its date, the photograph it accompanied, and whether it was an Army caption or a newspaper's",
    ],
    where: [
      "Hagley Museum and Library, Acc. 1825, the Sperry Rand v. Honeywell documents, boxes 9a and 382",
      "The US Army Research Laboratory technical library, behind the scans at ftp.arl.army.mil",
      "The Daily Pennsylvanian archive, 4 March 1947",
      "The New York Times of 15 February 1946",
    ],
  },
  {
    key: "eniac-demonstration-date",
    title: "Was the press demonstration on 14 or 15 February 1946?",
    course: "who-were-the-computers",
    lesson: "a-date-that-does-not-check-out",
    quote:
      "Outside a quotation it writes mid-February 1946.",
    severity: "medium",
    claim:
      "One source gives 15 February 1946; another gives Saturday, 14 February 1946. Checked against the calendar in this pass: 14 February was a Thursday and 15 a Friday, so the second source's day name conflicts with its own date. The course teaches the conflict and writes mid-February in its own voice.",
    question:
      "On what date was the ENIAC press demonstration held?",
    stakes:
      "A course about checking a record should be able to date the event at its centre.",
    needs: [
      "A dated document from the event itself, with the date on its face",
    ],
    where: [
      "The Moore School's invitation or programme",
      "The Army's press release",
      "A dated newspaper page reporting the demonstration",
    ],
  },
  {
    key: "eniac-six-selection",
    title: "Who chose the six, when, and on what basis?",
    course: "who-were-the-computers",
    lesson: "chosen-from-the-computers",
    quote:
      "Neither source names who chose, or on what basis.",
    severity: "medium",
    claim:
      "Two sources disagree: one says six were chosen from about 100 human computers, the other that five were randomly selected with a sixth added later. Neither names who chose. The course prints both and refuses the word randomly for want of the paper a procedure leaves.",
    question:
      "Who selected the six programmers, on what date, and by what method?",
    stakes:
      "Random selection and deliberate selection say opposite things about how the work was valued.",
    needs: [
      "A personnel record, memo or project file recording the selection",
    ],
    where: [
      "Moore School project files",
      "Ballistics Research Laboratory personnel records",
    ],
  },
  {
    key: "eniac-december-1945-operators",
    title: "Who configured the machine for the December 1945 run?",
    course: "who-were-the-computers",
    lesson: "the-first-problem",
    severity: "medium",
    claim:
      "One source's HEADLINE attributes the first program to the six; its sentences do not name the operators, so the course does not either. The course also prints no project name for that run, because the popular label appears in no source read.",
    question:
      "Who set up the machine for the 10 December 1945 run, and did that run have a project designation?",
    stakes:
      "It is the first real use of the machine, and the retelling assigns it to the six on the strength of a headline.",
    needs: [
      "An operating log, service record or report naming who configured the machine",
      "Whether the run carried a project designation",
    ],
    where: [
      "Los Alamos and Ballistics Research Laboratory records",
      "ENIAC service logs",
      "Moore School project files",
    ],
  },
  {
    key: "eniac-six-oral-histories",
    title: "Read the six programmers' own oral histories",
    course: "who-were-the-computers",
    lesson: "finding-them",
    quote:
      "This course does not quote the six. Their oral histories exist, and nobody building this course has read them.",
    severity: "medium",
    claim:
      "Every description of the six in this course comes from somebody else's account. Lesson 13 says so, and lesson 15 lists the oral histories as unread.",
    question:
      "What do the six say, in their own words, about the captions, the demonstration and the work?",
    stakes:
      "A course about who gets to speak in a record, assembled entirely from other people's descriptions, has the defect it is teaching about.",
    needs: [
      "The oral history transcripts or recordings, with their catalogue identifiers",
    ],
    where: [
      "Computer History Museum oral history collection",
      "IEEE History Center",
      "The ENIAC Programmers Project interviews",
    ],
  },
  {
    key: "eniac-models-remark-variants",
    title: "Document the retellings that move the museum episode",
    course: "who-were-the-computers",
    lesson: "the-models-remark",
    quote:
      "This course met those only in search results and did not fetch the pages, so it does not reproduce their details.",
    severity: "low",
    claim:
      "The course teaches the documented drift between the two tellings it fetched, and explicitly refuses to assert further drift from search snippets.",
    question:
      "What do the other retellings of the museum episode say, and where do they place it?",
    stakes:
      "Low. The lesson already shows drift with two fetched sources and declines to claim more.",
    needs: [
      "The fetched text of each retelling, with its publication, author and date",
    ],
    where: [
      "The summary met only as a snippet",
      "Other secondary retellings",
      "Kleiman's 2022 book, unread here",
    ],
  },
  {
    key: "eniac-moore-school-pay-comparison",
    title: "What were men in comparable posts paid?",
    course: "who-were-the-computers",
    lesson: "why-the-job-was-open",
    quote:
      "So this course prints no Moore School pay gap.",
    severity: "low",
    claim:
      "One source gives the computers about 1,620 dollars a year. No source read gives men's pay in comparable posts, so the course states the salary, prints no comparison, and says the gap is plausible and undocumented.",
    question:
      "What were men in comparable posts at the Moore School or the Ballistics Research Laboratory paid in the same years?",
    stakes:
      "Low. The honest sentence is already in the lesson.",
    needs: [
      "A payroll or personnel record showing comparable male salaries in the same years",
    ],
    where: [
      "Moore School personnel records",
      "Ballistics Research Laboratory payroll records",
    ],
  },
  {
    key: "eniac-documentary-producer-spelling",
    title: "John or Jon on the documentary's credits?",
    course: "who-were-the-computers",
    lesson: "instruments-of-a-correction",
    quote:
      "Other retellings spell the first of those Jon.",
    severity: "low",
    claim:
      "One source names the producer with one spelling and other retellings use another. The course prints the one its source uses and flags the variant, per its own rule about spelling a name the way the source you cite spells it.",
    question:
      "How is the producer's first name spelled on the film's own credits?",
    stakes:
      "Low, and it is the course's own rule applied to itself.",
    needs: [
      "The spelling on the film's credits",
    ],
    where: [
      "The documentary's end credits",
      "The ENIAC Programmers Project site",
    ],
  },
  // ── how-the-trades-work (journeyman orientation), filed 2026-09-20 with the course ──
  {
    key: "trades-indiana-nec-edition",
    title: "Which electrical code edition does Indiana actually enforce now?",
    course: "how-the-trades-work",
    lesson: "open-book-and-the-wrong-edition",
    quote:
      "One commercial site seen on 20 September 2026 described a pending Indiana adoption of a newer electrical edition; it was not on the Commission's own currently-in-effect table, so this course does not treat it as a fact.",
    severity: "high",
    claim:
      "The lesson teaches that the state rule adopts the 2008 edition, effective 26 August 2009, listed as currently in effect when read on 2026-09-20. One commercial site described a pending adoption of a newer edition; it was not on the commission's own currently-in-effect table, so the course does not treat it as a fact.",
    question:
      "Which edition of the electrical code is currently adopted in Indiana, and has a newer one been adopted since 2026-09-20?",
    stakes:
      "The single most load-bearing fact in section 7. If a newer edition is adopted, the lesson flips and a learner following it buys the wrong book for an open-book examination.",
    needs: [
      "The commission's currently-in-effect rules table, re-read, with the date",
    ],
    where: [
      "The Indiana fire prevention and building safety commission's rules pages",
    ],
  },
  {
    key: "trades-eti-wage-and-hours",
    title: "One sponsor's published wages and hours, which will move",
    course: "how-the-trades-work",
    lesson: "what-it-pays-and-what-it-costs",
    quote:
      "Those are one sponsor's published figures for one trade in one city on one date.",
    severity: "medium",
    claim:
      "An Indianapolis electrical apprenticeship sponsor publishes an apprentice starting wage, a completion minimum, 720 classroom hours and 8,000 on-the-job hours over five terms, and an associate degree at no cost beyond book fees. All read 2026-09-20 and printed with that date.",
    question:
      "What are the sponsor's current published wage and hour figures?",
    stakes:
      "These are a sponsor's own pages, accurate on the day and certain to move. A stale wage figure in a careers course is exactly the number a learner plans around.",
    needs: [
      "The current published figures, re-read, with the date",
    ],
    where: [
      "The Indianapolis electrical training sponsor's apprenticeship pages",
    ],
  },
  {
    key: "trades-indy-electrical-application-currency",
    title: "Is the city's electrical licence application current?",
    course: "how-the-trades-work",
    lesson: "no-state-electrical-licence",
    quote:
      "It also contains a board meeting calendar that ends in 2024.",
    severity: "medium",
    claim:
      "The board's application states that no state electrical licence exists, and sets out the experience requirement, references, a board appearance, and an examination at a 75 percent minimum. The course teaches the ordinance as current and the form as possibly behind it.",
    question:
      "What is the current application form, its date, its fees, and the examination vendor?",
    stakes:
      "The ordinance is current; the form may not be. Its own meeting calendar ends in 2024, which is the tell the lesson teaches.",
    needs: [
      "The current application form, its date, and the examination vendor",
    ],
    where: [
      "The Indianapolis board of electrical examiners, via the city's business and neighborhood services department",
    ],
  },
  {
    key: "trades-marion-county-exam-bulletin",
    title: "The county examination bulletin is four years old",
    course: "how-the-trades-work",
    lesson: "open-book-and-the-wrong-edition",
    quote:
      "from that bulletin dated 1 March 2022",
    severity: "medium",
    claim:
      "The examination fee, question counts, time limits, trade list and the open-book reference rules come from a candidate bulletin dated 1 March 2022, printed with that date.",
    question:
      "What does the current candidate information bulletin say, and when was it issued?",
    stakes:
      "The open-book reference rules are the most operationally useful content in section 7 and the most likely to have been revised.",
    needs: [
      "The current candidate information bulletin and its date",
    ],
    where: [
      "The examination vendor's Indiana candidate information bulletins",
    ],
  },
  {
    key: "trades-local-pre-apprenticeship-details",
    title: "The local pre-apprenticeship programme's own details",
    course: "how-the-trades-work",
    lesson: "college-pre-apprenticeship-and-readiness",
    severity: "low",
    claim:
      "The course prints NOTHING specific about the pre-apprenticeship programme BAM is in, because the event page returned 404 and the details were only reported. It teaches the federal definition and the quality-element questions instead.",
    question:
      "What are the programme's actual hours, length, credentials awarded, and does it hold a pre-apprenticeship designation?",
    stakes:
      "BAM is the primary source here, which is why nothing was printed from a secondary one.",
    needs: [
      "The programme's own description of its hours, length and credentials",
    ],
    where: [
      "BAM himself",
      "The John Boner Neighborhood Centers construction training programme",
    ],
  },
  {
    key: "trades-indiana-exam-vendors",
    title: "Which vendors administer which Indiana examinations?",
    course: "how-the-trades-work",
    lesson: "open-book-and-the-wrong-edition",
    severity: "low",
    claim:
      "The course names only the two vendors it verified and does not assert a third that appeared in search results only.",
    question:
      "Which examination vendors administer which trade examinations in Indiana and Marion County?",
    stakes:
      "Low. A learner is sent to the authority, which names its own vendor.",
    needs: [
      "The authorities' own vendor statements",
    ],
    where: [
      "The city board and the state commission's examination pages",
    ],
  },
  {
    key: "trades-national-union-programme-structures",
    title: "National union programme hours, which were not verified",
    course: "how-the-trades-work",
    lesson: "the-pipelines",
    severity: "low",
    claim:
      "National figures for the electrical, plumbing and carpentry programmes were UNVERIFIED (pages 404 or local-only), so nothing national is printed. One Indianapolis sponsor's figures are used and labelled as one sponsor's.",
    question:
      "What are the national programme structures and hour requirements for the main trade unions?",
    stakes:
      "Low, and the course is honest about the gap. National figures would let section 5 compare pipelines rather than describe one.",
    needs: [
      "Published national programme standards, with their dates",
    ],
    where: [
      "The national joint apprenticeship bodies for each trade",
    ],
  },
  {
    key: "trades-ivy-tech-construction-skills-url",
    title: "A citation that points at a site root",
    course: "how-the-trades-work",
    lesson: "college-pre-apprenticeship-and-readiness",
    severity: "low",
    claim:
      "A one-semester community college construction skills programme is described from research notes that recorded the content but not the canonical page, so the reference points at the site root rather than the page.",
    question:
      "What is the canonical page for that programme, and do its details still match?",
    stakes:
      "An APA entry a reader cannot follow to the page is a weak citation, and this course teaches citation discipline.",
    needs: [
      "The canonical programme page URL, and its current details",
    ],
    where: [
      "The college's construction skills programme pages",
    ],
  },
  // ── read-the-plan-and-the-code (H00), filed 2026-09-20 with the course ──
  {
    key: "indiana-residential-code-current-edition",
    title: "Is Indiana's residential adoption rule still current?",
    course: "read-the-plan-and-the-code",
    lesson: "the-edition-year-is-not-this-year",
    quote:
      "The state's own register returned an empty document on 2026-09-20, so this was read on a mirror.",
    severity: "high",
    claim:
      "The course teaches, verified 2026-09-20 on a university mirror of the administrative code, that the state rule adopts the 2018 residential code, first printing, and names the result the 2020 Indiana Residential Code. A reported 2025 readoption review of that article could not be confirmed, because the state's own register is a client-rendered application that returned an empty document on four attempts.",
    question:
      "Is that rule still the current one, and what became of the readoption review?",
    stakes:
      "The whole course teaches a learner to read the adoption rule for their own address. Its own worked example must not be stale, and this is the example.",
    needs: [
      "The rule as the state's own register publishes it, with the date read",
      "The disposition of the readoption review",
    ],
    where: [
      "The Indiana administrative code on the state register",
      "The fire prevention and building safety commission",
    ],
  },
  {
    key: "indiana-electrical-code-1-9",
    title: "Does a newer Indiana electrical adoption rule exist?",
    course: "read-the-plan-and-the-code",
    lesson: "the-edition-year-is-not-this-year",
    severity: "high",
    claim:
      "The course teaches that the newest unrepealed electrical rule adopts the 2008 edition, first printing. Search summaries described a newer rule adopting the 2023 edition as a 2026 Indiana Electrical Code; it could not be confirmed on the state's own register, so the course reports it as reported and makes the lag itself the teaching point.",
    question:
      "Does a newer electrical adoption rule exist, and which edition does it adopt?",
    stakes:
      "This is the course's sharpest example: the title year and the adopted edition year are different numbers, and neither is this year. If a newer rule exists, the example changes and a learner buys the wrong book.",
    needs: [
      "The current electrical adoption rule from the state's own register, with the date read",
    ],
    where: [
      "The Indiana administrative code, article 17",
      "The fire prevention and building safety commission",
    ],
  },
  {
    key: "icc-nfpa-free-access-terms",
    title: "What do the publishers' free-access offerings actually permit?",
    course: "read-the-plan-and-the-code",
    lesson: "what-a-code-is-and-who-made-it-law",
    quote:
      "Every publisher URL failed on 2026-09-20.",
    severity: "medium",
    claim:
      "The course describes no publisher's free-access terms, because every publisher URL failed on 2026-09-20 (403, 404 or DNS). It tells the learner to read the terms they actually see and treat the course's paragraph as a lead.",
    question:
      "What do the two main model-code publishers' free-access offerings permit, in their own words?",
    stakes:
      "It decides how much of a code a learner may read without paying, which is the practical question behind the whole course.",
    needs: [
      "The terms as published, read from an account",
    ],
    where: [
      "The model code publishers' free-access pages, which need an account BAM would have to create",
    ],
  },
  {
    key: "adoption-rule-availability-by-state",
    title: "Do all states publish their adoption rule free?",
    course: "read-the-plan-and-the-code",
    lesson: "find-your-own-address",
    quote:
      "Only one state's rule was ever read.",
    severity: "medium",
    claim:
      "The course says outright that only one state's adoption rule was ever read, and on a mirror at that. It does not claim the method works everywhere.",
    question:
      "Do all fifty states publish their code adoption free and online, and where does the method break?",
    stakes:
      "The course's closing exercise sends a learner to their own state. If some states hide the adoption behind a paywall, the exercise needs a fallback.",
    needs: [
      "A survey of how several states publish their adoption, with URLs",
    ],
    where: [
      "State administrative codes and building commissions",
    ],
  },
  {
    key: "inspection-sequence-outside-one-county",
    title: "Is the inspection sequence the same elsewhere?",
    course: "read-the-plan-and-the-code",
    lesson: "the-permit-and-the-inspection-sequence",
    severity: "low",
    claim:
      "The inspection sequence is taught from one county's published list, named as one county's.",
    question:
      "How much does the published inspection sequence vary between jurisdictions, and what does an Indiana one look like?",
    stakes:
      "Low. The lesson already attributes it. Two or three more lists would let it teach the shape rather than one example.",
    needs: [
      "Two or three more published inspection lists, ideally one in Indiana",
    ],
    where: [
      "County and city building department pages",
    ],
  },
  // ── keeping-a-house (H02), filed 2026-09-20 with the course ──
  {
    key: "kah-epa-firm-locator-url",
    title: "Is the certified-firm lookup URL the right one?",
    course: "keeping-a-house",
    lesson: "where-to-stop",
    severity: "medium",
    claim:
      "The course prints the lookup address that appeared on the federal page it actually fetched. Two other candidate addresses surfaced in search.",
    question:
      "What is the authoritative address for finding a certified firm, as the agency itself publishes it?",
    stakes:
      "It is the ONE lookup the course tells a learner to run. An address that has moved sends someone to nothing, or worse, to a lookalike.",
    needs: [
      "The agency's own current link to its certified-firm locator",
    ],
    where: [
      "The federal lead programme pages",
    ],
  },
  {
    key: "kah-radon-chart-vintage",
    title: "How old is the radon risk chart?",
    course: "keeping-a-house",
    lesson: "radon-the-number",
    severity: "medium",
    claim:
      "The risk comparison prints its figures with their denominators and their source years. The document's cover date and the publications list disagree about when it was issued, and the chart's underlying data is older than both.",
    question:
      "What is the current edition of that guide, and are the comparison figures still the agency's?",
    stakes:
      "A risk chart is the most quotable thing in the course, and stale comparison deaths would be quoted onward.",
    needs: [
      "The current edition and its date",
      "Whether the comparison figures have been updated",
    ],
    where: [
      "The federal radon publications list",
    ],
  },
  {
    key: "kah-state-licensing-and-adoption",
    title: "Only one state's rule was read",
    course: "keeping-a-house",
    lesson: "where-to-stop",
    severity: "medium",
    claim:
      "The course states, in its own text, that only one state's adoption rule was read, and it names no trade as licensed in any named place.",
    question:
      "How do licensing and permit thresholds differ by state for the work this course sends people away from?",
    stakes:
      "The course's whole decision rule is what an amateur may do, and that line is drawn by a state and a city, not federally.",
    needs: [
      "Several states' licensing and permit rules, with sources",
    ],
    where: [
      "State licensing boards and city building departments",
    ],
  },
  {
    key: "kah-asbestos-use-dates",
    title: "No asbestos date range is printed",
    course: "keeping-a-house",
    lesson: "before-1978",
    severity: "medium",
    claim:
      "No federal date range for asbestos use was verified, so the course gives NONE and teaches condition rather than vintage.",
    question:
      "What date range does the federal record support for asbestos in home building materials?",
    stakes:
      "A vintage rule of thumb is what people actually use. Teaching condition instead is safer but leaves a question every learner asks.",
    needs: [
      "A federal source stating the period",
    ],
    where: [
      "The federal asbestos programme pages",
    ],
  },
  {
    key: "kah-hud-rehab-guide",
    title: "A federal rehabilitation guide that would not load",
    course: "keeping-a-house",
    lesson: "what-this-course-refuses",
    severity: "low",
    claim:
      "Nine volumes of a federal rehabilitation guide are REPORTED and nothing in the course cites them: the index and all four volume PDFs returned an empty body.",
    question:
      "Are those volumes still published, and what do they cover?",
    stakes:
      "Low. They would strengthen the decisions half if they exist in a readable form.",
    needs: [
      "The volumes themselves, or confirmation that they are withdrawn",
    ],
    where: [
      "The federal housing research publication library",
    ],
  },
  {
    key: "kah-healthy-housing-manual",
    title: "A public-domain manual whose PDF refused",
    course: "keeping-a-house",
    lesson: "what-fails-and-the-early-signs",
    severity: "low",
    claim:
      "A public-domain federal healthy-housing manual was confirmed by catalogue record but its PDF returned 403, so no content from it is cited.",
    question:
      "What does that manual contain that this course should carry?",
    stakes:
      "Low, and the course stands without it.",
    needs: [
      "A readable copy of the manual",
    ],
    where: [
      "The federal health agency's publication catalogue",
    ],
  },
  {
    key: "kah-cpsc-5098-date",
    title: "A publication cited with no date",
    course: "keeping-a-house",
    lesson: "water-is-the-master-variable",
    severity: "low",
    claim:
      "One federal leaflet is cited as undated, because the number in its footer is a printing code rather than a stated date.",
    question:
      "What is the publication date of that leaflet?",
    stakes:
      "Low, and the citation is honest as it stands.",
    needs: [
      "The publication date as the agency states it",
    ],
    where: [
      "The federal consumer safety publications list",
    ],
  },
  {
    key: "kah-745-86-recordkeeping",
    title: "A recordkeeping rule cited only through a cross-reference",
    course: "keeping-a-house",
    lesson: "where-to-stop",
    severity: "low",
    claim:
      "The recordkeeping requirement is reached only through another section's cross-reference; its own text was not read, so no retention period is stated.",
    question:
      "What does that recordkeeping section require, and for how long?",
    stakes:
      "Low. The course tells a learner to ask for records, not how long a firm must keep them.",
    needs: [
      "The text of that section",
    ],
    where: [
      "The Code of Federal Regulations",
    ],
  },
  // ── how-a-house-stands-up (H01), filed 2026-09-20 with the course ──
  {
    key: "house-plate-bearing-inference",
    title: "An inference the course labels as its own",
    course: "how-a-house-stands-up",
    lesson: "wood-and-why-it-moves",
    severity: "medium",
    claim:
      "One lesson reads a stud as bearing along the grain and its plate as bearing across it, drawn from the federal wood handbook's measured properties rather than stated by any source. The lesson says in its own text that this reading is the course's.",
    question:
      "Does a published source state the grain orientation of a stud against its plate in these terms?",
    stakes:
      "It is the only inference in the course, and it is labelled. If a source states it, the label comes off; if a source contradicts it, the lesson changes.",
    needs: [
      "A published statement of the load direction relative to grain for studs and plates",
    ],
    where: [
      "The Forest Products Laboratory wood handbook",
      "The Navy builder manuals",
    ],
  },
  {
    key: "house-navedtra-third-party-figures",
    title: "May the manuals' figures be reproduced?",
    course: "how-a-house-stands-up",
    lesson: "the-load-path-roof-to-soil",
    severity: "medium",
    claim:
      "No figure from any source is reproduced or described in detail, because the manuals carry a distribution statement permitting release but their pages may contain approved copyrighted material. The course teaches in prose instead.",
    question:
      "Do the manuals contain third-party copyrighted figures, and does the distribution statement cover reproducing them?",
    stakes:
      "It decides whether the course can show a drawing, which is what a structure course most wants, and whether the PDFs can be hosted under the new source-hosting rule.",
    needs: [
      "The manuals' own statement about copyrighted material within them",
    ],
    where: [
      "The issuing command's publication office",
      "The manuals' front matter",
    ],
  },
  {
    key: "house-navedtra-official-host",
    title: "The manuals were read on third-party hosts",
    course: "how-a-house-stands-up",
    lesson: "the-load-path-roof-to-soil",
    severity: "low",
    claim:
      "Both Navy manuals were fetched from third-party mirrors rather than an official host, and the citation says so.",
    question:
      "Where does the issuing command publish these manuals now?",
    stakes:
      "Low for the content, which carries a distribution statement, but a citation should point at the publisher.",
    needs: [
      "The official current location of each manual",
    ],
    where: [
      "The Navy's training publication catalogue",
    ],
  },
  {
    key: "house-apa-and-bia-reuse-terms",
    title: "Two trade bodies' documents, unused",
    course: "how-a-house-stands-up",
    lesson: "the-layers-on-the-outside",
    severity: "low",
    claim:
      "Two industry technical libraries were not cited, quoted or linked anywhere, because their reuse terms were never established. Brick veneer is taught only from federal sources.",
    question:
      "What do those trade bodies permit for their technical documents?",
    stakes:
      "Low. They would strengthen the cladding section, which currently rests on one manual and one federal guide.",
    needs: [
      "The reuse terms of each body's technical library",
    ],
    where: [
      "The wood panel association",
      "The brick industry association",
    ],
  },
  {
    key: "house-fema-p-2178",
    title: "A federal guide named in the brief but never fetched",
    course: "how-a-house-stands-up",
    lesson: "connections-and-what-weather-finds",
    severity: "low",
    claim:
      "A federal publication named in the brief as the source for the connections section was never fetched, so nothing rests on it and it is not cited. That section stands on a federal continuous-load-path guide and a federal code part instead.",
    question:
      "What does that publication say about connections and load paths in high-wind areas?",
    stakes:
      "Low, and the section stands without it.",
    needs: [
      "The publication itself",
    ],
    where: [
      "The federal emergency management agency's library",
    ],
  },
  {
    key: "house-indiana-under-floor-and-ventilation-minimums",
    title: "Dimensional minimums the course refuses to print",
    course: "how-a-house-stands-up",
    lesson: "ground-footing-foundation-and-floor",
    severity: "low",
    claim:
      "The course prints no crawl-space clearance, no attic ventilation fraction and no drainage-gap dimension, teaching the shape of each rule and sending the learner to the adoption rule instead. This check probably belongs to read-the-plan-and-the-code.",
    question:
      "What do those minimums say in a named jurisdiction's adopted code?",
    stakes:
      "Low by design: the refusal is the course's safety rule, not a gap.",
    needs: [
      "The relevant sections of a named jurisdiction's adopted residential code",
    ],
    where: [
      "The adopted code for the learner's own jurisdiction",
    ],
  },
  // ── soul-train-the-business, filed 2026-09-20 with the course. Every hedge printed in a lesson has one. ──
  {
    key: "jpc-ftc-court-discrepancy",
    title: "The 1977 opinion against the sponsor's account of the same case",
    course: "soul-train-the-business",
    lesson: "the-order-and-the-opinion",
    quote:
      "The course prints both and chooses neither.",
    severity: "high",
    claim:
      "The published opinion is a Seventh Circuit decision of 16 February 1977: no unilateral right to withdraw, the record too thin on abuse of discretion, enforcement stayed and the case remanded, with a later and less restrictive order against a competitor. The 2025 memoir says Ninth Circuit, sitting in Detroit, decided in the company's favour and required the competitor to carry the same warning, and dates first notice to a broadcast six days AFTER the opinion's date for execution of the consent agreement. The course prints both in a comparison table and chooses neither.",
    question:
      "Is the memoir describing a SECOND proceeding, or misremembering this one?",
    stakes:
      "This is the course's central document-versus-memory lesson. If a second proceeding exists, the lesson must say so rather than leaving a man's own account looking simply wrong.",
    needs: [
      "The commission's docket file",
      "Any other proceeding between the company and the commission",
      "The June 1975 network news rundown",
    ],
    where: [
      "Federal Trade Commission docket records",
      "Seventh Circuit records for 549 F.2d 35",
      "Broadcast archives",
    ],
  },
  {
    key: "soul-unlimited-ending",
    title: "Why the 1973 rival show ended",
    course: "soul-train-the-business",
    lesson: "why-it-ended-stays-open",
    quote:
      "The programme began on 10 March 1973, drew a trade-press objection in May, and stopped, and this course does not know why.",
    severity: "high",
    claim:
      "The programme began on 10 March 1973, drew a trade-press objection in May, and stopped. The reference work describing the ending cites a magazine issue that was NOT read; the memoir prefaces a boycott account with the words Rumor has it; a 2019 documentary account was not viewed.",
    question:
      "Why did the rival show end, and when was its last broadcast?",
    stakes:
      "It is the one part of the story the course deliberately leaves open, and BAM is looking for the issues that would close it.",
    needs: [
      "The 7 June 1973 magazine issue, read directly",
      "The June 1973 issues BAM is looking for",
      "A network schedule or trade listing giving a last broadcast date",
    ],
    where: [
      "Rolling Stone, 7 June 1973",
      "Jet, June 1973",
      "Broadcasting and Variety listings",
    ],
  },
  {
    key: "cobb-v-paramount-outcome",
    title: "Is the royalty suit still unresolved?",
    course: "soul-train-the-business",
    lesson: "the-voice-and-the-open-case",
    quote:
      "The outcome is unknown.",
    severity: "medium",
    claim:
      "The docket was read to an entry of 5 January 2026 with no termination shown, and lesson 22 states the case is unresolved and treats the claims as allegations.",
    question:
      "What is the current status of the case?",
    stakes:
      "The lesson asserts a live fact about a named person's open case. RE-RUN THIS BEFORE ANY PUBLIC RELEASE: an outcome can land at any time, and a course that calls a decided case unresolved is wrong about someone's life.",
    needs: [
      "A re-read of the federal docket",
    ],
    where: [
      "The federal court docket for the Northern District of Illinois",
    ],
  },
  {
    key: "jpc-first-trading-1969",
    title: "Two firsts, more than a year apart",
    course: "soul-train-the-business",
    lesson: "going-public-twice",
    quote:
      "A source that says first listed and a source that says first publicly traded may be describing two different days more than a year apart.",
    severity: "medium",
    claim:
      "The memoir dates a first public trading to 10 December 1969 and the exchange listing to January 1971; the contemporary sources corroborate only the 1971 listing. The memoir also names a newspaper article about the listing that was not read.",
    question:
      "Was there a public trading in 1969 distinct from the 1971 listing?",
    stakes:
      "It reconciles two rival first claims instead of forcing a choice between them, which is the course's method in miniature.",
    needs: [
      "The 1969 offering prospectus or a contemporaneous trade report",
      "The named newspaper article",
    ],
    where: [
      "Company filings",
      "Financial press of December 1969 and January 1971",
    ],
  },
  {
    key: "st-barter-terms",
    title: "Was the show sold to stations on barter terms?",
    course: "soul-train-the-business",
    lesson: "what-first-run-syndication-is",
    quote:
      "Whether Soul Train was sold to stations on barter terms is not established by any source read for this course.",
    severity: "medium",
    claim:
      "A reference work defines barter syndication, a 1974 trade item refers to compensation offered by the syndicator, and a 1972 item shows two advertisers holding a half-hour each. Consistent with barter, not proof of it.",
    question:
      "On what terms was the programme sold to stations?",
    stakes:
      "It decides who actually took the money in the arrangement the whole course is about.",
    needs: [
      "A station contract, a syndicator's rate card, or a trade report naming the terms",
    ],
    where: [
      "Broadcasting Yearbook 1972 to 1974",
      "Television/Radio Age",
      "Station files",
    ],
  },
  {
    key: "st-syndicator-succession",
    title: "One firm's name sits on both sides of the deal",
    course: "soul-train-the-business",
    lesson: "who-sold-the-time",
    quote:
      "Whether Media Affiliates was absorbed, replaced, or simply reported differently is not established by anything read for this course.",
    severity: "medium",
    claim:
      "A 1972 trade item names one syndicator; a 1973 listing names another firm, which is ALSO named elsewhere as the firm the sponsor's original advertising agency merged into.",
    question:
      "Was the first syndicator absorbed, replaced, or simply reported differently?",
    stakes:
      "If the same firm sat on both sides, the ownership story changes shape.",
    needs: [
      "A trade report of the change, or a corporate record",
    ],
    where: [
      "Trade press of 1972 and 1973",
      "State corporate records",
    ],
  },
  {
    key: "st-ad-inventory-split",
    title: "Two incompatible descriptions of the advertising split",
    course: "soul-train-the-business",
    lesson: "who-sold-the-time",
    quote:
      "These are not obviously the same deal, and no document read here reconciles them.",
    severity: "medium",
    claim:
      "A 1972 trade item describes the sponsor taking the full first half-hour with another advertiser in the second; the memoir describes three minutes each for the sponsor and the host to sell.",
    question:
      "How was the advertising inventory actually divided?",
    stakes:
      "It is the difference between a sponsor who bought a show and a sponsor who bought spots.",
    needs: [
      "The sponsorship contract, a rate card, or a dated trade report of either arrangement",
    ],
    where: [
      "Trade press of 1971 to 1974",
    ],
  },
  {
    key: "st-launch-market-list",
    title: "Seven launch markets or nine?",
    course: "soul-train-the-business",
    lesson: "october-2-1971",
    quote:
      "St. Louis is the one real disagreement. The course names the difference and does not resolve it.",
    severity: "low",
    claim:
      "Two sources give seven cities including San Francisco; the memoir gives nine including Oakland, St. Louis and Chicago. San Francisco and Oakland are one area and Chicago already had the show, so St. Louis is the one real disagreement.",
    question:
      "Did the show launch in St. Louis on 2 October 1971?",
    stakes:
      "Low, and the lesson names the difference rather than resolving it.",
    needs: [
      "A 1971 station line-up, or a St. Louis listing for 2 October 1971",
    ],
    where: [
      "Broadcasting Yearbook 1972",
      "St. Louis newspaper listings",
    ],
  },
  {
    key: "st-agency-name",
    title: "Whose name is in the agency's title?",
    course: "soul-train-the-business",
    lesson: "a-second-pilot-in-color",
    quote:
      "This course does not pick. It prints both and files the question.",
    severity: "low",
    claim:
      "One trade source names a three-partner firm; the memoir names a four-partner firm and gives a similar name as the account executive. A name that stands in the firm's title in one account is an employee in the other.",
    question:
      "What was the agency's name, and who handled the account?",
    stakes:
      "Low, and it is a neat example of how a name moves between roles in two tellings.",
    needs: [
      "A Chicago agency directory for 1969 to 1971",
    ],
    where: [
      "Standard Directory of Advertising Agencies",
    ],
  },
  {
    key: "jpc-1970-sales",
    title: "Two figures for one year's sales",
    course: "soul-train-the-business",
    lesson: "going-public-twice",
    quote:
      "Somebody's year is off by one, or somebody is measuring a different thing.",
    severity: "low",
    claim:
      "The memoir gives one figure for 1970 sales; a newspaper obituary gives another for the same year.",
    question:
      "What were the company's sales in fiscal 1970?",
    stakes:
      "Low. Somebody's year is off by one, or somebody is measuring a different thing.",
    needs: [
      "The company's own annual report for fiscal 1970 or 1971",
    ],
    where: [
      "Company filings",
    ],
  },
  {
    key: "jpc-afro-sheen-2000",
    title: "Which brands travelled in the 2000 divestiture?",
    course: "soul-train-the-business",
    lesson: "what-happened-to-the-brands",
    quote:
      "Whether Afro Sheen travelled with Ultra Sheen through the 2000 divestiture, and who owns Johnson Products now, are not settled by anything read for this course.",
    severity: "low",
    claim:
      "The course does not state which brands moved together in the divestiture, or who owns the company now.",
    question:
      "Which brands were included, and who holds them today?",
    stakes:
      "Low. The course says plainly that it does not know.",
    needs: [
      "The asset schedule, or the current trademark registrations",
    ],
    where: [
      "Competition authority filings",
      "Trademark registers",
    ],
  },
  {
    key: "jpc-pg-2003-route",
    title: "A corporate route that is reported, not documented",
    course: "soul-train-the-business",
    lesson: "what-happened-to-the-brands",
    quote:
      "This route is reported rather than documented here.",
    severity: "low",
    claim:
      "A later acquisition route is reported rather than documented here, and the table marks it as reported only.",
    question:
      "Did the business pass by that route, and when?",
    stakes:
      "Low, and the table already labels it.",
    needs: [
      "The acquirer's own filing or a contemporaneous report, fetched and read",
    ],
    where: [
      "Company filings and financial press of 2003",
    ],
  },
  {
    key: "soul-unlimited-producer",
    title: "Who was behind the production company?",
    course: "soul-train-the-business",
    lesson: "where-the-1973-sources-disagree",
    quote:
      "The course does not guess, and files the question.",
    severity: "low",
    claim:
      "Whether the production company was connected to the host is not established, and the course does not guess.",
    question:
      "Who owned and ran that production company?",
    stakes:
      "Low.",
    needs: [
      "A corporate record, or a 1973 credit listing",
    ],
    where: [
      "State corporate records",
      "1973 broadcast credits",
    ],
  },
  {
    key: "st-2008-price-and-date",
    title: "The 2008 sale's price and date",
    course: "soul-train-the-business",
    lesson: "the-2008-sale-and-the-library",
    quote:
      "The price was not disclosed.",
    severity: "low",
    claim:
      "The price was not disclosed in what was read, and a May 2008 date circulates that the course does not print as fact.",
    question:
      "What was the price, and on what date was the sale announced?",
    stakes:
      "Low, and the course uses the dated report it actually read.",
    needs: [
      "A filing by either party, or a dated announcement",
    ],
    where: [
      "Company filings",
      "Trade press of 2008",
    ],
  },
  {
    key: "st-magic-johnson-2016-stake",
    title: "Did the 2011 investor still hold a stake in 2016?",
    course: "soul-train-the-business",
    lesson: "an-investment-is-not-a-sale",
    quote:
      "Whether Magic Johnson still held a stake in 2016 is not established by anything read for this course.",
    severity: "low",
    claim:
      "The 2011 transaction was an investment in the parent company, not a sale of the show, which is the correction this lesson exists to make. Whether that investor still held a stake at the 2016 sale is not established.",
    question:
      "Who were all the selling parties in 2016?",
    stakes:
      "Low, and the lesson's correction stands either way.",
    needs: [
      "A parent-company ownership record, or a 2016 report naming every selling party",
    ],
    where: [
      "Company filings",
      "Trade press of 2016",
    ],
  },
  {
    key: "st-syndicator-earnings",
    title: "What the syndicators and the host earned",
    course: "soul-train-the-business",
    lesson: "who-else-got-paid",
    quote:
      "No source read for this course states what the syndicators earned on the programme.",
    severity: "low",
    claim:
      "No source read states what the syndicators earned on the programme, what the host earned from it, or what a named partner's share was worth.",
    question:
      "What did each party actually earn?",
    stakes:
      "Low in evidence, high in interest: it is the question the course's title asks.",
    needs: [
      "A company filing, a court exhibit, or a trade report",
    ],
    where: [
      "Company filings",
      "Court exhibits",
      "Trade press",
    ],
  },
  {
    key: "quincy-jones-cornelius-partnership",
    title: "What was that partnership?",
    course: "soul-train-the-business",
    lesson: "who-says-it-mattered",
    quote:
      "What that partnership was is not established by anything read for this course.",
    severity: "low",
    claim:
      "A partnership is referred to in secondary accounts and its nature is not established here.",
    question:
      "What was the venture, and what did it do?",
    stakes:
      "Low.",
    needs: [
      "A company record or a contemporaneous report naming the venture",
    ],
    where: [
      "State corporate records",
      "Trade press",
    ],
  },
  {
    key: "solar-records-founding",
    title: "A label's founding year and roster",
    course: "soul-train-the-business",
    lesson: "the-partner-the-label-and-the-club",
    quote:
      "This course does not state them.",
    severity: "low",
    claim:
      "The label's founding year and later roster are reported in secondary summaries rather than established, so the course does not state them.",
    question:
      "When was the label founded, and what was its roster?",
    stakes:
      "Low.",
    needs: [
      "A label discography or a contemporaneous trade report",
    ],
    where: [
      "Trade press",
      "Label discographies",
    ],
  },
  {
    key: "st-last-national-episode",
    title: "The last national broadcast date",
    course: "soul-train-the-business",
    lesson: "the-2008-sale-and-the-library",
    quote:
      "The course does not print it.",
    severity: "low",
    claim:
      "The course says the programme stayed on air until 2006, per a trade source. A specific last-episode date circulates and is reported only, so the course does not print it.",
    question:
      "What was the last national broadcast, and on what date?",
    stakes:
      "Low, and the course already states the year it can support.",
    needs: [
      "A station log or a trade listing for March 2006",
    ],
    where: [
      "Station logs",
      "Trade listings of 2006",
    ],
  },
  // ── who-the-rule-leaves-out, filed 2026-09-20 with the course ──
  {
    key: "bbc-credit-rule-document",
    title: "A document stating the BBC credit rule",
    course: "who-the-rule-leaves-out",
    lesson: "two-grades-of-paper",
    severity: "high",
    claim:
      "No lesson says the BBC had a written policy forbidding individual credit, because nobody has read one. The course says what the papers say: a 1963 engineering monograph that names no maker, a 1964 internal memo from a head of department who could not get names printed, and the woman's own statement that the BBC would not allow the royalty split. A published history's phrase standard policy is always attributed.",
    question:
      "Is there a BBC document that states the credit rule in its own words?",
    stakes:
      "It is the one claim the whole Derbyshire half would rest on if it were made, and the course is built around refusing to make it.",
    needs: [
      "A BBC file stating the practice, or a scholar quoting one with its reference",
      "The book page both scholars cite, which nobody in either pass has read",
    ],
    where: [
      "BBC Written Archives Centre, files R97/9/1 and R97/11/1-2",
      "Niebur, Special Sound, page 102",
    ],
  },
  {
    key: "payne-scott-own-letter-1950",
    title: "Her own reply, which the course never quotes",
    course: "who-the-rule-leaves-out",
    lesson: "what-the-file-records",
    severity: "high",
    claim:
      "The course quotes the CSIRO Chairman's 1950 letter from the archive's own transcript, and quotes him paraphrasing her. Her own reply has not been read, and the sentence plans/83 attributes to it appears nowhere in this course.",
    question:
      "What does her February 1950 reply actually say?",
    stakes:
      "plans/83 puts a famous sentence in her mouth that is not on the page anyone has read. Either the item confirms it or the catalogue has been repeating an unsourced quotation.",
    needs: [
      "The item itself, read or transcribed",
    ],
    where: [
      "National Archives of Australia, A8520, PH/PAY/002",
    ],
  },
  {
    key: "dr-who-1963-broadcast-credit",
    title: "What the 1963 broadcast and listing actually credited",
    course: "who-the-rule-leaves-out",
    lesson: "what-a-correction-can-reach",
    severity: "medium",
    claim:
      "The course asserts only the wording of a 1964 BBC information sheet. The broadcast credit and the printed listing of November 1963 were not read: the listings database refused every fetch.",
    question:
      "What did the 23 November 1963 broadcast and the printed listing credit?",
    stakes:
      "The course's correction argument turns on what was credited at the time versus what was credited later.",
    needs: [
      "The printed listing for that date, and the broadcast credit",
    ],
    where: [
      "BBC Genome",
      "Radio Times archives",
    ],
  },
  {
    key: "grainer-royalty-request",
    title: "The royalty offer, from anything but her account",
    course: "who-the-rule-leaves-out",
    lesson: "three-tellings-and-a-scene-nobody-saw",
    severity: "medium",
    claim:
      "The offer to share royalties is known only from her own 2000 interview and from retellings of it. No contract, collecting-society record, BBC memo or statement by the composer has been found in two research passes.",
    question:
      "Is there any record of the royalty offer other than her account?",
    stakes:
      "The lesson teaches how a claim drifts across four retellings. A contemporaneous record would either anchor the story or show the drift began at the source.",
    needs: [
      "A contract, a collecting-society record, a BBC memo, or a statement by the composer",
    ],
    where: [
      "BBC Written Archives",
      "PRS and MCPS records",
      "The composer's papers",
    ],
  },
  {
    key: "derbyshire-bbc-joining-date",
    title: "1960 or 1962?",
    course: "who-the-rule-leaves-out",
    lesson: "two-grades-of-paper",
    severity: "low",
    claim:
      "Both dates are true and the course says so: she joined the BBC in 1960 and the Radiophonic Workshop in 1962, per an obituary by a colleague and the university archive respectively.",
    question:
      "Do BBC personnel records confirm both dates?",
    stakes:
      "Low, and the apparent conflict is already resolved in the text.",
    needs: [
      "A personnel record giving both dates",
    ],
    where: [
      "BBC Written Archives Centre",
    ],
  },
  {
    key: "payne-scott-1951-status",
    title: "What ended her employment, and when",
    course: "who-the-rule-leaves-out",
    lesson: "not-a-stolen-byline",
    severity: "low",
    claim:
      "The course teaches the marriage bar from the Chairman's letter and does not narrate the end of her employment beyond what that file supports.",
    question:
      "What do the records say about the end of her CSIRO employment?",
    stakes:
      "Low. The course's claim is about the rule, not the departure.",
    needs: [
      "The employment file",
    ],
    where: [
      "National Archives of Australia",
    ],
  },
  {
    key: "payne-scott-security-file-reference",
    title: "A second file, referenced but unread",
    course: "who-the-rule-leaves-out",
    lesson: "what-the-file-records",
    severity: "low",
    claim:
      "A second archival reference is named in secondary accounts and has not been read, so only the dates it is said to cover are mentioned and nothing from its content is asserted.",
    question:
      "What does that file contain, and does it bear on the employment rule at all?",
    stakes:
      "Low, and the course deliberately does not stray into it.",
    needs: [
      "The file itself",
    ],
    where: [
      "National Archives of Australia",
    ],
  },
  // ── the-author-line-and-the-finding (Marthe Gautier), filed 2026-09-20 with the course ──
  {
    key: "gautier-2009-own-account",
    title: "Her own 2009 account, never read",
    course: "the-author-line-and-the-finding",
    lesson: "a-live-dispute",
    severity: "high",
    claim:
      "One side of a live dispute is currently represented in this course only through its opponent's description of it: her own 2009 journal article returned 403 in both research passes and has never been read. The course says so.",
    question:
      "What does her own account actually say?",
    stakes:
      "The course names the contesting party and states its case in its own words. It cannot do the same for her, which is a real asymmetry in a course about who gets to speak.",
    needs: [
      "The article itself, at the cited volume and pages",
    ],
    where: [
      "Medecine/Sciences 2009, 25(3), 311-315, PMID 19361398",
      "A university library, or interlibrary loan",
    ],
  },
  {
    key: "inserm-2014-opinion-refetch",
    title: "The opinion's own PDF is behind a bot challenge",
    course: "the-author-line-and-the-finding",
    lesson: "what-an-ethics-committee-did",
    severity: "medium",
    claim:
      "Every French sentence quoted from the 2014 ethics opinion comes from a transcription made in the earlier research pass: the PDF now serves an anti-bot challenge, which was deliberately not defeated. The document's identity, year, language, deposit date and open licence were confirmed first-hand through the repository's API, and the contesting party quotes four of the same sentences back in translation, which is a partial independent check.",
    question:
      "Do the quoted sentences match the opinion as published?",
    stakes:
      "It is the strongest document in the course, and the course currently quotes it at one remove.",
    needs: [
      "The PDF itself, or a library copy, read against the transcription",
    ],
    where: [
      "The Inserm repository record",
      "Inserm's own listing page",
    ],
  },
  {
    key: "gautier-turpin-letter-date",
    title: "A date that contradicts itself inside one document",
    course: "the-author-line-and-the-finding",
    lesson: "a-live-dispute",
    severity: "medium",
    claim:
      "The contesting party's own 2018 dossier dates a key letter to 27 October 1958 twice in its body text and to 17 October 1958 in an annex caption. The course prints the disagreement rather than choosing.",
    question:
      "What date does the letter itself bear?",
    stakes:
      "The letter is one of the contesting party's main exhibits, and its own file gives two dates for it.",
    needs: [
      "The letter itself, or a consistent statement of its date",
    ],
    where: [
      "The foundation's published annexes",
    ],
  },
  {
    key: "gautier-kennedy-prize-1962-record",
    title: "The 1962 prize record, never fetched",
    course: "the-author-line-and-the-finding",
    lesson: "the-honours-that-followed",
    severity: "medium",
    claim:
      "The 1962 prize is taught from secondary accounts; the awarding body's own citation has not been read, and one translated date in the file is ambiguous, so no date is printed.",
    question:
      "What does the awarding body's own record say, and on what date?",
    stakes:
      "It is one of the honours the course uses to show what recognition followed the paper.",
    needs: [
      "The awarding body's citation and date",
    ],
    where: [
      "The foundation that awarded it",
    ],
  },
  {
    key: "gautier-1959-printed-spelling",
    title: "The printed page behind the index record",
    course: "the-author-line-and-the-finding",
    lesson: "three-names-in-an-order",
    severity: "medium",
    claim:
      "The author order comes from index records; the printed 1959 page is behind a captcha and was not read. A printed-page error and an indexer's error are different failures with different meanings.",
    question:
      "How is the author line printed on the page itself?",
    stakes:
      "The whole first section reads an author line. It should read the printed one.",
    needs: [
      "The printed page, from the 1959 volume",
    ],
    where: [
      "Gallica, or a library holding the volume",
    ],
  },
  {
    key: "gautier-bordeaux-meeting-date",
    title: "Early 2014, but which month?",
    course: "the-author-line-and-the-finding",
    lesson: "a-live-dispute",
    severity: "low",
    claim:
      "The course says early 2014 because sources give January and February, and one party's sentence dates its own learning of the talk rather than the talk.",
    question:
      "On what date was that meeting held?",
    stakes:
      "Low, and the lesson already teaches why the sentence does not date the event.",
    needs: [
      "A dated record of the meeting",
    ],
    where: [
      "The learned society that held it",
      "Contemporary press",
    ],
  },
  {
    key: "lejeune-1969-allan-award-address",
    title: "A 1969 award address, not open access",
    course: "the-author-line-and-the-finding",
    lesson: "the-honours-that-followed",
    severity: "low",
    claim:
      "The 1969 award is verified from the index record with its date and place. The address itself is a scan that is not open access and was not read.",
    question:
      "What does the award address say about the 1959 work and who did it?",
    stakes:
      "Low, but it is a contemporaneous statement by one of the parties.",
    needs: [
      "The published address",
    ],
    where: [
      "The society's journal archive",
    ],
  },
  // ── the-mark-and-the-star (Judith Leyster), filed 2026-09-21 with the course ──
  {
    key: "leyster-times-31-may-1893",
    title: "The London newspaper report of the 1893 hearing",
    course: "the-mark-and-the-star",
    lesson: "may-1893-and-a-name-never-spoken",
    severity: "medium",
    claim:
      "Four lessons lean on the 1893 court hearing, and the newspaper report of it is paywalled and was never obtained. Two other weeklies of the same week may carry the same material and be easier to get.",
    question:
      "What did the contemporary report say the court heard, and who said it?",
    stakes:
      "The case is a third of the course, and it is currently reconstructed from the article and later accounts rather than from a report of the hearing.",
    needs: [
      "The newspaper report of 31 May 1893, or one of the two weeklies of 3 June 1893",
    ],
    where: [
      "The newspaper's own archive",
      "A library's 1893 periodicals",
    ],
  },
  {
    key: "leyster-crabbe-panel-identity",
    title: "Is the tampered panel the one a modern scholar calls a copy?",
    course: "the-mark-and-the-star",
    lesson: "the-twin-that-was-tampered-with",
    severity: "medium",
    claim:
      "Neither source says so. The course prints both descriptions side by side, a century apart, and says in the lesson why it will not join them.",
    question:
      "Are the 1890 Crabbe panel and the copy described in modern scholarship the same picture?",
    stakes:
      "Joining them would be the exact move the course teaches learners to catch, so it stays open until a document connects them.",
    needs: [
      "A provenance chain linking the 1890 sale to a picture now located",
    ],
    where: [
      "Sale records after 12 June 1890",
      "The modern catalogue raisonne",
    ],
  },
  {
    key: "leyster-crabbe-whereabouts",
    title: "Where the tampered panel went after 1890",
    course: "the-mark-and-the-star",
    lesson: "the-twin-that-was-tampered-with",
    severity: "medium",
    claim:
      "The article says its whereabouts after the June 1890 Paris sale were unknown to him, and nothing since has been read.",
    question:
      "Where did the panel go after the 1890 sale?",
    stakes:
      "It is what would settle the previous check.",
    needs: [
      "Sale and collection records after 1890",
    ],
    where: [
      "Paris sale records",
      "Provenance databases",
    ],
  },
  {
    key: "leyster-nga-self-portrait",
    title: "A museum record that would not load",
    course: "the-mark-and-the-star",
    lesson: "always-as-fr-hals",
    severity: "medium",
    claim:
      "A museum record and its sale note were verified in an earlier pass but failed to re-fetch twice during the build, so the course drops them entirely rather than cite a source a learner cannot open.",
    question:
      "What does the museum's record say, including its provenance note?",
    stakes:
      "It is a clean example of the course's own subject, currently absent because the page would not load.",
    needs: [
      "The museum's object record",
    ],
    where: [
      "The gallery's collection pages and open data",
    ],
  },
  {
    key: "leyster-1642-inventory-match",
    title: "Has the 1642 inventory entry been matched since?",
    course: "the-mark-and-the-star",
    lesson: "his-seven-pictures",
    severity: "low",
    claim:
      "The article discusses a 1642 inventory entry; whether anyone has matched it to a surviving picture since is not established here, and the reproduction is too coarse to judge details.",
    question:
      "Has that entry been identified with a known painting?",
    stakes:
      "Low. It would add one picture to a list the course already gives as his.",
    needs: [
      "Modern scholarship on the inventory",
    ],
    where: [
      "The catalogue raisonne",
      "Dutch archival scholarship",
    ],
  },
  {
    key: "leyster-mark-to-pound-1893",
    title: "The 1893 exchange rate",
    course: "the-mark-and-the-star",
    lesson: "may-1893-and-a-name-never-spoken",
    severity: "low",
    claim:
      "The price is given in Mark as the article gives it, and no conversion to sterling is printed, because the rate was not verified.",
    question:
      "What was the Mark to pound rate in 1893?",
    stakes:
      "Low, and the lesson works in the currency the document uses.",
    needs: [
      "A contemporary exchange rate",
    ],
    where: [
      "Financial histories of the period",
    ],
  },
  {
    key: "leyster-birth-year",
    title: "Three sources, three birth years",
    course: "the-mark-and-the-star",
    lesson: "a-mark-a-star-and-a-hand-that-varied",
    severity: "low",
    claim:
      "Three sources give three answers and no document was read, so the course prints none.",
    question:
      "What does the record say?",
    stakes:
      "Low. Nothing in the argument depends on it.",
    needs: [
      "A baptismal or civil record",
    ],
    where: [
      "Haarlem archives",
    ],
  },
  {
    key: "leyster-engerth-or-engert",
    title: "One collector, two spellings, one article",
    course: "the-mark-and-the-star",
    lesson: "his-seven-pictures",
    severity: "low",
    claim:
      "The article spells the Vienna collector one way in the main text and another in its addendum. The course prints both and settles neither.",
    question:
      "Which spelling is right?",
    stakes:
      "Low, and the disagreement is itself a small lesson in reading a printed source.",
    needs: [
      "A Vienna collection catalogue of the period",
    ],
    where: [
      "Viennese collection records",
    ],
  },
  {
    key: "leyster-transposed-plate",
    title: "Did the journal ever print an erratum?",
    course: "the-mark-and-the-star",
    lesson: "the-myth-and-the-correction-corrected",
    severity: "low",
    claim:
      "The article miscites its own plate: the text points to one page and the picture sits on another. No erratum has been looked for.",
    question:
      "Did a later issue correct it?",
    stakes:
      "Low, and the mistake is used in the course as an example of a founding document's own slip.",
    needs: [
      "Later issues of the same volume year",
    ],
    where: [
      "The journal's run",
    ],
  },
  // ── whose-names-the-payroll-kept (Central Pacific), filed 2026-09-21 with the course ──
  {
    key: "cprr-payroll-102-chinese-characters",
    title: "The Chinese characters on the 1865 sheet",
    course: "whose-names-the-payroll-kept",
    lesson: "a-form-that-cannot-hold-a-person",
    severity: "medium",
    claim:
      "About eleven brush characters sit in the signature area of Pay Roll No. 102. Only one, the character for received, could be read responsibly at the available resolution. The course teaches the rest as a limit and transcribes nothing.",
    question:
      "What do the characters say, and whose hand wrote them?",
    stakes:
      "On a page where every other mark is somebody else's hand, this is the one place the writing may be theirs. A reading would change a lesson, not a sentence.",
    needs: [
      "A higher-resolution image, and a reader of 19th-century Chinese business hands",
    ],
    where: [
      "California State Railroad Museum",
      "A Chinese manuscript specialist",
    ],
  },
  {
    key: "sacramento-reporter-bones-1870",
    title: "The 1870 newspaper behind the death toll",
    course: "whose-names-the-payroll-kept",
    lesson: "what-the-record-cannot-tell-you",
    severity: "medium",
    claim:
      "The famous death figure derives from a newspaper report of a weight of bones divided by two assumed constants. The newspaper itself was not obtained, and the course teaches the arithmetic rather than the total.",
    question:
      "What did the 1870 report actually say, and what did it count?",
    stakes:
      "It is the origin of every death number repeated since. A reading would change a lesson.",
    needs: [
      "The newspaper issue, read directly",
    ],
    where: [
      "California newspaper archives of 1870",
    ],
  },
  {
    key: "sisson-wallace-firm-location",
    title: "Sacramento house or San Francisco firm?",
    course: "whose-names-the-payroll-kept",
    lesson: "the-employer-explains-it-himself",
    severity: "medium",
    claim:
      "One account calls the labour-supplying firm a Sacramento supply house; Crocker, testifying in San Francisco, calls it a mercantile firm here. The course asserts neither city and quotes him.",
    question:
      "Where was the firm based?",
    stakes:
      "It bears on how the labour contracting actually worked and who was near it.",
    needs: [
      "A business directory, incorporation record or letterhead",
    ],
    where: [
      "California business directories of the 1860s",
    ],
  },
  {
    key: "cprr-payroll-102-deduction-column",
    title: "What the deduction column on the 1865 sheet records",
    course: "whose-names-the-payroll-kept",
    lesson: "a-form-that-cannot-hold-a-person",
    severity: "medium",
    claim:
      "The 1866 form prints its deduction heading outright; the 1865 sheet's equivalent column is unlabelled and illegible. Two candidate readings remain, and the testimony's account of per-gang fines makes them no longer equally idle.",
    question:
      "What does that column record?",
    stakes:
      "Board and fines are different stories about the same money.",
    needs: [
      "A clearer image of the column heading, or another sheet of the same printing",
    ],
    where: [
      "California State Railroad Museum",
      "Stanford's payroll series",
    ],
  },
  {
    key: "ogden-1919-three-names",
    title: "The 1919 identification of men in the ceremony photograph",
    course: "whose-names-the-payroll-kept",
    lesson: "the-photograph-and-what-it-shows",
    severity: "medium",
    claim:
      "A caption's claim that named Chinese workers were identified in 1919 is printed as the caption's claim and explicitly untraced.",
    question:
      "What is the source of that identification, and who made it?",
    stakes:
      "The photograph lesson exists to show what a picture cannot settle; an identification with a source behind it would change that.",
    needs: [
      "The 1919 source itself",
    ],
    where: [
      "Utah and Union Pacific archives",
    ],
  },
  {
    key: "cprr-payroll-scans-rights",
    title: "Can the two payroll scans be hosted?",
    course: "whose-names-the-payroll-kept",
    lesson: "a-form-that-cannot-hold-a-person",
    severity: "low",
    claim:
      "The 1865 and 1866 documents are out of copyright, but their SCANS are published by two repositories under rights statements nobody has read, so the course links rather than hosts.",
    question:
      "What do those two rights statements permit?",
    stakes:
      "It is the cheapest upgrade the course can get: the single most important document becomes hostable.",
    needs: [
      "The two repositories' rights statements",
    ],
    where: [
      "California Revealed",
      "Stanford Digital Repository",
    ],
  },
  {
    key: "sisson-wallace-and-co-partner",
    title: "Who was the and Co.?",
    course: "whose-names-the-payroll-kept",
    lesson: "the-employer-explains-it-himself",
    severity: "low",
    claim:
      "One modern author names a Crocker relative as the firm's silent partner. That claim is not in the testimony at any of the four pages checked, and it appears nowhere in the course.",
    question:
      "Who were the firm's partners?",
    stakes:
      "Low for the argument, but it is repeated widely.",
    needs: [
      "Partnership or incorporation records",
    ],
    where: [
      "California business records",
    ],
  },
  {
    key: "cprr-payroll-individual-occupations",
    title: "Do any sheets list individual occupations?",
    course: "whose-names-the-payroll-kept",
    lesson: "a-form-that-cannot-hold-a-person",
    severity: "low",
    claim:
      "A summary suggests some sheets list Chinese workers by individual occupation. The page that would confirm it returned 403, so the claim is unverified and, if true, would qualify the course's central finding.",
    question:
      "Do any of the surviving sheets record individual Chinese workers by occupation?",
    stakes:
      "It would narrow recorded only as a gang to recorded only as a gang on the sheets we have read.",
    needs: [
      "The remaining sheets of the series",
    ],
    where: [
      "Stanford's payroll series, MS 79",
    ],
  },
  {
    key: "chew-nameless-builders-page-refs",
    title: "Page references for the 409-sheet study",
    course: "whose-names-the-payroll-kept",
    lesson: "what-the-record-cannot-tell-you",
    severity: "low",
    claim:
      "The only person to have read all 409 surviving sheets is quoted through his own online rebuttal rather than his book, which was not obtained.",
    question:
      "What do the book's own pages say, and at which pages?",
    stakes:
      "Low: the course uses his method rather than his conclusions.",
    needs: [
      "The book, at its cited pages",
    ],
    where: [
      "A library copy",
    ],
  },
  {
    key: "cprr-1867-strike-length",
    title: "How long the 1867 strike lasted",
    course: "whose-names-the-payroll-kept",
    lesson: "the-employer-explains-it-himself",
    severity: "low",
    claim:
      "Crocker's own account makes it about a week; other accounts differ, and the course uses his words.",
    question:
      "How long did the strike last, and what ended it?",
    stakes:
      "Low, and the course quotes the employer against himself either way.",
    needs: [
      "Contemporary reports",
    ],
    where: [
      "California newspapers of June 1867",
    ],
  },
  {
    key: "cprr-payroll-102-pencil-lines",
    title: "The pencil marks on sheet 102",
    course: "whose-names-the-payroll-kept",
    lesson: "a-form-that-cannot-hold-a-person",
    severity: "low",
    claim:
      "Light pencil rulings and check marks appear beside some blocks and are not interpreted.",
    question:
      "Who made those marks, and when?",
    stakes:
      "Low, and nothing rests on them.",
    needs: [
      "A conservator's or archivist's reading",
    ],
    where: [
      "California State Railroad Museum",
    ],
  },
  // ── painted-in-court (Margaret Keane), filed 2026-09-21 with the course ──
  {
    key: "keane-memorandum-official-text",
    title: "Check every quotation against a court source",
    course: "painted-in-court",
    lesson: "what-a-correction-can-reach",
    severity: "high",
    claim:
      "About forty quotations carry this Tier 2 course, and all of them come from a commercial database's reproduction of the memorandum rather than from a court source. Every sentence was matched against that reproduction's own text, and three quoting defects were found and fixed before shipping, but the reproduction itself has not been checked against the court.",
    question:
      "Do the quoted sentences match the opinion as the court issued it?",
    stakes:
      "It is the deciding document of the whole course. Closing this also makes the text hostable as a federal work, which the reproduction is not.",
    needs: [
      "The opinion from a court source, read against the quotations",
    ],
    where: [
      "The Ninth Circuit's own records",
      "A law library's reporter volumes",
    ],
  },
  {
    key: "keane-trial-judge-identity",
    title: "Two documents name two different judges",
    course: "painted-in-court",
    lesson: "a-jury-decides-an-appeal-reviews",
    severity: "medium",
    claim:
      "The caption names one judge as presiding; two later accounts name a different judge as granting the directed verdict. The course states that it cannot resolve this.",
    question:
      "Which judge presided, and which granted the directed verdict?",
    stakes:
      "A course about reading a court record should be able to say who the judge was.",
    needs: [
      "The docket, or the trial record",
    ],
    where: [
      "The district court's docket",
    ],
  },
  {
    key: "keane-declaratory-and-malicious-prosecution",
    title: "Two claims named once and never resolved",
    course: "painted-in-court",
    lesson: "what-a-correction-can-reach",
    severity: "medium",
    claim:
      "The opening paragraph names a declaratory judgment claim and a malicious prosecution claim. Neither is resolved anywhere in the memorandum, and the course does not guess.",
    question:
      "What became of those two claims?",
    stakes:
      "If a declaratory judgment on authorship was entered, the course's central line, that no court in this record decided who painted the pictures, would need rewriting rather than amending.",
    needs: [
      "The judgment, or the docket entries for both claims",
    ],
    where: [
      "The district court's docket",
    ],
  },
  {
    key: "keane-jury-instructions",
    title: "The instructions the jury actually got",
    course: "painted-in-court",
    lesson: "the-scene-everybody-remembers",
    severity: "medium",
    claim:
      "A lesson hedges on what the jury was instructed, because the instructions have not been read in full.",
    question:
      "What did the instructions say on the questions this course discusses?",
    stakes:
      "The hedge is load-bearing: what a jury was asked decides what its verdict means.",
    needs: [
      "The jury instructions in full",
    ],
    where: [
      "The trial record",
    ],
  },
  {
    key: "keane-unpublished-citation-rule-today",
    title: "What the citation rules say now",
    course: "painted-in-court",
    lesson: "what-a-correction-can-reach",
    severity: "low",
    claim:
      "The course states only what the 1990 note says about itself, and asserts nothing about today's rules.",
    question:
      "What do the circuit's rules now say about citing unpublished dispositions?",
    stakes:
      "Low. The lesson's point is about 1990 and stands either way.",
    needs: [
      "The current rule",
    ],
    where: [
      "The Ninth Circuit's rules",
    ],
  },
  {
    key: "keane-1982-prior-proceeding",
    title: "The proceeding behind the malicious prosecution claim",
    course: "painted-in-court",
    lesson: "a-jury-decides-an-appeal-reviews",
    severity: "low",
    claim:
      "The claim rests on an earlier proceeding the memorandum does not describe.",
    question:
      "What was that earlier proceeding, and how did it end?",
    stakes:
      "Low, and the course does not rely on it.",
    needs: [
      "The earlier case's record",
    ],
    where: [
      "Court dockets of the period",
    ],
  },
  {
    key: "keane-bankruptcy-outcome",
    title: "What the 1987 bankruptcy decided",
    course: "painted-in-court",
    lesson: "what-a-correction-can-reach",
    severity: "low",
    claim:
      "One account reports a 1987 filing, attributed. Two retellings use the bankruptcy to explain where the money went, and the course asserts nothing about its outcome.",
    question:
      "What did the bankruptcy proceeding decide, and what happened to the judgment?",
    stakes:
      "Low for the course's argument, but it is the usual explanation offered for a judgment that was never collected.",
    needs: [
      "The bankruptcy docket",
    ],
    where: [
      "The bankruptcy court's records",
    ],
  },
  {
    key: "keane-death-date",
    title: "A date the obituary's read sentences do not give",
    course: "painted-in-court",
    lesson: "the-scene-everybody-remembers",
    severity: "low",
    claim:
      "Her age, cause of death and location are attributed to an obituary; the date appears only in search summaries, so the course does not print it.",
    question:
      "What is the date?",
    stakes:
      "Low, and nothing rests on it.",
    needs: [
      "An obituary or record giving the date",
    ],
    where: [
      "The newspaper's own archive",
    ],
  },
  // ── who-gets-nominated (Chien-Shiung Wu), filed 2026-09-21 with the course ──
  {
    key: "wu-proposed-cobalt-60-method",
    title: "Did she say she proposed the cobalt-60 method?",
    course: "who-gets-nominated",
    lesson: "what-the-record-does-not-show",
    severity: "high",
    claim:
      "Her own 1973 account is attributed to her as a later author quotes it, and never asserted. The course does not claim she proposed the method.",
    question:
      "Does her 1973 account state that she proposed the cobalt-60 method, and in what words?",
    stakes:
      "It is the document that answers the 1971 committee assessment and the physicist who disqualified himself on the same ground. Its answer changes three lessons.",
    needs: [
      "Her 1973 chapter, at its cited pages",
    ],
    where: [
      "Maglich (ed.), Adventures in Experimental Physics, Gamma Volume",
      "A university library",
    ],
  },
  {
    key: "nomination-count-66-vs-58",
    title: "The archive and the committee book give different totals",
    course: "who-gets-nominated",
    lesson: "the-archive-and-the-search-you-run-yourself",
    severity: "medium",
    claim:
      "The course prints both figures with their sources and labels the multi-nominee explanation a guess.",
    question:
      "Why do the archive's 1957 row count and the published committee figure differ?",
    stakes:
      "The course teaches a learner to count an archive themselves. It should be able to explain why two honest counts of the same year differ.",
    needs: [
      "The counting rule each source used",
    ],
    where: [
      "The nomination archive's own documentation",
      "The published history of the committee",
    ],
  },
  {
    key: "nobel-publication-deadline-rule",
    title: "Is there a rule that the work must predate the prize year?",
    course: "who-gets-nominated",
    lesson: "four-stages-and-which-one-failed",
    severity: "medium",
    claim:
      "A deadline rule is reported by one account and the statute behind it is never stated, so the course reports it as that account's and asserts no rule.",
    question:
      "Do the statutes contain such a rule, and in what words?",
    stakes:
      "It bears on whether the 1957 timing was a rule or a choice.",
    needs: [
      "The relevant statute text",
    ],
    where: [
      "The Nobel Foundation statutes",
    ],
  },
  {
    key: "kurti-sutton-note-publication",
    title: "Where did the Kurti and Sutton note appear?",
    course: "who-gets-nominated",
    lesson: "who-says-so",
    severity: "medium",
    claim:
      "The note is quoted only as a later author quotes it, and its outlet is unnamed in that source.",
    question:
      "In what publication and issue did the note appear?",
    stakes:
      "A citation that cannot be followed is a weak link in a course about following citations.",
    needs: [
      "The publication, date and page",
    ],
    where: [
      "The author who quotes it",
      "Physics correspondence of the period",
    ],
  },
  {
    key: "wu-nn-nominators",
    title: "Who filed the two anonymised nominations?",
    course: "who-gets-nominated",
    lesson: "the-archive-and-the-search-you-run-yourself",
    severity: "low",
    claim:
      "Two of the 23 records name no nominator. Two published sources name one person; the database names nobody, so the course names nobody.",
    question:
      "Who filed the two nominations the database records as anonymous?",
    stakes:
      "Low. The count stands either way.",
    needs: [
      "The archive's own record, or a documented identification",
    ],
    where: [
      "The nomination archive",
      "The published sources that name a nominator",
    ],
  },
  {
    key: "wu-institutional-firsts-years",
    title: "The years of her institutional firsts",
    course: "who-gets-nominated",
    lesson: "what-a-later-correction-repairs",
    severity: "low",
    claim:
      "A list of institutional firsts is attributed to one author and their years are not printed, because a guessed source URL returned 404 and no authoritative list was read.",
    question:
      "What are the dated institutional firsts, from the institutions themselves?",
    stakes:
      "Low, and the course prints none of them rather than guessing.",
    needs: [
      "An authoritative dated list",
    ],
    where: [
      "Columbia University",
      "The National Academy of Sciences",
      "The American Physical Society",
    ],
  },
  {
    key: "nas-memoir-nobel-absence",
    title: "Confirm a zero count from page images",
    course: "who-gets-nominated",
    lesson: "who-says-so",
    severity: "low",
    claim:
      "The course reports that a biographical memoir of her never mentions the prize, from a text extraction that is known to drop digits. The memoir's words are used and its numbers are not.",
    question:
      "Does the printed memoir mention the prize anywhere?",
    stakes:
      "Low, but it is an absence used as evidence, and an absence read from a damaged extraction deserves a page-image check.",
    needs: [
      "The memoir read from page images",
    ],
    where: [
      "The academy's biographical memoirs",
    ],
  },
  {
    key: "manure-355-iac-8-current-text",
    course: "manure-and-compost",
    lesson: "too-much-indiana-rules-and-the-river",
    quote:
      "These figures come from the Office of Indiana State Chemist's copy of the rule as readopted in 2018; check the current rule before relying on them",
    title:
      "355 IAC 8 setbacks and frozen-ground limits: is the 2018 OISC copy current?",
    severity: "medium",
    claim:
      "Lesson 16 teaches the 355 IAC 8 setbacks (500 ft from public water supply wells, 50 ft from surface water, sinkholes, wells and drainage inlets, 10 ft from property lines and roads) and the frozen-ground limits from the State Chemist's copy of the rule as readopted in 2018.",
    question:
      "Does the current official text of 355 IAC 8 (Indiana Administrative Code, as in force today) still carry the 8-1-2(b) 10 cubic yard / 4,000 gallon exemption, the 8-3-2 Table 1 setbacks and the 8-3-4 frozen-ground limits exactly as the 2018 OISC copy prints them?",
    stakes:
      "A gardener or small farmer could plan a pile or a spreading setback from figures that have since changed.",
    needs: [
      "The current official 355 IAC 8 text (or the IAC readoption notice) with section numbers",
      "Any change since 2018 to 8-1-2(b), 8-3-2 Table 1 or 8-3-4",
    ],
    where: [
      "iar.iga.in.gov (Indiana Register; JavaScript site, open it in a browser)",
      "https://www.oisc.purdue.edu/fertilizer/ (OISC rule copies)",
    ],
  },
  {
    key: "manure-purdue-county-educators-2026",
    course: "manure-and-compost",
    lesson: "find-your-extension-office",
    quote:
      "This course could not confirm whether every county keeps its own agriculture or horticulture educator after the change.",
    title:
      "Purdue Extension's 12 regions: does every county keep an ag or horticulture educator?",
    severity: "low",
    claim:
      "Lesson 17 says Purdue Extension announced on 18 June 2026 a move to 12 regions with a county-level 4-H presence, and that the course could not confirm whether every county keeps its own agriculture or horticulture educator, so the exercise accepts a regional educator.",
    question:
      "After Purdue Extension's 2026 restructuring, does each Indiana county office still have its own agriculture and natural resources or horticulture educator, or are those roles regional?",
    stakes:
      "Low. The exercise already accepts either answer, but the lesson could tell learners which to expect.",
    needs: [
      "A Purdue Extension page or announcement stating how ANR and horticulture educators are assigned after the change",
    ],
    where: [
      "https://extension.purdue.edu/about/transformation.html",
      "Purdue Extension county office pages",
    ],
  },
  {
    key: "manure-federal-rule-coverage",
    course: "manure-and-compost",
    lesson: "which-rule-applies-to-you",
    quote:
      "This course did not verify which growers each federal rule legally covers.",
    title: "Who 7 CFR 205 and 21 CFR 112 actually bind",
    severity: "medium",
    claim:
      "Lesson 21 teaches the organic rule (7 CFR 205.203) and FDA's produce safety rule (21 CFR part 112) as benchmarks, not as legal duties, because the course did not verify their coverage.",
    question:
      "Which growers does each rule legally bind: who must follow 7 CFR part 205 (certified organic operations, and the exemption for small operations under a sales threshold), and who is covered by 21 CFR part 112 (the coverage and exemption sections, including the small-farm and qualified-exemption thresholds)?",
    stakes:
      "A learner who sells at a market could misjudge whether a federal rule applies to them; the benchmark framing is safe but less useful than the actual coverage.",
    needs: [
      "The operative coverage and exemption sections with paragraph numbers, read from eCFR (7 CFR 205.100 and 205.101; 21 CFR 112.4 to 112.7)",
    ],
    where: [
      "https://www.ecfr.gov/ (title 7 part 205; title 21 part 112)",
    ],
  },
  {
    key: "manure-pounds-to-cubic-yards",
    course: "manure-and-compost",
    lesson: "which-rule-applies-to-you",
    quote:
      "Whether that is more than 10 cubic yards depends on how dense it is and what is mixed with it, which this course did not verify.",
    title:
      "Converting a horse's yearly manure to cubic yards for the 355 IAC 8 test",
    severity: "low",
    claim:
      "Lesson 21 works out 51 lb a day x 365 = 18,615 lb a year for a 1,000 lb sedentary horse (NRCS Table 4-14) but cannot say whether that passes Indiana's 10 cubic yard threshold, because manure density was not verified.",
    question:
      "What bulk density (pounds per cubic foot or per cubic yard) does an authoritative source give for horse manure, as excreted and with bedding, so the lesson can convert pounds to cubic yards?",
    stakes:
      "Low. The lesson tells learners to ask their extension office; a sourced density would let it answer the question it raises.",
    needs: [
      "A density figure with its source and locator (NRCS Part 651 ch. 4 or ch. 9, ASABE D384, or a land-grant manure guide)",
    ],
    where: [
      "NRCS Agricultural Waste Management Field Handbook, Part 651 (chapters 4 and 9)",
      "Purdue ABE-166-W and land-grant manure management guides",
    ],
  },
  {
    key: "manure-iowa-state-may-survive",
    course: "manure-and-compost",
    lesson: "dogs-cats-and-pigs",
    quote:
      "Some of the parasites found in these manures may survive and remain infectious for people",
    title:
      "Cat, dog and pig manure: confirm the parasite reason from a primary source",
    severity: "low",
    claim:
      "Lesson 5 quotes Iowa State Extension that parasites in cat, dog and pig manure 'may survive and remain infectious for people', and flags the hedge as the source's word.",
    question:
      "Which parasites, from a primary federal or peer-reviewed source, survive composting conditions in pig manure (as Toxoplasma and Toxocara are documented for cats and dogs by CDC), so the pig half of the claim rests on more than an extension page?",
    stakes:
      "Low. The advice is consistent across Iowa State, Purdue and the 2005 NRCS study; the pig reason is the thinnest part.",
    needs: [
      "A CDC, USDA or peer-reviewed source naming pig-manure parasites relevant to food gardens (for example Ascaris suum), with locator",
    ],
    where: [
      "CDC parasite pages",
      "USDA ARS or land-grant swine manure publications",
    ],
  },
  // ── Making String (FIBRE-00), filed 2026-10-08 for the hedges the verified draft writes ──────────
  {
    key: "string-nettle-milkweed-preparation",
    title: "How nettle and milkweed fibre were prepared",
    course: "making-string",
    lesson: "dogbane-yucca-basswood-sinew",
    quote: "A gap to state plainly: none of the sources read for this course describes how nettle or milkweed fibre was prepared.",
    severity: "low",
    question: "Does a public-domain or federal source describe, step by step, how nettle (Urtica) or milkweed (Asclepias) fibre is prepared for cord?",
    claim: "Lesson 6 names nettle and milkweed as fibre plants and says no source read for the course describes their preparation.",
    stakes: "Low. The course teaches dogbane, yucca, basswood and sinew from sources and declines to guess for these two.",
    needs: ["A Tier A source (US federal, or published 1930 or earlier) with the preparation steps and a page or section locator"],
    where: ["USDA NRCS plant guides for Urtica dioica and Asclepias species", "USFS Celebrating Wildflowers ethnobotany pages", "USDA fibre investigation reports of the 1890s to 1910s (Dodge; Dewey)"],
  },
  {
    key: "string-joining-new-fibre",
    title: "A source for adding fibre to a running strand",
    course: "making-string",
    lesson: "thigh-rolling-and-feeding-in",
    quote: "Neither source gives a step-by-step method for joining new fibre into a running strand, and no public-domain source found for this course does.",
    severity: "medium",
    question: "Does any public-domain or federal source give a step-by-step method for adding new fibre to a strand while twisting cord?",
    claim: "Lesson 8 teaches only the principle (keep each strand an even thickness as fibre is added) and says no public-domain source found gives a method.",
    stakes: "Medium for a how-to course: a learner making a long cord needs this step, and the course currently stops at the principle rather than invent one.",
    needs: ["The passage, with page or paragraph locator and its rights tier", "Whether it is written for plant fibre, sinew or both"],
    where: ["Earlier editions of the Army survival manual (FM 21-76, 1957 and 1970)", "Holmes, Prehistoric Textile Art, BAE 13th Annual Report (1896)", "Mason, The Origins of Invention (1895), beyond p. 240"],
  },
  {
    key: "string-ropewalk-machines",
    title: "What each Charlestown ropewalk machine did",
    course: "making-string",
    lesson: "the-ropewalk",
    quote: "The captions name the machines without describing the process step by step, so this course does not guess what each machine did beyond what its caption says.",
    severity: "low",
    question: "What did each machine named in the HAER MA-90-2 captions do in the rope-making process?",
    claim: "Lesson 12 names the machines from the HAER photo captions and goes no further.",
    stakes: "Low. Nothing false is said; the lesson is thinner than it could be.",
    needs: ["A federal or public-domain description of the Charlestown ropewalk process, with locator"],
    where: ["Boston National Historical Park historic resource studies of the Charlestown Navy Yard", "HAER MA-90-2 data pages and the related HAER and HABS records", "US Navy records on the ropewalk (NHHC)"],
  },
  {
    key: "string-dzudzuana-dispute-outcome",
    title: "How the Dzudzuana flax exchange came out",
    course: "making-string",
    lesson: "hohle-fels-and-dzudzuana",
    quote: "This course has not read that reply, or the full text of the comment, so it cannot tell you how the exchange came out.",
    severity: "medium",
    question: "What do Bergfjord et al.'s full comment and Kvavadze et al.'s reply (Science 328, 1634, 2010) argue, and has later work settled whether the Dzudzuana fibres are flax?",
    claim: "Lesson 15 teaches the 30,000-year-old flax claim as a dispute, from the original manuscript and the comment's abstract only.",
    stakes: "Medium. A dispute is taught; if one side has since prevailed, the lesson should say so.",
    needs: ["The full text of the comment and of the reply", "Any later peer-reviewed assessment of the identification"],
    where: ["Science 328(5986):1634, the technical comment and response", "Harvard DASH for an author manuscript of the reply", "Later reviews citing Kvavadze 2009"],
  },
  {
    key: "string-ohalo-lascaux-originals",
    title: "The original Ohalo II and Lascaux cord reports",
    course: "making-string",
    lesson: "what-survives",
    quote: "This course has not read those original reports.",
    severity: "low",
    question: "What ages and descriptions do the original reports give for the Ohalo II cordage and the Lascaux cord?",
    claim: "Lesson 16 mentions both finds as cited by the two papers it read, which give different Ohalo II ages, and repeats neither age.",
    stakes: "Low. No age is asserted.",
    needs: ["The original reports with page locators", "The dating method each used"],
    where: ["Nadel et al. on Ohalo II cordage (1994)", "Leroi-Gourhan on the Lascaux cord (1982)"],
  },
  {
    key: "string-polyester-rope",
    title: "A source on polyester rope",
    course: "making-string",
    lesson: "what-a-bought-rope-is-made-of",
    quote: "The sources read for this course do not describe polyester rope.",
    severity: "low",
    question: "Which federal source describes polyester (Dacron) fibre rope, its properties and its uses?",
    claim: "Lesson 17 lists the rope fibres its sources describe and says plainly that polyester is not among them.",
    stakes: "Low, but polyester is a common bought rope, so a learner reading labels will meet it.",
    needs: ["The passage and locator", "Its rights tier"],
    where: ["US Navy rate training manuals (Boatswain's Mate) approved for public release", "Later editions or changes of FM 5-125"],
  },
  // ── Crocheting (FIBRE-01), filed 2026-10-08 ──────────────────────────────────────────────────────
  {
    key: "crochet-weight-8",
    title: "The Craft Yarn Council's size 8",
    course: "crochet",
    lesson: "yarn-weights",
    quote: "The table read for this course had no size 8 column, so this course stops at 7.",
    severity: "low",
    question: "Has the Craft Yarn Council published its size 8 yarn category, and with what name, yarn description and hook range?",
    claim: "Lesson 3 teaches weights 0 to 7 and notes the council announced a size 8 with resources 'coming soon'.",
    stakes: "Low; the lesson says what it read and when.",
    needs: ["The published table row for size 8, with the date read"],
    where: ["craftyarncouncil.com/standards/yarn-weight-system"],
  },
  {
    key: "crochet-turning-chain-reason",
    title: "Why a row starts with a turning chain",
    course: "crochet",
    lesson: "rows-and-the-turning-chain",
    quote: "The passages quoted here record the habit without giving a reason.",
    severity: "low",
    question: "Does any period manual or open source explain why each row begins with a turning chain of a given length?",
    claim: "Lesson 10 teaches the turning chain from period manuals that give the habit but not the reason.",
    stakes: "Low. The habit is taught correctly.",
    needs: ["The explaining passage and its locator"],
    where: ["Dillmont, Encyclopedia of Needlework, crochet chapter", "The Priscilla Crochet Book (1908)", "Craft Yarn Council learn-to-crochet pages (Tier B)"],
  },
  {
    key: "crochet-magic-ring-source",
    title: "A source for the magic (adjustable) ring",
    course: "crochet",
    lesson: "joining-a-ring",
    quote: "If you meet a pattern that begins with a \"magic ring\" or an \"adjustable ring\", know that none of the sources this course was built from describes one.",
    severity: "medium",
    question: "Is there a reliable source, free to read, that describes the magic or adjustable ring step by step?",
    claim: "Lesson 11 teaches only the joined-chain ring and says no source it was built from describes the magic ring.",
    stakes: "Medium. Many modern patterns start with it, so a learner will meet it in their first pattern.",
    needs: ["The description and locator", "Its rights tier (link if Tier B)"],
    where: ["Craft Yarn Council how-to pages", "Land-grant extension 4-H crochet project books"],
  },
  {
    key: "crochet-flat-circle-geometry",
    title: "Why a flat circle needs a steady increase",
    course: "crochet",
    lesson: "the-flat-circle",
    quote: "None of the sources this course was built from explains the geometry of why a flat circle needs it, so this course does not offer an explanation either.",
    severity: "low",
    question: "Which open source explains, in terms a beginner can follow, why each round of a flat circle adds the same number of stitches?",
    claim: "Lesson 12 teaches the regular increase as a rule from the manuals and declines to explain the geometry.",
    stakes: "Low. The rule is taught correctly; only the reason is missing.",
    needs: ["The explaining passage and locator", "Its licence"],
    where: ["Henderson and Taimina's paper (already a course source), read in full", "Open-licence geometry or crochet-mathematics texts"],
  },
  {
    key: "crochet-blocking-source",
    title: "A source on blocking crochet",
    course: "crochet",
    lesson: "care-and-blocking",
    quote: "The knitted-coat pressing and Dillmont's lace pinning are real period methods, but one was written for knitting and the other for lace, and this course will not tell you either is right for your crochet.",
    severity: "medium",
    question: "Does a period or open source describe blocking or pressing finished crochet specifically?",
    claim: "Lesson 23 reports a knitting method and Dillmont's lace finishing, and declines to recommend either for crochet.",
    stakes: "Medium. Blocking is a standard finishing step that a learner will be told to do in patterns.",
    needs: ["The passage, written for crochet, with locator and rights tier"],
    where: ["The Priscilla Crochet Book (1908) and other Priscilla titles", "Beeton's Book of Needlework (1870)", "Craft Yarn Council care pages (Tier B)"],
  },
  {
    key: "crochet-mary-queen-of-scots-accounts",
    title: "The 1567 household accounts Karp reports",
    course: "crochet",
    lesson: "before-the-word",
    quote: "That is Karp's report of a document this course has not seen.",
    severity: "low",
    question: "What do the household accounts of Mary, Queen of Scots, dated 13 February 1567, actually say, and does the word translated as 'crochet' mean the craft?",
    claim: "Lesson 24 reports, as Karp's, that the accounts record 'silk thread used for sewing and crochet'.",
    stakes: "Low; the lesson marks it as Karp's report.",
    needs: ["The original entry in its language, with archive reference", "The word Karp renders as crochet"],
    where: ["Published editions of the Scottish royal household accounts (National Records of Scotland)", "Karp's postprint addendum, p. 17, for his source"],
  },
  {
    key: "crochet-tam-decrease-rounds",
    title: "The 1918 Tam's decrease rounds",
    course: "crochet",
    lesson: "project-hat",
    quote: "As transcribed, their numbers look garbled, so this course does not reproduce them.",
    severity: "low",
    question: "What do the decrease rounds of the 1918 Handbook's Tam actually say, read from the page images rather than the transcription?",
    claim: "Lesson 31 teaches the hat's crown and straight rows and leaves out the decrease rounds as garbled in transcription.",
    stakes: "Low; the project still works as taught.",
    needs: ["The rounds as printed, with page", "Whether the Gutenberg transcription or the original is in error"],
    where: ["Handbook of Wool Knitting and Crochet (1918), Gutenberg 26113, and an archive.org page scan of the same edition"],
  },
  // ── Rigging for Stage and Broadcast Crews (CREW-01), filed 2026-10-13 ─────────────────────────────
  {
    key: "rig-construction-or-general-industry",
    title: "Is a load-in or a broadcast truss build construction work?",
    course: "stage-and-broadcast-rigging",
    lesson: "which-rulebook",
    quote: "Whether a load-in, or a truss build for a broadcast, counts as construction work under that definition is a question no source read for this course decides.",
    severity: "high",
    question: "Does OSHA treat an entertainment load-in, or a truss build for a broadcast, as construction work (29 CFR 1926) or general industry (1910)?",
    claim: "Lesson 4 teaches both rulebooks and the definition, and leaves the question open.",
    stakes: "High: it decides which fall-protection threshold (4 ft or 6 ft) and which rigging rules apply on the job.",
    needs: ["An OSHA letter of interpretation or directive that answers it, with date and quote"],
    where: ["OSHA letters of interpretation (search: entertainment, truss, staging, construction)", "OSHA's 1997 letter to IATSE Local 9 and later ones"],
  },
  {
    key: "rig-stage-edge-exemption-reach",
    title: "Does the stage-edge exemption reach catwalks, galleries or truss?",
    course: "stage-and-broadcast-rigging",
    lesson: "the-stage-edge-exemption",
    quote: "Whether the exemption reaches any of those is not stated in the rule, and this course found no OSHA interpretation that answers it.",
    severity: "high",
    question: "Does 29 CFR 1910.28(a)(2)(iii), the exemption for exposed perimeters of entertainment stages, extend to fly galleries, loading rails, catwalks or truss?",
    claim: "Lesson 5 says the rule does not state it and no interpretation was found.",
    stakes: "High: a learner could read the exemption as covering work at height that it does not cover.",
    needs: ["An OSHA interpretation or the 2016 preamble passage that settles it"],
    where: ["81 FR 82494 (2016 walking-working surfaces final rule) preamble", "OSHA letters of interpretation on 1910.28"],
  },
  {
    key: "rig-powered-chain-hoist-rule",
    title: "Which federal rule governs a powered chain hoist over a stage?",
    course: "stage-and-broadcast-rigging",
    lesson: "overhead-hoists-and-structure",
    quote: "Which federal rule, if any, governs a powered chain hoist hung over a stage or an arena floor is a question this course could not settle from the documents it read, so it gives no answer.",
    severity: "high",
    question: "Which OSHA standard, if any, governs electric chain hoists used to suspend loads over a stage or an arena floor?",
    claim: "Lesson 15 gives no answer.",
    stakes: "High: arena rigging runs on these hoists.",
    needs: ["The governing standard or an OSHA interpretation, quoted"],
    where: ["29 CFR 1910.179 and 1926.554, and OSHA letters on entertainment hoists", "OSHA's 2013 response on 1926.554(a)(2)"],
  },
  {
    key: "rig-rescue-at-height-source",
    title: "A source for rescue at height",
    course: "stage-and-broadcast-rigging",
    lesson: "a-harness-not-a-seat",
    quote: "It is not training in using a harness, and no source read for this course shows how a rescue is done.",
    severity: "medium",
    question: "Is there a federal or freely readable source that describes rescue after a fall-arrest event, suitable to cite in an orientation course?",
    claim: "Lesson 7 says no source read shows how a rescue is done.",
    stakes: "Medium: suspension after a fall is a hazard the lesson names but cannot describe.",
    needs: ["The source and locator"],
    where: ["OSHA Safety and Health Information Bulletin on suspension trauma", "29 CFR 1926.502(d)(20) and 1910.140 (prompt rescue)"],
  },
  {
    key: "rig-table-h-2-clips",
    title: "Table H-2: wire rope clip number and spacing",
    course: "stage-and-broadcast-rigging",
    lesson: "what-the-rules-forbid",
    quote: "this course did not read that table.",
    severity: "low",
    question: "What does Table H-2 in 29 CFR 1926.251 specify for the number and spacing of U-bolt wire rope clips?",
    claim: "Lesson 11 quotes the rule that points to Table H-2 and says the course did not read the table.",
    stakes: "Low; the lesson does not teach clip spacing.",
    needs: ["The table values, read from the eCFR"],
    where: ["29 CFR 1926.251(c)(5), Table H-2"],
  },
  {
    key: "rig-1910-178-m-2",
    title: "What 29 CFR 1910.178(m)(2) says",
    course: "stage-and-broadcast-rigging",
    lesson: "case-a-ballast-weight-and-the-fall-zone",
    quote: "The report cites the federal powered industrial truck rule, 29 CFR 1910.178(m)(2), which this course did not read.",
    severity: "low",
    question: "What does 29 CFR 1910.178(m)(2) require, and how does it bear on the Massachusetts ballast-weight case?",
    claim: "Lesson 17 names the rule the FACE report cites without reading it.",
    stakes: "Low.",
    needs: ["The rule text, quoted"],
    where: ["eCFR 29 CFR 1910.178(m)"],
  },
  {
    key: "rig-ansi-e1-contents",
    title: "What the ANSI E1 entertainment-rigging standards require",
    course: "stage-and-broadcast-rigging",
    lesson: "arena-rigs-and-fly-systems",
    quote: "This course has not read the contents of any of them.",
    severity: "low",
    question: "Can the key requirements of the ANSI E1 standards for chain hoists, truss and counterweight systems be cited without reproducing them, from a source the course may link?",
    claim: "Lesson 18 names the standards and says it has not read their contents (the free download's licence forbids network use, so it was not accepted).",
    stakes: "Low; the lesson names them as the industry's own rules.",
    needs: ["A summary the publisher or a public body releases for citation, or BAM's ruling on reading them under the licence"],
    where: ["ESTA Technical Standards Program pages", "ETCP study materials"],
  },
  // ── Sound Craft (CREW-02), filed 2026-10-14 ──────────────────────────────────────────────────────
  {
    key: "sound-library-terms",
    title: "Terms of the park sound libraries",
    course: "sound-craft",
    lesson: "reading-a-spectrogram",
    quote: "this course has not read the terms of those libraries, so do not treat their recordings as public domain until you have.",
    severity: "low",
    question: "What are the reuse terms for the Colorado State University 'Sounds of the Parks', Rocky Mountain and Glacier Bay sound libraries the NPS gallery points to?",
    claim: "Lesson 2 warns learners not to treat those recordings as public domain.",
    stakes: "Low; the lesson warns rather than asserts.",
    needs: ["Each library's stated license or terms, with URL and date"],
    where: ["The NPS Natural Sounds gallery's linked libraries"],
  },
  {
    key: "sound-osha-impulse-footnote",
    title: "How OSHA enforces the 140 dB impulse 'should'",
    course: "sound-craft",
    lesson: "impulse-noise-two-140s",
    quote: "This course does not say how the footnote's \"should\" is enforced; that is a question for the reviewer named at the top of this lesson.",
    severity: "medium",
    question: "How does OSHA apply the 140 dB peak 'should not exceed' footnote to 29 CFR 1910.95 in enforcement?",
    claim: "Lesson 6 quotes the footnote and leaves enforcement open.",
    stakes: "Medium for crew hearing safety.",
    needs: ["An OSHA interpretation letter or directive on the footnote"],
    where: ["OSHA letters of interpretation on 1910.95 impulse noise"],
  },
  {
    key: "sound-blanks-pyro-on-set",
    title: "Blank gunfire and pyrotechnics on a set",
    course: "sound-craft",
    lesson: "impulse-noise-two-140s",
    quote: "This course has read no document on blank gunfire or pyrotechnics on a set, so it gives no figures or practices for them.",
    severity: "medium",
    question: "What federal or industry-safety guidance covers hearing protection around blank gunfire and pyrotechnics on a film or TV set?",
    claim: "Lesson 6 gives no figures or practices.",
    stakes: "Medium: a set's loudest moments.",
    needs: ["The guidance with locator and rights tier"],
    where: ["NIOSH health hazard evaluations on firearms noise", "Industry-Wide Labor-Management Safety Committee bulletins (Tier B)"],
  },
  {
    key: "sound-recording-permits-public-land",
    title: "Do you need a permit to record in a national park?",
    course: "sound-craft",
    lesson: "planning-a-field-session",
    quote: "Whether recording in a national park or on other public land needs a permit is a question this course has not researched.",
    severity: "medium",
    question: "When does sound recording in a national park or on other federal land need a permit (for example under the NPS commercial filming rules)?",
    claim: "Lesson 7 says the course has not researched it.",
    stakes: "Medium: a learner may record in a park on the strength of the lesson.",
    needs: ["The rule and its exemptions, quoted"],
    where: ["36 CFR 5.5 and the NPS commercial filming and still photography rules", "Public Law 106-206"],
  },
  {
    key: "sound-sanctsound-license",
    title: "License of SanctSound's archived audio",
    course: "sound-craft",
    lesson: "under-water-and-beyond-hearing",
    quote: "This course has not read the license on SanctSound's archived audio files, so do not reuse them until you have checked.",
    severity: "low",
    question: "What license or terms apply to the archived audio of the NOAA and Navy SanctSound project?",
    claim: "Lesson 11 tells learners not to reuse it until checked.",
    stakes: "Low.",
    needs: ["The stated terms with URL"],
    where: ["NOAA NCEI passive acoustic data archive pages for SanctSound"],
  },
  {
    key: "sound-meter-phrases",
    title: "What 'in the red', 'pegged' and 'in the mud' mean on N1's meter",
    course: "sound-craft",
    lesson: "meters-tone-and-gain",
    quote: "This lesson quotes only the normal band and does not define the three phrases, because their meanings are not in the notes this course was checked against.",
    severity: "low",
    question: "What do the three meter phrases in the federal production manual (N1) mean, read from its printed page 36?",
    claim: "Lesson 17 quotes the normal band and leaves the three phrases undefined.",
    stakes: "Low.",
    needs: ["The passage, quoted with page"],
    where: ["The N1 manual's printed p. 36 (page image)"],
  },
  {
    key: "sound-foley-primary-records",
    title: "Primary records for the Foley name story",
    course: "sound-craft",
    lesson: "the-foley-story-open-record",
    quote: "Searches of the Library of Congress for Foley material found nothing relevant, and no trade-press report of the sound version of *Show Boat* turned up.",
    severity: "low",
    question: "Can the 1952 Universal studio-club column and a contemporary trade-press report on the sound version of Show Boat (1929) be found?",
    claim: "Lesson 21 teaches the Foley story as an open record because the primary items were not found.",
    stakes: "Low; the lesson already names the gap.",
    needs: ["Either item, with archive locator"],
    where: ["Margaret Herrick Library (Academy) and Universal studio publications", "Variety and Film Daily archives (Media History Digital Library)"],
  },
  // ── Light on Set (CREW-03), filed 2026-10-14 ────────────────────────────────────────────────────
  {
    key: "light-safe-distance-from-lamp",
    title: "A safe distance between a lamp and a card, sheet or cloth",
    course: "light-on-set",
    lesson: "bounce-and-the-whole-path",
    quote: "No source in its file gives a safe distance between a modern lamp and a card, sheet or cloth, so it gives none, and the lesson goes to the reviewer named at the top.",
    severity: "high",
    question: "What distance or rule do manufacturers, OSHA or fire codes give for keeping fabric, paper or cards away from stage and studio lamps, including LED fixtures?",
    claim: "Lesson 8 teaches bouncing light off cards and sheets and gives no safe distance.",
    stakes: "High: a bounce card too close to a hot lamp is a fire.",
    needs: ["A source with the rule or figure, its scope (lamp type) and locator"],
    where: ["Fixture manufacturers' manuals (minimum distance to combustibles)", "NFPA 70 and NFPA 101 provisions cited by OSHA (Tier C, cite)", "CPSC lighting fire releases"],
  },
  {
    key: "light-temporary-lighting-similar-purpose",
    title: "Does a show count as a 'similar purpose' for temporary lighting?",
    course: "light-on-set",
    lesson: "cords-plugs-and-circuits",
    severity: "medium",
    question: "Under 29 CFR 1910.305(a)(2)(i), does a theater, studio or set installation count as 'similar purposes' to remodeling, maintenance or repair for temporary lighting, or does another provision govern entertainment lighting?",
    claim: "Lesson 26 quotes the rule and leaves its application to a show open.",
    stakes: "Medium for set electrics.",
    needs: ["An OSHA interpretation on entertainment temporary wiring"],
    where: ["OSHA letters of interpretation on 1910.305 temporary wiring and entertainment"],
  },
  {
    key: "light-darker-skin-technique",
    title: "A source for lighting and exposing darker skin",
    course: "light-on-set",
    lesson: "exposing-for-the-face",
    quote: "This course has no source in its file for the technique of lighting and exposing darker skin: where to put the key and the fill, how much light, how to meter.",
    severity: "high",
    question: "Which reliable sources (a manual, a cinematographer's published method, a peer-reviewed or industry paper) teach lighting and exposing darker skin tones?",
    claim: "Lesson 18 names the gap and leaves the technique to the practitioner.",
    stakes: "High: an exposure lesson that cannot serve every face is incomplete, and the catalog's audience needs it.",
    needs: ["Sources with method and locator; rights tier for each"],
    where: ["American Society of Cinematographers publications (Tier B/C)", "Published interviews and talks by cinematographers on the subject (Tier B)", "Federal television production manuals' treatment of skin tones"],
  },
  {
    key: "light-led-dimming",
    title: "How LED sources behave when dimmed",
    course: "light-on-set",
    lesson: "mixing-dimming-and-stage-color",
    quote: "This course has no source in its file on how LED sources behave when dimmed, so it makes no claim about them.",
    severity: "medium",
    question: "How do LED lamps and fixtures change in color and flicker when dimmed, compared with incandescent lamps?",
    claim: "Lesson 21 teaches that dimming warms an incandescent lamp and makes no claim about LEDs.",
    stakes: "Medium: most lights a learner owns are LED.",
    needs: ["A federal or standards-body source (DOE, NIST, PNNL) with locator"],
    where: ["DOE Solid-State Lighting program and PNNL publications on dimming and flicker", "ENERGY STAR lamp specifications"],
  },
  {
    key: "light-golden-hour-terms",
    title: "Definitions of golden hour, magic hour and blue hour",
    course: "light-on-set",
    lesson: "when-daylight-runs-out",
    quote: "Terms such as \"golden hour\", \"magic hour\" and \"blue hour\" have no definition in any source this course read, and it found no federal definition of any of them, so it does not define them.",
    severity: "low",
    question: "Is there an authoritative definition of golden hour, magic hour or blue hour (for example from NOAA or a photography standards body)?",
    claim: "Lesson 14 declines to define them.",
    stakes: "Low.",
    needs: ["A definition with source and locator"],
    where: ["NOAA or USNO definitions of civil twilight, which these terms usually lean on"],
  },
  {
    key: "light-bls-lighting-tech-figures",
    title: "BLS figures for lighting technicians",
    course: "light-on-set",
    lesson: "who-lights",
    quote: "This course could not open the Bureau's own pages, so it reports the figures as O\\*NET displays them.",
    severity: "low",
    question: "What do the Bureau of Labor Statistics' own pages give for lighting technicians' employment and wages, and do they match O*NET's display?",
    claim: "Lesson 2 reports O*NET's figures.",
    stakes: "Low.",
    needs: ["The BLS OEWS figures with date"],
    where: ["bls.gov OEWS for SOC 27-4015"],
  },
  {
    key: "light-negative-fill-name",
    title: "A name for taking light away",
    course: "light-on-set",
    lesson: "taking-light-away",
    quote: "This course has found no source in its file that names the technique, so it calls it by what it does: taking light away.",
    severity: "low",
    question: "Does a reliable source name the technique of removing or blocking light to shape a subject (often called negative fill)?",
    claim: "Lesson 9 describes the technique without a name.",
    stakes: "Low.",
    needs: ["The source and its term, with locator"],
    where: ["Federal TV production manuals", "Published lighting texts (Tier C, cite)"],
  },
  // ── Renting Out Production Gear (CREW-06), filed 2026-10-21 for the two hedges the course writes ──────
  {
    key: "gear-union-kit-pay",
    title: "How a union contract pays a member for their own kit",
    course: "renting-out-production-gear",
    lesson: "gear-income-and-your-labor",
    quote: "This course found no published rule for how a union call pays a member for the use of their own kit, so it gives none.",
    severity: "medium",
    question:
      "When a union member brings their own camera, sound or lighting kit to a call, do the local's contracts (broadcast or production agreements) pay for it, and how: a set kit or box rental, a negotiated fee, or not at all?",
    claim:
      "Lessons 3 and 28 say the course found no published rule and tell learners to ask their local; the one published rate card the course read (IATSE Local 796) lists day rates and no equipment line.",
    stakes:
      "Medium: a learner who works union calls may price a kit fee the contract does not allow, or miss a kit rental the contract does pay.",
    needs: ["A contract clause or a local's written guidance on member-owned equipment, with the local, the agreement and a locator"],
    where: [
      "Published IATSE local rate cards and collective bargaining agreements (cite; link only where the local publishes them)",
      "A local business agent, by written answer",
    ],
  },
  {
    key: "gear-state-sales-tax-on-rentals",
    title: "Do states tax the rental of production equipment?",
    course: "renting-out-production-gear",
    lesson: "taxes-and-records",
    quote:
      "This course found no single federal source that says whether your state taxes the rental of production equipment, so it says nothing about any state's rule.",
    severity: "medium",
    question:
      "Do states generally treat the rental of tangible personal property such as cameras and lighting as a taxable sale, and is there an authoritative multistate source (for example the Streamlined Sales and Use Tax Agreement's definitions) the course could cite for the general rule?",
    claim: "Lesson 26 sends the learner to their state's department of revenue and makes no claim about any state.",
    stakes: "Medium: an owner who should collect sales tax on rentals and does not may owe it later.",
    needs: ["An authoritative multistate or federal-level source with locator, or two or three state revenue department pages as examples"],
    where: [
      "Streamlined Sales and Use Tax Agreement, definitions of lease or rental",
      "State department of revenue guidance on rentals of tangible personal property",
    ],
  },
  // ── Raising Animals for Yarn (LOOP-03), filed 2026-10-13 for the hedges the verified draft writes ──
  {
    key: "ra-avma-mulesing-policy",
    title: "Does the AVMA have a mulesing policy?",
    course: "raising-animals-for-yarn",
    lesson: "welfare-and-mulesing",
    quote: "This course also could not read the American Veterinary Medical Association's policy pages, which refused every fetch, so it says nothing about whether the AVMA has a policy on mulesing.",
    severity: "medium",
    question: "Does the American Veterinary Medical Association have a policy on mulesing (or on tail docking of lambs), and what does it say?",
    claim: "Lesson 7 teaches the Australian Veterinary Association's mulesing policy and says nothing about the AVMA, whose pages refused every fetch.",
    stakes: "Medium: the brief once said no AVMA policy exists; a US learner will ask what US vets say.",
    needs: ["The AVMA policy text and its date, or a confirmed statement that none exists"],
    where: ["avma.org policy pages (Animal Welfare Policies)"],
  },
  {
    key: "ra-yak-down-micron",
    title: "Yak down fiber diameter, from a print copy",
    course: "raising-animals-for-yarn",
    lesson: "the-yak",
    quote: "The online FAO chapter that holds them lost its micron symbol, and the course will not print a number whose unit it has not checked against a print copy.",
    severity: "low",
    question: "What fiber diameters (in microns) does FAO's The Yak give for yak down, read from the print edition or a PDF that keeps the unit?",
    claim: "Lesson 12 prints no micron figures for yak down because the online chapter's unit is garbled.",
    stakes: "Low; the course prints no number rather than a wrong one.",
    needs: ["The figures with page and table locator"],
    where: ["FAO, The Yak (2nd ed., 2003), chapter 6, print or PDF"],
  },
  {
    key: "ra-indiana-cruelty-statute",
    title: "What Indiana welfare law requires of a shepherd",
    course: "raising-animals-for-yarn",
    lesson: "welfare-and-mulesing",
    quote: "This course did not read Indiana's animal cruelty statute, so it cannot say what Indiana welfare law requires of a shepherd.",
    severity: "medium",
    question: "What does Indiana's animal cruelty statute (IC 35-46-3) require of a livestock keeper, and how does IC 15-17-2 define livestock?",
    claim: "Lesson 7 says the course did not read it.",
    stakes: "Medium for an Indiana-anchored course.",
    needs: ["The governing sections, quoted, from iga.in.gov"],
    where: ["Indiana Code 35-46-3", "Indiana Code 15-17-2-47"],
  },
  {
    key: "ra-indiana-345-iac-official",
    title: "Confirm 345 IAC against the official code",
    course: "raising-animals-for-yarn",
    lesson: "scrapie-federal-and-indiana",
    severity: "medium",
    question: "Does the official Indiana Administrative Code text of the BOAH sheep and goat identification and entry rules (345 IAC) match the Legal Information Institute copy the course read?",
    claim: "Lesson 6 quotes 345 IAC from the LII copy, which gives no 'current through' date, and tells learners to check the official code.",
    stakes: "Medium: an outdated rule quoted as current would misinform a keeper.",
    needs: ["The official text and its effective date, compared line by line with the lesson's quotes"],
    where: ["iar.iga.in.gov (Indiana Register and IAC)", "BOAH sheep and goat pages"],
  },
  {
    key: "ra-yak-entry-rule",
    title: "Which Indiana entry rule covers a yak",
    course: "raising-animals-for-yarn",
    lesson: "camelid-health-and-indiana-rules",
    quote: "Which Indiana entry rule applies to a yak, this course did not find; ask BOAH.",
    severity: "low",
    question: "Which Indiana Board of Animal Health entry and identification rule applies to yaks (as cattle, bovids, or other)?",
    claim: "Lesson 10 tells learners to ask BOAH.",
    stakes: "Low; the lesson says to ask.",
    needs: ["BOAH's answer or the rule section"],
    where: ["Indiana BOAH, phone or the rule text in 345 IAC"],
  },
  {
    key: "ra-awa-animal-encounters",
    title: "The Animal Welfare Act and paid animal encounters",
    course: "raising-animals-for-yarn",
    lesson: "camelid-health-and-indiana-rules",
    quote: "How this applies to a farm that charges for animal encounters is not answered by what this course read.",
    severity: "low",
    question: "Does a fiber farm that charges visitors for animal encounters need a USDA Animal Welfare Act exhibitor license?",
    claim: "Lesson 10 raises the question and leaves it open.",
    stakes: "Low to medium for a farm planning tours.",
    needs: ["The 9 CFR Part 1 and 2 definitions or a USDA APHIS statement covering farm animals used for exhibition"],
    where: ["9 CFR 1.1 (exhibitor; farm animal exemptions)", "USDA APHIS Animal Care licensing pages"],
  },
  {
    key: "ra-yak-fiber-labeling",
    title: "How fiber labeling rules treat yak fiber",
    course: "raising-animals-for-yarn",
    lesson: "camelid-fiber-and-grading",
    quote: "What these labeling rules mean for yak fiber is not confirmed in this course.",
    severity: "low",
    question: "Under the Wool Products Labeling Act and 16 CFR 300, is yak fiber labeled as wool, as a specialty fiber, or otherwise?",
    claim: "Lesson 11 teaches the labeling rules and leaves yak open.",
    stakes: "Low.",
    needs: ["The rule text or an FTC statement naming yak"],
    where: ["16 CFR 300.8 and 300.19", "FTC 'Threading Your Way Through the Labeling Requirements'"],
  },
  {
    key: "ra-alpaca-guard-hair",
    title: "Do alpacas have guard hair?",
    course: "raising-animals-for-yarn",
    lesson: "camelid-fiber-and-grading",
    quote: "This course could not settle the disagreement from the sources it read.",
    severity: "low",
    question: "Does alpaca fleece contain coarse guard hair, as UMass Extension says, or none, as Penn State Extension says?",
    claim: "Lesson 11 reports the two extension sources disagreeing and settles nothing.",
    stakes: "Low; both views are attributed.",
    needs: ["A peer-reviewed or breed-association source on alpaca guard hair (medullated fiber) with locator"],
    where: ["Published fiber-science studies on alpaca medullation", "Alpaca Owners Association fiber standards"],
  },
  {
    key: "ra-fiber-animal-manure-pathogens",
    title: "What pathogens sheep, alpaca and llama manure carry",
    course: "raising-animals-for-yarn",
    lesson: "what-the-manure-carries",
    quote: "No source this course read says what pathogens sheep, alpaca or llama manure carries.",
    severity: "medium",
    question: "Which pathogens and parasites do sheep, alpaca and llama manure carry that matter for a garden?",
    claim: "Lesson 18 says no source it read covers this.",
    stakes: "Medium: the manure course's food-safety rules apply, but a fiber keeper will ask about their own animals.",
    needs: ["An extension or federal source naming the pathogens, with locator"],
    where: ["CDC and USDA pages on zoonoses from sheep and camelids", "Land-grant extension manure-safety guides"],
  },
  {
    key: "ra-raw-wool-in-garden",
    title: "Is raw wool safe in a vegetable bed?",
    course: "raising-animals-for-yarn",
    lesson: "waste-wool-in-the-garden",
    quote: "No source it read addresses dung locks, fecal matter or parasite eggs in raw wool.",
    severity: "low",
    question: "Does any reliable source address raw or waste wool (dung locks, fecal matter, parasite eggs) used in vegetable beds?",
    claim: "Lesson 19 declines to suggest it.",
    stakes: "Low; the course errs on caution.",
    needs: ["The source and its guidance, with locator"],
    where: ["Extension publications on wool as mulch or fertilizer", "Zheljazkov's full papers (Tier C, cite only)"],
  },
  {
    key: "ra-reduction-prices-and-accounts",
    title: "Prices paid and animals destroyed in the Navajo livestock reduction",
    course: "raising-animals-for-yarn",
    lesson: "the-reduction-in-the-federal-record",
    quote: "This course found no prices paid in any record it read, and accounts of animals shot or left to die come from later secondary works it has not read, so it settles neither question.",
    severity: "medium",
    question: "What did the federal government pay for Navajo livestock in the 1930s reduction, and what do primary records say about animals shot or left to die?",
    claim: "Lesson 20 settles neither.",
    stakes: "Medium: both are central to how the reduction is remembered.",
    needs: ["Primary records (Interior, BIA, SCS) with archive locators"],
    where: ["National Archives RG 75 and RG 114", "The 1936 to 1937 Senate hearings, Survey of Conditions of the Indians"],
  },
  {
    key: "ra-1937-senate-hearing",
    title: "The Senate hearing record on the reduction",
    course: "raising-animals-for-yarn",
    lesson: "navajo-voices-and-federal-framing",
    quote: "This course could not find the Senate hearing record itself.",
    severity: "medium",
    question: "What does the Senate Survey of Conditions of the Indians hearing record contain on the Navajo livestock reduction, including Navajo testimony?",
    claim: "Lesson 21 cites the hearing only through other records.",
    stakes: "Medium: it is where Navajo voices enter the federal record.",
    needs: ["The hearing part, pages and quotations"],
    where: ["HathiTrust or Google Books full view of the Survey of Conditions of the Indians, Navajo parts"],
  },
  {
    key: "ra-churro-near-loss",
    title: "Did the reduction nearly destroy the Navajo-Churro breed?",
    course: "raising-animals-for-yarn",
    lesson: "navajo-voices-and-federal-framing",
    severity: "low",
    question: "Do primary or peer-reviewed sources support the story that the 1930s reduction or the breeding program nearly destroyed the Navajo-Churro breed?",
    claim: "Lesson 21 does not teach the story as fact because only later sources the course could not check tell it.",
    stakes: "Low; the lesson withholds it.",
    needs: ["A primary or peer-reviewed source with locator"],
    where: ["Navajo Sheep Project publications", "Livestock Conservancy breed history with its sources"],
  },
  {
    key: "ra-black-shepherds",
    title: "Black shepherds after 1865",
    course: "raising-animals-for-yarn",
    lesson: "black-shepherds-and-what-is-missing",
    quote: "Nothing reliable on Black shepherds, in the West or the South, or on sheep programs at the 1890 land-grant universities.",
    severity: "medium",
    question: "What documented history exists of Black shepherds after 1865, and of sheep programs at the 1890 land-grant universities?",
    claim: "Lesson 23 says nothing reliable was found.",
    stakes: "Medium: the lesson's subject is what is missing, and a source would fill it.",
    needs: ["Primary or scholarly sources with locators"],
    where: ["1890 land-grant university histories and extension archives", "Census of Agriculture by race", "WPA and oral-history collections"],
  },
  {
    key: "ra-sheep-levy-rate",
    title: "The Indiana sheep levy rate in statute",
    course: "raising-animals-for-yarn",
    lesson: "money-time-and-help",
    quote: "That is the news item's figure; this course did not find the rate in the statute.",
    severity: "low",
    question: "What rate does Indiana statute or rule set for the sheep checkoff or levy?",
    claim: "Lesson 24 gives a news item's figure.",
    stakes: "Low.",
    needs: ["The statute or rule section and rate"],
    where: ["Indiana Code and IAC on sheep promotion", "Indiana Sheep Association or BOAH"],
  },
  {
    key: "ra-hand-spinner-fleece-price",
    title: "What a hand spinner pays for a fleece",
    course: "raising-animals-for-yarn",
    lesson: "the-us-flock-in-numbers",
    quote: "What a hand spinner pays for one good fleece is a different market, and no source this course read puts a price on it.",
    severity: "low",
    question: "Is there a reliable, dated source for prices hand spinners pay for raw fleeces?",
    claim: "Lesson 2 gives commodity wool figures and says the hand-spinner market is unpriced in its sources.",
    stakes: "Low.",
    needs: ["A dated price survey or extension source"],
    where: ["Extension small-flock marketing guides", "Fleece-show or fiber-festival sale reports"],
  },
  // ── The Slide Rule (TOOLS-02), filed 2026-10-14 ──────────────────────────────────────────────────
  {
    key: "sr-e6b-scales-logarithmic",
    title: "Are the E6B's computational scales logarithmic?",
    course: "the-slide-rule",
    lesson: "the-e6b-briefly",
    quote: "The FAA handbook calls it a \"mechanical flight computer\" and does not say how its scales are graduated.",
    severity: "medium",
    question: "Are the scales on the computational (circular slide rule) side of a mechanical E6B flight computer logarithmic?",
    claim: "Lesson 24 infers that they are, from the proportions and unit conversions the FAA handbook says flight computers solve, and labels the inference as not yet checked.",
    stakes: "Medium: the lesson's explanation of why the E6B belongs in a slide-rule course rests on it.",
    needs: ["A primary source (an E6B maker's instruction book, an FAA or military manual) that describes the computational scales, with page"],
    where: ["FAA-H-8083-25C chapter 16 (read; silent on the scales)", "A public-domain military E6B manual (for example a 1940s Army Air Forces technical order)", "A current maker's E6B instruction book"],
  },
  {
    key: "sr-ke-last-slide-rule",
    title: "When did Keuffel & Esser make its last slide rule?",
    course: "the-slide-rule",
    lesson: "the-hp-35-and-the-end-of-an-era",
    quote: "When Keuffel & Esser made its last slide rule anywhere is not settled by the sources this course has read: only the closing of the Hoboken plant in 1970 is recorded, and popular accounts that give a later date have not been checked.",
    severity: "low",
    question: "In what year did Keuffel & Esser manufacture its last slide rule, at any plant?",
    claim: "Lesson 21 records only the 1970 closing of the Hoboken plant (Smithsonian record of the Analon, citing former curator Uta Merzbach) and leaves the last-production date open.",
    stakes: "Low: a date in the end-of-an-era story; the lesson already says it is unsettled.",
    needs: ["A dated primary or museum source naming K&E's last slide rule production, with quote"],
    where: ["Smithsonian NMAH slide rule records (K&E objects of the 1970s)", "K&E corporate records or catalogs of the 1970s", "Journal of the Oughtred Society (link only; copyrighted)"],
  },
  {
    key: "sr-l-scale-on-bams-rule",
    title: "Where does the L scale sit on BAM's own rule?",
    course: "the-slide-rule",
    lesson: "reading-the-l-scale",
    quote: "Where it sits on BAM's rule is shown in his video and is not yet recorded in this lesson.",
    severity: "low",
    question: "On the Mannheim-type rule BAM demonstrates with, is the L scale on the face of the stock, the face of the slide, or the back of the slide, and how is it read there?",
    claim: "Lesson 11 teaches Pickworth's and Cullimore's back-of-slide L scale and notes that later rules moved it; it does not yet say where BAM's rule has it.",
    stakes: "Low, but it must be settled before the P video: the written steps should match the rule on screen.",
    needs: ["BAM's answer from his rule (and the maker and model), or a photo of its face and back"],
    where: ["BAM's rule", "His two instruction booklets (Frederick Post; Acu-Rule no. 44), cited by title only"],
  },
  {
    key: "sr-apollo-rules-per-mission",
    title: "How many slide rules flew on each Apollo mission?",
    course: "the-slide-rule",
    lesson: "langley-and-apollo",
    quote: "Neither says how many rules flew on each mission, and this course does not guess.",
    severity: "low",
    question: "How many Pickett N600-ES slide rules were carried on each of the first five Apollo flights, and by whom?",
    claim: "Lesson 20 says the Pickett 600-ES was carried on the first five Apollo flights (NMAH) and that one example was used by the Apollo 13 crew (NASM), and declines to give a number per mission.",
    stakes: "Low: a collector's claim of one or two per flight exists, seen only in a search summary.",
    needs: ["A NASA stowage list or crew equipment record naming the slide rules per mission, with document and page"],
    where: ["NASA Apollo stowage lists and crew compartment equipment records", "NASM and NMAH object files"],
  },
  // ── The Slide Rule (TOOLS-02), filed 2026-10-15 after the four-checker review ─────────────────────
  {
    key: "sr-napier-admonitio-word",
    title: "What Latin word did Napier use for the people who compute a table?",
    course: "the-slide-rule",
    lesson: "the-human-computers",
    quote: "Napier's 1614 note at the end of his table, in Macdonald's 1889 English translation, uses the word for a person",
    severity: "low",
    question: "In the Admonitio printed on the back of the last page of the 1614 Table of Logarithms, what Latin word does Napier use for the people who compute a table (Macdonald's 1889 English gives \"computors\")?",
    claim: "Lesson 16 and its quiz quote the note as \"many computors\", now attributed to Macdonald's 1889 English translation (Notes, p. 87). The Smithsonian scan of the 1614 Descriptio (archive.org mirificilogarit00napi) does not include the Admonitio: its table ends at PDF p. 163, and Macdonald says the note \"is omitted in many copies\". Napier's own 1614 preface calls the people slowed by long multiplications \"Logistas\" (PDF p. 13).",
    stakes: "Low: the lesson now says whose English the word is. If the Latin is calculatores or logistae, the attribution stays; if it is computatores or similar, the lesson can say Napier's own word was the root of \"computer\".",
    needs: ["The Latin word, quoted from a 1614 copy that has the Admonitio, with the library, shelfmark or scan URL and the page"],
    where: ["A 1614 Descriptio copy that includes the Admonitio after the Table (Macdonald's Catalogue lists 1614 copies)", "Wright's 1616 English translation, which may carry its own version of the note"],
  },
  {
    key: "sr-hp-journal-1972",
    title: "What does the June 1972 Hewlett-Packard Journal article say about the slide rule?",
    course: "the-slide-rule",
    lesson: "the-hp-35-and-the-end-of-an-era",
    quote: "This course cites the title as the museum lists it; it has not read the article.",
    severity: "low",
    question: "Is the article by Whitney, Rodé and Tung in the Hewlett-Packard Journal of June 1972, pp. 2-9, titled \"The 'Powerful Pocketful': an Electronic Calculator Challenges the Slide Rule\", and what does it say about the slide rule?",
    claim: "Lesson 21 quotes the title from the NMAH record of the HP-35 (ID 1982.0222.01, references) and says plainly that the course has not read the article.",
    stakes: "Low: the lesson hedges openly. Reading the article would let it confirm the title and page range, quote what HP itself said about the slide rule, and drop the hedge.",
    needs: ["The article's printed title and page range, and a short quote on the slide rule with its page, from the issue itself"],
    where: ["Hewlett-Packard Journal, June 1972 (HP Computer Museum archive, hparchive.com)", "The NMAH HP-35 record's reference list (already read)"],
  },

  // ── Read the Statements (FIRM-01), filed 2026-10-25 ──────────────────────────────────────────────
  // Brief and evidence pack: cloud-briefs/firm-01/ (N1 to N9 are the pack's NOT FOUND items).
  {
    key: "rts-cfr-currency",
    title: "Have the quoted Regulation S-X and S-K sections changed since April 1, 2025?",
    course: "read-the-statements",
    lesson: "the-balance-sheet",
    quote: "Changes made after that date have not been checked here.",
    severity: "medium",
    question: "Are 17 CFR 210.3-01(a), 210.3-02(a), 210.3-04, 210.5-02 (the opening heading, caption 1 on restricted cash, caption 6 on inventories) and 229.303(a) and (b)(3) still worded as the course quotes them in the current eCFR?",
    claim: "Lessons 2, 4, 5, 7, 9 and 12 quote these sections from the govinfo annual edition revised as of April 1, 2025, and lesson 4 (with every CFR Sources entry) says later amendments were not checked. eCFR redirected to a bot-check page during research (evidence pack N2).",
    stakes: "Medium: a learner is told what federal rules require; an amended rule would make a quoted requirement wrong.",
    needs: ["The current eCFR text of each section, read in a browser, with its 'up to date as of' date", "Either 'unchanged' for each, or the new wording"],
    where: ["https://www.ecfr.gov/current/title-17/chapter-II/part-210", "https://www.ecfr.gov/current/title-17/chapter-II/part-229/subpart-229.300/section-229.303", "Federal Register amendments to Parts 210 and 229 since April 1, 2025"],
  },
  {
    key: "rts-newer-10k",
    title: "Has Chipotle filed its fiscal 2026 10-K, and should the course move to it?",
    course: "read-the-statements",
    lesson: "find-the-10-k",
    quote: "This course does not change its figures when that happens.",
    severity: "low",
    question: "Has Chipotle Mexican Grill filed a Form 10-K for the fiscal year ending December 31, 2026, and does BAM want the course rolled to it or kept on the fiscal 2025 filing?",
    claim: "Every figure is dated to the fiscal 2025 10-K (accession 0001058090-26-000009). Lesson 8 reasons that a 10-K for fiscal 2026 should appear in early 2027 (60 days for a large accelerated filer) and says the course does not update in place.",
    stakes: "Low: the figures stay true of the filing they cite; a newer filing only makes the course older, not wrong. A roll would change every figure, page and quiz option, so it is a decision, not a fix.",
    needs: ["The new filing's accession number and filing date, if filed", "BAM's decision: keep fiscal 2025, or re-research and roll"],
    where: ["EDGAR company filing list, CIK 0001058090, type 10-K"],
  },
  {
    key: "rts-fasb-concepts-unread",
    title: "What does FASB Concepts Statement No. 8 itself say (Chapters 4 and 7)?",
    course: "read-the-statements",
    lesson: "what-management-chose",
    quote: "This course has not read the FASB's own text, so it names the framework only as background, through that report.",
    severity: "low",
    question: "On the FASB's own site, do Concepts Statement No. 8 Chapters 4 (Elements of Financial Statements) and 7 (Presentation) carry the December 2021 issue date, and does the FASB state that concepts statements are nonauthoritative?",
    claim: "Lesson 12 names the framework by title only, through the Journal of Accountancy's report (Drew, 2021). The FASB page returned HTTP 403 during research (evidence pack N3). FASB text stays Tier C: cite by title, quote nothing.",
    stakes: "Low: background only; nothing in the course depends on the framework's contents.",
    needs: ["The FASB page URL for Concepts Statement No. 8, with the issue dates of Chapters 4 and 7 and the nonauthoritative statement, read in a browser"],
    where: ["https://www.fasb.org (Standards, Concepts Statements)"],
  },
  {
    key: "rts-breakage-method",
    title: "How does Note 1 say gift card breakage is determined?",
    course: "read-the-statements",
    lesson: "the-footnote-behind-the-number",
    quote: "This course has not yet quoted that explanation, so read it on page 45 yourself before you say how the number is set.",
    severity: "low",
    question: "In the fiscal 2025 10-K, Note 1, Gift Cards (printed page 45), what sentence describes how the company determines and recognizes gift card breakage?",
    claim: "Lesson 10 quotes only the breakage revenue figures ($27,877, $7,760 and $1,162 thousand) and the MD&A's \"gift card breakage adjustments\" footnote, and sends the learner to page 45 for the method. The evidence pack excerpted the figures, not the method sentence.",
    stakes: "Low: the lesson is complete without it, but quoting it would let lesson 10 and the capstone's question 5 name the estimate behind breakage in the company's own words.",
    needs: ["The verbatim sentence or sentences from Note 1, p. 45, on how breakage is estimated and when it is recognized"],
    where: ["Chipotle 10-K for fiscal 2025, Note 1, p. 45 (https://www.sec.gov/Archives/edgar/data/1058090/000105809026000009/cmg-20251231.htm)"],
  },
  {
    key: "rts-filer-count",
    title: "How many companies file annual reports with the SEC?",
    course: "read-the-statements",
    lesson: "who-has-to-file",
    quote: "The research for this course looked for a reliable count and did not find one it could cite.",
    severity: "low",
    question: "Is there a primary, dated SEC figure for the number of companies that file Form 10-K (or report under Section 13 or 15(d)) in a recent year?",
    claim: "Lesson 13 gives no count and argues from the 12(g) thresholds instead (evidence pack N5: no count found; the Census SUSB page gives no headline count of firms).",
    stakes: "Low: the lesson makes no numeric claim. A sourced count would let it say how small a share of businesses file, without guessing.",
    needs: ["A dated SEC source (an annual report, a Division of Corporation Finance statistic, or an EDGAR count) with the number and its definition"],
    where: ["SEC annual reports and agency financial reports", "SEC Division of Corporation Finance statistics", "EDGAR full-index counts of 10-K filings by year"],
  },

  // ── Map and Compass: Finding Your Way on Land (map-and-compass), TOOLS-01 ──────────────────────
  // Filed 2026-10-14 when the course was written. Brief and handoff:
  // plans/future-courses/science-and-math/tool-usage/.
  // mc-declination-2026-ncei was CLOSED 2026-10-15: NCEI's calculator (WMM-2025), queried for
  // 14 October 2026 at each quad's center, gave Hindustan -4.782° (4°47' W, ±0.37°), Indianapolis
  // East -5.100° (5°06' W), Belmont -4.858° (4°51' W), Elkinsville -4.845° (4°51' W), matching the
  // course's estimates; lessons 16 and 17 now cite the calculator.
  // Filed 2026-10-15 from the pre-merge fact check:
  {
    key: "mc-quad-coverage",
    title: "Which US Topo sheets does each practice site spill onto?",
    course: "map-and-compass",
    lesson: "where-to-practice-near-indianapolis",
    quote: "The sheet named for each holds the heart of the site, not always all of it",
    severity: "low",
    question:
      "For Fort Harrison State Park, Morgan-Monroe State Forest, Yellowwood State Forest and the Charles C. Deam Wilderness, which 7.5-minute US Topo quads besides the one lesson 3 names does each property reach?",
    claim:
      "Lesson 3 names one quad per site and now says each named sheet holds the heart of the site, not always all of it; it says Fort Harrison's northern edge runs off the top of Indianapolis East, which the 2022 sheet shows (woods, Fall Creek and trails reach the north neatline). OpenStreetMap outlines (REPORTED, not citable) put parts of Fort Harrison on Fishers and McCordsville, Morgan-Monroe on Unionville, Modesto, Martinsville and Belmont, Yellowwood on Morgantown, Elkinsville, Hindustan, Story and Nashville, and the Deam on Allens Creek and Norman; the handoff also lists Bartlettsville for the Deam and Cumberland for Fort Harrison.",
    stakes:
      "A learner who downloads only the named sheet may plan a route onto ground the map does not show.",
    needs: [
      "For each site, the list of quads its official boundary touches, read from a citable boundary overlaid on the US Topo index",
    ],
    where: [
      "The National Map's US Topo index with the DNR and Forest Service property boundaries",
      "The neighboring 2022 US Topo sheets themselves",
    ],
  },
  // mc-deam-walker-trail-rule and mc-deam-off-trail-practice were CLOSED 2026-10-15 (final read):
  // the Hoosier National Forest's rules page (fs.usda.gov/r09/hoosier/about-area/rules-and-regulations,
  // already cited in lesson 30) says under "Trail Use": "Hikers may hike anywhere except where an area is
  // posted closed." Lesson 3 now quotes it and lesson 31 cites it. The practice-marker half was dropped:
  // no lesson asks learners to place markers, and lesson 3 already quotes "Geocaching is prohibited."
  {
    key: "mc-triangle-of-error",
    title: "A public-domain source for the triangle of error and the 90° reasoning",
    course: "map-and-compass",
    lesson: "finding-yourself",
    quote: "the geometry is this course's explanation",
    severity: "low",
    question:
      "Does a public-domain navigation text state that three lines of position form a small triangle whose size shows how good the bearings were, and that lines crossing at a shallow angle magnify bearing errors?",
    claim:
      "Lesson 22 explains why lines of position should cross near 90° and why a third line helps (the triangle it makes shows bearing quality). Neither backbone document says so: the workbook gives only \"to reduce potential errors\" (p. 131, Table 6-9) and the Army manual only \"For greater accuracy\" (printed p. 6-16). The lesson now marks the geometry as the course's own explanation.",
    stakes: "Low: the reasoning is standard, but it is uncited.",
    needs: ["A fetched federal or public-domain text that teaches the triangle of error, with its page"],
    where: ["Federal navigation manuals (NOAA, U.S. Coast Guard, Forest Service training texts)"],
  },
  {
    key: "mc-indiana-leaf-on",
    title: "When are central Indiana's woods in leaf?",
    course: "map-and-compass",
    lesson: "difficult-terrain",
    quote: "plan more dead reckoning while the trees are in leaf (roughly May to October)",
    severity: "low",
    question: "What are typical leaf-out and leaf-fall dates for deciduous forest in central and south-central Indiana?",
    claim:
      "Lesson 31 (and its section 6 quiz) gives the leaf-on period as roughly May to October. The Army manual gives only the principle that bare trees make terrain association easier (printed p. 13-9); no cited source gives Indiana dates.",
    stakes: "Low: the planning advice holds, but the months are uncited.",
    needs: ["A phenology source for central Indiana leaf-out and leaf-fall, fetched and quoted"],
    where: ["USA National Phenology Network", "Purdue Extension forestry publications"],
  },
  {
    key: "mc-pms475-satellite-count",
    title: "Was PMS 475's \"29 satellites\" current when it was printed in 2016?",
    course: "map-and-compass",
    lesson: "how-a-receiver-finds-you",
    quote: "The 2016 workbook says the space segment \"consists of 29 satellites circling the earth every 12 hours at 12,000 miles in altitude.\"",
    severity: "low",
    question:
      "Was 29 the operational GPS satellite count in May 2016, or a figure carried over from the June 2007 edition of PMS 475?",
    claim:
      "Lesson 32 calls the workbook's 29 \"A number that went stale\", and the section 7 quiz says GPS.gov has since overtaken it. GPS.gov says 31 operational satellites have flown \"for well over a decade\" as of its July 3, 2023 count, which suggests 29 may already have been out of date in 2016.",
    stakes: "Low: if 29 was out of date when printed, \"went stale\" misdescribes it.",
    needs: [
      "The satellite count in the June 2007 PMS 475 GPS chapter",
      "A dated constellation status for 2007 and for 2016",
    ],
    where: ["The June 2007 PMS 475 (archived)", "NAVCEN constellation status", "Archived GPS.gov space segment pages"],
  },
  {
    key: "mc-historic-declination-calculator",
    title: "Which NCEI calculator covers the declination for an 1880s or 1890s quad?",
    course: "map-and-compass",
    lesson: "the-compass-and-the-map-in-history",
    quote: "to look up the declination for the old quad's year and for today",
    severity: "low",
    question:
      "Which NCEI calculator, \"Declination\" or \"U.S. Historic Declination\", computes declination for dates from 1884 to 1899, and with which model?",
    claim:
      "Lesson 35's exercise step 4 asks for the declination for the old quad's year. The oldest quads in the Historical Topographic Map Collection go back to 1884, and NCEI's calculator menu lists both a \"Declination\" and a \"U.S. Historic Declination\" calculator.",
    stakes: "Low: a learner may pick a calculator that does not cover the year and get no answer or a wrong one.",
    needs: ["Each calculator's stated date range and model, quoted from NCEI"],
    where: ["NCEI geomagnetic calculators: https://www.ngdc.noaa.gov/geomag/calculators/magcalc.shtml"],
  },
  {
    key: "mc-dnr-day-visitor-hours",
    title: "Indiana DNR hours for day visitors on state forest land",
    course: "map-and-compass",
    lesson: "where-to-practice-near-indianapolis",
    quote: "could not be read for this lesson, so ask the forest office before any night walk that is not a camping trip",
    severity: "medium",
    question:
      "Under 312 IAC 8-2 (and any Morgan-Monroe or Yellowwood posting), may a day visitor be on state forest land after dark without camping, and what are the hours?",
    claim:
      "Lesson 3 says Morgan-Monroe's page offers registered backcountry camping as the clear way to be there after dark, gives no day-visitor hours, and that the DNR rule on hours could not be read; lesson 30 repeats the camping route.",
    stakes:
      "A learner planning night practice on DNR land could break a rule, or be told the forest is closed when it is not.",
    needs: ["The text of the hours provision in 312 IAC 8-2 with its section number", "Any property-specific posting for Morgan-Monroe and Yellowwood"],
    where: ["Indiana Administrative Code, 312 IAC 8-2 (iar.iga.in.gov)", "Morgan-Monroe State Forest office, 765-342-4026", "DNR State Forest Property Regulations page"],
  },
  {
    key: "mc-yellowwood-dispersed-camping",
    title: "Yellowwood: dispersed or designated camping along the Tecumseh Trail?",
    course: "map-and-compass",
    lesson: "where-to-practice-near-indianapolis",
    quote: "Ask the forest office which rule governs before you plan a night there",
    severity: "medium",
    question:
      "Along the Tecumseh Trail at Yellowwood State Forest, is camping dispersed (at least a quarter mile from roads and 100 feet from the trail) or limited to designated areas?",
    claim:
      "Lesson 3 reports that the forest's web page allows dispersed camping a quarter mile from roads and 100 feet from the trail, while the property map (© 9/2021) says \"Camping in designated areas is allowed along this trail.\"",
    stakes: "A learner could camp where it is not allowed, or skip a site where it is.",
    needs: ["The forest office's answer on which rule governs", "Whether the property map is being revised"],
    where: ["Yellowwood State Forest office", "https://www.in.gov/dnr/forestry/properties/yellowwood-state-forest/"],
  },
  {
    key: "mc-pathfinder-reopening",
    title: "When does Morgan-Monroe's Pathfinder orienteering course reopen?",
    course: "map-and-compass",
    lesson: "where-to-practice-near-indianapolis",
    quote: "but the forest's page lists it as closed after the EF-2 tornado of June 18, 2026, with no reopening date given.",
    severity: "low",
    question: "Has the Pathfinder Trail Orienteering Course at Morgan-Monroe State Forest reopened, or been given a reopening date, since the June 18, 2026 tornado?",
    claim: "Lesson 3 says the course is listed as closed after the EF-2 tornado, with no reopening date given.",
    stakes: "Low: learners are pointed away from a closed course; the lesson should say so when it reopens.",
    needs: ["The forest's current status for the Pathfinder Trail, with the date it was read"],
    where: ["https://www.in.gov/dnr/forestry/properties/morgan-monroe-state-forest/", "Morgan-Monroe State Forest office"],
  },
  {
    key: "mc-orienteering-body-indiana",
    title: "Today's U.S. orienteering body and any Indiana clubs",
    course: "map-and-compass",
    lesson: "let-the-land-help",
    quote: "That is a 2001 description; check the current body and its clubs before you go looking for an event.",
    severity: "low",
    question: "What is the current national orienteering body in the United States, which clubs serve Indiana, and what map scale and contour interval do their maps use today?",
    claim:
      "Lesson 24 reports the 2001 Army manual's description (United States Orienteering Federation, at least 70 clubs, 1:15,000 maps with a 5-meter interval) and marks it as dated.",
    stakes: "Low: learners looking for an event might chase an out-of-date name.",
    needs: ["The national body's own page", "Any Indiana club's page", "Current map specifications from the body or the international federation"],
    where: [
      "Orienteering USA, www.orienteeringusa.com, and its club list (the Morgan-Monroe Pathfinder brochure, revised May 2013 and already cited in lesson 24, points readers there rather than to the 2001 manual's \"United States Orienteering Federation\")",
      "Indiana club websites",
      "International Orienteering Federation map specifications",
    ],
  },
  {
    key: "mc-nwcg-pms475-revision",
    title: "Does NWCG's revision of Basic Land Navigation change anything the course uses?",
    course: "map-and-compass",
    severity: "low",
    question:
      "NWCG says all its publications are under revision. Has a revised PMS 475 been issued, and does it change the pace definition, the declination advice, the GPS chapter or any page this course cites?",
    claim:
      "The course cites PMS 475 (May 2016) by page throughout, read from the Wayback copy of 2024-01-27 because nwcg.gov did not resolve.",
    stakes: "Page locators and dated figures (the 2016 satellite count, Selective Availability) could drift from the current edition.",
    needs: ["The current edition's date", "Any change to the pages cited (pp. ix, 12, 14, 34-38, 45, 66-71, 77, 81-91, 97-103, 111-134, 167-171)"],
    where: ["https://www.nwcg.gov/publications/pms475", "The archived 2016 PDF for comparison"],
  },
  {
    key: "mc-california-ccssm-grade-texts",
    title: "Are 4.MD.6, 4.MD.7, 5.G.2 and 7.G.1 word for word in California's math standards?",
    course: "map-and-compass",
    severity: "medium",
    question:
      "In the California Common Core State Standards for Mathematics (Modified January 2013 Publication Version), do 4.MD.6, 4.MD.7, 5.G.2 and 7.G.1 match the CCSS text exactly, with no California (\"CA\") additions?",
    claim:
      "src/lib/standards/data/ca.ts shows these four codes for California through the shared Common Core math file and says the CDE's modified publication has not yet been compared.",
    stakes: "A teacher reads the standard text on the course page; if California's wording differs, the page shows the wrong words.",
    needs: ["The four standards' text from the CDE document, with page numbers"],
    where: ["California Department of Education, Common Core State Standards for Mathematics (CDE PDF; use an archived copy if cde.ca.gov refuses automated reading)"],
  },
  {
    key: "mc-read-alongside-book-details",
    title: "Which year lesson 36 should give BAM's Army map-reading book",
    course: "map-and-compass",
    lesson: "capstone-your-own-route",
    quote: "Check the edition and year of the copy you find.",
    severity: "low",
    question:
      "Should lesson 36 date the Army book 2022, as BAM's file and the section 8 prompt do, or 2023, as its copyright page prints?",
    claim:
      "Title and copyright pages of BAM's copies, read 2026-10-15. Kals: title page \"Land Navigation Handbook\", subtitle \"The Sierra Club Guide to Map and Compass\", Sierra Club Books, San Francisco, and \"Copyright © 1983 by W.S. Kals\" (PDF pp. 5 and 6); lesson 36 now reads Kals, W. S. (1983), Sierra Club Books. Army: the title page reads \"The Official U.S. Army Map Reading and Land Navigation Handbook\", Department of the Army, Essex, Connecticut (PDF p. 2), so the lesson's title, with \"Handbook\", is right even though the brief and the shelf file name drop the word. Its copyright page (PDF p. 3) reads \"New Lyons Press edition published 2023\" over a 2004 Rowman & Littlefield copyright, while its page footers carry a 7/1/22 production stamp. Lesson 36 now names Lyons Press but keeps (2022) and \"A 2022 printing\", because the section 8 prompt says \"the 2022 Army handbook\" and a prompt reword resets that question's history.",
    stakes: "Low: an APA entry a year off, and a learner may look for the wrong printing.",
    needs: ["BAM's decision: cite (2023) per the copyright page and reword the section 8 prompt, or keep 2022"],
    where: ["BAM's copy of the Army book, copyright page (PDF p. 3)"],
  },
  // ── Surveying: How Land Gets Measured (TOOLS-03) ──────────────────────────────────────────────
  {
    key: "surv-ncei-vincennes-1804",
    title: "NOAA's historic declination for Vincennes in 1804, against Mansfield's 6° 45' E",
    course: "surveying-how-land-gets-measured",
    lesson: "magnetic-declination",
    quote: "This course does not print the answer: the comparison is waiting on a check, and an answer printed here before anyone has done it would only be a guess.",
    severity: "low",
    question:
      "What declination does the NOAA NCEI US Historic Declination Calculator give for Vincennes, Indiana, in 1804, and how does it compare with the 6° 45' E that Jared Mansfield observed there (White, p. 49)?",
    claim:
      "Lesson 9 quotes Mansfield's 6° 45' E and sends the learner to the calculator, deliberately printing no answer. Wilson (1916, p. 12) separately reports 6° 25' E at the Freeman Corner in 1806, which a reviewer may want to compare too.",
    stakes:
      "Low, and that is why it is an exercise rather than a claim: the calculator is 'typically accurate to 30 minutes of arc', so agreement within that margin is all it can show. Printing a guessed value would teach learners to trust a number nobody computed.",
    needs: [
      "The calculator's output for Vincennes (state the latitude and longitude used) for 1804, with the model it reports (USD polynomial or IGRF)",
      "Whether it falls within 30 minutes of 6° 45' E",
      "The date the calculator was run",
    ],
    where: [
      "https://www.ngdc.noaa.gov/geomag-web/#ushistoric (NOAA NCEI)",
      "White (1983), A History of the Rectangular Survey System, p. 49, for Mansfield's figure",
    ],
  },
  {
    key: "surv-ngs-datasheet-tool",
    title: "Which current NGS tool a learner should use to look up a survey mark's datasheet",
    course: "surveying-how-land-gets-measured",
    lesson: "bench-marks-and-the-law",
    quote: "Which NGS tool a learner should use today is waiting on a check, so this course names the agency and not a page.",
    severity: "low",
    question:
      "What is the National Geodetic Survey's current public tool for finding survey marks near a location and opening a mark's datasheet, and what are its steps?",
    claim:
      "Lesson 14 quotes NOAA's classroom activity, whose step-by-step clicks (the 'NGS Datasheet Retrieval Page') describe an older version of the NGS site, so it names the agency but no page.",
    stakes:
      "Low: a learner can still find NGS, but a working link and steps would make the lesson's mark-recovery exercise usable as written.",
    needs: ["The tool's name and URL", "The steps from a place name or coordinates to a datasheet", "The date checked"],
    where: ["https://geodesy.noaa.gov/ (National Geodetic Survey)", "NOAA's current educational materials on survey marks"],
  },
  {
    key: "surv-indiana-legal-survey-statute",
    title: "Does Indiana's statute match the Boone County definition of a 'legal survey'?",
    course: "surveying-how-land-gets-measured",
    lesson: "the-tools-and-the-limits",
    quote: "In Indiana, the Boone County surveyor's office defines a legal survey as \"a survey prepared by a registered land surveyor with notice to all adjoining landowners to resolve property disputes.\"",
    severity: "low",
    question:
      "Does the text of IC 36-2-12-10 (the county surveyor's legal survey record) define a 'legal survey' as the special procedure, with notice to all adjoining owners, used to resolve property disputes, as the Boone County surveyor's page summarizes it?",
    claim:
      "Lesson 2 quotes the Boone County, Indiana, surveyor's page (a Tier B county summary that cites IC 36-2-12 but does not quote it). The statute itself has not been read verbatim: Justia returned 403 during the 2026-10-14 brief, and during the 2026-10-15 fact check FindLaw returned 403 and Justia did not respond. A later 2026-10-15 attempt reached FindLaw's page for sec. 36-2-12-10 only through a summarizing fetch tool (REPORTED, not read): it describes a legal survey record book, a landowner establishing a boundary line by legal survey, notice to adjoining owners by registered or certified mail at least 20 days before the survey and within 10 days after filing, and a 180-day appeal to the circuit court. Whether the statute's own words match the county's phrase 'to resolve property disputes' is still open.",
    stakes:
      "Low to medium. If the county's summary is loose, learners get a wrong legal definition, and if the notice procedure is narrower or broader than the summary says, a learner could think every ordinary retracement survey needs notice to all adjoining owners. Lesson 2 is already marked for the licensed land surveyor's read (QR), who can settle this at the same time.",
    needs: [
      "The text of IC 36-2-12-10, quoted, with the year of the Code read",
      "Whether 'legal survey' is the notice procedure for resolving disputes only, or a broader category",
    ],
    where: [
      "Indiana General Assembly, Indiana Code Title 36, Article 2, Chapter 12 (iga.in.gov)",
      "The licensed land surveyor reviewing lesson 2",
    ],
  },
  {
    key: "surv-manual-chain-foot-update",
    title: "Has BLM moved the Manual's chain from the U.S. survey foot to the international foot?",
    course: "surveying-how-land-gets-measured",
    lesson: "gunters-chain",
    quote: "The Manual defines the chain \"in terms of the U.S. Survey Foot\", and says the difference from the international foot is \"very small, on the order of 2 parts per million\" (sec. 2-43).",
    severity: "low",
    question:
      "Since NIST retired the U.S. survey foot on January 1, 2023, has the Bureau of Land Management issued a Manual update, a supplement or an instruction memorandum that defines the chain for PLSS work in international feet?",
    claim:
      "Lesson 5 quotes the 2009 Manual (sec. 2-43), which defines the chain in U.S. survey feet, and then NIST's page, which says those units (the chain, link, rod, pole, perch and acre among them) were previously defined only in terms of the U.S. survey foot and that from January 1, 2023 relationships are available in terms of the international foot. It does not say whether BLM has changed the Manual.",
    stakes:
      "Low: the sentence is accurate about the 2009 Manual, but if BLM has adopted the international foot the lesson should say 'in its 2009 edition' and name the later instruction.",
    needs: [
      "The BLM document (Manual edition, supplement or instruction memorandum number), its date and the passage, quoted, or a statement that none exists as of the date checked",
    ],
    where: [
      "BLM Cadastral Survey pages and the Manual of Surveying Instructions page (blm.gov)",
      "BLM instruction memoranda on the U.S. survey foot transition",
      "NIST's U.S. survey foot page, 'Resources' and the Federal Register notices it lists",
    ],
  },
  // ── Reading a Land Description (TOOLS-04) ─────────────────────────────────────────────────────
  {
    key: "land-vincennes-office-year",
    title: "The year Indiana's first land office opened at Vincennes: 1804 or 1807?",
    course: "reading-a-land-description",
    lesson: "the-records-and-who-keeps-them",
    quote: "This course states neither year until a primary record settles it, and a check has been filed to do that.",
    severity: "medium",
    question:
      "In what year did the federal land office at Vincennes open for business, as shown by a primary record (the office's first entries, its register's commission, or a Treasury or GLO document)?",
    claim:
      "Lesson 12 reports that IARA's own land-records page says 'The first land office in Indiana opened in 1807 at Vincennes' and, in a list on the same page, 'Vincennes (1804)', and that White (p. 48) summarizes the Act of March 26, 1804 as establishing land offices at Vincennes, Detroit and Kaskaskia. It states neither year.",
    stakes:
      "Medium: the date anchors when the first Indiana purchases could be entered, which matters to anyone dating a family's land purchase from the tract books.",
    needs: [
      "The opening year with the primary record it rests on, quoted, with a locator",
      "Whether the 1804 figure refers to the act establishing the office and the 1807 figure to the first sales, or one of them is simply wrong",
      "Note when reading IARA: its 1804 list says the offices \"were established in Indiana proper\", while its 1807 sentence says the office \"opened\"; confirm or rule out that the two years date different events (lesson 12 now says the page may be dating two events)",
    ],
    where: [
      "The Vincennes tract books on the Indiana Digital Archives (the earliest entry dates)",
      "American State Papers, Public Lands, for the register and receiver appointments",
      "IARA reference staff",
    ],
  },
  {
    key: "land-indiana-civil-vs-survey-townships",
    title: "How Indiana's civil townships relate to its survey townships",
    course: "reading-a-land-description",
    lesson: "the-grid-under-your-roads",
    quote: "How Indiana's civil townships relate to its survey townships, where they match and where they do not, is not something this course has established from a primary source, so it does not claim either way.",
    severity: "low",
    question:
      "What does Indiana law or a primary state source say about how civil townships (units of local government) were drawn relative to the PLSS survey townships, and where do they differ?",
    claim:
      "Lesson 11 separates the two meanings of 'township' and says it has not established how they relate. Indiana Civics (state-civics-in, lesson 5) teaches that every acre lies within a civil township but does not draw the distinction either.",
    stakes:
      "Low, but it is a common confusion: a learner reading a deed's 'T. 17 N.' beside a ballot's township name could assume they are the same unit.",
    needs: ["The governing statute or a state source, quoted, with a locator", "One or two worked examples of a civil township that does and does not match a survey township"],
    where: ["Indiana Code Title 36, Article 6 (townships)", "IARA or the Indiana State Library on township formation", "County commissioners' records of township creation"],
  },
  {
    key: "land-clark-knox-old-survey-grid",
    title: "What the 'old survey grid' is in Clark and Knox counties",
    course: "reading-a-land-description",
    lesson: "the-grid-under-your-roads",
    quote: "Starkey does not say what that \"old survey grid\" was, and this course has not confirmed it from a primary source, so it leaves the question open rather than guess.",
    severity: "low",
    question:
      "What earlier survey sets the diagonal road grid Starkey (1956, p. 193) found in Clark and Knox counties, 'diagonal to the township-range survey but parallel to the old survey grid'? For example, the French and Vincennes-area claims in Knox County, or a grant in Clark County.",
    claim: "Lesson 11 quotes Starkey and leaves the identity of the older grid open.",
    stakes: "Low: a sentence of explanation, but a guessed one would put an unverified claim about pre-federal land titles in front of learners.",
    needs: ["The survey or grant that sets each county's older grid, from a primary source or the Manual's tables, with a locator"],
    where: [
      "The 2009 Manual, table 3-2 and its notes on private land claims",
      "White (1983), on the French claims at Vincennes and on grants outside the rectangular system",
      "The original plats for Knox and Clark counties at IARA or the Internet Archive collection",
      "Lead, not a source for the grid itself: IARA's land-records page ('Land Records at the Indiana State Archives') says the only Indiana lands not federally surveyed and sold before settlement are \"the lands around Vincennes settled by the French and George Rogers Clark's Grant around Clarksville\", the same two counties Starkey names",
    ],
  },
  {
    key: "land-indiana-outside-rectangular-survey",
    title: "How much of Indiana lies outside the rectangular survey, and how is it described?",
    course: "reading-a-land-description",
    lesson: "survey-before-sale",
    quote: "If you own land in Indiana, or rent it, or pay taxes on it, its description almost certainly begins with this survey.",
    severity: "low",
    question:
      "Which Indiana lands were never part of the rectangular (PLSS) survey, such as Clark's Grant in Clark County and the French claims and Vincennes Tract lots at Vincennes, how large are they, and are their parcels described today by metes and bounds or by some other system?",
    claim:
      "Lesson 1 says an Indiana parcel's description 'almost certainly' begins with the PLSS survey. The hedge exists because the course has not sized the exceptions. IARA's land-records page names two ('the lands around Vincennes settled by the French and George Rogers Clark's Grant around Clarksville') but gives no area.",
    stakes:
      "Low: the hedge is honest, but a learner in Clark or Knox County may hold a description that does not begin with a township and range at all, and the course does not yet tell them so.",
    needs: [
      "The exceptions named and sized (acres or townships), each from a primary or federal source, with a locator",
      "Whether parcels in those areas are described by metes and bounds, by numbered grant lots, or both, with one public-record example",
    ],
    where: [
      "White (1983), on Clark's Grant and the Vincennes donation lands",
      "The 2009 Manual, on private land claims and nonrectangular surveys (sec. 10-33 and its notes)",
      "IARA and Indiana State Library documentation of the Clark's Grant and Vincennes surveys",
      "American State Papers, Public Lands, for the Vincennes claims",
    ],
  },
  {
    key: "land-wells-cornerstone-dates",
    title: "Were Wells County's government corners really set between 1805 and 1823?",
    course: "reading-a-land-description",
    lesson: "a-visit-to-the-county-surveyor",
    quote: "Wells County adds that its corners \"are usually found near the centerlines of the County's roads,\" and counts 1,384 cornerstones set by government surveyors between 1805 and 1823.",
    severity: "low",
    question:
      "In what years did the original government surveyors actually set the section and quarter corners in the townships that make up Wells County, Indiana, according to the original field notes and plats?",
    claim:
      "Lessons 11 and 13, and two section 3 quiz items, repeat the Wells County surveyor's page: '1384 cornerstones in Wells County that was originally set by Government Land Surveyors starting in 1805 finishing in 1823'. The 1805 start may describe Indiana's surveys in general rather than this county's: the course has not confirmed when the land that became Wells County was ceded or first surveyed.",
    stakes:
      "Low: the count and the end year are the county's own, but if the start year is not Wells County's, the course presents a statewide date as a county fact.",
    needs: [
      "The earliest and latest dates corners were set in the Wells County townships, quoted from the field notes with township, range and page",
      "If the work began after 1805, lesson 13's sentence recast as the county page's own statement",
    ],
    where: [
      "Internet Archive collection 'Indiana PLSS Notes and Plats' (archive.org/details/@indiana_historical_land_records)",
      "National Archives catalog 566714 (compiled Indiana land survey notes)",
      "IndianaMap's Historical Indiana PLSS Township Record Viewer",
      "The Wells County Surveyor's Office",
    ],
  },
  {
    key: "land-moved-vs-lost-corner",
    title: "Is a slightly moved corner worse than a lost one?",
    course: "reading-a-land-description",
    lesson: "a-visit-to-the-county-surveyor",
    quote: "Disturbing a government survey corner can be a federal crime (18 U.S.C. 1858), and a corner moved even a little can do more harm than one lost, because the next person to measure from it may inherit the error without knowing it.",
    severity: "low",
    question:
      "Does the Manual of Surveying Instructions, a court decision or a surveying text compare a disturbed or moved original corner with a lost one, and say which does more harm to later surveys?",
    claim:
      "Lesson 13 says a corner moved a little 'can do more harm than one lost'. The reasoning (a lost corner is restored by proportionate measurement, Manual sec. 7-1, while a moved one may be accepted as found) is the course's own; no fetched source ranks the two. The section 3 quiz prompt 'Why is a corner moved a little worse than one lost?' still states it flatly.",
    stakes:
      "Low: the advice (never move a corner) stands either way, but the comparison is presented to learners without a source.",
    needs: [
      "A passage that compares a moved or disturbed corner with a lost one, quoted, with a locator; or a statement that none was found, in which case the hedge stays",
    ],
    where: [
      "The 2009 Manual, chapter V (obliterated corners and evidence) and chapter VI",
      "Court decisions on disturbed original monuments",
      "The licensed land surveyor reviewing the course",
    ],
  },
  // ── Cinema-look camera rig (CREW-04), filed 2026-10-21 ───────────────────────────────────────────
  // Answers read back 2026-10-22 from cloud-briefs/crew-04/research/05-research-check-answers.md
  // (every source fetched 2026-10-21).
  // megalodon-trademark was CLOSED 2026-10-22, resolved by BAM's decision of 2026-10-21 to use the safe
  // title "Cinema-look camera rig" (course file and seed-courses.ts). USPTO findings, read 2026-10-21 in
  // tmsearch.uspto.gov and TSDR: the word mark "megalodon" returned 31 records live and dead ("megalodon*"
  // 32, "megladon*" 7, "megaladon*" 0). No live registration or application covers cameras, camera
  // supports, gimbals or broadcast services, and nothing is filed in class 38. Live records nearest the
  // course: MEGALODON, Reg. No. 7,764,736 (serial 79413156), Panorama Antennas Limited, class 9
  // "Antennas; coaxial cables", registered Apr. 22, 2025 (Madrid, IR 1830264); MEGLADON, Reg. No.
  // 2,814,890 (serial 76513525), Megladon Manufacturing Group, class 9 signal transmission paths
  // (optical and metal cables), registered Feb. 17, 2004, renewed; MEGALODON, Reg. No. 5,173,007 (serial
  // 86981713), Feld Motor Sports, class 41 motor sports entertainment, registered Mar. 28, 2017, renewed
  // (Feld also holds live class 25 and 28 registrations). Dead class 9 and 41 records (Defiant Studios,
  // Megalodon Studios, LG Electronics, Megalodon Sports & Entertainment, Megalodon Pictures) carry no
  // current rights. The search does not cover common-law or state use and is not a clearance opinion.
  // Lesson 1 keeps "Megalodon" only as the industry nickname, cited to Dachman (2021).
  {
    key: "megalodon-fx3-hdmi-bit-depth",
    title: "Color sampling of the FX3's HDMI output",
    course: "cinema-look-camera-rig",
    lesson: "recording-power-and-heat",
    quote: "Sony's help guide does not state the color sampling of the HDMI signal (4:2:2 or 4:2:0).",
    severity: "low",
    question: "What color sampling (4:2:2 or 4:2:0) does the Sony FX3 / FX3A send over HDMI, in HDMI-only mode and while recording to the card?",
    claim:
      "NARROWED 2026-10-22. Bit depth is now taught from Sony's help guide (HDMI output settings page): 10-bit in HDMI-only mode, and following the record setting while recording. Only the sampling stays hedged: lesson 8 tells learners to check 4:2:2 on the receiving monitor or converter before promising it.",
    stakes: "Low: a shader gets less color latitude than promised.",
    needs: ["A Sony page, manual section or support answer stating the HDMI color sampling, with its locator"],
    where: ["Sony support for the ILME-FX3 and ILME-FX3A", "An external recorder maker's FX3 compatibility page (Atomos), as a secondary check"],
  },
  {
    key: "megalodon-gimbal-modes",
    title: "Which gimbal follow mode sideline operators use",
    course: "cinema-look-camera-rig",
    lesson: "what-a-gimbal-does",
    quote: "No network, operator or trade-press account found for this course says which mode sideline specialty operators actually use.",
    severity: "low",
    question: "Which follow mode, follow speed and deadband settings do sports specialty operators use on a handheld gimbal during live play?",
    claim:
      "NARROWED 2026-10-22. What each mode does (PF, PTF, FPV, Custom, Lock), re-centering, Sport Mode and the selfie-tap risk are now taught in lesson 13 from DJI's RS 4 / RS 4 Pro user manual (2024), pp. 25 to 34. Only operator practice stays open.",
    stakes: "Low: a gap in practice, not a wrong claim.",
    needs: ["An experienced operator's account or a trade-press source naming the modes used on a sideline"],
    where: ["The qualified reviewer named in lesson 16's marker", "Sports Video Group coverage of RF handheld operators"],
  },
  {
    key: "megalodon-sideline-practice",
    title: "How a utility spots a handheld specialty operator on a sideline",
    course: "cinema-look-camera-rig",
    lesson: "running-a-sideline",
    quote: "No league or network document this course found says how a utility spots a handheld operator.",
    severity: "high",
    question: "How does a utility or spotter work with a handheld RF gimbal operator on a live sideline (position, signals, when to pull the operator back), and where should the operator stand during live play?",
    claim:
      "NARROWED 2026-10-22. Lesson 16 now cites the rule books: NFL 2026 Rule 13-1-4 and 13-1-6, MLB 2026 Rules 4.07(a) and 8.01(e) (both VERIFIED), and the NCAA 2026 rule book's Rules 1-2-3-b and 1-2-4-d, read in a complete copy hosted by an officials' association (REPORTED for the host; quoted with that attribution). It quotes two accounts as accounts: BBC Studioworks' 2023 Steadicam risk assessment and a 2019 Ringer profile of a Fox handheld operator. No league, network or crew-safety source describes spotting, so the lesson keeps its QR marker.",
    stakes: "High: an operator walking backward on a live field can be hurt or hurt a player.",
    needs: ["Spotting practice from an experienced sports operator or a network's written camera-safety guidance, with locator"],
    where: ["The qualified reviewer named in lesson 16's marker", "Network camera-operator safety guidance", "The NCAA's own hosted copy of the 2026 rule book, to upgrade the NCAA lines to VERIFIED"],
  },
  {
    key: "megalodon-bolt6-6ghz-class",
    title: "Which FCC 6 GHz device class the Teradek Bolt 6 uses in the US",
    course: "cinema-look-camera-rig",
    lesson: "frequency-coordination-and-licenses",
    quote: "but its pages read for this course do not say which class its US 6 GHz mode uses.",
    severity: "medium",
    question:
      "Under 47 C.F.R. 15.407, is the Teradek Bolt 6 (LT and XT) certified in the US as a low-power indoor, very-low-power or standard-power 6 GHz device, and may it be used outdoors (an open-air stadium) on 6 GHz?",
    claim:
      "Lesson 20 says Teradek enables the Bolt 6's 6 GHz channels for the US (Teradek, 2025) but does not say which device class, and tells learners to check the FCC grant before relying on 6 GHz in an open-air stadium, because low-power indoor devices \"are limited to indoor locations.\"",
    stakes: "Medium: an operator could run a link outdoors in a mode the FCC limits to indoor use.",
    needs: ["The FCC ID and grant for the Bolt 6 transmitter, with the 6 GHz device class and any outdoor restriction, with locator"],
    where: ["FCC Equipment Authorization search (apps.fcc.gov/oetcf/eas)", "Teradek's Bolt 6 user guide and regulatory pages"],
  },
  // ── Arena transmission (CREW-05), filed 2026-10-22 ─────────────────────────────────────────────────
  {
    key: "crew05-local-vs-national",
    title: "How local and national broadcasts differ on the arena map",
    course: "arena-transmission",
    lesson: "who-sends-what-on-game-night",
    quote: "No source in this course's research covers that, so this lesson leaves it out.",
    severity: "medium",
    question: "On a league game night, how does the signal path and the division of ownership differ between a local (regional) broadcast and a national one, at league level rather than at one named venue?",
    claim: "Lesson 1 leaves the local/national difference out; the brief's outline section 1 lists it.",
    stakes: "Medium: a gap in the map, not a wrong claim.",
    needs: ["A league-level or trade-press source describing both paths, with locator, that names no single team's venue"],
    where: ["Sports Video Group coverage of league production workflows", "League media operations pages", "The qualified reviewer", "cloud-briefs/crew-05/research/03-research-check-answers.md, check 1 (REPORTED, partial: regional programming rides the network (Carlson, 2026); path difference still open)"],
  },
  {
    key: "crew05-venue-parties",
    title: "What the truck, the venue's broadcast staff and the rights holder own at an arena",
    course: "arena-transmission",
    lesson: "who-sends-what-on-game-night",
    quote: "This course has no source that says what each one owns at any arena.",
    severity: "low",
    question: "At a league arena on game night, which systems and handoffs does the production truck own, which does the venue's broadcast staff own, and which does the rights holder own?",
    claim: "Lesson 1 marks all three parties \"to confirm.\"",
    stakes: "Low: learners are told to ask on the job.",
    needs: ["A league-level source with locator, naming no team or venue"],
    where: ["League job postings and media operations pages", "The qualified reviewer", "cloud-briefs/crew-05/research/03-research-check-answers.md, check 2 (STILL OPEN: trade press confirms the parties coordinate, not who owns what)"],
  },
  {
    key: "crew05-tracking-data-on-network",
    title: "Does optical tracking data travel on the league arena network?",
    course: "arena-transmission",
    lesson: "replay-tracking-and-referee-comms",
    quote: "That is consistent with tracking data, but it does not show it.",
    severity: "low",
    question: "Does Hawk-Eye tracking data leave the arena over HSAN, or over a separate path?",
    claim: "Lesson 4 says no source shows tracking data riding HSAN.",
    stakes: "Low.",
    needs: ["An NBA, AT&T or Hawk-Eye statement on how tracking data leaves the arena, with locator"],
    where: ["NBA Communications releases", "Hawk-Eye Innovations case studies", "Sports Video Group", "cloud-briefs/crew-05/research/03-research-check-answers.md, check 3 (STILL OPEN: Hawk-Eye's general design streams camera video to cloud software (Reddy et al., 2025); this league's path not named)"],
  },
  {
    key: "crew05-third-generation",
    title: "HSAN's third generation",
    course: "arena-transmission",
    lesson: "generations-and-the-timeline",
    quote: "This course found no source.",
    severity: "low",
    question: "When was HSAN's third generation built, by whom, and what did it change?",
    claim: "Lesson 3's generations table leaves the third generation blank.",
    stakes: "Low: history.",
    needs: ["A dated trade-press or league source, with locator"],
    where: ["Sports Video Group archive", "NBA Communications archive", "cloud-briefs/crew-05/research/03-research-check-answers.md, check 4 (STILL OPEN: only the league's \"point-to-point networks to a full network\" line (Carlson, 2026))"],
  },
  {
    key: "crew05-multicast-definitions",
    title: "Confirm the multicast lab's likely-causes table and expected results",
    course: "arena-transmission",
    lesson: "a-multicast-lab",
    quote: "No source this course read gives a broadcast troubleshooting list, so these are reasoned from the mechanisms above.",
    severity: "medium",
    question: "Are lesson 11's likely causes and first checks for \"receiver joined, no picture\" and \"every port is flooded\" right in broadcast practice, and does the lab behave as the lesson expects on a real snooping switch?",
    claim: "Definitions of multicast, groups, IGMP join and leave, the querier, snooping, PIM and SSM are now taught in lesson 9 from RFCs 1112, 2236, 3376, 4541, 4607 and 7761 (VERIFIED, answers file check 6). Lesson 11's symptom table is reasoned from those mechanisms (REPORTED, tag I) and marked QR; no broadcast-specific troubleshooting source was found, and SMPTE EMIP module 1.3's text sits behind enrollment.",
    stakes: "Medium: a learner could chase the wrong first check under a clock.",
    needs: ["The qualified reviewer's confirmation or correction of each table row", "Or a broadcast troubleshooting source with locator"],
    where: ["SMPTE Essentials of Media over IP, module 1.3", "The qualified reviewer", "cloud-briefs/crew-05/research/03-research-check-answers.md, check 6"],
  },
  {
    key: "crew05-lab-switch-snooping",
    title: "Does the suggested lab switch have an IGMP querier?",
    course: "arena-transmission",
    lesson: "a-multicast-lab",
    quote: "Neither the datasheet nor the manual lists an IGMP querier setting.",
    severity: "low",
    question: "Does the NETGEAR GS308E act as an IGMP querier (or keep groups alive with no querier); if not, which low-cost managed switch has a querier function, at what dated price?",
    claim: "Snooping is now VERIFIED (datasheet p. 2: IGMP snooping v1, v2 and v3; manual pp. 46 to 48: on by default, VLAN 1, unknown multicast allowed). Lesson 11 tells learners the documents list no querier and to record whether a joined stream drops out.",
    stakes: "Low: the lab may show a stream dropping out, which the lesson already warns about.",
    needs: ["A NETGEAR document or tested result on querier behavior, with locator", "A dated price for a querier-capable alternative from its maker's page"],
    where: ["NETGEAR GS308Ev4 user manual and support pages", "cloud-briefs/crew-05/research/03-research-check-answers.md, check 7"],
  },
  {
    key: "crew05-arena-handoff-format",
    title: "What format an arena hands to the league network (the 250 Mbps puzzle)",
    course: "arena-transmission",
    lesson: "bandwidth-math",
    quote: "So treat it as a reasoned guess: a compressed codec, possibly JPEG XS, at a ratio that depends on the picture format.",
    severity: "medium",
    question: "In what format, and at what bitrate, does an arena hand game video to HSAN: uncompressed, JPEG XS, JPEG 2000 or another codec?",
    claim: "Lesson 14 works the arithmetic (2.486 Gbps against \"about 250 megabits per second\") and labels the codec a guess; marked QR. It adds REPORTED context: the league tested JPEG XS on HSAN in 2024 (Dachman, 2024), a broadcaster found JPEG XS not visually lossless at 10:1 on live sports (BT, 2022), and a 1080i59.94 format would make 250 Mbps about 5:1. Neither the codec nor the picture format is sourced.",
    stakes: "Medium: the lesson's reading of the quote could be wrong.",
    needs: ["A primary statement from the NBA, AT&T or a vendor naming the codec and the picture format (1080p or 1080i), with locator"],
    where: ["NBA and AT&T technical statements", "Sports Video Group interviews with league technology staff"],
  },
  {
    key: "crew05-h264-hevc",
    title: "H.264 and HEVC as contribution codecs",
    course: "arena-transmission",
    lesson: "bandwidth-math",
    quote: "Other common codecs, such as H.264 and HEVC, are not covered in this course's research, so this lesson does not discuss them.",
    severity: "low",
    question: "Where do H.264 and HEVC fit in live sports contribution, against JPEG 2000 and JPEG XS?",
    claim: "Lesson 14 leaves H.264 and HEVC out; the brief's outline section 4 lists them.",
    stakes: "Low.",
    needs: ["A citable comparison with locators"],
    where: ["SMPTE and AIMS material", "Vendor white papers", "cloud-briefs/crew-05/research/03-research-check-answers.md, check 11 (REPORTED: vendor and broadcaster white papers (JPEG, n.d.; BT, 2022; Appear, 2022; Van Roy, 2020))"],
  },
  {
    key: "crew05-limits-exceeded",
    title: "What a viewer sees when an ST 2110 stream loses packets",
    course: "arena-transmission",
    lesson: "packets-and-pacing",
    quote: "No source this course read describes it, so this lesson does not.",
    severity: "low",
    question: "When an ST 2110 receiver loses packets (an oversized packet that cannot cross a hop, or a burst dropped by a full buffer), what does the picture do: freeze, glitch or go black, and does it depend on the receiver?",
    claim: "Lesson 15 now teaches the mechanics (no fragmenting, MAXUDP, buffer drops, no resend; VERIFIED, answers file check 12) and says no source describes the picture symptom.",
    stakes: "Low: extension material.",
    needs: ["A maker's or broadcaster's description of receiver behavior on packet loss, with locator"],
    where: ["ST 2110 receiver manuals and white papers", "The qualified reviewer", "cloud-briefs/crew-05/research/03-research-check-answers.md, check 12"],
  },
  {
    key: "crew05-unchecked-course-details",
    title: "Unchecked study-path details: Cisco hours and the next ST 2110 cohort",
    course: "arena-transmission",
    severity: "low",
    question: "How many hours is Cisco Networking Academy's Networking Basics, by Cisco's own page, and when is the next Understanding SMPTE ST 2110 cohort?",
    claim: "Lesson 7 says the Cisco hours were not checked, and lesson 16 tells learners to check SMPTE's page for the next cohort. SMPTE dues are now taught in lesson 16 (VERIFIED, answers file check 13). A library guide lists \"Networking Basics (25 hours)\" (REPORTED; Cisco's own page loads its details with JavaScript), and no cohort after July 21, 2026 was listed.",
    stakes: "Low.",
    needs: ["Cisco's own hours figure with the page and date read", "The next cohort date from SMPTE's page"],
    where: ["netacad.com course page", "smpte.org/virtual-course/st2110", "cloud-briefs/crew-05/research/03-research-check-answers.md, check 13"],
  },
  // ── Arena transmission (CREW-05), sections 5 to 7, filed 2026-10-22 ─────────────────────────────────
  {
    key: "crew05-ptp-grandmaster",
    title: "How a PTP grandmaster is chosen and what happens when it fails",
    course: "arena-transmission",
    lesson: "one-clock-ptp",
    quote: "How a grandmaster is chosen, and what happens when it fails, is not in this course's sources.",
    severity: "medium",
    question: "In an ST 2110 plant, how is the PTP grandmaster chosen, and what do followers do when it fails or a second clock takes over?",
    claim: "Lesson 17 names the grandmaster from the SDP's ts-refclk line (SMPTE ST 2110-10 section 8.2) and leaves selection and failover out; marked QR.",
    stakes: "Medium: a learner reading a status screen during a clock change would not know what normal looks like.",
    needs: ["A citable explanation (SMPTE ST 2059-2, IEEE 1588, SMPTE EMIP module 2.2 or a vendor white paper) with locators and rights tier"],
    where: ["SMPTE Essentials of Media over IP, module 2.2", "SMPTE ST 2059-1 and -2", "The qualified reviewer"],
  },
  {
    key: "crew05-ptp-status-readings",
    title: "What PTP lock, offset and jitter mean, and what healthy readings look like",
    course: "arena-transmission",
    lesson: "one-clock-ptp",
    quote: "This course's sources name them but do not define them or say what a healthy reading looks like.",
    severity: "medium",
    question: "On a PTP status screen, what do lock, offset and jitter mean, and what ranges count as healthy in an ST 2110 plant and in a home lab with linuxptp?",
    claim: "Lessons 17 and 18 name the three readings from SMPTE's Practical Lab objectives and send learners to EMIP module 2.2; lesson 18 says the course has no source on how close a home lab should get. Both marked QR.",
    stakes: "Medium: the timing lab's write-up has no answer key.",
    needs: ["Definitions and typical values with locators", "What a healthy linuxptp log between two Linux hosts looks like, with its source"],
    where: ["SMPTE EMIP module 2.2", "linuxptp documentation (linuxptp.nwtime.org)", "The qualified reviewer"],
  },
  {
    key: "crew05-genlock",
    title: "Genlock and how an arena bridges it to PTP",
    course: "arena-transmission",
    lesson: "one-clock-ptp",
    quote: "This course's sources do not cover genlock, or how an arena bridges it to PTP, so this lesson leaves it out.",
    severity: "low",
    question: "What is genlock (house reference), and how does a hybrid SDI and ST 2110 plant derive it from or align it to PTP?",
    claim: "Lesson 17 leaves genlock out; the brief's outline section 5 lists \"PTP and genlock.\"",
    stakes: "Low: a gap in section 5, not a wrong claim.",
    needs: ["A citable explanation with locators (SMPTE ST 2059-1 or a vendor white paper)"],
    where: ["SMPTE ST 2059-1", "SMPTE EMIP Part 2", "Vendor sync-generator white papers"],
  },
  {
    key: "crew05-fiber-handling",
    title: "Sourced fiber handling: connector types, inspection and cleaning steps, polarity, light levels",
    course: "arena-transmission",
    lesson: "fiber-on-the-map",
    quote: "Polarity and light levels | Not covered by this course's sources",
    severity: "high",
    question: "From a citable source, how does one identify LC, SC and ST connectors, inspect and clean a connector end, keep polarity right on a duplex link, and read light levels?",
    claim: "Section 6 names these as goals (lessons 20 to 22) and sends learners to FOA's free Fiber U courses; it states no handling steps. Lesson 22 is marked for a practitioner and a QR.",
    stakes: "High: section 6 cannot teach its hands-on subject until this is sourced, and a fiber step learned wrong damages gear.",
    needs: ["Handling steps and definitions with locators from FOA (Fiber U or the FOA Guide) or an IEC or TIA document, with rights tier", "Connector photos with licences, for :::figure lines"],
    where: ["FOA Guide (thefoa.org/tech/ref)", "Fiber U Connector Inspection and Cleaning", "The qualified reviewer and practitioner named in lesson 22"],
  },
  {
    key: "crew05-laser-safety",
    title: "Fiber and visual fault locator eye-safety rules",
    course: "arena-transmission",
    lesson: "a-fiber-kit-and-first-lab",
    quote: "That precaution is this course's, not a quoted rule.",
    severity: "high",
    question: "What are the sourced eye-safety rules for working with optical fiber and a visual fault locator (for example the laser class of a typical VFL, and whether to look into a fiber end), with locators?",
    claim: "Lesson 22 states no sourced safety rule. Until one arrives it sets the course's own precaution: finish FOA's Fiber Optic Safety course first, never look into a fiber end or connector, never point the fault locator at anyone.",
    stakes: "High, research tier 2: eye injury. The precaution is conservative, but the lesson cannot ship to learners on an unsourced safety line.",
    needs: ["The FOA fiber safety rules, quoted with locator", "The FIS Mini VFL's laser class from its maker's page or manual"],
    where: ["Fiber U Fiber Optic Safety course and the FOA Guide's safety page", "Fiber Instrument Sales product manual", "ANSI Z136 or IEC 60825-2 summaries (Tier C, cite only)"],
  },
  {
    key: "crew05-loss-budget",
    title: "How to work a fiber link loss budget",
    course: "arena-transmission",
    lesson: "where-to-learn-fiber",
    quote: "This lesson names the goals; FOA's courses teach the how.",
    severity: "medium",
    question: "How is a fiber link loss budget calculated in decibels (connector, splice and per-kilometer losses against a power budget), with a worked example from a citable source?",
    claim: "Lesson 21 sets \"explain a link loss budget in decibels in plain words\" as a goal and points to FOA's MiniCourses, which cover dB and loss budgets; no worked example is given.",
    stakes: "Medium: the brief's outline lists loss budgets.",
    needs: ["A worked loss-budget example with typical loss values and locators"],
    where: ["FOA Guide, loss budget pages", "Fiber U MiniCourses"],
  },
  {
    key: "crew05-fiber-kit-unpriced",
    title: "Unpriced fiber kit items",
    course: "arena-transmission",
    lesson: "a-fiber-kit-and-first-lab",
    quote: "An LC adapter for the fault locator, which may be needed | Not confirmed",
    severity: "low",
    question: "Does the FIS Mini Visual Fault Locator need an LC adapter for LC patch cords, and what do that adapter, two short LC patch cords and a basic connector inspection scope cost on their sellers' pages?",
    claim: "Lesson 22 lists these as not confirmed or not priced.",
    stakes: "Low: the kit total is an underestimate until they are priced.",
    needs: ["Each item's price and page, with the date read"],
    where: ["fiberinstrumentsales.com", "fibercablesdirect.com"],
  },
  {
    key: "crew05-monitoring-tools",
    title: "What a multiviewer, an IP probe and a video analyzer show",
    course: "arena-transmission",
    lesson: "feed-check-in",
    quote: "This course's sources name them but do not describe what each shows, so this lesson does not.",
    severity: "low",
    question: "What does each of the three monitoring tools named on the league's support posting show an operator during feed check-in, from a citable source?",
    claim: "Lesson 23 names the tools from the posting (NBA, 2026b) and tells learners to ask to be shown them on a shadow shift; marked QR.",
    stakes: "Low.",
    needs: ["A vendor or SMPTE description of each tool with locator"],
    where: ["Vendor product pages for ST 2110 probes and multiviewers (Tier B)", "The qualified reviewer"],
  },
  {
    key: "crew05-traffic-shaping-tool",
    title: "Which Linux tool adds packet loss for the SRT lab",
    course: "arena-transmission",
    lesson: "seeing-loss-rtp-and-srt",
    quote: "Which traffic-shaping tool to use is not in this course's sources, so this lesson does not name one.",
    severity: "low",
    question: "Which Linux tool (for example tc with netem) adds controlled packet loss for a home lab, and where is its documentation?",
    claim: "Lesson 25's SRT lab tells learners to add packet loss with a Linux traffic-shaping tool of their choice.",
    stakes: "Low.",
    needs: ["The tool's official documentation page with the loss option, with locator"],
    where: ["The Linux man pages for tc and netem", "The Linux Foundation's netem page"],
  },
  {
    key: "crew05-practice-procedures",
    title: "Confirm the practice check-in, status update and report outlines against real practice",
    course: "arena-transmission",
    lesson: "status-calls-and-reports",
    quote: "The six parts are a teaching frame, not a league standard:",
    severity: "low",
    question: "Do the practice check-in checklist (lesson 23), the source/transport/receiver sort (lesson 24), the six-part status update and the root cause analysis outline (lesson 26) match how a league or truck engineer in charge actually works?",
    claim: "Section 7 teaches these as labeled teaching frames built from the earlier lessons and the league's postings; lessons 23 and 26 are marked QR.",
    stakes: "Low: they are labeled as practice, and learners are told the employer's procedure wins.",
    needs: ["The reviewer's confirmation or corrections", "Or a published broadcast operations procedure with locator"],
    where: ["The qualified reviewer", "SMPTE or SVG operations material"],
  },
  // ── Cables and Connectors (CREW-00), filed 2026-10-26 ──────────────────────────────────────────────
  {
    key: "crew00-mismatch-arithmetic",
    title: "The 75 against 50 ohm mismatch arithmetic",
    course: "cables-and-connectors",
    lesson: "it-fits-and-it-reflects",
    quote: "This is standard transmission-line arithmetic, not a figure from a source read for this course, and the reviewer will confirm it.",
    severity: "medium",
    question: "Is it right that a 50-ohm part in a 75-ohm line gives a reflection coefficient of 0.2, a VSWR of 1.5 and about 14 dB of return loss, worse than the 15 dB Belden specifies for 1694A at 4.5 to 6 GHz?",
    claim: "Lesson 2 works (75 - 50) / (75 + 50) = 0.2, VSWR 1.5, and reads 13.98 dB from Canare's conversion table, then compares it with Belden 1694A's 15 dB minimum return loss.",
    stakes: "Medium: the lesson's argument that a 50-ohm barrel in an SDI path matters rests on this arithmetic. The Canare and Belden numbers are verified; the formula is not from a fetched source.",
    needs: ["A maker's or textbook's statement of the reflection-coefficient and VSWR formulas with locator, or the reviewer's sign-off"],
    where: ["The qualified reviewer (a broadcast engineer)", "Amphenol RF's FAQ on 50 and 75 ohm connectors (403 on 2026-10-26; open in a browser)", "A coax maker's application note on return loss"],
  },
  {
    key: "crew00-bnc-mating-damage",
    title: "Does mating a 50-ohm BNC plug with a 75-ohm BNC jack damage either?",
    course: "cables-and-connectors",
    lesson: "it-fits-and-it-reflects",
    quote: "Whether pushing a 50-ohm plug into a current 75-ohm jack can damage it is a question this course leaves open.",
    severity: "medium",
    question: "Does pushing a 50-ohm BNC plug into a current 75-ohm BNC jack (or the reverse) damage either connector, or is that only true of older parts?",
    claim: "Lesson 2 cites DDK (the two intermate) and one reseller's page (75-ohm BNCs mate with 50-ohm ones \"with no damage\"), and leaves the damage question open.",
    stakes: "Medium: a learner may mix parts freely, or refuse a safe adapter, on the strength of forum claims.",
    needs: ["A connector maker's statement (Amphenol, Canare, Trompeter) with locator"],
    where: ["Amphenol RF FAQ \"Can I use 50 ohm connectors in a 75 ohm system?\" (403 on 2026-10-26)", "Canare's connector catalog notes", "The qualified reviewer"],
  },
  {
    key: "crew00-hdmi-max-length",
    title: "Is there a maximum passive HDMI cable length?",
    course: "cables-and-connectors",
    lesson: "hdmi-and-displayport-where-they-stop",
    quote: "Neither HDMI LA page read for this course gives a maximum length in meters.",
    severity: "low",
    question: "Does the HDMI specification, or an HDMI LA page, set a maximum passive length in meters for any HDMI cable category (Standard, High Speed, Premium High Speed, Ultra High Speed)?",
    claim: "Lesson 6 gives no HDMI length; it quotes HDMI LA that Ultra High Speed cables longer than \"a few meters\" are likely to need to be active.",
    stakes: "Low: the lesson is cautious, but a learner asking \"how far?\" gets no number.",
    needs: ["A maximum length per cable category from HDMI LA or the specification's public summary, with locator"],
    where: ["hdmi.org cable pages and FAQ", "The HDMI LA blog post's byline (open question in research file 01, check 12)"],
  },
  {
    key: "crew00-reference-termination",
    title: "When does crew add a 75-ohm terminator to a reference chain by hand?",
    course: "cables-and-connectors",
    lesson: "reference-timecode-and-return-video",
    quote: "Whether you add a terminator by hand on other gear is your engineer's house rule; the reviewer will confirm the wording before release.",
    severity: "medium",
    question: "On gear whose reference input is bridged or loop-through without automatic termination, must the last device in the chain be fitted with a 75-ohm terminator by hand, and is that a universal rule or a house rule?",
    claim: "Lesson 7 reasons from Sony's auto-terminating loop-through and Ikegami's \"75Ω bridged connection\" that the last device in a reference chain must be terminated in 75 ohms, and leaves manual termination to the house rule.",
    stakes: "Medium: an unterminated or double-terminated reference chain is a common cause of sync trouble; a wrong rule here would be repeated on every truck.",
    needs: ["A maker's manual stating the termination rule for a loop-through reference input, with locator", "Or the reviewer's sign-off on the lesson's wording"],
    where: ["Sync generator and CCU manuals (Tektronix SPG8000A, Grass Valley; both unreachable on 2026-10-26)", "The qualified reviewer"],
  },
  {
    key: "crew00-ltc-connectors",
    title: "Which connectors carry LTC on current broadcast gear, and at what level?",
    course: "cables-and-connectors",
    lesson: "reference-timecode-and-return-video",
    quote: "This course has no source that lists which connector carries LTC on current broadcast gear, so read the device's panel.",
    severity: "low",
    question: "On current broadcast cameras, recorders and sync generators, which connectors carry linear timecode (BNC, XLR, LEMO), and at what level?",
    claim: "Lesson 7 cites a BNC timecode input on Blackmagic's URSA Broadcast G2 and QSC's description of LTC as an audio signal, and gives no list of connectors.",
    stakes: "Low: learners are told to read the panel.",
    needs: ["Two or three makers' spec pages naming the LTC connector and level, with locators"],
    where: ["Sony, Grass Valley, AJA and Blackmagic spec sheets", "Sync generator manuals"],
  },
  {
    key: "crew00-triax-single-cable",
    title: "Do all of a triax system's signals and the camera's power share the one triax?",
    course: "cables-and-connectors",
    lesson: "the-ccu-and-triax",
    quote: "The reviewer will confirm this against a triax system manual before release.",
    severity: "low",
    question: "In a triax camera system such as Ikegami's BST-55 and DTA-55, do reference, returns, intercom, program sound, tally, the data trunk and the camera head's power all travel on the single triax cable?",
    claim: "Lesson 8 reasons from Ikegami's BST-55 page (the triax is the only link, and the base station lists all those signals and \"Power for camera head: less than 180VA\") that everything shares one triax.",
    stakes: "Low: the reasoning is strong, but no manual read for the course says it in words.",
    needs: ["A triax system manual stating what the triax carries, with locator"],
    where: ["Grass Valley LDK and LDX triax manuals (403 on 2026-10-26)", "Ikegami DTA-55 manual", "The qualified reviewer"],
  },
  {
    key: "crew00-triax-connectors",
    title: "Which connectors terminate triax, and do the families intermate?",
    course: "cables-and-connectors",
    lesson: "the-ccu-and-triax",
    quote: "Whether other triax connector families mate with one another is a question this course leaves open.",
    severity: "low",
    question: "What connector families terminate triax on current camera systems (Fischer 1051 and others), and do they intermate?",
    claim: "Lesson 8 cites Fischer's claim that its 1051 Triax HD Pro+ is backward compatible with genuine 1051 parts, and leaves intermating between families open.",
    stakes: "Low: learners are told to match the connector to the camera system.",
    needs: ["A connector maker's or camera maker's statement naming triax connector families and their compatibility, with locator"],
    where: ["Fischer Connectors' triax pages", "Canford's Fischer 1051 listing (403 on 2026-10-26)", "Grass Valley and Ikegami triax manuals", "The qualified reviewer"],
  },
  {
    key: "crew00-hybrid-voltage",
    title: "What voltage does a CCU put on a SMPTE hybrid cable, and is an unmated connector live?",
    course: "cables-and-connectors",
    lesson: "the-smpte-hybrid-camera-cable",
    quote: "No source read for this course states what voltage the copper carries, or whether an unmated connector is live, and this course names none.",
    severity: "high",
    question: "What DC or AC voltage do current CCUs (Sony, Grass Valley, Ikegami, Blackmagic) put on the copper of an ST 311 hybrid camera cable, and what interlock keeps an unmated connector from being live?",
    claim: "Lesson 9 says the 600 V figure is LEMO's connector rating, names no supply voltage, and sets the course's own precaution: treat the hybrid cable as a power cable and follow the engineer's procedure for connecting it.",
    stakes: "High, research tier 2: a learner handling a hybrid connector needs to know whether it can be live, and the course cannot say.",
    needs: ["A CCU maker's manual stating the supply voltage on the hybrid copper and the interlock or power-on sequence, with locator"],
    where: ["Sony HXCU-FB80 manual (pages beyond those read), Grass Valley and Ikegami CCU manuals", "LEMO's SMPTE connector documentation", "The qualified reviewer"],
  },
  {
    key: "crew00-hybrid-bend-radius",
    title: "Is Canare's 6 x OD bend radius for LF-2SM9N a pulling or an installed figure?",
    course: "cables-and-connectors",
    lesson: "the-smpte-hybrid-camera-cable",
    quote: "The sheet does not say whether that is while pulling or after installation; this course leaves that open, and lesson 14 explains why the difference matters.",
    severity: "low",
    question: "Is the \"6 x Nom. O.D\" minimum bend radius on Canare's LF-2SM9N sheet a dynamic (during pulling) or static (installed) figure?",
    claim: "Lesson 9 gives 6 x 9.2 mm, about 55 mm, and leaves open which case it applies to.",
    stakes: "Low: FOA's general rule doubles the radius under tension, so the answer changes how a pull is planned.",
    needs: ["Canare's statement or a fuller data sheet, with locator"],
    where: ["Canare Electric's LF-2SM9N data sheet PDF", "Canare Corporation of America"],
  },
  {
    key: "crew00-tactical-no-power",
    title: "Does tactical fiber carry no power?",
    course: "cables-and-connectors",
    lesson: "tactical-fiber",
    quote: "No source read for this course says that in words, and the reviewer will confirm it before release.",
    severity: "low",
    question: "Is it right that tactical fiber such as Camplex Pro-Tac carries no power conductors, so the far-end camera or converter needs local power or a separate feed?",
    claim: "Lesson 10 reasons this from Camplex's description (fibers, aramid strength members and a polyurethane jacket, no copper) against Canare's hybrid cable, which lists power conductors.",
    stakes: "Low: a reviewer can confirm in a sentence; a wrong claim would mislead a planner about far-end power.",
    needs: ["A tactical fiber maker's statement or the reviewer's sign-off"],
    where: ["Camplex Pro-Tac data sheet", "The qualified reviewer"],
  },
  {
    key: "crew00-cleaning-default",
    title: "Which fiber cleaning rule should be the default: always clean, or inspect first?",
    course: "cables-and-connectors",
    lesson: "inspect-before-you-connect",
    quote: "The reviewer will settle the default wording before release.",
    severity: "medium",
    question: "Should the course's default be FOA's \"Always clean connectors before mating\" or LEMO's \"inspect the endface and if it isn't dirty don't touch it\" (Camplex: inspect, clean, re-inspect)?",
    claim: "Lesson 13 sets out the three rules and teaches: inspect first, clean if needed, re-inspect, and follow the crew chief's house rule.",
    stakes: "Medium: cleaning a clean ferrule can add dirt or wear; not cleaning a dirty one causes loss and damage. Crews will repeat whichever wording the course teaches.",
    needs: ["The reviewer's choice of default wording, or a broadcast camera maker's cleaning procedure with locator"],
    where: ["The qualified reviewer", "Sony, Grass Valley and Ikegami camera cable care notes", "FOA Fiber U's inspection and cleaning course"],
  },
  {
    key: "crew00-short-link-attenuator",
    title: "Does AJA recommend an optical attenuator for very short FiDO links?",
    course: "cables-and-connectors",
    lesson: "loss-budgets-and-bend-radius",
    quote: "Whether AJA recommends an optical attenuator for very short FiDO links is a question this course leaves open.",
    severity: "low",
    question: "Given that the FiDO-T-12G's maximum output (+0.5 dBm) is above the FiDO-R-12G's overload point (-2 dBm), does AJA recommend an optical attenuator, or a minimum fiber length, for very short links?",
    claim: "Lesson 14 reasons that a very short link could overload the receiver, ties it to FOA's note that a power budget can have a minimum, and leaves AJA's recommendation open.",
    stakes: "Low: a learner may see errors on a short patch and not know why.",
    needs: ["AJA's statement (manual, FAQ or support article) with locator"],
    where: ["AJA FiDO 12G manual sections beyond those read", "AJA support knowledge base"],
  },
  {
    key: "crew00-camera-laser-class",
    title: "What laser class do broadcast fiber camera transmitters carry?",
    course: "cables-and-connectors",
    lesson: "laser-safety",
    quote: "What laser class the fiber transmitters in broadcast camera systems carry is not stated in the pages read for this course.",
    severity: "medium",
    question: "What laser class do SMPTE fiber camera systems' transmitters (Sony, Grass Valley, Ikegami, Blackmagic) carry, on the camera and on the CCU?",
    claim: "Lesson 15 cites AJA's FiDO as \"CDRH Compliant Class 1\" and Sony's LASER DIODE setting, and says the camera systems' class is not stated in the pages read.",
    stakes: "Medium, research tier 2: eye safety around the most common broadcast fiber.",
    needs: ["The laser class from each maker's manual or product label, with locator"],
    where: ["Sony HXCU-FB80 and HXC-FB80 manuals (pages beyond those read)", "Grass Valley and Ikegami camera manuals", "Blackmagic Studio Fiber Converter manual"],
  },
  {
    key: "crew00-balanced-wording",
    title: "Is \"the receiver responds only to the difference between the legs\" the right one-line account of a balanced line?",
    course: "cables-and-connectors",
    lesson: "balanced-lines-the-xlr-and-phantom-power",
    quote: "The reviewer will check that wording.",
    severity: "low",
    question: "Is it accurate to summarize common-mode rejection as \"the same noise lands on both legs, the receiver responds only to the difference between the legs, and the shared noise drops out\"?",
    claim: "Lesson 16 builds that sentence from Mackie's description (noise induced equally on both connections, flipped 180 degrees out of phase) and Rane's note on twisted pairs.",
    stakes: "Low: a teaching paraphrase; the sources it rests on are quoted beside it.",
    needs: ["A maker's or Rane's sentence in those terms with locator, or the reviewer's sign-off"],
    where: ["Rane notes 110 and 151 (other pages)", "The qualified reviewer"],
  },
  {
    key: "crew00-xlr-pin3-cold",
    title: "Does a free source state in words that XLR pin 3 is the cold (negative) leg?",
    course: "cables-and-connectors",
    lesson: "balanced-lines-the-xlr-and-phantom-power",
    quote: "No source read for this course says \"pin 3 is cold\" in words, and the reviewer will confirm it.",
    severity: "low",
    question: "Does any free maker or standards-body page state in words that pin 3 of a 3-pin XLR is the cold (negative) leg of a balanced pair?",
    claim: "Lesson 16 reasons it from Rane (pin 2 is hot, pin 1 is the shield) and Sennheiser's MK 4 pin figure (pin 2 \"+\", capsule's other leg to pin 3).",
    stakes: "Low: the reasoning is sound and the convention is universal in practice, but the course asserts it without a sentence to cite.",
    needs: ["A quoted sentence with locator from a Shure, Sennheiser, Neutrik or AES public page"],
    where: ["Shure user guides (the SM58 guide renders by script)", "Primare's XLR help page (403 on 2026-10-26)", "Neutrik XLR application notes"],
  },
  {
    key: "crew00-headset-pinouts",
    title: "Do RTS and Riedel use Clear-Com's 4-pin XLR headset pin-out?",
    course: "cables-and-connectors",
    lesson: "same-plug-different-signal",
    quote: "Whether other intercom makers use the same 4-pin pin-out is a question this course leaves open; check the maker's sheet.",
    severity: "low",
    question: "Do RTS and Riedel manuals give the same 4-pin XLR headset pin-out as Clear-Com (pin 1 mic low, 2 mic high, 3 headphone low, 4 headphone high)?",
    claim: "Lesson 17 gives Clear-Com's 4-pin and 5-pin headset pin-outs and leaves other makers open.",
    stakes: "Low: learners are told to check the maker's sheet; a match would let the lesson say the pin-out is shared.",
    needs: ["RTS and Riedel headset pin-outs from their own manuals, with locators"],
    where: ["RTS beltpack manuals", "Riedel Bolero and Artist manuals on riedel.net"],
  },
  {
    key: "crew00-dmx-cable-impedance",
    title: "DMX cable impedance: 110 or 120 ohms? And 5-pin against 3-pin",
    course: "cables-and-connectors",
    lesson: "same-plug-different-signal",
    quote: "This course did not download them, so it leaves the exact cable figure open.",
    severity: "medium",
    question: "What do ESTA's free E1.11 (DMX512-A) and E1.27-1 (portable control cables) documents say about DMX cable impedance, 5-pin against 3-pin connectors, the 32-device limit and termination?",
    claim: "Lesson 17 reports ProSoundWeb (110-ohm cable) and ENTTEC (120 nominal, 110 to 120 acceptable) and leaves the exact figure open; lesson 25 teaches termination and the 32-device limit from ProSoundWeb and ENTTEC, labeled as ProSoundWeb's figures.",
    stakes: "Medium: lighting crews buy cable on this number, and section 8 depends on the same documents.",
    needs: ["The cable impedance, connector and termination clauses from E1.11 and E1.27-1, with clause numbers (BAM must accept ESTA's EULA to download)"],
    where: ["ESTA Technical Standards Program, published documents (tsp.esta.org)", "The qualified reviewer"],
  },
  {
    key: "crew00-aes3-run-lengths",
    title: "Current AES3 and AES3id run lengths from a maker",
    course: "cables-and-connectors",
    lesson: "aes3-word-clock-and-madi",
    quote: "This course did not read a current maker's figure.",
    severity: "low",
    question: "What run lengths does a current maker document give for AES3 on 110-ohm cable and AES3id on 75-ohm coax, and does a 110-ohm cable maker say why mic cable is a poor choice for AES3?",
    claim: "Lesson 18 gives Rane's 2014 table (AES3 100 m, AES3id 1000 m, S/PDIF 10 m), footnoted to the 2003 and 2001 editions, and labels them dated.",
    stakes: "Low: the figures are labeled as dated; a current figure would let the lesson drop the caveat.",
    needs: ["A maker's run-length figures for AES3 and AES3id with locator", "A 110-ohm AES/EBU cable maker's note on mic cable for AES3"],
    where: ["Canare and Belden AES/EBU cable pages", "Audio interface makers' manuals (RME, Lawo, DirectOut)"],
  },
  {
    key: "crew00-cat6-10g-reach",
    title: "How far does 10GBASE-T run on Category 6, and is Category 6A the minimum for 100 meters?",
    course: "cables-and-connectors",
    lesson: "network-cable-categories-and-poe",
    quote: "Siemon's Category 6 sheet lists Ethernet only to 1000BASE-T, so how far 10GBASE-T runs on Category 6 is a question this course leaves open.",
    severity: "low",
    question: "How far does a maker (Cisco, Siemon, Fluke) say 10GBASE-T runs on Category 6 cable, and is Category 6A the minimum for a 100-meter 10GBASE-T channel?",
    claim: "Lesson 19 teaches that Siemon rates Category 6A for 10GBASE-T over a 100-meter, 4-connector channel and that its Category 6 sheet lists Ethernet only to 1000BASE-T; it gives no Category 6 reach for 10GBASE-T.",
    stakes: "Low: crews often reuse installed Category 6 for 10 Gb links, and a sourced reach would let the lesson say how far.",
    needs: ["A maker's or standards body's 10GBASE-T reach on Category 6, with locator"],
    where: ["Cisco's 10GBASE-T white paper and product bulletin (504 on 2026-10-26)", "Siemon and Fluke Networks application notes"],
  },
  {
    key: "crew00-poe-switch-end",
    title: "PoE power at the switch end for Types 1 to 4",
    course: "cables-and-connectors",
    lesson: "network-cable-categories-and-poe",
    quote: "This course read no source for the power each PoE Type delivers at the switch end, and gives no switch-end figures.",
    severity: "low",
    question: "What does a maker or a free IEEE page give for the power a PoE switch port sources for Types 1 to 4 (the commonly quoted 15.4, 30, 60 and 90 W)?",
    claim: "Lesson 19 gives TI's device-end class table (12.95 W to 71 W) and TI's 90 W sent against 71.3 W received over 100 meters, and gives no switch-end figure per Type.",
    stakes: "Low: crews size PoE switches by the switch-end figure, and the lesson currently teaches only the device end.",
    needs: ["Switch-end (PSE) power per PoE Type from a maker's data sheet or IEEE's free material, with locator"],
    where: ["Microchip's PoE terminology page (timed out on 2026-10-26)", "Switch makers' PoE data sheets", "Nexans' PoE white paper (connection failed on 2026-10-26)"],
  },
  {
    key: "crew00-dante-audinate-requirements",
    title: "What do Audinate's own pages say a Dante switch needs?",
    course: "cables-and-connectors",
    lesson: "dante-st-2110-and-the-media-network",
    quote: "Audinate, which makes Dante, publishes its own network requirements, and this course could not read them.",
    severity: "medium",
    question: "What do Audinate's own pages at getdante.com say a Dante switch needs (gigabit, DSCP values and queues, Energy Efficient Ethernet, IGMP snooping)?",
    claim: "Lesson 20 teaches what Shure, Sennheiser, Symetrix, EAW and Clear-Com ask of a Dante switch, credits each, and labels Shure's DSCP values as Shure's settings for Shure devices.",
    stakes: "Medium: crews configure switches from this list; Audinate's own page would confirm or correct it and let the lesson drop the caveat.",
    needs: ["Audinate's network and switch requirements, with locator"],
    where: ["support.getdante.com (403 on 2026-10-26)", "Audinate's DSCP and switch FAQs (403 on 2026-10-26)"],
  },
  {
    key: "crew00-dante-dedicated-network",
    title: "Does Audinate say Dante needs a dedicated network?",
    course: "cables-and-connectors",
    lesson: "dante-st-2110-and-the-media-network",
    quote: "Whether Audinate says Dante must have a dedicated network is a question this course leaves open;",
    severity: "low",
    question: "Does Audinate say Dante requires a dedicated network, or that it can share a converged network with the right settings?",
    claim: "Lesson 20 teaches that Shure and Clear-Com keep media away from enterprise networks and ask for dedicated switches or isolation for their own gear, and leaves Audinate's position open.",
    stakes: "Low: the lesson's practical advice (own switches or VLANs, house network only with permission) stands either way.",
    needs: ["Audinate's statement, with locator"],
    where: ["my.audinate.com FAQ on switches (522 on 2026-10-26)", "support.getdante.com (403 on 2026-10-26)"],
  },
  {
    key: "crew00-st2110-copper",
    title: "Which copper category do broadcast plants use for ST 2110?",
    course: "cables-and-connectors",
    lesson: "dante-st-2110-and-the-media-network",
    quote: "Which copper category broadcast plants use for ST 2110 in practice is not stated in the pages read for this course.",
    severity: "low",
    question: "Is there a maker or broadcaster statement on running ST 2110 over 10GBASE-T copper (and on which category) against SFP fiber in a truck or plant?",
    claim: "Lesson 20 reasons that ST 2110 video needs 10 Gbps links, so copper means 10GBASE-T on Category 6A to 100 meters, notes Clear-Com's preference for SFP conversion, and says no page read states plant practice.",
    stakes: "Low: the reasoning is shown, and a source would let the lesson say what plants actually do.",
    needs: ["A switch or broadcast equipment maker's statement on ST 2110 over copper, with locator"],
    where: ["Broadcast switch makers' ST 2110 deployment guides", "The qualified reviewer (a broadcast engineer)"],
  },
  {
    key: "crew00-stage-pin-ground",
    title: "Which stage pin is the ground on 20 A, 60 A and 100 A connectors?",
    course: "cables-and-connectors",
    lesson: "straight-blade-locking-stage-pin-and-powercon",
    quote: "Which stage pin is the ground on each size is not stated on the pages read for this course, so this lesson does not teach it.",
    severity: "medium",
    question: "Per ANSI E1.24 or a maker's data sheet, which pin of a 2P&G stage pin connector is the ground on the 20 A size, and on the 60 A and 100 A sizes?",
    claim: "Lesson 21 gives Union Connector's ratings (20 A at 120 V; 60 A and 100 A at 120 V or 240 V) and ESTA's description of ANSI E1.24, and does not name the ground pin.",
    stakes: "Medium, research tier 2: the ground pin is what a crew member checks on a damaged connector; the claim seen on a wiki and a forum was not taught.",
    needs: ["The ground-pin position by size from ANSI E1.24 (free from ESTA behind a license form) or a maker's sheet, with locator"],
    where: ["ESTA Technical Standards Program, ANSI E1.24 (BAM must accept ESTA's EULA to download)", "Union Connector or Mole-Richardson data sheets", "The qualified reviewer (a stage electrician)"],
  },
  {
    key: "crew00-true1-intermating",
    title: "Does powerCON TRUE1 mate with classic blue and grey powerCON?",
    course: "cables-and-connectors",
    lesson: "straight-blade-locking-stage-pin-and-powercon",
    quote: "Whether TRUE1 mates with a classic blue or grey powerCON is not stated on any Neutrik page read for this course, so do not assume either way.",
    severity: "medium",
    question: "Does Neutrik state whether powerCON TRUE1 or TRUE1 TOP connectors mate with classic blue and grey powerCON (NAC3FCA, NAC3FCB)?",
    claim: "Lesson 21 teaches that classic powerCON has no breaking capacity and TRUE1 does, tells learners to read the exact part's page, and leaves intermating open.",
    stakes: "Medium, research tier 2: a learner who assumes the two mate may plug a connector without breaking capacity into a TRUE1 system and then pull it live.",
    needs: ["Neutrik's statement on TRUE1 and classic powerCON intermating, with locator"],
    where: ["Neutrik's TRUE1 product pages and FAQ", "Neutrik's powerCON product guide (pages beyond those read)", "The qualified reviewer (a stage electrician)"],
  },
  {
    key: "crew00-cam-hot-colors",
    title: "Are black, red and blue the hots, and are those colors assigned to phases or required?",
    course: "cables-and-connectors",
    lesson: "cam-feeders-and-the-gender-trap",
    quote: "That is reasoning, not a rule: no source read for this course assigns black, red and blue to particular phases, or says the code requires those colors.",
    severity: "medium",
    question: "Does any maker or code-free official page assign black, red and blue cam connectors to phases A, B and C on entertainment systems, or say whether those colors are required?",
    claim: "Lesson 22 reasons by elimination that black, red and blue are the hots on Lex's five-wire 120/208 V set (green ground and white neutral are sourced to Lex's manual) and says no source assigns them to phases or requires them.",
    stakes: "Medium, research tier 2: crews read cam colors at a glance, and a wrong rule about which color is which could put a hot where a neutral belongs.",
    needs: ["A maker's or official page naming the phase colors and whether they are required, with locator"],
    where: ["Lex, Union Connector and Marinco cam-type product literature", "The qualified reviewer (a stage electrician)"],
  },
  {
    key: "crew00-reverse-gender-reason",
    title: "Why do reverse-gender cam systems exist?",
    course: "cables-and-connectors",
    lesson: "cam-feeders-and-the-gender-trap",
    quote: "No maker page read for this course states that reason, so treat it as reasoning.",
    severity: "low",
    question: "Does a maker state that reverse-gender neutral and ground connectors exist so that a hot cannot be mated into a neutral or ground, and that a turnaround adapter defeats that protection?",
    claim: "Lesson 22 reasons this from Lex's \"reversing the gender\" adapter and the \"Reverse Ground and Neutral\" and \"Reverse Neutral/Ground\" options, and labels it reasoning.",
    stakes: "Low: the lesson's action (stop and ask about mismatched gender or a turnaround) stands either way.",
    needs: ["A maker's or training body's statement of the reason, with locator"],
    where: ["Lex and Union Connector technical pages", "ETCP study materials", "The qualified reviewer (a stage electrician)"],
  },
  {
    key: "crew00-osha-daisy-chain-letter",
    title: "What does OSHA's November 18, 2002 letter on relocatable power taps say?",
    course: "cables-and-connectors",
    lesson: "cam-feeders-and-the-gender-trap",
    quote: "OSHA's own interpretation letter on daisy chains could not be read for this course, so this lesson quotes no separate OSHA daisy-chain rule.",
    severity: "low",
    question: "What does OSHA's November 18, 2002 standard interpretation on relocatable power taps and daisy chaining say, and does it rest on § 1910.303(b)(2)?",
    claim: "Lesson 22 reasons that a daisy chain breaks the listing's instructions (Brookhaven's summary of UL guidance) and that § 1910.303(b)(2) requires following them.",
    stakes: "Low: the reasoning is shown; the letter would let the lesson cite OSHA's own reading.",
    needs: ["The letter's text with paragraph locator"],
    where: ["osha.gov/laws-regs/standardinterpretations/2002-11-18 (403 on 2026-10-26; open in a browser)"],
  },
  {
    key: "crew00-cam-feeder-osha-nec",
    title: "How do OSHA and the NEC treat single-conductor cam feeder at a US show?",
    course: "cables-and-connectors",
    lesson: "the-law-and-the-license",
    quote: "How OSHA and the NEC together treat single-conductor cam feeder at a US show is a question for the stage electrician; this course does not answer it.",
    severity: "medium",
    question: "Given that § 1910.305(a)(2)(iv)(B) limits single insulated feeder conductors in general industry temporary wiring, how do OSHA and NEC Articles 520, 525, 530 and 590 treat single-conductor portable feeder (cam) at US entertainment events?",
    claim: "Lesson 23 quotes § 1910.305(a)(2)(iv)(B) and reasons that single-conductor cam feeder sits in a narrow lane in that text, then leaves the full answer to the stage electrician.",
    stakes: "Medium, research tier 2: cam feeder is everywhere in the industry, and a learner should know why it is allowed where it is.",
    needs: ["The stage electrician reviewer's answer, or an OSHA interpretation or ESTA document on single-conductor feeder in the US, with locator"],
    where: ["The qualified reviewer (a stage electrician)", "ESTA's ANSI E1.58 and E1.51 (Canada) summaries", "OSHA interpretation letters on entertainment temporary power"],
  },
  {
    key: "crew00-nec-530-title",
    title: "The current title of NEC Article 530",
    course: "cables-and-connectors",
    lesson: "the-law-and-the-license",
    quote: "NFPA's chart and an NEC code-making panel's 2021 revision give it different titles, so this course quotes neither",
    severity: "low",
    question: "What is the exact title of NEC Article 530 in the 2026 edition: \"...and Similar Locations\" (NFPA restructure chart) or \"...and Remote Locations\" (CMP-15 second revision, 2021)?",
    claim: "Lesson 23 says Article 530 covers motion picture and television studios and quotes neither title.",
    stakes: "Low: the article's subject is taught; only its exact title is open.",
    needs: ["The 2026 NEC's table of contents or NFPA's free read-only view, with locator"],
    where: ["nfpa.org/docinfo (free read-only access with an account)"],
  },
  {
    key: "crew00-oregon-rule-official",
    title: "Does Oregon's official text of Or. Admin. R. 918-282-0230 match the reproduction?",
    course: "cables-and-connectors",
    lesson: "the-law-and-the-license",
    quote: "This course read that rule in the Legal Information Institute's unofficial reproduction, not on Oregon's official rules site.",
    severity: "low",
    question: "Does the rule text on Oregon's official Secretary of State rules site match the Legal Information Institute reproduction of Or. Admin. R. 918-282-0230 (no permanent wiring, no service conductors or service equipment for the ST license)?",
    claim: "Lesson 23 cites the LII reproduction for the ST license's limits and says it is unofficial.",
    stakes: "Low: the license directory entry is official; only the limits rest on the reproduction.",
    needs: ["The official rule text with its current date"],
    where: ["Oregon Secretary of State, Oregon Administrative Rules Database"],
  },
  {
    key: "crew00-etcp-license",
    title: "Does any jurisdiction accept ETCP Entertainment Electrician in place of a license?",
    course: "cables-and-connectors",
    lesson: "the-law-and-the-license",
    quote: "Whether any state or city accepts ETCP in place of a license is not answered by the pages read for this course.",
    severity: "low",
    question: "Does any US state or city accept ETCP Entertainment Electrician certification in place of, or as part of, an electrical license?",
    claim: "Lesson 23 teaches that ETCP is a voluntary, nongovernmental certification and not a license, and leaves open whether any jurisdiction credits it.",
    stakes: "Low: the lesson's rule (it does not by itself let anyone do licensed work) stands either way.",
    needs: ["A state or city licensing page naming ETCP, with locator"],
    where: ["ETCP's recognition pages", "State electrical boards (Nevada, Oregon, California)"],
  },
  {
    key: "crew00-turnaround-procedure",
    title: "Is there a published crew procedure for mismatched cam gender or turnarounds?",
    course: "cables-and-connectors",
    lesson: "gfci-wet-locations-and-when-to-stop",
    quote: "No source gives a crew procedure; stop and ask the person responsible for the distribution (lesson 22).",
    severity: "medium",
    question: "Does a maker, ESTA or ETCP publish a procedure for what crew should do when cam gender does not match or a turnaround adapter is in a run?",
    claim: "Lesson 24's stop list (item 13) and lesson 22 tell learners to stop and ask the person responsible for the distribution, labeled as the course's own safe reading.",
    stakes: "Medium, research tier 2: the stop instruction is conservative, but a published procedure would replace the course's own reading.",
    needs: ["A maker's, ESTA's or ETCP's procedure with locator, or the stage electrician reviewer's sign-off"],
    where: ["The qualified reviewer (a stage electrician)", "Lex and Union Connector user manuals"],
  },
  {
    key: "crew00-sony-9pin",
    title: "Does Sony's own 9-pin protocol document match Brainboxes' RS-422 DB9 pin-out?",
    course: "cables-and-connectors",
    lesson: "dmx-rs-422-tally-and-usb",
    quote: "Whether Sony's own 9-pin protocol document gives the same pin-out is a question this course leaves open.",
    severity: "low",
    question: "Does Sony's 9-pin remote protocol document give the same DB9 pin-out as Brainboxes (controller: 1 frame ground, 2 receive A-, 3 transmit B-, 4 transmit ground, 6 receive ground, 7 receive B+, 8 transmit A+; device side swaps 2, 3, 7 and 8)?",
    claim: "Lesson 25 gives Brainboxes' controller pin-out and the device-side swap, credited to Brainboxes, and leaves Sony's own document open.",
    stakes: "Low: crews building or checking a 9-pin cable would follow this table.",
    needs: ["Sony's 9-pin protocol document or a deck maker's manual pin-out, with locator"],
    where: ["Sony's RS-422 9-pin protocol specification", "Blackmagic HyperDeck and AJA Ki Pro manuals", "The qualified reviewer (a broadcast engineer)"],
  },
  {
    key: "crew00-usb3-length",
    title: "Is USB 3.x's practical cable limit 2 m or 3 m?",
    course: "cables-and-connectors",
    lesson: "dmx-rs-422-tally-and-usb",
    quote: "Biamp (3 m) and Cambrionix (2 m) disagree on the figure",
    severity: "low",
    question: "What does the USB-IF or a hub maker give as the practical passive cable length for USB 3.x (USB 3.2 Gen 1 and Gen 2)?",
    claim: "Lesson 25 teaches 5 m for USB 2.0, says faster USB is shorter, and names the disagreement: Biamp 3 m for USB 3 or 3.1, Cambrionix 2 m for USB 3.2 Gen 1.",
    stakes: "Low: the lesson's advice (active cable or extender beyond the limit) stands either way.",
    needs: ["A USB-IF statement or a hub maker's figure, with locator"],
    where: ["usb.org cable and connector pages", "Audio-Technica's USB length answer (403 on 2026-10-26)"],
  },
  {
    key: "crew00-fcc-wireless-licensing",
    title: "What do the FCC's wireless microphone pages say about licensing and the 600 MHz band?",
    course: "cables-and-connectors",
    lesson: "rf-coax-wireless-mics-and-ifb",
    quote: "What the FCC's pages say today about licensing under Part 74 and the 600 MHz band is a question this course leaves open.",
    severity: "low",
    question: "What do the FCC's own wireless microphone pages say today about licensing under Part 74 and the 600 MHz band?",
    claim: "Lesson 26 names 47 C.F.R. § 15.236 (bands, power, distance and channel width, from the 2025 edition), teaches no frequency to use, and sends learners to the RF coordinator.",
    stakes: "Low: the lesson names the rule only; a current FCC summary would let it say who needs a license.",
    needs: ["The FCC's wireless microphone guide text, with locator"],
    where: ["fcc.gov/wireless-microphones-guide (403 on 2026-10-26; open in a browser)", "The current eCFR text of 47 C.F.R. § 15.236 and Part 74 Subpart H"],
  },
  {
    key: "crew00-label-both-ends",
    title: "Is there a published source for labeling both ends of a cable?",
    course: "cables-and-connectors",
    lesson: "coil-label-and-run",
    quote: "No maker or standards source read for this course states that rule, so treat it as this course's practice, not a cited rule.",
    severity: "low",
    question: "Does a maker, a label maker's guide or a free standards summary (for example of ANSI/TIA-606) state that both ends of a cable should be labeled, and with what?",
    claim: "Lesson 27 teaches labeling both ends of every cable with what it is and where it goes as this course's practice, beside the sourced markings (OSHA cord print, Neutrik's boot colors, Lex's banding, Union Connector's engraved cams).",
    stakes: "Low: the practice is harmless; a source would let the lesson cite it.",
    needs: ["A maker's or standards body's statement, with locator"],
    where: ["Label printer makers' cable-labeling guides", "TIA-606 summaries", "The qualified reviewer (a broadcast engineer)"],
  },
  {
    key: "crew00-cable-protector-ada",
    title: "Do the Access Board or the Justice Department address cable protectors on accessible routes?",
    course: "cables-and-connectors",
    lesson: "coil-label-and-run",
    quote: "No Access Board or Justice Department page read for this course addresses cable protectors directly",
    severity: "low",
    question: "Does the U.S. Access Board or the Department of Justice say anything directly about portable cable protectors laid across accessible routes at events?",
    claim: "Lesson 27 reasons that a cable protector is a change in level, so the 2010 ADA Standards' § 303 limits (1/4 inch vertical, 1/4 to 1/2 inch beveled at 1:2, over 1/2 inch ramped) test whether a wheelchair user can cross it.",
    stakes: "Low: the reasoning is shown; a direct statement would confirm or correct it.",
    needs: ["An Access Board or DOJ guidance page on cable protectors or temporary event routes, with locator"],
    where: ["access-board.gov guidance and technical assistance", "ADA.gov temporary event guidance"],
  },
  {
    key: "crew00-kit-list",
    title: "Is there a published crew cable-kit list?",
    course: "cables-and-connectors",
    lesson: "capstone-ten-cables-on-camera",
    quote: "No training body or union list of a crew cable kit turned up in the research for this course",
    severity: "low",
    question: "Does a training body, union or trade association publish a basic cable kit list for broadcast or live-event crew?",
    claim: "Lesson 29 builds its own kit list from the course's lessons (copper tester, crosstalk-capable network tester, fiber kit, 75-ohm and 120-ohm terminators, velcro, labels, a portable GFCI) and says so.",
    stakes: "Low: the list is labeled as the course's own; a published list would let it cite one.",
    needs: ["A published kit list with locator"],
    where: ["IATSE Training Trust Fund materials", "ETCP and SBE study materials", "The qualified reviewer (a broadcast engineer)"],
  },
  // ── The Sideline's Other Crew (CREW-07), filed 2026-10-26 ──────────────────────────────────────────
  {
    key: "crew07-browser-nba-2023",
    title: "Confirm the NBA's 2023 Hawk-Eye release in a browser",
    course: "sideline-systems",
    lesson: "three-systems-beside-the-field",
    quote: "The NBA's 2023 release was read through a web fetch tool rather than a browser, so a reviewer will open it before release.",
    severity: "low",
    question: "Does pr.nba.com's March 9, 2023 release, opened in a browser, say that tracking \"will enhance our officiating\" and name \"virtual game recreations, dynamic visualizations, unique content development and gamification\"?",
    claim: "Lesson 1 quotes both phrases from NBA (2023). The page refused a plain request (403) and was read through a web fetch tool, which returns extracted quotations rather than the raw page.",
    stakes: "Low: the phrases set out who uses tracking output; a misquote would misstate the league's own words.",
    needs: ["A browser reading of the release confirming both quotations, with the date shown on the page"],
    where: ["https://pr.nba.com/nba-sony-hawk-eye-innovations-partnership/"],
  },
  {
    key: "crew07-calibration-meaning",
    title: "What does calibration of an optical tracking array mean, technically?",
    course: "sideline-systems",
    lesson: "calibration-and-certification",
    quote: "No source read for this course defines calibration for an optical tracking array or says how often it is redone during a season.",
    severity: "medium",
    question: "What does a vendor or governing body publish as the technical meaning of calibration for an optical tracking array (camera position, lens, field model), and how often is it redone during a season?",
    claim: "Lesson 3 reasons that calibration fixes each camera's position and view against the field's measured geometry, from FIFA's \"competition goals, competition lighting and official field markings\" and the Premier League's \"calibrated\" offside lines.",
    stakes: "Medium: calibration is a named game-day duty in the postings; a wrong account would mislead a learner about what the step is for.",
    needs: ["A vendor's or governing body's published definition with locator", "Or the qualified reviewer's account (a tracking or replay systems technician)"],
    where: ["FIFA Quality Programme documents for GLT and EPTS", "Hawk-Eye or TRACAB technical pages", "The qualified reviewer"],
  },
  {
    key: "crew07-tracab-close",
    title: "Did Electronic Arts' purchase of TRACAB close?",
    course: "sideline-systems",
    lesson: "the-vendors-optical-and-worn",
    quote: "This course has not found a page that says the purchase closed, so it says only that Electronic Arts agreed to buy TRACAB.",
    severity: "low",
    question: "Has Electronic Arts' acquisition of TRACAB Technologies, announced February 3, 2025, closed, and does TRACAB still sell tracking to leagues under Electronic Arts?",
    claim: "Lesson 4 says Electronic Arts announced an agreement to acquire TRACAB and that TRACAB's product page sits on ea.com; it does not say the deal closed.",
    stakes: "Low: a learner may name the wrong owner of a vendor in an interview.",
    needs: ["An Electronic Arts filing or release stating the close, with date"],
    where: ["Electronic Arts investor relations (quarterly filings for FY26)", "https://www.ea.com/tracab"],
  },
  {
    key: "crew07-second-spectrum-own-site",
    title: "Second Spectrum's own description of its optical system",
    course: "sideline-systems",
    lesson: "the-vendors-optical-and-worn",
    quote: "Second Spectrum's own website could not be read for this course, so this lesson gives no camera or point counts for it.",
    severity: "low",
    question: "What does Second Spectrum's own site say about its cameras, points per player and latency?",
    claim: "Lesson 4 describes Second Spectrum only from the WNBA's 2024 release and a trade report; secondspectrum.com returned HTTP 401 on 2026-10-26.",
    stakes: "Low: the lesson gives no counts, so nothing false is taught; a vendor page would let it give them.",
    needs: ["Second Spectrum's or Genius Sports' own page with locator"],
    where: ["https://www.secondspectrum.com/ (HTTP 401 on 2026-10-26; open in a browser)", "Genius Sports product pages"],
  },
  {
    key: "crew07-browser-wnba-2024",
    title: "Confirm the WNBA's 2024 Second Spectrum release in a browser",
    course: "sideline-systems",
    lesson: "the-vendors-optical-and-worn",
    quote: "The WNBA's release was read through a web fetch tool rather than a browser, so a reviewer will open it before release.",
    severity: "low",
    question: "Does the WNBA's March 5, 2024 release, opened in a browser, call Second Spectrum \"a Genius Sports technology solution\" and describe \"an array of cameras arranged in each WNBA arena to collect low-latency, 3D player pose and ball-tracking data\" from the 2024 regular season?",
    claim: "Lesson 4 quotes both phrases from WNBA (2024). The page refused a plain request (403) and was read through a web fetch tool.",
    stakes: "Low: the quotations describe a vendor's system; a misquote would misstate the league's words.",
    needs: ["A browser reading confirming both quotations and the season"],
    where: ["https://pr.nba.com/wnba-genius-sports-tracking-data/"],
  },
  {
    key: "crew07-ivr-count",
    title: "How many injury video review operators work an NFL game?",
    course: "sideline-systems",
    lesson: "the-nfl-booth",
    quote: "The NFL page that may state the count could not be read for this course, so the number four is reasoned, not quoted.",
    severity: "medium",
    question: "How many injury video review technicians or operators does the NFL staff per game today, and what does its current Football Operations page call them?",
    claim: "Lesson 5 reasons four per game: the 2026 posting places two in the booth and two at the sideline IVR carts, and the December 2022 NFL page's \"two Injury Video Replay Technicians\" match the booth pair.",
    stakes: "Medium: the count shapes how a learner pictures the job and the hiring; section 5 builds on it.",
    needs: ["The NFL's current page stating the count, with locator", "Or the qualified reviewer's confirmation"],
    where: ["NFL Football Operations, \"Sideline assistants\" (https://operations.nfl.com/the-game/game-day-assistants/sideline-assistants returned 404 on 2026-10-26; find its current URL)", "The qualified reviewer"],
  },
  {
    key: "crew07-ivrs-angles",
    title: "Is \"an average of 16 camera angles\" still the NFL's figure?",
    course: "sideline-systems",
    lesson: "the-nfl-booth",
    quote: "That count is from a page dated December 6, 2022, and this course has not confirmed that it is still the NFL's figure.",
    severity: "low",
    question: "Does the NFL still give an average of 16 camera angles per game for the injury video review system, or a newer figure?",
    claim: "Lesson 5 quotes NFL (2022b), dated December 6, 2022: \"Each game has an average of 16 camera angles.\"",
    stakes: "Low: the lesson dates the figure; a newer one would replace it.",
    needs: ["A current NFL page or document giving the count, with date and locator"],
    where: ["NFL Football Operations health and safety pages", "NFL Player Health and Safety fact sheets"],
  },
  {
    key: "crew07-teal-hat-shirt",
    title: "The NFL field communicator: \"teal hat\" or \"teal shirt\"?",
    course: "sideline-systems",
    lesson: "the-medical-timeout-and-the-radio-net",
    quote: "The two NFL documents word it differently, and this course has not settled which is current.",
    severity: "low",
    question: "Does the NFL's current game-day procedure identify the league's Field Communicator by a teal hat, a teal shirt, or both?",
    claim: "Lesson 6 quotes the September 2024 protocol (\"teal hat,\" p. 10) and the AT spotters operations page (\"teal shirt\") and says they differ.",
    stakes: "Low: a learner on an NFL sideline would want to know whom to look for; nothing medical turns on it.",
    needs: ["The current NFL protocol or game-day manual wording, with locator", "Or the qualified reviewer's confirmation"],
    where: ["A protocol revision later than \"Updated September 2024\"", "The qualified reviewer"],
  },
  {
    key: "crew07-world-rugby-hia-figures",
    title: "Which World Rugby HIA document governs its counts and timings?",
    course: "sideline-systems",
    lesson: "world-rugby-hia-and-pitch-side-video",
    quote: "Because World Rugby's own documents disagree, this course gives no counts or timings of its own, and a reviewer will settle which document governs.",
    severity: "medium",
    question: "Which World Rugby figures are current: four or three HIA stages; four or five HIA1 components; 11 or 12 immediate-removal indications; HIA3 at 36 to 48 hours or 48 to 72 hours; and April or August 2015 for the temporary-substitution law change?",
    claim: "Lesson 7 quotes the current HIA page (\"a four-stage process\") and the 2022 PDF (\"a three-stage process\") and gives no other counts or timings, because the documents disagree (World Rugby, n.d.-a, n.d.-e; World Rugby, 2022, pp. 1, 3).",
    stakes: "Medium: the lesson avoids the numbers, so nothing false is taught, but a reviewer should confirm which document governs before the course cites either. The lists themselves stay out under gate A6.",
    needs: ["World Rugby's statement of which document is current, or the qualified reviewer's (a certified athletic trainer's) confirmation"],
    where: ["World Rugby Passport HIA pages", "World Rugby's current HIA protocol PDF", "The qualified reviewer (a certified athletic trainer)"],
  },
  {
    key: "crew07-rugby-video-operator",
    title: "Who operates pitch-side video at an elite rugby match?",
    course: "sideline-systems",
    lesson: "world-rugby-hia-and-pitch-side-video",
    quote: "No World Rugby page read for this course says who operates pitch-side video on match day: a technician, the MDD, or the \"video match day doctor\" the current HIA page mentions.",
    severity: "medium",
    question: "At an elite rugby match using the HIA, who operates the pitch-side video review system: a non-medical technician, the MDD, or a video match day doctor?",
    claim: "Lesson 7 says World Rugby's pages describe doctors doing the in-game review and union video support technicians doing post-game clipping, and names no match-day operator.",
    stakes: "Medium: section 5 may describe rugby video jobs; a wrong account would send learners after a role that does not exist, or miss one that does.",
    needs: ["A World Rugby or union document naming the operator, with locator", "Or a posting for the role"],
    where: ["World Rugby Passport match-day pages", "Union medical or broadcast operations staff", "The qualified reviewer"],
  },
  {
    key: "crew07-ncaa-video",
    title: "Does any NCAA rule require video review for concussion?",
    course: "sideline-systems",
    lesson: "who-is-licensed-to-act",
    quote: "Whether any other NCAA rule requires video review for concussion is a question this course leaves open.",
    severity: "low",
    question: "Does any NCAA bylaw, division legislation or conference rule require video review as part of concussion management at competitions?",
    claim: "Lesson 8 says the June 2026 Concussion Safety Protocol Checklist, read in full, mentions no video review, so that document does not require it.",
    stakes: "Low: the lesson claims only what the checklist says.",
    needs: ["The NCAA division bylaws on independent medical care and concussion, read for any video requirement, with locator"],
    where: ["NCAA Division I, II and III manuals", "Conference medical policies (SEC, Big Ten)"],
  },
  {
    key: "crew07-nhl-spotters-current",
    title: "Does the NHL's 2016 spotter system still run as announced?",
    course: "sideline-systems",
    lesson: "who-is-licensed-to-act",
    quote: "This course read only the 2016 announcement and has not confirmed that the NHL's spotter system still works this way.",
    severity: "medium",
    question: "Does the NHL still use Central League Spotters (certified athletic trainers in New York) and In-Arena League Spotters as announced on October 11, 2016?",
    claim: "Lesson 8 describes the NHL's spotters from its 2016 announcement only, and puts the central spotters in tier 2.",
    stakes: "Medium: the lesson uses the NHL as a worked example of tier 2; if the system changed, the example is out of date.",
    needs: ["A current NHL protocol page or announcement with date and locator"],
    where: ["NHL.com news and player safety pages", "Costa (2026) on the NHL Situation Room, for any mention of spotters"],
  },
  {
    key: "crew07-at-regulation-count",
    title: "Are athletic trainers regulated in 49 or 50 states?",
    course: "sideline-systems",
    lesson: "who-is-licensed-to-act",
    quote: "The two bodies give different counts, and this course has not settled which is current.",
    severity: "low",
    question: "Are athletic trainers licensed or otherwise regulated in 50 states and the District of Columbia (NATA) or 49 states and the District of Columbia (BOC), and which state, if any, does not regulate them?",
    claim: "Lesson 8 quotes both bodies and says they differ.",
    stakes: "Low: the lesson gives both counts with their sources.",
    needs: ["The BOC's state regulation table or a state statute list, with locator"],
    where: ["https://bocatc.org/state-regulation/", "NATA's state regulatory pages"],
  },
  {
    key: "crew07-recognize-wording",
    title: "What does \"recognize and record player injuries\" mean in the NFL operator posting?",
    course: "sideline-systems",
    lesson: "who-is-licensed-to-act",
    quote: "No source read for this course says what \"recognize\" means for this role or lists what the operator must not do.",
    severity: "high",
    question: "What does the NFL mean by \"Must be able to recognize and record player injuries\" in the injury video review operator posting, and does any NFL document say what the operator must not do?",
    claim: "Lesson 8 quotes the phrase as posting wording only and gives a narrow, reasoned reading: notice and log for the people who decide, and never act as one of them.",
    stakes: "High: gate A6. A learner must never come away thinking the operator assesses injuries; the reading needs the reviewer's confirmation.",
    needs: ["An NFL training or role description defining the duty, with locator", "Or the qualified reviewer's (a technician who has done the job) confirmation, with the athletic trainer reviewer's agreement"],
    where: ["The qualified reviewers (a tracking or replay systems technician; a certified athletic trainer)", "NFL Player Health and Safety department", "The NFL's live posting when it reopens"],
  },
  {
    key: "crew07-nfl-line-to-gain-2025",
    title: "How did the NFL's optical line to gain run in 2025, and is it unchanged for 2026?",
    course: "sideline-systems",
    lesson: "nfl-replay-and-the-line-to-gain",
    quote: "This course read only the April 2025 announcement, so it does not say how the system ran across the 2025 season or whether it changed for 2026.",
    severity: "low",
    question: "Did Hawk-Eye's virtual line-to-gain measurement run as the primary method in every 2025 regular-season game, and is it unchanged for 2026?",
    claim: "Lesson 9 teaches the April 1, 2025 announcement: six 8K cameras, operated from AMGC, about 30 seconds, chain crew secondary (Sony Electronics, 2025).",
    stakes: "Low: the lesson dates its claim to the announcement.",
    needs: ["An NFL Football Operations page or 2026 rule text describing the system in use, with locator"],
    where: ["operations.nfl.com", "The 2026 NFL rulebook's measurement rules"],
  },
  {
    key: "crew07-nhl-smart-year",
    title: "NHL Hawk-Eye SMART: since 2015 or 2016?",
    course: "sideline-systems",
    lesson: "basketball-hockey-and-baseball",
    quote: "This course teaches the league's date, names the vendor's, and has not settled why they differ.",
    severity: "low",
    question: "Did the NHL's Hawk-Eye SMART replay service start in 2015 (the NHL's June 2025 release) or 2016 (Hawk-Eye's homepage)?",
    claim: "Lesson 10 teaches the NHL's \"since 2015\" and names Hawk-Eye's \"since 2016\".",
    stakes: "Low: a one-year difference in a history line.",
    needs: ["An NHL or Hawk-Eye announcement from 2015 or 2016 with date"],
    where: ["NHL.com news archive, 2015 and 2016", "Hawk-Eye Innovations news archive"],
  },
  {
    key: "crew07-statcast-hawkeye-year",
    title: "Statcast's Hawk-Eye system: 2019 or 2020?",
    course: "sideline-systems",
    lesson: "basketball-hockey-and-baseball",
    quote: "The league says 2020 and the vendor 2019, and this course has not settled whether the vendor's year counts testing.",
    severity: "low",
    question: "Did MLB's Hawk-Eye Statcast system start in 2019 or 2020, and does Hawk-Eye's \"since 2019\" count testing?",
    claim: "Lesson 10 quotes MLB (\"That changed in 2020, with the arrival of Hawk-Eye\") and Hawk-Eye's homepage (\"since 2019\").",
    stakes: "Low: a one-year difference in a history line.",
    needs: ["The 2020 Sony or Hawk-Eye release on the MLB platform, read in a browser, with date"],
    where: ["https://www.sony.eu/presscentre/hawk-eye-innovations-mlb-introduce-next-gen-baseball-tracking-analytics-platform (403 on 2026-10-26; open in a browser)", "MLB.com Statcast glossary"],
  },
  {
    key: "crew07-browser-atp-2025",
    title: "Confirm the ATP's February 2025 Video Review page in a browser",
    course: "sideline-systems",
    lesson: "tennis-and-football",
    quote: "The ATP's February 2025 news page was read through a web fetch tool rather than a browser, so a reviewer will open it before release.",
    severity: "low",
    question: "Does the ATP's February 6, 2025 page, opened in a browser, say \"For the first time ever, all tour-level events on all surfaces are featuring Live Electronic Line Calling\" and announce Video Review on every court at all nine ATP Masters 1000 events in 2025?",
    claim: "Lesson 11 quotes and paraphrases ATP Tour (2025). The page refused a plain request (403) and was read through a web fetch tool.",
    stakes: "Low: a misquote would misstate the tour's own words.",
    needs: ["A browser reading confirming the quotation, the date and the Masters 1000 detail"],
    where: ["https://www.atptour.com/en/news/video-review-atp-masters-1000-2025"],
  },
  {
    key: "crew07-browser-atp-2024",
    title: "Confirm the ATP's October 2024 Wimbledon page in a browser",
    course: "sideline-systems",
    lesson: "tennis-and-football",
    quote: "That ATP page was also read through a web fetch tool rather than a browser, so a reviewer will open it before release.",
    severity: "low",
    question: "Does the ATP's October 9, 2024 page, opened in a browser, say Wimbledon will use live electronic line calling from 2025 \"for all main draw and qualifying match courts,\" after testing at the 2024 Championships?",
    claim: "Lesson 11 quotes ATP Tour (2024). The page refused a plain request (403) and was read through a web fetch tool.",
    stakes: "Low: the lesson corrects older accounts on the strength of this page.",
    needs: ["A browser reading confirming the quotation and date", "Or Wimbledon's own announcement"],
    where: ["https://www.atptour.com/en/news/wimbledon-2025-electronic-live-calling", "wimbledon.com news, October 2024"],
  },
  {
    key: "crew07-sec-football-vendor",
    title: "Which vendor runs SEC football replay?",
    course: "sideline-systems",
    lesson: "cricket-and-college-replay",
    quote: "This course does not say which vendor runs SEC football replay across the conference.",
    severity: "medium",
    question: "Is SEC football replay on DV Sport conference-wide, on Hawk-Eye, or chosen school by school?",
    claim: "Lesson 12 quotes the University of Oklahoma's 2024 IT note (DV Sport for football; Hawk-Eye for seven other venues) and says one school is not the conference.",
    stakes: "Medium: section 5 lists college technician jobs; naming the wrong vendor would send learners to the wrong employer.",
    needs: ["An SEC release or rulebook page naming its football replay vendor, with date"],
    where: ["secsports.com news", "The SEC office in Birmingham", "DV Sport's customer pages"],
  },
  {
    key: "crew07-big-ten-vendor",
    title: "Does the Big Ten itself name Hawk-Eye as its football replay vendor?",
    course: "sideline-systems",
    lesson: "cricket-and-college-replay",
    quote: "No Big Ten announcement naming its replay vendor could be read for this course, so the course states only what the posting says.",
    severity: "medium",
    question: "Does the Big Ten (bigten.org or a conference release) name Hawk-Eye as its football replay and medical video vendor, and since which season?",
    claim: "Lesson 12 cites only Hawk-Eye's closed Rutgers posting: set-up of \"the SMART replay & medical systems\" at \"Big Ten Conference Football stadiums\".",
    stakes: "Medium: the lesson rests on one employer's posting.",
    needs: ["A Big Ten release or page naming the vendor, with date and locator"],
    where: ["https://bigten.org/fb/article/60351/ (404 on 2026-10-26)", "bigten.org football officiating pages", "The qualified reviewer"],
  },
  {
    key: "crew07-big-ten-vs-ivrs",
    title: "Is the Big Ten's SMART medical system the same as the NFL's injury video review system?",
    course: "sideline-systems",
    lesson: "during-and-after-the-game",
    quote: "The Big Ten posting's \"SMART replay & medical systems\" and the NFL's injury video review system both serve medical staff, but no source read for this course links them, so this course does not treat them as the same system.",
    severity: "low",
    question: "Is the medical video system a Hawk-Eye technician sets up at Big Ten football stadiums the same product, or the same kind of system, as the NFL's Injury Video Review System, and who uses it on game day?",
    claim: "Lesson 15 keeps the two apart: the Big Ten posting names \"SMART replay & medical systems\"; the NFL's system \"uses NFL Vision technology and the broadcast feed\".",
    stakes: "Low: the lesson makes no claim that they are the same.",
    needs: ["Hawk-Eye's or the Big Ten's own description of the medical system, with locator", "Or the qualified reviewer's account"],
    where: ["Hawk-Eye Innovations product pages", "The Big Ten conference office", "The qualified reviewer (a tracking or replay systems technician)"],
  },
  {
    key: "crew07-ivr-pay-unit",
    title: "Is the NFL injury video review operator's $38 an hourly rate?",
    course: "sideline-systems",
    lesson: "four-us-roles-as-posted",
    quote: "Hourly is therefore the likely unit, but it is a reading, not the posting's word, and the posting's unit is still unconfirmed.",
    severity: "medium",
    question: "What unit does the NFL attach to the $38 in its injury video review operator posting: per hour, per game or something else?",
    claim: "Lesson 16 reads $38 as most likely hourly: the NFL's pay text on its seasonal postings speaks of \"salaries or hourly rates,\" and $38 for an 8 to 9 hour game day would otherwise be under $5 an hour. The posting's salary line (HireVets copy, created April 15, 2026) gives $38 USD at both ends with no unit.",
    stakes: "Medium: a learner comparing offers needs the unit; the lesson never prints \"an hour\" as fact.",
    needs: ["The NFL's live posting, or the league's own statement of the unit, with date and locator", "Or the qualified reviewer's confirmation"],
    where: ["NFL Greenhouse board (job-boards.greenhouse.io/nflcareers) when the role reopens; recheck its public API from March 2027", "SHRM HireVets copies of the posting", "The qualified reviewer"],
  },
  {
    key: "crew07-rutgers-dates",
    title: "When did the Hawk-Eye Rutgers Big Ten technician posting open and close?",
    course: "sideline-systems",
    lesson: "four-us-roles-as-posted",
    quote: "The saved copy carries no publish or close date, so this course cannot say when it opened or closed.",
    severity: "low",
    question: "On what dates was Hawk-Eye's College Sports Systems Technician - Rutgers University, Big Ten posting published and closed, and did it cover sports beyond football?",
    claim: "Lesson 16 cites the closed startup.jobs copy, which says \"no longer available\" and carries no dates; it says both \"various sports\" and \"Big Ten Conference Football stadiums.\"",
    stakes: "Low: the lesson states no date; the dates would strengthen section 6's seasonality evidence.",
    needs: ["A dated copy of the posting (Hawk-Eye's board, TeamWork Online or another aggregator), with locator"],
    where: ["Hawk-Eye's Ashby board (jobs.ashbyhq.com/hawkeyeinnovations) in spring and summer 2027", "TeamWork Online's Hawk-Eye page (refused a plain request on 2026-10-26; ask the publisher to save it)", "The qualified reviewer"],
  },
  {
    key: "crew07-kinexon-translation",
    title: "Are this course's translations of KINEXON's German postings right?",
    course: "sideline-systems",
    lesson: "casual-freelance-and-remote-roles",
    quote: "Both postings are written in German, and this course's translations of them have not yet been checked by a German reader.",
    severity: "low",
    question: "Do KINEXON's Hamburg and Munich tracking operator postings say what lessons 17 and 21 report: about 6 hours a game and 2 to 3 games a month (\"ca. 6 Stunden pro Spiel - ca. 2-3 Spiele pro Monat\"), work in the Munich office with 30 minutes' preparation, and \"Freelancer oder im Rahmen eines Minijobs\"?",
    claim: "The research pack translated the German terms itself; lesson 21 quotes the employment line in German rather than translating it.",
    stakes: "Low: a mistranslated term could misstate the hours or the employment arrangement.",
    needs: ["A German reader's check of both postings' \"Rahmenbedingungen\" sections"],
    where: ["https://www.kinexon.com/jobs?gh_jid=4944464101", "https://www.kinexon.com/jobs?gh_jid=4960164101"],
  },
  {
    key: "crew07-occupation-pay",
    title: "Occupation-wide pay for broadcast, sound and video technicians",
    course: "sideline-systems",
    lesson: "pay-eligibility-and-the-ladder",
    quote: "No government pay survey for this work could be read for this course: the Bureau of Labor Statistics page for broadcast, sound and video technicians refused the request.",
    severity: "low",
    question: "What does the Bureau of Labor Statistics currently give as pay for broadcast, sound and video technicians, and should lesson 18 cite it beside the postings?",
    claim: "Lesson 18 gives only posted pay, each figure dated; no occupation-wide figure.",
    stakes: "Low: the lesson makes no market-rate claim.",
    needs: ["A saved copy of the BLS Occupational Outlook Handbook page, with its date and locator"],
    where: ["https://www.bls.gov/ooh/media-and-communication/broadcast-and-sound-engineering-technicians.htm (HTTP 403 to a plain request on 2026-10-26; ask the publisher to save it from a browser)"],
  },
  {
    key: "crew07-ivr-posting-season",
    title: "When does the NFL post injury video review operator roles each year?",
    course: "sideline-systems",
    lesson: "where-and-when-postings-open",
    quote: "Whether the NFL posts these roles every spring, this course cannot yet say: the copies read are from one year.",
    severity: "medium",
    question: "In which months does the NFL post its injury video review operator roles each year, and on which board first?",
    claim: "Lesson 19 dates the two copies read: Tampa Bay created April 6, 2026, and New Orleans created April 15, 2026 (expiration April 24, 2026), both on SHRM HireVets; the New Orleans copy's source Greenhouse job returned \"not found\" on October 26, 2026. An earlier session note expected June to August.",
    stakes: "Medium: a learner timing an application relies on the month.",
    needs: ["Dated postings from a second year, with locators", "Or the qualified reviewer's account of the hiring cycle"],
    where: ["NFL Greenhouse public API (boards-api.greenhouse.io/v1/boards/nflcareers/jobs), checked monthly from March 2027", "SHRM HireVets search for \"Injury Video Review Operator\"", "The qualified reviewer"],
  },
  {
    key: "crew07-ivr-markets",
    title: "Does every NFL stadium have its own injury video review operator posting?",
    course: "sideline-systems",
    lesson: "where-and-when-postings-open",
    quote: "Copies for two clubs were read, and whether every stadium has its own posting, this course could not confirm.",
    severity: "low",
    question: "Does the NFL post one injury video review operator posting per club market, and how many markets posted in 2026?",
    claim: "Lesson 19 cites copies for the New Orleans Saints (NFL, 2026b) and the Tampa Bay Buccaneers (NFL, 2026c) only.",
    stakes: "Low: the lesson makes no count; a count would help learners outside those two markets.",
    needs: ["A list of the 2026 or 2027 postings by market, with dates and locators"],
    where: ["SHRM HireVets", "NFL Greenhouse board when the roles reopen", "The qualified reviewer"],
  },
  {
    key: "crew07-hawkeye-us-technician-timing",
    title: "When does Hawk-Eye post its US venue technician roles?",
    course: "sideline-systems",
    lesson: "where-and-when-postings-open",
    quote: "On October 26, 2026, Hawk-Eye's board had no technician role for an NFL, MLB or Big Ten venue, so this course cannot say when those roles open (Hawk-Eye Innovations, n.d.-i).",
    severity: "low",
    question: "Does Hawk-Eye post technician roles for NFL, MLB or Big Ten venues on its public board, and in which months?",
    claim: "Lesson 19: the Ashby board's only US posting on October 26, 2026 was the SEC Live Operations Coordinator; the Rutgers Big Ten technician copy is closed and undated.",
    stakes: "Low: the lesson gives no month.",
    needs: ["Dated Hawk-Eye US technician postings, with locators"],
    where: ["Hawk-Eye Ashby API (api.ashbyhq.com/posting-api/job-board/hawkeyeinnovations), checked in spring and summer 2027", "TeamWork Online's Hawk-Eye page (ask the publisher to save it)", "The qualified reviewer"],
  },
  {
    key: "crew07-teamwork-alerts",
    title: "How do TeamWork Online job alerts work?",
    course: "sideline-systems",
    lesson: "where-and-when-postings-open",
    quote: "How those alerts work, how often they come, what they filter and whether they cost anything, this course could not read: TeamWork Online's own home and help pages did not load for this course's research.",
    severity: "low",
    question: "How do TeamWork Online's job alerts work (frequency, filters, cost), and what is the URL of its Hawk-Eye Innovations page?",
    claim: "Lesson 19 quotes only the saved Hawk-Eye list page: \"Get job alerts\" and \"Stay up to date on new jobs from Hawk-Eye Innovations.\" The saved copy did not record its URL.",
    stakes: "Low: the lesson names the feature and makes no claim about how it works.",
    needs: ["TeamWork Online's own help page on job alerts, saved from a browser, with date", "The Hawk-Eye page's URL for the reference"],
    where: ["https://www.teamworkonline.com/ (HTTP 403 to a plain request on 2026-10-26)", "https://help.teamworkonline.com/ (TLS error on 2026-10-26)"],
  },
  {
    key: "crew07-ivr-employment-type",
    title: "Is an NFL injury video review operator an NFL employee, a contractor or a staffing-provider worker?",
    course: "sideline-systems",
    lesson: "applying-and-how-you-are-employed",
    quote: "The posting asks operators to report hours \"in timekeeping system\" and gives a salary line, but it does not say whether the operator is an NFL employee, a contractor or a staffing provider's worker.",
    severity: "medium",
    question: "Who employs the NFL's injury video review operators, and on what terms (employee, contractor or through a staffing provider)?",
    claim: "Lesson 21 leaves it open. The research pack notes the posting mentions a timekeeping system and links to NFL benefits, which hints at NFL employment, but the employment type is not stated.",
    stakes: "Medium: the employer of record decides pay, benefits and taxes, and lesson 21 teaches learners to ask exactly this.",
    needs: ["The NFL's live posting stating the employment type, with locator", "Or the qualified reviewer's confirmation"],
    where: ["NFL Greenhouse board when the role reopens", "The qualified reviewer"],
  },
  // ── Break Into Sports & Media Broadcasting: unsourced lines found by the CREW-08 research, 2026-10-26 ──
  {
    key: "broadcasting-peak-dbfs",
    title: "Source the \"-6 to -3 dBFS\" peak target in the signal flow lesson",
    course: "broadcasting-break-in",
    lesson: "signal-flow-and-audio",
    quote: "Set gain so the loudest moments peak safely below distortion (a common target is around −6 to −3 dBFS on the meter).",
    severity: "medium",
    question: "Does any published standard, maker's manual or broadcaster's spec give \"around -6 to -3 dBFS\" as a peak target for a live broadcast mix, and if so where?",
    claim: "Lesson 6 gives \"a common target is around -6 to -3 dBFS\" and cites only the BLS occupation page, which says nothing about levels. The CREW-08 research (cloud-briefs/crew-08/research/01-audio-and-comms.md) found no source for it: Calrec's Audio Primer gives reference levels (-20 dBFS = +4 dBu in the US), ATSC A/85 gives loudness (-24 LKFS) and a true peak of -2 dBTP, and CREW-02 sound-craft deliberately gives no dBFS target.",
    stakes: "Medium: a learner who mixes to a peak target the industry does not use may run hot against a loudness spec or a true-peak ceiling. The figure is also repeated in the lesson's recall card and drill.",
    needs: ["A source with locator stating a dBFS peak target for live broadcast mixing", "Or a decision to rewrite the sentence around reference level and loudness (Calrec Audio, 2018, p. 13; ATSC A/85)"],
    where: ["Calrec Audio Primer, Issue 5 (2018), p. 13", "ATSC A/85:2026-07 and Annex M", "EBU R 128 (2023)", "A qualified A1"],
  },
  {
    key: "broadcasting-utility-entry-point",
    title: "Is utility \"the most common paid entry point\" on a live sports crew?",
    course: "broadcasting-break-in",
    lesson: "utility-technician-and-rigging",
    quote: "It is the most common paid entry point on a live sports crew, and it is where you earn trust.",
    severity: "medium",
    question: "Does any source (a crewing company, a truck provider, a union, a survey) say that utility is the most common paid entry point onto a live sports broadcast crew?",
    claim: "Lesson 3 says utility is \"the most common paid entry point on a live sports crew\" with no source; the lesson's recall card and a final quiz question repeat it. The one utility posting read for CREW-08, NFL Media's seasonal part-time utility (first published October 23, 2026), requires a \"Minimum of 5 years' experience working on a sound stage.\"",
    stakes: "Medium: career advice. A learner told utility is the usual way in may be surprised by a posting that asks for five years.",
    needs: ["A source with locator for \"most common paid entry point\"", "Or a truck provider's or regional network's utility posting showing an entry-level utility job", "Or a decision to soften the sentence"],
    where: ["Mobile TV Group crew page and crew handbook", "Game Creek Video and NEP careers pages", "NABET-CWA and IATSE broadcast locals", "The CREW-08 qualified reviewer"],
  },
  {
    key: "broadcasting-graphic-up-call",
    title: "Source the \"graphic up, replay ready\" call in the control room lesson",
    course: "broadcasting-break-in",
    lesson: "the-switcher-and-control-room",
    quote: "On a touchdown, the director calls \"graphic up, replay ready\".",
    severity: "low",
    question: "Does any director's manual, network production guide or teaching source give \"graphic up, replay ready\" (or a close form) as a director's call?",
    claim: "Lesson 8's worked example has the director call \"graphic up, replay ready\" and cites only the BLS page on producers and directors. The CREW-08 research found the ready-then-take pattern in ESPN's 2018 school productions manual (p. 24) and two teaching handouts, but no source for this call.",
    stakes: "Low: the example teaches the right idea (chairs act on the director's call) with a call no source states; a learner may repeat it on a headset as if it were standard.",
    needs: ["A source with locator for the call", "Or a decision to rewrite the example on ESPN's \"ready\" then \"take\" pattern (ESPN, 2018, p. 24)"],
    where: ["ESPN (2018) ESPN3 / ESPN+ school productions broadcast manual, p. 24", "Owens (2007) Elements of TV director style", "The CREW-08 qualified reviewer"],
  },
  // ── The Show Crew (CREW-08), filed 2026-10-26 ──────────────────────────────────────────────────────
  {
    key: "crew08-network-agreement-duties",
    title: "What do the DGA's network agreements say about sports ADs and stage managers?",
    course: "the-show-crew",
    lesson: "who-answers-to-whom",
    quote: "The duty text of those network agreements was not read for this course, so treat Article 2 as the guild's written description of the jobs, not as the sports contract.",
    severity: "low",
    question: "What do the DGA's Network Agreements with ABC, CBS and NBC say about the duties of associate directors and stage managers on network sports, and do they match the FLTTA's Article 2?",
    claim: "Lesson 1 quotes the FLTTA's Article 2 (2020 to 2023) for the director's and AD's duties, and says network sports work runs under separate agreements whose duty text was not read; only the 2026 to 2027 network rate cards were read.",
    stakes: "Low: the lesson already labels Article 2 as a written description; a matching network text would let it say so for sports.",
    needs: ["The duty sections of the DGA Network Agreements, with article and page", "Whether an FLTTA newer than 2020 to 2023 changed Article 2"],
    where: ["https://www.dga.org/Contracts/Agreements", "DGA network rate cards 2026 to 2027 (ABC, CBS, NBC)"],
  },
  {
    key: "crew08-gcv-79-area",
    title: "Game Creek truck 79: 64 by 24 or 64 by 22 feet?",
    course: "the-show-crew",
    lesson: "the-truck-and-the-studio",
    quote: "The page gives the A unit's working area two ways, 64 by 24 feet and 64 by 22 feet, so this course gives neither figure as fact.",
    severity: "low",
    question: "What is the working area of Game Creek Video truck 79's A unit when expanded?",
    claim: "Game Creek's page for 79 gives \"64′ by 24′\" in its heading and \"64' by 22'\" under Key Features (read 2026-10-26). Lesson 3 gives neither.",
    stakes: "Low: a size is not taught; a confirmed figure would let the lesson give one.",
    needs: ["Game Creek Video's confirmed figure, or a spec sheet stating it"],
    where: ["https://www.gamecreekvideo.com/truck/79/", "Game Creek Video sales or engineering contact"],
  },
  {
    key: "crew08-nfl-pay-unit",
    title: "Are the NFL's bare posted pay figures hourly?",
    course: "the-show-crew",
    lesson: "a1-a2-a3-as-posted",
    quote: "The NFL's own pay text says its ranges are \"salaries or hourly rates,\" so this course prints the figure as posted and adds no unit.",
    severity: "medium",
    question: "For NFL Media's seasonal studio postings (Audio 2 $65.47, V1/shading $77.91, TOC $60.06, broadcast associate $31 to $33, FAST $26 to $26.50, graphics designer $37 to $80, real-time systems coordinator $26 to $30), what is the unit of each figure?",
    claim: "Every NFL Greenhouse posting read on 2026-10-26 prints a bare dollar figure followed by \"USD\" and no unit; the pay paragraph says the range \"represents the range of salaries or hourly rates.\" The course prints each figure with no unit and never adds \"an hour\" (lessons 4, 9, 13, 14, 15, 18, 21 and 27, and the capstone, lesson 30). Lesson 27 adds the utility ($46.54), lighting director ($68.99), studio coordinator ($35 to $43), RedZone segment producer ($37.50 to $50), RedZone production assistant ($23.75 to $26.50) and NFL Films associate producer ($1,500 to $1,955), whose figure shows that one unit cannot fit every posting.",
    stakes: "Medium: pay is what a job seeker compares first. Printing no unit is honest but less useful; a wrong unit would mislead.",
    needs: ["The live posting page showing a unit, or NFL recruiting's written answer, per posting"],
    where: ["https://job-boards.greenhouse.io/nflcareers", "NFL recruiting"],
  },
  {
    key: "crew08-no-a1-posting",
    title: "Find a live posting titled A1",
    course: "the-show-crew",
    lesson: "a1-a2-a3-as-posted",
    quote: "So this course describes the A1 from that closed posting and from trade press, and a reviewer will recheck the boards before release.",
    severity: "medium",
    question: "Is a posting titled A1 (or \"audio mixer\" for a sports production) open on a network, league or truck provider's board, and what does it ask for?",
    claim: "On 2026-10-26 no posting titled A1 was open on the Fox, Disney or Warner Bros. Discovery Workday boards or the NFL Greenhouse board. Lesson 4 describes the A1 from a closed ESPN posting (aggregator copy, removed March 4, 2025) and lesson 5 from trade press.",
    stakes: "Medium: the A1 is a core chair; a live posting would give a primary, dated description and pay.",
    needs: ["A live A1 posting with date, employer, duties and pay as posted"],
    where: ["Fox, Disney (ESPN) and Warner Bros. Discovery Workday boards", "NFL Greenhouse board", "Truck providers' careers pages (Game Creek Video, NEP, Mobile TV Group)", "Recheck before release and in spring 2027"],
  },
  {
    key: "crew08-a3-undefined",
    title: "What is an A3?",
    course: "the-show-crew",
    lesson: "a1-a2-a3-as-posted",
    quote: "It does not say what A3 functions are, and no source read for this course defines an A3, so this course does not either.",
    severity: "low",
    question: "What does an A3 do on a sports or studio show, and which source says so?",
    claim: "NFL Media's Audio 2 posting says \"Perform other duties as assigned such as A3 functions\" without defining them; no other source read for the course defines an A3.",
    stakes: "Low: the course names the chair and does not describe it.",
    needs: ["A posting, manual or glossary defining A3, with locator", "Or the qualified reviewer's account"],
    where: ["Network and truck provider postings", "The qualified reviewer (an A1)"],
  },
  {
    key: "crew08-audio-team-titles",
    title: "Define submixer, audio guarantee and RF Manager",
    course: "the-show-crew",
    lesson: "the-audio-team-on-a-game",
    quote: "The articles use \"submixer,\" \"audio guarantee\" and \"RF Manager\" as titles without defining them, so this course gives them as titles only.",
    severity: "low",
    question: "What do a submixer (and an FX submixer), an audio guarantee and an RF Manager do on a network sports show?",
    claim: "Sports Video Group lists these titles on NFL playoff and 2026 World Series audio crews (Daley, 2024a, 2026) without defining them. Lesson 5 quotes one 2018 account of what a submixer sends the A1 and gives the rest as titles only.",
    stakes: "Low: a learner may meet these titles on a crew sheet; the course does not guess their duties.",
    needs: ["A defining source with locator for each title", "Or the qualified reviewer's definitions"],
    where: ["The qualified reviewer (an A1)", "Crewing company or truck provider crew handbooks", "Sports Video Group audio coverage"],
  },
  {
    key: "crew08-rf-small-show",
    title: "Who coordinates RF on a smaller show?",
    course: "the-show-crew",
    lesson: "the-audio-team-on-a-game",
    quote: "No source read for this course says who coordinates RF on a smaller show, whether the A1, an A2 or a vendor.",
    severity: "low",
    question: "On a regional or smaller network sports show without an RF manager or wireless vendor, which chair coordinates wireless frequencies?",
    claim: "Lesson 5 names RF coordination (Part 74, intermodulation, the coordination steps) and the RF Manager and wireless vendor titles on big shows; the Fox News A2 posting asks only for \"knowledge of RF frequencies.\"",
    stakes: "Low: a learner may not know whose job it is on a smaller crew.",
    needs: ["A posting or crew document assigning RF coordination on a smaller show", "Or the qualified reviewer's account"],
    where: ["Regional sports network postings", "The qualified reviewer (an A1)"],
  },
  {
    key: "crew08-afv-practice",
    title: "How do sports A1s use audio-follow-video?",
    course: "the-show-crew",
    lesson: "consoles-and-audio-follow-video",
    quote: "No source read for this course says how sports A1s use AFV on a live game, or for which sources, so this course leaves that to the reviewer.",
    severity: "low",
    question: "On a live sports game, do A1s use audio-follow-video, and for which sources (for example, camera-mounted mics, replay audio, field effects)?",
    claim: "Lesson 7 defines AFV from Sony, Ross Video and Calrec documentation and says nothing about how sports mixers use it.",
    stakes: "Low: the lesson teaches the function, not a practice.",
    needs: ["A mixer's published account or a network's audio spec with locator", "Or the qualified reviewer's account"],
    where: ["The qualified reviewer (an A1)", "Calrec or SSL application notes for sports"],
  },
  {
    key: "crew08-peak-target",
    title: "Is there a published digital peak target for a live sports mix?",
    course: "the-show-crew",
    lesson: "levels-formats-and-loudness",
    quote: "No source read for this course gives a digital peak target for a live mix, so this course gives none.",
    severity: "low",
    question: "Does any network spec, standard or maker's manual give a sample-peak target in dBFS for a live sports mix, separate from A/85's true-peak maximum?",
    claim: "Lesson 8 teaches Calrec's reference levels, A/85's -24 LKFS and -2 dBTP, and EBU R 128's -23 LUFS and -1 dBTP, and gives no dBFS peak target. See also broadcasting-peak-dbfs.",
    stakes: "Low: the lesson gives the targets that are sourced.",
    needs: ["A source with locator stating a dBFS peak target for live broadcast", "Or confirmation from the qualified reviewer that none is used"],
    where: ["Network audio delivery specs", "The qualified reviewer (an A1)"],
  },
  {
    key: "crew08-chip",
    title: "What does \"chip\" mean in a video operator posting?",
    course: "the-show-crew",
    lesson: "the-v1-as-posted",
    quote: "The posting uses \"chip\" without defining it, and no source read for this course defines it, so this course quotes the word and leaves its meaning to the reviewer.",
    severity: "low",
    question: "What does \"chip\" (and NBC's \"camera chipping\") mean in a video operator's duties, and which source defines it?",
    claim: "Fox News Media's senior video operator posting says \"Chip, color correct, and monitor video levels\" and NBC Sports' closed V1 posting asks for \"camera chipping\"; neither defines the word, and no source read for CREW-08 does.",
    stakes: "Low: the lesson quotes the word and teaches nothing about it.",
    needs: ["A defining source with locator (a maker's manual, a network glossary)", "Or the qualified reviewer's definition"],
    where: ["The qualified reviewer (a V1)", "Camera maker operation manuals (Sony, Ikegami, Grass Valley)"],
  },
  {
    key: "crew08-sony-panels",
    title: "Read Sony's RCP and CCU pages for the shading lessons",
    course: "the-show-crew",
    lesson: "scopes-and-matching-cameras",
    quote: "Sony's own product pages could not be read for this course, so this lesson describes no Sony panel, though the NFL posting names Sony camera chains.",
    severity: "low",
    question: "What do Sony's own pages or manuals say about its remote control panels (for example the RCP-3500) and CCUs, in terms a lesson can quote?",
    claim: "pro.sony returned HTTP 403 to every request on 2026-10-26; lesson 10 describes Grass Valley's and Leader's products from their pages and no Sony panel, though NFL Media's V1 posting names \"Sony broadcast camera chains, CCUs, and RCPs.\"",
    stakes: "Low: the lesson is complete without Sony; a Sony page would match the posting's named gear.",
    needs: ["A saved copy of a Sony RCP or HDCU product page or operation manual, with locator"],
    where: ["https://pro.sony/ue_US/products/camera-control-panels/rcp-1001 (refused 2026-10-26; open in a browser)", "Sony's manual download site", "CREW-00 lesson 8's Sony manual citation"],
  },
  {
    key: "crew08-v2-truck-duties",
    title: "What does a V2 do on a sports truck today?",
    course: "the-show-crew",
    lesson: "v2-robotics-and-the-chain",
    quote: "What a V2 does on a truck today is left to the reviewer, who has held the V1 chair.",
    severity: "medium",
    question: "On a network sports truck in 2026, what are the V2's duties (for example, chips, the monitor wall, iso feeds, backing up the V1), and which posting or document states them?",
    claim: "The only V2 sources are Turner Sports' closed 2022 and 2023 postings, which describe a studio V2 who is mostly an editor. No live V2 posting was found on the Fox, Disney, Warner Bros. Discovery, NFL or NBA boards on 2026-10-26. Lesson 11 teaches no truck V2 duty.",
    stakes: "Medium: the brief names the V2 as a chair; the course cannot yet describe it on a truck.",
    needs: ["A live V2 posting with date and duties", "Or the qualified reviewer's account of the truck V2"],
    where: ["Warner Bros. Discovery, Fox and NBCUniversal boards (recheck spring and summer 2027)", "Truck providers' crew pages", "The qualified reviewer (a V1)"],
  },
  {
    key: "crew08-no-replay-posting",
    title: "Find a live broadcast replay operator posting",
    course: "the-show-crew",
    lesson: "the-replay-operator",
    quote: "So this lesson describes the work from makers' pages and from postings that mention replay, and the reviewer, who has held the chair, will confirm it.",
    severity: "medium",
    question: "Is a posting for a broadcast replay operator (often listed by the system's name) open on a network, league or truck provider's board, and what duties, experience and pay does it state?",
    claim: "On 2026-10-26 no live posting titled replay operator or EVS operator was found on the Fox, Disney (ESPN, ABC), Warner Bros. Discovery, NFL or NBA boards. Lesson 12 assembles the replay operator's work from EVS, Ross Video and Chyron product pages and labels that as reasoning.",
    stakes: "Medium: replay is a core chair; a posting would give a primary, dated description and pay.",
    needs: ["A live replay operator posting with date, duties and pay as posted", "The reviewer's confirmation of the in-out, clip and playlist workflow"],
    where: ["Fox, Disney and Warner Bros. Discovery Workday boards; NFL Greenhouse; NBA Workday (recheck before the football and basketball seasons)", "Truck providers' crew pages", "The qualified reviewer (a replay operator)"],
  },
  {
    key: "crew08-count-back",
    title: "What does \"count back to directors\" mean in a playout posting?",
    course: "the-show-crew",
    lesson: "playout-rolling-elements",
    quote: "The posting does not say what \"count back\" means, and no source read for this course defines it, so this course quotes the phrase and leaves its meaning to the reviewer.",
    severity: "low",
    question: "In Fox News Media's playout posting, what does \"Count back to directors and roll elements simultaneously\" mean in practice (for example, counting down the time left in a rolling element)?",
    claim: "Lesson 13 quotes the duty and does not define it. ESPN's 2018 manual uses \"count us back from break\" for the AD's count out of a break, which is a different use.",
    stakes: "Low: the lesson teaches nothing about the phrase beyond quoting it.",
    needs: ["A defining source with locator", "Or the qualified reviewer's account"],
    where: ["The qualified reviewer", "Fox News Media playout training material, if public"],
  },
  {
    key: "crew08-toc-terms",
    title: "Define fax, goodnight procedures and split routes",
    course: "the-show-crew",
    lesson: "the-toc-feeds-in-and-out",
    quote: "\"Fax\" in \"Sync and Fax checks,\" \"goodnight procedures\" for a booked circuit, and \"split routes\" appear without definitions, and no source read for this course defines them, so this course quotes them and leaves their meanings to the reviewer.",
    severity: "low",
    question: "What do \"fax\" (as in \"Sync and Fax checks\" and \"full show fax\"), \"goodnight procedures\" for fiber and satellite bookings, and \"split routes\" mean, and which source defines each?",
    claim: "NFL Media's TOC posting uses all three without defining them; ESPN's 2018 manual uses \"fax\" as a noun and a verb for checks before air; Warner Bros. Discovery postings write \"setup and fax\". No source read for CREW-08 expands \"fax\" or defines the other two.",
    stakes: "Low: the lesson quotes the words and gives no definition.",
    needs: ["A published broadcast glossary or provider document defining each, with locator", "Or the qualified reviewer's definitions"],
    where: ["Fiber and satellite providers' booking guides (The Switch, Lumen)", "A truck provider's crew handbook", "The qualified reviewer"],
  },
  {
    key: "crew08-fill-key",
    title: "Define fill and key for graphics outputs",
    course: "the-show-crew",
    lesson: "real-time-graphics-systems",
    quote: "No source read for this course defines fill and key in plain words, so this course leaves that definition to the reviewer.",
    severity: "low",
    question: "What are the fill and the key signals of a graphics output, and how does a switcher's keyer use them, in a source a lesson can cite?",
    claim: "Lesson 16 quotes EVS (\"6ch Fill/Key\"), Ross Video (\"Video/Key\") and EVS MPlay (\"fill & key graphics\") and reasons only that a graphics output comes as a pair of signals. No source read for CREW-08 defines the terms.",
    stakes: "Low: the lesson gives no definition; a learner will meet the words on every graphics posting and spec.",
    needs: ["A maker's manual or glossary defining fill and key, with locator", "Or the qualified reviewer's definition (a technical director)"],
    where: ["Switcher makers' operation manuals (Grass Valley, Ross Video)", "Vizrt or Ross XPression documentation", "The qualified reviewer"],
  },
  {
    key: "crew08-first-and-ten-debut",
    title: "First-and-ten line: September 27, 1998, or the 1998 preseason?",
    course: "the-show-crew",
    lesson: "the-first-and-ten-line",
    quote: "Both may be true if a preseason test came first, but no source read for this course says so, so this course gives both accounts with their sources.",
    severity: "low",
    question: "When did the virtual first-and-ten line first air: ESPN's Sunday Night Football on September 27, 1998 (ESPN Press Room, 2013), or during the 1998 NFL preseason (Sports Video Group, 2017)? Was a preseason game a test?",
    claim: "Lesson 17 gives ESPN's date as ESPN's account and the preseason as the trade article's, and names the disagreement.",
    stakes: "Low: a date in a history paragraph; the lesson already shows both.",
    needs: ["ESPN's 1998 press release text (shown only as an image on the 2013 feature)", "Or a 1998 newspaper or trade report of the first airing, with date"],
    where: ["https://espnpressroom.com/feature/virtual-yellow-1st-and-ten-line-debuted-on-espn-15-years-ago-today/ (embedded release image)", "1998 newspaper archives", "Sportvision or SMT histories"],
  },
  {
    key: "crew08-tracking-method-now",
    title: "Which camera tracking method do networks use for the line today?",
    course: "the-show-crew",
    lesson: "the-first-and-ten-line",
    quote: "No source read for this course says which method any network uses today.",
    severity: "low",
    question: "In 2026, do network NFL and college football telecasts place the first-and-ten line with instrumented cameras (pan, tilt and zoom encoders) or image-based tracking, and whose system does each network use?",
    claim: "Lesson 17 contrasts the 2015 SMT account (instrumented cameras) with Chyron's and Vizrt's image-based products and says no source names any network's current method.",
    stakes: "Low: the lesson teaches both methods and names neither as current.",
    needs: ["A network's, vendor's or trade report's 2025 or 2026 statement naming the method and system for a named telecast"],
    where: ["Sports Video Group NFL production coverage, 2025 and 2026", "Vendor press releases (SMT, Chyron, Vizrt)", "The qualified reviewer"],
  },
  {
    key: "crew08-fox-line-where",
    title: "Where does Fox insert the first-and-ten line?",
    course: "the-show-crew",
    lesson: "the-first-and-ten-line",
    quote: "The posting does not say where the line itself is inserted, so this course does not say either.",
    severity: "low",
    question: "On Fox's NFL and college football telecasts, is the first-and-ten line inserted at the FOX Technology Center in Tempe, in the truck, or elsewhere?",
    claim: "Fox's 2027 Live Sports Virtual Enhancement Operator internship is on site in Tempe and works \"closely with remote Sports Production\"; lesson 17 reasons that the interns' work is done at Tempe and says the posting does not say where the line is inserted.",
    stakes: "Low: the lesson does not assert a location.",
    needs: ["A Fox or trade source stating where the line is inserted, with date"],
    where: ["Sports Video Group coverage of the FOX Technology Center", "Fox Sports press releases", "The qualified reviewer"],
  },
  {
    key: "crew08-truck-utility-posting",
    title: "What does a utility job on a remote sports truck ask?",
    course: "the-show-crew",
    lesson: "the-utility-as-posted",
    quote: "No source read for this course shows a utility posting for a remote sports truck, so this course does not say what a truck's utility job asks.",
    severity: "medium",
    question: "Is there a posting (or a truck provider's crew document) for a utility on a remote sports truck, and what experience, duties and pay does it state?",
    claim: "Lesson 18 reads NFL Media's studio utility posting (first published 2026-10-23), which requires a \"Minimum of 5 years' experience working on a sound stage,\" and ESPN's 2018 school manual. It says the five years is that posting's ask, not an industry rule, and says nothing about truck utility jobs. See also broadcasting-utility-entry-point.",
    stakes: "Medium: career advice. The one posting read asks for five years; a learner cannot tell whether truck utility work asks the same.",
    needs: ["A remote truck or regional network utility posting with date, duties, experience and pay as posted"],
    where: ["Mobile TV Group crew page and crew handbook", "Game Creek Video and NEP careers pages", "Regional sports network boards", "The qualified reviewer"],
  },
  {
    key: "crew08-floor-titles",
    title: "Are stage manager, floor manager and floor director the same job?",
    course: "the-show-crew",
    lesson: "the-stage-manager",
    quote: "No source read for this course says the three titles are the same job, so this course uses each source's own title.",
    severity: "low",
    question: "Do \"stage manager,\" \"floor manager\" and \"floor director\" name the same job on a live show, or do their duties differ by shop or contract?",
    claim: "The DGA, ESPN, NFL Media and Fox News use \"stage manager\"; an undated university handout and a school classroom handout use \"floor manager\"; FOX 5 DC's posting uses \"floor director.\" Lesson 20 treats them as overlapping titles and uses each source's own.",
    stakes: "Low: a learner may meet any of the three on a crew sheet.",
    needs: ["A guild, union or network document that equates or distinguishes the titles, with locator"],
    where: ["DGA agreements and glossary", "IATSE or NABET-CWA job classifications", "The qualified reviewer"],
  },
  {
    key: "crew08-ld-on-trucks",
    title: "Do remote sports trucks carry a lighting director?",
    course: "the-show-crew",
    lesson: "the-lighting-director",
    quote: "No source read for this course describes a lighting director on a remote sports truck crew, so this course does not say whether trucks carry one.",
    severity: "low",
    question: "On a remote sports production, is there a lighting director on the truck crew, and if so what does that chair do?",
    claim: "Lesson 21 reads NFL Media's studio lighting director posting, an undated university handout (LD \"predominately in a studio\") and ESPN's 2018 school manual (no LD in its crew list). It reasons that the LD is a studio chair in every source read and says nothing about trucks.",
    stakes: "Low: the lesson does not assert either way.",
    needs: ["A posting, crew sheet or trade report naming a lighting director on a remote sports truck, with date"],
    where: ["Truck providers' crew pages", "Sports Video Group coverage of arena lighting for broadcast", "The qualified reviewer"],
  },
  {
    key: "crew08-channel-layout",
    title: "Is there a standard intercom channel layout on a US sports truck?",
    course: "the-show-crew",
    lesson: "comms-who-hears-whom",
    quote: "No source read for this course states a standard channel layout for a US sports truck, such as one channel for production and one for cameras, so this course gives none.",
    severity: "low",
    question: "Do US sports trucks use a standard set of named intercom channels (for example production, cameras, engineering, replay, audio), and which document states it?",
    claim: "Lesson 22 teaches who hears whom from Clear-Com's partyline e-book (main station, camera isolate, IFB, the commentators' talkback circuit) and ESPN's 2018 school manual, and gives no channel plan. The capstone (lesson 30) tells learners to label any channel numbering as their own plan.",
    stakes: "Low: a learner writing a comms plan has no sourced layout to copy.",
    needs: ["A truck provider's crew handbook, a network's comms spec or a maker's application note for mobile units stating a channel layout, with locator"],
    where: ["Mobile TV Group crew handbook (linked from its crew page; not opened 2026-10-26)", "Clear-Com and Riedel application notes for mobile units", "The qualified reviewer"],
  },
  {
    key: "crew08-standby-call",
    title: "Do sports directors say \"standby\" on the headset?",
    course: "the-show-crew",
    lesson: "calls-and-counts",
    quote: "No sports source read for this course says a director says \"standby\" on the headset, so this course teaches \"ready\" and \"take,\" the words ESPN's manual uses.",
    severity: "low",
    question: "On a sports truck, does the director call \"standby\" on the headset, and in what order with \"ready\" and \"take\"?",
    claim: "ESPN's 2018 school manual (p. 24) gives \"ready 2\" then \"take two\"; Owens (2007), a university directing handout, has the director yell \"Stand By!\" in the studio before a taping; Clear-Com's call light means standby. No sports source read gives \"standby\" as a spoken headset call.",
    stakes: "Low: the lesson teaches the sourced pair and does not assert the third word.",
    needs: ["A sports director's manual, network guide or published account giving the full call sequence, with locator", "Or the qualified reviewer's account"],
    where: ["Network production manuals", "DGA craft event write-ups", "The qualified reviewer (a TD or director)"],
  },
  {
    key: "crew08-fax-expansion",
    title: "What does \"fax\" stand for in pre-air checks?",
    course: "the-show-crew",
    lesson: "checks-before-air",
    quote: "No source read for this course expands \"fax,\" so this course quotes it and does not guess what it stands for.",
    severity: "low",
    question: "In \"full show fax,\" \"camera fax,\" \"Sync and Fax checks\" and \"studio fax out,\" what does \"fax\" stand for, and which source says so?",
    claim: "ESPN's 2018 manual (pp. 21, 27, 31) and NFL Media's TOC and utility postings (2026) use \"fax\" as a noun and a verb for checking systems before air; no source read for CREW-08 expands it. Lesson 24 quotes the uses and gives no expansion. See also crew08-toc-terms (lesson 14).",
    stakes: "Low: the lesson teaches the use, not the origin. A guessed expansion would be an unsourced claim.",
    needs: ["A broadcast glossary, manual or provider document expanding \"fax,\" with locator"],
    where: ["Network and truck provider glossaries", "SMPTE or SBE glossaries", "The qualified reviewer"],
  },
  {
    key: "crew08-one-play-order",
    title: "Check the one-play walk-through against a truck",
    course: "the-show-crew",
    lesson: "one-play-through-every-chair",
    quote: "No source read for this course follows a single play through a sports truck, chair by chair, so the order below is reasoned from what each source says its chair does, and the reviewer will check it.",
    severity: "medium",
    question: "Does lesson 25's order of actions for one football play (director's call, TD's switch, replay recording, the A1's mix, the producer's request, replay playback, graphics, the virtual line, the AD's break) match what happens on a network sports truck?",
    claim: "Each row of lesson 25's table cites the source for what that chair does (ESPN, 2018; EVS; Daley, 2018; Vizrt; NFL, 2026e, 2026h; Fox Corporation, 2026a); the order and timing are the course's reasoning.",
    stakes: "Medium: the walk-through is how a learner pictures the whole crew working; a wrong order would mislead.",
    needs: ["A network or truck source describing a play's workflow across chairs", "Or the qualified reviewer's correction of the order"],
    where: ["The qualified reviewer (a TD, director or replay operator)", "Sports Video Group production profiles"],
  },
  {
    key: "crew08-who-fixes-what",
    title: "Which chair fixes which fault on a network sports truck?",
    course: "the-show-crew",
    lesson: "when-something-breaks",
    quote: "No source read for this course assigns faults chair by chair on a network sports truck, for example whether the A1 or the engineer in charge owns a dead headset, so this lesson teaches only what the sources do say: who is the first line, and where a fault goes next.",
    severity: "low",
    question: "On a network sports truck, which chair owns which fault (a dead headset, a camera with no tally, a lost feed, a graphics error), and who escalates to whom?",
    claim: "Lesson 26 teaches ESPN's engineer in charge (2018), NFL Media's studio coordinator and TOC first-line roles (2026o, 2026l), and a few operators' first fixes from postings, and reasons a general pattern; it assigns no fault to a chair beyond what a source says.",
    stakes: "Low: the lesson is explicit about the gap.",
    needs: ["A truck provider's or network's escalation procedure, with locator", "Or the qualified reviewer's account"],
    where: ["Truck providers' crew handbooks", "CREW-05 lesson 26 sources", "The qualified reviewer"],
  },
  {
    key: "crew08-missing-pay-figures",
    title: "Pay for two NFL postings that showed none",
    course: "the-show-crew",
    lesson: "postings-side-by-side",
    quote: "Two NFL postings showed no pay figure in the text read for this course, so this course gives none for them.",
    severity: "low",
    question: "Do the live pages for NFL Digital Media's part-time segment producer (first published 2026-10-12) and the agency-staffed associate for real-time systems (2026-09-17) show a pay figure, and what is it?",
    claim: "Both postings, read through the NFL's public Greenhouse API on 2026-10-26, showed no pay figure; the real-time systems associate is an agency employee whose terms \"are handled by the agency.\" Lesson 27's table shows \"none shown\" for both.",
    stakes: "Low: two rows of a pay table are blank.",
    needs: ["The live posting pages, read on a stated date, with any pay line quoted as posted"],
    where: ["https://job-boards.greenhouse.io/nflcareers/jobs/5446043008", "https://job-boards.greenhouse.io/nflcareers/jobs/5414662008"],
  },
  {
    key: "crew08-nabet-codes",
    title: "What do NABET-CWA's availability codes mean?",
    course: "the-show-crew",
    lesson: "freelance-staff-and-the-season",
    quote: "The page does not define the codes, so this course does not define them.",
    severity: "low",
    question: "On NABET-CWA's members-for-hire page, what do the availability codes \"PT,\" \"DH,\" \"FT\" and \"Contract\" mean?",
    claim: "The page lists the codes without defining them (read 2026-10-26). Lesson 28 reasons only that \"DH\" most likely means daily hire, the term NABET-CWA's ABC Daily Hire Benefits Bulletin uses, and defines none of the codes.",
    stakes: "Low: a learner reading the list may misread a member's availability.",
    needs: ["NABET-CWA's own definition of the codes, with locator"],
    where: ["https://nabetcwa.org/members-hire", "NABET-CWA national office"],
  },
  {
    key: "crew08-utility-ladder",
    title: "Does any employer publish a path from utility to a chair?",
    course: "the-show-crew",
    lesson: "from-utility-to-a-chair",
    quote: "No posting read for this course describes a path from utility to a chair; each says only what its own job asks.",
    severity: "medium",
    question: "Does any network, truck provider, league or union publish a career path from utility (or production assistant) to an operating chair or a calling chair, and what steps and times does it give?",
    claim: "Lesson 29 sets out the experience each posting read asks (from the Fox internship, tagged #EntryLevel, to NFL Media's 5 to 10 years for Audio 2 and V1) and reasons that the internship, not NFL Media's studio utility (five years on a sound stage), is the entry-level rung in those postings. It draws no ladder. The only path described is a crewing firm's view of audio, \"from school to A2 to A1,\" in trade press (Daley, 2024b).",
    stakes: "Medium: career advice. Learners want a path, and the brief names \"the path from utility to a chair\"; the course can give only what postings ask.",
    needs: ["An employer's, union's or truck provider's published career path, with date and locator", "Or the qualified reviewer's account, labeled as one account"],
    where: ["Truck providers' careers and crew pages", "NABET-CWA and IATSE training pages", "Sports Video Group workforce coverage", "The qualified reviewer"],
  },
  // ── Where We Rested (REST-00) and the Green Book route course, corrected 2026-11-01 ────────────
  {
    key: "wwr-idlewild-lot-owners-association",
    title: "Idlewild Lot Owners Association: 1920 or 1921, and who formed it?",
    course: "where-we-rested",
    lesson: "wwr-idlewild-1912",
    quote: "Until that filing is read, this course teaches the question, not an answer.",
    severity: "medium",
    question:
      "When was the Idlewild Lot Owners Association formed or incorporated, and by whom: the founders with William Jennings in 1920, or the Black property owners taking over from the developers in August 1921?",
    claim:
      "Lesson 4 reports two accounts side by side: the community's own (the course said in July 2026, citing the community's History page, that the developers handed ownership and management to the association, incorporated August 1921 and run by the Black owners; the 2026-11-01 source audit found that the page does not say so now and did not in Wayback copies of August 29, 2025 and May 31, 2026, so the 1921 account's source is unknown and the course now labels it that way) and a Michigan History Center marker as transcribed by Read the Plaque (formed in 1920 by Lemon, Wright, Erastus and Adelbert Branch, and William Jennings, for public improvements and maintenance). Lessons 10, 12, 14, 18, 19 and 21 carry the same hedge.",
    stakes:
      "Medium. The course once called the 1921 transfer 'the single most under-taught fact about Idlewild'. If the founders formed the association, the story is a developer's maintenance body, not a buyers' takeover, and REST-02 (Idlewild after 1921) would start from a false premise.",
    needs: [
      "The association's articles of incorporation: filing date, incorporators' names, and stated purpose",
      "The marker's own text from the State of Michigan's marker record (title, registered site number, year), to confirm the transcription",
      "Whether any later filing transferred the resort company's property or management to the association, with its date",
    ],
    where: [
      "Michigan Department of Licensing and Regulatory Affairs, Corporations Division, business entity search and archived filings",
      "Michigan History Center historical marker database",
      "Walker, L., & Wilson, B. C. (2002). Black Eden: The Idlewild community. Michigan State University Press (to buy or borrow)",
      "The Idlewild Historic & Cultural Center",
    ],
  },
  // ── REST-05 Belmont Beach and the City's Water, built 2026-11-01 ───────────────────────────────
  {
    key: "bb-2026-listing-boundary",
    title: "Belmont: does the 2026 National Register listing include the park, or only the beach?",
    course: "belmont-beach-and-the-citys-water",
    lesson: "bb-1959-to-2026",
    quote: "so this course does not say whether Rev. Mozel Sanders Park is inside the listing.",
    severity: "medium",
    question:
      "What boundary did the National Park Service accept when it listed SG100013298 on July 31, 2026: the nominated 42-acre 'Belmont Park & Beach' (beach, levee and parkway, and park), or only the strip between White River Parkway West Drive and the river?",
    claim:
      "Lesson 16 shows that the 2024 form nominates 'Belmont Park & Beach' (about 42 acres) while the NPS weekly list and the state agenda name 'Belmont Beach' bounded by the parkway and the river, and leaves the question open. Lessons 25 and the final quiz repeat it.",
    stakes:
      "Medium. A learner told the park is listed (or not) could repeat it to a reviewer or a city meeting; the Friends of Belmont Beach will know the answer.",
    needs: ["The final accepted registration form or the NPS listing record for SG100013298, with its verbal boundary description and acreage"],
    where: ["NPGallery / the National Register database, SG100013298", "Indiana DNR Division of Historic Preservation and Archaeology", "The Friends of Belmont Beach (reviewer)"],
  },
  {
    key: "bb-fleming-1927-condemn-or-buy",
    title: "1927 Spring Hill Country Club: did the Parks Board threaten condemnation, or buy the land?",
    course: "belmont-beach-and-the-citys-water",
    lesson: "bb-1927-country-club",
    quote: "This course does not decide which happened.",
    severity: "low",
    question:
      "How did the city stop Henry Fleming's group from acquiring the former Casino Gardens (now Municipal Gardens) for the Spring Hill Country Club in 1927: a threat to condemn, a purchase by the parks board, or both in sequence? And was the site at West 20th Street and Lafayette Road?",
    claim:
      "Lesson 4 teaches Mullins (2016, 'threatened to condemn') and Wooten (2023, 'stepped in and bought the land') side by side; the 2024 nomination says only that the city 'blocked' the group.",
    stakes: "Low. Both versions agree the city stopped a Black purchase; the open part is the instrument.",
    needs: ["The 1927 Indianapolis Recorder issues on the Spring Hill plan (Mullins links them)", "Parks board minutes or a deed for the Municipal Gardens land, 1927 to 1928"],
    where: ["Hoosier State Chronicles (newspapers.library.in.gov), Indianapolis Recorder 1927", "Indianapolis Star, 2014, on Casino Gardens (cited by Mullins)", "Indy Parks records; Marion County Recorder"],
  },
  {
    key: "bb-douglass-pool-opening-year",
    title: "Douglass Park pool: opened June 1922 or 1927?",
    course: "belmont-beach-and-the-citys-water",
    lesson: "bb-douglass-park-pool",
    quote: "**This course does not pick.**",
    severity: "low",
    question: "In what year did the swimming pool at Frederick Douglass Park, Indianapolis, open?",
    claim:
      "Lesson 13 shows June 1922 (Verderame, 2023) against 1927 (Indy Parks, n.d.; Garner, 2024, citing a 1932 Indianapolis Times article), and one record that dates the park itself to 1927.",
    stakes: "Low. A date in a comparison table; lesson 8 quotes the nomination's 1927 and flags it.",
    needs: ["A dated newspaper notice of the pool's opening, or the parks department's dated drawings or annual report"],
    where: ["Indianapolis Recorder and Indianapolis News, June 1922 and summer 1927", "Indiana Memory, Indianapolis Parks drawings (BSU_IndplsPDArc-5379)", "Indy Parks"],
  },
  {
    key: "bb-riverside-segregation-end",
    title: "Riverside Amusement Park: when did its 'white only' policy end?",
    course: "belmont-beach-and-the-citys-water",
    lesson: "bb-how-indianapolis-desegregated",
    quote: "The post read for this course does not say.",
    severity: "low",
    question: "When did Riverside Amusement Park in Indianapolis end its whites-only policy, and was the NAACP Youth picket in 1962 or 1963?",
    claim:
      "Lesson 14 uses Sutton (2019): officially segregated from 1919, a picket photographed in June 1962, a Recorder article of July 21, 1962. Search snippets (IBJ, Indianapolis Monthly) say 1963; not used.",
    stakes: "Low. An end date the course leaves blank.",
    needs: ["The Recorder's 1962 and 1963 coverage", "Any dated statement by the park or the city"],
    where: ["Hoosier State Chronicles, Indianapolis Recorder, 1962 to 1964", "Indiana Historical Society"],
  },
  {
    key: "bb-monson-manager-or-owner",
    title: "Monson Motor Lodge, 1964: was the man who poured the acid the manager or the owner?",
    course: "belmont-beach-and-the-citys-water",
    lesson: "bb-wade-ins-and-carousels",
    quote: "This course does not decide which, and does not name him.",
    severity: "low",
    question: "On June 18, 1964, was the man who poured muriatic acid into the Monson Motor Lodge pool its manager, its owner, or both?",
    claim: "Lesson 21 reports the NPS theme study ('the hotel's manager') and NPR, 2014 ('the hotel owner') without choosing.",
    stakes: "Low. A role word in a case card.",
    needs: ["A contemporary newspaper account or a property record naming the motel's owner and manager in June 1964"],
    where: ["St. Augustine Record, June 1964", "St. Johns County property records", "Wolcott (2012), p. 167"],
  },
  {
    key: "bb-belmont-integration-date",
    title: "When were Indianapolis's city beaches, Belmont included, integrated?",
    course: "belmont-beach-and-the-citys-water",
    lesson: "bb-how-indianapolis-desegregated",
    quote: "A date for the beaches themselves is not in any source read here.",
    severity: "low",
    question: "In what year did the city of Indianapolis end race designation at its beaches (Belmont, Riverside, 26th Street) and pools?",
    claim:
      "Lesson 14 quotes the nomination's undated sentence ('The city parks and beaches were now integrated') and the Indiana Memory record ('integrated in the 1960s').",
    stakes: "Low. The course leaves the date blank rather than guess.",
    needs: ["A park board resolution, a city ordinance, or dated Recorder coverage of the change"],
    where: ["Indianapolis Recorder, 1945 to 1965", "Indy Parks board minutes", "Indiana State Library"],
  },
  {
    key: "gbr-winks-panorama-opening-year",
    title: "Winks Panorama: built or opened in 1925 or 1928?",
    course: "green-book-how-to-read-a-route",
    lesson: "gbr-map",
    quote: "That is a reason to prefer one source, not proof.",
    severity: "low",
    question:
      "In what year was the Winks Panorama lodge built, and in what year did it open to guests?",
    claim:
      "The map lesson uses 1928 (Kahrl & Cammeron, 2022, pp. 56, 174, period of significance 1928 to 1965) and shows that the National Park Service's 2021 place page says built 1925 and used from 1925.",
    stakes:
      "Low. A map-point date in the Green Book route course; REST-04 will teach Lincoln Hills and must use the same answer.",
    needs: [
      "The construction and opening dates as stated in the 1980 National Register nomination (NRIS 80000901), the 2014 boundary increase (NRIS 13001035), or the National Historic Landmark nomination, with page",
    ],
    where: [
      "NPGallery, NRIS 80000901 and 13001035 (the 2014 file is over 10 MB and was not fetched)",
      "National Park Service National Historic Landmarks program, Winks Panorama nomination",
      "History Colorado",
    ],
  },
  // ── Speedway (IMS Museum review, 2026-11-16; plans/100) ───────────────────────────────────────
  {
    key: "speedway-ims-museum-hours-yearly",
    course: "speedway",
    lesson: "e1-the-race-that-started-it-all-1911",
    quote: "The museum is open 363 days a year and closes only on Thanksgiving and Christmas Day",
    title: "Re-verify the IMS Museum's days open and rotating exhibits (yearly)",
    severity: "low",
    question:
      "Does the IMS Museum's own site still say it is open 363 days a year, closed only on Thanksgiving and Christmas Day, and that its rotating exhibitions change every six to nine months? Re-check every November (rubric v1.7 gate D11).",
    claim:
      "Episode 1's 'Visiting the museum' section states the 363 days and the two closures (imsmuseum.org, opened 2026-11-16) and says exhibits rotate (imsmuseum.org/visit/current-exhibitions/, same date).",
    stakes:
      "Low, but it is the exact error the museum's Director of Education caught: the course and its teacher packet said the museum was open year-round and that named artifacts could be seen in person. A teacher who plans a field trip from the lesson trusts these lines.",
    needs: [
      "The current wording on https://imsmuseum.org/ about days open and closures, with the date checked",
      "The current wording on https://imsmuseum.org/visit/current-exhibitions/ about how often exhibitions change",
    ],
    where: ["https://imsmuseum.org/", "https://imsmuseum.org/visit/plan-your-visit/", "https://imsmuseum.org/visit/current-exhibitions/"],
  },
  {
    key: "speedway-harroun-mirror-useless-quote",
    course: "speedway",
    lesson: "e1-the-race-that-started-it-all-1911",
    quote: "Harroun later admitted that the mirror barely worked",
    title: "Where did Harroun say his mirror barely worked?",
    severity: "medium",
    question:
      "What is the original, dated source for Harroun's statement that the mirror vibrated on the bricks and was close to useless (quoted in later articles as 'on the brick surface, I couldn't see a damn thing in it')?",
    claim:
      "Episode 1 says Harroun later admitted the mirror barely worked because the brick surface made it vibrate, and that it was almost useless during the race. No source is cited for it; the articles found on 2026-11-16 (Florida NewsLine, 2024; Jalopnik, 2026) give no original.",
    stakes:
      "Medium. It is a quoted admission put in a real person's mouth, and the revised Episode 1 now teaches students to check exactly this kind of claim.",
    needs: [
      "The interview, article or memoir where Harroun said it, with date and page",
      "If none can be found: say so, and the lesson drops the sentence or marks it as a later retelling",
    ],
    where: [
      "IMS Museum archives and the Speedway historian",
      "Indianapolis Star archive (Harroun interviews on anniversaries, for example 1961 and 1968)",
      "The Christchurch Press, 1968-05-17 (Papers Past), which a search snippet suggests discusses the story; blocked on 2026-11-16",
    ],
  },
  {
    key: "speedway-automobile-1906-mirror-page",
    course: "speedway",
    lesson: "e1-the-race-that-started-it-all-1911",
    quote: "(\"Body Work at Paris Salon,\" 1906, pp. 910-911)",
    title: "Page 910 or 911 for the 1906 car-mirror report?",
    severity: "low",
    question:
      "On which printed page of The Automobile, December 27, 1906 (Vol. 15, No. 26), does the passage under the subhead 'Mirrors on Many Closed Bodies' appear?",
    claim:
      "Episode 1 cites the passage as pp. 910-911 because the Internet Archive OCR text places it between the page 910 and page 912 headers.",
    stakes: "Low: a locator, not a fact. The source-hosting rule asks for the printed page.",
    needs: ["The printed page number, read from the page image of the scan"],
    where: ["https://archive.org/details/sim_automotive-industries_1906-12-27_15_26 (page images)"],
  },
  {
    key: "speedway-e5-wikipedia-fuel-facts",
    course: "speedway",
    lesson: "e5-fuel-for-thought",
    quote: "Every Indy car has an 18.5-gallon fuel tank (Wikipedia, 2026).",
    title: "Episode 5 cites Wikipedia for two fuel facts and leaves the 2007 winner uncited",
    severity: "medium",
    question:
      "What primary or official sources document (a) USAC's switch of the Indianapolis 500 to methanol for 1965 and (b) today's 18.5-gallon Indy car fuel cell, and what source names Dario Franchitti as the winner of the rain-shortened 2007 race?",
    claim:
      "Episode 5 cites \"(Wikipedia, 2026)\", now only the IndyCar Series article, for the 1965 methanol mandate and the 18.5-gallon tank. Rubric Part H makes Wikipedia a pointer, never a citation. The line \"Dario Franchitti won the rain-shortened 2007 Indy 500\" carries no citation; it may have leaned on the Grokipedia-retrieved 2007 Indianapolis 500 entry that was cut with the 30-to-22-gallon tank sentence on 2026-12-10 (BAM: cut, not re-source).",
    stakes:
      "Medium: no AI source remains, but two numbers a learner will repeat rest on an encyclopedia, and one race result rests on nothing.",
    needs: [
      "For each of the two numbers, a dated official or primary source (the USAC or IndyCar rulebook, an IMS history page, a contemporary report), read in full, with the page or section",
      "A source for the 2007 winner and the rain-shortened finish (IMS's race history page or a contemporary report), or a decision to cut the line",
      "Owner approval of the new sources, then a corrections entry in scripts/lib/speedway-corrections.ts swapping each in-text citation and the Sources line",
    ],
    where: [
      "IndyCar rulebook (current), fuel cell capacity section",
      "IMS Museum and indianapolismotorspeedway.com history pages on the 1964 fire and the 1965 methanol rule",
      "indianapolismotorspeedway.com past results for 2007",
    ],
  },
  // Monodrama I: Writing the Solo Piece, rebuilt 2026-12-26. Four facts held out of the lessons on purpose until a
  // second source is fetched (packet decision 15 and "Where the sources disagree"); the lessons state only what is settled.
  {
    key: "monodrama-ebt-first-performance-day",
    course: "monodrama-writing",
    lesson: "mono-the-forms",
    quote: "First performed at the Ludlow Fringe in 2013",
    title: "Every Brilliant Thing: the day of its first performance",
    severity: "low",
    question: "On what day was Every Brilliant Thing first performed at the Ludlow Fringe Festival in 2013?",
    claim:
      "Lesson 3 says only \"First performed at the Ludlow Fringe in 2013\". One fetched source, the State Theatre Company South Australia's 2023 access guide, gives \"28 June 2013 at Ludlow Fringe Festival\"; the course gives the day only when a second, independent source agrees.",
    stakes: "Low: the year and the festival are settled. A single-source day would be printed to teachers as fact.",
    needs: [
      "A second, independent source giving the day of the first performance (the published script's front matter, Paines Plough's or Pentabus's archive, a dated 2013 review or listing)",
    ],
    where: [
      "Macmillan and Donahoe, Every Brilliant Thing (Oberon Books, 2015), first-performance page",
      "Pentabus Theatre Company's production archive; Ludlow Fringe 2013 listings",
    ],
  },
  {
    key: "monodrama-not-i-premiere-day",
    course: "monodrama-writing",
    lesson: "mono-the-forms",
    quote: "First performed in New York at Lincoln Center's Forum Theatre in 1972",
    title: "Not I: the day of its 1972 premiere",
    severity: "low",
    question: "On what day in 1972 did Not I premiere at Lincoln Center's Forum Theatre in New York?",
    claim:
      "Lesson 3 gives the year only. Concord Theatricals' licensing page says it \"premiered in New York City at Lincoln Center's Forum Theatre on November 22, 1972\"; that is one source, so the day is held.",
    stakes: "Low: the year, the theater and the cast are settled by the licensing page.",
    needs: ["A second source for the premiere day: a published Beckett chronology, the Lincoln Center archive, or a dated review"],
    where: ["Lincoln Center's performance archive", "A dated New York newspaper review of the 1972 Forum Theatre production"],
  },
  {
    key: "monodrama-butcher-first-edition-year",
    course: "monodrama-writing",
    title: "Butcher's translation of the Poetics: year of the first edition",
    severity: "low",
    question: "In what year was S. H. Butcher's translation of Aristotle's Poetics first published?",
    claim:
      "The course cites the Project Gutenberg edition (1999) with the original composition date and omits the year of Butcher's first edition, because the year has not been read on a title page.",
    stakes: "Low: the citation is complete without it. It would let the reference read \"(Original work published ...)\" for the translation.",
    needs: ["The title page or catalog record of the first edition of Butcher's translation of the Poetics, with its year (the Gutenberg text names no source edition)"],
    where: ["The Library of Congress catalog", "HathiTrust or the Internet Archive scan of the first edition"],
  },
  {
    key: "monodrama-the-stronger-first-production",
    course: "monodrama-writing",
    title: "The Stronger: year of its first production",
    severity: "low",
    question: "When and where was Strindberg's The Stronger first performed?",
    claim:
      "The course gives no first-production year for The Stronger. It cites the play as printed in the Olands' 1912 translation and draws nothing from its stage history.",
    stakes: "Low: no lesson states a date, so nothing is wrong today; a learner or teacher may ask.",
    needs: ["The year and place of the first production, from a scholarly edition or a theater history that cites its source"],
    where: ["A scholarly edition of Strindberg's plays with a production note", "A Strindberg chronology from a university press"],
  },
];

export function getResearchCheck(key: string): ResearchCheck | undefined {
  return RESEARCH_CHECKS.find((c) => c.key === key);
}

export interface ResearchCheckGroup {
  course: string;
  checks: ResearchCheck[];
}

/** Grouped by course, high severity first inside each group. */
export function groupedResearchChecks(): ResearchCheckGroup[] {
  const rank = { high: 0, medium: 1, low: 2 } as const;
  const byCourse = new Map<string, ResearchCheck[]>();
  for (const c of RESEARCH_CHECKS) {
    const list = byCourse.get(c.course);
    if (list) list.push(c);
    else byCourse.set(c.course, [c]);
  }
  return [...byCourse.entries()].map(([course, checks]) => ({
    course,
    checks: [...checks].sort((a, b) => rank[a.severity] - rank[b.severity]),
  }));
}

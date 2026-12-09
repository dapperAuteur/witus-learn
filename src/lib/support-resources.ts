// Help lines and support resources for schools whose courses are about alcohol, tobacco and drugs
// (BAM, 2026-12-08: "add a page and link from landing page(s) and courses to addiction help and hot
// lines for BVC pages, especially alcohol, drug related content", and "link to each organization's
// site"). Pure data and helpers (no db, no next/headers) so tests/support-resources.test.ts runs
// offline and the client age gate can import it.
//
// AUTHORITATIVE VALUES (gemini/witus CLAUDE.md, Authoritative-values rule). Every number, text
// keyword, address and description below was read on 2026-12-08 from the page named in the
// comment beside it, and each entry links to its organization's own page. Nothing here is from
// memory. Three organizations' own sites refused automated requests that day (HTTP 403 from
// samhsa.gov, poisonhelp.hrsa.gov and 911.gov, and fcc.gov for text-to-911). For those the values
// were read on another official page, named in the comment, and the entry links to a page that
// could be opened: SAMHSA's helpline from USA.gov (the federal government's portal), Poison Help
// from America's Poison Centers' own site, and 911 from NIMH, CDC and NIAAA. Text-to-911 is left
// out because no page that could be opened confirmed where it works. witus-learn task 442 asks
// BAM to open those pages in a browser and confirm.
//
// TEXT KEYWORDS (BAM, 2026-12-08: the text buttons prefill the keyword, the way the organizations'
// own buttons do). A text line whose organization asks for a keyword gets it in the link's body, in
// the form Crisis Text Line's own buttons use, `sms:741741?&body=HOME` (Kids Help Phone's use the
// same `?&body=` query). The `?&` is meant to put the body where both iOS (after `&`) and Android
// (after `?`) look for it; that rests on those two organizations' use of the form and has not been
// tried on a phone here yet (witus-learn task 444, step 3). Each keyword below is the one
// the organization's own page names (read 2026-12-08, quoted in the comment beside it). A line
// with no keyword (988, the Veterans Crisis Line, Canada's 9-8-8) keeps a bare `sms:` link, as
// its own site's buttons do. SAMHSA's keyword is the texter's own ZIP code, so nothing is
// prefilled.
//
// PHONE CHECK (BAM, 2026-12-09, task 444 step 3): every keyword button prefilled except two. Shout's
// `sms:85258?&body=SHOUT` opened an empty message although the same form prefilled for 741741 and
// 686868; the cause is not known, so Shout's button now copies Shout's own button exactly (below).
// Text About It's button was bare on purpose, waiting on BAM's choice of word; it now sends HELLO,
// the word every button on the service's own page sends (BAM's rule of 2026-12-08: prefill the way
// the organizations' own buttons do).
//
// When a number changes: fetch the organization's page, change the value, change SUPPORT_CHECKED,
// and update the comment. The tests pin the required lines so a typo fails the build.

/** The day every entry below was last read on its source page. Shown on the page. */
export const SUPPORT_CHECKED = "2026-12-08";

/** How far a school's help-lines notices reach.
 *
 *    every-course : the whole school is about alcohol, tobacco and drugs. The home page, the
 *                   school-wide age gate and every course and lesson page carry a notice.
 *    bvc-season-1 : the school carries copies of Better Vice Club Season 1 beside courses on other
 *                   subjects. Only those copies carry a notice; the home page and every other course
 *                   carry nothing. */
export type SupportScope = "every-course" | "bvc-season-1";

/** Schools that get the support page, and the reach of their notices. Keyed by tenant slug
 *  (scripts/seed-tenants.ts), the same way school-disclaimer.ts is, so another school is one line.
 *
 *    better-vice-club : its courses are the ones about alcohol, tobacco and drugs.
 *    learn-witus      : BAM, 2026-12-08: "add /support to Learn.WitUS too". It carries the seven
 *                       Season 1 episodes under "Better Vice Club: Origin Stories" (the S1 share in
 *                       scripts/seed-bvc-real.ts).
 *
 *  ElementaryMBA also carries the Season 1 episodes, but it is a white-label school that does not
 *  link to Better Vice Club, so it stays out: no page, no notice, no footer link. */
const SUPPORT_SCHOOLS: ReadonlyMap<string, SupportScope> = new Map<string, SupportScope>([
  ["better-vice-club", "every-course"],
  ["learn-witus", "bvc-season-1"],
]);

export const SUPPORT_PATH = "/support";

/** The /support page renders (and the sitemap and the per-school footer list it). */
export function hasSupportPage(tenantSlug: string): boolean {
  return SUPPORT_SCHOOLS.has(tenantSlug);
}

/** The school's home page and its school-wide age gate carry the notice: Better Vice Club only. */
export function hasSchoolWideNotice(tenantSlug: string): boolean {
  return SUPPORT_SCHOOLS.get(tenantSlug) === "every-course";
}

/** The seven Better Vice Club Season 1 episodes, by slug: episodes 1 to 7 of content/bvc
 *  (bvc-episode-<n>-<slug>-lessons.csv), the ones scripts/seed-bvc-real.ts shares to other schools
 *  with seasonNumber 1. tests/isolation/standards.test.ts names the same seven. */
export const BVC_SEASON_1_SLUGS: ReadonlySet<string> = new Set([
  "coffee",
  "tea",
  "chocolate",
  "sugar",
  "forest-wisdom",
  "kava",
  "synthesis",
]);

/** A school's copy of a Better Vice Club Season 1 episode: one of the seven slugs, seeded as
 *  Season 1. Both are required, so another course that happens to be called "tea" on a school with
 *  other subjects is not mistaken for the episode unless it is also numbered as Season 1. */
export function isBvcSeason1Copy(course: { slug: string | null; seasonNumber: number | null }): boolean {
  return course.slug != null && BVC_SEASON_1_SLUGS.has(course.slug) && course.seasonNumber === 1;
}

export type ContactKind = "call" | "text" | "chat";

export interface SupportContact {
  kind: ContactKind;
  /** What the button says, e.g. "Call 988". */
  label: string;
  /** tel:, sms: or https:. A text line whose keyword is prefilled carries it as
   *  `sms:<number>?&body=<KEYWORD>`, and the label names the same keyword ("Text HOME to 741741"). */
  href: string;
}

export interface SupportResource {
  id: string;
  /** The organization, as the link text. */
  org: string;
  /** The service, when it differs from the organization's name. */
  service?: string;
  /** The organization's own page for this service. */
  url: string;
  /** The address shown in text, so a printed page still says where to go. */
  site: string;
  /** One or two plain sentences, from the source page. */
  description: string;
  contacts: SupportContact[];
  /** Set when the service is outside the United States. */
  region?: string;
}

export interface SupportGroup {
  id: string;
  heading: string;
  intro?: string;
  resources: SupportResource[];
}

// ── The lines ────────────────────────────────────────────────────────────────────────────────────

/** Source: https://988lifeline.org/ and https://988lifeline.org/get-help/ (read 2026-12-08):
 *  "Call: 988", "Text: 988", chat at https://chat.988lifeline.org, "available 24/7/365", "free and
 *  confidential", "alcohol or drug use concerns", "People do not have to be suicidal to call.
 *  Reasons to call include: substance use disorder", "dial 988 and then press 2" and "text AYUDA to
 *  988" for Spanish, "For TTY Users: Use your preferred relay service or dial 711 then 988."
 *  Text keywords: https://988lifeline.org/get-help/ (read 2026-12-08): "To text with a
 *  Spanish-speaking counselor, text AYUDA to 988." The English line has no keyword: every text link
 *  on 988lifeline.org, its get-help page and its Spanish pages is a bare `sms:988`, so "Text 988"
 *  stays bare and the Spanish button carries AYUDA. The notices and the age gate use the first text
 *  contact, so the English one stays first. */
const LIFELINE: SupportResource = {
  id: "988",
  org: "988 Suicide & Crisis Lifeline",
  url: "https://988lifeline.org/",
  site: "988lifeline.org",
  description:
    "Free, confidential support 24 hours a day, every day, for mental health struggles, emotional distress, and alcohol or drug use concerns. You do not have to be suicidal to call. Spanish: dial 988 and then press 2, or text AYUDA to 988. TTY: use your relay service or dial 711, then 988.",
  contacts: [
    { kind: "call", label: "Call 988", href: "tel:988" },
    { kind: "text", label: "Text 988", href: "sms:988" },
    { kind: "text", label: "Text AYUDA to 988 (Spanish)", href: "sms:988?&body=AYUDA" },
    { kind: "chat", label: "Chat online", href: "https://chat.988lifeline.org/" },
  ],
};

/** Source: https://www.usa.gov/substance-abuse (USA.gov, "LAST UPDATED: November 21, 2025", read
 *  2026-12-08): "Connect with treatment and mental health referrals near you by: Calling
 *  1-800-662-HELP (4357) Texting your zip code to HELP4U (435748)", "SAMHSA offers free,
 *  confidential help for people facing substance abuse issues." Link target is
 *  the href USA.gov gives: https://www.samhsa.gov/find-help/national-helpline. samhsa.gov itself
 *  answered 403 to automated requests on 2026-12-08, so its hours and languages are not stated here
 *  (task 442). The text link stays a bare `sms:435748`: the keyword is the texter's own ZIP code,
 *  so there is nothing to prefill, and samhsa.gov answered 403 to WebFetch again on 2026-12-08, so
 *  its own button's form was not read. */
const SAMHSA_HELPLINE: SupportResource = {
  id: "samhsa-helpline",
  org: "SAMHSA",
  service: "National Helpline",
  url: "https://www.samhsa.gov/find-help/national-helpline",
  site: "samhsa.gov/find-help/national-helpline",
  description:
    "The Substance Abuse and Mental Health Services Administration's helpline: free, confidential help for people facing substance use problems, and treatment and mental health referrals near you.",
  contacts: [
    { kind: "call", label: "Call 1-800-662-HELP (4357)", href: "tel:+18006624357" },
    { kind: "text", label: "Text your ZIP code to 435748 (HELP4U)", href: "sms:435748" },
  ],
};

/** Source: https://www.veteranscrisisline.net/ (read 2026-12-08): "Dial 988 then Press 1", "Text
 *  838255", chat at /get-help-now/chat/, "serves Veterans, service members, National Guard and
 *  Reserve members, and those who support them", "free, confidential support 24/7, 365 days a year",
 *  "You don't have to be enrolled in VA benefits or health care to connect." Every text link on the
 *  page is a bare `sms:838255` and the page names no keyword (read again 2026-12-08), so none is
 *  prefilled. */
const VETERANS: SupportResource = {
  id: "veterans-crisis-line",
  org: "Veterans Crisis Line",
  url: "https://www.veteranscrisisline.net/",
  site: "veteranscrisisline.net",
  description:
    "Free, confidential support 24/7 for veterans, service members, National Guard and Reserve members, and those who support them. You do not have to be enrolled in VA benefits or health care.",
  contacts: [
    { kind: "call", label: "Dial 988, then press 1", href: "tel:988" },
    { kind: "text", label: "Text 838255", href: "sms:838255" },
    { kind: "chat", label: "Chat online", href: "https://www.veteranscrisisline.net/get-help-now/chat/" },
  ],
};

/** Source: https://www.crisistextline.org/ (read 2026-12-08): "Text HOME to 741741 to connect with a
 *  live volunteer Crisis Counselor", "Text HOME to 741741 from anywhere in the United States", "24/7,
 *  free, confidential". https://www.crisistextline.org/text-us/ (read 2026-12-08): "Message frequency
 *  varies. Message & data rates may apply." (the home page does not carry that line).
 *  Spanish, from Crisis Text Line's own Spanish page https://www.crisistextline.org/es/ (read
 *  2026-12-08): "Envía un mensaje de texto con la palabra AYUDA al 741741 para comunicarte de manera
 *  gratuita con un Consejero de Crisis voluntario." Review of 2026-12-08: the first draft said "text
 *  HOLA" for Spanish. The English pages say "text HOME or HOLA to 741741 to reach a live volunteer
 *  Crisis Counselor" without tying HOLA to Spanish, so the Spanish line uses the Spanish page's word.
 *  Text links (read again 2026-12-08): the home page's own "Text Us" buttons are
 *  `sms:741741?&body=HOME`, the form every keyword button here copies. The Spanish page's buttons are
 *  a bare `sms:741741`; its text asks for AYUDA, so the Spanish button carries AYUDA in that form. */
const CRISIS_TEXT_LINE: SupportResource = {
  id: "crisis-text-line",
  org: "Crisis Text Line",
  url: "https://www.crisistextline.org/",
  site: "crisistextline.org",
  description:
    "Text with a live volunteer crisis counselor from anywhere in the United States, 24/7, free and confidential. Spanish: text AYUDA to 741741. Message and data rates may apply.",
  contacts: [
    { kind: "text", label: "Text HOME to 741741", href: "sms:741741?&body=HOME" },
    { kind: "text", label: "Text AYUDA to 741741 (Spanish)", href: "sms:741741?&body=AYUDA" },
  ],
};

/** Source: https://www.usa.gov/substance-abuse (read 2026-12-08): "Search for a treatment facility
 *  near you at FindTreatment.gov." and https://www.nimh.nih.gov/health/find-help (read 2026-12-08),
 *  which links findtreatment.gov as the "Substance Abuse and Mental Health Services Administration
 *  (SAMHSA) helpline and online locator". findtreatment.gov itself opened (HTTP 200) but its
 *  text renders in the browser, so the description is from those two pages. */
const FIND_TREATMENT: SupportResource = {
  id: "findtreatment",
  org: "FindTreatment.gov",
  url: "https://findtreatment.gov/",
  site: "findtreatment.gov",
  description: "SAMHSA's search for a treatment facility near you.",
  contacts: [],
};

/** Source: https://alcoholtreatment.niaaa.nih.gov/ (read 2026-12-08): "The Navigator helps adults
 *  find alcohol treatment for themselves or an adult loved one", "produced by ... the National
 *  Institute on Alcohol Abuse and Alcoholism (NIAAA)". */
const NIAAA_NAVIGATOR: SupportResource = {
  id: "niaaa-navigator",
  org: "NIAAA Alcohol Treatment Navigator",
  url: "https://alcoholtreatment.niaaa.nih.gov/",
  site: "alcoholtreatment.niaaa.nih.gov",
  description:
    "From the National Institute on Alcohol Abuse and Alcoholism: helps adults find alcohol treatment for themselves or an adult loved one.",
  contacts: [],
};

/** Source: https://www.poisonhelp.org/ (read 2026-12-08): "Call 1-800-222-1222 and speak with a live
 *  poison expert", "Get Fast, Free and Confidential Poison Help", available "las 24 horas del día,
 *  los 7 días de la semana" (the page's Spanish text), "If an
 *  individual has collapsed, had a seizure, has trouble breathing,
 *  or can't be awakened, call 911 immediately", "The official site of America's Poison Centers".
 *  Also https://poisoncenters.org/ (read 2026-12-08): "Poison Help line (1-800-222-1222)",
 *  "24/7/365 at no cost". poisonhelp.hrsa.gov answered 403 to automated requests (task 442). */
const POISON_HELP: SupportResource = {
  id: "poison-help",
  org: "Poison Help",
  service: "America's Poison Centers",
  url: "https://www.poisonhelp.org/",
  site: "poisonhelp.org",
  description:
    "Speak with a live poison expert, fast, free and confidential, 24 hours a day, 7 days a week. If someone has collapsed, had a seizure, has trouble breathing, or cannot be awakened, call 911 immediately.",
  contacts: [{ kind: "call", label: "Call 1-800-222-1222", href: "tel:+18002221222" }],
};

/** Source: https://www.nimh.nih.gov/health/find-help (read 2026-12-08): "In life-threatening
 *  situations, call 911 or go to the nearest emergency room." Overdose steps from
 *  https://www.cdc.gov/stop-overdose/response/index.html (read 2026-12-08): "Administer an overdose
 *  reversal medication like naloxone (if available) and call 911", "Try to keep the person awake and
 *  breathing", "Lay the person on their side to prevent choking", "Stay with the person until
 *  emergency assistance arrives". Text-to-911 is NOT claimed: 911.gov and fcc.gov refused automated
 *  requests on 2026-12-08, so where it works was not confirmed. */
const EMERGENCY: SupportResource = {
  id: "911",
  org: "Emergency: 911",
  url: "https://www.cdc.gov/stop-overdose/response/index.html",
  site: "cdc.gov/stop-overdose",
  description:
    "In a life-threatening situation, call 911 or go to the nearest emergency room. If you think someone is overdosing, the CDC says: give naloxone if you have it and call 911, try to keep the person awake and breathing, lay them on their side to prevent choking, and stay with them until help arrives.",
  contacts: [{ kind: "call", label: "Call 911", href: "tel:911" }],
};

/** Source: https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-dangers-of-alcohol-overdose
 *  (read 2026-12-08): "call 911 for help immediately", "Do not wait for the person to have all the
 *  symptoms", "Do not leave an intoxicated person alone", signs including "Difficulty remaining
 *  conscious, or inability to wake up", "Vomiting", "Seizures", "Slow breathing (fewer than 8
 *  breaths per minute)", "Irregular breathing (10 seconds or more between breaths)", "Extremely low
 *  body temperature, bluish skin color, or paleness", and "Alcohol overdose can lead to permanent
 *  brain damage or death." */
const ALCOHOL_OVERDOSE: SupportResource = {
  id: "niaaa-alcohol-overdose",
  org: "NIAAA",
  service: "Understanding the Dangers of Alcohol Overdose",
  url: "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-dangers-of-alcohol-overdose",
  site: "niaaa.nih.gov",
  description:
    "Alcohol overdose can lead to permanent brain damage or death. Signs include trouble staying conscious or not waking up, vomiting, seizures, slow or irregular breathing, and very low body temperature, bluish skin or paleness. Call 911 right away, do not wait for every sign, and do not leave the person alone.",
  contacts: [{ kind: "call", label: "Call 911", href: "tel:911" }],
};

/** Source: https://www.cdc.gov/stop-overdose/caring/naloxone.html (read 2026-12-08): "Naloxone is a
 *  life-saving medication that can reverse an overdose from opioids", "Naloxone is available in all
 *  50 states over the counter", "You don't need a prescription to purchase naloxone", "Anyone can
 *  carry naloxone, give it to someone experiencing an overdose, and potentially save a life." */
const NALOXONE: SupportResource = {
  id: "cdc-naloxone",
  org: "CDC",
  service: "Lifesaving Naloxone",
  url: "https://www.cdc.gov/stop-overdose/caring/naloxone.html",
  site: "cdc.gov/stop-overdose",
  description:
    "Naloxone is a medication that can reverse an overdose from opioids. It is sold over the counter in all 50 states, with no prescription needed, and anyone can carry it and give it.",
  contacts: [],
};

/** Source: https://www.aa.org/find-aa (read 2026-12-08): "Contact one of the A.A. resources below
 *  for a meeting list in that location", the Meeting Guide app "helps people find A.A. meetings and
 *  resources near them", online meetings through the Online Intergroup, and "This is the official
 *  Website of the General Service Office (GSO) of Alcoholics Anonymous." */
const AA: SupportResource = {
  id: "aa",
  org: "Alcoholics Anonymous",
  url: "https://www.aa.org/find-aa",
  site: "aa.org/find-aa",
  description:
    "Find A.A. meetings through a local A.A. office, the Meeting Guide app, or online meetings.",
  contacts: [],
};

/** Source: https://na.org/meetingsearch/ (read 2026-12-08; www.na.org answers with a permanent
 *  redirect to this address): "Find local NA websites and phonelines for in-person meetings or search
 *  for virtual NA meetings." */
const NA: SupportResource = {
  id: "na",
  org: "Narcotics Anonymous",
  url: "https://na.org/meetingsearch/",
  site: "na.org/meetingsearch",
  description: "Find local NA websites and phone lines for in-person meetings, or search for virtual NA meetings.",
  contacts: [],
};

/** Source: https://smartrecovery.org/ (read 2026-12-08): "SMART Recovery is the leading,
 *  evidence-informed approach to overcoming addictive behaviors and leading a balanced life", free
 *  meetings in person and online, Recovery and Family & Friends groups, meeting finder at
 *  https://meetings.smartrecovery.org/meetings/. */
const SMART: SupportResource = {
  id: "smart-recovery",
  org: "SMART Recovery",
  url: "https://meetings.smartrecovery.org/meetings/",
  site: "meetings.smartrecovery.org",
  description:
    "An evidence-informed approach to overcoming addictive behaviors, with free meetings in person and online, including groups for family and friends.",
  contacts: [],
};

/** Source: https://al-anon.org/al-anon-meetings/ (read 2026-12-08): "Al-Anon is a mutual support
 *  group of peers who share their experience", the effects of a problem drinker, in-person, telephone
 *  and electronic meetings, "Find Al-Anon Worldwide". */
const AL_ANON: SupportResource = {
  id: "al-anon",
  org: "Al-Anon",
  url: "https://al-anon.org/al-anon-meetings/",
  site: "al-anon.org",
  description:
    "Mutual support for people affected by someone else's drinking, in person, by telephone, and online.",
  contacts: [],
};

/** Source: https://al-anon.org/newcomers/teen-corner-alateen/ (read 2026-12-08): Alateen meetings
 *  "are for young people aged 13 to 18 who have been affected by someone else's drinking"; and
 *  https://al-anon.org/al-anon-meetings/: "Alateen is a peer support group for teens who are
 *  struggling with the effects of someone else's problem drinking." */
const ALATEEN: SupportResource = {
  id: "alateen",
  org: "Alateen",
  url: "https://al-anon.org/newcomers/teen-corner-alateen/",
  site: "al-anon.org",
  description: "Peer support for young people aged 13 to 18 affected by someone else's drinking.",
  contacts: [],
};

/** Source: https://nar-anon.org/find-a-meeting/ (read 2026-12-08; www.nar-anon.org/find-a-meeting
 *  answers with a permanent redirect to this address): "A 12-Step Program for Family & Friends of
 *  Addicts", "In Person Nar-Anon Meetings", "Virtual Nar-Anon Meetings", "Narateen Meetings". */
const NAR_ANON: SupportResource = {
  id: "nar-anon",
  org: "Nar-Anon",
  url: "https://nar-anon.org/find-a-meeting/",
  site: "nar-anon.org",
  description: "A 12-step program for family and friends of addicts, with in-person and virtual meetings, and Narateen for teens.",
  contacts: [],
};

/** Source: https://988.ca/ (read 2026-12-08): "9-8-8: Suicide Crisis Helpline", "Call 9-8-8", "Text
 *  9-8-8", "A safe space to talk, 24 hours a day, every day of the year", "If your safety is at risk,
 *  call 9-1-1 right away." The page's own words, kept as written. Its text links are a bare
 *  `sms:9-8-8` and `sms:988` and it names no keyword (read again 2026-12-08), so none is prefilled. */
const CANADA_988: SupportResource = {
  id: "988-canada",
  org: "9-8-8: Suicide Crisis Helpline",
  url: "https://988.ca/",
  site: "988.ca",
  description: "A safe space to talk, 24 hours a day, every day of the year. If your safety is at risk, call 9-1-1 right away.",
  contacts: [
    { kind: "call", label: "Call 9-8-8", href: "tel:988" },
    { kind: "text", label: "Text 9-8-8", href: "sms:988" },
  ],
  region: "Canada",
};

/** Source: https://kidshelpphone.ca/need-help-now-text-us/ (read 2026-12-08; kidshelpphone.ca/text
 *  answers with a permanent redirect to this address): "Get support right now by texting CONNECT to
 *  686868", "Kids Help Phone's texting service is free and available in English and French across
 *  Canada 24/7", "we're here for kids, teens and young adults". Also listed on
 *  https://www.crisistextline.org/about-us/where-we-are/ (read 2026-12-08): "Canada, Text CONNECT to
 *  686868". Text links (read again 2026-12-08): the page's own buttons are
 *  `sms://686868?&body=CONNECT`. Same number, keyword and `?&body=` query here, written without the
 *  `//` in the form Crisis Text Line's buttons use, so the keyword buttons share one form (Shout's,
 *  below, is the one exception).
 *  FRENCH (BAM, 2026-12-09, task 448: add it): https://jeunessejecoute.ca/besoin-daide-maintenant-envoie-nous-un-texto/
 *  (read 2026-12-09; it refuses a browser user agent and answers curl's): "Obtiens un soutien immédiat en
 *  textant le mot PARLER au 686868", "offert partout au Canada, 24 h/24, 7 j/7, en français et en anglais".
 *  Its own buttons are `sms://686868?&body=PARLER`; the button here keeps the `sms:686868?&body=` form the
 *  CONNECT button uses, which prefilled on BAM's phone (2026-12-09).
 */
const KIDS_HELP_PHONE: SupportResource = {
  id: "kids-help-phone",
  org: "Kids Help Phone",
  url: "https://kidshelpphone.ca/need-help-now-text-us/",
  site: "kidshelpphone.ca",
  description: "Free texting support across Canada, 24/7, in English and French, for kids, teens and young adults.",
  contacts: [
    { kind: "text", label: "Text CONNECT to 686868", href: "sms:686868?&body=CONNECT" },
    { kind: "text", label: "Text PARLER to 686868 (French)", href: "sms:686868?&body=PARLER" },
  ],
  region: "Canada",
};

/** Source: https://giveusashout.org/ (read 2026-12-08): "Shout: The UK's free, confidential, 24/7
 *  mental health text service", "Text 'Shout' to 85258 for free, confidential" support. Also
 *  https://www.crisistextline.org/about-us/where-we-are/ (read 2026-12-08): "United Kingdom, Text
 *  SHOUT to 85258". Keyword: https://giveusashout.org/about-us/faq/ (read 2026-12-08): "An individual
 *  will text 'SHOUT' or another partner keyword to '85258' when in need of support." Shout's home page
 *  and FAQ carry no sms: link. Its "Text us" button on https://giveusashout.org/get-help/ (read
 *  2026-12-09) does: `href="sms://85258"`, which the page swaps on a phone for its
 *  `data-sms-href="sms://85258?&body=SHOUT"`. The button below is that link, exactly. It was
 *  `sms:85258?&body=SHOUT` (no slashes) until BAM's phone check of 2026-12-09 found it opened an empty
 *  message; whether the slashes are what fixes it is for the next phone check to show (task 448). */
const SHOUT: SupportResource = {
  id: "shout",
  org: "Shout",
  url: "https://giveusashout.org/",
  site: "giveusashout.org",
  description: "The UK's free, confidential, 24/7 mental health text service.",
  contacts: [{ kind: "text", label: "Text SHOUT to 85258", href: "sms://85258?&body=SHOUT" }],
  region: "United Kingdom",
};

/** Source: https://www.textaboutit.ie/ (read 2026-12-08): "Text TALK to 50808 to begin", "free,
 *  anonymous and here for you 24/7", "completely free on all major networks", "Funded by the Health
 *  Service Executive". (Crisis Text Line's partner page says HOME; the service's own page says TALK,
 *  and its own page wins.)
 *  KEYWORD HELLO (read again 2026-12-09): one sentence on the page says "Text TALK to 50808 to begin",
 *  but every button the page carries sends HELLO (`sms:50808;?&body=HELLO`, the same for its second
 *  number 0861800280, and WhatsApp's `?text=HELLO`), its meta description says "Text Hello to 50808 to
 *  begin", and https://www.textaboutit.ie/faq/ says "texting HELLO to 0861800280". The link was a bare
 *  `sms:50808` until BAM's phone check of 2026-12-09 (no word in the message); it now prefills HELLO,
 *  following the service's own buttons, in the `?&body=` form that prefilled on that phone. */
const TEXT_ABOUT_IT: SupportResource = {
  id: "text-about-it",
  org: "Text About It",
  url: "https://www.textaboutit.ie/",
  site: "textaboutit.ie",
  description: "Free, anonymous text support 24/7, funded by Ireland's Health Service Executive.",
  contacts: [{ kind: "text", label: "Text HELLO to 50808", href: "sms:50808?&body=HELLO" }],
  region: "Ireland",
};

/** Source: https://www.iasp.info/crisis-centres-helplines/ (read 2026-12-08): Find A Helpline, "a
 *  global directory that connects people to free and confidential support", "Find verified helplines
 *  in over 150 countries"; "IASP is not a crisis centre and does not provide direct support." */
const IASP: SupportResource = {
  id: "iasp",
  org: "International Association for Suicide Prevention",
  service: "Crisis centres and helplines",
  url: "https://www.iasp.info/crisis-centres-helplines/",
  site: "iasp.info/crisis-centres-helplines",
  description:
    "Points to Find A Helpline, a global directory of free and confidential support in over 150 countries. IASP itself does not provide direct support.",
  contacts: [],
  region: "Worldwide",
};

/** Source: https://al-anon.org/al-anon-meetings/ (read 2026-12-08): "Find Al-Anon Worldwide",
 *  a "Directory of U.S., Canadian, and worldwide Al-Anon Family Group offices". */
const AL_ANON_WORLDWIDE: SupportResource = {
  id: "al-anon-worldwide",
  org: "Al-Anon",
  service: "Worldwide contacts",
  url: "https://al-anon.org/al-anon-meetings/worldwide-al-anon-contacts/",
  site: "al-anon.org",
  description: "A directory of Al-Anon offices in the United States, Canada, and worldwide, for meeting information.",
  contacts: [],
  region: "Worldwide",
};

export const SUPPORT_GROUPS: SupportGroup[] = [
  {
    id: "danger-now",
    heading: "If someone is in danger now",
    resources: [EMERGENCY, ALCOHOL_OVERDOSE, NALOXONE, POISON_HELP],
  },
  {
    id: "talk-today",
    heading: "Talk to someone today",
    intro: "Free and confidential. The 988 Lifeline says you do not have to be suicidal to call.",
    resources: [LIFELINE, SAMHSA_HELPLINE, CRISIS_TEXT_LINE, VETERANS],
  },
  {
    id: "find-treatment",
    heading: "Find treatment",
    resources: [FIND_TREATMENT, NIAAA_NAVIGATOR, SAMHSA_HELPLINE],
  },
  {
    id: "peer-support",
    heading: "Peer support",
    intro: "Meetings in person and online.",
    resources: [AA, NA, SMART],
  },
  {
    id: "family-friends",
    heading: "For family and friends",
    resources: [AL_ANON, ALATEEN, NAR_ANON, SMART],
  },
  {
    id: "outside-us",
    heading: "Outside the United States",
    intro: "In an emergency, call your local emergency number.",
    resources: [CANADA_988, KIDS_HELP_PHONE, SHOUT, TEXT_ABOUT_IT, IASP, AL_ANON_WORLDWIDE],
  },
];

/** The two lines the short notices carry, by reference so the page and the notices never disagree. */
export const NOTICE_LINES = { lifeline: LIFELINE, samhsa: SAMHSA_HELPLINE, emergency: EMERGENCY } as const;

// ── Where the notices show ───────────────────────────────────────────────────────────────────────

/** Courses that get the STRONG notice above the content: Season 2 (alcohol) and Season 3 (tobacco
 *  and drugs) of Better Vice Club, the wine Taster course, and kava (BAM, 2026-12-08). Seasons are
 *  matched by number so a new episode in either season is covered without a code change; the named
 *  slugs are the ones outside those seasons. */
export const STRONG_NOTICE_SLUGS: ReadonlySet<string> = new Set(["bvc-taster-wine", "kava"]);

export type SupportEmphasis = "strong" | "standard";

/** Which notice a course gets, or null for none. On Better Vice Club every course gets one. On a
 *  school that carries the Season 1 copies (Learn.WitUS) only those copies do, by the same rules as
 *  on Better Vice Club: kava strong, the other six standard. Null on any other school. */
export function supportEmphasis(
  tenantSlug: string,
  course: { slug: string | null; seasonNumber: number | null },
): SupportEmphasis | null {
  const scope = SUPPORT_SCHOOLS.get(tenantSlug);
  if (!scope) return null;
  if (scope === "bvc-season-1" && !isBvcSeason1Copy(course)) return null;
  if ((course.seasonNumber ?? 0) >= 2) return "strong";
  if (course.slug && STRONG_NOTICE_SLUGS.has(course.slug)) return "strong";
  return "standard";
}

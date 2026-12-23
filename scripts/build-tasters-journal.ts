// pnpm journal:build: the Taster's Journal ebook, printable at US half letter (5.5 x 8.5 in).
//
// Plan 107 section 4 (BAM, 2026-12-17: "start the ... tasting ebook"; page size, question 8: "go with
// recommendation", half letter). Writes, all under the gitignored content/ folder:
//   content/pdf/tasters-journal.pdf        Coffee, Chocolate and Anything else, for every reader
//   content/pdf/tasters-journal-wine.pdf   the Wine insert, for readers 21 and older
//   content/tasters-journal/*.html         the HTML each PDF was printed from
//
// ONE LAYOUT. Every box comes from src/lib/tasters-journal.ts, the module the in-app journal page will
// render as inputs, and every flight page from the course's own exported flights. Nothing here restates a
// grid or a flight by hand, so the book cannot drift from the courses it serves.
//
// A fill-in book has no EPUB: an EPUB reflows, so there would be no fixed boxes to write in.
//
// THE BUILD REFUSES TO SHIP A BROKEN PAGE. Each page is a fixed box; a page whose content overflows fails
// the build, so the page numbers on the contents page are always right. Every printed word is checked for
// em and en dashes and for the AI-tell phrases of rubric gate D4 (scripts/lib/ai-writing-tells.ts).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import {
  ENTRY_FOOTER,
  ENTRY_HEADER,
  FIVE_TASTES,
  journalSubject,
  type JournalField,
  type JournalStep,
  type JournalSubject,
} from "../src/lib/tasters-journal";
import { COFFEE_FLIGHTS } from "./data/bvc-sommelier-coffee-course";
import { CHOCOLATE_FLIGHTS } from "./data/bvc-sommelier-chocolate-course";
import { WINE_FLIGHTS } from "./data/bvc-sommelier-wine-course";
import { HOW_TO_TASTE_FLIGHTS } from "./data/bvc-taster-how-to-taste-course";
import { HIGH, LOW, MED } from "./lib/ai-writing-tells";
import type { Flight } from "./lib/sommelier";

const ROOT = join(import.meta.dirname, "..");
const OUT_HTML = join(ROOT, "content", "tasters-journal");
const OUT_PDF = join(ROOT, "content", "pdf");

/** The school's primary host (tenant_domains, read 2026-12-17) and the Tasters' instructor username. */
const SCHOOL_URL = "https://bettervice.club";
const INSTRUCTOR = "bam";
const EDITION = "First edition, December 2026";

const argEntries = process.argv.indexOf("--entries");
const ENTRIES_PER_SUBJECT = argEntries > 0 ? Number(process.argv[argEntries + 1]) : 8;

/** How to Taste Anything flights that get their own log pages instead of a flight page. */
const LOGGED_FLIGHTS = new Set([2, 3]);

// ── Copy checks ─────────────────────────────────────────────────────────────

/** Course text from the editions not yet rebuilt can carry British spellings; the book prints American
 *  English (the ecosystem spelling rule). Only whole words, only our own text: no quotation is printed here. */
const AMERICAN: Readonly<Record<string, string>> = {
  colour: "color", colours: "colors", flavour: "flavor", flavours: "flavors", litre: "liter", litres: "liters",
  alkalised: "alkalized", alkalise: "alkalize", centre: "center", grey: "gray", fibre: "fiber",
  organise: "organize", favourite: "favorite", aluminium: "aluminum",
};
const respelled = new Map<string, number>();
function american(text: string): string {
  return text.replace(/\b[A-Za-z]+\b/g, (w) => {
    const to = AMERICAN[w.toLowerCase()];
    if (!to) return w;
    respelled.set(w, (respelled.get(w) ?? 0) + 1);
    return w[0] === w[0]!.toUpperCase() ? to[0]!.toUpperCase() + to.slice(1) : to;
  });
}

function esc(s: string): string {
  return american(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** A tiny inline markup for our own prose: **bold** only. */
function prose(s: string): string {
  return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function checkCopy(label: string, text: string): string[] {
  const problems: string[] = [];
  if (/[\u2013\u2014]/.test(text)) problems.push(`${label}: an em or en dash`);
  const lower = text.toLowerCase();
  for (const phrase of [...HIGH, ...MED, ...LOW]) {
    const re = new RegExp(`(?<![a-z])${phrase.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![a-z])`);
    if (re.test(lower)) problems.push(`${label}: AI-tell phrase "${phrase}"`);
  }
  return problems;
}

// ── Page pieces ─────────────────────────────────────────────────────────────

type Page = { id: string; title?: string; html: string; plain?: boolean };

function lines(n: number): string {
  return `<div class="lines">${'<div class="line"></div>'.repeat(n)}</div>`;
}

function field(f: JournalField): string {
  switch (f.kind) {
    case "text":
      return f.lines === 1
        ? `<div class="f inline"><span class="lab">${esc(f.label)}</span><span class="fill"></span></div>`
        : `<div class="f"><span class="lab">${esc(f.label)}</span>${lines(f.lines)}</div>`;
    case "choice":
      return `<div class="f inline wrap"><span class="lab">${esc(f.label)}</span>${f.options
        .map((o) => `<span class="opt"><span class="box"></span>${esc(o)}</span>`)
        .join("")}${
        f.withText ? `<span class="pair"><span class="lab sub">${esc(f.withText)}</span><span class="fill short"></span></span>` : ""
      }</div>`;
    case "scale": {
      const cells = [];
      for (let i = f.min; i <= f.max; i++) cells.push(`<span class="num">${i}</span>`);
      const anchors = f.anchors
        ? `<div class="anchors">${Object.entries(f.anchors)
            .map(([n, a]) => `<span>${n}: ${esc(a)}</span>`)
            .join("")}</div>`
        : "";
      return `<div class="f"><div class="inline"><span class="lab">${esc(f.label)}</span><span class="scale">${cells.join("")}</span></div>${anchors}</div>`;
    }
    case "tastes":
      return `<div class="f"><span class="lab">${esc(f.label)}</span><div class="tastes">${FIVE_TASTES.map(
        (t) => `<span class="taste">${t}<span class="fill tiny"></span></span>`,
      ).join("")}</div></div>`;
  }
}

function step(s: JournalStep, withNotice: boolean): string {
  return `<div class="step"><div class="steph">${esc(s.label)}</div>${
    withNotice ? `<div class="notice">${esc(s.notice)}</div>` : ""
  }${s.fields.map(field).join("")}</div>`;
}

/** Rough printed height of a step, in inches, so an entry splits across its two pages before the browser
 *  has to. The browser check (no page may overflow) is the real guard; this only decides the split. */
function stepHeight(s: JournalStep): number {
  let h = 0.42; // heading and notice
  for (const f of s.fields) {
    if (f.kind === "text") h += f.lines === 1 ? 0.3 : 0.18 + f.lines * 0.27;
    else if (f.kind === "choice") h += 0.34 + (f.withText ? 0.05 : 0);
    else if (f.kind === "scale") h += f.anchors ? 0.5 : 0.36;
    else h += 0.52;
  }
  return h + 0.08;
}

function entryPages(subject: JournalSubject, n: number): Page[] {
  const header = `<div class="ehead"><div class="etitle">${esc(subject.title)}<span class="eno">Entry ${n}</span></div><div class="grid2">${ENTRY_HEADER.map(field).join("")}</div></div>`;
  const footer = `<div class="efoot">${ENTRY_FOOTER.map(field).join("")}<div class="sketch">Label, wrapper or a sketch</div></div>`;
  const budgetA = 7.25 - 2.15;
  const a: JournalStep[] = [];
  const b: JournalStep[] = [];
  let used = 0;
  for (const s of subject.steps) {
    const h = stepHeight(s);
    if (b.length === 0 && used + h <= budgetA) {
      a.push(s);
      used += h;
    } else b.push(s);
  }
  return [
    { id: `${subject.id}-entry-${n}-a`, html: `${header}${a.map((s) => step(s, true)).join("")}` },
    {
      id: `${subject.id}-entry-${n}-b`,
      html: `<div class="etitle cont">${esc(subject.title)}<span class="eno">Entry ${n}, continued</span></div>${b
        .map((s) => step(s, true))
        .join("")}${footer}`,
    },
  ];
}

function gridPage(subject: JournalSubject): Page {
  const rows = subject.steps
    .map((s, i) => `<tr><td class="n">${i + 1}</td><th>${esc(s.label)}</th><td>${esc(s.notice)}</td></tr>`)
    .join("");
  return {
    id: `grid-${subject.id}`,
    title: `The grid: ${subject.title}`,
    html: `<h2>The grid: ${esc(subject.title)}</h2><p class="intro">${esc(subject.intro)}</p><table class="gridt">${rows}</table><p class="from">From ${esc(subject.course.title)}, lesson ${esc(subject.lesson.title)}.</p>`,
  };
}

function flightPage(courseTitle: string, f: Flight, courseSlug: string): Page {
  const rows = f.bottles
    .map(
      (b) =>
        `<tr><td class="code"></td><td><strong>${esc(b.role)}</strong><br><span class="small">${esc(b.target)}</span></td><td class="notes"></td><td class="like"></td></tr>`,
    )
    .join("");
  return {
    id: `flight-${courseSlug}-${f.n}`,
    html: `<div class="fhead">${esc(courseTitle)}</div><h3>Flight ${f.n}: ${esc(f.title)}</h3><p class="small">${esc(f.teaches)}</p><div class="grid2 tight">${field(
      { kind: "text", key: "date", label: "Date", lines: 1 },
    )}${field({ kind: "text", key: "place", label: "Place", lines: 1 })}</div><table class="flt"><thead><tr><th>Code</th><th>Sample</th><th>Notes</th><th>Liking 1 to 9</th></tr></thead><tbody>${rows}</tbody></table><p class="small">The steps are in the lesson. Write one line per sample here, and a full entry for any sample worth a closer look.</p>`,
  };
}

function flightPages(courseTitle: string, slug: string, flights: readonly Flight[], skip = new Set<number>()): Page[] {
  return flights.filter((f) => !skip.has(f.n)).map((f) => flightPage(courseTitle, f, slug));
}

function courseUrl(slug: string): string {
  return `${SCHOOL_URL}/${INSTRUCTOR}/${slug}`;
}

// ── Front and back matter ───────────────────────────────────────────────────

function titlePage(title: string, subtitle: string, note?: string): Page {
  return {
    id: "title",
    plain: true,
    html: `<div class="tp"><div class="tp-brand">Better Vice Club</div><h1>${esc(title)}</h1><div class="tp-sub">${esc(subtitle)}</div>${
      note ? `<div class="tp-note">${esc(note)}</div>` : ""
    }<div class="tp-ed">${EDITION}</div></div>`,
  };
}

const BELONGS: Page = {
  id: "belongs",
  plain: true,
  html: `<div class="belongs">${field({ kind: "text", key: "owner", label: "This journal belongs to", lines: 1 })}${field({
    kind: "text",
    key: "started",
    label: "Started on",
    lines: 1,
  })}${field({ kind: "text", key: "return", label: "If found, please return to", lines: 2 })}</div>`,
};

const HOW_TO_USE = [
  "One tasting is one entry, on two facing pages. The boxes follow the grid your course teaches, in the same order every time, so nothing gets skipped and next month's note can sit beside this one.",
  "**Describe first, judge second.** The grid's lines are for what you sensed. How much you liked it, or how good you think it is, has its own box at the end. A sample can be excellent and not to your taste, and a good note says both.",
  "**Point at a sensation.** Every line should name something you noticed, so someone tasting beside you could check it. Give tastes a number. When you name a specific smell, say what you matched it to. Then cross out any word you cannot point to.",
  "**Use a code when someone pours for you.** Ask your helper to mark each cup with a code and to write down which is which on a separate page. Taste in the order they give you, and copy the code into the entry. How to Taste Anything, lesson 7, explains why.",
  "**Flights.** Each Taster course runs its lessons as flights, sets of samples tasted side by side. A flight page lists what the flight asks you to buy. Write one line per sample there, and a full entry for any sample worth a closer look.",
];

function howToPage(paragraphs: readonly string[], extra: string): Page {
  return {
    id: "how",
    title: "How to use this journal",
    html: `<h2>How to use this journal</h2>${[...paragraphs, extra].map((p) => `<p>${prose(p)}</p>`).join("")}`,
  };
}

/** How to fill in the calibration log, row by row. BAM, 2026-12-22: the book "needs instructions on how to use
 *  table ... specifically the umami and weight rows". The cups mean different things in different rows (three
 *  strengths, three steeping times, a pair to compare), and one printed line cannot cover all three. Each line
 *  restates a step of Flight 2's own procedure and alternates in the course file; none adds a claim. */
const CALIBRATION_HOW: readonly string[] = [
  "**Sweet, sour, salty.** Taste the three cups weakest first and tick the first cup where the taste became clear.",
  "**Bitter and astringency.** Both rows use the same three cups of tea. Bitter: tick the first cup that tastes bitter. Astringency: tick the first cup that leaves your gums or tongue dry or rough after you swallow or spit. The ticks can land on different cups.",
  "**Umami.** Two cups, so Cup 3 stays empty. Taste the warm broth, then water salted to about the same saltiness. If the broth gives you something the salt water does not, tick the broth and name that something under Your word. If they seem the same, write \"same\". Keeping salt low? Skip the salt water and taste the broth alone.",
  "**Weight.** Two cups again. Sip skim milk, then whole milk, or a thin and then a thick unsweetened plant drink. No tick here: under Your word, write what changed and whether it is a taste, a smell or a feeling of weight.",
  "**Your word** is your own, not a word from a wine or coffee note.",
];

function calibrationPage(round: "first" | "later"): Page {
  const flight = HOW_TO_TASTE_FLIGHTS.find((f) => f.n === 2)!;
  // A null cup is a row with no third cup (umami and weight compare two): shaded, so it reads as not used.
  const row = (taste: string, cols: [string, string, string | null]) =>
    `<tr><th>${esc(taste)}</th>${cols
      .map((c) => (c === null ? `<td class="unused"></td>` : `<td><span class="small">${esc(c)}</span></td>`))
      .join("")}<td></td></tr>`;
  const how =
    round === "first"
      ? `<div class="calhow"><p class="small"><strong>How to fill this in.</strong> Each row names its own cups in small print.</p><ul class="small">${CALIBRATION_HOW.map(
          (p) => `<li>${prose(p)}</li>`,
        ).join("")}</ul></div>`
      : `<p class="small">Run Flight 2 again and fill this in the same way as the first log, which has the row by row instructions. A tick on an earlier cup than last time means you noticed that taste at a weaker strength.</p>`;
  return {
    id: `calibration-${round}`,
    title: round === "first" ? "Calibration log" : undefined,
    html: `<div class="fhead">How to Taste Anything, Flight 2</div><h3>Calibration log: ${esc(round === "first" ? "the first time" : "a month later")}</h3><p class="small">${esc(
      flight.teaches,
    )}</p>${field({
      kind: "text",
      key: "date",
      label: "Date",
      lines: 1,
    })}<table class="flt calib"><thead><tr><th></th><th>Cup 1</th><th>Cup 2</th><th>Cup 3</th><th>Your word</th></tr></thead><tbody>${[
      row("Sweet", ["weakest", "", "strongest"]),
      row("Sour", ["weakest", "", "strongest"]),
      row("Salty", ["weakest", "", "strongest"]),
      row("Bitter", ["tea, 2 min", "5 min", "10 min"]),
      row("Astringency", ["tea, 2 min", "5 min", "10 min"]),
      row("Umami", ["broth", "salt water", null]),
      row("Weight", ["skim milk", "whole milk", null]),
    ].join("")}</tbody></table>${how}`,
  };
}

function smellPage(week: 1 | 2): Page {
  const flight = HOW_TO_TASTE_FLIGHTS.find((f) => f.n === 3)!;
  const rows = Array.from({ length: 7 }, (_, d) => {
    const day = (week - 1) * 7 + d + 1;
    return ["morning", "evening"]
      .map((t, i) => `<tr>${i === 0 ? `<th rowspan="2">Day ${day}</th>` : ""}<td class="small">${t}</td><td></td><td></td><td></td><td></td></tr>`)
      .join("");
  }).join("");
  const blind =
    week === 2
      ? `<div class="blind"><div class="steph">The blind check</div><p class="small">A helper sets the four jars out in a random order. Eyes closed, sniff and name each one; the helper writes down what you said and checks the codes.</p>${field(
          { kind: "text", key: "blind", label: "Jars named right, out of four", lines: 1 },
        )}${field({ kind: "text", key: "changed", label: "What changed, and what you would need to call it real", lines: 2 })}</div>`
      : `<p class="small">${esc(flight.alternate)}</p>`;
  return {
    id: `smell-${week}`,
    title: week === 1 ? "Smell training log" : undefined,
    html: `<div class="fhead">How to Taste Anything, Flight 3</div><h3>Smell training, week ${week}</h3><p class="small">One word for how clear each smell was. Keep the key to the jar codes on a separate page.</p><table class="flt smell"><thead><tr><th></th><th></th><th>Jar A</th><th>Jar B</th><th>Jar C</th><th>Jar D</th></tr></thead><tbody>${rows}</tbody></table>${blind}`,
  };
}

function sourcesPage(subjects: readonly JournalSubject[], extra: string): Page {
  const items = subjects
    .map(
      (s) =>
        `<li><strong>${esc(s.title)}:</strong> ${esc(s.course.title)}, lesson ${esc(s.lesson.title)}. ${esc(courseUrl(s.course.slug))}</li>`,
    )
    .join("");
  return {
    id: "sources",
    title: "Where these pages come from",
    html: `<h2>Where these pages come from</h2><p>Every grid and every flight page is copied from a Better Vice Club Taster course, in the course's own order and words. The sources behind each grid are listed in its lesson.</p><ul class="src">${items}</ul><p>${prose(extra)}</p><p class="small">${EDITION}. © Better Vice Club.</p>`,
  };
}

function notesPage(i: number): Page {
  return { id: `notes-${i}`, title: i === 1 ? "Notes" : undefined, html: `<h3>Notes</h3>${lines(23)}` };
}

function contentsPage(): Page {
  return { id: "contents", title: undefined, html: "<!--contents-->" };
}

function fillContents(pages: Page[]): void {
  const idx = pages.findIndex((p) => p.id === "contents");
  if (idx < 0) return;
  const rows = pages
    .map((p, i) => (p.title ? `<tr><td>${esc(p.title)}</td><td class="pn">${i + 1}</td></tr>` : ""))
    .join("");
  pages[idx]!.html = `<h2>Contents</h2><table class="toc">${rows}</table>`;
}

/** An entry is two FACING pages, so it must start on a left-hand (even-numbered) page: page 1 is a right-hand
 *  page. Called before each run of entries; adds a notes page when the next page would be odd. */
let leftPads = 0;
function startOnLeftPage(pages: Page[]): void {
  if ((pages.length + 1) % 2 === 1) pages.push({ id: `notes-left-${++leftPads}`, html: `<h3>Notes</h3>${lines(23)}` });
}

/** A printed book is folded from sheets of four pages; pad with notes pages to a multiple of four. */
function padToFour(pages: Page[]): void {
  let i = 1;
  while (pages.length % 4 !== 0) pages.splice(pages.length - 1, 0, notesPage(i++));
}

// ── The two books ───────────────────────────────────────────────────────────

function mainBook(): Page[] {
  const anything = journalSubject("anything");
  const coffee = journalSubject("coffee");
  const chocolate = journalSubject("chocolate");
  const subjects = [anything, coffee, chocolate];
  const pages: Page[] = [
    titlePage("The Taster's Journal", "Coffee, Chocolate, and anything else you taste"),
    BELONGS,
    howToPage(
      HOW_TO_USE,
      "**Which pages.** Coffee and Chocolate have their own entry pages. Everything else (honey, apples, olive oil, a new tea) goes on the Anything else pages, which use the seven-step grid from How to Taste Anything. Wine has its own insert, for readers 21 and older.",
    ),
    contentsPage(),
    ...subjects.map(gridPage),
    calibrationPage("first"),
    calibrationPage("later"),
    smellPage(1),
    smellPage(2),
  ];
  const flightGroups: [string, string, readonly Flight[], Set<number>?][] = [
    [anything.course.title, anything.course.slug, HOW_TO_TASTE_FLIGHTS, LOGGED_FLIGHTS],
    ["BVC Taster: Coffee", coffee.course.slug, COFFEE_FLIGHTS],
    ["BVC Taster: Chocolate", chocolate.course.slug, CHOCOLATE_FLIGHTS],
  ];
  for (const [title, slug, flights, skip] of flightGroups) {
    const fp = flightPages(title, slug, flights, skip);
    fp[0]!.title = `Flights: ${title}`;
    pages.push(...fp);
  }
  for (const s of subjects) {
    startOnLeftPage(pages);
    for (let n = 1; n <= ENTRIES_PER_SUBJECT; n++) {
      const [a, b] = entryPages(s, n);
      if (n === 1) a!.title = `Entries: ${s.title}`;
      pages.push(a!, b!);
    }
  }
  pages.push(
    sourcesPage(
      subjects,
      "The Chocolate pages follow that course as it stands in December 2026. When a course is revised, its pages here are revised to match.",
    ),
  );
  padToFour(pages);
  fillContents(pages);
  return pages;
}

function wineBook(): Page[] {
  const wine = journalSubject("wine");
  const pages: Page[] = [
    titlePage("The Taster's Journal", "Wine pages", "For readers 21 and older."),
    howToPage(
      HOW_TO_USE,
      "**Without alcohol.** Every wine flight has a parallel you can run without drinking, set out in its lesson. Spit cups are fine: the flights are written so they work with a spit cup and no swallowing.",
    ),
    contentsPage(),
    gridPage(wine),
  ];
  const fp = flightPages("BVC Taster: Wine", wine.course.slug, WINE_FLIGHTS);
  fp[0]!.title = "Flights: BVC Taster: Wine";
  pages.push(...fp);
  startOnLeftPage(pages);
  for (let n = 1; n <= ENTRIES_PER_SUBJECT; n++) {
    const [a, b] = entryPages(wine, n);
    if (n === 1) a!.title = "Entries: Wine";
    pages.push(a!, b!);
  }
  pages.push(
    sourcesPage(
      [wine],
      "The Wine pages follow that course as it stands in December 2026. When the course is revised, these pages are revised to match.",
    ),
  );
  padToFour(pages);
  fillContents(pages);
  return pages;
}

// ── HTML and PDF ────────────────────────────────────────────────────────────

const CSS = `
@page { size: 5.5in 8.5in; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { font-family: Georgia, "Times New Roman", serif; font-size: 9.5pt; line-height: 1.35; color: #111; }
.page { width: 5.5in; height: 8.5in; padding: 0.5in 0.45in 0.55in; position: relative; overflow: hidden; break-after: page; }
.page:last-child { break-after: auto; }
.inner { height: 7.45in; overflow: hidden; }
.pno { position: absolute; bottom: 0.25in; left: 0; right: 0; text-align: center; font: 7.5pt Helvetica, Arial, sans-serif; color: #666; }
h1 { font-size: 26pt; line-height: 1.1; margin: 0.15in 0 0.1in; }
h2 { font-size: 15pt; margin: 0 0 0.12in; }
h3 { font-size: 11.5pt; margin: 0.02in 0 0.06in; }
p { margin: 0 0 0.09in; }
.small { font-size: 8pt; color: #333; }
.lab { font: 600 7.5pt Helvetica, Arial, sans-serif; color: #333; text-transform: none; white-space: nowrap; }
.lab.sub { margin-left: 0.08in; }
.f { margin: 0.04in 0 0.05in; }
.inline { display: flex; align-items: flex-end; gap: 0.06in; }
.inline.wrap { flex-wrap: wrap; row-gap: 0.03in; }
.fill { flex: 1; border-bottom: 0.6pt solid #888; height: 0.2in; min-width: 0.4in; }
.fill.short { flex: 0 0 0.75in; }
.pair { display: inline-flex; align-items: flex-end; gap: 0.06in; flex: 1 0 auto; }
.fill.tiny { display: inline-block; width: 0.28in; height: 0.16in; margin-left: 0.04in; vertical-align: bottom; }
.lines .line { border-bottom: 0.6pt solid #888; height: 0.27in; }
.opt { font-size: 8pt; display: inline-flex; align-items: center; margin-right: 0.08in; white-space: nowrap; }
.box { display: inline-block; width: 0.11in; height: 0.11in; border: 0.7pt solid #555; margin-right: 0.04in; }
.scale { display: inline-flex; gap: 0.05in; }
.num { display: inline-flex; width: 0.22in; height: 0.22in; border: 0.7pt solid #555; border-radius: 50%; align-items: center; justify-content: center; font: 7.5pt Helvetica, Arial, sans-serif; }
.anchors { font-size: 7pt; color: #444; display: flex; gap: 0.15in; margin-top: 0.03in; }
.tastes { display: flex; flex-wrap: wrap; gap: 0.06in 0.14in; margin-top: 0.04in; font-size: 8.5pt; }
.step { margin: 0 0 0.07in; padding-top: 0.04in; border-top: 0.5pt solid #ccc; }
.steph { font: 700 8.5pt Helvetica, Arial, sans-serif; text-transform: uppercase; letter-spacing: 0.04em; }
.notice { font-size: 7.5pt; color: #444; font-style: italic; margin-bottom: 0.02in; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; column-gap: 0.18in; }
.grid2.tight .f { margin: 0.02in 0; }
.ehead { margin-bottom: 0.08in; }
.etitle { font: 700 12pt Helvetica, Arial, sans-serif; display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.06in; }
.etitle.cont { font-size: 10pt; }
.eno { font: 400 8pt Helvetica, Arial, sans-serif; color: #555; }
.efoot { margin-top: 0.08in; border-top: 0.5pt solid #ccc; padding-top: 0.05in; }
.sketch { border: 0.6pt dashed #999; height: 1.15in; margin-top: 0.08in; font: 7.5pt Helvetica, Arial, sans-serif; color: #777; padding: 0.04in 0.06in; }
.fhead { font: 600 7.5pt Helvetica, Arial, sans-serif; text-transform: uppercase; letter-spacing: 0.05em; color: #555; }
table { border-collapse: collapse; width: 100%; }
.gridt td, .gridt th { border-bottom: 0.5pt solid #ccc; padding: 0.06in 0.05in; vertical-align: top; text-align: left; }
.gridt th { font: 700 8.5pt Helvetica, Arial, sans-serif; width: 1.05in; }
.gridt td.n { width: 0.2in; color: #777; font: 8pt Helvetica, Arial, sans-serif; }
.intro { font-style: italic; }
.from { font-size: 8pt; color: #444; margin-top: 0.1in; }
.flt { margin: 0.08in 0; }
.flt th, .flt td { border: 0.5pt solid #999; padding: 0.04in; vertical-align: top; text-align: left; font-size: 8pt; }
.flt thead th { font: 600 7pt Helvetica, Arial, sans-serif; background: #f2f2f2; }
.flt td.code { width: 0.45in; }
.flt td.notes { width: 1.7in; }
.flt td.like { width: 0.55in; }
.flt tbody tr { height: 0.62in; }
.calib tbody tr { height: 0.5in; }
.calib th { width: 0.85in; font: 600 7.5pt Helvetica, Arial, sans-serif; }
.calib td.unused { background: #e6e6e6; }
.calhow ul { margin: 0.02in 0 0; padding-left: 0.16in; }
.calhow li { margin-bottom: 0.03in; }
.smell tbody tr { height: 0.215in; }
.smell td, .smell th { padding: 0.02in 0.04in; }
.blind { margin-top: 0.08in; }
.toc td { padding: 0.035in 0; border-bottom: 0.5pt dotted #bbb; }
.toc td.pn { text-align: right; width: 0.4in; }
.src { padding-left: 0.18in; margin: 0.05in 0 0.1in; }
.src li { margin-bottom: 0.07in; overflow-wrap: anywhere; }
.tp { display: flex; flex-direction: column; justify-content: center; height: 7.45in; text-align: center; }
.tp-brand { font: 700 9pt Helvetica, Arial, sans-serif; text-transform: uppercase; letter-spacing: 0.15em; color: #555; }
.tp-sub { font-size: 12pt; font-style: italic; }
.tp-note { margin-top: 0.2in; font: 600 9pt Helvetica, Arial, sans-serif; }
.tp-ed { margin-top: 0.6in; font-size: 8pt; color: #555; }
.belongs { margin-top: 2.2in; }
.belongs .f { margin: 0.25in 0; }
`;

function html(title: string, pages: Page[]): string {
  const body = pages
    .map(
      (p, i) =>
        `<section class="page" data-id="${p.id}"><div class="inner">${p.html}</div>${p.plain ? "" : `<div class="pno">${i + 1}</div>`}</section>`,
    )
    .join("\n");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}</style></head><body>${body}</body></html>`;
}

async function printBook(browser: import("@playwright/test").Browser, name: string, title: string, pages: Page[]) {
  const doc = html(title, pages);
  const htmlPath = join(OUT_HTML, `${name}.html`);
  writeFileSync(htmlPath, doc);
  const page = await browser.newPage();
  await page.setContent(doc, { waitUntil: "load" });
  const overflow = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>(".inner")]
      .map((el, i) => ({ i: i + 1, id: el.parentElement?.dataset.id, over: el.scrollHeight - el.clientHeight }))
      .filter((x) => x.over > 1),
  );
  const text = await page.evaluate(() => document.body.innerText);
  const problems = checkCopy(name, text);
  if (overflow.length) {
    for (const o of overflow) problems.push(`${name}: page ${o.i} (${o.id}) overflows by ${o.over}px`);
  }
  if (problems.length) {
    await page.close();
    throw new Error(`The journal did not build:\n  ${problems.join("\n  ")}`);
  }
  const pdfPath = join(OUT_PDF, `${name}.pdf`);
  await page.pdf({ path: pdfPath, width: "5.5in", height: "8.5in", printBackground: true, preferCSSPageSize: true });
  await page.close();
  console.log(`  ${pdfPath} (${pages.length} pages)`);
}

async function main() {
  mkdirSync(OUT_HTML, { recursive: true });
  mkdirSync(OUT_PDF, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    console.log("The Taster's Journal:");
    await printBook(browser, "tasters-journal", "The Taster's Journal", mainBook());
    await printBook(browser, "tasters-journal-wine", "The Taster's Journal: Wine pages", wineBook());
  } finally {
    await browser.close();
  }
  if (respelled.size) {
    console.log(
      `  American spelling applied to course text: ${[...respelled.entries()].map(([w, n]) => `${w} (${n})`).join(", ")}`,
    );
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});

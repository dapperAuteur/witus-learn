import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  SUPPORT_CHECKED,
  SUPPORT_GROUPS,
  SUPPORT_PATH,
  BVC_SEASON_1_SLUGS,
  hasSchoolWideNotice,
  hasSupportPage,
  isBvcSeason1Copy,
  supportEmphasis,
  type SupportResource,
} from "@/lib/support-resources";
import { SupportResourcesView } from "@/components/support-resources-view";
import { CourseSupportNotice, SchoolSupportNotice, SupportNotice } from "@/components/support-notice";

// The help-lines page and notices for Better Vice Club, and on Learn.WitUS for its copies of the
// Season 1 episodes (BAM, 2026-12-08). Values were read on each organization's page that day
// (src/lib/support-resources.ts names every source); these tests pin the required lines so a typo or
// a dropped entry fails the build, and check the links reach the pages.

const SCHOOL_NAMES: Record<string, string> = {
  "better-vice-club": "Better Vice Club",
  "learn-witus": "Learn.WitUS",
  "elementary-mba": "ElementaryMBA",
  "acme-academy": "Acme Academy",
};
let tenantSlug = "better-vice-club";
vi.mock("@/lib/tenant", () => ({
  requireTenant: async () => ({
    id: "t",
    slug: tenantSlug,
    name: SCHOOL_NAMES[tenantSlug] ?? tenantSlug,
    theme: { name: SCHOOL_NAMES[tenantSlug] ?? tenantSlug },
    legal: { safetyUrl: "/safety" },
    flags: {},
  }),
}));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
  useRouter: () => ({ refresh: () => {} }),
}));
vi.mock("@/app/(tenant)/age-gate-actions", () => ({ confirmAge: async () => {} }));

// The episode page (the map pin's landing page) reads a commodity and its course; these stand in for
// the database so the page renders offline. Each test sets `episode` before rendering.
type EpisodeCourse = { id: string; slug: string | null; seasonNumber: number | null; description: string | null };
let episode: {
  commodity: { name: string; seasonNumber: number | null; color: string | null; courseId: string | null; summary: string };
  course: EpisodeCourse | null;
} = { commodity: { name: "Coffee", seasonNumber: 1, color: null, courseId: null, summary: "" }, course: null };
vi.mock("@/db/scoped", () => ({
  getScopedDb: async () => ({
    tenantId: "t",
    tenant: { id: "t", slug: tenantSlug },
    getCourseById: async () => episode.course,
  }),
}));
vi.mock("@/db/queries/map", () => ({
  getCommodityById: async () => ({
    id: "pin",
    tenantId: "t",
    episodeLabel: null,
    geo: null,
    lat: 0,
    lon: 0,
    isHome: false,
    sortOrder: 0,
    ...episode.commodity,
  }),
}));
vi.mock("@/db/queries/pedagogy", () => ({ listSources: async () => [] }));

const all: SupportResource[] = SUPPORT_GROUPS.flatMap((g) => g.resources);
const contacts = all.flatMap((r) => r.contacts);
const hrefs = new Set(contacts.map((c) => c.href));

describe("the required lines", () => {
  it("988: call and text", () => {
    expect(hrefs.has("tel:988")).toBe(true);
    expect(hrefs.has("sms:988")).toBe(true);
  });
  it("SAMHSA's National Helpline, 1-800-662-HELP (4357)", () => {
    const samhsa = all.find((r) => r.id === "samhsa-helpline")!;
    expect(samhsa.contacts.find((c) => c.kind === "call")).toEqual({
      kind: "call",
      label: "Call 1-800-662-HELP (4357)",
      href: "tel:+18006624357",
    });
  });
  it("FindTreatment.gov", () => {
    expect(all.some((r) => r.url === "https://findtreatment.gov/")).toBe(true);
  });
  it("Poison Help, 1-800-222-1222", () => {
    expect(hrefs.has("tel:+18002221222")).toBe(true);
  });
  it("911", () => {
    expect(hrefs.has("tel:911")).toBe(true);
  });
  it("Crisis Text Line in Spanish uses the word its own Spanish page gives (AYUDA, not HOLA)", () => {
    // crisistextline.org/es/, read 2026-12-08: "Envía un mensaje de texto con la palabra AYUDA al 741741".
    const ctl = all.find((r) => r.id === "crisis-text-line")!;
    expect(ctl.description).toContain("Spanish: text AYUDA to 741741.");
    expect(ctl.description).not.toContain("HOLA");
  });
  it("links go to each page's own address, not one that redirects (checked 2026-12-08)", () => {
    // Each of these answered 301 on 2026-12-08; the entry links to where the redirect lands.
    const redirected = ["https://kidshelpphone.ca/text", "https://www.na.org/meetingsearch/", "https://www.nar-anon.org/find-a-meeting"];
    for (const r of all) expect(redirected).not.toContain(r.url);
  });
  it("is checked as of 2026-12-08", () => {
    expect(SUPPORT_CHECKED).toBe("2026-12-08");
  });
});

describe("every entry", () => {
  it.each(all.map((r) => [r.id, r] as const))("%s links to its organization's https page and shows that address", (_id, r) => {
    expect(r.url).toMatch(/^https:\/\//);
    const bare = r.url.replace(/^https:\/\//, "").replace(/^www\./, "");
    expect(bare.startsWith(r.site)).toBe(true);
    expect(r.org.trim()).not.toBe("");
    expect(r.description.trim()).not.toBe("");
  });

  it("a phone number has a tel: link and a text line an sms: link, with the same digits as the label", () => {
    for (const c of contacts) {
      const labelDigits = c.label.replace(/\D/g, "");
      if (c.kind === "call") {
        expect(c.href).toMatch(/^tel:\+?\d+$/);
        expect(labelDigits).toContain(c.href.replace(/\D/g, ""));
      } else if (c.kind === "text") {
        // A bare number, or a number with the organization's keyword prefilled (see "the text buttons").
        // "sms://" only where an organization's own button is written that way (Shout).
        expect(c.href).toMatch(/^sms:(\/\/)?\d+(\?&body=[A-Z]+)?$/);
        expect(labelDigits).toContain(c.href.replace(/^sms:(?:\/\/)?(\d+).*$/, "$1"));
      } else {
        expect(c.href).toMatch(/^https:\/\//);
      }
    }
  });

  it("names its source in the module, read on the checked date", () => {
    const src = readFileSync("src/lib/support-resources.ts", "utf-8");
    const reads = src.match(/\(read 2026-12-08\)/g) ?? [];
    expect(reads.length).toBeGreaterThanOrEqual(new Set(all.map((r) => r.id)).size);
    for (const r of all) expect(src).toContain(r.url.replace(/^https:\/\//, "").replace(/\/$/, "").split("/")[0]);
  });

  it("uses no dashes and no exclamation points in what a reader sees", () => {
    const shown = all.flatMap((r) => [r.org, r.service ?? "", r.description, r.region ?? "", ...r.contacts.map((c) => c.label)]);
    shown.push(...SUPPORT_GROUPS.flatMap((g) => [g.heading, g.intro ?? ""]));
    for (const t of shown) {
      expect(t).not.toMatch(/[–—!]/);
    }
  });
});

describe("the text buttons prefill the keyword the label shows (BAM, 2026-12-08)", () => {
  // Each organization's keyword and its own button's form were read on its page on 2026-12-08
  // (src/lib/support-resources.ts quotes each). One form for every keyword button,
  // sms:<number>?&body=<KEYWORD>, the one Crisis Text Line's own buttons use. The "?&" is meant for
  // both iOS (body after "&") and Android (after "?"). BAM's phone check (2026-12-09, task 444 step 3)
  // prefilled every one but Shout's, which now copies Shout's own button, `sms://85258?&body=SHOUT`.
  const texts = contacts.filter((c) => c.kind === "text");
  const parse = (href: string) => {
    const m = href.match(/^sms:(?:\/\/)?(\d+)(?:\?&body=([A-Z]+))?$/);
    expect(m, href).not.toBeNull();
    return { number: m![1], body: m![2] ?? null };
  };
  // A label that names a keyword: "Text HOME to 741741", "Text AYUDA to 988 (Spanish)".
  const labelKeyword = (label: string) => label.match(/^Text ([A-Z]{2,}) to (\d+)\b/);

  it("pins each keyword to its line", () => {
    for (const href of [
      "sms:741741?&body=HOME",
      "sms:741741?&body=AYUDA",
      "sms:988?&body=AYUDA",
      "sms:686868?&body=CONNECT",
      "sms:686868?&body=PARLER",
      "sms://85258?&body=SHOUT",
      "sms:50808?&body=HELLO",
    ]) {
      expect(hrefs.has(href), href).toBe(true);
    }
    const ctl = all.find((r) => r.id === "crisis-text-line")!;
    expect(ctl.contacts.map((c) => c.href)).toEqual(["sms:741741?&body=HOME", "sms:741741?&body=AYUDA"]);
    expect(JSON.stringify(ctl.contacts)).not.toContain("HOLA");
  });

  it("a button with a body names that keyword and number in its label", () => {
    for (const c of texts) {
      const { number, body } = parse(c.href);
      if (body == null) continue;
      const named = labelKeyword(c.label);
      expect(named, c.label).not.toBeNull();
      expect(named![1]).toBe(body);
      expect(named![2]).toBe(number);
    }
  });

  it("a label that names a keyword prefills it, Text About It included (HELLO, as its own buttons send; 2026-12-09)", () => {
    for (const c of texts) {
      const named = labelKeyword(c.label);
      if (!named) continue;
      const { number, body } = parse(c.href);
      expect(named[2]).toBe(number);
      expect(body, c.label).toBe(named[1]);
    }
  });

  it("Shout's button is Shout's own link, slashes included (the slashless form opened an empty message)", () => {
    const shout = all.find((r) => r.id === "shout")!;
    expect(shout.contacts.map((c) => c.href)).toEqual(["sms://85258?&body=SHOUT"]);
  });

  it("lines with no keyword stay bare, as their own sites' buttons are (988, Veterans Crisis Line, Canada's 9-8-8, SAMHSA's ZIP code)", () => {
    for (const href of ["sms:988", "sms:838255", "sms:435748"]) expect(hrefs.has(href), href).toBe(true);
    // A bare link names no keyword in its label.
    for (const c of texts) {
      if (parse(c.href).body == null) expect(labelKeyword(c.label), c.label).toBeNull();
    }
    // The notices and the age gate use the Lifeline's first text contact: the bare English line.
    const lifeline = all.find((r) => r.id === "988")!;
    expect(lifeline.contacts.find((c) => c.kind === "text")!.href).toBe("sms:988");
  });

  it("renders the body in the page's links, & escaped as HTML requires", () => {
    const html = renderToStaticMarkup(createElement(SupportResourcesView, { brand: "Better Vice Club" }));
    expect(html).toContain('href="sms:741741?&amp;body=HOME"');
    expect(html).toContain('href="sms:741741?&amp;body=AYUDA"');
    expect(html).toContain('href="sms:686868?&amp;body=CONNECT"');
    expect(html).toContain('href="sms:686868?&amp;body=PARLER"');
    expect(html).toContain('href="sms://85258?&amp;body=SHOUT"');
    expect(html).toContain('href="sms:50808?&amp;body=HELLO"');
    expect(html).toContain(">Text HOME to 741741</a>");
  });
});

describe("which school and which notice", () => {
  it("Better Vice Club and Learn.WitUS have the page; ElementaryMBA and every other school do not", () => {
    expect(hasSupportPage("better-vice-club")).toBe(true);
    expect(hasSupportPage("learn-witus")).toBe(true);
    for (const slug of ["elementary-mba", "acme-academy", "trade-school", "hip-hop-axiom", "sex-with-the-lights-on"]) {
      expect(hasSupportPage(slug)).toBe(false);
    }
  });

  it("only Better Vice Club carries the notice school-wide (home page, school-wide age gate)", () => {
    expect(hasSchoolWideNotice("better-vice-club")).toBe(true);
    expect(hasSchoolWideNotice("learn-witus")).toBe(false);
    expect(hasSchoolWideNotice("elementary-mba")).toBe(false);
  });

  it("the alcohol (Season 2), tobacco and drug (Season 3) courses, the wine Taster and kava get the strong notice", () => {
    for (const slug of ["beer", "wine", "whiskey", "rum", "tequila-mezcal", "sake", "the-toast"]) {
      expect(supportEmphasis("better-vice-club", { slug, seasonNumber: 2 })).toBe("strong");
    }
    for (const slug of ["tobacco", "cannabis", "opioids", "coca", "psychedelics", "khat", "full-spectrum"]) {
      expect(supportEmphasis("better-vice-club", { slug, seasonNumber: 3 })).toBe("strong");
    }
    expect(supportEmphasis("better-vice-club", { slug: "bvc-taster-wine", seasonNumber: null })).toBe("strong");
    expect(supportEmphasis("better-vice-club", { slug: "kava", seasonNumber: 1 })).toBe("strong");
    expect(supportEmphasis("better-vice-club", { slug: "coffee", seasonNumber: 1 })).toBe("standard");
    expect(supportEmphasis("better-vice-club", { slug: "bvc-taster-coffee", seasonNumber: null })).toBe("standard");
  });

  it("on Learn.WitUS, its copies of the seven Season 1 episodes follow the Better Vice Club rules", () => {
    expect([...BVC_SEASON_1_SLUGS]).toEqual(["coffee", "tea", "chocolate", "sugar", "forest-wisdom", "kava", "synthesis"]);
    expect(supportEmphasis("learn-witus", { slug: "kava", seasonNumber: 1 })).toBe("strong");
    for (const slug of ["coffee", "tea", "chocolate", "sugar", "forest-wisdom", "synthesis"]) {
      expect(supportEmphasis("learn-witus", { slug, seasonNumber: 1 })).toBe("standard");
      // Same answer as the Better Vice Club original.
      expect(supportEmphasis("learn-witus", { slug, seasonNumber: 1 })).toBe(
        supportEmphasis("better-vice-club", { slug, seasonNumber: 1 }),
      );
    }
  });

  it("on Learn.WitUS, no notice on any other course", () => {
    // Unrelated courses.
    expect(supportEmphasis("learn-witus", { slug: "how-a-bill-becomes-law", seasonNumber: null })).toBeNull();
    expect(supportEmphasis("learn-witus", { slug: "great-migration", seasonNumber: 1 })).toBeNull();
    expect(supportEmphasis("learn-witus", { slug: null, seasonNumber: 1 })).toBeNull();
    // An episode slug that is not numbered as Season 1 is not taken for the copy.
    expect(supportEmphasis("learn-witus", { slug: "tea", seasonNumber: null })).toBeNull();
    expect(supportEmphasis("learn-witus", { slug: "kava", seasonNumber: 2 })).toBeNull();
    expect(isBvcSeason1Copy({ slug: "tea", seasonNumber: null })).toBe(false);
    // Only Season 1 is shared, so the strong-notice courses of Better Vice Club are not Learn.WitUS's.
    expect(supportEmphasis("learn-witus", { slug: "wine", seasonNumber: 2 })).toBeNull();
    expect(supportEmphasis("learn-witus", { slug: "opioids", seasonNumber: 3 })).toBeNull();
    expect(supportEmphasis("learn-witus", { slug: "bvc-taster-wine", seasonNumber: null })).toBeNull();
  });

  it("no notice on ElementaryMBA or another school, even for the same course", () => {
    for (const school of ["elementary-mba", "acme-academy"]) {
      expect(supportEmphasis(school, { slug: "kava", seasonNumber: 1 })).toBeNull();
      expect(supportEmphasis(school, { slug: "coffee", seasonNumber: 1 })).toBeNull();
      expect(renderToStaticMarkup(createElement(SupportNotice, { tenantSlug: school, variant: "strong" }))).toBe("");
    }
  });

  it("the home page notice shows on Better Vice Club only", () => {
    const bvc = renderToStaticMarkup(createElement(SchoolSupportNotice, { tenantSlug: "better-vice-club" }));
    expect(bvc).toContain(`href="${SUPPORT_PATH}"`);
    expect(renderToStaticMarkup(createElement(SchoolSupportNotice, { tenantSlug: "learn-witus" }))).toBe("");
    expect(renderToStaticMarkup(createElement(SchoolSupportNotice, { tenantSlug: "elementary-mba" }))).toBe("");
  });
});

describe("/support renders", () => {
  const html = renderToStaticMarkup(createElement(SupportResourcesView, { brand: "Better Vice Club" }));

  it("with one h1, the checked date, and what the page is and is not", () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toContain("Help and hotlines");
    expect(html).toContain('<time dateTime="2026-12-08">2026-12-08</time>');
    expect(html).toContain("This page is information, not medical advice.");
    expect(html).toContain("Services are in the United States unless marked.");
  });

  it("with a section per need", () => {
    for (const h of [
      "If someone is in danger now",
      "Talk to someone today",
      "Find treatment",
      "Peer support",
      "For family and friends",
      "Outside the United States",
    ]) {
      expect(html).toContain(`>${h}</h2>`);
    }
  });

  it("with every required line as a real link", () => {
    for (const href of ["tel:988", "sms:988", "tel:+18006624357", "https://findtreatment.gov/", "tel:+18002221222", "tel:911"]) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it("linking every organization by name to its own page, with the address in text", () => {
    for (const r of all) {
      expect(html).toContain(`href="${r.url}"`);
      expect(html).toContain(`>${r.site}</span>`);
    }
  });

  it("marks the services outside the United States", () => {
    expect(html).toContain(">Canada</p>");
    expect(html).toContain(">United Kingdom</p>");
  });
});

describe("the route", () => {
  it("renders on Better Vice Club with its own share card", async () => {
    tenantSlug = "better-vice-club";
    const mod = await import("@/app/(tenant)/support/page");
    const meta = await mod.generateMetadata();
    expect(meta.title).toBe("Help and hotlines");
    expect(JSON.stringify(meta.openGraph)).toContain("/api/og");
    const html = renderToStaticMarkup(await mod.default());
    expect(html).toContain('href="tel:988"');
  });

  it("renders on Learn.WitUS with the same content, under its own name", async () => {
    tenantSlug = "learn-witus";
    const mod = await import("@/app/(tenant)/support/page");
    const meta = await mod.generateMetadata();
    expect(meta.title).toBe("Help and hotlines");
    const html = renderToStaticMarkup(await mod.default());
    expect(html).toContain("Learn.WitUS");
    // Same body as Better Vice Club's, bar the school name at the top.
    const bvc = renderToStaticMarkup(createElement(SupportResourcesView, { brand: "Better Vice Club" }));
    expect(html.replace("Learn.WitUS", "Better Vice Club")).toBe(bvc);
    tenantSlug = "better-vice-club";
  });

  it("is not found on ElementaryMBA or any other school", async () => {
    const mod = await import("@/app/(tenant)/support/page");
    for (const school of ["elementary-mba", "acme-academy"]) {
      tenantSlug = school;
      await expect(mod.default()).rejects.toThrow("NEXT_NOT_FOUND");
      expect((await mod.generateMetadata()).title).toBe("Page not found");
    }
    tenantSlug = "better-vice-club";
  });
});

describe("the links on a gated course", () => {
  const opioids = { slug: "opioids", seasonNumber: 3 };
  const coffee = { slug: "coffee", seasonNumber: 1 };
  const render = (course: { slug: string; seasonNumber: number }, placement: "top" | "bottom") =>
    renderToStaticMarkup(createElement(CourseSupportNotice, { tenantSlug: "better-vice-club", course, placement }));

  it("a Season 3 course carries the strong notice at the top, with 988, SAMHSA, 911 and the page", () => {
    const top = render(opioids, "top");
    for (const href of ["tel:988", "sms:988", "tel:+18006624357", "tel:911", SUPPORT_PATH]) {
      expect(top).toContain(`href="${href}"`);
    }
    expect(render(opioids, "bottom")).toBe("");
  });

  it("a Season 1 course carries the standard notice at the bottom only", () => {
    expect(render(coffee, "top")).toBe("");
    const bottom = render(coffee, "bottom");
    expect(bottom).toContain(`href="${SUPPORT_PATH}"`);
    expect(bottom).toContain('href="tel:988"');
  });

  it("the age gate in front of a gated course links the help lines before the enter button", async () => {
    const { AgeGate } = await import("@/components/age-gate");
    const html = renderToStaticMarkup(createElement(AgeGate, { brand: "Better Vice Club", hasSafety: true, support: true }));
    expect(html).toContain(`href="${SUPPORT_PATH}"`);
    expect(html).toContain('href="tel:988"');
    expect(html.indexOf('href="tel:988"')).toBeLessThan(html.indexOf("I am 18 or older"));
    const plain = renderToStaticMarkup(createElement(AgeGate, { brand: "Other", hasSafety: false }));
    expect(plain).not.toContain(SUPPORT_PATH);
  });

  it("a 21 course's gate asks for 21, never 18, and still links the help lines first", async () => {
    const { AgeGate } = await import("@/components/age-gate");
    const html = renderToStaticMarkup(
      createElement(AgeGate, { brand: "Better Vice Club", hasSafety: true, support: true, minAge: 21 }),
    );
    expect(html).toContain("I am 21 or older, enter");
    expect(html).toContain("confirm you are 21 or older");
    expect(html).not.toContain("18 or older");
    expect(html.indexOf('href="tel:988"')).toBeLessThan(html.indexOf("I am 21 or older"));
  });

  it("Learn.WitUS's copy of kava carries the strong notice at the top, the other copies the standard one at the bottom", () => {
    const on = (course: { slug: string | null; seasonNumber: number | null }, placement: "top" | "bottom") =>
      renderToStaticMarkup(createElement(CourseSupportNotice, { tenantSlug: "learn-witus", course, placement }));
    const kavaTop = on({ slug: "kava", seasonNumber: 1 }, "top");
    for (const href of ["tel:988", "sms:988", "tel:+18006624357", "tel:911", SUPPORT_PATH]) {
      expect(kavaTop).toContain(`href="${href}"`);
    }
    expect(on({ slug: "kava", seasonNumber: 1 }, "bottom")).toBe("");
    for (const slug of ["coffee", "tea", "chocolate", "sugar", "forest-wisdom", "synthesis"]) {
      expect(on({ slug, seasonNumber: 1 }, "top")).toBe("");
      const bottom = on({ slug, seasonNumber: 1 }, "bottom");
      expect(bottom).toContain(`href="${SUPPORT_PATH}"`);
      expect(bottom).toContain('href="tel:988"');
    }
    // An unrelated Learn.WitUS course carries nothing, top or bottom.
    expect(on({ slug: "how-a-bill-becomes-law", seasonNumber: null }, "top")).toBe("");
    expect(on({ slug: "how-a-bill-becomes-law", seasonNumber: null }, "bottom")).toBe("");
  });

  it("ElementaryMBA's copies carry nothing (white label: no links to the club or its help page)", () => {
    for (const slug of BVC_SEASON_1_SLUGS) {
      for (const placement of ["top", "bottom"] as const) {
        const html = renderToStaticMarkup(
          createElement(CourseSupportNotice, { tenantSlug: "elementary-mba", course: { slug, seasonNumber: 1 }, placement }),
        );
        expect(html).toBe("");
      }
    }
  });

  it("the course page, its Coming soon face, the lesson page and every age gate wire the notice in", () => {
    const course = readFileSync("src/app/(tenant)/[username]/[courseSlug]/page.tsx", "utf-8");
    const lesson = readFileSync("src/app/(tenant)/[username]/[courseSlug]/lesson/[lessonSlug]/page.tsx", "utf-8");
    const layout = readFileSync("src/app/(tenant)/layout.tsx", "utf-8");
    // Coming soon face (top + bottom) and the full page (top + bottom).
    expect(course.match(/<CourseSupportNotice[^>]*placement="top"/g)).toHaveLength(2);
    expect(course.match(/<CourseSupportNotice[^>]*placement="bottom"/g)).toHaveLength(2);
    expect(lesson.match(/<CourseSupportNotice[^>]*placement="top"/g)).toHaveLength(1);
    expect(lesson.match(/<CourseSupportNotice[^>]*placement="bottom"/g)).toHaveLength(1);
    // A course's own age gate shows the help lines when that course carries the notice (every
    // Better Vice Club course, Learn.WitUS's Season 1 copies); the school-wide gate on Better Vice
    // Club only. A gated Learn.WitUS course on another subject gets none.
    expect(course).toMatch(/support=\{supportEmphasis\(view\.tenant\.slug, course\) !== null\}/);
    expect(lesson).toMatch(/support=\{supportEmphasis\(view\.tenant\.slug, view\.course\) !== null\}/);
    expect(layout).toMatch(/support=\{hasSchoolWideNotice\(tenant\.slug\)\}/);
    for (const src of [course, lesson, layout]) expect(src).not.toMatch(/support=\{hasSupportPage\(/);
  });

  describe("the episode page (the map pin's landing page)", () => {
    const renderEpisode = async (school: string, e: typeof episode) => {
      tenantSlug = school;
      episode = e;
      const mod = await import("@/app/(tenant)/episode/[id]/page");
      const html = renderToStaticMarkup(await mod.default({ params: Promise.resolve({ id: "pin" }) }));
      tenantSlug = "better-vice-club";
      return html;
    };
    const STRONG = "Call SAMHSA";
    const HELP = 'aria-label="Help lines"';

    it("a Season 3 episode on Better Vice Club gets the strong notice under the hero, in the school's colors", async () => {
      const html = await renderEpisode("better-vice-club", {
        commodity: { name: "Opioids", seasonNumber: 3, color: "#E1A100", courseId: null, summary: "Opium and its trade." },
        course: null,
      });
      expect(html).toContain(STRONG);
      expect(html.match(new RegExp(HELP, "g"))).toHaveLength(1);
      // Below the hero, above the story, and outside the commodity's color (a light commodity color
      // under white button text would fail contrast).
      expect(html.indexOf(STRONG)).toBeGreaterThan(html.indexOf("</header>"));
      expect(html.indexOf(STRONG)).toBeLessThan(html.indexOf("Opium and its trade."));
      expect(html.startsWith("<main>")).toBe(true);
      const scoped = html.indexOf('style="--accent:#E1A100"');
      expect(scoped).toBeGreaterThan(html.indexOf(STRONG));
    });

    it("a Season 1 episode on Better Vice Club gets the standard notice after the call to action", async () => {
      const html = await renderEpisode("better-vice-club", {
        commodity: { name: "Coffee", seasonNumber: 1, color: "#6F4E37", courseId: "c", summary: "Coffee story." },
        course: { id: "c", slug: "coffee", seasonNumber: 1, description: null },
      });
      expect(html).not.toContain(STRONG);
      expect(html.match(new RegExp(HELP, "g"))).toHaveLength(1);
      expect(html.indexOf(HELP)).toBeGreaterThan(html.indexOf("Start this episode"));
      expect(html).toContain(`href="${SUPPORT_PATH}"`);
    });

    it("kava's episode follows its course: strong, on Better Vice Club and on Learn.WitUS's copy", async () => {
      for (const school of ["better-vice-club", "learn-witus"]) {
        const html = await renderEpisode(school, {
          commodity: { name: "Kava", seasonNumber: 1, color: "#3FA7A7", courseId: "k", summary: "Kava story." },
          course: { id: "k", slug: "kava", seasonNumber: 1, description: null },
        });
        expect(html).toContain(STRONG);
      }
    });

    it("nothing on a Learn.WitUS pin that is not a Season 1 copy, or on ElementaryMBA's copy", async () => {
      const unrelated = await renderEpisode("learn-witus", {
        commodity: { name: "Cotton", seasonNumber: 1, color: null, courseId: null, summary: "Cotton story." },
        course: null,
      });
      expect(unrelated).not.toContain(HELP);
      const emba = await renderEpisode("elementary-mba", {
        commodity: { name: "Kava", seasonNumber: 1, color: "#3FA7A7", courseId: "k", summary: "Kava story." },
        course: { id: "k", slug: "kava", seasonNumber: 1, description: null },
      });
      expect(emba).not.toContain(HELP);
      expect(emba).not.toContain(SUPPORT_PATH);
    });
  });

  it("the safety page the age gate links to points to the help lines where they exist", async () => {
    const mod = await import("@/app/(tenant)/safety/page");
    tenantSlug = "better-vice-club";
    expect(renderToStaticMarkup(await mod.default())).toContain(`href="${SUPPORT_PATH}"`);
    // A school with a safety page but no help-lines page gets no link to a 404.
    tenantSlug = "elementary-mba";
    expect(renderToStaticMarkup(await mod.default())).not.toContain(SUPPORT_PATH);
    tenantSlug = "better-vice-club";
  });

  it("the home page carries the school-wide notice, so Learn.WitUS's home page stays without one", () => {
    const home = readFileSync("src/app/(tenant)/page.tsx", "utf-8");
    expect(home.match(/<SchoolSupportNotice tenantSlug=\{tenant\.slug\} \/>/g)).toHaveLength(2);
    expect(home).not.toMatch(/<SupportNotice /);
  });

  it("the footer links the page only where it exists", () => {
    const footer = readFileSync("src/components/site-footer.tsx", "utf-8");
    expect(footer).toMatch(/hasSupportPage\(tenant\.slug\) \? \(\s*<li>\s*<Link[^>]*href="\/support"/);
  });

  it("Learn.WitUS's footer is the shared ecosystem footer, not a per-school one, so it gets no link", () => {
    // learn.witus.online renders EcosystemFooter (src/app/(tenant)/layout.tsx, usesEcosystemFooter),
    // the cross-product footer every WitUS-branded surface shares. The Help lines link is the
    // per-school SiteFooter pattern Better Vice Club uses, so it is not added there.
    const eco = readFileSync("src/components/ecosystem-footer.tsx", "utf-8");
    expect(eco).not.toContain("/support");
  });
});

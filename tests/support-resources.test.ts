import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  SUPPORT_CHECKED,
  SUPPORT_GROUPS,
  SUPPORT_PATH,
  hasSupportPage,
  supportEmphasis,
  type SupportResource,
} from "@/lib/support-resources";
import { SupportResourcesView } from "@/components/support-resources-view";
import { CourseSupportNotice, SupportNotice } from "@/components/support-notice";

// The help-lines page and notices for Better Vice Club (BAM, 2026-12-08). Values were read on each
// organization's page that day (src/lib/support-resources.ts names every source); these tests pin the
// required lines so a typo or a dropped entry fails the build, and check the links reach the pages.

let tenantSlug = "better-vice-club";
vi.mock("@/lib/tenant", () => ({
  requireTenant: async () => ({
    id: "t",
    slug: tenantSlug,
    name: "Better Vice Club",
    theme: { name: "Better Vice Club", shortName: "BVC" },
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
        expect(c.href).toMatch(/^sms:\d+$/);
        expect(labelDigits).toContain(c.href.replace(/\D/g, ""));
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

describe("which school and which notice", () => {
  it("only Better Vice Club has the page", () => {
    expect(hasSupportPage("better-vice-club")).toBe(true);
    expect(hasSupportPage("learn-witus")).toBe(false);
    expect(hasSupportPage("elementary-mba")).toBe(false);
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

  it("no notice on another school, even for the same course", () => {
    expect(supportEmphasis("learn-witus", { slug: "kava", seasonNumber: 1 })).toBeNull();
    expect(renderToStaticMarkup(createElement(SupportNotice, { tenantSlug: "learn-witus", variant: "strong" }))).toBe("");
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

  it("is not found on any other school", async () => {
    tenantSlug = "elementary-mba";
    const mod = await import("@/app/(tenant)/support/page");
    await expect(mod.default()).rejects.toThrow("NEXT_NOT_FOUND");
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

  it("the course page, its Coming soon face, the lesson page and every age gate wire the notice in", () => {
    const course = readFileSync("src/app/(tenant)/[username]/[courseSlug]/page.tsx", "utf-8");
    const lesson = readFileSync("src/app/(tenant)/[username]/[courseSlug]/lesson/[lessonSlug]/page.tsx", "utf-8");
    const layout = readFileSync("src/app/(tenant)/layout.tsx", "utf-8");
    // Coming soon face (top + bottom) and the full page (top + bottom).
    expect(course.match(/<CourseSupportNotice[^>]*placement="top"/g)).toHaveLength(2);
    expect(course.match(/<CourseSupportNotice[^>]*placement="bottom"/g)).toHaveLength(2);
    expect(lesson.match(/<CourseSupportNotice[^>]*placement="top"/g)).toHaveLength(1);
    expect(lesson.match(/<CourseSupportNotice[^>]*placement="bottom"/g)).toHaveLength(1);
    for (const src of [course, lesson, layout]) {
      expect(src).toMatch(/support=\{hasSupportPage\([^)]*\)\}/);
    }
  });

  it("the footer links the page only where it exists", () => {
    const footer = readFileSync("src/components/site-footer.tsx", "utf-8");
    expect(footer).toMatch(/hasSupportPage\(tenant\.slug\) \? \(\s*<li>\s*<Link[^>]*href="\/support"/);
  });
});

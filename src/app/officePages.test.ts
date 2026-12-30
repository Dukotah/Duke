import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

// The menu and footer carry site-wide copy that these pages don't own.
vi.mock("@/components/Nav", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

import Dental, { metadata as dental } from "./dental-security/page";
import Therapy, { metadata as therapy } from "./therapy-security/page";
import Chiropractic, { metadata as chiropractic } from "./chiropractic-security/page";
import Mortgage, { metadata as mortgage } from "./mortgage-security/page";
import WhoWeHelp, { metadata as whoWeHelp } from "./industries/page";
import { findCopyProblems, unpostedPrices, visibleText } from "@/content/compliance/copyRules";
import { PRICES, dollars } from "@/content/compliance/prices";
import { SITE_URL } from "@/config/site";
import { HEALTH, heldPages } from "@/content/compliance/open";
import { GENERAL_PAGES, menuButton } from "@/content/compliance/navigation";
import sitemap from "./sitemap";

const pages = [
  { path: "/dental-security", kind: "health", Page: Dental, meta: dental },
  { path: "/therapy-security", kind: "health", Page: Therapy, meta: therapy },
  { path: "/chiropractic-security", kind: "health", Page: Chiropractic, meta: chiropractic },
  { path: "/mortgage-security", kind: "mortgage", Page: Mortgage, meta: mortgage },
  { path: "/industries", kind: "all", Page: WhoWeHelp, meta: whoWeHelp },
].map((p) => ({ ...p, html: renderToStaticMarkup(createElement(p.Page)) }));

const text = (html: string) => visibleText(html).replace(/&#x27;/g, "'").replace(/\s+/g, " ");

describe.each(pages)("$path", ({ path, kind, html, meta }) => {
  it("keeps to the copy rules", () => {
    expect(findCopyProblems(`${html} ${meta.title} ${meta.description}`)).toEqual([]);
    expect(unpostedPrices(html)).toEqual([]);
  });

  it("has one main heading, its own canonical address and a place in the sitemap unless held", () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(meta.alternates?.canonical).toBe(`${SITE_URL}${path}`);
    expect(sitemap().filter((r) => r.url.endsWith(path))).toHaveLength(heldPages.includes(path) ? 0 : 1);
  });

  it("offers a call, not the check written for tax offices", () => {
    expect(html).toContain('href="tel:');
    expect(html).toContain('href="/schedule"');
    expect(html).not.toContain("/tools/wisp");
    expect(menuButton(path).href).toBe("/schedule");
  });

  it("says the office stays responsible and this isn't legal advice", () => {
    expect(html).toMatch(/(office|firm) stays responsible/);
    expect(html).toContain("not legal advice");
  });

  it("keeps a space between links and the words around them", () => {
    expect(html).not.toMatch(/<\/a>[a-z]|[a-z]<a /i);
  });

  if (kind === "health") {
    it("asks people to call about Upkeep, and to ask about the agreement before they book", () => {
      expect(html).toContain("Ask for a price");
      expect(html).not.toContain(dollars(PRICES.upkeepSmall));
      expect(html).not.toContain(dollars(PRICES.upkeepMid));
      expect(text(html)).toMatch(/HIPAA calls for a signed business associate agreement with us first/);
      expect(text(html)).toMatch(/Ask us about it before you book/);
      // Don't say we sign one until Duke has one ready.
      expect(text(html)).not.toMatch(/we('ll| will)? sign/i);
    });
  }
});

describe("the office pages together", () => {
  it("leave the menu's plan builder button in place for tax offices, and offer a call on general pages", () => {
    expect(menuButton("/tax-security").href).toBe("/tools/wisp-builder");
    expect(menuButton("/tax").href).toBe("/tools/wisp-builder");
    for (const p of GENERAL_PAGES) expect(menuButton(p).href, p).toBe("/schedule");
    expect(menuButton("/tools/wisp").href).toBe("/schedule");
    expect(menuButton("/tools/wisp-builder").href).toBe("/schedule");
  });

  it("tells cash-only therapy and chiropractic offices to check", () => {
    const [, t, c, , all] = pages.map((p) => text(p.html));
    expect(t).toMatch(/cash-only practices may fall outside HIPAA. Check/);
    expect(c).toMatch(/HIPAA may not cover you.*Check before you count on it/);
    if (HEALTH) expect(all).toMatch(/cash-only offices may fall outside it and should check/);
  });

  it("never send a health office to the online check", () => {
    for (const p of pages.filter((p) => p.kind === "health")) expect(text(p.html)).not.toMatch(/free check/i);
  });

  it("never mentions HIPAA to a mortgage broker", () => {
    expect(pages[3].html).not.toMatch(/HIPAA|patient/);
  });

  it("have their own titles, descriptions and headings", () => {
    const own = (f: (p: (typeof pages)[number]) => unknown) => new Set(pages.map(f)).size;
    expect(own((p) => p.meta.title)).toBe(pages.length);
    expect(own((p) => p.meta.description)).toBe(pages.length);
    expect(own((p) => p.html.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1])).toBe(pages.length);
  });
});

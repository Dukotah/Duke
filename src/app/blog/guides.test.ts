import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

// The menu and footer carry site-wide copy that these pages don't own.
vi.mock("@/components/Nav", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

import sitemap from "@/app/sitemap";
import { findCopyProblems, visibleText } from "@/content/compliance/copyRules";
import { HEALTH, HEALTH_GUIDES } from "@/content/compliance/open";
import { menuButton } from "@/content/compliance/navigation";
import { PRICES, dollars } from "@/content/compliance/prices";
import Index, { metadata as indexMetadata } from "./page";
import { groups, guides, longDate } from "./_guides/library";

const APP = join(process.cwd(), "src/app");

const allowedHosts = [
  // The rules, and the agencies that write or explain them
  "www.ecfr.gov", "www.ftc.gov", "www.irs.gov", "content.govdelivery.com", "www.hhs.gov", "healthit.gov", "www.cms.gov",
  "www.federalregister.gov", "www.cisa.gov", "pages.nist.gov", "www.ic3.gov",
  "leginfo.legislature.ca.gov", "oag.ca.gov", "www.ftb.ca.gov", "www.govinfo.gov",
  // Product makers, on their own products and prices
  "support.google.com", "workspace.google.com", "learn.microsoft.com", "support.microsoft.com", "www.microsoft.com",
  "www.squarespace.com", "kb.drakesoftware.com", "www.drakesoftware.com", "accountants.intuit.com", "proconnect.intuit.com",
  "support.apple.com", "help.dropbox.com", "www.dropbox.com", "www.box.com", "support.box.com", "www.jotform.com",
  "www.thomsonreuters.com", "support.cch.com", "www.taxact.com", "www.taxslayerpro.com", "support.taxslayerpro.com",
  "help.zoom.us", "support.zoom.com", "proseries.intuit.com", "lacerte.intuit.com", "www.intuit.com", "security.intuit.com",
  "openai.com", "help.openai.com", "privacy.claude.com", "www.aicpa-cima.com", "www.aicpa.org", "taxadmin.memberclicks.net",
  // States, on their own laws
  "blog.drakesoftware.com", "www.tax.ny.gov", "www.sec.state.ma.us", "www.leg.state.nv.us", "capitol.texas.gov", "www.mass.gov", "malegislature.gov", "ag.ny.gov", "www.nysenate.gov", "www.ncsl.org", "www.cslb.ca.gov", "www.dca.ca.gov",
  "uscode.house.gov", "csrc.nist.gov", "www.nist.gov", "ctec.org",
  // More product makers and official services, on their own pages
  "quickbooks.intuit.com", "login.gov", "www.login.gov", "help.id.me", "www.id.me", "support.getcanopy.com", "docs.sharefile.com",
  "help.taxdome.com", "help.smartvault.com", "techcommunity.microsoft.com", "helpx.adobe.com", "reportfraud.ftc.gov",
  "www.identitytheft.gov", "consumer.ftc.gov", "www.congress.gov", "www.ready.gov", "www.stayexempt.irs.gov",
];

describe("the library", () => {
  it("lists each guide once, in a real group, and /blog links to all of them", () => {
    expect(new Set(guides.map((g) => g.slug)).size).toBe(guides.length);
    const html = renderToStaticMarkup(createElement(Index));
    for (const g of guides) {
      expect(groups.map((x) => x.id)).toContain(g.group);
      expect(html).toContain(`href="/blog/${g.slug}"`);
    }
    const linked = new Set([...html.matchAll(/href="\/blog\/([^"]+)"/g)].map((m) => m[1]));
    expect(linked.size).toBe(guides.length);
    expect(findCopyProblems(`${html} ${indexMetadata.title} ${indexMetadata.description}`)).toEqual([]);
  });

  it("offers health readers a call, not the check written for tax offices", () => {
    if (HEALTH) expect(guides.filter((g) => g.kind === "health").map((g) => `/blog/${g.slug}`)).toEqual(HEALTH_GUIDES);
    for (const p of HEALTH_GUIDES) expect(menuButton(p).href, p).toBe("/schedule");
    for (const g of guides.filter((g) => g.kind === "health" || g.group === "health")) expect(menuButton(`/blog/${g.slug}`).href, g.slug).toBe("/schedule");
  });

  it("puts each guide in the sitemap once, with its own date", () => {
    for (const g of guides) {
      const rows = sitemap().filter((r) => r.url.endsWith(`/blog/${g.slug}`));
      expect(rows, g.slug).toHaveLength(1);
      expect(rows[0].lastModified).toEqual(new Date(g.updated));
    }
  });

  it("never dates a guide before it was posted, and shows the day as written", () => {
    for (const g of guides) expect(g.updated >= g.posted, g.slug).toBe(true);
    expect(longDate("2026-12-01")).toBe("December 1, 2026");
  });

  it("gives every guide its own title and description, short enough for search results", () => {
    expect(new Set(guides.map((g) => g.tabTitle)).size).toBe(guides.length);
    expect(new Set(guides.map((g) => g.description)).size).toBe(guides.length);
    for (const g of guides) {
      expect(g.tabTitle.length, g.slug).toBeLessThanOrEqual(48);
      expect(g.description.length, g.slug).toBeLessThanOrEqual(160);
    }
  });
});

describe.each(guides.map((g) => [g.slug, g] as const))("/blog/%s", async (slug, guide) => {
  const { default: Page, metadata } = (await import(`./${slug}/page.tsx`)) as { default: ComponentType; metadata: Metadata };
  const html = renderToStaticMarkup(createElement(Page));
  const text = visibleText(html);

  it("keeps to the copy rules", () => {
    expect(findCopyProblems(`${html} ${metadata.title} ${metadata.description}`)).toEqual([]);
    expect(text).not.toMatch(/\d\s?%/);
    expect(text).not.toMatch(/most of our clients|we see it|we've helped|we have helped/i);
    // Prices for our own work live in prices.ts.
    for (const p of Object.values(PRICES)) expect(text).not.toMatch(new RegExp(`\\${dollars(p)}(?![\\d,])`));
  });

  it("has one h1, its own canonical, and both dates", () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(String(metadata.alternates?.canonical)).toMatch(new RegExp(`/blog/${slug}$`));
    expect(html).toContain(longDate(guide.posted));
    expect(html).toContain(`"dateModified":"${guide.updated}"`);
    expect(html).toContain(`"datePublished":"${guide.posted}"`);
  });

  it("says who stays responsible, and links only to official or product pages", () => {
    expect(html).toContain("stays responsible");
    expect(html).toContain("not legal advice");
    const hosts = [...html.matchAll(/<a[^>]+href="(https?:\/\/[^"]+)"/g)].map((m) => new URL(m[1]).hostname);
    expect(hosts.length).toBeGreaterThan(0);
    expect(hosts.filter((h) => !allowedHosts.includes(h))).toEqual([]);
  });

  it("lists every outside page it links to under Sources", () => {
    const line = html.match(/Sources, read[\s\S]*?<\/p>/)?.[0] ?? "";
    const links = new Set([...html.matchAll(/<a[^>]+href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]));
    expect([...links].filter((l) => !line.includes(l))).toEqual([]);
  });

  it("keeps spaces around links, and its links inside the site work", () => {
    expect(html).not.toMatch(/<\/a>[a-z(]|[a-z.,]<a /i);
    const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) expect(ids.has(id), id).toBe(true);
    for (const [, path] of html.matchAll(/href="(\/[^"#]*)"/g)) {
      expect(existsSync(join(APP, path, "page.tsx")), path).toBe(true);
      const to = path.match(/^\/blog\/(.+)/)?.[1];
      if (to) expect(guides.some((g) => g.slug === to), path).toBe(true);
    }
  });
});

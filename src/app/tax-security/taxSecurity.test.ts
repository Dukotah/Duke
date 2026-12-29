import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

// The menu and footer carry site-wide copy that this page doesn't own.
vi.mock("@/components/Nav", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

import Page, { metadata } from "./page";
import { requirements } from "./content";
import sitemap from "@/app/sitemap";
import { unpostedPrices } from "@/content/compliance/copyRules";

const html = renderToStaticMarkup(createElement(Page));
const text = `${html} ${metadata.title} ${metadata.description}`;
const exemptByRule = ["314.4(b)(1)", "314.4(d)(2)", "314.4(h)", "314.4(i)"];

describe("/tax-security", () => {
  it("is in the sitemap once", () => {
    expect(sitemap().filter((r) => r.url.endsWith("/tax-security"))).toHaveLength(1);
  });

  it("links to the free check and to booking", () => {
    expect(html).toContain('href="/tools/wisp"');
    expect(html).toContain('href="/schedule"');
  });

  it("keeps to the copy rules", () => {
    expect(text).not.toMatch(/complian(t|ce)|certified|guarantee/i);
    expect(text).not.toMatch(/[\u2013\u2014]|&mdash;|&ndash;/);
    expect(text).not.toMatch(/\d\s?%/);
    expect(unpostedPrices(text)).toEqual([]);
  });

  it("keeps a space between links and the words around them", () => {
    expect(html).not.toMatch(/<\/a>[a-z]|[a-z]<a /i);
  });

  it("says the firm stays responsible and this isn't legal advice", () => {
    expect(html).toContain("Your firm stays responsible");
    expect(html).toContain("not legal advice");
  });

  it("lists exactly the four parts the rule lifts, and never as required", () => {
    for (const c of exemptByRule) expect(html).toContain(c);
    const required = requirements.map((r) => r.cite).join(" ");
    expect(required).not.toMatch(/\(b\)\(1\)|\(d\)\(2\)|\(h\)|\(i\)/);
  });

  it("shows each price beside the right office size", () => {
    // One card for each service, with a row for each office size.
    const card = (name: string) => html.match(new RegExp(`<h3[^>]*>${name}</h3>.*?</dl>`))?.[0] ?? "";
    const row = (name: string, who: string) =>
      [...card(name).matchAll(/<dt.*?<\/dd>/g)].map((m) => m[0].replace(/<[^>]+>/g, "|")).find((r) => r.includes(who));
    expect(row("Setup", "1 to 3")).toContain("$950");
    expect(row("Setup", "4 to 10")).toContain("$1,500");
    expect(row("Gap Visit", "3 or fewer")).toContain("$350");
    expect(row("Upkeep", "1 to 3")).toContain("$125");
    expect(row("Upkeep", "4 to 10")).toContain("$250");
    expect(html.replace(/<[^>]+>/g, "")).toContain("More than 10 people: ask for a quote.");
  });
});

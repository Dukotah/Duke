import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/Nav", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

import Page, { metadata } from "./page";
import CheckPage from "../wisp/page";
import ToolsPage from "../page";
import sitemap from "@/app/sitemap";
import { taxContent as c } from "@/content/builder/tax";
import { LLMS, LLMS_FULL } from "@/content/compliance/llms";
import { findCopyProblems, unpostedPrices, visibleText } from "@/content/compliance/copyRules";
import { FIELDS } from "@/lib/plan-builder/types";

const html = renderToStaticMarkup(createElement(Page));
const text = visibleText(html).replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ");

describe("the plan builder page", () => {
  it("lists every question without JavaScript", () => {
    const ask = (w: string | { staff: string }) => (typeof w === "string" ? w : w.staff);
    for (const g of c.safeguards) expect(text).toContain(ask(g.ask));
    for (const id of FIELDS) expect(text, id).toContain(ask(c.fields[id].ask));
  });

  it("has a whole sample plan, clearly made up", () => {
    expect(text).toContain("tax office we invented");
    expect(text).toContain("Sample Street Tax");
    expect(text).toContain("13. Signatures and changes");
    // The page says how many open items the sample has.
    expect(text).toContain("It has nine open items");
    expect(text).toContain("Open items 9. See part 12");
  });

  it("follows the copy rules", () => {
    expect(findCopyProblems(html)).toEqual([]);
    expect(unpostedPrices(html)).toEqual([]);
    expect(text).not.toMatch(/%|\bpercent\b|\$\d|PTIN/);
    expect(text).not.toMatch(/HIPAA|\bpatients?\b|\bdental|\bmortgage|\bmedical|\bhealth\b/i);
  });

  it("is found, and links to the short check and back", () => {
    expect(metadata.alternates?.canonical).toBe("https://copperbaytech.com/tools/wisp-builder");
    expect(sitemap().map((p) => p.url)).toContain("https://copperbaytech.com/tools/wisp-builder");
    for (const t of [LLMS, LLMS_FULL]) expect(t).toContain("/tools/wisp-builder)");
    expect(html).toContain('href="/tools/wisp"');
    for (const P of [CheckPage, ToolsPage]) expect(renderToStaticMarkup(createElement(P))).toContain('href="/tools/wisp-builder"');
  });

  it("has one h1 and never skips a heading level", () => {
    const levels = [...html.matchAll(/<h([1-6])/g)].map((m) => Number(m[1]));
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    levels.forEach((l, i) => i && expect(l - levels[i - 1]).toBeLessThanOrEqual(1));
  });
});

import { readFileSync, readdirSync } from "node:fs";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

// The menu and footer have their own tests.
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }), usePathname: () => "/" }));
vi.mock("@/components/Nav", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

import Automation, { metadata as automationMeta } from "@/app/ai-integration-small-business/page";
import TaxHome, { metadata as taxMeta } from "@/app/tax/page";
import Security, { metadata as securityMeta } from "@/app/cybersecurity-small-business/page";
import ItSupport, { metadata as itMeta } from "@/app/it-support-sonoma-county/page";
import Pricing, { metadata as pricingMeta } from "@/app/pricing/page";
import Process, { metadata as processMeta } from "@/app/process/page";
import SamplePlan, { metadata as sampleMeta } from "@/app/sample-plan/page";
import * as sample from "@/app/sample-plan/content";
import { SHEETS } from "@/app/sample-plan/Sheet";
import Services, { metadata as servicesMeta } from "@/app/services/page";
import WebsiteHelp, { metadata as webMeta } from "@/app/web-design-sonoma-county/page";
import sitemap from "@/app/sitemap";
import { findCopyProblems, unpostedPrices, visibleText } from "@/content/compliance/copyRules";
import { HEALTH } from "@/content/compliance/open";
import { QUESTIONS } from "@/lib/wisp/questions";

const pages: [string, ComponentType, typeof servicesMeta][] = [
  ["ai-integration-small-business", Automation, automationMeta],
  ["tax", TaxHome, taxMeta],
  ["services", Services, servicesMeta],
  ["cybersecurity-small-business", Security, securityMeta],
  ["pricing", Pricing, pricingMeta],
  ["process", Process, processMeta],
  ["it-support-sonoma-county", ItSupport, itMeta],
  ["web-design-sonoma-county", WebsiteHelp, webMeta],
  ["sample-plan", SamplePlan, sampleMeta],
];
const render = (Page: ComponentType) => renderToStaticMarkup(createElement(Page));

describe.each(pages)("/%s", (slug, Page, meta) => {
  const html = render(Page);

  it("keeps to the copy rules", () => {
    expect(findCopyProblems(`${html} <p>${meta.title} ${meta.description}</p>`)).toEqual([]);
    expect(unpostedPrices(html)).toEqual([]);
  });

  it("has one h1, its own canonical link and a place in the sitemap", () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(meta.alternates?.canonical).toBe(`https://copperbaytech.com/${slug}`);
    expect(sitemap().filter((r) => r.url.endsWith(`/${slug}`))).toHaveLength(1);
  });

  it("types no price into the page", () => {
    for (const f of readdirSync(`src/app/${slug}`).filter((f) => /\.tsx?$/.test(f))) {
      expect(readFileSync(`src/app/${slug}/${f}`, "utf8"), f).not.toMatch(/\$\d/);
    }
  });

  it("points its on-page links at something", () => {
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) expect(html).toContain(`id="${id}"`);
  });

  it("keeps a space between links and the words around them", () => {
    expect(html).not.toMatch(/<\/a>[a-z]|[a-z]<a /i);
  });
});

it("gives every page its own title and description", () => {
  expect(new Set(pages.map(([, , m]) => m.title)).size).toBe(pages.length);
  expect(new Set(pages.map(([, , m]) => m.description)).size).toBe(pages.length);
});

it.runIf(HEALTH)("never posts an Upkeep price for health offices", () => {
  expect(visibleText(render(Services))).toMatch(/Dental, therapy and chiropractic offices, ask for a price/);
  expect(render(Pricing)).toContain("Ask for a price");
});

describe("the sample records", () => {
  const html = render(SamplePlan);
  const sheets = html.split("<article").slice(1).map((s) => s.split("</article>")[0]);
  const day = (s: string) => Date.parse(`${s} UTC`);

  it("say SAMPLE and made up on every sheet", () => {
    expect(sheets).toHaveLength(SHEETS);
    sheets.forEach((s, i) => {
      expect(s).toContain(">SAMPLE<");
      expect(s).toContain("are made up");
      expect(s).toContain(sample.OFFICE.replace("&", "&amp;"));
      expect(visibleText(`<article${s}`).replace(/\s+/g, " ")).toContain(`Sheet ${i + 1} of ${SHEETS}`);
    });
  });

  it("list the same 15 items as the free check", () => {
    expect(sample.checklist.map((c) => c.title)).toEqual(QUESTIONS.map((q) => q.title));
  });

  it("call an item optional only where the rule does", () => {
    const optional = sample.checklist.filter((c) => c.status === "Optional").map((c) => c.id);
    expect(optional).toEqual(QUESTIONS.filter((q) => q.optionalUnder5k).map((q) => q.id));
  });

  it("show a second step on every computer and account that holds client files", () => {
    const secondStep = sample.checklist.find((c) => c.id === "second_step");
    expect(secondStep?.status).toBe("In place");
    for (const [place, , , how] of sample.places.rows.filter(([p]) => !/^Cabinet/.test(p))) expect(how, place).toMatch(/second step/i);
    const monthly = sample.monthlyChecks.rows.find(([what]) => what === "Second step at login")![1];
    for (const place of ["front desk computer", "both laptops", "tax software", "portal", "email", "backup"]) expect(monthly).toContain(place);
  });

  it("have one open item for each “not yet”", () => {
    expect(sample.openItems).toHaveLength(sample.countOf("Not yet"));
  });

  it("have no check dated after the record, and close nothing before it was found", () => {
    for (const c of sample.checklist) expect(day(c.date), c.title).toBeLessThanOrEqual(day(sample.RECORD_DATE));
    for (const [item, found, closed] of sample.closedItems.rows) {
      expect(day(closed), item).toBeGreaterThanOrEqual(day(found));
      expect(day(closed), item).toBeLessThanOrEqual(day(sample.RECORD_DATE));
    }
  });

  it("have as many cells as headings in every table", () => {
    for (const t of [sample.changeLog, sample.places, sample.risks, sample.training, sample.closedItems, sample.monthlyChecks, sample.quarterlyChecks]) {
      for (const r of t.rows) expect(r, t.caption).toHaveLength(t.head.length);
    }
  });
});

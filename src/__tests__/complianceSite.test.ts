import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }), usePathname: () => "/" }));

import Home from "@/app/page";
import TaxHome from "@/app/tax/page";
import TaxPage from "@/app/tax-security/page";
import NotFound from "@/app/not-found";
import sitemap from "@/app/sitemap";
import { findCopyProblems, unpostedPrices, visibleText } from "@/content/compliance/copyRules";
import { allPrices, dollars, healthPrices, officePrices, PRICES } from "@/content/compliance/prices";
import { LLMS, LLMS_FULL } from "@/content/compliance/llms";
import { HEALTH, OFFICE_KINDS } from "@/content/compliance/open";
import { offices } from "@/content/compliance/offices";
import { offerFor } from "@/lib/wisp/compare";
import { DEFAULT_THEME, THEME_CSS, THEME_INIT_SCRIPT, resolveTheme } from "@/lib/theme";

const render = (Page: ComponentType) => renderToStaticMarkup(createElement(Page));
const home = render(Home);

/** Runs the real script from the layout against a stand-in for the browser. */
function runInitScript(pathname: string, saved: string | null) {
  let theme = "";
  const document = { documentElement: { setAttribute: (_: string, v: string) => (theme = v) } };
  new Function("document", "location", "localStorage", THEME_INIT_SCRIPT)(
    document,
    { pathname },
    { getItem: () => saved },
  );
  return theme;
}

describe("shared copy", () => {
  it.each([["home", Home], ["tax", TaxHome], ["tax-security", TaxPage], ["not-found", NotFound]] as [string, ComponentType][])(
    "%s keeps to the copy rules, menu and footer included",
    (_, Page) => {
      expect(findCopyProblems(render(Page))).toEqual([]);
      expect(unpostedPrices(render(Page))).toEqual([]);
    },
  );

  it("catches what it is meant to catch", () => {
    for (const bad of ["HIPAA compliant", "We are certified", "guaranteed", "audit-proof", "now \u2014 later"]) {
      expect(findCopyProblems(`<p>${bad}</p>`), bad).toHaveLength(1);
    }
    expect(findCopyProblems('<option value="security-compliance">No certificate is required</option>')).toEqual([]);
  });

  it("never links to a rule from anywhere but the agency's own site", () => {
    const outside = [...`${home}${render(TaxHome)}`.matchAll(/href="(https:\/\/[^"]+)"/g)].map((m) => new URL(m[1]).hostname);
    const allowed = ["www.ecfr.gov", "www.ftc.gov", "www.irs.gov", "www.hhs.gov", "www.linkedin.com"];
    expect(outside.filter((h) => !allowed.includes(h))).toEqual([]);
  });
});

describe("prices", () => {
  it("are caught on a page if they aren't in the price list", () => {
    expect(unpostedPrices(`<p>${dollars(PRICES.setupMid)}, or $1,234. Theirs is $22.</p>`, ["$22"])).toEqual(["$1,234"]);
  });

  it("never reach the files AI tools read, except as posted", () => {
    for (const text of [LLMS, LLMS_FULL]) expect(unpostedPrices(text)).toEqual([]);
  });

  it("live in one file", () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const f of readdirSync(dir)) {
        const p = join(dir, f);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.tsx?$/.test(f) && !/\.test\./.test(f) && f !== "prices.ts") files.push(p);
      }
    };
    ["src/content/compliance", "src/components/compliance", "src/app/tax-security", "src/app/tools/wisp", "src/lib/wisp"].forEach(walk);
    files.push("src/app/page.tsx", "src/app/tax/page.tsx", "src/content/general.ts", "src/components/JsonLd.tsx");
    const typed = files.filter((f) => /\$(950|1,?500|350|125|250)\b|\b(950|1500|350)\b/.test(readFileSync(f, "utf8")));
    expect(typed).toEqual([]);
  });

  it("feed the WISP Check", () => {
    expect(offerFor("solo", 9)).toMatchObject({ price: PRICES.setupSmall });
    expect(offerFor("mid", 9)).toMatchObject({ price: PRICES.setupMid });
    expect(offerFor("solo", 3)).toMatchObject({ price: PRICES.gapVisit });
  });

  it("never post an Upkeep price for health offices", () => {
    expect(healthPrices.filter((p) => p.name === "Upkeep").map((p) => p.price)).toEqual(["Ask for a price"]);
    if (HEALTH) expect(allPrices.find((p) => p.name === "Upkeep" && p.who.includes("Dental"))?.price).toBe("Ask for a price");
    else expect(allPrices).toEqual(officePrices);
    expect(officePrices.filter((p) => p.name === "Upkeep").map((p) => p.price)).toEqual(["$125", "$250"]);
  });
});

describe("menu", () => {
  it("reaches every main page, the check and the phone from the home page", () => {
    const paths = [...offices.map((o) => o.href), "/tax", "/ai-integration-small-business", "/services", "/process", "/pricing", "/blog", "/about", "/tools/wisp", "tel:+17072396725", "/it-support-sonoma-county", "/web-design-sonoma-county"];
    for (const p of paths) expect(home).toContain(`href="${p}"`);
  });

  it("lists every office page in the sitemap once", () => {
    const urls = sitemap().map((r) => new URL(r.url).pathname);
    for (const o of offices) expect(urls.filter((u) => u === o.href)).toHaveLength(1);
  });

  it("says who it's for, how to start and how to call before anything else", () => {
    const topOf = (html: string) => visibleText(html.slice(html.indexOf("<main"), html.indexOf("<section")));
    expect(topOf(home)).toMatch(/small businesses in Sonoma and Marin/);
    expect(topOf(home)).toMatch(/Call \(707\) 239-6725/);
    expect(topOf(home)).toMatch(/Book a call/);
    const top = topOf(render(TaxHome));
    expect(top).toContain(`small ${OFFICE_KINDS} offices`);
    expect(top).toMatch(/Write your plan, free/);
    expect(top).toMatch(/Start the free check/);
    expect(top).toMatch(/\(707\) 239-6725/);
  });
});

describe("light and dark", () => {
  it("uses the default until the visitor picks", () => {
    expect(runInitScript("/", null)).toBe(DEFAULT_THEME);
    expect(runInitScript("/", "dark")).toBe("dark");
    expect(runInitScript("/", "light")).toBe("light");
    expect(resolveTheme("/", null, "dark")).toBe("dark");
  });

  it("leaves the CRM and reports as they were: dark unless someone chose light", () => {
    for (const p of ["/crm", "/crm/leads", "/report"]) {
      expect(runInitScript(p, null)).toBe("dark");
      expect(runInitScript(p, "light")).toBe("light");
    }
    expect(runInitScript("/crmx", null)).toBe(DEFAULT_THEME);
  });

  it("keeps the light text colors readable on every light surface", () => {
    const v = (name: string) => THEME_CSS.match(new RegExp(`${name}:(#[0-9A-F]{6})`, "i"))![1];
    const lum = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    for (const text of ["--text-warm", "--text-2", "--text-3", "--copper", "--copper-bright", "--color-zinc-300", "--color-zinc-400", "--color-zinc-500", "--color-red-400", "--color-green-400"]) {
      for (const bg of ["--bg-0", "--bg-1", "--bg-2", "--bg-3"]) {
        const [hi, lo] = [lum(v(text)), lum(v(bg))].sort((a, b) => b - a);
        expect((hi + 0.05) / (lo + 0.05), `${text} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});

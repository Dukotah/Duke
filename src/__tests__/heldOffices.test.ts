import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Metadata } from "next";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { findCopyProblems, visibleText } from "@/content/compliance/copyRules";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }), usePathname: () => "/" }));

// The page files, read as they are for each setting, menu and footer included.
const APP = join(process.cwd(), "src/app");
const pageFiles = (dir = APP, at = ""): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? pageFiles(join(dir, e.name), `${at}/${e.name}`) : e.name === "page.tsx" ? [at || "/"] : [],
  );
const everyPage = pageFiles().filter((p) => !/^\/(crm|report)/.test(p));

const HEALTH_PATHS = [
  "/dental-security", "/therapy-security", "/chiropractic-security",
  "/blog/hipaa-security-checklist-sonoma-county-healthcare", "/blog/ai-for-healthcare-practices-sonoma-county",
];
const HEALTH_WORDS = /hipaa|\bdental|\bdentist|therap|chiropract|healthcare|health (office|plan|department)|tax, health|(tax|and|or) health|\bHHS\b|HealthIT|x-ray|business associate/i;
const MORTGAGE_WORDS = /mortgage/i;
/** Asking people not to send something isn't an offer, so these warnings stay. */
const WARNING = /client('s|s'|s)?(,| or| and) patient('s|s'|s)?/gi;

describe.each([
  { health: "", mortgage: "" },
  { health: "on", mortgage: "" },
  { health: "", mortgage: "on" },
  { health: "on", mortgage: "on" },
])("health “$health”, mortgage “$mortgage”", ({ health, mortgage }) => {
  const held = [...(health ? [] : HEALTH_PATHS), ...(mortgage ? [] : ["/mortgage-security"])];
  const open = everyPage.filter((p) => !held.includes(p));
  const html: Record<string, string> = {};
  const meta: Record<string, Metadata> = {};
  let redirects: { source: string; destination: string; permanent: boolean }[];
  let site: string;

  beforeAll(async () => {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_HEALTH_OFFICES", health);
    vi.stubEnv("NEXT_PUBLIC_MORTGAGE_OFFICES", mortgage);
    for (const p of open) {
      const page = (await import(`${join(APP, p, "page.tsx")}`)) as { default: ComponentType; metadata?: Metadata };
      // The home page and /tools take their title from a layout. The live check covers those.
      meta[p] = page.metadata ?? {};
      if (page.default.constructor.name !== "AsyncFunction") html[p] = renderToStaticMarkup(createElement(page.default));
    }
    redirects = (await import("@/config/redirects")).redirects;
    const urls = (await import("@/app/sitemap")).default().map((r) => r.url);
    const llms = await import("@/content/compliance/llms");
    site = [...urls, llms.LLMS, llms.LLMS_FULL, JSON.stringify((await import("@/app/manifest")).default())].join("\n");
  }, 120_000);
  afterAll(() => vi.unstubAllEnvs());

  it("renders every open page", () => {
    expect(Object.keys(html).length).toBeGreaterThan(40);
    expect(open.filter((p) => !html[p])).toEqual([]);
  });

  it("says nothing about a held kind of office, on the page, in its data or in its links", () => {
    for (const p of open) {
      const all = `${html[p]} ${JSON.stringify(meta[p])}`.replace(/&#x27;/g, "'").replace(/\s+/g, " ").replace(WARNING, "client");
      // Look for the word first, then show what's around it. One pattern for both is slow on this many pages.
      const around = (words: string) => {
        const at = all.search(new RegExp(words, "i"));
        return at < 0 ? undefined : all.slice(Math.max(0, at - 60), at + 60);
      };
      if (!health) expect(around(`${HEALTH_WORDS.source}|patient`), p).toBeUndefined();
      if (!mortgage) expect(around(MORTGAGE_WORDS.source), p).toBeUndefined();
    }
    if (!health) expect(site).not.toMatch(HEALTH_WORDS);
    if (!mortgage) expect(site).not.toMatch(MORTGAGE_WORDS);
  });

  it("links to no held page, and lists the open ones", () => {
    for (const p of open) for (const h of held) expect(html[p], p).not.toContain(h);
    for (const h of held) expect(site).not.toContain(h);
    for (const p of [...HEALTH_PATHS, "/mortgage-security"].filter((p) => !held.includes(p))) expect(site).toContain(`copperbaytech.com${p}\n`);
  });

  it("sends held pages and their old addresses to /industries, for now and in one step", () => {
    const from = new Map(redirects.map((r) => [r.source, r]));
    expect(from.size).toBe(redirects.length);
    for (const h of held) expect(from.get(h)).toEqual({ source: h, destination: "/industries", permanent: false });
    for (const r of redirects) expect(from.has(r.destination), r.source).toBe(false);
    expect(from.get("/blog/is-my-small-business-website-hipaa-compliant")).toMatchObject(
      health ? { destination: HEALTH_PATHS[3], permanent: true } : { destination: "/industries", permanent: false },
    );
    expect(redirects.filter((r) => !r.permanent).length).toBe(held.length + (health ? 0 : 1));
  });

  it("keeps to the copy rules, with a space around each link and no broken words", () => {
    for (const p of open) {
      expect(findCopyProblems(`${html[p]} ${meta[p].title} ${meta[p].description}`), p).toEqual([]);
      expect(visibleText(html[p]), p).not.toMatch(/\b(undefined|NaN)\b|\[object|,,|[a-z]\.\.(?!\.)/);
      const main = html[p].slice(html[p].indexOf("<main"), html[p].indexOf("</main>"));
      expect(main, p).not.toMatch(/<\/a>[a-z(]|[a-z.,]<a /i);
      expect(main, p).not.toMatch(/[a-z][.?!][A-Z][a-z]+ /);
    }
  });

  it("gives every page its own title", () => {
    const titles = open.map((p) => meta[p].title).filter(Boolean);
    expect(new Set(titles).size).toBe(titles.length);
  });
});

it("holds both unless the setting is exactly “on”", async () => {
  for (const v of ["", "off", "true", "ON"]) {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_HEALTH_OFFICES", v);
    vi.stubEnv("NEXT_PUBLIC_MORTGAGE_OFFICES", v);
    expect(await import("@/content/compliance/open")).toMatchObject({ HEALTH: false, MORTGAGE: false });
  }
  vi.unstubAllEnvs();
});

it("has a social image for each setting", () => {
  for (const f of ["og-image.png", "og/general.png", "og/tax.png", "og/tax-health.png", "og/tax-mortgage.png"]) expect(existsSync(join("public", f)), f).toBe(true);
});

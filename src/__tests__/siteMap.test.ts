import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Metadata } from "next";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }), usePathname: () => "/software-development" }));

import Software, { metadata as software } from "@/app/software-development/page";
import Ai, { metadata as ai } from "@/app/ai-integration-small-business/page";
import Newsletter, { metadata as newsletter } from "@/app/services/email-marketing/page";
import sitemap from "@/app/sitemap";
import { redirects } from "@/config/redirects";
import { SITE_URL } from "@/config/site";
import { LLMS, LLMS_FULL } from "@/content/compliance/llms";
import { heldPages } from "@/content/compliance/open";
import { findCopyProblems } from "@/content/compliance/copyRules";

const APP = join(process.cwd(), "src/app");

function pageFiles(dir = APP, at = ""): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? pageFiles(join(dir, e.name), `${at}/${e.name}`) : e.name === "page.tsx" ? [at || "/"] : [],
  );
}
const pages = pageFiles().filter((p) => !p.startsWith("/crm"));
const listed = sitemap().map((r) => new URL(r.url).pathname);

/** Open by address, but kept out of search. */
const unlisted = [
  "/ai-integration-small-business", "/report", "/reviews", "/services/email-marketing", "/software-development",
  "/thank-you", "/tools/wisp/call",
];

describe("the sitemap", () => {
  it("lists every page once, except the ones kept out of search or held back", () => {
    expect([...listed].sort()).toEqual(pages.filter((p) => !unlisted.includes(p) && !heldPages.includes(p)).sort());
    expect(pages).toEqual(expect.arrayContaining(unlisted));
  });

  it("matches llms-full.txt, and llms.txt links to nothing else", () => {
    const links = (file: string) =>
      [...file.matchAll(/\]\((https:[^)]+)\)/g)].map((m) => m[1].replace(SITE_URL, ""));
    expect(links(LLMS_FULL).sort()).toEqual(listed.filter((p) => p !== "/").sort());
    expect(links(LLMS).filter((p) => !listed.includes(p) && p !== "/llms-full.txt")).toEqual([]);
  });
});

describe("addresses that moved", () => {
  const sources = redirects.map((r) => r.source);

  it("each go straight to a page that exists", () => {
    expect(new Set(sources).size).toBe(sources.length);
    for (const { source, destination } of redirects) {
      const to = destination.split("#")[0] || "/";
      expect(pages, `${source} to ${destination}`).toContain(to);
      expect(sources, `${source} to ${destination}`).not.toContain(to);
    }
  });

  it("have no page file left behind, unless the page is held back for now", () => {
    for (const s of sources.filter((s) => !heldPages.includes(s))) expect(existsSync(join(APP, s, "page.tsx")), s).toBe(false);
  });
});

describe.each([
  ["/software-development", Software, software],
  ["/ai-integration-small-business", Ai, ai],
  ["/services/email-marketing", Newsletter, newsletter],
] as [string, ComponentType, Metadata][])("%s, open by address only", (path, Page, metadata) => {
  const html = renderToStaticMarkup(createElement(Page));

  it("is kept out of search and keeps to the copy rules", () => {
    expect(metadata.robots).toMatchObject({ index: false });
    expect(metadata.alternates?.canonical).toBe(`${SITE_URL}${path}`);
    expect(findCopyProblems(`${html}<p>${metadata.title} ${metadata.description}</p>`)).toEqual([]);
    expect(html.match(/<h1/g)).toHaveLength(1);
  });

  it("shows no quote, rating or result", () => {
    expect(html).not.toMatch(/<blockquote|ratingValue|testimonial|case stud/i);
    expect(html.slice(html.indexOf("<main"), html.indexOf("</main>"))).not.toMatch(/<\/a>[a-z]|[a-z]<a |\d\s?%/i);
  });
});

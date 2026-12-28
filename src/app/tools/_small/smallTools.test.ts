import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/Nav", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

import Count, { metadata as count } from "../5000-client-count/page";
import Setup, { metadata as setup } from "../fix-my-setup/page";
import Letter, { metadata as letter } from "../vendor-security-letter/page";
import Tools from "../page";
import { bringBoth } from "../wisp-builder/TaxPlanBuilder";
import { taxContent as c } from "@/content/builder/tax";
import { LLMS, LLMS_FULL } from "@/content/compliance/llms";
import { findCopyProblems, unpostedPrices, visibleText } from "@/content/compliance/copyRules";
import { EMPTY, fillIn } from "@/lib/plan-builder/answers";
import { fromCarry, parseCarry } from "@/lib/wisp/carry";
import { COUNT_ROWS, SIDES, countUp, readCount } from "@/lib/wisp/count";

const read = (html: string) => visibleText(html).replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ");
const pages = [["/tools/5000-client-count", Count, count], ["/tools/vendor-security-letter", Letter, letter], ["/tools/fix-my-setup", Setup, setup]] as const;
const htmlOf = (P: () => React.ReactNode) => renderToStaticMarkup(createElement(P));

describe.each(pages)("%s", (path, Page, metadata) => {
  const html = htmlOf(Page);
  const text = read(html);

  it("follows the copy rules", () => {
    const all = `${html} ${metadata.title} ${metadata.description}`;
    expect(findCopyProblems(all)).toEqual([]);
    expect(unpostedPrices(all)).toEqual([]);
    expect(text).not.toMatch(/%|\bpercent\b|\$\d|PTIN/);
    expect(text).not.toMatch(/HIPAA|\bpatients?\b|\bdental|\bmortgage|\bmedical|\bhealth\b/i);
  });

  it("has one h1, no skipped heading, its own address, and links to it", () => {
    const levels = [...html.matchAll(/<h([1-6])/g)].map((m) => Number(m[1]));
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    levels.forEach((l, i) => i && expect(l - levels[i - 1]).toBeLessThanOrEqual(1));
    expect(metadata.alternates?.canonical).toBe(`https://copperbaytech.com${path}`);
    expect(htmlOf(Tools)).toContain(`href="${path}"`);
    for (const t of [LLMS, LLMS_FULL]) expect(t).toContain(`${path})`);
    expect(html).toContain('href="/tools/wisp-builder"');
  });

  it("makes no claim in its data that isn't on the page", () => {
    const data = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => m[1]).join();
    expect(data).not.toMatch(/Rating|Review|offers|price/);
    for (const [, name] of data.matchAll(/"@type":"Question","name":"([^"]+)"/g)) expect(text).toContain(name);
  });
});

describe("without a script", () => {
  it("every program's steps are on the setup page", () => {
    const text = read(htmlOf(Setup));
    for (const s of c.setups) for (const n of s.notes) for (const line of [n.title, ...(n.steps ?? []), n.note, n.ask]) if (line) expect(text, s.name).toContain(line);
  });
  it("every result is on the count page, and every question on the letter page", () => {
    const t = read(htmlOf(Count));
    for (const x of [...COUNT_ROWS.flatMap((r) => [r.label, r.help]), ...Object.values(SIDES).flatMap((s) => [s.title, s.body]), ...c.optionalParts.map((o) => o.skip)]) expect(t).toContain(x);
    const l = read(htmlOf(Letter));
    for (const q of [...Object.values(c.folder.letter.asks), ...c.folder.letter.kinds.flatMap((k) => k.more)]) expect(l).toContain(q);
  });
});

describe("the count", () => {
  it("knows which side of 5,000 it's on", () => {
    expect(countUp({})).toBeNull();
    expect(countUp({ now: "0" })).toBeNull();
    expect(countUp({ now: "about 400" })).toBeNull();
    expect(countUp({ now: "500", past: "340", spouse: "390", dependent: "610" })).toEqual({ clients: 840, everyone: 1840, side: "under" });
    expect(countUp({ now: "4,999" })?.side).toBe("under");
    expect(countUp({ now: "5,000" })?.side).toBe("over");
    expect(countUp({ now: "4,000", dependent: "1,000" })?.side).toBe("between");
    expect(readCount("1.5")).toBeNull();
    expect(readCount("-3")).toBeNull();
  });
});

describe("what goes along to the builder", () => {
  it("lets through only what we know", () => {
    for (const junk of [null, "", "{", "5", "null", '{"from":"x"}']) expect(parseCarry(junk)).toBeNull();
    expect(parseCarry(JSON.stringify({ from: "count", under: "maybe", number: 1.5, setups: ["drake", "x"], company: { id: "nope" }, evil: 1 }))).toEqual({ from: "count", setups: ["drake"] });
  });
  it("fills the answers and claims nothing", () => {
    const a = fromCarry({ from: "setup", setups: ["drake", "google", "mac", "onedrive", "iphone"] }, "2026-12-28").add(EMPTY);
    expect(a.companies.map((r) => [r.id, r.name])).toEqual([["software", "Drake Tax"], ["email", "Gmail or Google Workspace"], ["cloud", "OneDrive or SharePoint"]]);
    expect(a.uses).toEqual(["mac", "iphone"]);
    expect(a.places.map((p) => p.id)).toEqual(["cloud", "phone"]);
    expect(a.records).toEqual({});
    expect(fillIn(c, a, "2026-12-28").companies.find((r) => r.id === "cloud")?.name).toBe("OneDrive or SharePoint");
    const n = fromCarry({ from: "count", under: "yes", number: 1840 }, "2026-12-28").add(EMPTY);
    expect(n.count).toEqual({ under: "yes", number: "1,840", date: "2026-12-28" });
    expect(bringBoth(null, null)).toBeNull();
  });
});

it("the small tools send nothing", () => {
  const dir = join(__dirname, "..");
  for (const d of ["_small", "5000-client-count", "vendor-security-letter", "fix-my-setup"]) for (const f of readdirSync(join(dir, d)).filter((x) => !x.includes(".test."))) {
    expect(readFileSync(join(dir, d, f), "utf8"), f).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|document\.cookie|console\.|track\(/);
  }
});

import { describe, expect, it } from "vitest";
import { guideBySlug } from "@/app/blog/_guides/library";
import { taxContent as c } from "@/content/builder/tax";
import { SAMPLE_DAY, taxSample } from "@/content/builder/taxSample";
import { findCopyProblems, unpostedPrices } from "@/content/compliance/copyRules";
import { EMPTY, fillIn, openItems } from "./answers";
import { planToDocx } from "./docx";
import { readAnswers } from "./file";
import { buildFolder, letterText } from "./folder";
import { buildList, planText } from "./plan";
import { fixesFor, fixesIn, kindsToAsk, setupsOf } from "./setups";
import { checklistLine, filesLine, officeLine } from "./shape";
import type { Answers } from "./types";
import { plain } from "./words";
import { crc32, makeZip } from "./zip";

const DAY = "2026-12-28";
const company = (id: string, name = "") => ({ id, name, second: "" as const, promise: "" as const });
const place = (id: string) => ({ id, name: "", who: "" });
const solo = fillIn(c, { ...EMPTY, office: { ...EMPTY.office, size: "solo", lead: "Dana Example" }, places: [place("cloud")], companies: [company("software", "ProSeries"), company("email", "Gmail or Google Workspace")] }, DAY);
const cases: [string, Answers][] = [["nothing", fillIn(c, EMPTY, DAY)], ["alone", solo], ["the sample", taxSample]];
const texts = (a: Answers) => buildFolder(c, a, DAY).map((f) => [f.name, plain(planText(f.doc))] as const);

describe("the setup steps", () => {
  it("give steps only with the maker's own page and a day, and say what to ask when there are none", () => {
    const hosts = /^https:\/\/(support\.google\.com|knowledge\.workspace\.google\.com|(support|learn)\.microsoft\.com|help\.(yahoo|aol|dropbox)\.com|support\.apple\.com|kb\.drakesoftware\.com|accountants\.intuit\.com|www\.thomsonreuters\.com|(www|support)\.taxact\.com)\//;
    for (const s of c.setups) for (const n of s.notes) {
      const at = `${s.name}: ${n.title}`;
      expect(n.read, at).toMatch(/^December \d+, 2026$/);
      expect(!!n.steps || !!n.ask || !!n.note, at).toBe(true);
      if (n.steps) expect(n.maker, at).toBeTruthy();
      if (!n.steps && !n.maker) expect(n.ask, at).toBeTruthy();
      if (n.maker) expect(n.maker.href, at).toMatch(hosts);
      if (n.guide) expect(guideBySlug(n.guide.slug)?.title, at).toBe(n.guide.title);
      expect(c.safeguards.map((g) => g.id), at).toContain(n.for);
    }
  });

  it("cover every name on the quick path", () => {
    for (const b of c.brands) for (const name of b.names) expect(c.setups.map((s) => s.name)).toContain(name);
  });

  it("fit what was picked, and nothing else", () => {
    expect(setupsOf(c, solo).map((s) => s.id)).toEqual(["google", "proseries"]);
    expect(fixesFor(c, solo, "second_step").map((f) => f.setup.id)).toEqual(["google", "google", "proseries"]);
    expect(fixesFor(c, EMPTY, "second_step")).toEqual([]);
    // One sign-in, one set of steps.
    const both = c.setups.filter((s) => ["google", "googledrive"].includes(s.id));
    const titles = fixesIn(c, both).map((f) => f.note.title);
    expect(new Set(titles).size).toBe(titles.length);
    expect(kindsToAsk(c, solo, "second_step")).toEqual(["storage"]);
    expect(kindsToAsk(c, solo, "encryption")).toEqual(["computer"]);
    expect(kindsToAsk(c, solo, "training")).toEqual([]);
  });

  it("are kept in a saved file, by known ids only", () => {
    expect(readAnswers(c, { uses: ["mac", "toaster"] }).uses).toEqual(["mac"]);
  });

  it("go on the list after the first page", () => {
    const list = plain(planText(buildList(c, solo, DAY)));
    expect(list.indexOf("From the File menu, select “Client File Maintenance,”")).toBeGreaterThan(list.indexOf("Finish by"));
    expect(plain(planText(buildList(c, fillIn(c, EMPTY, DAY), DAY)))).not.toContain("Steps for the programs");
  });
});

describe("the full folder", () => {
  it("has the right papers, and leaves staff rules out for one person", () => {
    const names = (a: Answers) => buildFolder(c, a, DAY).map((f) => f.name);
    expect(names(taxSample)).toEqual(["written-security-plan", "not-yet-list", "staff-rules-and-sign-off", "letters-to-outside-companies", "training-record", "monthly-check-log", "equipment-list"]);
    expect(names(solo)).not.toContain("staff-rules-and-sign-off");
  });

  it("is filled from the answers, with marked blanks for the rest", () => {
    const get = (a: Answers, name: string) => texts(a).find(([n]) => n === name)![1];
    expect(get(solo, "letters-to-outside-companies")).toContain("To: Intuit, maker of ProSeries");
    expect(get(solo, "letters-to-outside-companies")).toContain("To: Google\n");
    expect(get(solo, "monthly-check-log")).toContain("Does ProSeries show any activity");
    expect(get(cases[0][1], "staff-rules-and-sign-off")).toContain("[phone]");
    expect(get(taxSample, "staff-rules-and-sign-off")).toContain(taxSample.office.lead);
    for (const p of taxSample.people) expect(get(taxSample, "training-record")).toContain(p.name);
    for (const [name, a] of cases) for (const [file, t] of texts(a)) {
      expect(t, `${name} ${file}`).not.toMatch(/undefined|\{\w|«|»|\[\]/);
      // Nothing outside the plan and the list may say a thing is done.
      if (!/plan|list$/.test(file)) expect(t, `${name} ${file}`).not.toMatch(/\bIn place\b/);
    }
  });

  it("never says we when someone works alone, outside the maker's wording", () => {
    for (const [file, t] of texts(solo)) if (file !== "not-yet-list" && file !== "written-security-plan") expect(t.match(/.{0,40}\b(we|our|us)\b.{0,40}/gi) ?? [], file).toEqual([]);
  });

  it("follows the copy rules", () => {
    const all = cases.flatMap(([, a]) => texts(a).map(([, t]) => t)).join("\n");
    expect(findCopyProblems(all)).toEqual([]);
    expect(unpostedPrices(all)).toEqual([]);
    expect(all).not.toMatch(/%|\bPTIN\b|\$\d|\bpercent\b/);
    expect(all).not.toMatch(/HIPAA|\bpatients?\b|\bdental|\bmortgage|\bmedical|\bhealth\b/i);
  });

  it("still makes sense when one person writes", () => {
    const t = letterText(c, { kind: "software", company: "Example Co", office: "", from: "", date: "", solo: true });
    expect(t).toContain("wording I could add");
    expect(t).not.toMatch(/\b(we|our|us)\b/i);
  });

  it("claims no training, check or agreement that nobody has signed for", () => {
    for (const [name, a] of cases) {
      const get = (file: string) => texts(a).find(([n]) => n === file)?.[1] ?? "";
      expect(get("training-record"), name).not.toMatch(/I trained|was covered\n|we trained/i);
      expect(get("training-record"), name).toContain("Topics to cover");
      expect(get("letters-to-outside-companies"), name).toContain("This letter only asks questions.");
      expect(get("letters-to-outside-companies"), name).not.toMatch(/\bmust\b|\bboth sign\b|we agree/i);
      expect(get("staff-rules-and-sign-off"), name).not.toMatch(/\bfired?\b|disciplin|terminat|condition of/i);
    }
    // Every line of the check log asks. None says it was found that way.
    for (const r of c.folder.log.rows) for (const w of [r.what].flatMap((x) => (typeof x === "string" ? [x] : [x.staff, x.solo]))) expect(w).toMatch(/^(Do|Does|Is|Are|Did)\b.*\?/);
  });

  it("asks for a company's name, not the name of an email", () => {
    const all = cases.flatMap(([, a]) => texts(a).map(([, t]) => t)).join("\n");
    expect(all).not.toMatch(/\[name of your (email|cloud storage|client portal|online backup)\]/);
  });

  it("doesn't say we read a page that wouldn't open", () => {
    const notes = c.setups.flatMap((s) => s.notes);
    for (const n of notes.filter((x) => /wouldn't open/.test(x.note ?? "") && x.maker)) expect(n.unread, n.title).toBe(true);
    for (const n of notes.filter((x) => x.unread)) expect(n.steps, n.title).toBeUndefined();
  });

  it("asks a shredding company nothing about logins", () => {
    const ask = (kind: string) => letterText(c, { kind, company: "Example Co", office: "", from: "", date: "" });
    expect(ask("shred")).not.toMatch(/second step/);
    expect(ask("shred")).toContain("dated receipt");
    for (const k of c.companies) expect(ask(k.id)).toContain("314.4(f)");
    expect(c.folder.letter.kinds.map((k) => k.id).sort()).toEqual(c.companies.map((k) => k.id).sort());
  });
});

describe("the zip", () => {
  it("holds Word files that open", async () => {
    expect(crc32(new TextEncoder().encode("123456789"))).toBe(0xcbf43926);
    const files = await Promise.all(buildFolder(c, solo, DAY).map(async (f) => ({ name: `${f.name}.docx`, data: new Uint8Array(await (await planToDocx(f.doc)).arrayBuffer()) })));
    const zip = Buffer.from(makeZip(files, new Date(2026, 11, 28, 9, 30)));
    const end = zip.length - 22;
    expect(zip.readUInt32LE(end)).toBe(0x06054b50);
    expect(zip.readUInt16LE(end + 10)).toBe(files.length);
    let at = zip.readUInt32LE(end + 16);
    for (const f of files) {
      expect(zip.readUInt32LE(at)).toBe(0x02014b50);
      const name = zip.toString("utf8", at + 46, at + 46 + zip.readUInt16LE(at + 28));
      expect(name).toBe(f.name);
      const local = zip.readUInt32LE(at + 42);
      const from = local + 30 + zip.readUInt16LE(local + 26);
      const inner = zip.subarray(from, from + zip.readUInt32LE(at + 20));
      expect(crc32(inner)).toBe(zip.readUInt32LE(at + 16));
      expect(inner.subarray(0, 2).toString()).toBe("PK");
      at += 46 + zip.readUInt16LE(at + 28);
    }
  });
});

describe("the line under each quick screen", () => {
  it("says what changed, and claims nothing that wasn't ticked", () => {
    expect(officeLine(c, EMPTY)).toBe("");
    expect(filesLine(c, EMPTY)).toBe("");
    expect(officeLine(c, { ...solo, count: { under: "yes", number: "", date: "" } })).toMatch(/one person.*optional.*Dana Example/);
    expect(filesLine(c, solo)).toContain("ProSeries and Gmail or Google Workspace are on your list");
    expect(checklistLine(c, solo, DAY)).toMatch(/^Nothing says “In place” yet/);
    const one = { ...solo, records: { training: { answer: "yes" as const, note: "", who: "", date: "", checked: "", proof: "" } } };
    expect(checklistLine(c, one, DAY)).toBe(`1 rule says “In place.” ${openItems(c, one, DAY).length} things are on your “not yet” list, with a first step and a date.`);
    expect(findCopyProblems([officeLine(c, taxSample), filesLine(c, taxSample), checklistLine(c, taxSample, SAMPLE_DAY)].join(" "))).toEqual([]);
  });
});

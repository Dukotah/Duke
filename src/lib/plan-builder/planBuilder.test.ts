import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { inflateRawSync } from "node:zlib";
import { Packer } from "docx";
import { describe, expect, it } from "vitest";
import { guideBySlug } from "@/app/blog/_guides/library";
import { findCopyProblems, unpostedPrices } from "@/content/compliance/copyRules";
import { taxContent as c } from "@/content/builder/tax";
import { SAMPLE_DAY, taxSample } from "@/content/builder/taxSample";
import { EMPTY, fillIn, looksPrivate, needOf, openItems, settle, sizeOf, standing, worthLosing } from "./answers";
import { planDocument } from "./docx";
import { FILE_VERSION, MAX_FILE, OPEN_PROBLEMS, openFile, readAnswers, saveFile } from "./file";
import { buildCalendar } from "./ics";
import { STATUS_WORDS, blankLabels, buildList, buildPlan, planText } from "./plan";
import { createPlanStore } from "./store";
import { PARTS, type Answers, type Pace, type Status } from "./types";
import { isDay, plain, say } from "./words";

const DAY = "2026-12-28";

/** The files in a zip, read from its own table of contents. */
function unzip(zip: Buffer): Record<string, string> {
  const files: Record<string, string> = {};
  const end = zip.lastIndexOf(Buffer.from("PK\x05\x06", "latin1"));
  let at = zip.readUInt32LE(end + 16);
  for (let n = zip.readUInt16LE(end + 10); n > 0; n--) {
    const [size, nameLength, extra, comment] = [zip.readUInt32LE(at + 20), zip.readUInt16LE(at + 28), zip.readUInt16LE(at + 30), zip.readUInt16LE(at + 32)];
    const local = zip.readUInt32LE(at + 42);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const data = zip.subarray(start, start + size);
    files[zip.toString("utf8", at + 46, at + 46 + nameLength)] = (zip.readUInt16LE(at + 10) === 8 ? inflateRawSync(data) : data).toString("utf8");
    at += 46 + nameLength + extra + comment;
  }
  return files;
}

const every = (answer: Status, over: Partial<Answers> = {}): Answers => ({
  ...EMPTY,
  records: Object.fromEntries(c.safeguards.map((g) => [g.id, { answer, note: "", who: "", date: "", checked: "", proof: "" }])),
  ...over,
});
const office = (patch: Partial<Answers["office"]>) => ({ ...EMPTY.office, ...patch });
const count = (under: "yes" | "no" | "unsure" | "", number = "") => ({ under, number, date: "" });
const text = (a: Answers) => plain(planText(buildPlan(c, a, DAY)));
/** What the plan says about one safeguard today. */
const todayOf = (a: Answers, title: string) => {
  const rules = buildPlan(c, a, DAY).blocks.find((b) => b.kind === "table" && b.name === "Our rules");
  return (rules?.kind === "table" && rules.rows.find((r) => r[0].startsWith(`${title}\n`))?.[1]) || "";
};
const solo = every("unsure", { office: office({ size: "solo", lead: "Dana Example", name: "Example Tax" }) });
const cases: [string, Answers][] = [
  ["nothing answered", EMPTY],
  ["the sample", taxSample],
  ["alone, don't know", solo],
  ["alone, all yes", every("yes", { office: office({ size: "solo" }), count: count("yes", "300") })],
  ["staff, all not yet, over the line", every("no", { office: office({ size: "mid", outside: "yes" }), count: count("no", "6,000") })],
];

describe("what the plan says is done", () => {
  it("says a safeguard is in place only after a Yes", () => {
    for (const answer of ["partly", "no", "unsure"] as const) {
      const t = planText(buildPlan(c, every(answer), DAY));
      for (const g of c.safeguards) expect(t).not.toContain(say(g.yes, false));
      expect(t).not.toMatch(/\bIn place\. /);
      const open = openItems(c, every(answer), DAY).map((i) => i.id);
      for (const g of c.safeguards) expect(open).toContain(g.id);
    }
    const none = planText(buildPlan(c, EMPTY, DAY));
    for (const g of c.safeguards) expect(none).not.toContain(say(g.yes, false));
  });

  it("says each answered safeguard's own status", () => {
    const a = every("yes");
    for (const g of c.safeguards) {
      const mixed = { ...a, records: { ...a.records, [g.id]: { ...a.records[g.id], answer: "unsure" as const } } };
      expect(todayOf(mixed, g.title)).toMatch(new RegExp(`^${STATUS_WORDS.unsure}\nPart 5, number \\d+$`));
      expect(openItems(c, mixed, DAY).map((i) => i.id)).toContain(g.id);
      expect(todayOf(a, g.title)).toContain(say(g.yes, false));
    }
  });

  it("holds a Yes back when the visitor's own lists disagree", () => {
    const a = every("yes", { devices: [{ id: "laptop", name: "", encrypted: "no" }] });
    expect(standing(c, a, "encryption")).toBe("partly");
    expect(todayOf(a, "Encryption where files are kept")).toMatch(new RegExp(`^${STATUS_WORDS.partly}\n`));
  });

  it("doesn't turn a target date into a check that happened", () => {
    const a = every("yes");
    a.records.second_step = { ...a.records.second_step, date: "2027-02-01" };
    expect(todayOf(a, "A second step at login")).not.toContain("Last checked");
    a.records.second_step = { ...a.records.second_step, checked: "2027-02-01" };
    expect(todayOf(a, "A second step at login")).not.toContain("Last checked");
  });

  it("words every rule as something the office must do, not something done", () => {
    for (const g of c.safeguards) {
      expect(say(g.rule[0], false), g.id).toMatch(/\bmust\b/);
      expect(say(g.rule[0], true), g.id).toMatch(/\bmust\b/);
    }
  });

  it("gives no score and no claim about the law", () => {
    for (const [, a] of cases) expect(text(a)).not.toMatch(/\bscore|\bpass(ed)? |fail(ed)?\b|meets the (law|rule)|complies|in compliance/i);
  });

  it("always says it is a draft and not legal advice", () => {
    for (const [, a] of cases) expect(text(a)).toMatch(/This is a draft[\s\S]*isn't legal advice[\s\S]*Not legal advice/);
  });
});

describe("the 5,000 line", () => {
  const small = c.safeguards.filter((g) => g.need === "small");
  const needs = (a: Answers) => small.map((g) => needOf(c, a, g).kind);

  it("makes only the exempt parts optional, with the reason", () => {
    const under = { ...EMPTY, count: count("yes", "300") };
    expect(small.map((g) => g.id)).toEqual(["outside_testing", "yearly_report"]);
    expect(needs(under)).toEqual(["optional", "optional"]);
    const need = needOf(c, under, small[0]);
    expect(need.kind === "optional" && need.reason).toMatch(/fewer than 5,000.*314\.6/);
    expect(openItems(c, under, DAY).map((i) => i.id)).not.toContain("outside_testing");
    expect(text(under)).toContain("a full written incident plan is optional");
  });

  it("requires everything at 5,000, when unsure, when blank and when the number disagrees", () => {
    for (const n of [count("no", "5,000"), count("unsure"), count(""), count("yes", "5,000"), count("yes", "7200")]) {
      const a = { ...EMPTY, count: n };
      expect(needs(a)).toEqual(["required", "required"]);
      expect(sizeOf(c, a)).not.toBe("under");
      expect(openItems(c, a, DAY).map((i) => i.id)).toEqual(expect.arrayContaining(["outside_testing", "yearly_report"]));
    }
    expect(sizeOf(c, { ...EMPTY, count: count("yes", "4,999") })).toBe("under");
  });
});

describe("blanks and wording", () => {
  it("prints blanks for what wasn't answered, and makes nothing up", () => {
    const t = text(EMPTY);
    for (const b of ["[office name]", "[name of the person in charge]", "[every place client information is kept]", "[attorney: name and phone]"]) expect(t).toContain(b);
    expect(t).not.toMatch(/undefined|null|NaN|\{|\}/);
  });

  it("fills every place in every case", () => {
    for (const [name, a] of cases) expect(`${text(a)}${plain(planText(buildList(c, a, DAY)))}`, name).not.toMatch(/undefined|null|NaN|\{|\}|⟦/);
  });

  it("speaks as one person for someone who works alone", () => {
    for (const [name, a] of cases.filter(([, x]) => x.office.size === "solo")) {
      const t = text(a);
      expect(t.match(/.{0,40}\b(we|our|ours|us)\b.{0,40}/gi) ?? [], name).toEqual([]);
      expect(t).not.toMatch(/training sign-in|everyone who works|nobody else talks/i);
    }
  });

  it("speaks as an office when there are staff", () => {
    expect(text(taxSample)).toContain("Our rule | Today");
    expect(text(taxSample)).toContain("Training sign-in, to copy");
  });

  it("follows the copy rules", () => {
    const all = JSON.stringify(c) + cases.map(([, a]) => text(a) + planText(buildList(c, a, DAY))).join("\n");
    expect(findCopyProblems(all)).toEqual([]);
    expect(unpostedPrices(all)).toEqual([]);
    expect(all).not.toMatch(/%|\bPTIN\b|\$\d|\bpercent\b/);
    expect(all).not.toMatch(/HIPAA|\bpatients?\b|\bdental|\bmortgage|\bmedical|\bhealth\b/i);
  });

  it("names guides that exist, by their real titles", () => {
    const guides = [...c.safeguards.map((g) => g.guide), ...Object.values(c.setup).map((s) => s.guide)].filter((g) => !!g);
    expect(guides.length).toBeGreaterThan(8);
    for (const g of guides) expect(guideBySlug(g.slug)?.title, g.slug).toBe(g.title);
  });

  it("offers our help on few items", () => {
    expect(c.safeguards.filter((g) => g.hard).map((g) => g.id)).toEqual(["encryption", "backups", "monitoring"]);
  });

  it("nudges people who type something private", () => {
    expect(looksPrivate("123-45-6789")).toMatch(/Social Security/);
    expect(looksPrivate("4111 1111 1111 1111")).toMatch(/card/);
    expect(looksPrivate("password: hunter2")).toMatch(/password/);
    for (const ok of ["(707) 555-0100", "2027-01-15", "A password manager", "1,250"]) expect(looksPrivate(ok)).toBeNull();
  });
});

describe("dates", () => {
  it("suggests weekdays only, in order, and leaves the visitor's own dates alone", () => {
    const last: string[] = [];
    for (const pace of ["fast", "", "slow"] as (Pace | "")[]) {
      const a = every("unsure", { pace, from: DAY });
      a.records.second_step = { ...a.records.second_step, date: "2027-01-02" };
      const items = openItems(c, a, "2027-06-01");
      expect(items.find((i) => i.id === "second_step")).toMatchObject({ date: "2027-01-02", suggested: false });
      const dates = items.filter((i) => i.suggested).map((i) => i.date);
      expect(dates).toHaveLength(items.length - 1);
      expect(dates.every((d) => isDay(d) && d > DAY && !d.endsWith("-01-01") && ![0, 6].includes(new Date(`${d}T00:00:00Z`).getUTCDay()))).toBe(true);
      expect([...dates].sort()).toEqual(dates);
      last.push(dates[dates.length - 1]);
    }
    expect([...last].sort()).toEqual(last);
    expect(new Set(last).size).toBe(3);
  });

  it("makes a valid calendar", () => {
    const ics = buildCalendar(c, { ...taxSample, office: { ...taxSample.office, name: "A, B; C" } }, new Date("2026-12-28T12:00:00Z"))!;
    expect(ics.startsWith("BEGIN:VCALENDAR\r\nVERSION:2.0\r\n")).toBe(true);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
    expect(ics.replace(/\r\n/g, "")).not.toMatch(/[\r\n]/);
    for (const line of ics.split("\r\n")) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    const n = (re: RegExp) => ics.match(re)?.length ?? 0;
    expect(n(/BEGIN:VEVENT/g)).toBe(openItems(c, taxSample, DAY).length + 1);
    expect(n(/BEGIN:VEVENT/g)).toBe(n(/END:VEVENT/g));
    const uids = [...ics.matchAll(/^UID:(.*)$/gm)].map((m) => m[1]);
    expect(new Set(uids).size).toBe(uids.length);
    expect(ics).toMatch(/DTSTART;VALUE=DATE:20271228\r\nDTEND;VALUE=DATE:20271229\r\nRRULE:FREQ=YEARLY/);
  });
});

describe("the Word file", () => {
  it("is a real document with the plan's words, headings and tables", async () => {
    for (const [name, a] of cases) {
      const plan = buildPlan(c, a, DAY);
      const files = unzip(await Packer.toBuffer(planDocument(plan)));
      expect(Object.keys(files)).toEqual(expect.arrayContaining(["[Content_Types].xml", "word/document.xml", "word/styles.xml", "word/numbering.xml"]));
      const xml = files["word/document.xml"];
      expect(xml).toContain('w:pStyle w:val="Title"');
      expect(xml.match(/w:pStyle w:val="Heading1"/g)!.length).toBeGreaterThanOrEqual(PARTS.length + 4);
      expect(xml.match(/<w:tbl>/g)!.length).toBe(plan.blocks.filter((b) => b.kind === "table" || b.kind === "facts").length);
      const words = xml.replace(/<\/w:p>/g, "\n").replace(/<[^>]+>/g, "").replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
      for (const b of plan.blocks) {
        const lines = b.kind === "table" ? b.rows.flat() : b.kind === "facts" ? b.rows.flat() : b.kind === "list" ? b.items : b.kind === "links" ? b.items.map((l) => l.label) : b.kind === "pageBreak" ? [] : [b.text];
        for (const l of lines.flatMap((x) => x.split("\n"))) expect(words, name).toContain(plain(l));
      }
    }
  });
});

describe("the quick path", () => {
  const quick: Answers = {
    ...EMPTY,
    office: office({ size: "solo" }),
    count: count("yes"),
    places: ["tax_online", "portal", "phone"].map((id) => ({ id, name: "", who: "" })),
    companies: [{ id: "software", name: "Example Software", second: "", promise: "" }],
  };

  it("never guesses that a safeguard is in place", () => {
    for (const a of [EMPTY, quick]) {
      const full = fillIn(c, a, DAY);
      expect(full.records).toEqual({});
      expect(planText(buildPlan(c, full, DAY))).not.toMatch(/\bIn place\. |\bYes\b/);
      for (const g of c.safeguards.filter((x) => needOf(c, full, x).kind === "required")) expect(openItems(c, full, DAY).map((i) => i.id)).toContain(g.id);
    }
  });

  it("fills in only what is empty, and says what it guessed", () => {
    const full = fillIn(c, quick, DAY);
    expect(full.companies.map((r) => r.id)).toEqual(["software", "portal"]);
    expect(full.devices.map((d) => d.id)).toContain("phone");
    expect(full.assumed).toEqual(expect.arrayContaining(["kinds", "devices", "cadence", "review", "risk:trick"]));
    expect(text(full)).toContain("Check these guesses");
    expect(fillIn(c, full, "2027-03-01")).toEqual(full);
    const own = fillIn(c, taxSample, DAY);
    expect({ ...own, from: "" }).toEqual(taxSample);
    expect(own.assumed).toEqual([]);
  });

  it("follows the places when they change", () => {
    const full = fillIn(c, quick, DAY);
    const less = fillIn(c, { ...full, places: full.places.filter((p) => p.id === "tax_online") }, DAY);
    expect(less.companies.map((r) => r.id)).toEqual(["software"]);
    expect(less.devices.map((d) => d.id)).not.toContain("phone");
  });

  it("stops calling it a guess once the visitor changes it", () => {
    const full = fillIn(c, quick, DAY);
    const after = settle(full, { ...full, kinds: ["ssn"] });
    expect(after.assumed).not.toContain("kinds");
    expect(after.assumed).toContain("devices");
  });

  it("lists every blank on the first page, and few of them", () => {
    for (const a of [quick, EMPTY]) {
      const plan = buildPlan(c, fillIn(c, a, DAY), DAY);
      const at = plan.blocks.findIndex((b) => b.kind === "heading" && b.text === "Finish these blanks");
      const list = plan.blocks[at + 1];
      const first = (list.kind === "list" ? list.items : []).map((x) => x.toLowerCase());
      const labels = [...new Set(blankLabels(plan.blocks))];
      expect(labels.length).toBeLessThanOrEqual(12);
      for (const l of labels) expect(first.some((x) => x.startsWith(l.toLowerCase())), l).toBe(true);
    }
  });

  it("only asks before leaving when there is something to lose", () => {
    expect(worthLosing(fillIn(c, quick, DAY))).toBe(false);
    expect(worthLosing(every("yes"))).toBe(true);
  });
});

describe("the rule, 16 CFR 314.4", () => {
  it("has every paragraph on the map, and the map is true", () => {
    expect(c.coverage.map((x) => x.rule.replace("314.4", ""))).toEqual([
      "(a)", "(b)", "(b)(1)", "(c)(1)", "(c)(2)", "(c)(3)", "(c)(4)", "(c)(5)", "(c)(6)", "(c)(7)", "(c)(8)", "(d)(1)", "(d)(2)", "(e)", "(f)", "(g)", "(h)", "(i)", "(j)",
    ]);
    // 314.6 exempts these four and no others.
    expect(c.coverage.filter((x) => x.optional).map((x) => x.rule)).toEqual(["314.4(b)(1)", "314.4(d)(2)", "314.4(h)", "314.4(i)"]);
    const used = new Set(c.coverage.flatMap((x) => x.safeguards));
    for (const g of c.safeguards) expect(used.has(g.id), g.id).toBe(g.need !== "advice" || used.has(g.id));
    for (const g of c.safeguards.filter((x) => x.source.label.includes("314.4"))) expect(used.has(g.id), g.id).toBe(true);
  });

  it("covers every required paragraph in a quick plan, even with nothing ticked", () => {
    for (const a of [EMPTY, { ...EMPTY, office: office({ size: "solo" }), count: count("yes") }]) {
      const plan = buildPlan(c, fillIn(c, a, DAY), DAY);
      const all = plain(planText(plan));
      const map = plan.blocks.find((b) => b.kind === "table" && b.name.startsWith("The rule"));
      const rows = map?.kind === "table" ? map.rows : [];
      expect(rows).toHaveLength(c.coverage.length);
      const solo = a.office.size === "solo";
      c.coverage.forEach((x, i) => {
        if (/left out/.test(rows[i][2])) return expect(x.optional).toBe(true);
        for (const p of x.parts) expect(plan.blocks.some((b) => b.kind === "heading" && b.id === p), x.rule).toBe(true);
        for (const id of x.safeguards) if (needOf(c, a, c.safeguards.find((g) => g.id === id)!).kind !== "skip") expect(todayOf(fillIn(c, a, DAY), c.safeguards.find((g) => g.id === id)!.title), x.rule).toBeTruthy();
      });
      // Thinking through the risks is there for everyone, with what we would do about each.
      for (const k of c.risks) expect(all).toContain(say(k.label, solo));
      for (const words of ["Qualified Individual", "500 or more people", "30 days", "next business day"]) expect(all).toContain(words);
    }
  });
});

describe("saving and reopening", () => {
  it("opens a file from the first version", () => {
    // As version 1 wrote it: no guesses, no pace, and records for open items we no longer keep.
    const old = JSON.parse(saveFile(c, taxSample, DAY));
    old.version = 1;
    for (const k of ["assumed", "pace", "from"]) delete old.answers[k];
    old.answers.records.contacts = { answer: "", note: "", who: "", date: "2027-01-11", checked: "", proof: "" };
    expect(openFile(c, JSON.stringify(old))).toEqual({ ok: true, answers: taxSample, savedOn: DAY, leftOut: false });
  });

  it("brings the same answers back", () => {
    const text = saveFile(c, taxSample, SAMPLE_DAY);
    expect(JSON.parse(text)).toMatchObject({ version: FILE_VERSION, trade: "tax" });
    expect(openFile(c, text)).toEqual({ ok: true, answers: taxSample, savedOn: SAMPLE_DAY, leftOut: false });
  });

  it("turns bad files away kindly", () => {
    const good = JSON.parse(saveFile(c, taxSample, DAY));
    const no = (x: unknown) => {
      const r = openFile(c, typeof x === "string" ? x : JSON.stringify(x));
      return r.ok ? "opened" : r.problem;
    };
    for (const x of ["", "hello", "{", "[]", "null", "5", '"x"', {}, { ...good, kind: "other" }, { ...good, version: "1" }, { ...good, version: 0 }, { ...good, answers: null }, { ...good, answers: [] }])
      expect(no(x)).toBe(OPEN_PROBLEMS.notOurs);
    expect(no({ ...good, version: FILE_VERSION + 1 })).toBe(OPEN_PROBLEMS.newer);
    expect(no({ ...good, trade: "other" })).toBe(OPEN_PROBLEMS.trade);
    expect(no("x".repeat(MAX_FILE + 1))).toBe(OPEN_PROBLEMS.big);
  });

  it("keeps only answers it knows, and cuts what is too long", () => {
    const raw = {
      ...taxSample,
      office: { ...taxSample.office, size: "huge", name: "x".repeat(5000), extra: 1 },
      kinds: ["ssn", "made-up", 7],
      places: Array.from({ length: 500 }, (_, i) => ({ id: `own-${i + 1}`, name: "⟦fake⟧\u0000", who: {} })),
      records: { second_step: { answer: "done", date: "2027-02-31" }, __proto__: { answer: "yes" }, nothing: { answer: "yes" } },
      review: "tomorrow",
      evil: "<script>",
    };
    const a = readAnswers(c, JSON.parse(JSON.stringify(raw)));
    expect(a.office.size).toBe("");
    expect(a.office.name.length).toBeLessThanOrEqual(300);
    expect(a.kinds).toEqual(["ssn"]);
    expect(a.places.length).toBeLessThanOrEqual(40);
    expect(a.places[0].name.trim()).toBe("fake");
    expect(a.records.second_step).toBeUndefined();
    expect(a.records.nothing).toBeUndefined();
    expect(a.review).toBe("");
    expect(JSON.stringify(a)).not.toContain("script");
    for (const junk of [null, 5, "x", [], { office: 5, people: {}, records: [], incident: null }]) expect(() => text(readAnswers(c, junk))).not.toThrow();
  });
});

describe("the draft on this device", () => {
  const fake = () => {
    const m = new Map<string, string>();
    return { m, s: { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) } };
  };

  it("keeps nothing until asked, and erases it all", () => {
    const { m, s } = fake();
    const store = createPlanStore(c, () => s);
    store.start(taxSample);
    store.change((a) => ({ ...a, keptAt: "x" }));
    expect(m.size).toBe(0);
    expect(store.get().unsaved).toBe(true);
    expect(store.keep(true)).toBe(true);
    expect(m.size).toBe(1);
    const later = createPlanStore(c, () => s);
    expect(later.get().found).toBe(true);
    expect(later.resume()).toBe(true);
    expect(later.get().answers.keptAt).toBe("x");
    later.erase();
    expect(m.size).toBe(0);
    expect(later.get().answers).toEqual(EMPTY);
  });

  it("says so when the browser won't keep it", () => {
    const store = createPlanStore(c, () => { throw new Error("blocked"); });
    store.start(taxSample);
    expect(store.keep(true)).toBe(false);
    expect(store.get().keeping).toBe(false);
  });
});

describe("the program", () => {
  const dirs = [__dirname, join(__dirname, "../../components/plan-builder")];
  const files = dirs.flatMap((d) => readdirSync(d).filter((f) => !f.includes(".test.")).map((f) => [f, readFileSync(join(d, f), "utf8")] as const));

  it("doesn't mention the trade", () => {
    for (const [f, code] of files) expect(code.replace(/^import .*$/gm, ""), f).not.toMatch(/\btax|\bIRS\b|\bFTC\b/i);
  });

  it("sends nothing but two plain events", () => {
    for (const [f, code] of files) {
      expect(code, f).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|sessionStorage|document\.cookie|console\./);
      for (const call of code.match(/\btrack\([^)]*\)/g) ?? []) expect(call).toMatch(/^track\((OPENED|DOWNLOADED)\)$/);
    }
  });
});

// The papers that go with the plan, filled from the same answers. Nothing here
// says a thing is done: what an office checks, signs and finds is left to write in.

import { isSolo, needOf } from "./answers";
import { HAND, buildList, buildPlan, companyBlank, lower, or, voice, type Block, type PlanDoc } from "./plan";
import type { Answers, BuilderContent, CompanyRow } from "./types";
import { blank, fill, longDate, plain, say } from "./words";

const KEEP = "Keep this with your written security plan.";
const STEP: Record<string, string> = { yes: "Yes, by our answer. Checked on:", no: "Not yet", unsure: "Don't know" };

type Letter = { kind: string; company: string; holds?: string[]; office: string; from: string; date: string; solo?: boolean };

/** One letter, a line or a paragraph at a time. Also used by the letter tool. */
export function letterLines(c: BuilderContent, x: Letter): { top: string[]; intro: string; asks: string[]; end: string[] } {
  const w = c.folder.letter;
  const kind = w.kinds.find((k) => k.id === x.kind);
  const me = (s: string) => say(s, !!x.solo);
  const asks = Object.entries(w.asks).filter(([id]) => !kind?.leave?.includes(id));
  return {
    top: [x.date || blank("date"), `To: ${or(x.company, "company")}`, "About: how you protect our clients' information"].map(me),
    intro: me(`${fill(say(w.intro, !!x.solo), { does: kind?.does ?? "" }, { does: "what the company does for you" })}${x.holds?.length ? ` You may have: ${x.holds.map(lower).join("; ")}.` : ""}`),
    asks: [...asks.map(([, q]) => q), ...(kind?.more ?? [])].map(me),
    end: [w.close, or(x.from, "your name"), or(x.office, "your office")],
  };
}

/** The same letter as plain text, to paste into an email. */
export function letterText(c: BuilderContent, x: Letter): string {
  const l = letterLines(c, x);
  return plain([...l.top, "", "Hello,", "", l.intro, "", ...l.asks.map((q, i) => `${i + 1}. ${q}`), "", ...l.end].join("\n"));
}

export function letterBlocks(c: BuilderContent, x: Letter): Block[] {
  const l = letterLines(c, x);
  const text = (s: string): Block => ({ kind: "text", text: s });
  return [...l.top.map(text), text("Hello,"), text(l.intro), { kind: "list", ordered: true, items: l.asks }, ...l.end.map(text)];
}

export type FolderFile = { name: string; doc: PlanDoc };

/** Every Word file in the folder, in the order to read them. */
export function buildFolder(c: BuilderContent, a: Answers, day: string): FolderFile[] {
  const solo = isSolo(a);
  const s = voice(c, a);
  const f = c.folder;
  const office = or(a.office.name, "office name");
  const named = (id: string) => a.companies.find((r) => r.id === id)?.name.trim() ?? "";
  const values: Record<string, string> = {
    portal: named("portal"), aiTools: named("ai"), lockedPlace: "", phone: "",
  };
  const LABELS = { portal: "the portal or other safe way we use", aiTools: "approved tools, or none", lockedPlace: "the locked place", phone: "phone" };
  const own = (x: string) => fill(x, values, LABELS);
  /** Our own blanks first, then names from the answers. `voice` prints the ones it doesn't know as blanks. */
  const tell = (x: Parameters<typeof say>[0]) => s(own(say(x, solo).replace(/\{(lead|cadence)\}/g, "«$1»")).replace(/«(\w+)»/g, "{$1}"));
  const doc = (title: string, blocks: Block[], compact?: boolean): PlanDoc => ({ title, office, footer: KEEP, compact, blocks });
  const rows = (n: number, columns: number) => Array.from({ length: n }, () => Array<string>(columns).fill(""));
  const people = [a.office.lead, ...a.people.map((p) => p.name)].map((n) => n.trim()).filter(Boolean);
  const nameRows = (columns: number) => [...people.map((n) => [n, ...Array<string>(columns - 1).fill(HAND)]), ...rows(Math.max(2, 5 - people.length), columns)];

  const out: FolderFile[] = [
    { name: "written-security-plan", doc: buildPlan(c, a, day) },
    { name: "not-yet-list", doc: buildList(c, a, day) },
  ];
  if (!solo)
    out.push({
      name: "staff-rules-and-sign-off",
      doc: doc(f.staff.title, [
        { kind: "note", text: tell(f.staff.start) },
        { kind: "list", ordered: true, items: f.staff.rules.map(tell) },
        { kind: "text", text: `Rules dated ${longDate(day)}.` },
        { kind: "pageBreak" },
        { kind: "heading", level: 1, text: "Sign-off" },
        { kind: "text", text: f.staff.sign },
        { kind: "table", pen: true, name: "Sign-off", head: ["Name", "Signature", "Date"], widths: [36, 42, 22], rows: nameRows(3) },
      ]),
    });

  const companies = a.companies.filter((r) => f.letter.kinds.some((k) => k.id === r.id) || r.name.trim());
  const maker = (r: CompanyRow) => f.letter.makers[r.name.trim()] ?? r.name.trim();
  const called = (r: CompanyRow) => maker(r) || companyBlank(c, r.id);
  const does = (r: CompanyRow) => c.companies.find((x) => x.id === r.id)?.label ?? HAND;
  const letterTo = (r: CompanyRow | null): Block[] => [
    { kind: "pageBreak" },
    { kind: "heading", level: 1, text: `To: ${r ? called(r) : blank("company")}` },
    ...letterBlocks(c, { kind: r?.id ?? "", company: r ? maker(r) : "", office: a.office.name, from: a.office.lead, date: "", solo }).filter((b) => b.kind !== "text" || !b.text.startsWith("To: ")),
  ];
  out.push({
    name: "letters-to-outside-companies",
    // These pages go to other people, so nothing of ours is printed at the top or the foot.
    doc: { ...doc(f.letter.title, [
      { kind: "text", text: say(f.letter.tracker, false) },
      {
        kind: "table", pen: true, name: "Who we asked", head: ["Company", "What it's for", "Sent on", "Answered on", "Where the answer is kept"], widths: [26, 22, 14, 15, 23],
        rows: [...companies.map((r) => [called(r), does(r), HAND, HAND, HAND]), ...rows(2, 5)],
      },
      ...(companies.length ? companies : [null]).flatMap(letterTo),
    ]), header: "", footer: "" },
  });

  const covered: Block[] = [{ kind: "heading", level: 1, text: "Topics to cover" }, { kind: "list", items: f.training.topics.map((t) => say(t, solo)) }, { kind: "text", text: f.training.cover }];
  const facts = (list: string[]): Block => ({ kind: "facts", name: "About this training", pen: true, rows: list.map((x) => [x, HAND]) });
  out.push({
    name: "training-record",
    doc: doc(f.training.title, solo
      ? [{ kind: "facts", name: "About this training", rows: [["Name", or(a.office.lead, "your name")], ["Date and time", HAND]] }, ...covered,
         { kind: "text", text: f.training.solo }, facts(["What I read", "What I found", "What I fixed", "Still to do, and by when", "Next training by"])]
      : [facts(["Date and time", "Led by", "Next training by"]), ...covered, { kind: "text", text: f.training.signing },
         { kind: "table", pen: true, name: "Training sign-in", head: ["Name", "Job", "Signature", "Date"], widths: [30, 24, 30, 16], rows: nameRows(4) },
         facts(["Missed it, and when they'll be trained", "Questions to answer later"])]),
  });

  const applies = (id?: string) => {
    const g = c.safeguards.find((x) => x.id === id);
    return !g || needOf(c, a, g).kind !== "skip";
  };
  const checks = f.log.rows.filter((r) => applies(r.only) && (!r.places || r.places.some((p) => a.places.some((x) => x.id === p))));
  out.push({
    name: "monthly-check-log",
    doc: doc(f.log.title, [
      { kind: "text", text: say(f.log.note, solo) },
      { kind: "facts", name: "This month", pen: true, rows: [["Month", HAND], ["Checked by, and date", HAND]] },
      { kind: "table", pen: true, name: "Checks", head: ["What to check", "What we found", "Fixed or decided, and when"].map((h) => say(h, solo)), widths: [42, 29, 29], rows: checks.map((r) => [tell(fill(say(r.what, solo), Object.fromEntries(Object.entries(f.log.names).map(([id, name]) => [id, named(id) || name])))), HAND, HAND]) },
      { kind: "facts", name: "Anything else", pen: true, rows: [["Fake emails, lost items, odd calls", HAND], ["New or removed people, computers and programs", HAND], ["Still open, and by when", HAND]] },
    ], true),
  });

  const guessed = a.assumed.includes("devices");
  out.push({
    name: "equipment-list",
    doc: doc(f.equipment.title, [
      { kind: "text", text: f.equipment.note },
      ...(guessed ? [{ kind: "text" as const, strong: "Check this:", text: "The first lines are a guess at what most small offices have. Cross out what isn't yours." }] : []),
      {
        kind: "table", pen: true, name: "Equipment", widths: [23, 22, 17, 15, 23],
        head: ["What", "Make, model and serial number", solo ? "Where it's kept" : "Who uses it", "Encrypted, and the day it was checked", "Left on, and how it was wiped"],
        rows: [
          ...a.devices.map((d) => {
            const known = c.devices.find((x) => x.id === d.id);
            const said = known?.plain ?? (d.encrypted ? STEP[d.encrypted] : "");
            return [known?.label ?? or(d.name, "what you added"), known ? d.name.trim() || HAND : HAND, HAND, said || HAND, HAND].map((x) => say(x, solo));
          }),
          ...rows(5, 5),
        ],
      },
    ], true),
  });
  return out;
}

/** What is in the folder, in words, for the screen. */
export const folderHolds = (a: Answers): string =>
  `your plan, the “not yet” list with steps, ${isSolo(a) ? "" : "staff rules to sign, "}letters to your companies, a training record, a monthly check log, an equipment list and your dates for the calendar`;


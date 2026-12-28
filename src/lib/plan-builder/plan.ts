// The finished plan as a list of headings, paragraphs and tables. The page, the
// print view and the Word file all draw this same list, so they can't disagree.

import type { Answers, BuilderContent, Link, Status, Words, YesNo } from "./types";
import {
  countOf, isSolo, needOf, nextStep, openItems, recordOf, riskOf, sizeOf, standing,
  type OpenItem,
} from "./answers";
import { blank, fill, longDate, say, shortDate } from "./words";

export type Block =
  | { kind: "heading"; level: 1 | 2; text: string; id?: string }
  | { kind: "text"; text: string; strong?: string }
  | { kind: "note"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  /** Two columns, a label and what it says. */
  | { kind: "facts"; name: string; rows: [string, string][] }
  /** `widths` are shares of the page width. Empty cells are for writing in by hand. */
  | { kind: "table"; name: string; head: string[]; rows: string[][]; widths: number[] }
  | { kind: "links"; items: Link[] }
  | { kind: "pageBreak" };

export type PlanDoc = { title: string; office: string; footer: string; compact?: boolean; blocks: Block[] };

export const STATUS_WORDS: Record<Status | "", string> = {
  yes: "In place",
  partly: "Partly in place",
  no: "Not in place yet",
  unsure: "Not known yet",
  "": "Not answered yet",
};
const YES_NO: Record<YesNo, string> = { yes: "Yes", no: "Not yet", unsure: "Don't know" };

const LABELS: Record<string, string> = {
  office: "office name", lead: "name", senior: "a senior person in the office", backup: "name", decider: "name",
  number: "number", counted: "date", keepFor: "how long, and why", cadence: "How often", review: "date",
};

const PARTS = ["about", "lead", "people", "size", "information", "equipment", "companies", "risks", "safeguards", "incident", "checks", "open", "sign"] as const;
type Part = (typeof PARTS)[number];

/** A ready-to-use sentence maker for this office. */
export function voice(c: BuilderContent, a: Answers) {
  const solo = isSolo(a);
  const values: Record<string, string> = {
    office: a.office.name,
    lead: a.office.lead,
    senior: a.office.senior,
    backup: a.office.backup,
    decider: a.incident.decider,
    number: a.count.number,
    counted: longDate(a.count.date),
    keepFor: a.keepFor.trim().replace(/\.$/, ""),
    cadence: a.cadence,
    review: longDate(a.review),
    read: c.read,
    ...Object.fromEntries(PARTS.map((p, i) => [`part.${p}`, String(i + 1)])),
  };
  return (w: Words) => fill(say(w, solo), values, LABELS);
}

const or = (value: string, label: string) => value.trim() || blank(label);

const FOOTER = "Draft. Read it, correct it, then follow it. Not legal advice.";

function openRows(items: OpenItem[], s: (w: Words) => string, dateOf = longDate): string[][] {
  return items.map((i, n) => [
    `${n + 1}. ${i.title}`,
    `${STATUS_WORDS[i.status]}${i.advice ? " (advice)" : i.optional ? " (optional)" : ""}`,
    s(nextStep(i)),
    or(i.who, "name"),
    or(dateOf(i.date), "date"),
    "",
  ]);
}

export function buildPlan(c: BuilderContent, a: Answers, madeOn: string): PlanDoc {
  const solo = isSolo(a);
  const s = voice(c, a);
  const w = c.plan;
  const size = sizeOf(c, a);
  const open = openItems(c, a);
  const b: Block[] = [];
  const text = (x: Words) => b.push({ kind: "text", text: s(x) });
  const texts = (xs: Words[]) => xs.forEach(text);
  const part = (id: Part, title: string) =>
    b.push({ kind: "heading", level: 1, id, text: `${PARTS.indexOf(id) + 1}. ${say(title, solo)}` });
  const labelOf = (row: { id: string; name: string }, options: { id: string; label: string }[]) => {
    const label = options.find((o) => o.id === row.id)?.label;
    return label ? { label, name: row.name.trim() } : { label: or(row.name, "what it is"), name: "" };
  };

  b.push({ kind: "note", text: say(w.draft, false) });
  b.push({
    kind: "facts",
    name: "About this plan",
    rows: [
      ["Office", or(a.office.name, "office name")],
      ["Address", or(a.office.address, "address")],
      ["Person in charge", or(a.office.lead, "name")],
      ["Draft made", longDate(madeOn)],
      ["Next full review", or(longDate(a.review), "date")],
      ["Where it's kept", or(a.keptAt, "place, and a second place away from the office")],
      ["Open items", open.length === 0 ? "None, going by our answers" : `${open.length}. See part ${PARTS.indexOf("open") + 1}`],
    ].map(([k, v]) => [k, k === "Open items" ? say(v, solo) : v]),
  });

  part("about", "What this plan is for");
  texts(w.about);
  b.push({ kind: "heading", level: 2, text: "How to read it" });
  b.push({ kind: "list", items: w.readIt.map((x) => s(x)) });

  part("lead", "Who is in charge");
  text(w.lead);
  if (!solo && a.office.outside === "yes") text(w.leadOutside);
  b.push({ kind: "text", text: "The job is to:" }, { kind: "list", items: w.leadDuties.map((x) => s(x)) });
  if (!solo && a.office.backup.trim()) text(w.backup);
  text(w.ownsRest);

  part("people", solo ? "People" : "People and what they can open");
  if (solo) text(w.helpers);
  else {
    text(w.people);
    const access = (id: string) => c.access.find((x) => x.id === id)?.label ?? blank("what they can open");
    const others = a.people.filter((p) => p.name.trim() || p.job.trim() || p.opens);
    b.push({
      kind: "table",
      name: "People who can open client information",
      head: ["Name", "Job", "What they can open"],
      widths: [32, 28, 40],
      rows: [
        [or(a.office.lead, "name"), "Person in charge of security", access(a.office.opens)],
        ...(others.length ? others : [{ name: "", job: "", opens: "" }]).map((p) => [
          or(p.name, "name"),
          or(p.job, "job"),
          access(p.opens),
        ]),
      ],
    });
  }

  part("size", "How many people's information we hold");
  texts(size === "under" ? w.countUnder : size === "over" ? w.countOver : w.countUnsure);
  if (size === "over" && countOf(a) !== null) {
    b.push({ kind: "text", text: say(`We counted about ${a.count.number.trim()} on ${longDate(a.count.date) || blank("date")}.`, solo) });
  }
  if (size === "under") {
    b.push({
      kind: "table",
      name: "Optional parts",
      head: ["Optional for this office", "What still applies", "Rule"],
      widths: [44, 40, 16],
      rows: c.optionalParts.map((o) => [o.skip, say(o.inPlan, solo), o.rule]),
    });
  }

  part("information", "Client information, and where it is");
  const kinds = [...c.kinds.filter((k) => a.kinds.includes(k.id)).map((k) => k.label), ...(a.otherKinds.trim() ? [a.otherKinds.trim()] : [])];
  b.push({ kind: "heading", level: 2, text: s(w.kinds) }, { kind: "list", items: kinds.length ? kinds : [blank("kinds of information, such as names, ID numbers and bank details")] });
  b.push({ kind: "heading", level: 2, text: s(w.places) });
  b.push({
    kind: "table",
    name: "Where client information is kept",
    head: ["Place", "Which one, or where", ...(solo ? [] : ["Who can open it"])],
    widths: solo ? [45, 55] : [34, 33, 33],
    rows: (a.places.length ? a.places : [{ id: "", name: "", who: "" }]).map((p) => {
      const { label, name } = labelOf(p, c.places);
      const own = !c.places.some((x) => x.id === p.id);
      return [label, own && p.name.trim() ? "" : or(name, "which one, or where"), ...(solo ? [] : [or(p.who, "names")])];
    }),
  });

  part("equipment", "Computers, phones and other equipment");
  text(w.devices);
  b.push({
    kind: "table",
    name: "Equipment",
    head: ["Equipment", "Which one, and who uses it", "Encrypted"],
    widths: [36, 42, 22],
    rows: (a.devices.length ? a.devices : [{ id: "", name: "", encrypted: "" as const }]).map((d) => {
      const { label, name } = labelOf(d, c.devices);
      const own = !c.devices.some((x) => x.id === d.id);
      const note = c.devices.find((x) => x.id === d.id)?.plain;
      return [label, own && d.name.trim() ? "" : or(name, "which one, and who uses it"), note ? note : d.encrypted ? YES_NO[d.encrypted] : blank("yes or no")];
    }),
  });

  part("companies", "Programs and outside companies");
  text(w.companies);
  b.push({
    kind: "table",
    name: "Programs and outside companies",
    head: ["What it's for", "Name", "Second step at login", "Contract promises to protect client information"],
    widths: [27, 27, 20, 26],
    rows: (a.companies.length ? a.companies : [{ id: "", name: "", second: "" as const, promise: "" as const }]).map((r) => {
      const { label, name } = labelOf(r, c.companies);
      const own = !c.companies.some((x) => x.id === r.id);
      const noLogin = c.companies.find((x) => x.id === r.id)?.noLogin;
      return [label, own && r.name.trim() ? "" : or(name, "name"), noLogin ? "No login" : r.second ? YES_NO[r.second] : blank("yes or no"), r.promise ? YES_NO[r.promise] : blank("yes or no")];
    }),
  });

  part("risks", "What could go wrong");
  texts(w.risks);
  const defined = c.ratings.filter((r) => r.means);
  b.push({ kind: "facts", name: "How we rate each risk", rows: defined.map((r) => [r.label, say(r.means, solo)]) });
  if (size !== "under") texts(w.risksWritten);
  const risks = c.risks.filter((r) => riskOf(a, r.id).rating !== "none");
  const withDecision = size !== "under";
  b.push({
    kind: "table",
    name: "What could go wrong",
    head: ["What could go wrong", "How serious", "In place now", "Still open", ...(withDecision ? ["Decision"] : [])],
    widths: withDecision ? [27, 13, 21, 21, 18] : [30, 14, 28, 28],
    rows: [
      ...risks.map((r) => {
        const { rating, decision } = riskOf(a, r.id);
        const used = c.safeguards.filter((g) => r.safeguards.includes(g.id) && needOf(c, a, g).kind !== "skip");
        const names = (on: boolean) =>
          used.filter((g) => (standing(c, a, g.id) === "yes") === on).map((g) => g.title).join("; ");
        return [
          s(r.label),
          rating === "unsure" ? "Don't know yet" : (defined.find((x) => x.id === rating)?.label ?? blank("high, medium or low")),
          names(true) || "Nothing we can confirm yet",
          names(false) || (used.length ? "Nothing, going by our answers" : blank("what we will do")),
          ...(withDecision ? [decision === "reduce" ? "Reduce it" : decision === "accept" ? `Accept what is left, because ${blank("why")}` : blank("reduce it, or accept what is left and why")] : []),
        ].map((cell, i) => (i === 2 || i === 3 ? say(cell, solo) : cell));
      }),
      ...(a.ownRisk.trim() ? [[a.ownRisk.trim(), blank("high, medium or low"), blank("what is in place"), blank("what is left to do"), ...(withDecision ? [blank("reduce it, or accept what is left and why")] : [])]] : []),
    ],
  });
  const ruledOut = c.risks.filter((r) => riskOf(a, r.id).rating === "none").map((r) => say(r.label, solo));
  if (ruledOut.length) b.push({ kind: "text", text: say(`We decided these can't happen here: ${ruledOut.map((r) => r.charAt(0).toLowerCase() + r.slice(1)).join("; ")}.`, solo) });

  part("safeguards", "How we protect client information");
  text(w.safeguards);
  const left: string[] = [];
  for (const g of c.safeguards) {
    const need = needOf(c, a, g);
    const status = standing(c, a, g.id);
    const rec = recordOf(a, g.id);
    if (need.kind === "skip") { left.push(`${g.title}: ${say(g.onlyWith?.inPlan ?? need.reason, solo)}`); continue; }
    if (need.kind === "optional" && !need.list && !status) { left.push(`${g.title}: optional for this office, and not chosen.`); continue; }
    b.push({ kind: "heading", level: 2, text: g.title });
    g.rule.forEach((r, i) => b.push({ kind: "text", strong: i === 0 ? say("Our rule:", solo) : undefined, text: s(r) }));
    const item = open.find((o) => o.id === g.id);
    b.push({
      kind: "facts",
      name: g.title,
      rows: [
        ["Status", status === "yes" ? `${STATUS_WORDS.yes}. ${s(g.yes)}` : `${STATUS_WORDS[status]}.`],
        ...(item ? [["Next step", s(nextStep(item))] as [string, string]] : []),
        ...(rec.note.trim() ? [[status === "yes" ? "How" : "So far", rec.note.trim()] as [string, string]]
          : status === "yes" ? [["How", blank("what is used, and where")] as [string, string]]
          : status === "partly" ? [["So far", blank("what is in place already")] as [string, string]] : []),
        ...(!solo && rec.who.trim() ? [["Who", rec.who.trim()] as [string, string]] : []),
        status === "yes" ? ["Last checked", or(rec.checked <= madeOn ? longDate(rec.checked) : "", "date")] : ["Finish by", or(longDate(rec.date), "date")],
        ...(status === "yes" || rec.proof.trim() ? [["Proof is kept", or(rec.proof, "where the proof is")] as [string, string]] : []),
        ["Comes from", `${g.source.label}${need.kind === "optional" ? `. ${need.list ? need.reason : "Optional for this office."}` : ""}`],
      ],
    });
  }
  if (left.length) b.push({ kind: "heading", level: 2, text: "Left out, and why" }, { kind: "list", items: left });

  part("incident", "If something goes wrong");
  b.push({ kind: "text", text: say(size === "under" ? w.incidentNeed.under : w.incidentNeed.over, solo) });
  text(w.incidentGoals);
  text(w.incidentStart);
  b.push({ kind: "heading", level: 2, text: "First steps" }, { kind: "list", ordered: true, items: w.incidentSteps.map((x) => s(x)) });
  texts(w.incidentRoles);
  b.push({ kind: "heading", level: 2, text: s(w.incidentContacts) });
  const states = a.incident.states;
  const contacts = c.contacts.filter((x) => !x.state || states.includes(x.state) || (x.state === "other" && states.length === 0));
  b.push({
    kind: "table",
    name: say(w.incidentContacts, solo),
    head: ["Who", "When", "How to reach them"],
    widths: [28, 40, 32],
    rows: contacts.map((x) => {
      const elsewhere = x.state === "other" && a.incident.otherStates.trim();
      return [
        elsewhere ? `${say(x.label, solo)}: ${a.incident.otherStates.trim()}` : say(x.label, solo),
        s(x.when),
        x.how ? s(x.how) : or(a.incident.phones[x.id] ?? "", "name and phone"),
      ];
    }),
  });
  b.push({ kind: "heading", level: 2, text: "Afterward" }, { kind: "list", items: w.incidentAfter.map((x) => s(x)) });

  part("checks", "Checks, changes and reviews");
  texts(w.checks);
  b.push({ kind: "list", items: w.updateWhen.map((x) => s(x)) });
  b.push({ kind: "heading", level: 2, text: "Records to keep with this plan" }, { kind: "list", items: w.proof.map((x) => s(x)) });

  part("open", "What isn't in place yet");
  if (open.length) {
    text(w.open);
    b.push({
      kind: "table",
      name: w.listTitle,
      head: ["What", "Status", "Next step", "Who", "Finish by", "Done on"],
      widths: [22, 14, 29, 12, 13, 10],
      rows: openRows(open, s),
    });
  } else text(w.nothingOpen);

  part("sign", "Signatures and changes");
  text(w.sign);
  b.push({
    kind: "table",
    name: "Signatures",
    head: ["Name", "Job", "Signature", "Date"],
    widths: [28, 28, 28, 16],
    rows: solo
      ? [[or(a.office.lead, "name"), "Owner, and person in charge of security", "", ""]]
      : [[blank("owner's name"), "Owner", "", ""], [or(a.office.lead, "name"), "Person in charge of security", "", ""]],
  });
  b.push({ kind: "heading", level: 2, text: "Changes to this plan" });
  b.push({ kind: "table", name: "Changes to this plan", head: ["Date", "What changed", "Approved by"], widths: [22, 50, 28], rows: [[longDate(madeOn), "First draft made", ""], ["", "", ""], ["", "", ""], ["", "", ""]] });
  b.push({ kind: "heading", level: 2, text: "Where the rules come from" }, { kind: "text", text: s(w.sources) }, { kind: "links", items: c.sources });

  b.push({ kind: "pageBreak" }, { kind: "heading", level: 1, id: "log", text: "Page to copy: check log" });
  text(w.logNote);
  b.push({ kind: "table", name: "Check log", head: ["Date and who", "What was checked", "What we found", "Fixed, or still open"].map((h) => say(h, solo)), widths: [18, 28, 28, 26], rows: Array.from({ length: 8 }, () => ["", "", "", ""]) });
  if (!solo) {
    b.push({ kind: "pageBreak" }, { kind: "heading", level: 1, id: "training", text: "Page to copy: training sign-in" });
    text(w.trainingNote);
    b.push({
      kind: "table",
      name: "Training sign-in",
      head: ["Name", "Date trained", "What was covered", "Signature"],
      widths: [28, 18, 30, 24],
      rows: [a.office.lead, ...a.people.map((p) => p.name), "", ""].filter((n, i, all) => n.trim() || i >= all.length - 2).map((n) => [n.trim(), "", "", ""]),
    });
  }

  return { title: w.title, office: or(a.office.name, "office name"), footer: FOOTER, blocks: b };
}

/** The one-page version of the open items, to keep by the desk. */
export function buildList(c: BuilderContent, a: Answers, madeOn: string): PlanDoc {
  const s = voice(c, a);
  const open = openItems(c, a);
  return {
    title: c.plan.listTitle,
    office: or(a.office.name, "office name"),
    footer: "This page lists weak spots. Keep it somewhere safe.",
    compact: true,
    blocks: [
      { kind: "text", text: `As of ${longDate(madeOn)}. Next full review: ${longDate(a.review) || blank("date")}.` },
      ...(open.length
        ? [{ kind: "table" as const, name: c.plan.listTitle, head: ["What", "Next step", "Who", "Finish by", "Done on"], widths: [27, 40, 12, 12, 9], rows: openRows(open, s, shortDate).map(([what, , ...rest]) => [what, ...rest]) }]
        : [{ kind: "text" as const, text: s(c.plan.nothingOpen) }]),
    ],
  };
}

/** Every word of a plan, for tests and for reading it through. Blanks show as ⟦label⟧. */
export function planText(doc: PlanDoc): string {
  return [
    doc.title, doc.office,
    ...doc.blocks.flatMap((b): string[] => {
      switch (b.kind) {
        case "heading": case "note": return [b.text];
        case "text": return [b.strong ? `${b.strong} ${b.text}` : b.text];
        case "list": return b.items;
        case "facts": return b.rows.map((r) => r.join(": "));
        case "table": return [b.head.join(" | "), ...b.rows.map((r) => r.join(" | "))];
        case "links": return b.items.map((l) => `${l.label} ${l.href}`);
        case "pageBreak": return [];
      }
    }),
    doc.footer,
  ].join("\n");
}

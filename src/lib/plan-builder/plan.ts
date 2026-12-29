// Turns answers into a plan. The Word file, the page and the print view are all
// drawn from this one list of parts, so they can't say different things.
//
// The first pages hold what an office uses: who's in charge, what it holds, the
// rules with today's status, what's open, a bad day, and signing. Tables to look
// things up in, and pages to write on, are in the appendix.

import { countOf, isSolo, nextStep, needOf, openItems, recordOf, riskOf, sizeOf, standing, type OpenItem } from "./answers";
import { fixesFor } from "./setups";
import { PARTS, type Answers, type BuilderContent, type Link, type PartId, type Status, type Words, type YesNo } from "./types";
import { blank, fill, listed, longDate, runs, say, shortDate } from "./words";

export type Block =
  | { kind: "heading"; level: 1 | 2; id?: string; text: string }
  | { kind: "text"; strong?: string; text: string }
  | { kind: "note"; text: string }
  | { kind: "list"; ordered?: boolean; items: string[] }
  /** `pen` makes the rows tall enough to write in by hand. */
  | { kind: "facts"; name: string; rows: [string, string][]; pen?: true }
  /** A line break in a cell starts a new line. `lead` makes the first line of the first cell bold, not the whole cell. */
  | { kind: "table"; name: string; head: string[]; widths: number[]; rows: string[][]; lead?: true; pen?: true }
  | { kind: "links"; items: Link[] }
  | { kind: "pageBreak" };

export type PlanDoc = { title: string; office: string; footer: string; compact?: boolean; /** Printed at the top of each page, in place of the office and title. */ header?: string; /** Leaves out the title, for a letter. */ letter?: true; blocks: Block[] };

export const STATUS_WORDS: Record<Status | "", string> = {
  yes: "In place",
  partly: "Partly in place",
  no: "Not in place yet",
  unsure: "Not known yet",
  // Left unticked. It may be true and just not looked at, so the plan doesn't say it isn't.
  "": "Not confirmed yet",
};
const YES_NO: Record<YesNo, string> = { yes: "Yes", no: "Not yet", unsure: "Don't know" };

const LABELS: Record<string, string> = {
  leadName: "name of the person in charge",
  senior: "the senior person in the office who oversees security",
  keepFor: "how long you keep client files, and why",
  cadence: "How often",
  review: "date of the next full review",
  count: "how many people, and the day you counted",
};
const NAME = "name of the person in charge";
const LETTERS = "ABCDEFG";

/** A ready-to-use sentence maker for this office. */
export function voice(c: BuilderContent, a: Answers) {
  const solo = isSolo(a);
  const lead = a.office.lead.trim() || "the person in charge";
  const number = countOf(a) === null ? "" : a.count.number.trim();
  const keep = a.keepFor.trim().replace(/\.$/, "");
  const values: Record<string, string> = {
    office: a.office.name.trim() || "this office",
    lead,
    leadName: a.office.lead,
    senior: a.office.senior,
    backup: a.office.backup,
    decider: a.incident.decider.trim() || lead,
    count: number && longDate(a.count.date) ? `about ${number}, counted on ${longDate(a.count.date)}` : number ? `about ${number}, counted on ${blank("the day you counted")}` : "",
    cadence: a.cadence,
    review: longDate(a.review),
    read: c.read,
    ...Object.fromEntries(PARTS.map((p, i) => [`part.${p}`, String(i + 1)])),
  };
  // Someone who says there's a schedule should say what it is. For the rest it's part of the open item.
  const keeps = keep || standing(c, a, "disposal") === "yes" ? `We keep client files ${keep || blank(LABELS.keepFor)}. ` : "";
  return (w: Words) =>
    say(fill(say(w, solo).replace("{keep}", say(keeps, solo)), values, LABELS), solo && typeof w === "string")
      .trim()
      .replace(/(^|[.?!] )the person in charge/g, "$1The person in charge");
}

/** A blank for a company's name. */
export const companyBlank = (c: BuilderContent, id: string) => {
  const known = c.companies.find((x) => x.id === id);
  return blank(`name of your ${known?.called ?? lower(known?.label ?? "company")}`);
};
/** What they typed, or a blank to fill in. */
export const or = (value: string, label: string) => value.trim() || blank(label);
export const lower = (s: string) => (/^(An? |[A-Z][a-z])/.test(s) && !/^[A-Z][a-z]+ [A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const FOOTER = "Draft. Read it, correct it, then follow it. Not legal advice.";

/** Leaves out columns nobody filled in, so a quick plan has no rows of blanks. */
function table(name: string, columns: { head: string; width: number; cells: string[] }[], lead?: true): Block {
  const used = columns.filter((col, i) => i === 0 || col.cells.some(Boolean));
  return { kind: "table", name, lead, head: used.map((x) => x.head), widths: used.map((x) => x.width), rows: columns[0].cells.map((_, r) => used.map((x) => x.cells[r])) };
}

export function buildPlan(c: BuilderContent, a: Answers, madeOn: string): PlanDoc {
  const solo = isSolo(a);
  const s = voice(c, a);
  const w = c.plan;
  const size = sizeOf(c, a);
  const open = openItems(c, a, madeOn);
  const guessed = (id: string) => a.assumed.includes(id);
  const b: Block[] = [];
  const text = (x: Words) => b.push({ kind: "text", text: s(x) });
  const heading = (level: 1 | 2, title: string, id?: string) => b.push({ kind: "heading", level, id, text: say(title, solo) });
  const part = (id: PartId, title: string) => heading(1, `${PARTS.indexOf(id) + 1}. ${title}`, id);
  let letters = 0;
  const appendix = (id: string, title: string, newPage = true) => {
    if (newPage) b.push({ kind: "pageBreak" });
    heading(1, `Appendix ${LETTERS[letters++]}. ${title}`, id);
  };
  const labelOf = (row: { id: string; name: string }, options: { id: string; label: string }[]) =>
    say(options.find((o) => o.id === row.id)?.label ?? or(row.name, "what you added"), solo);
  const nameOf = (row: { id: string; name: string }, options: { id: string }[]) => (options.some((o) => o.id === row.id) ? row.name.trim() : "");

  part("lead", "Who is in charge");
  texts(w.about);
  text(w.lead);
  if (!solo && a.office.outside === "yes") text(w.leadOutside);
  if (!solo && a.office.backup.trim()) text(w.backup);
  if (solo) text(w.helpers);
  else {
    text(w.people);
    const access = (id: string) => c.access.find((x) => x.id === id)?.label ?? "";
    const others = a.people.filter((p) => p.name.trim() || p.job.trim() || p.opens);
    const people = [
      { name: or(a.office.lead, NAME), job: "Person in charge of security", opens: access(a.office.opens) },
      ...(others.length
        ? others.map((p) => ({ name: or(p.name, "name"), job: p.job.trim(), opens: access(p.opens) || blank("what they can open") }))
        : [{ name: blank("everyone else's name, job and what they can open"), job: "", opens: "" }]),
    ];
    b.push(table("People who can open client information", [
      { head: "Name", width: 32, cells: people.map((p) => p.name) },
      { head: "Job", width: 28, cells: people.map((p) => p.job) },
      { head: "What they can open", width: 40, cells: people.map((p) => p.opens) },
    ]));
  }

  part("hold", "What we hold, and where");
  text(size === "under" ? w.countUnder : size === "over" ? w.countOver : w.countUnsure);
  if (size === "over" && countOf(a) !== null) text("We counted {count}.");
  const kinds = [...c.kinds.filter((k) => a.kinds.includes(k.id)).map((k) => lower(k.label)), ...(a.otherKinds.trim() ? [a.otherKinds.trim()] : [])];
  b.push({
    kind: "text",
    strong: guessed("kinds") ? "Kinds of client information (a guess, please check):" : "Kinds of client information:",
    text: kinds.length ? `${kinds.join("; ")}.` : blank("the kinds of client information you hold"),
  });
  const places = a.places.map((p) => ({ place: labelOf(p, c.places), which: nameOf(p, c.places), who: solo ? "" : p.who.trim() }));
  if (!places.length) b.push({ kind: "text", strong: "Where it is kept:", text: blank("every place client information is kept") });
  else if (places.every((p) => !p.which && !p.who)) b.push({ kind: "text", strong: "Where it is kept:", text: `${places.map((p) => lower(p.place)).join("; ")}.` });
  else
    b.push(table("Where client information is kept", [
      { head: "Where it is kept", width: 34, cells: places.map((p) => p.place) },
      { head: "Which one, or where", width: 33, cells: places.map((p) => p.which) },
      { head: "Who can open it", width: 33, cells: places.map((p) => p.who) },
    ]));
  // A row nobody answered follows the office's own tick for that protection, and never says more.
  const follow = (id: string) => (standing(c, a, id) === "yes" ? say("Yes, going by our tick", solo) : STATUS_WORDS[""]);
  if (!a.devices.length) b.push({ kind: "text", strong: "Equipment:", text: blank("each computer, phone and drive used for work") });
  else
    b.push(table("Equipment", [
      { head: guessed("devices") ? "Equipment (a guess, please check)" : "Equipment", width: 38, cells: a.devices.map((d) => labelOf(d, c.devices)) },
      { head: solo ? "Which one" : "Which one, and who uses it", width: 34, cells: a.devices.map((d) => nameOf(d, c.devices)) },
      { head: "Encrypted", width: 28, cells: a.devices.map((d) => c.devices.find((x) => x.id === d.id)?.plain ?? (d.encrypted ? YES_NO[d.encrypted] : follow("encryption"))) },
    ]));
  text(w.companies);
  if (!a.companies.length) b.push({ kind: "text", strong: "Programs and companies:", text: blank("each program and company that handles client information") });
  else
    b.push(table("Programs and outside companies", [
      { head: "Program or company", width: 26, cells: a.companies.map((r) => labelOf(r, c.companies)) },
      { head: "Name", width: 26, cells: a.companies.map((r) => (c.companies.some((x) => x.id === r.id) ? r.name.trim() || companyBlank(c, r.id) : "")) },
      { head: "Second step at login", width: 23, cells: a.companies.map((r) => (c.companies.find((x) => x.id === r.id)?.noLogin ? "No login" : r.second ? YES_NO[r.second] : follow("second_step"))) },
      { head: "Contract protects client information", width: 25, cells: a.companies.map((r) => (r.promise ? YES_NO[r.promise] : follow("vendors"))) },
    ]));

  part("risks", "What could go wrong");
  text(w.risks);
  const live = c.risks.filter((r) => riskOf(a, r.id).rating !== "none");
  const high = live.filter((r) => riskOf(a, r.id).rating === "high").map((r) => lower(s(r.label)));
  if (high.length) b.push({ kind: "text", strong: c.risks.some((r) => riskOf(a, r.id).rating === "high" && guessed(`risk:${r.id}`)) ? "Most serious (a guess, please check):" : "Most serious:", text: `${high.join("; ")}.` });

  part("rules", "Our rules, and where each one stands today");
  text(w.rules);
  const left: string[] = [];
  const rules = c.safeguards.flatMap((g) => {
    const need = needOf(c, a, g);
    const status = standing(c, a, g.id);
    const rec = recordOf(a, g.id);
    if (need.kind === "skip") { left.push(s(g.onlyWith?.inPlan ?? need.reason)); return []; }
    if (need.kind === "optional" && !need.list && !status) { left.push(`${g.title}: optional for this office, and not chosen.`); return []; }
    const at = open.findIndex((o) => o.id === g.id);
    const checked = rec.checked && rec.checked <= madeOn ? longDate(rec.checked) : "";
    return [[
      `${g.title}\n${g.rule.map(s).join(" ")}`,
      [
        status === "yes" ? `${STATUS_WORDS.yes}. ${s(g.yes)}` : `${STATUS_WORDS[status]}\nPart ${PARTS.indexOf("open") + 1}, number ${at + 1}`,
        rec.note.trim() && `${status === "yes" ? "How" : "So far"}: ${rec.note.trim()}`,
        !solo && rec.who.trim() && `Who: ${rec.who.trim()}`,
        status === "yes" && checked && `Last checked: ${checked}`,
        rec.proof.trim() && `Proof: ${rec.proof.trim()}`,
      ].filter(Boolean).join("\n"),
    ]];
  });
  b.push({ kind: "table", name: "Our rules", lead: true, head: ["Our rule", "Today"].map((h) => say(h, solo)), widths: [66, 34], rows: rules });
  if (left.length) b.push({ kind: "text", strong: "Left out:", text: left.join(" ") });

  part("open", "What isn't in place yet");
  if (open.length) {
    text(w.open);
    b.push(table(w.listTitle, [
      { head: "What", width: 27, cells: open.map((i, n) => `${n + 1}. ${i.title}`) },
      { head: "First step", width: 39, cells: open.map((i) => s(nextStep(i))) },
      { head: "Who", width: 13, cells: open.map((i) => (solo || !recordOf(a, i.id).who.trim() ? "" : i.who)) },
      { head: open.some((i) => i.suggested) ? "Finish by (suggested)" : "Finish by", width: 14, cells: open.map((i) => shortDate(i.date)) },
      { head: "Done on", width: 11, cells: open.map(() => HAND) },
    ]));
  } else text(w.nothingOpen);

  part("incident", "If something goes wrong");
  text(size === "under" ? w.incidentNeed.under : w.incidentNeed.over);
  text(w.incidentStart);
  b.push({ kind: "list", ordered: true, items: w.incidentSteps.map((x) => s(x)) });
  text(w.incidentRoles);
  if (solo && a.incident.decider.trim()) text(w.incidentHelper);
  const states = a.incident.states;
  const contacts = c.contacts.filter((x) => !x.state || states.includes(x.state) || (x.state === "none" && states.length === 0));
  b.push({
    kind: "table",
    name: "Who to call, and by when",
    head: ["Who to call", "When", "How to reach them"],
    widths: [25, 42, 33],
    rows: contacts.map((x) => {
      const elsewhere = x.state === "other" && a.incident.otherStates.trim();
      const label = say(x.label, solo);
      return [
        elsewhere ? `${label}: ${a.incident.otherStates.trim()}` : label,
        s(x.when),
        x.how ? s(x.how) : a.incident.phones[x.id]?.trim() || x.fallback || blank(`${lower(label)}: name and phone`),
      ];
    }),
  });
  text(w.incidentAfter);

  part("sign", "Review and sign");
  text(w.review);
  if (a.keptAt.trim()) b.push({ kind: "text", strong: "Where this plan is kept:", text: a.keptAt.trim() });
  text(w.sign);
  b.push({
    kind: "table",
    name: "Signatures",
    pen: true,
    head: ["Name", "Job", "Signature", "Date"],
    widths: [30, 26, 28, 16],
    rows: solo
      ? [[or(a.office.lead, NAME), "Owner, and person in charge of security", HAND, HAND]]
      : [[blank("owner's name"), "Owner", HAND, HAND], [or(a.office.lead, NAME), "Person in charge of security", HAND, HAND]],
  });

  // What is above goes first in the office's hands. What follows is for looking things up and writing on.
  const front = b.length;

  appendix("risk-table", "What could go wrong");
  texts(w.risksTable);
  const decisions = size !== "under";
  const riskRows = live.map((r) => {
    const { rating, decision } = riskOf(a, r.id);
    const used = c.safeguards.filter((g) => r.safeguards.includes(g.id) && needOf(c, a, g).kind !== "skip");
    const names = (on: boolean) => used.filter((g) => (standing(c, a, g.id) === "yes") === on).map((g) => g.title).join("; ");
    const label = c.ratings.find((x) => x.id === rating && x.means)?.label;
    return {
      what: s(r.label),
      rating: label ? `${label}${guessed(`risk:${r.id}`) ? " (a guess)" : ""}` : rating === "unsure" ? "Don't know yet" : blank("how serious each risk is"),
      on: names(true) || "Nothing confirmed yet",
      off: names(false) || (used.length ? "Nothing our answers show" : "Nothing on our list covers this"),
      decision: decision === "accept" ? `Accept what is left, because ${blank("why you accept a risk")}` : decision === "reduce" || (!decision && names(false)) ? "Reduce it: finish what is open" : decision === "unsure" ? "Don't know yet" : "Keep what is in place, and check it",
    };
  });
  if (a.ownRisk.trim()) riskRows.push({ what: a.ownRisk.trim(), rating: blank("how serious your own risk is"), on: blank("what is in place against it"), off: "", decision: "" });
  b.push(table("What could go wrong", [
    { head: "What could go wrong", width: 28, cells: riskRows.map((r) => r.what) },
    { head: "How serious", width: 13, cells: riskRows.map((r) => r.rating) },
    { head: "In place, by our answers", width: 21, cells: riskRows.map((r) => say(r.on, solo)) },
    { head: "Still open", width: 21, cells: riskRows.map((r) => say(r.off, solo)) },
    { head: "What we do about it", width: 21, cells: riskRows.map((r) => (decisions ? r.decision : "")) },
  ].map((x) => ({ ...x, head: say(x.head, solo) }))));
  const ruledOut = c.risks.filter((r) => riskOf(a, r.id).rating === "none").map((r) => lower(say(r.label, solo)));
  if (ruledOut.length) b.push({ kind: "text", text: say(`We decided these can't happen here: ${ruledOut.join("; ")}.`, solo) });

  appendix("coverage", "The rule, and where this plan covers it", false);
  text(w.coverage);
  b.push({
    kind: "table",
    name: "The rule, and where this plan covers it",
    head: ["Rule", "What it asks for", "Where in this plan", "Still open"],
    widths: [15, 37, 24, 24],
    rows: c.coverage.map((x) => {
      const used = c.safeguards.filter((g) => x.safeguards.includes(g.id));
      const skipped = used.filter((g) => needOf(c, a, g).kind !== "skip");
      const missing = skipped.filter((g) => standing(c, a, g.id) !== "yes");
      const spare = !!x.optional && size === "under";
      const chosen = !x.safeguards.length || missing.length < used.length;
      const where = [...x.parts.map((p) => `part ${PARTS.indexOf(p) + 1}`), ...(x.safeguards.length ? [`part ${PARTS.indexOf("rules") + 1}`] : [])];
      const blanks = !x.fixed && x.parts.some((p) => blanksIn(b.slice(0, front), p).length > 0);
      // A guess nobody has checked is still open.
      const guess = (x.parts.includes("risks") && c.risks.some((r) => guessed(`risk:${r.id}`))) || (x.parts.includes("hold") && (guessed("kinds") || guessed("devices")));
      const parts = [blanks && "Blanks to fill in", guess && "Guesses to check"].filter(Boolean).join("; ");
      return [
        x.rule,
        s(x.asks),
        spare && !chosen ? "Optional for us, and left out" : listed(where).replace(/^p/, "P") + (spare ? ". Optional for us" : ""),
        spare && !chosen ? "" : missing.length ? missing.map((g) => g.title).join("; ") : parts ? parts : x.safeguards.length ? "Nothing our answers show" : "",
      ].map((cell) => say(cell, solo));
    }),
  });
  const advice = c.safeguards.filter((g) => g.need === "advice").map((g) => lower(g.title));
  if (advice.length) b.push({ kind: "text", text: `These rules in part ${PARTS.indexOf("rules") + 1} come from agency advice. The rule itself doesn't name them: ${advice.join("; ")}. Some details in the other rules, such as how often to do a thing, go further than the rule's own words too.` });
  b.push({ kind: "text", text: s(w.sources) }, { kind: "links", items: c.sources });

  appendix("proof", "Proof and changes", false);
  text(w.proofNote);
  const proven = c.safeguards.filter((g) => rules.some((r) => r[0].startsWith(`${g.title}\n`)));
  b.push({ kind: "table", name: "Proof", head: ["Protection", "What to keep", "Where it's kept", "Last checked"], widths: [27, 33, 24, 16], rows: proven.map((g) => [g.title, g.proof, recordOf(a, g.id).proof.trim() || HAND, HAND]) });
  b.push({ kind: "text", strong: "Also keep:", text: `${w.records.map((x) => lower(s(x))).join("; ")}.` });
  b.push({ kind: "table", name: "Changes to this plan", head: ["Date", "What changed in this plan", "Approved by"], widths: [22, 50, 28], rows: [[longDate(madeOn), "First draft made", HAND], ["", "", ""], ["", "", ""]] });

  appendix("log", "Check log, to copy");
  text(w.logNote);
  b.push({ kind: "table", name: "Check log", head: ["Date and who", "What was checked", "What we found", "Fixed, or still open"].map((h) => say(h, solo)), widths: [18, 28, 28, 26], rows: Array.from({ length: 8 }, () => ["", "", "", ""]) });
  if (!solo) {
    appendix("training", "Training sign-in, to copy");
    text(w.trainingNote);
    b.push({
      kind: "table",
      name: "Training sign-in",
      head: ["Name", "Date trained", "What was covered", "Signature"],
      widths: [28, 18, 30, 24],
      rows: [a.office.lead, ...a.people.map((p) => p.name), "", "", ""].filter((n, i, all) => n.trim() || i >= all.length - 3).map((n) => [n.trim(), "", "", ""]),
    });
  }

  // The first page says what to finish and what we guessed.
  const facts: [string, string][] = [
    ["Office", or(a.office.name, "office name")],
    ...(a.office.address.trim() ? [["Address", a.office.address.trim()] as [string, string]] : []),
    ["Person in charge", or(a.office.lead, NAME)],
    ["Draft made", longDate(madeOn)],
    ["Next full review", or(longDate(a.review), LABELS.review)],
  ];
  const cover: Block[] = [{ kind: "note", text: say(w.draft, false) }, { kind: "facts", name: "About this plan", rows: facts }];
  const todo = [
    ...facts.flatMap(([, v]) => runs(v).filter((r) => r.blank).map((r) => r.text.slice(1, -1))).map((label) => ({ label, where: "above" })),
    ...PARTS.flatMap((p, i) => blanksIn(b.slice(0, front), p).map((label) => ({ label, where: `part ${i + 1}` }))),
    ...blankLabels(b.slice(front)).map((label) => ({ label, where: "the appendix" })),
  ].filter((x, i, all) => all.findIndex((y) => y.label === x.label) === i);
  if (todo.length) {
    cover.push(
      { kind: "heading", level: 1, text: "Finish these blanks" },
      { kind: "list", items: todo.map((x) => `${x.label.charAt(0).toUpperCase()}${x.label.slice(1)} (${x.where})`) },
    );
  }
  const guesses = guessList(c, a, open.some((i) => i.suggested));
  if (guesses.length) {
    cover.push({ kind: "heading", level: 1, text: "Check these guesses" }, { kind: "text", text: `The form filled these in to save time. Change any that are wrong: ${guesses.map((g) => lower(g.label)).join("; ")}.` });
  }

  return { title: w.title, office: or(a.office.name, "office name"), footer: FOOTER, blocks: [...cover, ...b] };

  function texts(xs: Words[]) {
    xs.forEach(text);
  }
}

/** A cell to write in by hand. It isn't a blank the visitor forgot. */
export const HAND = "\u00a0";

/** The labels of the blanks inside some blocks. */
export function blankLabels(blocks: Block[]): string[] {
  return runs(planText({ title: "", office: "", footer: "", blocks })).filter((r) => r.blank).map((r) => r.text.slice(1, -1));
}
function blanksIn(blocks: Block[], part: PartId): string[] {
  const from = blocks.findIndex((x) => x.kind === "heading" && x.id === part);
  const to = blocks.findIndex((x, i) => i > from && x.kind === "heading" && x.level === 1);
  return blankLabels(blocks.slice(from, to < 0 ? undefined : to));
}

/** What we guessed, in words, for the plan and the screen. */
export function guessList(c: BuilderContent, a: Answers, dates: boolean): { id: keyof BuilderContent["guesses"]; label: string }[] {
  const on = { kinds: a.assumed.includes("kinds"), devices: a.assumed.includes("devices"), risks: a.assumed.some((x) => x.startsWith("risk:")), cadence: a.assumed.includes("cadence"), review: a.assumed.includes("review"), dates };
  return (Object.keys(on) as (keyof typeof on)[]).filter((id) => on[id]).map((id) => ({ id, label: c.guesses[id] }));
}

/** Every open item's steps for the programs and devices they picked. */
function stepBlocks(c: BuilderContent, a: Answers, open: OpenItem[]): Block[] {
  const b = open.flatMap((i): Block[] => {
    const fixes = fixesFor(c, a, i.id);
    if (!fixes.length) return [];
    return [
      { kind: "heading", level: 2, text: i.title },
      ...fixes.flatMap(({ setup, note }): Block[] => [
        { kind: "text", strong: `${setup.name}:`, text: `${note.title}.${note.steps ? "" : ` ${note.note ? `${note.note} ` : ""}`}`.trim() },
        ...(note.steps ? [{ kind: "list" as const, ordered: true, items: note.steps }] : []),
        ...(note.steps && note.note ? [{ kind: "text" as const, text: note.note }] : []),
        ...(note.ask ? [{ kind: "text" as const, strong: "We couldn't confirm this, so ask the maker:", text: note.ask }] : []),
        { kind: "links", items: [...(note.maker ? [{ ...note.maker, label: note.unread ? note.maker.label : `${note.maker.label}, read ${note.read}` }] : []), ...(note.guide ? [{ label: note.guide.title, href: `${c.site}/blog/${note.guide.slug}` }] : [])] },
      ]),
    ];
  });
  return b.length ? [{ kind: "pageBreak" }, { kind: "heading", level: 1, text: "Steps for the programs and computers we use" }, { kind: "text", text: "These come from each maker's own help page on the day shown. Makers move their menus, so open the page if yours looks different." }, ...b] : [];
}

/** The open items on one page, to keep by the desk. Then the steps for their own setup. */
export function buildList(c: BuilderContent, a: Answers, madeOn: string): PlanDoc {
  const s = voice(c, a);
  const open = openItems(c, a, madeOn);
  const guess = open.some((i) => i.suggested);
  return {
    title: c.plan.listTitle,
    office: or(a.office.name, "office name"),
    footer: "This page lists weak spots. Keep it somewhere safe.",
    compact: true,
    blocks: [
      { kind: "text", text: `As of ${longDate(madeOn)}. Next full review: ${longDate(a.review) || blank("date")}.` },
      ...(open.length
        ? [table(c.plan.listTitle, [
            { head: "What", width: 27, cells: open.map((i, n) => `${n + 1}. ${i.title}`) },
            { head: "First step", width: 39, cells: open.map((i) => s(nextStep(i))) },
            { head: "Who", width: 12, cells: open.map((i) => (isSolo(a) ? "" : i.who || HAND)) },
            { head: guess ? "Finish by (suggested)" : "Finish by", width: 13, cells: open.map((i) => shortDate(i.date)) },
            { head: "Done on", width: 9, cells: open.map(() => HAND) },
          ])]
        : [{ kind: "text" as const, text: s(c.plan.nothingOpen) }]),
      ...stepBlocks(c, a, open),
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

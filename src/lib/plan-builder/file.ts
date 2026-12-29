// The "save my answers" file, and reading one back. The file comes from outside,
// so nothing in it is trusted: only ids we know, short plain text and real dates
// get through, copied one by one into a new object.

import { EMPTY, EMPTY_REC } from "./answers";
import { GUESSES } from "./types";
import type { Answers, BuilderContent, Decision, Pace, Rating, Rec, Status, YesNo } from "./types";
import { isDay } from "./words";

export const FILE_KIND = "written-plan-answers";
/** 1: before the quick path. 2: adds guesses and the pace of suggested dates. Both open. */
export const FILE_VERSION = 2;
export const MAX_FILE = 500_000;
export const MAX_TEXT = 300;
export const MAX_ROWS = 40;

type Loose = Record<string, unknown>;
const obj = (v: unknown): Loose => (typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Loose) : {});
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v.slice(0, MAX_ROWS) : []);

/** Plain text on one line, without control characters or our own marks for blanks. */
export const clean = (v: unknown): string =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029\u202a-\u202e\u2066-\u2069\ufffe\uffff]|[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g, " ").replace(/[⟦⟧]/g, "").slice(0, MAX_TEXT) : "";
const day = (v: unknown) => (typeof v === "string" && isDay(v) ? v : "");
const one = <T extends string>(allowed: readonly T[], v: unknown): T | "" => allowed.find((x) => x === v) ?? "";

const STATUSES: readonly Status[] = ["yes", "partly", "no", "unsure"];
const YES_NOS: readonly YesNo[] = ["yes", "no", "unsure"];
const RATINGS: readonly Rating[] = ["high", "medium", "low", "none", "unsure"];
const PACES: readonly Pace[] = ["fast", "steady", "slow"];
const DECISIONS: readonly Decision[] = ["reduce", "accept", "unsure"];

/** Answers from anywhere, with everything we don't recognize left out. */
export function readAnswers(c: BuilderContent, raw: unknown): Answers {
  const d = obj(raw);
  const office = obj(d.office);
  const count = obj(d.count);
  const incident = obj(d.incident);
  const ids = (options: { id: string }[], v: unknown) => options.map((o) => o.id).filter((id) => Array.isArray(v) && v.includes(id));

  /** Rows with an id we know, or one the visitor added. Each id once. */
  const rows = <T,>(options: { id: string }[], v: unknown, make: (row: Loose, id: string) => T): T[] => {
    const seen = new Set<string>();
    return arr(v).flatMap((x) => {
      const row = obj(x);
      const id = typeof row.id === "string" ? row.id : "";
      if (seen.has(id) || !(options.some((o) => o.id === id) || /^own-\d{1,6}$/.test(id))) return [];
      seen.add(id);
      return [make(row, id)];
    });
  };

  const savedRecords = obj(d.records);
  const records: Record<string, Rec> = {};
  for (const id of [...c.safeguards.map((s) => s.id), ...Object.keys(c.setup)]) {
    if (!Object.hasOwn(savedRecords, id)) continue;
    const r = obj(savedRecords[id]);
    const rec: Rec = { ...EMPTY_REC, answer: one(STATUSES, r.answer), note: clean(r.note), who: clean(r.who), date: day(r.date), checked: day(r.checked), proof: clean(r.proof) };
    if (Object.values(rec).some(Boolean)) records[id] = rec;
  }
  const savedRisks = obj(d.risks);
  const risks: Answers["risks"] = {};
  for (const { id } of c.risks) {
    if (!Object.hasOwn(savedRisks, id)) continue;
    const r = obj(savedRisks[id]);
    risks[id] = { rating: one(RATINGS, r.rating), decision: one(DECISIONS, r.decision) };
  }
  const savedPhones = obj(incident.phones);
  const phones: Record<string, string> = {};
  for (const { id } of c.contacts) if (Object.hasOwn(savedPhones, id) && clean(savedPhones[id])) phones[id] = clean(savedPhones[id]);

  return {
    office: {
      name: clean(office.name),
      address: clean(office.address),
      size: one(c.sizes.map((s) => s.id), office.size),
      lead: clean(office.lead),
      opens: one(c.access.map((o) => o.id), office.opens),
      outside: one(["no", "yes"] as const, office.outside),
      senior: clean(office.senior),
      backup: clean(office.backup),
    },
    count: { under: one(YES_NOS, count.under), number: clean(count.number), date: day(count.date) },
    people: arr(d.people).map((x) => {
      const p = obj(x);
      return { name: clean(p.name), job: clean(p.job), opens: one(c.access.map((o) => o.id), p.opens) };
    }),
    kinds: ids(c.kinds, d.kinds),
    otherKinds: clean(d.otherKinds),
    places: rows(c.places, d.places, (r, id) => ({ id, name: clean(r.name), who: clean(r.who) })),
    keepFor: clean(d.keepFor),
    devices: rows(c.devices, d.devices, (r, id) => ({ id, name: clean(r.name), encrypted: one(YES_NOS, r.encrypted) })),
    companies: rows(c.companies, d.companies, (r, id) => ({ id, name: clean(r.name), second: one(YES_NOS, r.second), promise: one(YES_NOS, r.promise) })),
    records,
    cadence: one(c.cadences.map((x) => x.id), d.cadence),
    risks,
    ownRisk: clean(d.ownRisk),
    incident: { decider: clean(incident.decider), states: ids(c.states, incident.states), otherStates: clean(incident.otherStates), phones },
    review: day(d.review),
    keptAt: clean(d.keptAt),
    assumed: [...GUESSES, ...c.risks.map((r) => `risk:${r.id}`)].filter((id) => Array.isArray(d.assumed) && d.assumed.includes(id)),
    pace: one(PACES, d.pace),
    from: day(d.from),
    uses: ids(c.setups, d.uses),
  };
}

export function saveFile(c: BuilderContent, a: Answers, savedOn: string): string {
  return JSON.stringify({ kind: FILE_KIND, version: FILE_VERSION, trade: c.trade, savedOn, answers: readAnswers(c, a) }, null, 2);
}

const OLD_ITEMS = ["lead", "people", "devices", "contacts"];

export type Opened = { ok: true; answers: Answers; savedOn: string; leftOut: boolean } | { ok: false; problem: string };

export const OPEN_PROBLEMS = {
  big: "That file is too big to be one of ours. Look for the one you saved here. Its name ends in “answers.json.”",
  notOurs: "We couldn't read that file. It may be a different file, or it may be damaged. Look for the one you saved here. Its name ends in “answers.json.”",
  newer: "That file was saved by a newer version of this page. Reload the page, then try again.",
  trade: "That file is from a plan for another kind of office, so its answers don't fit these questions.",
} as const;

export function openFile(c: BuilderContent, text: string): Opened {
  const no = (why: keyof typeof OPEN_PROBLEMS): Opened => ({ ok: false, problem: OPEN_PROBLEMS[why] });
  if (text.length > MAX_FILE) return no("big");
  let raw: unknown;
  try {
    raw = JSON.parse(text.replace(/^\ufeff/, ""));
  } catch {
    return no("notOurs");
  }
  const d = obj(raw);
  if (d.kind !== FILE_KIND || typeof d.version !== "number" || !Number.isInteger(d.version) || d.version < 1) return no("notOurs");
  if (d.version > FILE_VERSION) return no("newer");
  if (d.trade !== c.trade) return no("trade");
  if (typeof d.answers !== "object" || d.answers === null || Array.isArray(d.answers)) return no("notOurs");
  const answers = readAnswers(c, d.answers);
  // An older file has fewer answers and a few open items we no longer keep. Neither is a loss worth mentioning.
  const given = obj(d.answers);
  const same = (key: string) => {
    const [ours, theirs] = [obj(answers)[key], given[key]];
    if (key !== "records") return JSON.stringify(ours) === JSON.stringify(theirs);
    return Object.keys(obj(theirs)).filter((id) => !OLD_ITEMS.includes(id)).every((id) => JSON.stringify(obj(ours)[id]) === JSON.stringify(obj(theirs)[id]));
  };
  return { ok: true, answers, savedOn: day(d.savedOn), leftOut: !Object.keys(given).every(same) };
}

export const isUntouched = (a: Answers) => JSON.stringify(a) === JSON.stringify(EMPTY);

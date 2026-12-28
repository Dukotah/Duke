// What the answers mean: which questions apply, what is really in place, and
// what goes on the "not yet" list. No screens here, and nothing about one trade.

import type { Answers, BuilderContent, CompanyRow, DeviceRow, Need, Pace, Rec, RiskAnswer, Safeguard, SetupItem, Status } from "./types";
import { addDays, addYear, listed, say } from "./words";

export const EMPTY_REC: Rec = { answer: "", note: "", who: "", date: "", checked: "", proof: "" };
export const EMPTY_RISK: RiskAnswer = { rating: "", decision: "" };

export const EMPTY: Answers = {
  office: { name: "", address: "", size: "", lead: "", opens: "", outside: "", senior: "", backup: "" },
  count: { under: "", number: "", date: "" },
  people: [],
  kinds: [],
  otherKinds: "",
  places: [],
  keepFor: "",
  devices: [],
  companies: [],
  records: {},
  cadence: "",
  risks: {},
  ownRisk: "",
  incident: { decider: "", states: [], otherStates: "", phones: {} },
  review: "",
  keptAt: "",
  assumed: [],
  pace: "",
  from: "",
  uses: [],
};

export const isSolo = (a: Answers) => a.office.size === "solo";
export const recordOf = (a: Answers, id: string): Rec => a.records[id] ?? EMPTY_REC;
export const riskOf = (a: Answers, id: string): RiskAnswer => a.risks[id] ?? EMPTY_RISK;

/** The number they typed, or null if it isn't one. "about 1,900" is 1900. */
export function countOf(a: Answers): number | null {
  const m = /\d[\d,]*/.exec(a.count.number);
  return m ? Number(m[0].replace(/,/g, "")) : null;
}

/** "under" only on a clear yes that their own number doesn't contradict. Otherwise nothing is optional. */
export function sizeOf(c: BuilderContent, a: Answers): "under" | "over" | "unsure" {
  const n = countOf(a);
  if (a.count.under === "no") return "over";
  if (a.count.under === "yes") return n !== null && n >= c.sizeLine ? "over" : "under";
  return "unsure";
}
export const countClash = (c: BuilderContent, a: Answers): boolean => {
  const n = countOf(a);
  return n !== null && ((a.count.under === "yes" && n >= c.sizeLine) || (a.count.under === "no" && n < c.sizeLine));
};

export function needOf(c: BuilderContent, a: Answers, s: Safeguard): Need {
  // Until they have ticked where things are kept, we can't tell, so we ask.
  if (s.onlyWith && a.places.length > 0 && !a.places.some((p) => s.onlyWith!.places.includes(p.id) || p.id.startsWith("own-"))) {
    return { kind: "skip", reason: s.onlyWith.reason };
  }
  if (s.need === "small" && sizeOf(c, a) === "under") return { kind: "optional", reason: s.reason ?? "", list: false };
  if (s.need === "advice") return { kind: "optional", reason: s.reason ?? "", list: true };
  return { kind: "required" };
}

const nameOf = (row: { id: string; name: string }, options: { id: string; label: string }[]) => {
  const label = options.find((o) => o.id === row.id)?.label;
  return label ?? (row.name.trim() || "One you added");
};

/** Rows from the equipment and company lists that say a safeguard isn't there yet. */
export function gapsIn(c: BuilderContent, a: Answers, id: string): string[] {
  const open = (v: string) => v === "no" || v === "unsure";
  if (id === "second_step") return a.companies.filter((r) => open(r.second)).map((r) => nameOf(r, c.companies));
  if (id === "vendors") return a.companies.filter((r) => open(r.promise)).map((r) => nameOf(r, c.companies));
  if (id === "encryption") return a.devices.filter((r) => open(r.encrypted)).map((r) => nameOf(r, c.devices));
  return [];
}

/**
 * What the plan may say. A Yes that the visitor's own lists contradict drops to
 * Partly. Nothing ever moves up.
 */
export function standing(c: BuilderContent, a: Answers, id: string): Status | "" {
  const { answer } = recordOf(a, id);
  return answer === "yes" && gapsIn(c, a, id).length > 0 ? "partly" : answer;
}

export type OpenItem = {
  id: string;
  title: string;
  status: Status | "";
  /** The first step, with {places} still to be filled. */
  next: string;
  /** Things from the visitor's own lists that are part of it. */
  gaps: string[];
  who: string;
  date: string;
  /** The date is ours, not theirs. */
  suggested: boolean;
  optional?: string;
  /** Good advice from an agency, but not in the rule itself. */
  advice?: boolean;
  guide?: { slug: string; title: string };
  hard?: boolean;
};

/** Contacts that can take a phone number from the visitor. */
export const phoneContacts = (c: BuilderContent) => c.contacts.filter((x) => !x.how);

function setupOpen(c: BuilderContent, a: Answers): SetupItem[] {
  const on: Record<SetupItem, boolean> = {
    count: sizeOf(c, a) === "unsure" || countClash(c, a),
    places: a.places.length === 0,
    companies: a.companies.length === 0,
    risks: c.risks.some((r) => riskOf(a, r.id).rating === "unsure"),
  };
  return (Object.keys(on) as SetupItem[]).filter((k) => on[k]);
}

/** Days between dates. The first three are quick wins, so they come twice as fast. */
const EVERY: Record<Pace, number> = { fast: 4, steady: 7, slow: 14 };

/**
 * Everything that isn't a clear Yes, in the order we'd do it: what helps most
 * for the least time comes first. Items with no date of their own get a
 * suggested one, on a weekday, counted from the day the plan was first made.
 */
export function openItems(c: BuilderContent, a: Answers, madeOn: string): OpenItem[] {
  const solo = isSolo(a);
  const own = (id: string) => ({ who: recordOf(a, id).who.trim() || a.office.lead.trim(), date: recordOf(a, id).date, suggested: false });
  const setup = setupOpen(c, a).map((id) => ({
    ...own(id),
    id: id as string,
    title: say(c.setup[id].title, solo),
    status: "" as Status | "",
    next: say(c.setup[id].next, solo),
    gaps: [] as string[],
    guide: c.setup[id].guide,
    order: c.setup[id].order,
  }));
  const safeguards = c.safeguards.flatMap((s) => {
    const need = needOf(c, a, s);
    const status = standing(c, a, s.id);
    if (need.kind === "skip" || status === "yes") return [];
    if (status === "" && need.kind === "optional" && !need.list) return [];
    return [{
      ...own(s.id),
      id: s.id,
      title: s.title,
      status,
      next: say(status === "unsure" ? s.find : s.next, solo),
      gaps: gapsIn(c, a, s.id),
      optional: need.kind === "optional" ? need.reason : undefined,
      advice: s.need === "advice",
      guide: s.guide,
      hard: s.hard,
      order: s.order,
    }];
  });
  const every = EVERY[a.pace || "steady"];
  let n = 0;
  let ahead = 0;
  return [...setup, ...safeguards]
    .sort((x, y) => x.order - y.order)
    .map(({ order: _, ...item }) => {
      if (item.date) return item;
      ahead += ++n > 3 ? every : Math.ceil(every / 2);
      let date = addDays(a.from || madeOn, ahead);
      while ([0, 6].includes(new Date(`${date}T00:00:00Z`).getUTCDay()) || date.endsWith("-01-01")) date = addDays(date, 1);
      return { ...item, date, suggested: true };
    });
}

/** The next step in words, with the visitor's own open rows named. */
export const nextStep = (item: OpenItem) =>
  item.gaps.length ? `${item.next} Still open or not sure: ${listed(item.gaps)}.` : item.next;

const bareCompany = (r: CompanyRow) => !r.name.trim() && !r.second && !r.promise;
const bareDevice = (r: DeviceRow) => !r.name.trim() && !r.encrypted;

/**
 * Makes the quick answers into a whole set: the companies and equipment that
 * the ticked places already tell us about, and starting guesses for things that
 * aren't claims. Fills only what is empty, says what it guessed, and never
 * touches a safeguard.
 */
export function fillIn(c: BuilderContent, a: Answers, today: string): Answers {
  const assumed = new Set(a.assumed);
  const has = (id: string | undefined) => a.places.some((p) => id && c.places.find((x) => x.id === p.id && (x.company === id || x.device === id)));
  const tied = (key: "company" | "device") => [...new Set(c.places.flatMap((p) => p[key] ?? []))];

  const companies = a.companies.filter((r) => !tied("company").includes(r.id) || has(r.id) || !bareCompany(r));
  for (const id of tied("company")) if (has(id) && !companies.some((r) => r.id === id)) companies.push({ id, name: "", second: "", promise: "" });

  let devices = a.devices;
  if (!devices.length || assumed.has("devices")) {
    const kept = devices.filter((r) => !bareDevice(r));
    const wanted = c.devices.filter((d) => d.guess || has(d.id)).map((d) => d.id);
    devices = c.devices.flatMap((d) => kept.find((r) => r.id === d.id) ?? (wanted.includes(d.id) ? { id: d.id, name: "", encrypted: "" as const } : []));
    assumed.add("devices");
  }
  const guess = <T,>(id: string, value: T, empty: boolean, start: T): T => {
    if (!empty) return value;
    assumed.add(id);
    return start;
  };
  const risks = { ...a.risks };
  for (const r of c.risks) {
    if (riskOf(a, r.id).rating) continue;
    risks[r.id] = { ...riskOf(a, r.id), rating: r.start };
    assumed.add(`risk:${r.id}`);
  }
  const at = (id: string) => c.companies.findIndex((o) => o.id === id);
  return {
    ...a,
    companies: [...companies].sort((x, y) => (at(x.id) < 0 ? 999 : at(x.id)) - (at(y.id) < 0 ? 999 : at(y.id))),
    devices,
    kinds: guess("kinds", a.kinds, !a.kinds.length && !a.otherKinds.trim(), c.guessKinds),
    cadence: guess("cadence", a.cadence, !a.cadence, c.guessCadence),
    review: guess("review", a.review, !a.review, addYear(today)),
    risks,
    from: a.from || today,
    assumed: [...assumed],
  };
}

/** Once someone changes a guess, it's theirs. */
export function settle(before: Answers, after: Answers): Answers {
  if (!after.assumed.length) return after;
  const same = (id: string) => {
    if (id.startsWith("risk:")) return riskOf(before, id.slice(5)).rating === riskOf(after, id.slice(5)).rating;
    const key = id as "kinds" | "devices" | "cadence" | "review";
    return JSON.stringify(before[key]) === JSON.stringify(after[key]);
  };
  const assumed = after.assumed.filter((id) => !before.assumed.includes(id) || same(id));
  return assumed.length === after.assumed.length ? after : { ...after, assumed };
}

/** Enough typed or ticked that closing the page would hurt. */
export const worthLosing = (a: Answers) =>
  Object.keys(a.records).length > 2 || Object.values(a.records).some((r) => r.note || r.proof) || a.people.length > 0 || !!a.keepFor.trim();

/** Something that shouldn't be typed into a plan. A gentle nudge, not a block. */
export function looksPrivate(text: string): string | null {
  if (/\b\d{3}[- ]\d{2}[- ]\d{4}\b/.test(text)) return "That looks like a Social Security number. Please take it out.";
  if (/\b(?:\d[ -]?){15,16}\b/.test(text)) return "That looks like a card number. Please take it out.";
  if (/\b(password|passcode|pin)\s*(is\b|:|=)/i.test(text)) return "That looks like a password. Please take it out.";
  return null;
}

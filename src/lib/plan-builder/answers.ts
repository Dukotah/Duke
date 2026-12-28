// What the answers mean: which questions apply, what is really in place, and
// what goes on the "not yet" list. No screens here, and nothing about one trade.

import type { Answers, BuilderContent, Link, Need, Rec, RiskAnswer, Safeguard, SetupItem, Status } from "./types";
import { SETUP_ITEMS } from "./types";
import { addDays, listed, say } from "./words";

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
  optional?: string;
  /** Good advice from an agency, but not in the rule itself. */
  advice?: boolean;
  guide?: { slug: string; title: string };
  hard?: boolean;
  source?: Link;
};

/** Contacts that need a phone number from the visitor. */
export const phoneContacts = (c: BuilderContent) => c.contacts.filter((x) => !x.how);

function setupOpen(c: BuilderContent, a: Answers): SetupItem[] {
  const solo = isSolo(a);
  const on: Record<SetupItem, boolean> = {
    lead: !a.office.lead.trim(),
    count: sizeOf(c, a) === "unsure" || countOf(a) === null || countClash(c, a),
    people: !solo && !a.people.some((p) => p.name.trim() || p.job.trim()),
    places: a.places.length === 0,
    devices: a.devices.length === 0,
    companies: a.companies.length === 0,
    risks: c.risks.some((r) => ["", "unsure"].includes(riskOf(a, r.id).rating)),
    contacts: phoneContacts(c).some((x) => !a.incident.phones[x.id]?.trim()),
  };
  return (Object.keys(on) as SetupItem[]).filter((k) => on[k]);
}

/** Everything that isn't a clear Yes, in the order we'd do it. */
export function openItems(c: BuilderContent, a: Answers): OpenItem[] {
  const solo = isSolo(a);
  const who = (id: string) => recordOf(a, id).who.trim() || a.office.lead.trim();
  const setup = setupOpen(c, a).map((id): OpenItem => ({
    id,
    title: say(c.setup[id].title, solo),
    status: id === "count" && a.count.under === "unsure" ? "unsure" : "",
    next: say(c.setup[id].next, solo),
    gaps: [],
    who: who(id),
    date: recordOf(a, id).date,
    guide: c.setup[id].guide,
  }));
  const safeguards = c.safeguards
    .flatMap((s): (OpenItem & { order: number })[] => {
      const need = needOf(c, a, s);
      const status = standing(c, a, s.id);
      if (need.kind === "skip" || status === "yes") return [];
      if (status === "" && need.kind === "optional" && !need.list) return [];
      return [{
        id: s.id,
        title: s.title,
        status,
        next: say(status === "unsure" || status === "" ? s.find : s.next, solo),
        gaps: gapsIn(c, a, s.id),
        who: who(s.id),
        date: recordOf(a, s.id).date,
        optional: need.kind === "optional" ? need.reason : undefined,
        advice: s.need === "advice",
        guide: s.guide,
        hard: s.hard,
        source: s.source,
        order: s.order,
      }];
    })
    .sort((x, y) => Number(!!x.optional) - Number(!!y.optional) || x.order - y.order)
    .map(({ order: _, ...item }) => item);
  return [...setup, ...safeguards];
}

/** The next step in words, with the visitor's own open rows named. */
export const nextStep = (item: OpenItem) =>
  item.gaps.length ? `${item.next} Still open or not sure: ${listed(item.gaps)}.` : item.next;

/** Dates for open items that have none: a few at a time, on weekdays. The visitor asks for these and can change them. */
export function suggestDates(c: BuilderContent, a: Answers, today: string): Record<string, string> {
  const missing = openItems(c, a).filter((i) => !i.date);
  // Lists and names take an hour or two, so they all come first. Protections follow, the most useful ones soonest.
  const lists = missing.filter((i) => (SETUP_ITEMS as readonly string[]).includes(i.id)).length;
  return Object.fromEntries(
    missing.map((item, n) => {
      const i = n - lists;
      const day = addDays(today, i < (lists > 2 ? 0 : 4) ? 14 : i < (lists > 2 ? 4 : 8) ? 30 : i < (lists > 2 ? 9 : 13) ? 60 : 90);
      const weekday = new Date(`${day}T00:00:00Z`).getUTCDay();
      return [item.id, addDays(day, weekday === 6 ? 2 : weekday === 0 ? 1 : 0)];
    }),
  );
}

/** Something that shouldn't be typed into a plan. A gentle nudge, not a block. */
export function looksPrivate(text: string): string | null {
  if (/\b\d{3}[- ]\d{2}[- ]\d{4}\b/.test(text)) return "That looks like a Social Security number. Please take it out.";
  if (/\b(?:\d[ -]?){15,16}\b/.test(text)) return "That looks like a card number. Please take it out.";
  if (/\b(password|passcode|pin)\s*(is\b|:|=)/i.test(text)) return "That looks like a password. Please take it out.";
  return null;
}

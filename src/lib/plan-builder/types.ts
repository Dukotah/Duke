// The shapes the plan builder works with. Nothing here is about one trade: the
// questions, examples, rule links and plan paragraphs are in src/content/builder.

/** One wording, or two when a person who works alone needs their own. */
export type Words = string | { solo: string; staff: string };

export type Link = { label: string; href: string };
export type Choice = { id: string; label: string };

export type Status = "yes" | "partly" | "no" | "unsure";
export type YesNo = "yes" | "no" | "unsure";
export type Size = "solo" | "small" | "mid" | "large";

/** The same small record for every safeguard and every other open item. */
export type Rec = {
  answer: Status | "";
  note: string;
  who: string;
  /** Target date while it's open. */
  date: string;
  /** The day it was last checked, once it's in place. Kept apart, so a target can never turn into a claim. */
  checked: string;
  proof: string;
};

/** A ticked item, or one the visitor added. Added ones have an id like "own-1". */
export type PlaceRow = { id: string; name: string; who: string };
export type DeviceRow = { id: string; name: string; encrypted: YesNo | "" };
export type CompanyRow = { id: string; name: string; second: YesNo | ""; promise: YesNo | "" };
export type Person = { name: string; job: string; opens: string };
export type Rating = "high" | "medium" | "low" | "none" | "unsure";
export type Decision = "reduce" | "accept" | "unsure";
export type RiskAnswer = { rating: Rating | ""; decision: Decision | "" };

export type Answers = {
  office: { name: string; address: string; size: Size | ""; lead: string; opens: string; outside: "no" | "yes" | ""; senior: string; backup: string };
  count: { under: YesNo | ""; number: string; date: string };
  people: Person[];
  kinds: string[];
  otherKinds: string;
  places: PlaceRow[];
  keepFor: string;
  devices: DeviceRow[];
  companies: CompanyRow[];
  records: Record<string, Rec>;
  cadence: string;
  risks: Record<string, RiskAnswer>;
  ownRisk: string;
  incident: { decider: string; states: string[]; otherStates: string; phones: Record<string, string> };
  review: string;
  keptAt: string;
};

export type Need =
  | { kind: "required" }
  /** `list` puts it on the "not yet" list even when nobody answered it. */
  | { kind: "optional"; reason: string; list: boolean }
  | { kind: "skip"; reason: string };

export type Safeguard = {
  id: string;
  group: string;
  title: string;
  ask: Words;
  hint?: Words;
  why: Words;
  /** The office's own rule, as the plan states it. */
  rule: Words[];
  /** What a Yes says, and nothing more than the question asked. */
  yes: Words;
  /** The first thing to do when the answer is Partly or Not yet. */
  next: Words;
  /** The first thing to do when nobody knows. */
  find: Words;
  /** An example of the note, and of the proof. */
  noteExample: string;
  proof: string;
  source: Link;
  /** "small" is optional for an office under the size line. "advice" isn't in the rule. */
  need: "always" | "small" | "advice";
  reason?: string;
  /** Only asked when one of these places is ticked. */
  onlyWith?: { places: string[]; reason: string; inPlan: string };
  guide?: { slug: string; title: string };
  /** Truly hard for a small office, so the "have us do it" link may show. */
  hard?: true;
  /** Our suggested order for fixing things. 1 goes first. */
  order: number;
};

/** Open items that don't come from a safeguard question. */
export const SETUP_ITEMS = ["lead", "count", "people", "places", "devices", "companies", "risks", "contacts"] as const;
export type SetupItem = (typeof SETUP_ITEMS)[number];

export const FIELDS = [
  "officeName", "address", "size", "lead", "outside", "senior", "backup", "people", "under", "number", "counted",
  "kinds", "places", "keepFor", "devices", "companies", "cadence", "risks", "ownRisk", "decider", "states", "phones",
  "review", "keptAt",
] as const;
export type FieldId = (typeof FIELDS)[number];
export type Field = { ask: Words; why: Words; example?: string };

export type Contact = {
  id: string;
  label: string;
  when: Words;
  /** Printed as it is. Without it, the visitor types a phone number. */
  how?: string;
  /** Only when this state is ticked. "other" is for the states that have no row of their own. */
  state?: string;
};

export type BuilderContent = {
  /** Goes in the saved file, so a file from another kind of office isn't mixed up with this one. */
  trade: string;
  read: string;
  fileName: string;
  fields: Record<FieldId, Field>;
  steps: { id: string; title: string; lead: Words }[];
  sizes: { id: Size; label: string }[];
  /** Below this many people, the parts marked "small" are optional. */
  sizeLine: number;
  jobs: string[];
  access: Choice[];
  kinds: Choice[];
  places: Choice[];
  /** With a `plain` note, encryption isn't asked and the plan prints the note. */
  devices: (Choice & { plain?: string })[];
  /** `noLogin` ones have nothing to sign in to. */
  companies: (Choice & { noLogin?: true })[];
  cadences: Choice[];
  states: Choice[];
  groups: Choice[];
  safeguards: Safeguard[];
  risks: { id: string; label: Words; safeguards: string[] }[];
  ratings: { id: Rating; label: string; means: string }[];
  contacts: Contact[];
  setup: Record<SetupItem, { title: Words; next: Words; guide?: { slug: string; title: string } }>;
  /** `still` speaks to the visitor. `inPlan` is the same thing as the plan says it. */
  optionalParts: { skip: string; still: string; inPlan: string; rule: string }[];
  plan: PlanWords;
  sources: Link[];
};

export type PlanWords = {
  title: string;
  listTitle: string;
  draft: string;
  about: Words[];
  readIt: Words[];
  lead: Words;
  leadDuties: Words[];
  leadOutside: string;
  backup: string;
  ownsRest: Words;
  people: Words;
  helpers: Words;
  countUnder: Words[];
  countOver: Words[];
  countUnsure: Words[];
  kinds: Words;
  places: Words;
  devices: Words;
  companies: Words;
  risks: Words[];
  risksWritten: Words[];
  safeguards: Words;
  incidentNeed: { under: string; over: string };
  incidentGoals: Words;
  incidentStart: Words;
  incidentSteps: Words[];
  incidentRoles: Words[];
  incidentContacts: Words;
  incidentAfter: Words[];
  checks: Words[];
  updateWhen: Words[];
  proof: Words[];
  open: Words;
  nothingOpen: Words;
  sign: Words;
  logNote: Words;
  trainingNote: string;
  sources: string;
};

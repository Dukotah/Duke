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
  /** Things we filled in, not claims, until the visitor changes or confirms them. */
  assumed: string[];
  /** How fast the suggested dates come. "" is the steady one. */
  pace: Pace | "";
  /** The day the suggested dates are counted from. */
  from: string;
  /** Computers and phones they use, by setup id, so we can show the right steps. Never printed as a claim. */
  uses: string[];
};

export type SetupNote = {
  /** The protection it helps with. */
  for: string;
  title: string;
  /** Only steps we read on the maker's own page. */
  steps?: string[];
  note?: string;
  /** We couldn't confirm all of it. What to ask the maker. */
  ask?: string;
  maker?: Link;
  /** The maker's page wouldn't open for us, so we don't say we read it. */
  unread?: true;
  guide?: { slug: string; title: string };
  /** The day we read the maker's page, or looked for it. */
  read: string;
};
/** One program or device, by the name visitors pick. Named like the row in `brands`, where there is one. */
export type Setup = { id: string; kind: "email" | "software" | "computer" | "phone" | "storage"; name: string; notes: SetupNote[] };

export type Pace = "fast" | "steady" | "slow";
/** What we may guess. Each risk's rating is "risk:" and its id. Never a safeguard. */
export const GUESSES = ["kinds", "devices", "cadence", "review"] as const;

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
  /** The same claim as a Yes, as one line to tick. */
  tick: Words;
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
export const SETUP_ITEMS = ["count", "places", "companies", "risks"] as const;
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
  /** Printed as it is. Without it, the visitor can type a phone number. */
  how?: string;
  /** Printed when they typed no number. Without it, there's a blank. */
  fallback?: string;
  /** Only when this state is ticked. "other" is for states with no row of their own, "none" for when no state is ticked. */
  state?: string;
};

/** The parts of the plan, in order. */
export const PARTS = ["lead", "hold", "risks", "rules", "open", "incident", "sign"] as const;
export type PartId = (typeof PARTS)[number];
export type DetailId = "office" | "information" | "equipment" | "trouble" | "dates" | `protections-${number}`;

export type BuilderContent = {
  /** Where this site lives, for links inside a file. */
  site: string;
  /** Goes in the saved file, so a file from another kind of office isn't mixed up with this one. */
  trade: string;
  read: string;
  fileName: string;
  fields: Record<FieldId, Field>;
  sizes: { id: Size; label: string }[];
  /** Below this many people, the parts marked "small" are optional. */
  sizeLine: number;
  jobs: string[];
  access: Choice[];
  kinds: Choice[];
  /** `company` is the outside company that place means, and `device` the equipment. */
  places: (Choice & { company?: string; device?: string })[];
  /** With a `plain` note, encryption isn't asked and the plan prints the note. */
  devices: (Choice & { plain?: string; guess?: true })[];
  /** Common names to pick on the quick path, for these rows of `companies`. */
  brands: { company: string; ask: Words; names: string[] }[];
  /** The settings to turn on in each program, and how to ask about each kind. */
  setups: Setup[];
  setupKinds: { id: Setup["kind"]; ask: string }[];
  guessKinds: string[];
  guessCadence: string;
  /** How we name each guess, on the screen and in the plan. */
  guesses: { kinds: string; devices: string; cadence: string; review: string; risks: string; dates: string };
  /** A plain way to count people. */
  countHow: string;
  quick: { office: string; files: string; places: string; checklist: string };
  details: { id: DetailId; title: string; adds: string }[];
  /** Each part of the rule, and where the plan covers it. */
  coverage: { rule: string; asks: string; parts: PartId[]; safeguards: string[]; optional?: true; /** We wrote all of it, so no blank of theirs is part of it. */ fixed?: true }[];
  /** `noLogin` ones have nothing to sign in to. */
  companies: (Choice & { noLogin?: true; /** How a blank asks for its name, when the label alone would read oddly. */ called?: string })[];
  cadences: Choice[];
  states: Choice[];
  groups: Choice[];
  safeguards: Safeguard[];
  risks: { id: string; label: Words; safeguards: string[]; start: Rating }[];
  ratings: { id: Rating; label: string; means: string }[];
  contacts: Contact[];
  setup: Record<SetupItem, { title: Words; next: Words; order: number; guide?: { slug: string; title: string } }>;
  /** `still` speaks to the visitor. `inPlan` is the same thing as the plan says it. */
  optionalParts: { skip: string; still: string; inPlan: string; rule: string }[];
  plan: PlanWords;
  folder: FolderWords;
  sources: Link[];
};

export type PlanWords = {
  title: string;
  listTitle: string;
  draft: string;
  about: Words[];
  lead: Words;
  leadOutside: string;
  backup: string;
  people: Words;
  helpers: Words;
  countUnder: Words;
  countOver: Words;
  countUnsure: Words;
  companies: Words;
  risks: Words;
  risksTable: Words[];
  rules: Words;
  open: Words;
  nothingOpen: Words;
  incidentNeed: { under: string; over: string };
  incidentStart: Words;
  incidentSteps: Words[];
  incidentRoles: Words;
  incidentHelper: Words;
  incidentAfter: Words;
  review: Words;
  sign: Words;
  coverage: Words;
  proofNote: Words;
  records: Words[];
  logNote: Words;
  trainingNote: string;
  sources: string;
};

/** The other papers in the full folder. */
export type FolderWords = {
  staff: { title: string; start: string; rules: string[]; sign: string };
  letter: {
    title: string;
    intro: Words;
    /** Asked of every company, unless its own list says otherwise. */
    asks: Record<string, string>;
    /** What to call each kind of company, what it does for us, and its own questions. The keys of `asks` in `leave` aren't asked. */
    kinds: { id: string; does: string; more: string[]; leave?: string[] }[];
    /** Who to write to, when the name they picked is a product. */
    makers: Record<string, string>;
    close: string;
    tracker: Words;
  };
  training: { title: string; topics: Words[]; cover: string; solo: string; signing: string };
  /** `names` is what to call a program they didn't name. */
  log: { title: string; note: Words; names: Record<string, string>; rows: { what: Words; /** Only when this protection applies. */ only?: string; /** Only when one of these places is ticked. */ places?: string[] }[] };
  equipment: { title: string; note: string };
};

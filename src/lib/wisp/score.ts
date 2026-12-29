import { QUESTIONS, type Question, type QuestionId } from "./questions";

export const ANSWERS = ["yes", "partly", "no", "unsure"] as const;
export type Answer = (typeof ANSWERS)[number];

export const UNDER_5K = ["yes", "no", "unsure"] as const;
export type Under5k = (typeof UNDER_5K)[number];

/** People in the office: 1, 2 to 3, 4 to 10, more than 10. */
export const SIZES = ["solo", "small", "mid", "large"] as const;
export type Size = (typeof SIZES)[number];

export type CheckState = {
  under5k: Under5k | null;
  size: Size | null;
  answers: Partial<Record<QuestionId, Answer>>;
  /** Exactly what they typed, so a half-typed number survives a refresh. */
  hourly: string;
  view: "questions" | "result";
};

export const EMPTY_STATE: CheckState = {
  under5k: null,
  size: null,
  answers: {},
  hourly: "",
  view: "questions",
};

/** Only a clear "yes, fewer than 5,000" makes anything optional. */
export function isExempt(s: Pick<CheckState, "under5k">): boolean {
  return s.under5k === "yes";
}

export function applies(q: Question, exempt: boolean): boolean {
  return !(exempt && q.optionalUnder5k);
}

export type Score = {
  exempt: boolean;
  /** Out of all 15. */
  inPlace: number;
  total: number;
  /** Out of the ones this office has to do. */
  applicable: number;
  applicableInPlace: number;
  /** Required and not a clear yes, in the order we'd fix them. */
  open: Question[];
};

export function score(s: CheckState): Score {
  const exempt = isExempt(s);
  const required = QUESTIONS.filter((q) => applies(q, exempt));
  const open = required.filter((q) => s.answers[q.id] !== "yes").sort((a, b) => a.order - b.order);
  return {
    exempt,
    inPlace: QUESTIONS.filter((q) => s.answers[q.id] === "yes").length,
    total: QUESTIONS.length,
    applicable: required.length,
    applicableInPlace: required.length - open.length,
    open,
  };
}

/** What still needs an answer before there is a result. Optional ones may stay blank. */
export function unanswered(s: CheckState): ("under5k" | "size" | QuestionId)[] {
  const exempt = isExempt(s);
  return [
    ...(s.under5k ? [] : (["under5k"] as const)),
    ...(s.size ? [] : (["size"] as const)),
    ...QUESTIONS.filter((q) => applies(q, exempt) && !s.answers[q.id]).map((q) => q.id),
  ];
}

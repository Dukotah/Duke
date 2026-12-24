// Do it yourself, or hire it out? Straight arithmetic, shown in full on screen.
// It has to be able to say "do it yourself".

import { GAP_VISIT_MAX_OPEN, PRICES, dollars } from "@/content/compliance/prices";
import type { Question } from "./questions";
import type { CheckState, Size } from "./score";

/** Hiring still takes the office's time, for intake and training. */
export const OWN_HOURS_WHEN_HIRING = 2.5;

/** The hours are estimates, so a gap this small is not a real answer. */
export const TOSS_UP_SHARE = 0.15;

export type Offer =
  | { kind: "none" }
  | { kind: "talk" }
  | { kind: "price"; name: "Gap Visit" | "Setup"; price: number };

/** A Gap Visit doesn't include writing a plan, so an office without one gets the Setup price however few items are open. */
export function offerFor(size: Size, openItems: number, hasPlan = true): Offer {
  if (openItems <= 0) return { kind: "none" };
  if (size === "large") return { kind: "talk" };
  if (hasPlan && openItems <= GAP_VISIT_MAX_OPEN) return { kind: "price", name: "Gap Visit", price: PRICES.gapVisit };
  return { kind: "price", name: "Setup", price: size === "mid" ? PRICES.setupMid : PRICES.setupSmall };
}

const toQuarter = (h: number) => Math.round(h * 4) / 4;

/**
 * Hours to close one item. We only have figures for 1 person and for 5. Two or
 * three people get the lower, one-person figure, which leans toward doing it
 * yourself. Over 10 there is no figure. "Partly" counts as half.
 */
export function itemHours(q: Question, size: Size, answer: CheckState["answers"][Question["id"]]): number | null {
  if (size === "large") return null;
  const full = size === "mid" ? q.hours.five : q.hours.solo;
  return answer === "partly" ? full / 2 : full;
}

/** Total, to the nearest quarter hour, so the cost can be checked by hand. */
export function totalHours(open: Question[], size: Size, answers: CheckState["answers"]): number | null {
  if (size === "large") return null;
  return toQuarter(open.reduce((sum, q) => sum + (itemHours(q, size, answers[q.id]) ?? 0), 0));
}

/**
 * How much of the total is for items that are optional under 5,000 people. An
 * office that isn't sure of its count needs to see this next to the total.
 */
export function optionalHours(open: Question[], size: Size, answers: CheckState["answers"]): number | null {
  return totalHours(
    open.filter((q) => q.optionalUnder5k),
    size,
    answers,
  );
}

export type Verdict = "diy" | "toss-up" | "hire";

export type Comparison = {
  diyCost: number;
  price: number;
  ownTimeCost: number;
  hireCost: number;
  /** Always positive. */
  difference: number;
  verdict: Verdict;
};

export function compareCosts({ hours, hourly, price }: { hours: number; hourly: number; price: number }): Comparison {
  const diyCost = Math.round(hours * hourly);
  const ownTimeCost = Math.round(OWN_HOURS_WHEN_HIRING * hourly);
  const hireCost = price + ownTimeCost;
  const difference = Math.abs(diyCost - hireCost);
  const close = difference <= TOSS_UP_SHARE * Math.max(diyCost, hireCost);
  return {
    diyCost,
    price,
    ownTimeCost,
    hireCost,
    difference,
    verdict: close ? "toss-up" : diyCost < hireCost ? "diy" : "hire",
  };
}

/** A usable hourly value, or null. Accepts "$150" and "1,000". */
export function parseHourly(raw: string): number | null {
  const cleaned = raw.trim().replace(/^\$/, "").replace(/,/g, "").trim();
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const n = Number(cleaned);
  return n >= 1 && n <= 5000 ? n : null;
}

export { dollars };
export const hoursText = (h: number) => `${h} ${h === 1 ? "hour" : "hours"}`;
/**
 * For one item. Never rounded, so the list adds up to the total. Only the total
 * is rounded. Half of a quarter hour shows as 7.5 minutes.
 */
export const itemTime = (h: number) => (h < 1 ? `${h * 60} minutes` : hoursText(h));

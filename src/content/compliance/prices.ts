// Every price the public site shows. The WISP Check does its sums with these too.
// Change a number here and it changes everywhere, including structured data.

import { HEALTH, MORTGAGE } from "./open";

/** One-time and monthly prices, in dollars. */
export const PRICES = {
  setupSmall: 950, // 1 to 3 people
  setupMid: 1500, // 4 to 10 people
  gapVisit: 350, // a written plan, and GAP_VISIT_MAX_OPEN or fewer open items
  upkeepSmall: 125, // a month, 1 to 3 people
  upkeepMid: 250, // a month, 4 to 10 people
} as const;

export const GAP_VISIT_MAX_OPEN = 3;

export const dollars = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Lowest and highest one-time price, for serviceSchema({ offer }). */
export const ONE_TIME_RANGE = { low: PRICES.gapVisit, high: PRICES.setupMid };

export type PriceRow = { name: string; who: string; price: string; unit: string };

const setupRows: PriceRow[] = [
  { name: "Setup", who: "1 to 3 people", price: dollars(PRICES.setupSmall), unit: "one time" },
  { name: "Setup", who: "4 to 10 people", price: dollars(PRICES.setupMid), unit: "one time" },
  { name: "Gap Visit", who: `A written plan, and ${GAP_VISIT_MAX_OPEN} or fewer open items`, price: dollars(PRICES.gapVisit), unit: "one time" },
];
const moreThanTen: PriceRow = { name: "Any of these", who: "More than 10 people", price: "Quote", unit: "" };

/** Tax and mortgage offices. */
export const officePrices: PriceRow[] = [
  ...setupRows,
  { name: "Upkeep", who: "1 to 3 people", price: dollars(PRICES.upkeepSmall), unit: "a month" },
  { name: "Upkeep", who: "4 to 10 people", price: dollars(PRICES.upkeepMid), unit: "a month" },
  moreThanTen,
];

/** Dental, therapy and chiropractic offices. Upkeep has no posted price for them. */
export const healthPrices: PriceRow[] = [
  ...setupRows,
  { name: "Upkeep", who: "Any size", price: "Ask for a price", unit: "" },
  moreThanTen,
];

const upkeepFor = MORTGAGE ? "Tax or mortgage" : "Tax";

/** Pages for every kind of office: the home page, /pricing and /services. */
export const allPrices: PriceRow[] = !HEALTH ? officePrices : [
  ...setupRows,
  { name: "Upkeep", who: `${upkeepFor}, 1 to 3 people`, price: dollars(PRICES.upkeepSmall), unit: "a month" },
  { name: "Upkeep", who: `${upkeepFor}, 4 to 10 people`, price: dollars(PRICES.upkeepMid), unit: "a month" },
  { name: "Upkeep", who: "Dental, therapy or chiropractic", price: "Ask for a price", unit: "" },
  moreThanTen,
];

/** The newsletter service at /services/email-marketing. That page isn't in the menu or search. */
export const newsletterPrices: PriceRow[] = [
  { name: "Start", who: "Account, template, list and signup form", price: dollars(250), unit: "one time" },
  { name: "Essentials", who: "1 email a month", price: dollars(195), unit: "a month" },
  { name: "Growth", who: "2 emails a month, and a welcome series", price: dollars(395), unit: "a month" },
  { name: "Full Service", who: "An email each week", price: dollars(695), unit: "a month" },
];

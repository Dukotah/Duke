// Turning content wording into finished sentences.

import type { Words } from "./types";

// A blank to fill in travels through the plan as ⟦label⟧, so the page, the print
// view and the Word file can each mark it. Visitors can't type these characters:
// answers.ts takes them out.
export const blank = (label: string) => `⟦${label}⟧`;
export const isBlank = (s: string) => /^⟦[^⟧]*⟧$/.test(s);

export type Run = { text: string; blank: boolean };
/** Splits a sentence into plain text and blanks. Blanks come out in [brackets]. */
export function runs(s: string): Run[] {
  return s
    .split(/(⟦[^⟧]*⟧)/)
    .filter(Boolean)
    .map((t) => (isBlank(t) ? { text: `[${t.slice(1, -1)}]`, blank: true } : { text: t, blank: false }));
}
export const plain = (s: string) => runs(s).map((r) => r.text).join("");

const ALONE: [RegExp, string][] = [
  [/\bwe are\b/gi, "I am"],
  [/\bwe were\b/gi, "I was"],
  // "We can both sign" means the office and the other company, so it stays.
  [/\bwe\b(?! can both\b)/gi, "I"],
  [/\bOurs\b/g, "Mine"],
  [/\bours\b/g, "mine"],
  [/\bOur\b/g, "My"],
  [/\bour\b/g, "my"],
  [/\bus\b/g, "me"],
];

/** One wording for this office. A single wording that says "we" says "I" for a person who works alone. */
export function say(words: Words, solo: boolean): string {
  if (typeof words !== "string") return solo ? words.solo : words.staff;
  return solo ? ALONE.reduce((s, [from, to]) => s.replace(from, to), words) : words;
}

/** Puts answers in the {places}. One with no answer becomes a blank with its own label. */
export function fill(s: string, values: Record<string, string>, labels: Record<string, string> = {}): string {
  return s.replace(/\{([\w.]+)\}/g, (_, key: string) => values[key]?.trim() || blank(labels[key] ?? key));
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** True for a real calendar day written 2027-01-15. */
export function isDay(s: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return +m[1] >= 1900 && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
}

/** "2027-01-15" as "January 15, 2027". Never goes through the visitor's time zone. */
export function longDate(day: string): string {
  if (!isDay(day)) return "";
  const [y, m, d] = day.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** "Jan 15, 2027", for narrow tables. */
export const shortDate = (day: string) => longDate(day).replace(/^(\w{3})\w*/, "$1");

export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

export function addYear(day: string): string {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y + 1, m - 1, m === 2 && d === 29 ? 28 : d)).toISOString().slice(0, 10);
}

/** Today where the visitor is. */
export function today(now = new Date()): string {
  const two = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

/** "a, b and c" */
export const listed = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

// One quiet line under each quick screen: what these answers changed in the plan.

import { countOf, isSolo, needOf, openItems, sizeOf, standing } from "./answers";
import type { Answers, BuilderContent } from "./types";
import { listed } from "./words";

const some = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function officeLine(c: BuilderContent, a: Answers): string {
  const size = sizeOf(c, a);
  return [
    a.office.size && (isSolo(a) ? "It's written for one person, with no staff pages." : "It has a page for who can open what, and a training sign-in sheet."),
    size === "under" && "Four parts of the rule are marked optional.",
    size === "over" && "Every part of the rule is in it.",
    a.count.under === "unsure" && "Nothing is optional yet, and counting is on your “not yet” list.",
    a.count.under && size === "under" && countOf(a) !== null && "Your count is in part 2.",
    a.office.lead.trim() && `${a.office.lead.trim()} is named as the person in charge.`,
  ].filter(Boolean).join(" ");
}

export function filesLine(c: BuilderContent, a: Answers): string {
  if (!a.places.length && !a.companies.length) return "";
  const names = a.companies.map((r) => r.name.trim()).filter(Boolean);
  const paper = c.safeguards.find((g) => g.onlyWith);
  return [
    a.places.length > 0 && `Part 2 lists ${some(a.places.length, "place", "places")} you keep client files.`,
    names.length > 0 && `${listed(names)} ${names.length === 1 ? "is" : "are"} on your list of outside companies.`,
    paper && a.places.length > 0 && (needOf(c, a, paper).kind === "skip" ? "The rule about locking up paper is left out." : "There's a rule about locking up paper."),
  ].filter(Boolean).join(" ");
}

export function checklistLine(c: BuilderContent, a: Answers, day: string): string {
  const done = c.safeguards.filter((g) => needOf(c, a, g).kind !== "skip" && standing(c, a, g.id) === "yes").length;
  const open = openItems(c, a, day).length;
  if (!done) return `Nothing says “In place” yet. ${some(open, "thing goes", "things go")} on your “not yet” list, with a first step and a date.`;
  return `${some(done, "rule says", "rules say")} “In place.” ${open ? `${some(open, "thing is", "things are")} on your “not yet” list, with a first step and a date.` : "Nothing is on your “not yet” list."}`;
}

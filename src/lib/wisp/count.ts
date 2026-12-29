// The two counts from our guide on the 5,000 line (16 CFR 314.6): clients, and
// everyone on file. The rule doesn't say how to count spouses and dependents in
// a tax office, so when the two counts land on different sides, we say so.

export const LINE = 5000;

export const COUNT_ROWS = [
  { id: "now", client: true, label: "Individual clients this year", help: "Each person who hired you, once. Not returns, and not companies." },
  { id: "past", client: true, label: "Past clients whose files you still have", help: "On paper, in the software, in email or on an old drive. Leave out anyone counted above." },
  { id: "spouse", client: false, label: "Spouses you haven't counted yet", help: "On a joint return, count the other person here." },
  { id: "dependent", client: false, label: "Children and other dependents", help: "Each one once, however many years they're on." },
  { id: "other", client: false, label: "Anyone else whose details you hold", help: "Partners, employees or beneficiaries named in a client's file, and people who sent papers but never hired you." },
] as const;
export type CountId = (typeof COUNT_ROWS)[number]["id"];

/** "1,200" is 1200. Null for anything that isn't a whole number. */
export function readCount(text: string): number | null {
  const t = text.trim().replace(/,/g, "");
  return /^\d{1,7}$/.test(t) ? Number(t) : null;
}

export type CountResult = { clients: number; everyone: number; side: "under" | "between" | "over" };

/** Null until at least one box has a number, or while one can't be read. */
export function countUp(typed: Partial<Record<CountId, string>>): CountResult | null {
  let clients = 0;
  let everyone = 0;
  let any = false;
  for (const r of COUNT_ROWS) {
    const text = typed[r.id] ?? "";
    if (!text.trim()) continue;
    const n = readCount(text);
    if (n === null) return null;
    any = true;
    everyone += n;
    if (r.client) clients += n;
  }
  if (!any || !everyone) return null;
  return { clients, everyone, side: clients >= LINE ? "over" : everyone >= LINE ? "between" : "under" };
}

/** What each result means. The page lists all three, so the words are there without a script. */
export const SIDES: Record<CountResult["side"], { title: string; body: string }> = {
  under: {
    title: "Fewer than 5,000. Four parts of the rule are optional for you.",
    body: "You still need a written security plan and the rest of the rule. Write down the number and today's date, and count again each year.",
  },
  between: {
    title: "Your clients are under 5,000, but everyone on file isn't.",
    body: "The rule doesn't say how a tax office counts spouses and dependents. Until an attorney tells you otherwise, treat all four parts as required.",
  },
  over: {
    title: "5,000 or more. No part of the rule is optional for you because of size.",
    body: "Files you no longer need still count. Once they're safely destroyed, backups included, you can count again.",
  },
};

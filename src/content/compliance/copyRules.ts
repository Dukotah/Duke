// The copy rules a computer can check. Page tests call findCopyProblems on their
// rendered HTML. The rest of the rules are in src/components/compliance/README.md.

import { allPrices, newsletterPrices } from "./prices";

const RULES: [RegExp, string][] = [
  [/[\u2013\u2014]|&[mn]dash;/, "em or en dash"],
  [/\bcompliant\b/i, "“compliant” reads as a promise"],
  [/\bcertif(y|ied|ication)\b/i, "“certified”"],
  [/\bguarantee/i, "“guaranteed”"],
  [/audit[- ]proof/i, "“audit-proof”"],
  [/lose your PTIN|PTIN (will|could|may|can) be (denied|revoked)/i, "PTIN scare"],
];

/** The words a visitor sees or hears, without tags, scripts and styles. */
export function visibleText(html: string): string {
  const labels = [...html.matchAll(/\b(?:alt|aria-label|title|placeholder)="([^"]*)"/g)].map((m) => m[1]);
  const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
  return `${text} ${labels.join(" ")}`;
}

const posted = new Set([...allPrices, ...newsletterPrices].map((p) => p.price));

/**
 * Dollar amounts on a page that aren't in prices.ts, so a price we haven't
 * posted can't slip in. Pass the amounts a page quotes from another company as `cited`.
 */
export function unpostedPrices(html: string, cited: string[] = []): string[] {
  const amounts = visibleText(html).match(/\$\s?\d[\d,]*(?:\.\d+)?/g) ?? [];
  return amounts.map((a) => a.replace(/\s|,$/g, "")).filter((a) => !posted.has(a) && !cited.includes(a));
}

/** An empty list means no problem found. It does not mean the copy is right. */
export function findCopyProblems(html: string): string[] {
  const text = visibleText(html);
  return RULES.flatMap(([re, why]) => {
    const at = text.search(re);
    return at < 0 ? [] : [`${why}: "...${text.slice(Math.max(0, at - 40), at + 40).trim()}..."`];
  });
}

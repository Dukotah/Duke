import { escapeHtml, truncate } from "./escape-html";

/**
 * Visitor-supplied values on their way into an outgoing email.
 *
 * Two separate risks: markup injection into the message we read, and our own
 * auto-replies being used to deliver a stranger's words (a link, a pitch) to
 * an address they typed in. Escaping covers the first; `greetingName` and
 * `knownTool` cover the second.
 */

/** Any value, as bounded HTML-safe text. Non-text input becomes "". */
export function htmlText(value: unknown, maxLen = 300): string {
  if (typeof value !== "string" && typeof value !== "number") return "";
  return escapeHtml(truncate(String(value).trim(), maxLen));
}

/** Any value, as a single bounded line for a subject header (plain text). */
export function subjectText(value: unknown, maxLen = 120): string {
  if (typeof value !== "string" && typeof value !== "number") return "";
  return truncate(String(value).replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim(), maxLen);
}

/** HTML-safe name for an auto-reply greeting, or `fallback` if it isn't name-like. */
export function greetingName(value: unknown, fallback = "there"): string {
  if (typeof value !== "string") return fallback;
  const name = value.trim();
  if (!name || name.length > 60) return fallback;
  // Letters and marks from any script, plus the punctuation real names use.
  // A dot must end a word ("J. Smith", "Jr."), so "evil.com" is not a name.
  if (!/^[\p{L}\p{M}'’\-, ]+(?:\.(?=\s|,|$)[\p{L}\p{M}'’\-, ]*)*$/u.test(name)) return fallback;
  return escapeHtml(name);
}

const KNOWN_TOOLS = [
  "IT Risk Quiz",
  "Instant site audit",
  "Website Audit Tool",
  "Website Cost Estimator",
  "Missed-Call Calculator",
];

/** The tool's own name if we recognise it, else a neutral phrase. */
export function knownTool(label: unknown): string {
  return KNOWN_TOOLS.find((tool) => tool === label) ?? "website tool";
}

/** One plain address: no lists, display names, whitespace or markup. */
export function isPlainEmail(value: unknown): value is string {
  return typeof value === "string" && value.length <= 254 && /^[^\s@<>()",;:\\[\]]+@[^\s@<>()",;:\\[\]]+\.[^\s@<>()",;:\\[\]]+$/.test(value);
}

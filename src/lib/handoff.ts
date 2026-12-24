import { randomUUID } from "crypto";
import { after } from "next/server";
import { htmlText, isPlainEmail, subjectText } from "@/lib/emailText";

/**
 * Hands a website lead to the CRM (POST {CRM_CAPTURE_URL}).
 *
 * Nothing here can slow or fail a visitor's request: the first try starts at
 * once, after() keeps the function alive for the retries, and no error escapes.
 * There is no durable queue. If every try fails, Duke gets an email that says
 * so and carries the lead. If the platform kills the function first, the email
 * the route already sent is the only record.
 *
 * saveLeadNow is the exception: it waits, and says whether the CRM has the lead.
 */

const DEFAULT_URL = "https://crm.copperbaytech.com/api/crm/capture";
const TRY_TIMEOUT_MS = 4000;
const RETRY_WAITS_MS = [1000, 3000, 8000];
// For saveLeadNow, where someone is watching the button: 15 seconds at worst.
const SHORT_WAITS_MS = [1000, 2000];
const EMAIL_TIMEOUT_MS = 5000;
const EMAIL_RETRY_WAIT_MS = 1500;
const OWNER = "contact@copperbaytech.com";

export type LeadType = "check" | "contact" | "booking" | "chat" | "tool";

export interface HandoffLead {
  leadType: LeadType;
  name: string; // the business, or the person when there is no business
  contactName?: string;
  email: string;
  phone?: string;
  website?: string;
  source: string;
  service?: string;
  openItems?: number; // WISP Check only: a count, never the answers
  message?: string;
  /** They ticked the reminder box. Only for saveLeadNow, and the time is ours, not the browser's. */
  consent?: { reminders: true; at: string; page: string; wording: string };
}

type Payload = HandoffLead & { submissionId: string };
type Outcome = { ok: true } | { ok: false; reason: string; tries: number };

const captureToken = () => process.env.CRM_CAPTURE_TOKEN?.trim() ?? "";

/** Off until CRM_CAPTURE_TOKEN is set. Routes keep writing the local copy while it is off. */
export function handoffEnabled(): boolean {
  return captureToken() !== "";
}

/**
 * Show the reminder box and accept requests from it? Only when WISP_REMINDERS is
 * exactly "on" and the CRM handoff is on, since the local copy can't store consent.
 */
export function remindersEnabled(): boolean {
  return process.env.WISP_REMINDERS?.trim() === "on" && handoffEnabled();
}

/** Extra line for Duke's normal lead email. Empty while the handoff is off. */
export function crmEmailNote(): string {
  return handoffEnabled()
    ? "<p><strong>CRM:</strong> This lead is on its way to the CRM. If the CRM doesn't take it, you'll get a second email.</p>"
    : "";
}

const clip = (value: string | undefined, max: number) => value?.trim().slice(0, max).trim() || undefined;

/** Copies the contract's fields one by one, so nothing extra can ride along. */
function toPayload(lead: HandoffLead): Payload {
  const n = lead.openItems;
  return {
    submissionId: randomUUID(),
    leadType: lead.leadType,
    name: clip(lead.name, 200) ?? lead.email,
    contactName: clip(lead.contactName, 200),
    email: lead.email.trim(),
    phone: clip(lead.phone, 60),
    website: clip(lead.website, 2048),
    source: clip(lead.source, 300) ?? "Website",
    service: clip(lead.service, 200),
    openItems: n !== undefined && Number.isInteger(n) && n >= 0 && n <= 15 ? n : undefined,
    message: clip(lead.message, 2000),
    consent: lead.consent,
  };
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function postToCrm(payload: Payload, waits = RETRY_WAITS_MS): Promise<Outcome> {
  const url = process.env.CRM_CAPTURE_URL?.trim() || DEFAULT_URL;
  let reason = "";
  for (let i = 0; i <= waits.length; i++) {
    if (i > 0) await wait(waits[i - 1]);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${captureToken()}`, "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        // Following a redirect could turn this into a GET of a login page that answers 200.
        redirect: "manual",
        signal: AbortSignal.timeout(TRY_TIMEOUT_MS),
      });
      if (res.status === 200 || res.status === 201) {
        if (!payload.consent) return { ok: true };
        // A CRM from before the handoff also answers 200, but it drops the consent.
        const answer = await res.json().catch(() => null);
        return answer?.ok === true ? { ok: true } : { ok: false, reason: "no clear yes", tries: i + 1 };
      }
      reason = `HTTP ${res.status}`;
      if (res.status !== 429 && res.status < 500) return { ok: false, reason, tries: i + 1 };
    } catch (err) {
      // Only the kind of error: the text of a bad-header error contains the token.
      reason = err instanceof Error && err.name === "TimeoutError" ? "no answer in time" : "could not connect";
    }
  }
  return { ok: false, reason, tries: waits.length + 1 };
}

const ROWS: [keyof Payload, string][] = [
  ["name", "Business"],
  ["contactName", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["website", "Website"],
  ["service", "Service"],
  ["openItems", "Open items"],
  ["source", "Source"],
  ["message", "Message"],
];

function leadHtml(payload: Payload): string {
  return ROWS.filter(([key]) => payload[key] !== undefined)
    .map(([key, label]) => `<p><strong>${label}:</strong> ${htmlText(payload[key], 12000).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

async function emailOwner(payload: Payload, subject: string, intro: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  let reason = "RESEND_API_KEY is not set";
  for (let i = 0; apiKey && i < 2; i++) {
    if (i > 0) await wait(EMAIL_RETRY_WAIT_MS);
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
        body: JSON.stringify({
          from: `Copper Bay Tech <${OWNER}>`,
          to: [OWNER],
          ...(isPlainEmail(payload.email) ? { reply_to: payload.email } : {}),
          subject: `${subject}: ${subjectText(payload.name)}`,
          html: `${intro}${leadHtml(payload)}`,
        }),
      });
      if (res.ok) return;
      reason = `HTTP ${res.status}`;
    } catch {
      reason = "could not reach Resend";
    }
  }
  console.error(`Lead handoff ${payload.submissionId}: email to owner failed (${reason})`);
}

async function deliver(payload: Payload): Promise<void> {
  const outcome = await postToCrm(payload);
  if (outcome.ok) return;
  console.error(`Lead handoff ${payload.submissionId}: CRM did not take it (${outcome.reason}, tries: ${outcome.tries})`);
  await emailOwner(
    payload,
    "The CRM did not take this lead",
    `<h2>The CRM did not take this lead</h2><p>Reason: ${outcome.reason}. Tries: ${outcome.tries}. It won't be tried again. Check whether it's in the CRM, and add it by hand if not.</p>`,
  );
}

/**
 * Send a lead to the CRM without making the caller wait. Never throws.
 * `announce` also emails Duke the lead now, for routes with no email of their own.
 */
export function handOffLead(lead: HandoffLead, { announce = false } = {}): void {
  const payload = toPayload(lead);
  const work = Promise.all([
    deliver(payload),
    announce && emailOwner(payload, "New website lead", `<h2>New website lead</h2>${crmEmailNote()}`),
  ]).catch(() => console.error(`Lead handoff ${payload.submissionId}: unexpected error`));
  try {
    after(work);
  } catch {
    // Not inside a request. The work is already running.
  }
}

/**
 * Send a lead to the CRM and wait for the answer. True only once the CRM says it
 * has it. False can also mean it was saved but we never heard back. Sends no
 * email: the person is told it failed, so their details go nowhere else.
 */
export async function saveLeadNow(lead: HandoffLead): Promise<boolean> {
  if (!handoffEnabled()) return false;
  const payload = toPayload(lead);
  const outcome = await postToCrm(payload, SHORT_WAITS_MS);
  if (!outcome.ok) {
    console.error(`Lead handoff ${payload.submissionId}: not saved (${outcome.reason}, tries: ${outcome.tries})`);
  }
  return outcome.ok;
}

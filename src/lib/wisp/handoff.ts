// What leaves the browser when someone presses send, and nothing else.
//
// /api/contact emails the message and stores it in the CRM, and nothing deletes
// it later. The reminder box posts there too, but its details only go to the
// CRM. So the answers, the list of gaps and the office's size stay behind.
// This function never receives them: it only takes a count.

import { isPlainEmail } from "@/lib/emailText";
import type { ReminderTick } from "./reminders";

export type Contact = { name: string; business: string; email: string; phone: string };
export type ContactField = keyof Contact;

export type HandoffBody = Contact & { service: string; message: string };

export function buildHandoff(contact: Contact, openItems: number): HandoffBody {
  return {
    name: contact.name.trim(),
    business: contact.business.trim(),
    email: contact.email.trim(),
    phone: contact.phone.trim(),
    service: "WISP Check",
    message: `Number of open items: ${openItems}`,
  };
}

/** The same body, labelled for the screen. Every key must appear here. */
export const HANDOFF_LABELS: Record<keyof HandoffBody, string> = {
  name: "Name",
  business: "Office",
  email: "Email",
  phone: "Phone",
  service: "About",
  message: "Message",
};

export function contactProblems(c: Contact): Partial<Record<ContactField, string>> {
  const problems: Partial<Record<ContactField, string>> = {};
  if (!c.name.trim()) problems.name = "Enter a name.";
  if (!c.business.trim()) problems.business = "Enter the office name.";
  if (!isPlainEmail(c.email.trim())) problems.email = "Enter an email address, like name@example.com.";
  return problems;
}

export type SendResult = "sent" | "busy" | "failed";

/** With `consent` it asks for reminders, and only counts as sent once the server says it saved them. */
export async function sendHandoff(body: HandoffBody & { consent?: ReminderTick }, post: typeof fetch = fetch): Promise<SendResult> {
  try {
    const res = await post("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) return !body.consent || (await res.json()).saved === true ? "sent" : "failed";
    return res.status === 429 ? "busy" : "failed";
  } catch {
    return "failed";
  }
}

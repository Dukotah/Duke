import { NextRequest, NextResponse } from "next/server";
import { captureContactLead, contactHandoff, type ContactIntake } from "@/lib/crm/intake";
import { crmEmailNote, handOffLead, handoffEnabled, remindersEnabled, saveLeadNow } from "@/lib/handoff";
import { rateLimit, clientIp } from "@/lib/rateLimit";
import { formatAttribution } from "@/lib/attribution";
import { withTimeout } from "@/lib/withTimeout";
import { greetingName, htmlText, isPlainEmail, subjectText } from "@/lib/emailText";
import { mayEmailVisitor } from "@/lib/mayEmailVisitor";
import { REMINDER_SERVICE, readReminderTick } from "@/lib/wisp/reminders";

// Leaves room for the CRM retries that run after the response.
export const maxDuration = 60;

/**
 * The reminder box on the WISP Check. It only saves the request in the CRM. It
 * sends no email, so nobody here gets the "back to you" reply, and it says
 * `saved` only when the CRM has it.
 */
async function saveReminderRequest(consent: unknown, details: ContactIntake) {
  if (!remindersEnabled()) return NextResponse.json({ error: "Reminders are off" }, { status: 503 });
  const tick = readReminderTick(consent);
  const lead = contactHandoff(details);
  const counted = lead.leadType === "check" && lead.openItems !== undefined && lead.openItems <= 15;
  if (!tick || !counted || !details.name || !details.business || !isPlainEmail(details.email)) {
    return NextResponse.json({ error: "Invalid reminder request" }, { status: 400 });
  }
  const saved = await saveLeadNow({
    ...lead,
    service: REMINDER_SERVICE,
    consent: { ...tick, at: new Date().toISOString() },
  });
  return saved
    ? NextResponse.json({ ok: true, saved: true })
    : NextResponse.json({ error: "Not saved" }, { status: 502 });
}

export async function POST(req: NextRequest) {
  try {
    const rl = await rateLimit(`contact:${clientIp(req)}`, { limit: 5, windowSec: 600 });
    if (!rl.ok) {
      return NextResponse.json({ error: "Too many submissions — please wait a few minutes and try again." }, { status: 429 });
    }
    const body = await req.json();
    const { company_website, elapsedMs, attribution } = body;
    const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
    const name = text(body.name);
    const business = text(body.business);
    const email = text(body.email);
    const phone = text(body.phone);
    const service = text(body.service);
    const message = text(body.message);
    const source = formatAttribution(attribution);

    // Spam gate: a filled honeypot (humans never see the field) or a near-instant
    // submit (< 2s) is almost certainly a bot. Return ok so the bot doesn't retry,
    // but drop it — no email, no CRM lead.
    if (company_website || (typeof elapsedMs === "number" && elapsedMs < 2000)) {
      console.warn("Contact form: dropped likely-bot submission", {
        honeypot: !!company_website,
        elapsedMs,
      });
      return NextResponse.json({ ok: true });
    }

    // Anything with a consent field stops here, even a bad one, so it can never
    // be answered as a request for a call.
    if (body.consent !== undefined) {
      return await saveReminderRequest(body.consent, { name, business, email, phone, service, message });
    }

    if (!name || !business || !email || !service) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Bridge into the CRM: every contact-form submission becomes a tier-A lead
    // in the /crm queue (deduped by email). Isolated + non-fatal so a CRM/Redis
    // hiccup never breaks the visitor's submission or the email notifications.
    try {
      const lead = { name, business, email, phone, service, message, attribution: source };
      if (handoffEnabled()) {
        handOffLead(contactHandoff(lead));
      } else {
        // Timed so a hung Redis can't stall the whole submission (lead blackout).
        await withTimeout(captureContactLead(lead), 3000, "captureContactLead");
      }
    } catch (e) {
      console.error("Contact→CRM bridge failed (non-fatal):", e);
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      // In development, log and succeed so the form is testable without Resend.
      // In production, FAIL LOUDLY — returning ok here would silently swallow a
      // real lead (the client shows "success" and the message goes nowhere).
      if (process.env.NODE_ENV === "production") {
        console.error("Contact form: RESEND_API_KEY is not set — cannot deliver lead.", {
          name, business, email, service,
        });
        return NextResponse.json({ error: "Email delivery is not configured" }, { status: 500 });
      }
      console.log("Contact form submission (dev, no RESEND_API_KEY set):", {
        name, business, email, phone, service, message,
      });
      return NextResponse.json({ ok: true });
    }

    // A mistyped address must not lose the lead (the chat widget ignores errors),
    // so the owner is always notified and only the auto-reply is skipped.
    const autoReply = await mayEmailVisitor(email);

    const [notifyRes] = await Promise.all([
      // Notify Duke
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
          from: "Copper Bay Tech <contact@copperbaytech.com>",
          to: ["contact@copperbaytech.com"],
          ...(isPlainEmail(email) ? { reply_to: email } : {}),
          subject: `New inquiry from ${subjectText(name)} — ${subjectText(business)}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${htmlText(name)}</p>
            <p><strong>Business:</strong> ${htmlText(business)}</p>
            <p><strong>Email:</strong> ${htmlText(email)}</p>
            ${phone ? `<p><strong>Phone:</strong> ${htmlText(phone)}</p>` : ""}
            <p><strong>Service:</strong> ${htmlText(service)}</p>
            ${message ? `<p><strong>Message:</strong><br>${htmlText(message, 10000).replace(/\n/g, "<br>")}</p>` : ""}
            ${source ? `<p><strong>Source:</strong> ${htmlText(source, 1000)}</p>` : ""}
          ${crmEmailNote()}`,
        }),
      }),
      // Auto-reply to submitter
      autoReply && fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
          from: "Duke @ Copper Bay Tech <contact@copperbaytech.com>",
          to: [email],
          subject: "Copper Bay Tech got your message",
          html: `
            <p>Hi ${greetingName(name)},</p>
            <p>Thanks for getting in touch. I got your message and will get back to you within one business day.</p>
            <p>If it can't wait, call or text me at <strong>(707) 239-6725</strong>. Please don't reply with passwords, or anything about a client or patient.</p>
            <p>Duke<br>Copper Bay Tech, Santa Rosa, California</p>
            <hr style="border:none;border-top:1px solid #eee;margin:20px 0">
            <p style="font-size:12px;color:#999;">Written security plans and setup for small offices. copperbaytech.com</p>
          `,
        }),
      }),
    ]);

    if (!notifyRes.ok) {
      const errorBody = await notifyRes.text();
      console.error("Resend error:", notifyRes.status, errorBody);
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

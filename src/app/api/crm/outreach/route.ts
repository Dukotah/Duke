import { NextRequest, NextResponse } from "next/server";

// This app no longer sends outreach email. The CRM lives in its own app, and
// that is the only place a one-to-one email to a lead may be sent from, because
// it holds the contact history and opt-out checks. No setting re-enables this.

const MOVED = "Email sending is turned off here. Use crm.copperbaytech.com instead.";

/** Same shape the composer already reads; `remaining: 0` disables its send button. */
export async function GET(req: NextRequest) {
  if (!req.headers.get("x-user-id")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ sentToday: 0, dailyCap: 0, remaining: 0, live: false, emailMode: "off" });
}

export async function POST(req: NextRequest) {
  if (!req.headers.get("x-user-id")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ error: MOVED }, { status: 410 });
}

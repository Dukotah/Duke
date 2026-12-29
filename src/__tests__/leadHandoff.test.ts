import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { NextRequest } from "next/server";

const local = vi.hoisted(() => ({ contact: vi.fn(async () => null), tool: vi.fn(async () => null), audit: vi.fn(async () => null) }));
vi.mock("@/lib/crm/intake", async (orig) => ({
  ...(await orig<typeof import("@/lib/crm/intake")>()),
  captureContactLead: local.contact,
  captureToolLead: local.tool,
  captureAuditLead: local.audit,
}));
const kept = vi.hoisted(() => ({ alive: [] as unknown[] }));
vi.mock("next/server", async (orig) => ({
  ...(await orig<typeof import("next/server")>()),
  after: (work: unknown) => { kept.alive.push(work); },
}));
vi.mock("@/lib/db", async (orig) => ({ ...(await orig<typeof import("@/lib/db")>()), getSuppressedEmails: async () => [] }));
vi.mock("@/lib/rateLimit", () => ({ rateLimit: vi.fn(async () => ({ ok: true })), clientIp: () => "test" }));
vi.mock("@/lib/rate-limit", () => ({ rateLimit: () => ({ ok: true }) }));

import { POST as contact } from "@/app/api/contact/route";
import { POST as capture } from "@/app/api/capture/route";
import { POST as auditLead } from "@/app/api/audit-lead/route";
import { POST as analysis } from "@/app/api/business-analysis/submit/route";
import { buildHandoff } from "@/lib/wisp/handoff";
import { REMINDER_TICK, REMINDER_WORDING } from "@/lib/wisp/reminders";
import { remindersEnabled } from "@/lib/handoff";

const TOKEN = "secret-capture-token";
const CRM = "https://crm.copperbaytech.com/api/crm/capture";
type Mail = { to: string[]; subject: string; html: string };
type Reply = () => Response | Promise<Response>;

let mails: Mail[];
let crmCalls: { url: string; init: RequestInit; body: Record<string, unknown> }[];
let crm: Reply;
let resend: Reply;
let logs: string[];

const status = (code: number) => () => new Response("{}", { status: code });
const req = (body: unknown) => ({ json: async () => body, headers: new Headers() }) as unknown as NextRequest;
const toDuke = () => mails.filter((m) => m.to[0] === "contact@copperbaytech.com");
const failureMails = () => toDuke().filter((m) => m.subject.startsWith("The CRM did not take this lead"));
const settle = async () => {
  await vi.runAllTimersAsync();
  await Promise.all(kept.alive);
};

const person = { name: "Pat Lee", business: "Example Tax", email: "pat@example.com", phone: "707-555-0100", elapsedMs: 9000 };
const form = { ...person, service: "security-compliance", message: "Hello", attribution: { source: "google", landingPath: "/tax" } };
const scores = { overall: 50, website: 50, local: 50, social: 50, branding: 50 };
const report = { email: "pat@example.com", website: "https://example.com", businessName: "Example Co", phone: "707-555-0100", scores, grade: "C", recommendedService: "SEO" };
const audit = { email: "pat@example.com", url: "https://example.com", auditData: { score: 72 } };
const tool = { email: "pat@example.com", context: "IT Risk Quiz — Medium (score: 12)" };
const routes = [["contact", contact, form], ["capture", capture, tool], ["audit", auditLead, audit], ["analysis", analysis, report]] as const;

beforeEach(() => {
  vi.useFakeTimers();
  mails = [];
  crmCalls = [];
  logs = [];
  kept.alive = [];
  crm = status(201);
  resend = status(200);
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubEnv("CRM_CAPTURE_TOKEN", TOKEN);
  vi.stubEnv("CRM_CAPTURE_URL", "");
  for (const level of ["log", "warn", "error"] as const) {
    vi.spyOn(console, level).mockImplementation((...args) => { logs.push(args.map((a) => (a instanceof Error ? a.stack : JSON.stringify(a))).join(" ")); });
  }
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    const body = JSON.parse(init.body as string);
    if (url === "https://api.resend.com/emails") {
      mails.push(body);
      return resend();
    }
    crmCalls.push({ url, init, body });
    return crm();
  });
});
afterEach(() => {
  expect(logs.join("\n")).not.toContain(TOKEN);
  expect(JSON.stringify(mails)).not.toContain(TOKEN);
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  Object.values(local).forEach((fn) => fn.mockClear());
});

describe("without a token", () => {
  it.each(["", "   "])("writes the local copy and never calls the CRM (%j)", async (token) => {
    vi.stubEnv("CRM_CAPTURE_TOKEN", token);
    for (const [, post, body] of routes) expect((await post(req(body))).status).toBe(200);
    await settle();
    expect(local.contact).toHaveBeenCalledExactlyOnceWith({
      name: "Pat Lee", business: "Example Tax", email: "pat@example.com", phone: "707-555-0100",
      service: "security-compliance", message: "Hello", attribution: "source: google · landing: /tax",
    });
    expect(local.tool).toHaveBeenCalledTimes(2);
    expect(local.audit).toHaveBeenCalledTimes(1);
    expect(crmCalls).toEqual([]);
    expect(kept.alive).toEqual([]);
    expect(mails).toHaveLength(7); // the analysis route emails only the visitor
    expect(JSON.stringify(mails)).not.toContain("CRM");
  });
});

describe("with a token", () => {
  it("follows the contract and skips the local copy", async () => {
    expect((await contact(req({ ...form, answers: { q1: "no" }, gaps: ["MFA"], openItems: 9 }))).status).toBe(200);
    await settle();
    expect(crmCalls).toHaveLength(1);
    const { url, init, body } = crmCalls[0];
    expect(url).toBe(CRM);
    expect(init).toMatchObject({ method: "POST", redirect: "manual", headers: { Authorization: `Bearer ${TOKEN}` } });
    expect(body).toEqual({
      submissionId: expect.stringMatching(/^[0-9a-f]{8}-[0-9a-f-]{27}$/),
      leadType: "contact", name: "Example Tax", contactName: "Pat Lee", email: "pat@example.com", phone: "707-555-0100",
      service: "security-compliance", message: "Hello", source: "source: google · landing: /tax",
    });
    expect(local.contact).not.toHaveBeenCalled();
    expect(toDuke()).toHaveLength(1);
    expect(toDuke()[0].html).toContain("on its way to the CRM");
  });

  it("uses CRM_CAPTURE_URL when set, and cuts long messages to 2000 characters", async () => {
    vi.stubEnv("CRM_CAPTURE_URL", "http://localhost:9/capture");
    await contact(req({ ...form, message: "x".repeat(5000) }));
    await settle();
    expect(crmCalls[0].url).toBe("http://localhost:9/capture");
    expect(crmCalls[0].body.message).toHaveLength(2000);
  });

  it("sends the WISP Check as contact details and a count", async () => {
    const shown = buildHandoff({ name: "Pat", business: "Example Tax", email: "pat@example.com", phone: "" }, 6);
    await contact(req(shown));
    await settle();
    expect(crmCalls[0].body).toEqual({
      submissionId: expect.any(String), leadType: "check", name: "Example Tax", contactName: "Pat",
      email: "pat@example.com", service: "WISP Check", source: "WISP Check", openItems: 6,
    });
  });

  it.each(["Number of open items: 99", "MFA: no\nNumber of open items: 3", "I have no backups"])(
    "never passes on other text from the Check (%j)",
    async (message) => {
      await contact(req({ ...person, service: "WISP Check", message, attribution: { source: "x" } }));
      await settle();
      expect(crmCalls[0].body).toMatchObject({ leadType: "check", source: "WISP Check" });
      expect(crmCalls[0].body).not.toHaveProperty("message");
      expect(crmCalls[0].body).not.toHaveProperty("openItems");
    },
  );

  it("keeps a count of zero", async () => {
    await contact(req({ ...person, service: "WISP Check", message: "Number of open items: 0" }));
    await settle();
    expect(crmCalls[0].body.openItems).toBe(0);
  });

  it("labels bookings, chats and tools", async () => {
    await contact(req({ ...form, message: "Consultation Request\n\nService: IT" }));
    await contact(req({ ...form, business: "Chat Widget" }));
    await capture(req(tool));
    await auditLead(req(audit));
    await analysis(req(report));
    await settle();
    expect(crmCalls.map((c) => [c.body.leadType, c.body.name])).toEqual([
      ["booking", "Example Tax"], ["chat", "Pat Lee"], ["tool", "pat@example.com"], ["tool", "example.com"], ["tool", "Example Co"],
    ]);
    expect(crmCalls[3].body.message).toBe("Website audit. Performance score 72/100.");
    expect(crmCalls[4].body).toMatchObject({ phone: "707-555-0100", service: "Business Analysis" });
    expect(local.tool).not.toHaveBeenCalled();
    expect(local.audit).not.toHaveBeenCalled();
  });

  it("sends nothing for a bot or an incomplete form", async () => {
    await contact(req({ ...form, company_website: "x" }));
    await contact(req({ ...form, name: "" }));
    await analysis(req({ ...report, honeypot: "x" }));
    await settle();
    expect(crmCalls).toEqual([]);
  });
});

describe("when the CRM is in trouble", () => {
  it.each(routes)("%s answers the visitor and emails Duke while the CRM hangs", async (_n, post, body) => {
    crm = () => new Promise<Response>(() => {});
    // No timers are advanced: the answer can't be waiting on the CRM.
    expect((await post(req(body))).status).toBe(200);
    expect(kept.alive).toHaveLength(1);
    expect(toDuke()).toHaveLength(1);
  });

  it.each([429, 500, 503])("retries a %i with spaced tries and one submissionId, then tells Duke", async (code) => {
    crm = status(code);
    const start = Date.now();
    const at: number[] = [];
    const reply = crm;
    crm = () => { at.push(Date.now() - start); return reply(); };
    expect((await contact(req(form))).status).toBe(200);
    await settle();
    expect(at).toEqual([0, 1000, 4000, 12000]);
    expect(new Set(crmCalls.map((c) => c.body.submissionId)).size).toBe(1);
    expect(failureMails()).toHaveLength(1);
    expect(failureMails()[0].html).toContain(`HTTP ${code}`);
    expect(failureMails()[0].html).toContain("pat@example.com");
  });

  it.each([302, 400, 401, 409, 422])("doesn't retry a %i, and tells Duke", async (code) => {
    crm = status(code);
    await contact(req(form));
    await settle();
    expect(crmCalls).toHaveLength(1);
    expect(failureMails()).toHaveLength(1);
  });

  it("retries timeouts and dropped connections, and stops once one works", async () => {
    const replies: Reply[] = [
      () => { throw new DOMException("slow", "TimeoutError"); },
      () => { throw new TypeError("fetch failed"); },
      status(200),
    ];
    crm = () => replies.shift()!();
    await contact(req(form));
    await settle();
    expect(crmCalls).toHaveLength(3);
    expect(failureMails()).toEqual([]);
  });

  it("puts a time limit on every try", async () => {
    const limit = vi.spyOn(AbortSignal, "timeout");
    await capture(req(tool));
    await settle();
    expect(limit).toHaveBeenCalledWith(4000);
    expect(crmCalls[0].init.signal).toBeInstanceOf(AbortSignal);
  });

  it("keeps the token out of logs when the error text contains it", async () => {
    crm = () => { throw new TypeError(`"Bearer ${TOKEN}" is an invalid header value`); };
    await contact(req(form));
    await settle();
    expect(logs.join("\n")).toContain("CRM did not take it"); // afterEach checks for the token
  });

  it("escapes the lead in the failure email, and keeps the Check to a count", async () => {
    crm = status(400);
    await contact(req({ ...person, name: "<img src=x>", service: "WISP Check", message: "Number of open items: 4" }));
    await settle();
    expect(failureMails()[0].html).toContain("&lt;img");
    expect(failureMails()[0].html).toContain("<strong>Open items:</strong> 4");
  });

  it("tries the failure email twice and never rejects", async () => {
    crm = status(400);
    resend = status(500);
    expect((await capture(req(tool))).status).toBe(200);
    await settle();
    expect(failureMails()).toHaveLength(2);
    await expect(Promise.all(kept.alive)).resolves.toBeDefined();
  });

  it("still hands the lead over when Duke's email fails", async () => {
    resend = status(500);
    expect((await contact(req(form))).status).toBe(500); // unchanged: the visitor is told to try again
    await settle();
    expect(crmCalls).toHaveLength(1);
  });
});

describe("the reminder box", () => {
  const typed = { name: "Pat", business: "Example Tax", email: "pat@example.com", phone: "" };
  const ask = (consent: unknown = REMINDER_TICK, patch = {}) => req({ ...buildHandoff(typed, 6), consent, ...patch });
  const yes = () => Response.json({ ok: true, leadId: "1" }, { status: 201 });
  const nothingSent = () => {
    expect(mails).toEqual([]);
    expect(local.contact).not.toHaveBeenCalled();
    expect(kept.alive).toEqual([]);
  };
  // Runs the CRM's timers while the route waits.
  const answer = async (request: NextRequest) => {
    const pending = contact(request);
    await vi.runAllTimersAsync();
    const res = await pending;
    return { status: res.status, body: await res.json() };
  };

  beforeEach(() => {
    vi.stubEnv("WISP_REMINDERS", "on");
    crm = yes;
  });

  it("saves the tick with the server's time, and emails nobody", async () => {
    vi.setSystemTime("2027-01-05T18:00:00.000Z");
    const res = await answer(ask({ ...REMINDER_TICK, at: "1999-01-01T00:00:00.000Z", extra: "x" }, { answers: { plan: "no" } }));
    expect(res).toEqual({ status: 200, body: { ok: true, saved: true } });
    expect(crmCalls.map((c) => c.body)).toEqual([{
      submissionId: expect.any(String), leadType: "check", name: "Example Tax", contactName: "Pat", email: "pat@example.com",
      service: "Reminder emails only", source: "WISP Check", openItems: 6,
      consent: { reminders: true, at: "2027-01-05T18:00:00.000Z", page: "/tools/wisp", wording: REMINDER_WORDING },
    }]);
    nothingSent();
  });

  it("works at 0 open items", async () => {
    expect((await answer(ask(REMINDER_TICK, { message: "Number of open items: 0" }))).status).toBe(200);
    expect(crmCalls[0].body.openItems).toBe(0);
  });

  it.each([
    ["other wording", { ...REMINDER_TICK, wording: `${REMINDER_WORDING} And sales calls.` }],
    ["no wording", { reminders: true, page: "/tools/wisp" }],
    ["another page", { ...REMINDER_TICK, page: "/tools/wisp/call" }],
    ["an unticked box", { ...REMINDER_TICK, reminders: false }],
    ["a tick that isn't true", { ...REMINDER_TICK, reminders: "true" }],
    ["null", null],
    ["text", "yes"],
  ])("refuses %s, and never treats it as a request for a call", async (_n, consent) => {
    expect((await answer(ask(consent))).status).toBe(400);
    expect(crmCalls).toEqual([]);
    nothingSent();
  });

  it.each([{ email: "a@b.co,c@d.co" }, { name: "" }, { business: "" }, { message: "I have no backups" }, { message: "Number of open items: 16" }, { service: "Other" }])(
    "refuses unusable details (%j)",
    async (patch) => {
      expect((await answer(ask(REMINDER_TICK, patch))).status).toBe(400);
      expect(crmCalls).toEqual([]);
      nothingSent();
    },
  );

  it.each([["", TOKEN], ["off", TOKEN], ["ON", TOKEN], ["true", TOKEN], ["1", TOKEN], ["onn", TOKEN], ["on", ""], ["on", "  "]])(
    "is off with WISP_REMINDERS=%j and token %j",
    async (setting, token) => {
      vi.stubEnv("WISP_REMINDERS", setting);
      vi.stubEnv("CRM_CAPTURE_TOKEN", token);
      expect(remindersEnabled()).toBe(false);
      expect((await answer(ask())).status).toBe(503);
      expect(crmCalls).toEqual([]);
      nothingSent();
    },
  );

  it.each<[string, Reply, number]>([
    ["is down", status(500), 3],
    ["is unreachable", () => { throw new TypeError("fetch failed"); }, 3],
    ["refuses the token", status(401), 1],
    ["is too old to know about consent", () => Response.json({ lead: {}, deduped: true }), 1],
    ["answers with a web page", () => new Response("<html>"), 1],
  ])("says it wasn't saved when the CRM %s", async (_n, reply, tries) => {
    crm = reply;
    expect(await answer(ask())).toEqual({ status: 502, body: { error: "Not saved" } });
    expect(crmCalls).toHaveLength(tries);
    expect(new Set(crmCalls.map((c) => c.body.submissionId)).size).toBe(1);
    expect(logs.join()).not.toContain("pat@example.com");
    nothingSent();
  });

  it("leaves the ordinary Check handoff alone", async () => {
    expect(await answer(req(buildHandoff(typed, 6)))).toEqual({ status: 200, body: { ok: true } });
    expect(crmCalls[0].body).toMatchObject({ service: "WISP Check" });
    expect(crmCalls[0].body).not.toHaveProperty("consent");
    expect(mails).toHaveLength(2);
  });
});

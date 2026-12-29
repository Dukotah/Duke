import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { NextRequest } from "next/server";

vi.mock("@/lib/crm/intake", async (orig) => ({
  ...(await orig<typeof import("@/lib/crm/intake")>()),
  captureToolLead: vi.fn(async () => null),
  captureContactLead: vi.fn(async () => null),
  captureAuditLead: vi.fn(async () => null),
}));
const optOut = vi.hoisted(() => ({ list: async (): Promise<string[]> => [] }));
vi.mock("@/lib/db", async (orig) => ({ ...(await orig<typeof import("@/lib/db")>()), getSuppressedEmails: () => optOut.list() }));
vi.mock("@/lib/rateLimit", () => ({ rateLimit: vi.fn(async () => ({ ok: true })), clientIp: () => "test" }));

import { POST as capture } from "@/app/api/capture/route";
import { POST as contact } from "@/app/api/contact/route";
import { POST as subscribe } from "@/app/api/subscribe/route";
import { POST as auditLead } from "@/app/api/audit-lead/route";
import { POST as analysis } from "@/app/api/business-analysis/submit/route";
import { greetingName, isPlainEmail, knownTool, subjectText } from "@/lib/emailText";

type Mail = { to: string[]; subject: string; html: string };
let sent: Mail[];
const req = (body: unknown) => ({ json: async () => body, headers: new Headers() }) as unknown as NextRequest;
const toVisitor = () => sent.filter((m) => m.to[0] === "visitor@example.com");

beforeEach(() => {
  sent = [];
  optOut.list = async () => [];
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubGlobal("fetch", async (url: string, init: { body: string }) => {
    if (url !== "https://api.resend.com/emails") throw new Error(`unexpected network call: ${url}`);
    sent.push(JSON.parse(init.body));
    return new Response("{}", { status: 200 });
  });
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

const EVIL = `<img src=x onerror=alert(1)><a href="https://evil.example">Win</a>`;
const clean = () => {
  expect(sent.length).toBeGreaterThan(0);
  for (const m of sent) {
    expect(m.html).not.toContain("<img");
    expect(m.html).not.toContain(`href="https://evil.example`);
    expect(m.subject).not.toMatch(/[\r\n]/);
  }
  for (const m of toVisitor()) expect(m.html + m.subject).not.toContain("evil.example");
};

describe("public form emails", () => {
  it("capture neutralises hostile name and context", async () => {
    const res = await capture(req({ email: "visitor@example.com", name: EVIL, context: `${EVIL}\r\nBcc: x` }));
    expect(res.status).toBe(200);
    clean();
    expect(toVisitor()[0].html).toContain("Hi there,");
    expect(toVisitor()[0].html).toContain("using the website tool");
  });

  it("capture keeps a normal submission readable", async () => {
    await capture(req({ email: "visitor@example.com", name: "José O'Neil", context: "Missed-Call Calculator — ~$5,000/yr" }));
    expect(toVisitor()[0].html).toContain("Hi José O&#x27;Neil,");
    expect(toVisitor()[0].html).toContain("using the Missed-Call Calculator");
    expect(sent[0].html).toContain("~$5,000/yr");
  });

  it("contact neutralises every field and keeps line breaks", async () => {
    const res = await contact(req({ name: EVIL, business: EVIL, email: "visitor@example.com", phone: EVIL, service: EVIL, message: `one\n${EVIL}`, elapsedMs: 9000 }));
    expect(res.status).toBe(200);
    clean();
    expect(sent[0].html).toContain("one<br>&lt;img");
  });

  it("audit report neutralises url, metrics and rows, and drops rows with links", async () => {
    const res = await auditLead(req({
      email: "visitor@example.com",
      url: `https://shop.example/${EVIL}`,
      auditData: {
        score: `90${EVIL}`,
        metrics: { fcp: { value: EVIL, score: 1 } },
        opportunities: [{ title: "Visit evil.example" }, { title: "Reduce unused JavaScript", displayValue: "Save 1.2 s" }],
      },
    }));
    expect(res.status).toBe(200);
    for (const m of sent) expect(m.html).not.toMatch(/<img|<a href="https:\/\/evil/);
    expect(toVisitor()[0].html).toContain("Reduce unused JavaScript");
    expect(toVisitor()[0].html).toContain("Save 1.2 s");
    expect(toVisitor()[0].html).not.toContain("Visit evil");
  });

  it.each([["capture", capture], ["subscribe", subscribe], ["audit", auditLead]] as const)(
    "%s rejects an email that isn't one plain address",
    async (_n, post) => {
      for (const email of ["a@b.co,c@d.co", `"<b>"@x.co`, "x@y.co\r\nBcc: z@z.co", ["a@b.co"], { a: 1 }]) {
        const res = await post(req({ email, name: "A", business: "B", service: "C", url: "https://a.co", elapsedMs: 9000 }));
        expect(res.status).toBe(400);
      }
      expect(sent).toEqual([]);
    },
  );
});

const good = { email: "visitor@example.com", name: "Ann", business: "B", service: "C", url: "https://a.co", elapsedMs: 9000 };
const routes = [["capture", capture], ["contact", contact], ["subscribe", subscribe], ["audit", auditLead]] as const;

describe("who gets the automatic email", () => {
  it("contact still tells the owner when the visitor mistypes their email", async () => {
    for (const email of ["ann@gmail", "ann", "a@b.co,c@d.co"]) {
      sent = [];
      expect((await contact(req({ ...good, email }))).status).toBe(200);
      expect(sent.map((m) => m.to[0])).toEqual(["contact@copperbaytech.com"]);
      expect(sent[0]).not.toHaveProperty("reply_to");
      expect(sent[0].html).toContain(email);
    }
  });

  it.each(routes)("%s emails the visitor and the owner normally", async (_n, post) => {
    expect((await post(req(good))).status).toBe(200);
    expect(toVisitor()).toHaveLength(1);
    expect(sent).toHaveLength(2);
  });

  it.each(routes)("%s skips an opted-out visitor but still tells the owner", async (_n, post) => {
    optOut.list = async () => ["Visitor@Example.com"];
    expect((await post(req(good))).status).toBe(200);
    expect(toVisitor()).toEqual([]);
    expect(sent).toHaveLength(1);
  });

  it.each(routes)("%s skips the visitor when the opt-out list can't be read", async (_n, post) => {
    optOut.list = async () => { throw new Error("down"); };
    expect((await post(req(good))).status).toBe(200);
    expect(toVisitor()).toEqual([]);
    expect(sent).toHaveLength(1);
  });
});

describe("the business analysis report", () => {
  const scores = { overall: 50, website: 50, local: 50, social: 50, branding: 50 };
  const report = { email: "visitor@example.com", website: "https://example.com", scores, grade: "C", recommendedService: "SEO" };

  it("goes to a visitor who hasn't opted out", async () => {
    expect((await analysis(req(report))).status).toBe(200);
    expect(toVisitor()).toHaveLength(1);
  });

  it.each([
    ["the visitor opted out", async () => ["Visitor@Example.com"]],
    ["the opt-out list can't be read", async () => { throw new Error("down"); }],
  ])("isn't sent when %s", async (_n, list) => {
    optOut.list = list;
    expect((await analysis(req(report))).status).toBe(200);
    expect(sent).toEqual([]);
  });
});

describe("email text helpers", () => {
  it("accepts real names and refuses links", () => {
    for (const n of ["Duke", "Mary-Jane O'Neil", "J. Smith", "Sam Lee, Jr.", "李小龙"]) expect(greetingName(n)).not.toBe("there");
    for (const n of ["evil.com", "https://x", "a@b.co", "<b>", "", "x".repeat(61), null]) expect(greetingName(n)).toBe("there");
  });
  it("bounds subjects and tool names", () => {
    expect(subjectText("a\r\nBcc: b")).toBe("a Bcc: b");
    expect(knownTool("IT Risk Quiz")).toBe("IT Risk Quiz");
    expect(knownTool("Buy now")).toBe("website tool");
    expect(isPlainEmail("first.last+tag@sub.example.co")).toBe(true);
  });
});

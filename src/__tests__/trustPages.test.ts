import { readFileSync } from "node:fs";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Metadata } from "next";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }), usePathname: () => "/about" }));

import About, { metadata as about } from "@/app/about/page";
import Faq, { metadata as faq } from "@/app/faq/page";
import Schedule, { metadata as schedule } from "@/app/schedule/page";
import Locations, { metadata as locations } from "@/app/locations/page";
import SantaRosa, { metadata as santaRosa } from "@/app/santa-rosa/page";
import Tools from "@/app/tools/page";
import { metadata as tools } from "@/app/tools/layout";
import EmailTool, { metadata as emailTool } from "@/app/tools/email-headers/page";
import PasswordPage, { metadata as passwordPage } from "@/app/tools/password/page";
import Reviews, { metadata as reviews } from "@/app/reviews/page";
import Terms, { metadata as terms } from "@/app/terms/page";
import Privacy, { metadata as privacy } from "@/app/privacy/page";
import Security, { metadata as security } from "@/app/security/page";
import CallCheck from "@/app/tools/wisp/call/page";
import ThankYou, { metadata as thankYou } from "@/app/thank-you/page";
import sitemap from "@/app/sitemap";
import nextConfig from "../../next.config";
import { findCopyProblems, unpostedPrices, visibleText } from "@/content/compliance/copyRules";
import { TOPICS, callBody, callProblems, weekdaysAhead, type CallRequest } from "@/lib/callRequest";
import { contactHandoff } from "@/lib/crm/intake";
import { EXAMPLE, foundHeaders, parseHeaders } from "@/lib/emailHeaders";
import { checkLeaks, passwordStrength } from "@/lib/passwordCheck";

const pages: [string, ComponentType, Metadata][] = [
  ["/about", About, about],
  ["/faq", Faq, faq],
  ["/schedule", Schedule, schedule],
  ["/locations", Locations, locations],
  ["/santa-rosa", SantaRosa, santaRosa],
  ["/tools", Tools, tools],
  ["/tools/email-headers", EmailTool, emailTool],
  ["/tools/password", PasswordPage, passwordPage],
  ["/reviews", Reviews, reviews],
  ["/terms", Terms, terms],
  ["/privacy", Privacy, privacy],
  ["/security", Security, security],
  ["/thank-you", ThankYou, thankYou],
];
const render = (Page: ComponentType) => renderToStaticMarkup(createElement(Page));

describe.each(pages)("%s", (path, Page, metadata) => {
  const html = render(Page);

  it("keeps to the copy rules", () => {
    expect(findCopyProblems(`${html}<p>${metadata.title} ${metadata.description}</p>`)).toEqual([]);
    expect(unpostedPrices(html)).toEqual([]);
  });

  it("has one h1, its own canonical and a description that fits", () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(metadata.alternates?.canonical).toBe(`https://copperbaytech.com${path}`);
    expect(String(metadata.description).length).toBeLessThanOrEqual(170);
  });

  it("keeps a space between links and the words around them", () => {
    expect(html.slice(html.indexOf("<main"), html.indexOf("</main>"))).not.toMatch(/<\/a>[a-z]|[a-z]<a /i);
  });
});

it("gives every page its own title and description", () => {
  for (const key of ["title", "description"] as const) {
    expect(new Set(pages.map(([, , m]) => m[key])).size).toBe(pages.length);
  }
});

describe("what moved", () => {
  it("sends the old lead form and town pages on, once, and drops them from the sitemap", async () => {
    const redirects = await nextConfig.redirects!();
    const to = (source: string) => redirects.find((r) => r.source === source)?.destination;
    const urls = sitemap().map((r) => new URL(r.url).pathname);
    expect(to("/get-started")).toBe("/schedule");
    for (const p of ["/petaluma", "/novato", "/windsor", "/sonoma"]) expect(to(p)).toBe("/locations");
    for (const r of redirects) expect(urls.filter((u) => u === r.source && ["/schedule", "/locations"].includes(r.destination))).toEqual([]);
    expect(to("/santa-rosa")).toBeUndefined();
    for (const p of ["/santa-rosa", "/security", "/locations"]) expect(urls.filter((u) => u === p)).toHaveLength(1);
  });

  it("shows no review, rating or star until a real one exists", () => {
    const html = render(Reviews);
    expect(html).not.toMatch(/blockquote|ratingValue|AggregateRating/);
    expect(reviews.robots).toMatchObject({ index: false });
  });
});

describe("what the privacy and security pages say about the site", () => {
  it("is still true of the settings", async () => {
    const headers = (await nextConfig.headers!()).find((h) => h.source === "/:path*")!.headers;
    expect(headers.find((h) => h.key === "Strict-Transport-Security")?.value).toMatch(/max-age=\d{6,}/);
  });

  it("says the same about phone answers as the script Duke reads out", () => {
    const words = (Page: ComponentType) => visibleText(render(Page)).replace(/&#x27;/g, "'").replace(/\s+/g, " ");
    expect(words(CallCheck)).toMatch(/answers stay on my screen, and I'll clear them when we're done/);
    expect(words(Security)).toMatch(/answers stay on Duke's screen, and he clears them when you're done/);
  });

  it("promises no automatic email, because opted-out addresses don't get one", () => {
    for (const f of ["src/app/thank-you/page.tsx", "src/app/schedule/ScheduleClient.tsx", "src/app/tools/wisp/WispHandoff.tsx"])
      expect(readFileSync(f, "utf8"), f).not.toMatch(/automatic (email|reply)|junk folder/);
  });

  it("names every company the code sends visitor details to", () => {
    const text = visibleText(render(Privacy));
    for (const name of ["Vercel", "Cloudflare", "Gmail", "Resend", "Upstash", "Anthropic", "Google", "Have I Been Pwned"]) expect(text).toContain(name);
  });
});

describe("booking request", () => {
  const request: CallRequest = {
    topic: "security-compliance", day: "Monday, January 4", time: "10:00 AM", timeline: "", name: " Pat ", business: "Office", email: "pat@example.com", phone: "", notes: "",
  };

  it("offers only weekdays after today, by California's calendar, and not New Year's Day", () => {
    // 11 pm on Thursday, December 31 in California is already Friday in UTC.
    expect(weekdaysAhead(new Date("2026-12-24T07:00:00Z"), 2)).toEqual(["Thursday, December 24", "Monday, December 28"]);
    const days = weekdaysAhead(new Date("2027-01-01T07:00:00Z"), 5);
    expect(days).toEqual(["Monday, January 4", "Tuesday, January 5", "Wednesday, January 6", "Thursday, January 7", "Friday, January 8"]);
  });

  it("reaches the CRM as a booking, with the service names it already knows", () => {
    const body = callBody(request);
    expect(body).toMatchObject({ name: "Pat", service: "Security compliance" });
    expect(contactHandoff(body).leadType).toBe("booking");
    expect(body.message).toContain("Date: Monday, January 4\nTime: 10:00 AM Pacific");
    expect(callBody({ ...request, day: "", time: "" }).message).toContain("Date: No preference\nTime: No preference");
    expect(TOPICS.map((t) => t.sent)).toEqual(["IT Support & Setup", "Website Design / Rebuild", "Security compliance", "General Consultation"]);
  });

  it("asks for a name, office and a working email, and nothing else", () => {
    expect(callProblems(request)).toEqual({});
    expect(Object.keys(callProblems({ ...request, name: " ", business: "", email: "" })).sort()).toEqual(["business", "email", "name"]);
    expect(callProblems({ ...request, email: "pat@office" }).email).toMatch(/Check/);
  });
});

describe("email header reader", () => {
  it("reads the example without a warning", () => {
    const p = parseHeaders(EXAMPLE);
    expect(p.auth).toMatchObject({ spf: "pass", dkim: "pass", dmarc: "pass" });
    expect(p.warnings).toEqual([]);
    expect(p.hops).toHaveLength(2);
    expect(p.hops[1].delay).toBe("4s");
  });

  it("warns on a failed check and on a different return address, and not on a missing one", () => {
    const bad = parseHeaders("Authentication-Results: mx; spf=softfail; dkim=fail; dmarc=fail\r\nFrom: A <a@one.example>\r\nReturn-Path: <b@two.example>\r\n");
    expect(bad.warnings).toHaveLength(4);
    expect(bad.warnings[0]).toContain("one.example");
    expect(parseHeaders("From: a@one.example").warnings).toEqual([]);
  });

  it("counts minutes right", () => {
    const p = parseHeaders("Received: from b by c; Mon, 26 May 2026 10:01:50 +0000\nReceived: from a by b; Mon, 26 May 2026 10:00:00 +0000");
    expect(p.hops[1].delay).toBe("1m 50s");
  });

  it("knows when what was pasted isn't headers", () => {
    expect(foundHeaders(parseHeaders("hello there, please pay this"))).toBe(false);
    expect(foundHeaders(parseHeaders("From: a@one.example"))).toBe(true);
    expect(foundHeaders(parseHeaders(EXAMPLE))).toBe(true);
  });
});

describe("password check", () => {
  afterEach(() => vi.restoreAllMocks());

  it("rates length first and never calls an easy guess strong", () => {
    expect(passwordStrength("abc").score).toBe(0);
    expect(passwordStrength("Password123!").score).toBeLessThanOrEqual(1);
    expect(passwordStrength("copper lantern river moss").score).toBeGreaterThanOrEqual(3);
    expect(passwordStrength("copper lantern river moss").tips).toEqual([]);
    expect(passwordStrength("x7$Kq!2p").score).toBeLessThan(passwordStrength("lanternrivermosscopper").score);
    expect(passwordStrength("aaaaaaaaaaaaaaaaaaaaaaaa").score).toBeLessThanOrEqual(2);
  });

  it("sends five characters of the code and never the password", async () => {
    // SHA-1 of "password" is 5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8.
    const get = vi.fn(async (..._: unknown[]) => new Response("1E4C9B93F3F0682250B6CF8331B7EE68FD8:42\r\n0000:0"));
    expect(await checkLeaks("password", get as unknown as typeof fetch)).toEqual({ kind: "found", times: 42 });
    expect(get.mock.calls[0][0]).toBe("https://api.pwnedpasswords.com/range/5BAA6");
    expect(JSON.stringify(get.mock.calls)).not.toContain("password\"");
  });

  it("ignores padding rows and says so when the lookup fails", async () => {
    const reply = (body: string, status = 200) => (async () => new Response(body, { status })) as unknown as typeof fetch;
    expect(await checkLeaks("password", reply("1E4C9B93F3F0682250B6CF8331B7EE68FD8:0"))).toEqual({ kind: "clear" });
    expect(await checkLeaks("password", reply("", 503))).toEqual({ kind: "error" });
  });
});

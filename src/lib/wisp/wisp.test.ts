import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createElement, createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { CAN_SKIP, QUESTIONS, type QuestionId } from "./questions";
import { EMPTY_STATE, score, unanswered, type Answer, type CheckState } from "./score";
import { compareCosts, itemHours, offerFor, optionalHours, parseHourly, totalHours } from "./compare";
import { HANDOFF_LABELS, buildHandoff, contactProblems, sendHandoff } from "./handoff";
import { createStore, parseState } from "./store";
import { REMINDER_TICK, REMINDER_WORDING, readReminderTick } from "./reminders";
import WispReminders from "@/app/tools/wisp/WispReminders";
import PrivacyPolicy from "@/app/privacy/page";
import WispHandoff from "@/app/tools/wisp/WispHandoff";
import { guideBySlug } from "@/app/blog/_guides/library";
import { GUIDE_FOR } from "./guides";
import WispResult from "@/app/tools/wisp/WispResult";

// The menu needs a running app, and these tests only read the page's own text.
vi.mock("@/components/Nav", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

const all = (a: Answer) => Object.fromEntries(QUESTIONS.map((q) => [q.id, a])) as Record<QuestionId, Answer>;
const state = (patch: Partial<CheckState>): CheckState => ({ ...EMPTY_STATE, under5k: "yes", size: "solo", ...patch });
const optional = QUESTIONS.filter((q) => q.optionalUnder5k).map((q) => q.id);

describe("questions", () => {
  it("has 15, with unique ids and a fixing order of 1 to 15", () => {
    expect(QUESTIONS).toHaveLength(15);
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(15);
    expect(QUESTIONS.map((q) => q.order).sort((a, b) => a - b)).toEqual(QUESTIONS.map((_, i) => i + 1));
  });

  it("makes only the 16 CFR 314.6 paragraphs optional", () => {
    expect(QUESTIONS.filter((q) => q.optionalUnder5k).map((q) => q.rule)).toEqual([
      "16 CFR 314.4(b)(1)",
      "16 CFR 314.4(d)(2)",
      "16 CFR 314.4(h)",
    ]);
    expect(CAN_SKIP.map((c) => c.rule)).toEqual(["314.4(b)(1)", "314.4(d)(2)", "314.4(h)", "314.4(i)"]);
  });

  it("adds up to the fact sheet's hour totals", () => {
    const required = QUESTIONS.filter((q) => !q.optionalUnder5k);
    expect(totalHours(required, "solo", {})).toBe(10);
    expect(totalHours(required, "mid", {})).toBe(15);
    expect(totalHours(QUESTIONS, "solo", {})).toBe(13.5);
    expect(totalHours(QUESTIONS, "mid", {})).toBe(19.25);
  });
});

describe("score", () => {
  it("says 9 of 15, and shows a small office what applies", () => {
    const nine = QUESTIONS.slice(0, 9).map((q) => q.id);
    const answers = { ...all("no"), ...Object.fromEntries(nine.map((id) => [id, "yes" as const])) };
    expect(score(state({ answers }))).toMatchObject({ inPlace: 9, total: 15, applicable: 12, applicableInPlace: 9 });
    expect(score(state({ answers, under5k: "no" }))).toMatchObject({ inPlace: 9, applicable: 15, applicableInPlace: 9 });
  });

  it("counts only yes as in place", () => {
    for (const a of ["partly", "no", "unsure"] as const) expect(score(state({ answers: all(a) })).inPlace).toBe(0);
  });

  it("gives the first three to fix in order", () => {
    const { open } = score(state({ answers: all("no") }));
    expect(open.slice(0, 3).map((q) => q.id)).toEqual(["second_step", "access", "encryption"]);
  });

  it("never lists an optional item as open under 5,000, but does otherwise", () => {
    const has = (under5k: CheckState["under5k"]) =>
      score(state({ answers: all("no"), under5k })).open.some((q) => optional.includes(q.id));
    expect(has("yes")).toBe(false);
    expect(has("no")).toBe(true);
    expect(has("unsure")).toBe(true);
  });

  it("lets a small office leave the optional three blank", () => {
    const answers: CheckState["answers"] = all("yes");
    for (const id of optional) delete answers[id];
    expect(unanswered(state({ answers }))).toEqual([]);
    expect(unanswered(state({ answers, under5k: "unsure" }))).toEqual(optional);
    expect(unanswered(EMPTY_STATE)).toHaveLength(17);
  });
});

describe("the plan's four worked examples", () => {
  it.each([
    ["solo, everything open", 12, 950, 1800, 1325, "hire"],
    ["5 people, everything open", 16.75, 1500, 2513, 1875, "hire"],
    ["5 people, partly done", 13.5, 1500, 2025, 1875, "toss-up"],
    ["solo, two items open", 2.25, 950, 338, 1325, "diy"],
  ] as const)("%s, at $150 an hour", (_name, hours, price, diyCost, hireCost, verdict) => {
    expect(compareCosts({ hours, hourly: 150, price })).toMatchObject({ diyCost, hireCost, verdict });
  });

  it("row 4 used the Setup price, but two open items get the cheaper Gap Visit", () => {
    const offer = offerFor("solo", 2);
    expect(offer).toEqual({ kind: "price", name: "Gap Visit", price: 350 });
    expect(compareCosts({ hours: 2.25, hourly: 150, price: 350 })).toMatchObject({ hireCost: 725, verdict: "diy" });
  });

  it("the plan's hours don't come from the 15 questions", () => {
    const required = QUESTIONS.filter((q) => !q.optionalUnder5k);
    const pairs = required.flatMap((a, i) => required.slice(i + 1).map((b) => a.hours.solo + b.hours.solo));
    expect(pairs).not.toContain(2.25);
    expect([10, 13.5]).not.toContain(12);
    expect([15, 19.25]).not.toContain(16.75);
  });

  it("with our own hours, the solo example becomes a toss-up", () => {
    const { open } = score(state({ answers: all("no") }));
    const hours = totalHours(open, "solo", all("no"))!;
    expect(compareCosts({ hours, hourly: 150, price: 950 })).toMatchObject({ diyCost: 1500, hireCost: 1325, verdict: "toss-up" });
  });
});

describe("comparison", () => {
  it("prices by size and open items", () => {
    expect(offerFor("solo", 0)).toEqual({ kind: "none" });
    expect(offerFor("small", 3)).toMatchObject({ price: 350 });
    expect(offerFor("small", 4)).toMatchObject({ price: 950 });
    expect(offerFor("mid", 4)).toMatchObject({ price: 1500 });
    expect(offerFor("large", 2)).toEqual({ kind: "talk" });
  });

  it("never offers a Gap Visit to an office with no written plan, because that price doesn't cover writing one", () => {
    expect(offerFor("solo", 1, false)).toMatchObject({ name: "Setup", price: 950 });
    expect(offerFor("mid", 3, false)).toMatchObject({ name: "Setup", price: 1500 });
  });

  it("can never favour hiring when their own part takes as long as the job", () => {
    for (const hourly of [1, 150, 5000]) {
      expect(compareCosts({ hours: 2.5, hourly, price: 350 }).hireCost).toBeGreaterThan(
        compareCosts({ hours: 2.5, hourly, price: 350 }).diyCost,
      );
    }
    expect(compareCosts({ hours: 10, hourly: 40, price: 950 }).verdict).toBe("diy");
  });

  it("counts partly as half, and has no figure over 10 people", () => {
    const plan = QUESTIONS.find((q) => q.id === "plan")!;
    expect(itemHours(plan, "solo", "partly")).toBe(1.25);
    expect(itemHours(plan, "small", "no")).toBe(2.5);
    expect(itemHours(plan, "mid", "unsure")).toBe(3);
    expect(totalHours([plan], "large", {})).toBeNull();
  });

  it("reads an hourly value the way people type it", () => {
    expect(parseHourly(" $150 ")).toBe(150);
    expect(parseHourly("1,000")).toBe(1000);
    expect(parseHourly("87.50")).toBe(87.5);
    for (const bad of ["", "0", "-5", "abc", "1e3", "9999", "NaN"]) expect(parseHourly(bad)).toBeNull();
  });
});

describe("the result when they aren't sure about 5,000 people", () => {
  const page = (patch: Partial<CheckState>) =>
    renderToStaticMarkup(
      createElement(WispResult, {
        state: state({ answers: all("no"), hourly: "150", view: "result", ...patch }),
        mode: "public",
        headingRef: createRef<HTMLHeadingElement>(),
        onHourly: () => {},
        onBack: () => {},
        onClear: () => {},
      }),
    )
      .replace(/<[^>]+>/g, "")
      .replace(/&#x27;/g, "'");

  it("says why all 15 were counted, not that all 15 apply", () => {
    const text = page({ under5k: "unsure" });
    expect(text).toContain("We counted all 15 because you weren't sure about the 5,000 line. If you are under it, 3 of these are optional.");
    expect(text).not.toContain("All 15 apply");
    expect(page({ under5k: "no" })).toContain("All 15 apply to your office.");
  });

  it("leads with the items that apply, and mentions the optional ones after", () => {
    const answers = { ...all("no"), lead: "yes", plan: "yes", written_risk: "yes" } as const;
    const text = page({ under5k: "yes", answers });
    expect(text).toMatch(/^2 of 12 in place/);
    expect(text).toContain("The other 3 are optional for you, and you have 1 of those in place.");
    expect(page({ under5k: "yes" })).toContain("you have none of those in place.");
    expect(page({ under5k: "no", answers })).toMatch(/^3 of 15 in place/);
  });

  it("shows the optional hours inside the total, from the open items only", () => {
    expect(page({ under5k: "unsure" })).toContain("This includes 3.5 hours for items that are optional under 5,000 people.");
    expect(page({ under5k: "unsure", size: "mid" })).toContain("This includes 4.25 hours for items");
    const oneLeft = { ...all("no"), written_risk: "yes", incident_plan: "yes", outside_testing: "partly" } as const;
    expect(page({ under5k: "unsure", answers: oneLeft })).toContain("This includes 0.5 hours for an item that is optional");
    expect(optionalHours(QUESTIONS, "large", {})).toBeNull();
  });

  it("mentions the price only when the count could change it", () => {
    expect(page({ under5k: "unsure" })).not.toContain(", our price");
    const five = { ...all("yes"), lead: "no", inventory: "no", written_risk: "no", outside_testing: "no", incident_plan: "no" } as const;
    expect(page({ under5k: "unsure", answers: five })).toContain("the hours, our price and the answer");
    const noPlan = { ...five, inventory: "yes", plan: "no" } as const;
    expect(page({ under5k: "unsure", answers: noPlan })).not.toContain(", our price");
  });

  it("stays quiet when the count is known or no optional item is open", () => {
    const optionalDone = { ...all("no"), written_risk: "yes", outside_testing: "yes", incident_plan: "yes" } as const;
    for (const patch of [{ under5k: "yes" }, { under5k: "no" }, { under5k: "unsure", answers: optionalDone }] as const) {
      expect(page(patch)).not.toContain("Settle that count");
    }
  });
});

describe("item times and the total", () => {
  const mixes: [string, (i: number) => Answer][] = [
    ["all partly", () => "partly"],
    ["partly and no", (i) => (i % 2 ? "no" : "partly")],
    ["a mix of all four", (i) => (["partly", "yes", "unsure", "partly", "no"] as const)[i % 5]],
    ["one partly", (i) => (i === 0 ? "partly" : "yes")],
  ];
  const cases = (["solo", "small", "mid"] as const).flatMap((size) =>
    (["yes", "no"] as const).flatMap((under5k) => mixes.map(([name, pick]) => ({ size, under5k, name, pick }))),
  );

  it.each(cases)("the listed times add up to the total: $size, under 5,000 $under5k, $name", ({ size, under5k, pick }) => {
    const answers = Object.fromEntries(QUESTIONS.map((q, i) => [q.id, pick(i)])) as Record<QuestionId, Answer>;
    const html = renderToStaticMarkup(
      createElement(WispResult, {
        state: state({ answers, size, under5k, hourly: "150", view: "result" }),
        mode: "public",
        headingRef: createRef<HTMLHeadingElement>(),
        onHourly: () => {},
        onBack: () => {},
        onClear: () => {},
      }),
    );
    const listed = [...html.matchAll(/Estimate: ([\d.]+) (minutes|hours?)/g)].map((m) => Number(m[1]) / (m[2] === "minutes" ? 60 : 1));
    const total = Number(html.match(/We estimate ([\d.]+) hours?/)![1]);
    expect(listed).toHaveLength(score(state({ answers, size, under5k })).open.length);
    expect(Math.round(listed.reduce((a, b) => a + b, 0) * 4) / 4).toBe(total);
  });
});

describe("handoff", () => {
  it("keeps the send button focusable, so a failed send doesn't lose a keyboard user's place", () => {
    const html = renderToStaticMarkup(createElement(WispHandoff, { openItems: 3, mode: "public" }));
    expect(html).toMatch(/<button[^>]* aria-disabled="false"/);
    expect(html).not.toMatch(/<button[^>]* disabled/);
  });

  const contact = { name: " Pat ", business: "Example Tax", email: "pat@example.com", phone: "" };

  it("sends contact details and a count, and nothing else", () => {
    const body = buildHandoff(contact, 6);
    expect(body).toEqual({
      name: "Pat",
      business: "Example Tax",
      email: "pat@example.com",
      phone: "",
      service: "WISP Check",
      message: "Number of open items: 6",
    });
    expect(Object.keys(HANDOFF_LABELS)).toEqual(Object.keys(body));
  });

  it("posts exactly the body that was shown", async () => {
    const post = vi.fn(async () => new Response("{}", { status: 200 }));
    const body = buildHandoff(contact, 6);
    expect(await sendHandoff(body, post as unknown as typeof fetch)).toBe("sent");
    const [url, init] = post.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("/api/contact");
    expect(JSON.parse(init.body as string)).toEqual(body);
  });

  it("reports a refusal or a dropped connection", async () => {
    const reply = (status: number) => (async () => new Response("{}", { status })) as unknown as typeof fetch;
    const body = buildHandoff(contact, 1);
    expect(await sendHandoff(body, reply(429))).toBe("busy");
    expect(await sendHandoff(body, reply(500))).toBe("failed");
    expect(await sendHandoff(body, (async () => { throw new Error("offline"); }) as unknown as typeof fetch)).toBe("failed");
  });

  it("asks for what the contact route needs", () => {
    expect(contactProblems(contact)).toEqual({});
    expect(Object.keys(contactProblems({ name: " ", business: "", email: "nope", phone: "" }))).toEqual(["name", "business", "email"]);
  });
});

describe("reminder box", () => {
  const text = (html: string) =>
    html.replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").replace(/ ([.,])/g, "$1");
  const result = (a: Answer, reminders: boolean | undefined, mode: "public" | "call" = "public") =>
    renderToStaticMarkup(
      createElement(WispResult, {
        state: state({ answers: all(a), view: "result" }), mode, reminders,
        headingRef: createRef<HTMLHeadingElement>(), onHourly: () => {}, onBack: () => {}, onClear: () => {},
      }),
    );
  const box = renderToStaticMarkup(createElement(WispReminders, { openItems: 3 }));

  it("shows with open items and with none, next to but apart from the call request", () => {
    expect(result("no", true)).toMatch(/Send this to Duke[\s\S]*Email me reminders<\/button>/);
    expect(result("yes", true)).toContain("Email me reminders</button>");
    expect(result("yes", true)).not.toContain("Send this to Duke");
  });

  it("is gone when off, and never on the call page", () => {
    for (const html of [result("no", false), result("yes", undefined), result("no", true, "call")]) {
      expect(html).not.toMatch(/remind/i);
    }
  });

  it("starts unticked, and shows the exact wording it saves", () => {
    expect(box).toMatch(/type="checkbox"/);
    expect(box).not.toMatch(/checked=/);
    for (const part of REMINDER_WORDING.split("\n\n")) expect(text(box)).toContain(part);
    expect(readReminderTick(REMINDER_TICK)).toEqual(REMINDER_TICK);
  });

  it("lists every field it sends", () => {
    const list = text(box.slice(box.indexOf("This is everything")));
    for (const label of [...Object.values(HANDOFF_LABELS), "Reminder box", "Page", "Wording"]) expect(list).toContain(`${label}:`);
    expect(Object.keys(REMINDER_TICK)).toEqual(["reminders", "page", "wording"]);
    expect(list).toContain("Our server adds the time");
  });

  it("only counts as saved when the server says saved", async () => {
    const body = { ...buildHandoff({ name: "Pat", business: "B", email: "p@example.com", phone: "" }, 0), consent: REMINDER_TICK };
    const reply = (json: unknown, status = 200) => (async () => Response.json(json, { status })) as unknown as typeof fetch;
    expect(await sendHandoff(body, reply({ ok: true, saved: true }))).toBe("sent");
    expect(await sendHandoff(body, reply({ ok: true }))).toBe("failed");
    expect(await sendHandoff(body, reply({ error: "Not saved" }, 502))).toBe("failed");
    expect(await sendHandoff(body, reply({}, 429))).toBe("busy");
    expect(await sendHandoff(body, (async () => new Response("<html>")) as unknown as typeof fetch)).toBe("failed");
  });

  it("is explained on the privacy page", () => {
    const page = text(renderToStaticMarkup(PrivacyPolicy()));
    for (const s of ["our customer records", "exact wording of the box", "date and time", "number of open items", "stop link", "do-not-email list", "delete"]) {
      expect(page).toContain(s);
    }
  });
});

describe("saved answers", () => {
  const fakeStorage = () => {
    const m = new Map<string, string>();
    return {
      m,
      getItem: (k: string) => m.get(k) ?? null,
      setItem: (k: string, v: string) => void m.set(k, v),
      removeItem: (k: string) => void m.delete(k),
    };
  };

  it("survives a refresh, and clear leaves nothing behind", () => {
    const s = fakeStorage();
    const before = createStore("k", () => s);
    before.set({ size: "mid", answers: { plan: "partly" }, hourly: "150" });
    const after = createStore("k", () => s);
    expect(after.get()).toEqual(before.get());
    after.clear();
    expect(s.m.size).toBe(0);
    expect(after.get()).toEqual(EMPTY_STATE);
  });

  it("ignores junk and still works when storage is blocked", () => {
    expect(parseState("{nope")).toEqual(EMPTY_STATE);
    expect(parseState('{"answers":{"plan":"maybe","x":"yes"},"size":9,"view":"?"}')).toEqual(EMPTY_STATE);
    const blocked = createStore("k", () => { throw new Error("blocked"); });
    blocked.set({ size: "solo" });
    expect(blocked.get().size).toBe("solo");
  });
});

describe("copy and privacy rules, checked against the source", () => {
  const read = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((f) =>
      f.isDirectory() ? read(join(dir, f.name)) : f.name.includes(".test.") ? [] : [readFileSync(join(dir, f.name), "utf8")],
    );
  const ui = read(join(process.cwd(), "src/app/tools/wisp")).join("\n");
  // Without import paths: the shared words live in a folder called "compliance".
  const source = `${ui}\n${read(join(process.cwd(), "src/lib/wisp")).join("\n")}`.replace(/from "[^"]+";/g, "");

  it("avoids banned words, em dashes and PTIN claims", () => {
    expect(source).not.toMatch(/complian|certif|guarant|\u2014|&mdash;|PTIN/i);
  });

  it("doesn't promise that closing the tab clears the answers", () => {
    expect(source).not.toMatch(/closing the tab clears|when the\s+(\/\/ )?tab closes/i);
    expect(ui).toMatch(/Your browser may also bring them back/);
  });

  it("never puts answers in analytics, logs, the URL or lasting storage", () => {
    expect(source).not.toMatch(/lib\/analytics|\btrack\(["']|console\.|localStorage|history\.|useRouter|searchParams|location\./);
    expect(source.match(/\bpost\(/g)).toHaveLength(1);
  });
});

describe("guide links in the result", () => {
  it("name real guides by their real titles", () => {
    for (const g of Object.values(GUIDE_FOR)) expect(guideBySlug(g.slug).title).toBe(g.title);
  });
});

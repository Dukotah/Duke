import { existsSync, readFileSync } from "node:fs";
import { afterEach, expect, it, vi } from "vitest";
import type { NextRequest } from "next/server";
import { GET, POST } from "@/app/api/crm/outreach/route";

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

const req = (user?: string) =>
  ({
    headers: new Headers(user ? { "x-user-id": user } : {}),
    json: async () => ({ leads: [{ id: "1", email: "a@example.com" }], subject: "s", body: "b", fromName: "f" }),
  }) as unknown as NextRequest;

it("never sends, even fully configured", async () => {
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubEnv("OUTREACH_DOMAIN_VERIFIED", "true");
  vi.stubEnv("OUTREACH_AUTO_SEQUENCE", "true");
  const fetchSpy = vi.fn();
  vi.stubGlobal("fetch", fetchSpy);
  expect((await POST(req("u1"))).status).toBe(410);
  expect((await POST(req())).status).toBe(401);
  expect(await (await GET(req("u1"))).json()).toMatchObject({ remaining: 0, live: false });
  expect(fetchSpy).not.toHaveBeenCalled();
});

it("has no scheduled sender", () => {
  expect(JSON.parse(readFileSync("vercel.json", "utf8")).crons).toEqual([]);
  expect(existsSync("src/app/api/crm/cron/tick/route.ts")).toBe(false);
});

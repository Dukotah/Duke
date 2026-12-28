import { afterEach, describe, expect, it, vi } from "vitest";
import { guides } from "./library";
import { ALWAYS_UP, BATCHES, liveDates } from "./posting";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("posting guides in batches", () => {
  it("puts every tax and general guide in one batch, or on the always-up list", () => {
    const placed = [...ALWAYS_UP, ...BATCHES.flatMap((b) => b.slugs)];
    expect(new Set(placed).size).toBe(placed.length);
    expect([...placed].sort()).toEqual(guides.filter((g) => g.group !== "health").map((g) => g.slug).sort());
  });

  it("goes up in order, on real days that aren't in the future", () => {
    const live = BATCHES.map((b) => b.live);
    const firstWaiting = live.indexOf(null);
    if (firstWaiting >= 0) expect(live.slice(firstWaiting).every((d) => d === null)).toBe(true);
    const days = live.filter((d) => d !== null);
    expect([...days].sort()).toEqual(days);
    const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
    for (const d of days) {
      expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(d <= tomorrow, d).toBe(true);
    }
  });

  it("dates a guide by the batch it went up in", () => {
    const dates = liveDates([{ live: "2027-01-05", slugs: ["a"] }, { live: null, slugs: ["b"] }]);
    expect([...dates]).toEqual([["a", "2027-01-05"]]);
  });

  it("hides a waiting guide from the library and from links", async () => {
    vi.stubEnv("NEXT_PUBLIC_ALL_GUIDES", "");
    vi.resetModules();
    const posting = await import("./posting");
    const library = await import("./library");
    const waiting = posting.BATCHES.filter((b) => !b.live).flatMap((b) => b.slugs);
    for (const s of waiting) {
      expect(library.guides.some((g) => g.slug === s), s).toBe(false);
      expect(posting.linkIsUp(`/blog/${s}`), s).toBe(false);
      expect(posting.linkIsUp(`/blog/${s}#part`), s).toBe(false);
    }
    for (const s of posting.ALWAYS_UP) expect(library.guides.some((g) => g.slug === s), s).toBe(true);
    expect(posting.linkIsUp("/pricing")).toBe(true);
    expect(posting.linkIsUp("/blog")).toBe(true);
  });
});

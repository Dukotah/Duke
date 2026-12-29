import { describe, expect, it } from "vitest";
import { findGuides } from "./find";
import { guides } from "./library";

const top = (q: string) => findGuides(guides, q).map((g) => g.slug);

describe("the guide search", () => {
  it("finds the guide people mean, in their own words", () => {
    expect(top("efin dropped")[0]).toBe("efin-dropped-or-inactive");
    expect(top("W2 photo")).toContain("client-texted-photo-of-w2");
    expect(top("w-2")).toEqual(top("w2"));
    expect(top("do I need a WISP for my PTIN?")).toContain("do-you-need-a-wisp-to-renew-your-ptin");
    expect(top("passwords")).toContain("tax-office-password-rules");
  });
  it("puts title matches first and says nothing for nonsense", () => {
    expect(top("bookkeepers")[0]).toBe("do-bookkeepers-need-a-wisp");
    expect(top("zzzz")).toEqual([]);
    expect(top("  ?")).toEqual([]);
  });
});

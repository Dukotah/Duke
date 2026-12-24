import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }), usePathname: () => "/schedule" }));
vi.mock("@/components/Nav", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

import Contact from "@/components/Contact";
import ScheduleClient from "@/app/schedule/ScheduleClient";

const inOrder = (html: string, labels: string[]) => {
  const at = labels.map((l) => html.indexOf(l));
  expect(at).not.toContain(-1);
  expect(at).toEqual([...at].sort((a, b) => a - b));
};

describe("service choices", () => {
  it("contact form lists Security compliance first and keeps website and IT", () => {
    const html = renderToStaticMarkup(createElement(Contact));
    const values = [...html.matchAll(/<option value="([^"]*)"/g)].map((m) => m[1]);
    expect(values.slice(0, 2)).toEqual(["", "security-compliance"]);
    expect(values).toEqual(expect.arrayContaining(["website", "it-support"]));
  });

  it("booking page lists the security plan first and keeps website and IT", () => {
    const html = renderToStaticMarkup(createElement(ScheduleClient));
    inOrder(html, ["What is the call about?", "A written security plan or setup", "IT support", "Website help", "Something else"]);
  });
});

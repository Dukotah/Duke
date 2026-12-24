// The site menu. The header and footer both read this.

import { BOOKING_URL, CHECK_URL } from "./contact";
import { offices } from "./offices";

export type NavLink = { label: string; href: string };

export const whoWeHelp: NavLink[] = offices.map((o) => ({ label: o.name, href: o.href }));

export const mainLinks: NavLink[] = [
  { label: "What we do", href: "/services" },
  { label: "How it works", href: "/process" },
  { label: "Pricing", href: "/pricing" },
  { label: "Guides", href: "/blog" },
  { label: "About", href: "/about" },
];

// Listed here, not read from the guide library, so the library stays out of every
// page's scripts. guides.test.ts checks that no health guide is missing.
const healthGuides = [
  "/blog/hipaa-security-checklist-sonoma-county-healthcare",
  "/blog/ai-for-healthcare-practices-sonoma-county",
];
const notForTheCheck = [...offices.filter((o) => o.kind !== "tax").map((o) => o.href), "/industries", ...healthGuides];

/**
 * The menu's main button. The online check asks tax questions, so health and
 * mortgage pages, and the check itself, offer a call instead.
 */
export function menuButton(pathname: string): NavLink & { event: "cta_free_check" | "cta_book_call" } {
  return notForTheCheck.includes(pathname) || pathname.startsWith(CHECK_URL)
    ? { label: "Book a call", href: BOOKING_URL, event: "cta_book_call" }
    : { label: "Free check", href: CHECK_URL, event: "cta_free_check" };
}

/** Footer only, under the office pages. */
export const fitLink: NavLink = { label: "Is your office a fit?", href: "/industries" };

/** Footer only, for people we already do IT or website work for. */
export const currentClientLinks: NavLink[] = [
  { label: "IT support", href: "/it-support-sonoma-county" },
  { label: "Website help", href: "/web-design-sonoma-county" },
];

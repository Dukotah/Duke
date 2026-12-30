// The site menu. The header and footer both read this.

import { BOOKING_URL, BUILDER_URL, CHECK_URL, TAX_URL } from "./contact";
import { offices } from "./offices";
import { HEALTH_GUIDES, HEALTH_PAGES, MORTGAGE_PAGES } from "./open";

export type NavLink = { label: string; href: string };

export const whoWeHelp: NavLink[] = offices.map((o) => ({ label: o.name, href: o.href }));

export const IT_URL = "/it-support-sonoma-county";
export const WEBSITE_URL = "/web-design-sonoma-county";
export const AUTOMATION_URL = "/ai-integration-small-business";

export const mainLinks: NavLink[] = [
  { label: "IT support", href: IT_URL },
  { label: "Automation", href: AUTOMATION_URL },
  { label: "Websites", href: WEBSITE_URL },
  { label: "Tax offices", href: TAX_URL },
  { label: "About", href: "/about" },
];

/** The security plan side of the site: its own menu, and a column in the footer. */
export const securityLinks: NavLink[] = [
  { label: "Security plans", href: TAX_URL },
  { label: "What we do", href: "/services" },
  { label: "How it works", href: "/process" },
  { label: "Plan prices", href: "/pricing" },
  { label: "Guides", href: "/blog" },
];

/** Pages about general tech help. They offer a call, not the plan builder. */
export const GENERAL_PAGES = [
  "/", IT_URL, AUTOMATION_URL, WEBSITE_URL, "/about", "/locations", "/schedule", "/reviews", "/software-development", "/services/email-marketing",
];

/** General pages show the general menu. Everything else is about security plans, and keeps that menu. */
export function menuFor(pathname: string): { offices: NavLink[]; links: NavLink[] } {
  return GENERAL_PAGES.includes(pathname)
    ? { offices: [], links: mainLinks }
    : { offices: whoWeHelp.length > 1 ? whoWeHelp : [], links: securityLinks }; // a list of one isn't worth a menu
}

const notForTheBuilder = [...GENERAL_PAGES, ...HEALTH_PAGES, ...MORTGAGE_PAGES, "/industries", ...HEALTH_GUIDES];

/**
 * The menu's main button. The plan builder is for tax offices, so general, health
 * and mortgage pages, and the check and builder themselves, offer a call instead.
 */
export function menuButton(pathname: string): NavLink & { event: "cta_write_plan" | "cta_book_call" } {
  return notForTheBuilder.includes(pathname) || pathname.startsWith(CHECK_URL)
    ? { label: "Book a call", href: BOOKING_URL, event: "cta_book_call" }
    : { label: "Write your plan", href: BUILDER_URL, event: "cta_write_plan" };
}

/** Footer only, under the office pages. */
export const fitLink: NavLink = { label: "Is your office a fit?", href: "/industries" };

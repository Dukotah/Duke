// Which offices the site is open to. Tax offices always are.
//
// Health (dental, therapy, chiropractic and the health guides) and mortgage are
// each held back until their setting says "on". While one is held, its pages
// redirect to /industries for now, and nothing on the site offers that work or
// links to them. Set the setting in Vercel and redeploy to open one. The value
// is read when the site is built.
//
// Everything that depends on this imports it from here. The names must be
// written out in full, or the browser code can't see them.
// src/__tests__/heldOffices.test.ts checks every combination.

export const HEALTH = process.env.NEXT_PUBLIC_HEALTH_OFFICES === "on";
export const MORTGAGE = process.env.NEXT_PUBLIC_MORTGAGE_OFFICES === "on";
export const TAX_ONLY = !HEALTH && !MORTGAGE;

export const HEALTH_PAGES = ["/dental-security", "/therapy-security", "/chiropractic-security"];
// Listed here, not read from the guide library, so the library stays out of every
// page's scripts. guides.test.ts checks that no health guide is missing.
export const HEALTH_GUIDES = [
  "/blog/hipaa-security-checklist-sonoma-county-healthcare",
  "/blog/ai-for-healthcare-practices-sonoma-county",
];
export const MORTGAGE_PAGES = ["/mortgage-security"];

/** Pages that can't be opened now. */
export const heldPages = [...(HEALTH ? [] : [...HEALTH_PAGES, ...HEALTH_GUIDES]), ...(MORTGAGE ? [] : MORTGAGE_PAGES)];

/** The things that aren't held, as "a", "a and b" or "a, b and c". */
export function listOpen(...items: (string | false)[]): string {
  const open = items.filter((i) => i !== false);
  return open.length < 2 ? open.join("") : `${open.slice(0, -1).join(", ")} and ${open[open.length - 1]}`;
}

/** "tax, health and mortgage", or as many of them as are open. */
export const OFFICE_KINDS = listOpen("tax", HEALTH && "health", MORTGAGE && "mortgage");
/** The same, with each kind of health office named. */
export const OFFICE_NAMES = listOpen("tax", HEALTH && "dental", HEALTH && "therapy", HEALTH && "chiropractic", MORTGAGE && "mortgage");
/** The offices the FTC rule covers. */
export const FTC_OFFICES = listOpen("tax", MORTGAGE && "mortgage");
/** For the guides, which are written for tax and health offices. */
export const TAX_OR_HEALTH = HEALTH ? "tax or health" : "tax";

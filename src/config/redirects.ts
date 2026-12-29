// Where old addresses go. next.config.ts serves these.
//
// Every entry points straight at a page that exists, never at another entry.
// A page with no close match isn't listed, so it returns "not found". Google
// advises against sending many old pages to one unrelated page.
// src/__tests__/siteMap.test.ts checks all of this.
//
// Pages held back in content/compliance/open.ts, and old addresses that lead to
// one, go to /industries for now. Those are temporary, so browsers and search
// engines don't keep them after the page opens.

import { heldPages } from "../content/compliance/open";

const towns = [
  "bodega-bay", "cotati", "glen-ellen", "guerneville", "healdsburg", "novato",
  "petaluma", "rohnert-park", "sebastopol", "sonoma", "windsor",
];

/** Service pages by town. Santa Rosa had these too, and still has its own town page. */
const byTown = (service: string, names: string[]) => names.map((t) => `/${service}-${t}`);
const serviceTowns = ["santa-rosa", ...towns.filter((t) => t !== "novato")];

/** Final page, then every old address that leads to it. */
const moved: Record<string, string[]> = {
  "/tools": [
    "/assessment", "/audit", "/business-analysis", "/compare", "/it-health-check",
    "/tools/compliance", "/tools/health-check", "/tools/missed-call-calculator",
  ],
  "/schedule": ["/get-started"],
  "/sample-plan": ["/work"],
  "/#contact": ["/contact"],
  "/reviews": ["/testimonials"],
  "/industries": ["/industries/healthcare"],
  "/locations": towns.map((t) => `/${t}`),
  "/cybersecurity-small-business": [
    "/cybersecurity", "/services/cybersecurity",
    ...byTown("cybersecurity", serviceTowns.filter((t) => t !== "cotati")),
  ],
  "/it-support-sonoma-county": ["/it-support", "/services/it-support", ...byTown("it-support", serviceTowns)],
  "/web-design-sonoma-county": [
    "/web-development", "/services/web-development", "/tools/website-cost-estimator",
    ...byTown("web-design", serviceTowns),
  ],
  "/blog/small-business-cybersecurity-threats-sonoma-county": [
    "/blog/do-small-businesses-need-cybersecurity",
    "/blog/winery-cybersecurity-sonoma-county",
  ],
  "/blog/ransomware-protection-small-business": ["/blog/what-is-ransomware-and-how-do-you-stop-it"],
  "/blog/hipaa-security-checklist-sonoma-county-healthcare": ["/blog/is-my-small-business-website-hipaa-compliant"],
  "/blog/how-to-choose-an-it-company-sonoma-county": ["/blog/local-it-company-vs-national-msp"],
  "/blog/what-is-managed-it-support": [
    "/blog/managed-it-support-vs-break-fix-sonoma-county",
    "/blog/what-is-a-managed-service-provider",
    "/blog/how-much-does-it-support-cost-for-small-business",
  ],
  "/blog/how-much-does-a-website-cost-for-a-small-business": [
    "/blog/how-much-does-a-website-cost-sonoma-county",
    "/blog/how-much-should-a-small-business-website-cost",
    "/blog/small-business-website-cost-guide",
  ],
};

const HELD_TO = "/industries";

export const redirects = [
  ...Object.entries(moved).flatMap(([destination, sources]) => {
    const held = heldPages.includes(destination);
    return sources.map((source) => ({ source, destination: held ? HELD_TO : destination, permanent: !held }));
  }),
  ...heldPages.map((source) => ({ source, destination: HELD_TO, permanent: false })),
];

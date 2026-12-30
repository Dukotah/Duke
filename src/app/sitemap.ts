import type { MetadataRoute } from "next";
import { guides } from "@/app/blog/_guides/library";
import { offices } from "@/content/compliance/offices";
import { SITE_URL } from "@/config/site";

// Every page we want found, once. A page that is kept out of search, or an
// address that has moved, doesn't belong here. src/__tests__/siteMap.test.ts
// checks this list against the page files.
//
// Only the guides carry a date, because someone records when each was last
// read. A date that changes on every build tells a search engine nothing.
const pages = [
  "/",
  "/it-support-sonoma-county",
  "/ai-integration-small-business",
  "/web-design-sonoma-county",
  "/tax",
  ...offices.map((o) => o.href),
  "/industries",
  "/services",
  "/cybersecurity-small-business",
  "/process",
  "/pricing",
  "/sample-plan",
  "/tools/wisp",
  "/tools/wisp-builder",
  "/tools/5000-client-count",
  "/tools/vendor-security-letter",
  "/tools/fix-my-setup",
  "/tools",
  "/tools/email-headers",
  "/tools/password",
  "/about",
  "/faq",
  "/security",
  "/locations",
  "/santa-rosa",
  "/schedule",
  "/blog",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: p === "/" ? SITE_URL : `${SITE_URL}${p}` })),
    ...guides.map((g) => ({ url: `${SITE_URL}/blog/${g.slug}`, lastModified: new Date(g.updated) })),
  ];
}

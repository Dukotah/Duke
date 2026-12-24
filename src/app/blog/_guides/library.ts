// Every guide in the library, once. The index page, the sitemap, each guide's
// metadata and its dates all read this list. `guides` leaves out the health
// guides while content/compliance/open.ts holds them back.
//
// `posted` is the day the page first went into this site's code. `updated` is
// the day someone last read the whole guide against its sources. Don't move
// `updated` for a typo.

import type { OfficeKind } from "@/content/compliance/offices";
import { HEALTH, TAX_OR_HEALTH, listOpen } from "@/content/compliance/open";

export type Guide = {
  slug: string;
  /** The h1, and the name used in links. */
  title: string;
  /** For the browser tab and search results, without the firm's name. */
  tabTitle: string;
  /** Search description. Also the sentence under the link on /blog. */
  description: string;
  group: GroupId;
  /** Which "stays responsible" note it carries. */
  kind: OfficeKind | "all";
  posted: string;
  updated: string;
};

export const groups = [
  { id: "tax", title: "For tax offices" },
  { id: "health", title: "For health offices" },
  { id: "everyday", title: "Everyday security, any office" },
  { id: "choosing", title: "Choosing help and tools" },
] as const;
export type GroupId = (typeof groups)[number]["id"];

const READ = "2026-12-23";

const all: Guide[] = [
  {
    slug: "how-to-fill-in-the-irs-security-plan-template",
    title: "How to fill in the free IRS security plan template",
    tabTitle: "Fill In the Free IRS Security Plan Template",
    description:
      "IRS Publication 5708 has a sample security plan for tax offices. What to write in each part, and which lines to change before you sign it.",
    group: "tax",
    kind: "tax",
    posted: READ,
    updated: READ,
  },
  {
    slug: "seasonal-staff-logins-tax-season",
    title: "Seasonal staff logins: before, during and after tax season",
    tabTitle: "Seasonal Staff Logins in Tax Season",
    description:
      "How to give seasonal help the access they need, train them before they start, and shut every login off on their last day.",
    group: "tax",
    kind: "tax",
    posted: READ,
    updated: READ,
  },
  {
    slug: "ai-for-professional-services-sonoma-county",
    title: "AI tools and client tax information",
    tabTitle: "AI Tools and Client Tax Information",
    description:
      "What a tax office can safely put into an AI tool, what the federal consent rule says, and a short staff policy you can copy.",
    group: "tax",
    kind: "tax",
    posted: "2026-06-22",
    updated: READ,
  },
  {
    slug: "hipaa-security-checklist-sonoma-county-healthcare",
    title: "HIPAA security checklist for a small health office",
    tabTitle: "HIPAA Security Checklist for Small Offices",
    description:
      "The HIPAA Security Rule in plain words for dental, therapy and chiropractic offices, with a link to the rule beside every item.",
    group: "health",
    kind: "health",
    posted: "2026-05-30",
    updated: READ,
  },
  {
    slug: "ai-for-healthcare-practices-sonoma-county",
    title: "AI tools and patient information",
    tabTitle: "AI Tools and Patient Information",
    description:
      "When an AI tool needs a signed agreement, why taking the name out isn't enough, and what to ask about AI note takers.",
    group: "health",
    kind: "health",
    posted: "2026-06-22",
    updated: READ,
  },
  {
    slug: "first-day-lost-laptop-suspicious-login",
    title: "Lost laptop or strange login: what to do on the first day",
    tabTitle: "Lost Laptop or Strange Login: The First Day",
    description:
      `Steps to take today, what to write down, and who may need to hear from you, with the deadlines for ${listOpen("tax", HEALTH && "health")} offices.`,
    group: "everyday",
    kind: "all",
    posted: READ,
    updated: READ,
  },
  {
    slug: "why-your-business-needs-mfa",
    title: "How to add a second step to your logins",
    tabTitle: "How to Add a Second Step to Your Logins",
    description:
      "Which accounts to do first, which kind of second step to pick, and where the setting is in Google Workspace and Microsoft 365.",
    group: "everyday",
    kind: "all",
    posted: "2026-05-30",
    updated: READ,
  },
  {
    slug: "how-to-back-up-your-small-business-data",
    title: "How to back up your office files, and test it",
    tabTitle: "How to Back Up Your Office Files",
    description:
      "Why a synced folder isn't a backup, where to keep your copies, and how to do a test restore that proves they work.",
    group: "everyday",
    kind: "all",
    posted: "2026-05-30",
    updated: READ,
  },
  {
    slug: "ransomware-protection-small-business",
    title: "Ransomware: how to prepare, and what to do in the first hour",
    tabTitle: "Ransomware: Prepare, and the First Hour",
    description:
      "What ransomware is, the few things that help a small office most, and what to do first if a computer shows a ransom note.",
    group: "everyday",
    kind: "all",
    posted: "2026-05-30",
    updated: READ,
  },
  {
    slug: "small-business-cybersecurity-threats-sonoma-county",
    title: "Five security problems small offices run into",
    tabTitle: "Five Security Problems in Small Offices",
    description:
      "Fake emails, reused passwords, missed updates, lost devices and old accounts. What each one looks like, and the fix.",
    group: "everyday",
    kind: "all",
    posted: "2026-06-01",
    updated: READ,
  },
  {
    slug: "free-antivirus-vs-managed-security-small-business",
    title: "Is free antivirus enough for a small office?",
    tabTitle: "Is Free Antivirus Enough for a Small Office?",
    description:
      "What the antivirus built into your computer does well, what it can't do, and when paying for more makes sense.",
    group: "everyday",
    kind: "all",
    posted: "2026-06-06",
    updated: READ,
  },
  {
    slug: "how-to-choose-an-it-company-sonoma-county",
    title: "How to choose an IT company",
    tabTitle: "How to Choose an IT Company in Sonoma County",
    description:
      "Questions to ask before you hire, what a good answer sounds like, and what should be in the contract. They work on us too.",
    group: "choosing",
    kind: "all",
    posted: "2026-05-29",
    updated: READ,
  },
  {
    slug: "what-is-managed-it-support",
    title: "What managed IT is, and whether you need it",
    tabTitle: "What Managed IT Is, and Whether You Need It",
    description:
      "Managed IT means paying a monthly fee for someone to look after your computers. What it covers, how it's priced, and what it leaves out.",
    group: "choosing",
    kind: "all",
    posted: "2026-05-30",
    updated: READ,
  },
  {
    slug: "cloud-vs-local-server-small-business",
    title: "Cloud storage or an office server?",
    tabTitle: "Cloud Storage or an Office Server?",
    description:
      `How each one works for a small ${TAX_OR_HEALTH} office, what you have to look after either way, and how to decide.`,
    group: "choosing",
    kind: "all",
    posted: "2026-05-30",
    updated: READ,
  },
  {
    slug: "google-workspace-vs-microsoft-365-small-business",
    title: "Google Workspace or Microsoft 365 for a small office",
    tabTitle: "Google Workspace or Microsoft 365?",
    description:
      `Current list prices, what each plan adds, and the settings that matter most if you hold ${HEALTH ? "tax or patient" : "tax"} records.`,
    group: "choosing",
    kind: "all",
    posted: "2026-05-30",
    updated: READ,
  },
  {
    slug: "how-much-does-a-website-cost-for-a-small-business",
    title: "What a small office website costs",
    tabTitle: "What a Small Office Website Costs",
    description:
      "What you pay for with a do-it-yourself site or a hired designer, what pushes the price up, and what to keep off your website.",
    group: "choosing",
    kind: "all",
    posted: "2026-05-30",
    updated: READ,
  },
];

export const guides = all.filter((g) => HEALTH || g.group !== "health");
export const openGroups = groups.filter((x) => guides.some((g) => g.group === x.id));

/** Finds a held guide too, because its page is still built. */
export function guideBySlug(slug: string): Guide {
  const guide = all.find((g) => g.slug === slug);
  if (!guide) throw new Error(`No guide called ${slug}`);
  return guide;
}

/** "2026-12-23" becomes "December 23, 2026", whatever time zone the build runs in. */
export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

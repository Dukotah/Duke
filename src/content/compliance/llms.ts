// What /llms.txt and /llms-full.txt say. AI tools read these. Prices stay out:
// they live on /pricing. siteMap.test.ts checks the links against the sitemap.

import { guides } from "@/app/blog/_guides/library";
import { SITE_URL } from "@/config/site";
import { offices, type OfficeId } from "./offices";
import { HEALTH, MORTGAGE, OFFICE_NAMES, TAX_ONLY } from "./open";

const label = (name: string) => (name.endsWith("offices") ? name : `${name} offices`);
const OFFICE_HEADING = TAX_ONLY ? "For tax offices" : "Pages for each kind of office";

const about: Record<OfficeId, string> = {
  tax: "The FTC Safeguards Rule, for anyone paid to prepare tax returns.",
  dental: "Where patient records sit, and which outside companies need a signed agreement.",
  therapy: "Whether HIPAA applies, notes, video visits and solo practice.",
  chiropractic: "One patient visit from start to finish, and where the records go.",
  mortgage: "The FTC Safeguards Rule, along the path of a loan file.",
};


const GENERAL = `## What it does

- [IT support](${SITE_URL}/it-support-sonoma-county): Computers, printers, Wi-Fi, email and backups.
- [Automation](${SITE_URL}/ai-integration-small-business): Connecting the programs a business already uses, to cut work done by hand.
- [Websites](${SITE_URL}/web-design-sonoma-county): Small new sites, and fixes to old ones.
- [Security plans](${SITE_URL}/tax): Written plans for small ${OFFICE_NAMES} offices, and the setup they describe.
`;

export const LLMS = `# Copper Bay Tech

> Copper Bay Tech is a one-person firm in Santa Rosa, California, run by Duke Hutcheon. It gives small businesses local tech help: IT support, automation, websites and security. It also writes security plans with small ${OFFICE_NAMES} offices, and has free tools for them.

## Quick facts

- **For:** Small businesses, most of them 1 to 10 people.
- **Where:** Visits in Sonoma and Marin counties. Screen share for the rest of California.
- **Contact:** (707) 239-6725, contact@copperbaytech.com. Monday to Friday, 9 am to 6 pm.
- **What it is not:** A law firm, a government agency, or a round-the-clock monitoring service. The business stays responsible for its own security.

${GENERAL}
## ${OFFICE_HEADING}

${offices.map((o) => `- [${label(o.name)}](${SITE_URL}${o.href})`).join("\n")}

## Security plan services

- **Setup:** Writes the plan with the office and sets up what's in it. One time.
- **Gap Visit:** For offices that have a written plan and three or fewer open items.
- **Upkeep:** An optional monthly check, with a yearly review of the whole plan.
- [Services](${SITE_URL}/services)
- [How it works](${SITE_URL}/process)
- [Current prices](${SITE_URL}/pricing)
- [Sample plan and records for a made-up office](${SITE_URL}/sample-plan)

## Free tools for tax offices

- [15 questions for tax offices](${SITE_URL}/tools/wisp): Shows what is in place, what to fix first and what a small office can skip. No email needed. Answers stay in the browser.
- [Security plan builder for tax offices](${SITE_URL}/tools/wisp-builder): Three short screens, mostly taps, then download a draft written information security plan (WISP) as a Word file, plus a dated list of what isn't done and steps for the programs you use. A second button makes a folder with staff rules, letters to companies, a training record, a check log and an equipment list. The page lists every question and a full sample plan. No email needed.
- [5,000 client count](${SITE_URL}/tools/5000-client-count): Who counts toward the 5,000 line in 16 CFR 314.6, a counter, and the four parts of the FTC Safeguards Rule that become optional under it.
- [Vendor security letter](${SITE_URL}/tools/vendor-security-letter): A letter asking a company how it protects client information, with questions for 12 kinds of company. Copy it or download it.
- [Fix my setup](${SITE_URL}/tools/fix-my-setup): Security settings to turn on in common tax software, email, computers, phones and cloud storage, with a link to each maker's page and the date it was read. Says where the steps couldn't be confirmed.
- ${TAX_ONLY ? "Offices can also go through the questions" : "Other offices can go through the questions"} by phone.

## More

- [About](${SITE_URL}/about)
- [Common questions](${SITE_URL}/faq)
- [Where we visit](${SITE_URL}/locations)
- [How we protect your information](${SITE_URL}/security)
- [Guides](${SITE_URL}/blog)
- [Book a call](${SITE_URL}/schedule)
- [Full page index](${SITE_URL}/llms-full.txt)
`;

export const LLMS_FULL = `# Copper Bay Tech: full site index

> Copper Bay Tech is a one-person firm in Santa Rosa, California, run by Duke Hutcheon. It gives small businesses local tech help, and writes security plans with small ${OFFICE_NAMES} offices. Contact: (707) 239-6725, contact@copperbaytech.com.

For the short version, see ${SITE_URL}/llms.txt.

${GENERAL}
## ${OFFICE_HEADING}

${offices.map((o) => `- [${label(o.name)}](${SITE_URL}${o.href}): ${about[o.id]}`).join("\n")}
- [Who we help](${SITE_URL}/industries): ${
  HEALTH && MORTGAGE ? "All five, the two rules behind them" : HEALTH ? "All four, the two rules behind them" : MORTGAGE ? "Both kinds, the rule behind them" : "The rule behind the work"
}, and when an office does not need us.

## Security plan services

- [Services](${SITE_URL}/services): Setup, Gap Visit and Upkeep, and what we do not do.
- [Security for a small office](${SITE_URL}/cybersecurity-small-business): What the work covers, item by item.
- [How it works](${SITE_URL}/process)
- [Pricing](${SITE_URL}/pricing)
- [Sample plan and records](${SITE_URL}/sample-plan): For a made-up tax office. Every sheet is marked SAMPLE.

## Free tools

- [Security check for tax offices](${SITE_URL}/tools/wisp): 15 questions. Answers stay in the browser.
- [Security plan builder for tax offices](${SITE_URL}/tools/wisp-builder): Writes a draft plan as a Word file, with a dated list of open items. Every question and a full sample are on the page.
- [5,000 client count](${SITE_URL}/tools/5000-client-count): Who counts toward the 5,000 line in 16 CFR 314.6, a counter, and the four parts of the FTC Safeguards Rule that become optional under it.
- [Vendor security letter](${SITE_URL}/tools/vendor-security-letter): A letter asking a company how it protects client information, with questions for 12 kinds of company. Copy it or download it.
- [Fix my setup](${SITE_URL}/tools/fix-my-setup): Security settings to turn on in common tax software, email, computers, phones and cloud storage, with a link to each maker's page and the date it was read. Says where the steps couldn't be confirmed.
- [Email header reader](${SITE_URL}/tools/email-headers)
- [Password check](${SITE_URL}/tools/password)
- [All tools](${SITE_URL}/tools)

## Guides

- [All guides](${SITE_URL}/blog)
${guides.map((g) => `- [${g.title}](${SITE_URL}/blog/${g.slug})`).join("\n")}

## About us

- [About](${SITE_URL}/about)
- [Common questions](${SITE_URL}/faq)
- [How we protect your information](${SITE_URL}/security)
- [Where we visit](${SITE_URL}/locations)
- [Santa Rosa](${SITE_URL}/santa-rosa)
- [Book a call](${SITE_URL}/schedule)
- [Privacy](${SITE_URL}/privacy)
- [Terms](${SITE_URL}/terms)

## Contact

Call (707) 239-6725 or email contact@copperbaytech.com. Monday to Friday, 9 am to 6 pm. We reply within one business day.
`;

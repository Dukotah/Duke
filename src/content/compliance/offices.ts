// The five kinds of office this site has pages for. The menu, footer and home page
// all read `offices`, which leaves out any kind held back in open.ts.

import { HEALTH, MORTGAGE } from "./open";
import { SOURCES, type Source } from "./sources";

export type OfficeId = "tax" | "dental" | "therapy" | "chiropractic" | "mortgage";

/** Which rule and which words apply. */
export type OfficeKind = "tax" | "health" | "mortgage";

export type Office = {
  id: OfficeId;
  kind: OfficeKind;
  /** Menu label. */
  name: string;
  href: string;
  /** What we go through with this kind of office. */
  looksAt: string;
  /** What the rule says, and where. */
  rule: string;
  sources: Source[];
};

const HEALTH_RULE =
  "If you send claims to health plans or check coverage electronically, or a billing service does it for you, the HIPAA Security Rule covers you. It asks for a written look at the risks to patient records, and for written policies.";
const HEALTH_SOURCES: Source[] = [SOURCES.hipaaWho, SOURCES.hipaaRisk, SOURCES.hipaaWritten];

const all: Office[] = [
  {
    id: "tax",
    kind: "tax",
    name: "Tax offices",
    href: "/tax-security",
    looksAt: "Email, tax software, the client portal, and who still has a login after the season ends.",
    rule: "If you prepare tax returns for pay, the FTC Safeguards Rule asks for a written security plan, at any size.",
    sources: [SOURCES.safeguardsRule],
  },
  {
    id: "dental",
    kind: "health",
    name: "Dental",
    href: "/dental-security",
    looksAt: "Charts, x-rays, the front desk computers, and the companies that hold patient records for you.",
    rule: HEALTH_RULE,
    sources: HEALTH_SOURCES,
  },
  {
    id: "therapy",
    kind: "health",
    name: "Therapy",
    href: "/therapy-security",
    looksAt: "Session notes, video visits, billing, and the laptop or phone you use for work.",
    rule: HEALTH_RULE,
    sources: HEALTH_SOURCES,
  },
  {
    id: "chiropractic",
    kind: "health",
    name: "Chiropractic",
    href: "/chiropractic-security",
    looksAt: "Charts, x-rays, billing, and any computer that more than one person signs in to.",
    rule: HEALTH_RULE,
    sources: HEALTH_SOURCES,
  },
  {
    id: "mortgage",
    kind: "mortgage",
    name: "Mortgage",
    href: "/mortgage-security",
    looksAt: "Loan files, email, borrower documents, and the outside companies that see them.",
    rule: "The FTC Safeguards Rule names mortgage brokers. It asks for a written security plan.",
    sources: [SOURCES.safeguardsWho, SOURCES.safeguardsRule],
  },
];

const open: Record<OfficeKind, boolean> = { tax: true, health: HEALTH, mortgage: MORTGAGE };

export const offices = all.filter((o) => open[o.kind]);

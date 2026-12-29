// Primary sources, one entry each. Add a source here before you state a rule.

export type Source = { label: string; href: string };

/** The day these were last read. Read them again each October. */
export const SOURCES_READ = "December 22, 2026";
/** The health and mortgage sources were read a day later. */
export const HEALTH_SOURCES_READ = "December 23, 2026";
/** For pages that use both kinds. */
export const ALL_SOURCES_READ = "December 22 and 23, 2026";

/** Link to one section of the federal rules, such as cfr(45, "164.308"). */
export const cfr = (title: 16 | 45, section: string) =>
  `https://www.ecfr.gov/current/title-${title}/section-${section}`;

const caCode = (law: "CIV" | "BPC", section: string) =>
  `https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=${law}&sectionNum=${section}`;

export const SOURCES = {
  // FTC Safeguards Rule: tax preparers and mortgage brokers
  safeguardsRule: {
    label: "16 CFR Part 314",
    href: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314",
  },
  safeguardsWho: { label: "16 CFR 314.2", href: cfr(16, "314.2") },
  ftcGuide: {
    label: "the FTC's guide to the rule",
    href: "https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know",
  },

  // IRS
  irsTemplate: { label: "IRS Publication 5708", href: "https://www.irs.gov/pub/irs-pdf/p5708.pdf" },
  formW12: { label: "Form W-12", href: "https://www.irs.gov/pub/irs-pdf/fw12.pdf" },

  // HIPAA Security Rule: health offices
  hipaaWho: { label: "45 CFR 160.103", href: cfr(45, "160.103") },
  hipaaRisk: { label: "45 CFR 164.308", href: cfr(45, "164.308") },
  hipaaWritten: { label: "45 CFR 164.316", href: cfr(45, "164.316") },
  hipaaSize: { label: "45 CFR 164.306", href: cfr(45, "164.306") },
  hipaaPhysical: { label: "45 CFR 164.310", href: cfr(45, "164.310") },
  hipaaTechnical: { label: "45 CFR 164.312", href: cfr(45, "164.312") },
  hipaaBreach: { label: "45 CFR 164.404", href: cfr(45, "164.404") },
  hipaaBreachReport: { label: "45 CFR 164.408", href: cfr(45, "164.408") },
  hipaaSecurityRule: {
    label: "45 CFR Part 164, Subpart C",
    href: "https://www.ecfr.gov/current/title-45/part-164/subpart-C",
  },
  securityRuleProposal: {
    label: "HHS on the proposed rule",
    href: "https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/index.html",
  },
  privacyRule2026: {
    label: "the Federal Register, November 19, 2026",
    href: "https://www.federalregister.gov/documents/2026/11/19/2026-23429/hipaa-privacy-rule-changes-to-support-coordinated-care-and-individual-engagement-and-reduce",
  },

  // HHS help pages and free tools
  coveredTool: {
    label: "HIPAA covered entity decision tool",
    href: "https://www.cms.gov/regulations-and-guidance/administrative-simplification/hipaa-aca/downloads/coveredentitieschart20160617.pdf",
  },
  riskTool: {
    label: "Security Risk Assessment Tool",
    href: "https://healthit.gov/privacy-security/security-risk-assessment-tool/",
  },
  hhsRiskGuide: {
    label: "HHS on risk analysis",
    href: "https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis/index.html",
  },
  hhsWho: { label: "HHS on who is covered", href: "https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html" },
  hhsBilling: {
    label: "HHS on claims and billing services",
    href: "https://www.hhs.gov/guidance/document/hipaa-administrative-simplification-and-aca-faqs",
  },
  hhsVendors: {
    label: "HHS on business associates",
    href: "https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html",
  },
  hhsSoftware: {
    label: "HHS on software companies",
    href: "https://www.hhs.gov/hipaa/for-professionals/faq/256/is-software-vendor-business-associate/index.html",
  },
  hhsCloud: {
    label: "HHS on cloud storage",
    href: "https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html",
  },
  hhsPhoneVideo: {
    label: "HHS on phone and app visits",
    href: "https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-audio-telehealth/index.html",
  },
  hhsEmail: {
    label: "HHS on email",
    href: "https://www.hhs.gov/hipaa/for-professionals/faq/2006/does-the-security-rule-allow-for-sending-electronic-phi-in-an-email/index.html",
  },

  // California
  caMedicalWho: { label: "Civil Code 56.05", href: caCode("CIV", "56.05") },
  caMedicalPrivacy: { label: "Civil Code 56.101", href: caCode("CIV", "56.101") },
  caTelehealth: { label: "Business and Professions Code 2290.5", href: caCode("BPC", "2290.5") },
  caTherapyBoard: {
    label: "Board of Behavioral Sciences law book",
    href: "https://www.bbs.ca.gov/pdf/publications/lawsregs.pdf",
  },
  caChiroBoard: {
    label: "Board of Chiropractic Examiners regulations",
    href: "https://www.chiro.ca.gov/laws_regs/regulations.pdf",
  },
  caBrokerRecords: { label: "Business and Professions Code 10148", href: caCode("BPC", "10148") },
  dfpiStatement: {
    label: "DFPI statement, 2026",
    href: "https://dfpi.ca.gov/press_release/utah-based-mortgage-company-must-pay-825000-for-failing-to-protect-californians-personal-information/",
  },
  caBreachLaw: {
    label: "Civil Code 1798.82",
    href: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.82",
  },
} as const satisfies Record<string, Source>;

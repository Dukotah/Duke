// Sources only the guides use. The shared ones are in content/compliance/sources.ts.

import { SOURCES, cfr, type Source } from "@/content/compliance/sources";

const ca = (code: string, section: string) =>
  `https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=${code}&sectionNum=${section}`;

export const G = {
  ...SOURCES,

  // FTC
  ftcParts: { label: "16 CFR 314.4", href: cfr(16, "314.4") },
  ftcExempt: { label: "16 CFR 314.6", href: cfr(16, "314.6") },
  ftcBreachGuide: {
    label: "the FTC's data breach guide",
    href: "https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business",
  },
  ftcReporting: {
    label: "the FTC's page on reporting a breach",
    href: "https://www.ftc.gov/business-guidance/blog/2024/05/safeguards-rule-notification-requirement-now-effect",
  },

  // IRS
  irs4557: { label: "IRS Publication 4557", href: "https://www.irs.gov/pub/irs-pdf/p4557.pdf" },
  irsBreach: {
    label: "the IRS data breach steps",
    href: "https://www.irs.gov/tax-professionals/data-breach-and-tax-professionals",
  },
  irsLiaison: {
    label: "IRS Stakeholder Liaison contacts",
    href: "https://www.irs.gov/businesses/small-businesses-self-employed/stakeholder-liaison-local-contacts",
  },
  irsAi: { label: "IRS bulletin 2026-19", href: "https://content.govdelivery.com/accounts/USIRS/bulletins/41d6e70" },
  taxConsent: { label: "26 CFR 301.7216-3", href: "https://www.ecfr.gov/current/title-26/section-301.7216-3" },
  taxExceptions: { label: "26 CFR 301.7216-2", href: "https://www.ecfr.gov/current/title-26/section-301.7216-2" },

  irs1345: { label: "IRS Publication 1345", href: "https://www.irs.gov/pub/irs-pdf/p1345.pdf" },
  caEfile: { label: "FTB Publication 1345", href: "https://www.ftb.ca.gov/forms/2026/2026-1345.pdf" },
  abaCase: {
    label: "American Bar Association v. FTC (2005)",
    href: "https://www.govinfo.gov/content/pkg/USCOURTS-caDC-04-05257/pdf/USCOURTS-caDC-04-05257-0.pdf",
  },
  irs3112: { label: "IRS Publication 3112", href: "https://www.irs.gov/pub/irs-pdf/p3112.pdf" },
  irsDataTheft: {
    label: "the IRS data theft page",
    href: "https://www.irs.gov/individuals/data-theft-information-for-tax-professionals",
  },
  formW12Help: { label: "the Form W-12 instructions", href: "https://www.irs.gov/pub/irs-pdf/iw12.pdf" },
  ftcWritten: { label: "16 CFR 314.3", href: cfr(16, "314.3") },
  ftcRulemaking: { label: "the FTC's 2021 explanation", href: "https://www.federalregister.gov/d/2021-25736" },

  // HHS
  hipaaFlexible: { label: "45 CFR 164.306", href: cfr(45, "164.306") },
  hipaaPhysical: { label: "45 CFR 164.310", href: cfr(45, "164.310") },
  hipaaTechnical: { label: "45 CFR 164.312", href: cfr(45, "164.312") },
  hipaaContract: { label: "45 CFR 164.504", href: cfr(45, "164.504") },
  hipaaNames: { label: "45 CFR 164.514", href: cfr(45, "164.514") },
  hipaaPsychNotes: { label: "45 CFR 164.508", href: cfr(45, "164.508") },
  hipaaBreach: {
    label: "45 CFR 164.400 to 164.414",
    href: "https://www.ecfr.gov/current/title-45/part-164/subpart-D",
  },
  hhsRisk: {
    label: "HHS guidance on risk analysis",
    href: "https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis/index.html",
  },
  hhsCloud: {
    label: "HHS guidance on cloud services",
    href: "https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html",
  },
  hhsVendor: {
    label: "HHS on software vendors",
    href: "https://www.hhs.gov/hipaa/for-professionals/faq/256/is-software-vendor-business-associate/index.html",
  },
  hhsAudio: {
    label: "HHS guidance on audio telehealth",
    href: "https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-audio-telehealth/index.html",
  },
  hhsRansomware: {
    label: "the HHS ransomware fact sheet",
    href: "https://www.hhs.gov/hipaa/for-professionals/security/guidance/cybersecurity/ransomware-fact-sheet/index.html",
  },
  hhsReport: {
    label: "the HHS breach reporting page",
    href: "https://www.hhs.gov/hipaa/for-professionals/breach-notification/breach-reporting/index.html",
  },
  hhsProposal: {
    label: "the HHS page on the proposed rule",
    href: "https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/index.html",
  },
  hhsPrivacyChange: {
    label: "the November 2026 Privacy Rule change",
    href: "https://www.federalregister.gov/documents/2026/11/19/2026-23429/hipaa-privacy-rule-changes-to-support-coordinated-care-and-individual-engagement-and-reduce",
  },
  hhsEmail: {
    label: "HHS on email",
    href: "https://www.hhs.gov/hipaa/for-professionals/faq/2006/does-the-security-rule-allow-for-sending-electronic-phi-in-an-email/index.html",
  },
  riskTool: {
    label: "the free Security Risk Assessment Tool",
    href: "https://healthit.gov/privacy-security/security-risk-assessment-tool/",
  },
  whoIsCovered: {
    label: "the government's covered entity tool",
    href: "https://www.cms.gov/regulations-and-guidance/administrative-simplification/hipaa-aca/downloads/coveredentitieschart20160617.pdf",
  },

  // California
  caMedical: { label: "Civil Code 56.05", href: ca("CIV", "56.05") },
  caClinics: { label: "Health and Safety Code 1280.15", href: ca("HSC", "1280.15") },
  caAttorneyGeneral: {
    label: "the California Attorney General's breach page",
    href: "https://oag.ca.gov/privacy/databreach/reporting",
  },

  // Federal security advice
  cisaRansomware: { label: "CISA's ransomware guide", href: "https://www.cisa.gov/stopransomware/ransomware-guide" },
  nistPasswords: { label: "NIST SP 800-63B", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
  fbi: { label: "the FBI's Internet Crime Complaint Center", href: "https://www.ic3.gov/" },

  // Product makers, on their own products
  googleTwoStep: { label: "Google's setup steps", href: "https://support.google.com/a/answer/9176657" },
  googleHacked: { label: "Google's checklist", href: "https://support.google.com/a/answer/2984349" },
  googleHipaa: { label: "Google's HIPAA page", href: "https://support.google.com/a/answer/3407054" },
  googlePrices: { label: "Google Workspace prices", href: "https://workspace.google.com/pricing" },
  microsoftTwoStep: {
    label: "Microsoft's setup steps",
    href: "https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults",
  },
  microsoftHacked: {
    label: "Microsoft's steps",
    href: "https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account",
  },
  microsoftHipaa: {
    label: "Microsoft's HIPAA page",
    href: "https://learn.microsoft.com/en-us/compliance/regulatory/offering-hipaa-hitech",
  },
  microsoftPrices: {
    label: "Microsoft's 2026 price notice",
    href: "https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates",
  },
  microsoftPlans: {
    label: "Microsoft 365 business plans",
    href: "https://www.microsoft.com/en-us/microsoft-365/business/compare-all-microsoft-365-business-products",
  },
  windows10: {
    label: "Microsoft's Windows 10 notice",
    href: "https://support.microsoft.com/en-us/windows/windows-10-support-has-ended-on-october-14-2025-2ca8b313-1946-43d3-b55c-2b95b107f281",
  },
  oneDriveRestore: {
    label: "Microsoft's page on restoring OneDrive",
    href: "https://support.microsoft.com/en-us/office/restore-your-onedrive-fa231298-759d-41cf-bcd0-25ac53eb8a15",
  },
  squarespacePrices: { label: "Squarespace prices", href: "https://www.squarespace.com/pricing" },
} as const satisfies Record<string, Source>;

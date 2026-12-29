// Which guides are up. Every guide in library.ts is written, but a guide stays
// off the site until its batch has a date: no page, no link, no sitemap line.
//
// To put a batch up, read every guide in it, fill in the day it goes live, and
// publish the site. A date is the real day, never an earlier one.
//
// To see them all on your own computer, build with NEXT_PUBLIC_ALL_GUIDES=on.

export type Batch = { live: string | null; slugs: string[] };

/** Already on the site before the batches began, in an earlier form. They never go dark. */
export const ALWAYS_UP = [
  "ai-for-professional-services-sonoma-county",
  "cloud-vs-local-server-small-business",
  "free-antivirus-vs-managed-security-small-business",
  "google-workspace-vs-microsoft-365-small-business",
  "how-much-does-a-website-cost-for-a-small-business",
  "how-to-back-up-your-small-business-data",
  "how-to-choose-an-it-company-sonoma-county",
  "ransomware-protection-small-business",
  "small-business-cybersecurity-threats-sonoma-county",
  "what-is-managed-it-support",
  "why-your-business-needs-mfa",
];

export const BATCHES: Batch[] = [
  // Launch
  { live: "2026-12-28", slugs: [
    "what-is-a-wisp",
    "wisp-example-one-person-tax-office",
    "tax-office-data-breach-who-to-tell",
    "tax-season-security-checklist",
    "under-5000-clients-ftc-safeguards",
    "mfa-for-tax-preparers-which-logins",
    "can-clients-email-tax-documents",
    "new-client-email-scam-tax-preparer",
    "do-you-need-a-wisp-to-renew-your-ptin",
  ] },
  // Batch 2
  { live: null, slugs: [
    "efin-shows-too-many-returns",
    "client-return-rejected-already-filed",
    "client-ip-pins-tax-preparer",
    "w2-email-scam-payroll-clients",
  ] },
  // Batch 3
  { live: null, slugs: [
    "seasonal-staff-logins-tax-season",
    "client-fails-identity-questions-form-8879",
    "first-day-lost-laptop-suspicious-login",
    "fake-client-email-changed-refund-account",
  ] },
  // Batch 4
  { live: null, slugs: [
    "email-asking-for-efin-letter",
    "irs-identity-letter-client-5071c-4883c",
    "client-texted-photo-of-w2",
    "did-client-identity-theft-come-from-my-office",
  ] },
  // Batch 5
  { live: null, slugs: [
    "password-protect-tax-return-pdf",
    "is-this-caller-really-your-client",
    "efin-dropped-or-inactive",
    "call-from-tax-software-support",
  ] },
  // Batch 6
  { live: null, slugs: [
    "remote-access-to-tax-office-computers",
    "collect-ssn-with-online-form",
    "second-step-without-a-smartphone",
    "use-client-login-irs-bank-quickbooks",
  ] },
  // Batch 7
  { live: null, slugs: [
    "send-encrypted-email-outlook-gmail",
    "does-tax-software-cover-your-wisp",
    "microsoft-code-email-scam",
    "idme-or-logingov-tax-preparer",
  ] },
  // Batch 8
  { live: null, slugs: [
    "keep-copies-of-client-id",
    "business-client-ein-stolen-letter-6042c",
    "someone-pretending-to-be-your-tax-office",
    "caf-number-under-review",
  ] },
  // Batch 9
  { live: null, slugs: [
    "tax-software-down-at-the-deadline",
    "fax-client-tax-documents",
    "hide-efin-ptin-on-client-copy",
    "client-tax-files-in-google-drive-or-dropbox",
  ] },
  // Batch 10
  { live: null, slugs: [
    "portal-second-step-for-clients",
    "scan-to-email-tax-office",
    "ptin-shows-returns-you-did-not-prepare",
    "home-based-tax-preparer-wisp",
  ] },
  // Batch 11
  { live: null, slugs: [
    "limit-remote-preparer-to-their-clients",
    "encrypt-tax-office-computer",
    "crypto-client-exchange-login",
    "who-opened-client-return-activity-log",
  ] },
  // Batch 12
  { live: null, slugs: [
    "itin-agent-passport-copies",
    "paper-tax-files-security",
    "tax-office-password-rules",
    "how-long-tax-preparers-keep-client-files",
  ] },
  // Batch 13
  { live: null, slugs: [
    "shred-client-files-and-wipe-computers",
    "tax-office-risk-assessment-example",
    "who-can-be-the-qualified-individual",
    "wisp-example-office-with-employees",
  ] },
  // Batch 14
  { live: null, slugs: [
    "do-bookkeepers-need-a-wisp",
    "turn-off-ai-in-acrobat-windows-gmail",
    "irs-visit-tax-office-security-plan",
    "find-where-client-information-is-kept",
  ] },
  // Batch 15
  { live: null, slugs: [
    "how-to-fill-in-the-irs-security-plan-template",
    "what-should-a-wisp-cost",
    "wisp-log-and-records-to-keep",
    "tax-office-computer-rules-for-staff",
  ] },
  // Batch 16
  { live: null, slugs: [
    "incident-response-plan-example-tax-office",
    "is-my-wisp-good-enough",
    "wisp-training-small-tax-office",
    "quickbooks-access-former-clients-and-staff",
  ] },
  // Batch 17
  { live: null, slugs: [
    "old-quickbooks-desktop-or-office-version",
    "how-often-to-update-your-wisp",
    "new-computer-tax-office",
    "windows-10-tax-office",
  ] },
  // Batch 18
  { live: null, slugs: [
    "soc-2-report-for-tax-software",
    "admin-login-left-with-former-employee",
    "efin-when-your-firm-moves-or-changes",
    "publication-4557-5708-and-the-ftc-rule",
  ] },
  // Batch 19
  { live: null, slugs: [
    "tax-office-fire-evacuation-plan",
    "who-can-open-irs-accounts-in-your-office",
    "penetration-test-small-tax-office",
    "is-there-a-wisp-deadline",
  ] },
  // Batch 20
  { live: null, slugs: [
    "who-can-ask-to-see-your-wisp",
    "register-tax-website-with-irs",
    "old-returns-after-you-stop-paying-tax-software",
    "starting-a-tax-practice-security",
  ] },
  // Batch 21
  { live: null, slugs: [
    "free-gmail-or-yahoo-for-tax-business",
    "app-you-built-with-client-data",
  ] },
];

export const ALL_GUIDES = process.env.NEXT_PUBLIC_ALL_GUIDES === "on";

/** The day each guide went up. Missing means it isn't up yet. */
export function liveDates(batches: Batch[]): Map<string, string> {
  return new Map(batches.flatMap((b) => (b.live ? b.slugs.map((s) => [s, b.live!] as const) : [])));
}

const dates = liveDates(BATCHES);
export const liveSince = (slug: string) => dates.get(slug);
export const isUp = (slug: string) => ALL_GUIDES || ALWAYS_UP.includes(slug) || dates.has(slug);

/** False only for a link to a guide that isn't up yet. */
export function linkIsUp(href: string) {
  const slug = /^\/blog\/([a-z0-9-]+)/.exec(href)?.[1];
  return !slug || !WAITING.has(slug) || isUp(slug);
}
const WAITING = new Set(BATCHES.flatMap((b) => b.slugs));

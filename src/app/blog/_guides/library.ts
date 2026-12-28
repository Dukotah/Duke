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
  { id: "start", title: "Do you need a plan?" },
  { id: "plan", title: "Writing the plan" },
  { id: "everyday", title: "Logins, computers and staff" },
  { id: "files", title: "Client files, coming in and going out" },
  { id: "efin", title: "Your EFIN and the IRS" },
  { id: "bad", title: "When something goes wrong" },
  { id: "life", title: "Starting, moving and changing" },
  { id: "health", title: "For health offices" },
  { id: "choosing", title: "Choosing help and tools" },
] as const;
export type GroupId = (typeof groups)[number]["id"];

const READ = "2026-12-23";
const POSTED = "2026-12-27";

const all: Guide[] = [
  {
    slug: "what-is-a-wisp",
    title: "What is a WISP, and do you need one?",
    tabTitle: "What Is a WISP? Do Tax Preparers Need One?",
    description:
      "A WISP is a written security plan for client information. Who has to have one, which law says so, what goes in it, and where to start for free.",
    group: "start",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "do-you-need-a-wisp-to-renew-your-ptin",
    title: "Do you need a WISP to renew your PTIN?",
    tabTitle: "Do You Need a WISP to Renew Your PTIN?",
    description:
      "What line 11 of Form W-12 says about a written security plan, what it doesn't ask for, and what to do first if you renewed without one.",
    group: "start",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "under-5000-clients-ftc-safeguards",
    title: "Under 5,000 clients: how to count, and what you can skip",
    tabTitle: "Under 5,000 Clients: What You Can Skip",
    description:
      "How to count people for the FTC's 5,000 line, which four parts of the rule drop away under it, and what every small tax office still has to do.",
    group: "start",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "do-bookkeepers-need-a-wisp",
    title: "Do bookkeepers need a WISP?",
    tabTitle: "Do Bookkeepers Need a WISP?",
    description:
      "It depends on whether you prepare returns, work for a tax office or only keep books. What the FTC rule says for each, and what isn't settled.",
    group: "start",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "wisp-example-one-person-tax-office",
    title: "A filled-in WISP for a one-person tax office",
    tabTitle: "WISP Example for a One-Person Tax Office",
    description:
      "A complete short security plan for a made-up solo preparer, with a note on each part and wording you can copy. Free, and no email needed.",
    group: "plan",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "tax-office-risk-assessment-example",
    title: "A risk assessment example for a small tax office",
    tabTitle: "Risk Assessment Example for a Tax Office",
    description:
      "Ten risks filled in for a made-up tax office, each with a rating, a fix, a name and a date, and a blank table you can copy.",
    group: "plan",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "does-tax-software-cover-your-wisp",
    title: "Does your tax software cover your WISP?",
    tabTitle: "Does Your Tax Software Cover Your WISP?",
    description:
      "Drake, ProSeries, Lacerte and others cover part of your security plan. What the software does, what's left to you, and what to write down.",
    group: "plan",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "mfa-for-tax-preparers-which-logins",
    title: "Which logins in a tax office need a second step?",
    tabTitle: "MFA for Tax Preparers: Which Logins Need It",
    description:
      "A login-by-login list for a small tax office, the one exception in the FTC rule, and sample wording for putting an exception in writing.",
    group: "everyday",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "can-clients-email-tax-documents",
    title: "Can clients email you their tax documents?",
    tabTitle: "Can Clients Email You Their Tax Documents?",
    description:
      "What the FTC rule says about client files sent by email, what to do with the W-2 in your inbox, and messages that move clients to a safer way.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "tax-office-data-breach-who-to-tell",
    title: "Tax office data breach: who to tell, and by when",
    tabTitle: "Tax Office Data Breach: Who to Tell and When",
    description:
      "The IRS, FTC and California deadlines on one timeline, what to have ready before you call, and a contact sheet to fill in and print.",
    group: "bad",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "efin-dropped-or-inactive",
    title: "Your EFIN says dropped or inactive. How do you get it back?",
    tabTitle: "EFIN Dropped or Inactive: What to Do",
    description:
      "What IRS documents say about why an EFIN goes inactive, who in your firm can fix it, and what to have ready before you call the e-Help Desk.",
    group: "efin",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "register-tax-website-with-irs",
    title: "Do you have to register your website or client portal with the IRS?",
    tabTitle: "Register Your Tax Website With the IRS?",
    description:
      "Which tax office websites the IRS wants registered, which it doesn't, where a rented client portal fits, and the steps in e-Services.",
    group: "efin",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "hide-efin-ptin-on-client-copy",
    title: "Can you hide your EFIN and PTIN on the client's copy?",
    tabTitle: "Hide Your EFIN and PTIN on Client Copies",
    description:
      "What to keep whole, what can be masked on the copy you hand out, what the software makers say, and the weekly check that helps either way.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "encrypt-tax-office-computer",
    title: "Do you have to encrypt the computer your client files are on?",
    tabTitle: "Do You Have to Encrypt Your Office Computer?",
    description:
      "What the FTC rule says about files sitting on a computer, how to check yours in five minutes, and how to keep the recovery key safe.",
    group: "everyday",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "how-long-tax-preparers-keep-client-files",
    title: "How long do you keep Form 8879, W-2 copies and client files?",
    tabTitle: "How Long to Keep Form 8879 and Client Files",
    description:
      "A record-by-record table for tax offices: what the e-file rules say, where the FTC two-year limit fits, and when to delete a former client.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "keep-copies-of-client-id",
    title: "Should you keep copies of clients' licenses and Social Security cards?",
    tabTitle: "Should Tax Preparers Keep Copies of Client ID?",
    description:
      "Looking at an ID, writing down details and keeping a copy are three different things. When each one is needed, and how to store the ones you keep.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "client-tax-files-in-google-drive-or-dropbox",
    title: "Can you keep client tax files in Google Drive, Dropbox or OneDrive?",
    tabTitle: "Client Tax Files in Google Drive or Dropbox",
    description:
      "The rule names no product. What decides it is the kind of account and how it's set up. Six checks, and a filled-in entry for your plan.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "soc-2-report-for-tax-software",
    title: "Do you need a SOC 2 report from your tax software company?",
    tabTitle: "Do You Need Your Tax Software's SOC 2 Report?",
    description:
      "The FTC rule asks three things about outside companies, and a SOC 2 report isn't named. What to save with a report, and what to do without one.",
    group: "choosing",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "irs-visit-tax-office-security-plan",
    title: "If the IRS visits your tax office, will it ask for your security plan?",
    tabTitle: "IRS Visit to a Tax Office: What They Ask",
    description:
      "The IRS manual for e-file visits includes a question about a security plan. What else is on the list, and a walk-through of your own office.",
    group: "efin",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "client-texted-photo-of-w2",
    title: "A client texted you a photo of their W-2. Now what?",
    tabTitle: "A Client Texted You a W-2 Photo. Now What?",
    description:
      "Save it to the client's file, then clear it from the thread, your photos and the cloud copy. Steps, a reply to send, and a line for your plan.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "password-protect-tax-return-pdf",
    title: "Is a password on the PDF enough to send a tax return?",
    tabTitle: "Is a Password on the Tax Return PDF Enough?",
    description:
      "What the IRS says about locked files, why a password made from a Social Security number is weak, and how to give the client a better one.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "email-asking-for-efin-letter",
    title: "Is that email asking for your EFIN letter real?",
    tabTitle: "Is That Email Asking for Your EFIN Real?",
    description:
      "Software companies do ask for your EFIN summary, and thieves copy the request. How to tell them apart, and what to do if you already sent it.",
    group: "efin",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "efin-when-your-firm-moves-or-changes",
    title: "You moved, bought a practice or became an LLC. Does your EFIN come with you?",
    tabTitle: "EFIN: Moving, Buying a Firm or Forming an LLC",
    description:
      "One table for each change: keep the EFIN or apply again, how many days you have, and what to update in your security plan the same week.",
    group: "efin",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "is-my-wisp-good-enough",
    title: "You wrote your WISP with ChatGPT, or in an evening. Is it good enough?",
    tabTitle: "Is Your WISP Good Enough? A Self-Check",
    description:
      "Ten questions to ask your own plan, each tied to a line in the rule, with the parts a small office can skip marked. Length isn't the test.",
    group: "plan",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "who-can-be-the-qualified-individual",
    title: "Who can be the Qualified Individual: you, or your IT person?",
    tabTitle: "Who Can Be Your Qualified Individual?",
    description:
      "It can be you, even if you work alone. What the job is, what stays with you if you hire it out, and how the IRS titles line up with it.",
    group: "plan",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "how-often-to-update-your-wisp",
    title: "How often do you have to update your WISP?",
    tabTitle: "How Often to Update Your WISP",
    description:
      "The FTC rule says when things change, not once a year. A one-page yearly review, and a half-page form for a new laptop or new software.",
    group: "plan",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "wisp-log-and-records-to-keep",
    title: "What records show you follow your WISP? A filled-in month",
    tabTitle: "WISP Records to Keep, With a Filled-In Log",
    description:
      "What to look at each month, how to write it down, and how long to keep it. The rule sets no period for the log that we could find.",
    group: "everyday",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "wisp-training-small-tax-office",
    title: "What security training does a small tax office need?",
    tabTitle: "WISP Training for a Small Tax Office",
    description:
      "A 30-minute agenda built on your own plan, a filled-in sign-in sheet, and what to do about training when you work alone.",
    group: "everyday",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "second-step-without-a-smartphone",
    title: "No smartphone? How to do the second login step without one",
    tabTitle: "Second Login Step Without a Smartphone",
    description:
      "Four ways to add a second step with no smartphone, for you, your staff and older clients, plus a lost-phone sheet to print before the season.",
    group: "everyday",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "client-fails-identity-questions-form-8879",
    title: "Your client failed the identity questions for Form 8879. What now?",
    tabTitle: "Client Failed the Form 8879 ID Questions",
    description:
      "When you need a pen signature, how it can come back to you, how in-person signing differs, and which record to keep for each.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "efin-shows-too-many-returns",
    title: "Your EFIN shows more returns than you filed. What to do",
    tabTitle: "EFIN Shows Too Many Returns: What to Do",
    description:
      "How to count what you sent, rule out ordinary reasons for a gap, and who to call the same day if the numbers still don't match.",
    group: "efin",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "new-client-email-scam-tax-preparer",
    title: "Is this new client email real?",
    tabTitle: "Is This New Client Email Real?",
    description:
      "How to answer a stranger who says they need a tax preparer, without opening the attachment or losing a real client.",
    group: "bad",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "tax-season-security-checklist",
    title: "Tax season security checklist: the week before you open",
    tabTitle: "Tax Season Security Checklist for Tax Offices",
    description:
      "A few short jobs a day for the week before you open, each marked as the rule, IRS advice or our suggestion.",
    group: "everyday",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "what-should-a-wisp-cost",
    title: "What should a WISP cost, and how do you judge an offer?",
    tabTitle: "How Much Does a WISP Cost?",
    description:
      "The free route first, then posted prices we checked on one day, what an offer is worth, and the warning signs in a cold offer.",
    group: "choosing",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "home-based-tax-preparer-wisp",
    title: "Working from home as a tax preparer: what the plan must say",
    tabTitle: "WISP for a Home-Based Tax Preparer",
    description:
      "House rules for paper, Wi-Fi, family computers and visitors, with wording for a firm that has no office at all and for work on the road.",
    group: "everyday",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "limit-remote-preparer-to-their-clients",
    title: "How do you show a remote preparer only their own clients?",
    tabTitle: "Limit a Remote Preparer to Their Own Clients",
    description:
      "Three ways to keep helpers out of your whole client list, a sheet to record who sees what, and the steps for the day they finish.",
    group: "everyday",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "tax-office-password-rules",
    title: "How often should a tax office change passwords, and can a manager store them?",
    tabTitle: "Password Rules for a Tax Office",
    description:
      "Official documents give different answers on changing passwords. What each one says, and wording for your plan, password managers included.",
    group: "everyday",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "publication-4557-5708-and-the-ftc-rule",
    title: "Publication 4557, 5708 and the FTC rule: which is which, and what's out of date",
    tabTitle: "Publication 4557 vs 5708 vs the FTC Rule",
    description:
      "One is a guide, one is a sample and one is the law. A table of where the IRS booklets lag behind, and what to write instead.",
    group: "plan",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "who-can-ask-to-see-your-wisp",
    title: "Who can ask to see your WISP, and what should you show them?",
    tabTitle: "Who Can Ask to See Your WISP?",
    description:
      "Clients, banks, insurers and the IRS may ask. A one-page summary to hand out, what to hold back, and answers to a security questionnaire.",
    group: "life",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "starting-a-tax-practice-security",
    title: "Starting a tax practice: security before the first client",
    tabTitle: "Starting a Tax Practice: Security First",
    description:
      "A first-week order of work for someone opening their own office, or a bookkeeper about to prepare returns for pay for the first time.",
    group: "life",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "shred-client-files-and-wipe-computers",
    title: "What size shredder does the IRS want, and how do you wipe an old computer?",
    tabTitle: "Shredder Size and Wiping Old Tax Computers",
    description:
      "One IRS booklet gives a shred size: 1 mm x 5 mm. How to meet it, how to wipe old computers and copiers, and a filled-in disposal log.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "windows-10-tax-office",
    title: "Can your tax office still use Windows 10?",
    tabTitle: "Can a Tax Office Still Use Windows 10?",
    description:
      "What Microsoft's extended updates cover, what your tax software company says, how to check if you're signed up, and what to write in the plan.",
    group: "everyday",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "new-computer-tax-office",
    title: "New office computer: before client files move, and before the old one leaves",
    tabTitle: "New Computer for Your Tax Office: Safe Swap",
    description:
      "Your software company covers moving the program. This is the rest: encryption first, a tested backup, the memory stick, and the old machine.",
    group: "life",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "is-there-a-wisp-deadline",
    title: "Is there a WISP deadline, and what changed this year?",
    tabTitle: "Is There a WISP Deadline? What Changed",
    description:
      "We found no yearly due date for a WISP. The dates that are real, and a short list of what changed for tax offices, with links.",
    group: "start",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "collect-ssn-with-online-form",
    title: "Can you collect Social Security numbers with an online form?",
    tabTitle: "Collect SSNs With an Online Form?",
    description:
      "Follow the number after someone presses submit: the alert email, the spreadsheet, the shared login. And an intake form that leaves it out.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "penetration-test-small-tax-office",
    title: "Does a small tax office need a penetration test?",
    tabTitle: "Does a Tax Office Need a Penetration Test?",
    description:
      "Under 5,000 people, that part of the FTC rule drops away. You still have to test what you rely on. Five tests you can do yourself.",
    group: "choosing",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "paper-tax-files-security",
    title: "You keep paper files, or only file on paper. Does the rule still apply?",
    tabTitle: "Paper Tax Files: Does the WISP Rule Apply?",
    description:
      "The FTC rule covers paper too. What drops away for an office that doesn't e-file, what stays, and a key list you can copy.",
    group: "start",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "itin-agent-passport-copies",
    title: "You handle ITIN applications. How do you store the passport copies?",
    tabTitle: "ITIN Agents: Storing Passport Copies",
    description:
      "The IRS tells Certifying Acceptance Agents to keep these copies for years. How long, where they should live, and a filled-in paragraph for your plan.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "crypto-client-exchange-login",
    title: "A crypto client sent you their exchange login. What should you do?",
    tabTitle: "Crypto Clients: Logins and API Keys",
    description:
      "Ask for a file first, a read-only key second, and a login never. A message to send, and how to list crypto tax software in your plan.",
    group: "files",
    kind: "tax",
    posted: POSTED,
    updated: POSTED,
  },
  {
    slug: "how-to-fill-in-the-irs-security-plan-template",
    title: "How to fill in the free IRS security plan template",
    tabTitle: "Fill In the Free IRS Security Plan Template",
    description:
      "IRS Publication 5708 has a sample security plan for tax offices. What to write in each part, and which lines to change before you sign it.",
    group: "plan",
    kind: "tax",
    posted: READ,
    updated: POSTED,
  },
  {
    slug: "seasonal-staff-logins-tax-season",
    title: "Seasonal staff logins: before, during and after tax season",
    tabTitle: "Seasonal Staff Logins in Tax Season",
    description:
      "Give seasonal help only the access they need, train them first, and shut every login off on their last day. With a log to copy.",
    group: "everyday",
    kind: "tax",
    posted: READ,
    updated: POSTED,
  },
  {
    slug: "ai-for-professional-services-sonoma-county",
    title: "Is it safe to put client tax documents into ChatGPT, Claude or Copilot?",
    tabTitle: "Client Tax Documents in ChatGPT or Claude",
    description:
      "What the tax privacy rule says, what ChatGPT, Claude and Copilot do with what you type, and a short staff policy you can copy.",
    group: "everyday",
    kind: "tax",
    posted: "2026-06-22",
    updated: POSTED,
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
    group: "bad",
    kind: "all",
    posted: READ,
    updated: POSTED,
  },
  {
    slug: "why-your-business-needs-mfa",
    title: "How to add a second step to your logins",
    tabTitle: "How to Add a Second Step to Your Logins",
    description:
      "Which accounts to do first, which kind of second step to pick, and where the setting is in Google, Microsoft 365, Drake and Intuit.",
    group: "everyday",
    kind: "all",
    posted: "2026-05-30",
    updated: POSTED,
  },
  {
    slug: "how-to-back-up-your-small-business-data",
    title: "How to back up your office files, and test it",
    tabTitle: "How to Back Up Your Office Files",
    description:
      "Where tax programs keep client data, how to set up two backups, how to look after the recovery key, and a test record to copy.",
    group: "everyday",
    kind: "all",
    posted: "2026-05-30",
    updated: POSTED,
  },
  {
    slug: "ransomware-protection-small-business",
    title: "Ransomware: how to prepare, and what to do in the first hour",
    tabTitle: "Ransomware: Prepare, and the First Hour",
    description:
      "What ransomware is, the few things that help a small office most, and what to do first if a computer shows a ransom note.",
    group: "bad",
    kind: "all",
    posted: "2026-05-30",
    updated: POSTED,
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
    updated: POSTED,
  },
  {
    slug: "free-antivirus-vs-managed-security-small-business",
    title: "Is the antivirus that comes with Windows enough?",
    tabTitle: "Is Windows Antivirus Enough for an Office?",
    description:
      "Five settings to check in the antivirus you already have, why not to run two, when paying makes sense, and a line for your plan.",
    group: "everyday",
    kind: "all",
    posted: "2026-06-06",
    updated: POSTED,
  },
  {
    slug: "how-to-choose-an-it-company-sonoma-county",
    title: "How to choose an IT company",
    tabTitle: "How to Choose an IT Company in Sonoma County",
    description:
      "Ten questions to ask before you hire, what a good answer sounds like, what a tax office must put in the contract, and how to leave.",
    group: "choosing",
    kind: "all",
    posted: "2026-05-29",
    updated: POSTED,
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
    updated: POSTED,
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

/** For someone who has read nothing yet. Shown first on /blog and on the home page. */
export const startWith = ["what-is-a-wisp", "wisp-example-one-person-tax-office", "under-5000-clients-ftc-safeguards"];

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

// Every guide in the library, once. The index page, the sitemap, each guide's
// metadata and its dates all read this list. `guides` leaves out the health
// guides while content/compliance/open.ts holds them back.
//
// `posted` is the day the page first went into this site's code. `updated` is
// the day someone last read the whole guide against its sources. Don't move
// `updated` for a typo.

import type { OfficeKind } from "@/content/compliance/offices";
import { HEALTH, TAX_OR_HEALTH, listOpen } from "@/content/compliance/open";
import { isUp, liveSince } from "./posting";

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
const ROUND_TWO = "2026-12-28";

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
    updated: ROUND_TWO,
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
  {
    slug: "client-return-rejected-already-filed",
    title: "Your client's return was rejected because one was already filed. What do you do?",
    tabTitle: "Client's Return Rejected as Already Filed",
    description:
      "A client's Social Security number was already used on a return. What to rule out, what to tell the client, and the e-file deadlines that start.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "did-client-identity-theft-come-from-my-office",
    title: "A client's identity was stolen. How do you tell if it came from your office?",
    tabTitle: "Did a Client's Identity Theft Start With You?",
    description:
      "One odd reject or IRS letter doesn't prove your office was broken into. A one-hour check, a sorting table, and what to say to the client.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "fake-client-email-changed-refund-account",
    title: "A fake email changed your client's refund account and the return is filed. What now?",
    tabTitle: "Fake Email Changed a Client's Refund Account",
    description:
      "The bank details came from a thief and the return is filed. What can still be changed, who calls whom, and a call-back card for next time.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "client-ip-pins-tax-preparer",
    title: "How should a tax office collect, use and store clients' IP PINs?",
    tabTitle: "Client IP PINs: Lost, Rejected or Stored",
    description:
      "What a tax office can and can't do when a client loses an IRS identity PIN, how dependents work, and where the number should never be saved.",
    group: "efin",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "use-client-login-irs-bank-quickbooks",
    title: "A client gave you their login for the IRS, their bank or QuickBooks. Should you use it?",
    tabTitle: "A Client Gave You Their Login. Use It?",
    description:
      "IRS, state, bank, payroll and bookkeeping accounts, with the proper way into each, a message to clients, and how to clear old passwords.",
    group: "files",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "irs-identity-letter-client-5071c-4883c",
    title: "Your client got an IRS letter asking them to prove who they are. Can you handle it?",
    tabTitle: "Client Got IRS Letter 5071C or 4883C",
    description:
      "What each identity letter asks for, what the client has to do themselves, what you can hand over, and when several letters point to your office.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "caf-number-under-review",
    title: "The IRS says your CAF number is under review. What do you do?",
    tabTitle: "CAF Number Under Review: What to Do",
    description:
      "Why the IRS stops talking to you about a client, how to check the letter is real, the notarized form it asks for, and what to tell clients.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "ptin-shows-returns-you-did-not-prepare",
    title: "Your PTIN shows returns you didn't prepare. What should you do?",
    tabTitle: "PTIN Shows Returns You Didn't Prepare",
    description:
      "How to read the count in your PTIN account, ordinary reasons it looks wrong, and how to report it when someone else used your number.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "idme-or-logingov-tax-preparer",
    title: "ID.me or Login.gov: which one should a tax preparer use, and what if you're locked out?",
    tabTitle: "ID.me or Login.gov for Tax Preparers?",
    description:
      "What current IRS pages say about each sign-in, who should pick which, and who can help if you're locked out in the middle of the season.",
    group: "efin",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "who-can-open-irs-accounts-in-your-office",
    title: "Who in your office can get into your IRS accounts, and how do you remove someone?",
    tabTitle: "Who in Your Office Can Get Into IRS Accounts?",
    description:
      "Tax Pro Account, CAF numbers, e-Services and 1099 filing, on one access sheet: who holds each, who can remove them, and the last-day step.",
    group: "efin",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "remote-access-to-tax-office-computers",
    title: "Who can connect to your office computers from outside, and how do you do it safely?",
    tabTitle: "Remote Access to Your Tax Office Computers",
    description:
      "How to find remote tools already installed, safer ways to work from home, limits for your IT person, and two filled-in lines for your plan.",
    group: "everyday",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "call-from-tax-software-support",
    title: "Someone says they're tax software support and wants to connect to your computer. What do you do?",
    tabTitle: "Is That Tax Software Support Call Real?",
    description:
      "How to check before anyone connects to your computer, what to close first on a real call, and the first ten minutes if you let a stranger in.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "who-opened-client-return-activity-log",
    title: "Can you see who opened or changed a client's return?",
    tabTitle: "Who Opened a Client's Return? Finding the Log",
    description:
      "Which tax programs record who opened or changed a return, how to turn on the Microsoft 365 record, and what to do if yours keeps no log.",
    group: "everyday",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "quickbooks-access-former-clients-and-staff",
    title: "Whose QuickBooks can your office still open?",
    tabTitle: "Old QuickBooks Access: Clients and Staff",
    description:
      "Whose books your office can still open, how to get off a former client's list, and what to save first so a return doesn't vanish.",
    group: "everyday",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "portal-second-step-for-clients",
    title: "How do you turn on the second login step for clients in your portal?",
    tabTitle: "Second Login Step for Portal Clients",
    description:
      "Which client portals let the office require a second step, which leave it to the client, and a message that gets clients to turn it on.",
    group: "files",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "old-quickbooks-desktop-or-office-version",
    title: "Can you keep using a program that no longer gets security updates, like old QuickBooks Desktop or Office?",
    tabTitle: "Still Using Old QuickBooks or Office?",
    description:
      "What the makers say about programs that no longer get security updates, how to sort old company files, and a line for your security plan.",
    group: "everyday",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "admin-login-left-with-former-employee",
    title: "The person with the main admin login left. How do you take your accounts back?",
    tabTitle: "The Person With the Admin Login Left",
    description:
      "The order to take back your web address, email, tax software and portal, what proof each company asks for, and how to avoid it next time.",
    group: "life",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "old-returns-after-you-stop-paying-tax-software",
    title: "If you stop paying for your tax software or portal, can you still open old returns?",
    tabTitle: "Old Returns After You Stop Paying for Software",
    description:
      "What each maker says you can still open or print, when files are deleted, and a one-evening export to finish before you cancel.",
    group: "life",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "wisp-example-office-with-employees",
    title: "What does a finished WISP look like for an office with a few employees?",
    tabTitle: "WISP Example for an Office With Employees",
    description:
      "The whole wording for a made-up office of three, with the parts that differ from a solo plan marked: access, hiring, leaving and cover.",
    group: "plan",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "tax-office-computer-rules-for-staff",
    title: "What rules should staff follow every day? A one-page sheet for a tax office",
    tabTitle: "Computer Rules for Tax Office Staff: One Page",
    description:
      "Twelve plain rules to post at each desk, plus a table of the IRS sample's own rules marked keep, change or cut, with the reason for each.",
    group: "plan",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "incident-response-plan-example-tax-office",
    title: "What goes in a written incident response plan for a small tax office?",
    tabTitle: "Incident Response Plan Example: Tax Office",
    description:
      "Two filled-in pages covering the seven parts the FTC rule names, who can skip it, and a 30-minute practice script for a quiet afternoon.",
    group: "plan",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "find-where-client-information-is-kept",
    title: "How do you find every place client information is kept?",
    tabTitle: "Where Client Information Hides in Your Office",
    description:
      "Follow one made-up W-2 from arrival to shredding, search ten places in 45 minutes, and finish with a list you can put in your plan.",
    group: "plan",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "is-this-caller-really-your-client",
    title: "Someone calls and says they're your client. How do you check?",
    tabTitle: "Is This Caller Really Your Client?",
    description:
      "A phone card for the front desk: what anyone can be told, what needs a call back, which questions a thief can answer, and a sample log.",
    group: "files",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "fax-client-tax-documents",
    title: "Is it safe to fax tax documents, or use an online fax service?",
    tabTitle: "Is It Safe to Fax Client Tax Documents?",
    description:
      "A fax machine and an online fax service are two different risks. Where each copy ends up, settings to check, and a wrong-number routine.",
    group: "files",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "scan-to-email-tax-office",
    title: "Is scan to email safe for client files, and why did your scanner stop sending?",
    tabTitle: "Is Scan to Email Safe for Client Files?",
    description:
      "Every scan leaves a copy in a mailbox. How to scan to a locked folder instead, why older scanners stop sending, and printer settings to fix.",
    group: "everyday",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "tax-software-down-at-the-deadline",
    title: "Your tax software is down at the deadline. What can you still do, and what should you avoid?",
    tabTitle: "Tax Software Down at the Deadline",
    description:
      "What to do while you wait, shortcuts that put client files at risk, how to tell an outage from an attack, and a sheet to fill in now.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "tax-office-fire-evacuation-plan",
    title: "A fire or evacuation closes your office. How do you keep client files safe and keep working?",
    tabTitle: "Tax Office Evacuation Plan for Client Files",
    description:
      "What to grab in ten minutes, how to work from somewhere else without copying files to a family computer, and IRS relief for your clients.",
    group: "life",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "someone-pretending-to-be-your-tax-office",
    title: "Someone is emailing your clients and pretending to be you. How do you stop it?",
    tabTitle: "Someone Is Emailing Clients as Your Office",
    description:
      "A forged address, a lookalike site or a real break-in: how to tell which, what to send clients, and the domain records that block fakes.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "microsoft-code-email-scam",
    title: "An email asks you to enter a code on Microsoft's real sign-in page. Is it safe?",
    tabTitle: "Asked to Enter a Code at Microsoft? Stop",
    description:
      "Thieves use Microsoft's real sign-in page to get past your second step. The one rule to teach, the setting that blocks it, and the clean-up.",
    group: "everyday",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "send-encrypted-email-outlook-gmail",
    title: "How do you send an encrypted email from Outlook or Gmail?",
    tabTitle: "Send an Encrypted Email in Outlook or Gmail",
    description:
      "Which Microsoft and Google plans include it, what your client has to do to open it, a test to run first, and what confidential mode doesn't do.",
    group: "files",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "turn-off-ai-in-acrobat-windows-gmail",
    title: "Which AI features are already on in Windows, Gmail and Acrobat, and how do you check them?",
    tabTitle: "AI Already On in Windows, Gmail and Acrobat",
    description:
      "Which built-in AI features send a file out, where the Windows, Microsoft 365 and Gmail switches are, and what to check in Acrobat yourself.",
    group: "everyday",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "free-gmail-or-yahoo-for-tax-business",
    title: "Can you run a tax practice from a free Gmail, Yahoo or AOL address?",
    tabTitle: "Free Gmail or Yahoo for a Tax Business?",
    description:
      "The FTC rule names no email company. What a free account can't do once you have staff, and how to move without losing longtime clients.",
    group: "choosing",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "w2-email-scam-payroll-clients",
    title: "W-2s were sent to a fake boss. What do you do if you run the payroll?",
    tabTitle: "W-2s Sent to a Scammer: Payroll Next Steps",
    description:
      "Where to report a W-2 loss to the IRS, what to leave out of that email, who tells the employees, and a rule that stops the next one.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "business-client-ein-stolen-letter-6042c",
    title: "A business client's EIN was stolen, or the IRS sent Letter 6042C or 5263C. What now?",
    tabTitle: "Business Client's EIN Stolen or Letter 6042C",
    description:
      "Which IRS form goes with which letter, what the business owner should answer, and what a tax office can supply for them.",
    group: "bad",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
  {
    slug: "app-you-built-with-client-data",
    title: "You built your own client tracker or app, maybe with AI. What does the FTC rule ask you to check?",
    tabTitle: "Built Your Own App for Client Data?",
    description:
      "A tracker, form or small app you made, maybe with AI, can hold client numbers. What the FTC rule asks, and a one-page check to fill in.",
    group: "everyday",
    kind: "tax",
    posted: ROUND_TWO,
    updated: ROUND_TWO,
  },
];

/** The guides that are up. posting.ts says which. */
export const guides = all
  .filter((g) => (HEALTH || g.group !== "health") && (g.group === "health" || isUp(g.slug)))
  .map(withLiveDate);
export const openGroups = groups.filter((x) => guides.some((g) => g.group === x.id));

/** For someone who has read nothing yet. Shown first on /blog and on the home page. */
export const startWith = ["what-is-a-wisp", "wisp-example-one-person-tax-office", "under-5000-clients-ftc-safeguards"];

/** Finds a held guide too, because its page is still built. */
export function guideBySlug(slug: string): Guide {
  const guide = all.find((g) => g.slug === slug);
  if (!guide) throw new Error(`No guide called ${slug}`);
  return withLiveDate(guide);
}

/** A guide is posted on the day its batch goes up, not the day it was written. */
function withLiveDate(g: Guide): Guide {
  const live = liveSince(g.slug);
  return live ? { ...g, posted: live, updated: g.updated > live ? g.updated : live } : g;
}

/** "2026-12-23" becomes "December 23, 2026", whatever time zone the build runs in. */
export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

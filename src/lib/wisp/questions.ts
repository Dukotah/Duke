// The WISP Check questions. Rule statements come from 16 CFR Part 314 (the FTC
// Safeguards Rule) as published on eCFR, read 2026-12-22, and IRS Publications
// 4557 and 5708. Recheck them each October.
//
// Hours are Copper Bay's estimates, not measured. They cover the office's own
// hands-on time. Log real times and update them here.

export type QuestionId =
  | "lead"
  | "plan"
  | "inventory"
  | "second_step"
  | "access"
  | "encryption"
  | "disposal"
  | "monitoring"
  | "training"
  | "vendors"
  | "ai_tools"
  | "breach_contacts"
  | "written_risk"
  | "outside_testing"
  | "incident_plan";

export type Question = {
  id: QuestionId;
  /** Short name for lists. */
  title: string;
  ask: string;
  /** Wording for a one-person office, when the usual wording doesn't fit. */
  askSolo?: string;
  why: string;
  steps: string[];
  proof: string;
  rule: string;
  hours: { solo: number; five: number };
  /** Costs or time the hours leave out. */
  extra?: string;
  /** Optional under the FTC rule below 5,000 people (16 CFR 314.6). */
  optionalUnder5k?: boolean;
  /** Our suggested order for fixing things. 1 goes first. */
  order: number;
};

export const QUESTIONS: Question[] = [
  {
    id: "lead",
    title: "One person in charge",
    ask: "Is one named person in charge of keeping client information safe?",
    why: "When one person owns it, small jobs get finished.",
    steps: [
      "Pick someone whose know-how suits your office. In a one-person office, that can be you.",
      "Write their name and duties in your plan.",
      "If it is an outside company, name a senior person in your firm to oversee them, and put their security duties in the contract. Your firm stays responsible.",
    ],
    proof: "A dated, signed page naming the person.",
    rule: "16 CFR 314.4(a)",
    hours: { solo: 0.25, five: 0.25 },
    order: 4,
  },
  {
    id: "plan",
    title: "A written plan that matches your office",
    ask: "Do you have a written security plan that matches how the office works today?",
    why: "A written plan lets everyone follow the same steps.",
    steps: [
      "Start from the IRS sample plan in Publication 5708.",
      "Take out anything that is not true of your office.",
      "List what is not in place yet, with a date for each.",
      "Add a short step for approving new devices, software and other changes.",
      "Review it after any big change. We suggest once a year too.",
    ],
    proof: "The dated plan, and a short log of reviews and changes.",
    rule: "16 CFR 314.3(a), 314.4(c)(7), 314.4(g)",
    hours: { solo: 2.5, five: 3 },
    order: 9,
  },
  {
    id: "inventory",
    title: "A list of where client information is kept",
    ask: "Have you listed where client information is kept and thought through what could go wrong?",
    why: "You can only protect the places you know about.",
    steps: [
      "List computers, phones, drives, email, cloud accounts, apps and paper files.",
      "Note who uses each one.",
      "For each, ask what happens if it is lost, stolen or broken into.",
      "Choose the first few things to fix.",
      "Do it again when things change.",
    ],
    proof: "The dated list, with a note that you thought through the risks.",
    rule: "16 CFR 314.4(b), 314.4(c)(2)",
    hours: { solo: 1, five: 1.5 },
    order: 8,
  },
  {
    id: "second_step",
    title: "A second step at login",
    ask: "Does every login that reaches client information need a second step, such as a code or an app?",
    why: "A stolen password alone is then not enough to get in.",
    steps: [
      "Turn it on for email, tax software, cloud storage, your client portal and remote access.",
      "Check how people sign in to the computers and network too.",
      "Do it for every person.",
      "Where it can't be done, the person in charge must approve an equal or stronger control in writing.",
    ],
    proof: "A dated list of systems and people with the second step on, plus any written exception. Never save codes or passwords.",
    rule: "16 CFR 314.4(c)(5)",
    hours: { solo: 0.75, five: 1.5 },
    order: 1,
  },
  {
    id: "access",
    title: "Only the right people can get in",
    ask: "Does each person have their own login, see only what they need, and lose access when they leave?",
    askSolo: "Are you the only one who can get in, with no old helpers or vendors still able to?",
    why: "Old and shared logins are easy to forget.",
    steps: [
      "End shared logins.",
      "List who can open what.",
      "Remove former staff, seasonal help and old vendors.",
      "Lock up paper files.",
      "Put the next review on the calendar.",
    ],
    proof: "A dated access list with removals marked.",
    rule: "16 CFR 314.4(c)(1)",
    hours: { solo: 0.5, five: 1 },
    order: 2,
  },
  {
    id: "encryption",
    title: "Encryption on devices and when sending",
    ask: "Is client information encrypted on your devices and whenever you send it?",
    why: "A lost laptop is much less serious when nobody can read it.",
    steps: [
      "Turn on BitLocker, FileVault or the device's own encryption. Store the recovery keys somewhere safe.",
      "Do the same for phones, backup drives and USB sticks.",
      "Send documents through a secure portal or as encrypted files, not plain email.",
      "Ask cloud vendors how they encrypt stored data.",
      "Have the person in charge approve any exception.",
    ],
    proof: "A dated list of devices with encryption on, and the name of your sending method. Never save recovery keys with it.",
    rule: "16 CFR 314.4(c)(3)",
    hours: { solo: 1, five: 2 },
    order: 3,
  },
  {
    id: "disposal",
    title: "A schedule for old client files",
    ask: "Do you have a schedule for safely getting rid of old client files, and do you follow it?",
    why: "Files you no longer hold can't be lost.",
    steps: [
      "Write down how long you keep each kind of record, and why.",
      "Check tax, state and professional record-keeping rules before you delete anything.",
      "Shred old paper.",
      "Wipe or destroy old drives, phones and copiers.",
      "Review the schedule from time to time.",
    ],
    proof: "The schedule, plus a disposal log or shredding receipt.",
    rule: "16 CFR 314.4(c)(6)",
    hours: { solo: 0.75, five: 1 },
    extra: "Clearing out old files is extra. It varies too much to estimate.",
    order: 12,
  },
  {
    id: "monitoring",
    title: "Activity records and regular checks",
    ask: "Do you keep activity records for your main systems, and regularly check that your protections work?",
    why: "A regular look helps you spot a strange sign-in early.",
    steps: [
      "Confirm that sign-in and activity logs are on for email, tax software and storage.",
      "Turn on alerts for unusual sign-ins.",
      "Set a repeating date to look at logs, updates and antivirus, and to test that a backup restores. The backup test is our suggestion, and the rule doesn't name it.",
      "Check your EFIN return count weekly in season, as the IRS advises.",
    ],
    proof: "A dated check log: what was looked at, by whom, and anything fixed. Leave client details out of it.",
    rule: "16 CFR 314.4(c)(8), 314.4(d)(1)",
    hours: { solo: 0.75, five: 1 },
    extra: "This is the time to set it up. The regular checks are extra.",
    order: 11,
  },
  {
    id: "training",
    title: "Security training",
    ask: "Has everyone who handles client information had security training, including seasonal help?",
    askSolo: "Have you done security training in the past year?",
    why: "People who know what a fake email looks like can stop trouble early.",
    steps: [
      "Hold a 20-minute session on fake emails, passwords, sending files and who to tell.",
      "Train new and seasonal people before they get access.",
      "Repeat it yearly, as the IRS sample plan does. The rule itself says to update it as necessary.",
      "The person in charge keeps their own knowledge current.",
    ],
    proof: "The date, the topics and signed names.",
    rule: "16 CFR 314.4(e)",
    hours: { solo: 0.5, five: 1.25 },
    order: 7,
  },
  {
    id: "vendors",
    title: "Companies and apps you share with",
    ask: "Have you checked the companies and apps that handle client information, and do their contracts promise to protect it?",
    why: "Your clients' information is only as safe as the companies you share it with.",
    steps: [
      "List tax software, cloud storage, email, portal, payroll, IT help, shredding and outside bookkeepers.",
      "Save each one's security page or report.",
      "Find the security promise in each contract or terms. Ask for one if it is missing.",
      "Set a date to look again.",
    ],
    proof: "A vendor list with the date you checked and where each contract is kept.",
    rule: "16 CFR 314.4(f), 314.4(c)(4)",
    hours: { solo: 1, five: 1.25 },
    order: 10,
  },
  {
    id: "ai_tools",
    title: "Rules for AI tools",
    ask: "Does everyone know which AI tools they may use, and to keep client information out of the rest?",
    askSolo: "Have you decided which AI tools you may use for work, and do you keep client information out of the rest?",
    why: "Text pasted into an AI tool goes to another company. Doing that with tax information can break federal tax privacy law without the right consent or exception.",
    steps: [
      "Ask what people use now, without blame.",
      "Until a tool is approved, put no client names, numbers or documents into it.",
      "For an approved tool, use a business account. Check storage, training use, location and contract terms.",
      "Ask a tax attorney whether you need client consent.",
      "Write a half-page policy and cover it in training.",
    ],
    proof: "A signed AI policy, a list of approved tools, and your check of each vendor.",
    rule: "16 CFR 314.4(c)(1), (c)(4), (f); 26 CFR 301.7216-3",
    hours: { solo: 0.5, five: 0.75 },
    extra: "Legal advice is extra.",
    order: 6,
  },
  {
    id: "breach_contacts",
    title: "Who to tell if information gets out",
    ask: "If client information got out, do you know who to tell and how fast?",
    why: "On a hard day, a one-page contact list saves time.",
    steps: [
      "Make one page with the FTC form, your IRS Stakeholder Liaison, state tax agencies, the Attorney General, police, your insurer, your attorney and your tax software company.",
      "Add the deadlines. If you e-file individual returns, the IRS must hear no later than the next business day after you confirm it. The FTC must hear if unencrypted information on 500 or more people is taken without permission, as soon as possible and no later than 30 days after you discover it. Where California's law applies, tell the people affected within 30 calendar days, with limited exceptions. If you tell more than 500 California residents, the state Attorney General gets a copy within 15 days. Other states have their own deadlines.",
      "Say who makes the calls.",
      "Tell staff to report anything odd the same day.",
      "Keep a paper copy.",
    ],
    proof: "The dated page, and a note of where it is kept.",
    rule: "16 CFR 314.4(j); IRS Publication 1345; California Civil Code 1798.82",
    hours: { solo: 0.5, five: 0.5 },
    order: 5,
  },
  {
    id: "written_risk",
    title: "Risk assessment in writing",
    ask: "Have you put your risk assessment in writing?",
    why: "Writing it down makes next year's review quicker.",
    steps: [
      "Start from your list of where client information is kept.",
      "Say how you rate risks.",
      "Judge how well your current protections cover each one.",
      "Say what you will fix or accept, and why.",
      "Store it securely.",
    ],
    proof: "The dated document.",
    rule: "16 CFR 314.4(b)(1)",
    hours: { solo: 1.5, five: 2 },
    optionalUnder5k: true,
    order: 13,
  },
  {
    id: "outside_testing",
    title: "Continuous monitoring or outside testing",
    ask: "Are your systems continuously monitored, or tested by a yearly penetration test and six-month vulnerability assessments?",
    why: "Outside testing can find gaps that daily use does not show.",
    steps: [
      "Choose monitoring or testing.",
      "Hire a qualified provider.",
      "Agree in writing what they may test.",
      "Fix what they find and test again.",
    ],
    proof: "The contract, the report date and the list of fixes. Keep the report itself locked down.",
    rule: "16 CFR 314.4(d)(2)",
    hours: { solo: 1, five: 1 },
    extra: "This is your time to arrange it. The provider's fee is extra, whoever does the rest.",
    optionalUnder5k: true,
    order: 14,
  },
  {
    id: "incident_plan",
    title: "Written plan for a security incident",
    ask: "Do you have a written plan for handling a security incident?",
    why: "Deciding the steps ahead of time makes a bad day calmer.",
    steps: [
      "Start with your one-page contact list and Attachment C in IRS Publication 5708.",
      "Cover the seven parts in the rule: goals, internal steps, roles, communications, fixing weaknesses, records, and a review afterward.",
      "Walk through one pretend incident.",
      "Update the plan afterward.",
    ],
    proof: "The dated plan and a note of the walk-through.",
    rule: "16 CFR 314.4(h)",
    hours: { solo: 1, five: 1.25 },
    optionalUnder5k: true,
    order: 15,
  },
];

/** The four requirements 16 CFR 314.6 lifts below 5,000 people. */
export const CAN_SKIP: { skip: string; still: string; rule: string }[] = [
  {
    skip: "Putting your risk assessment in writing",
    still: "You still have to think through your risks.",
    rule: "314.4(b)(1)",
  },
  {
    skip: "Continuous monitoring, or yearly penetration tests plus six-month vulnerability assessments",
    still: "You still have to check regularly that your protections work.",
    rule: "314.4(d)(2)",
  },
  {
    skip: "A written incident response plan",
    still: "You still have to report certain breaches. The IRS recommends having a plan anyway.",
    rule: "314.4(h)",
  },
  {
    skip: "A yearly written report from the person in charge",
    still: "You still need a person in charge.",
    rule: "314.4(i)",
  },
];

export const SOURCES: { label: string; href: string }[] = [
  {
    label: "FTC Safeguards Rule, 16 CFR Part 314",
    href: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314",
  },
  {
    label: "FTC: what your business needs to know",
    href: "https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know",
  },
  { label: "IRS Publication 5708, the sample plan", href: "https://www.irs.gov/pub/irs-pdf/p5708.pdf" },
  { label: "IRS Publication 4557", href: "https://www.irs.gov/pub/irs-pdf/p4557.pdf" },
];

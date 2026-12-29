// Words that only /mortgage-security uses. Rule statements follow 16 CFR Part
// 314, 16 CFR 682.3 and California law, read December 22 and 23, 2026. Read
// them again before changing any wording here. HIPAA has no place on this page.

import type { Fact, Rule } from "@/components/compliance";
import { sharedQuestions, type QA } from "@/content/compliance/questions";
import type { NamedText, Step } from "@/content/compliance/services";
import { SOURCES, cfr, type Source } from "@/content/compliance/sources";

const section4 = cfr(16, "314.4");

export const loanFile: Rule[] = [
  {
    title: "The application comes in",
    body: "Someone who applies for a personal loan counts as a consumer under the rule, even if the loan never closes. Their file needs the same care as a closed one.",
    cite: "314.2(b)",
    href: cfr(16, "314.2"),
  },
  {
    title: "Pay stubs and bank statements arrive",
    body: "Borrower information has to be encrypted when it's sent outside the office and where it's stored. Plain email attachments are the usual weak spot. If encryption isn't workable, the person in charge can approve another control that does the job.",
    cite: "314.4(c)(3)",
    href: section4,
  },
  {
    title: "Your team opens the file",
    body: "Each person sees only what their job needs, and signs in with a second step, such as a code on a phone. That includes loan officers working from home or on their own laptops.",
    cite: "314.4(c)(1), (c)(5)",
    href: section4,
  },
  {
    title: "It goes to a processor or into loan software",
    body: "Choose outside companies that can protect the file. Put that duty in the contract, and check on them again later.",
    cite: "314.4(f)",
    href: section4,
  },
  {
    title: "The loan closes, or it doesn't",
    body: "Dispose of borrower information safely within two years after you last used it for that customer. You can keep it longer if the law says to or you have a real business need.",
    cite: "314.4(c)(6)",
    href: section4,
  },
  {
    title: "The credit report goes in the bin",
    body: "A separate FTC rule asks for reasonable steps when you throw one out, such as shredding paper or wiping a drive.",
    cite: "682.3",
    href: cfr(16, "682.3"),
  },
];

export const wholeFirm: Rule[] = [
  {
    title: "A written security program",
    body: "It should fit the size of your firm and the information you hold. If you've heard “WISP,” that's the tax world's name for the same kind of document.",
    cite: "314.3(a)",
    href: cfr(16, "314.3"),
  },
  {
    title: "One qualified person in charge",
    body: "This can be the broker, someone on staff or an outside company. If it's an outside company, your firm stays responsible and a senior person oversees them.",
    cite: "314.4(a)",
    href: section4,
  },
  {
    title: "A look at your risks",
    body: "Work out what could go wrong with borrower files, and look again from time to time.",
    cite: "314.4(b)",
    href: section4,
  },
  {
    title: "Activity logs and testing",
    body: "Keep a record of who does what in the systems that hold borrower files. Check regularly that your protections work.",
    cite: "314.4(c)(8), (d)(1)",
    href: section4,
  },
  {
    title: "Staff training",
    body: "Everyone who works with borrower information, updated as your risks change.",
    cite: "314.4(e)",
    href: section4,
  },
  {
    title: "A report to the FTC after some breaches",
    body: "If unencrypted information on 500 or more consumers is taken without permission, tell the FTC as soon as possible, and within 30 days of finding out. California has its own notice law on top of this.",
    cite: "314.4(j)",
    href: section4,
  },
];

export const canSkip = [
  "Putting the risk assessment in writing. You still do one.",
  "Continuous monitoring, or yearly penetration tests with vulnerability assessments every six months. You still check that your protections work.",
  "A written incident response plan. See the note on DFPI licenses below before you skip this.",
  "A yearly written report from the person in charge.",
];

export const licenses: Fact[] = [
  {
    label: "Department of Real Estate",
    answer: "Brokers must keep transaction records for three years. The department can examine them after giving notice. Match your disposal dates to that.",
    source: SOURCES.caBrokerRecords,
  },
  {
    label: "Department of Financial Protection and Innovation (DFPI)",
    answer: "DFPI said in 2026 that it requires licensees to have adequate incident response policies and procedures. So don't assume the FTC's small-firm exemption lets you skip an incident plan. Ask an attorney.",
    source: SOURCES.dfpiStatement,
  },
];

export const firstSteps: Step[] = [
  {
    title: "Count your people",
    body: "Count everyone whose information you still hold, including past borrowers and applicants who never closed. It decides which parts of the rule you can skip.",
  },
  {
    title: "Search your inbox for old attachments",
    body: "Look for tax returns, bank statements and IDs. They are borrower files too. Move what you must keep into your loan system.",
  },
  {
    title: "Turn on a second step for every email account",
    body: "Do email first, then your loan software and file storage.",
  },
  {
    title: "List who else gets the file",
    body: "Processors, software companies, online storage. Note which contracts say how they protect borrower information.",
  },
];

export const weSetUp: NamedText[] = [
  { name: "The written program", body: "Built around how a loan moves through your firm, from application to disposal." },
  { name: "Borrower documents", body: "A safer way to send and receive them than plain email." },
  { name: "Logins and laptops", body: "A second step to sign in, encryption, and old accounts shut off." },
  { name: "Your lists", body: "Devices, programs, outside companies, and who can open what." },
  { name: "Training", body: "For loan officers, processors and assistants, with signed and dated sheets." },
];

export const faqs: (QA & { sources?: Source[] })[] = [
  {
    q: "I'm a one-person brokerage. Am I covered?",
    a: "Yes. The rule names mortgage brokers and has no minimum size. What you do should fit your firm, so a one-person program can be short.",
    sources: [SOURCES.safeguardsWho],
  },
  {
    q: "My lender already has a security program. Doesn't that cover me?",
    a: "It covers the lender. The rule asks each covered firm for its own. If your firm holds borrower files in its own email, computers or cabinets, your program needs to describe those.",
    sources: [SOURCES.safeguardsRule],
  },
  {
    q: "Two years or three years? Which one do I follow?",
    a: "Both, in a way. The FTC's two years has an exception for records the law makes you keep. If you hold a real estate license, the state's three years is that kind of law. Other rules may run longer, so ask an attorney before you delete.",
    sources: [SOURCES.safeguardsRule, SOURCES.caBrokerRecords],
  },
  {
    q: "Who enforces this?",
    a: "The FTC enforces the Safeguards Rule. Your state regulator depends on your license: the Department of Real Estate or the Department of Financial Protection and Innovation.",
    sources: [SOURCES.safeguardsRule],
  },
  sharedQuestions.itPerson,
  sharedQuestions.where,
];

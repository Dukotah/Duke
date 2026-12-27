// Words that only /tax-security uses. Prices, services, sources and contact
// facts are shared, in src/content/compliance/.
//
// Rule statements follow 16 CFR Part 314, IRS Publication 5708 (Rev. 8-2024)
// and Form W-12 (Rev. October 2026), read December 22, 2026. Read them again
// each October, and before changing any wording here.

import type { QA } from "@/content/compliance/questions";

/** What every covered office has to do, whatever its size. */
export const requirements: { title: string; body: string; cite: string }[] = [
  {
    title: "Write the plan down",
    body: "Keep a written security plan that fits the size of your office and the information you hold.",
    cite: "314.3(a)",
  },
  {
    title: "Put one qualified person in charge",
    body: "In a solo office that can be you. No certificate is required. It can also be an outside company, as long as someone senior in your firm oversees them.",
    cite: "314.4(a)",
  },
  {
    title: "Know what you have and what could go wrong",
    body: "List where client information lives and who uses it. Think through the risks, and look again from time to time.",
    cite: "314.4(b), (c)(2)",
  },
  {
    title: "Limit who can see what",
    body: "Each person gets only the client information their job needs. Review that list and remove people who have left.",
    cite: "314.4(c)(1)",
  },
  {
    title: "Add a second step to logins",
    body: "A password alone isn't enough. If a system can't do it, the person in charge can approve something equal or stronger, in writing.",
    cite: "314.4(c)(5)",
  },
  {
    title: "Encrypt client information",
    body: "Do it where files are stored and when you send them outside the office. If that isn't workable, the person in charge can approve another control that does the job.",
    cite: "314.4(c)(3)",
  },
  {
    title: "Get rid of old files safely",
    body: "The limit is two years after you last used the information to serve that client. You can keep it longer if the law says to or you have a real business need, or if it can't reasonably be separated out. Check your record-keeping rules before you delete anything.",
    cite: "314.4(c)(6)",
  },
  {
    title: "Keep activity logs and test your protections",
    body: "Record who does what in the systems that hold client information. Check regularly that your protections still work.",
    cite: "314.4(c)(8), (d)(1)",
  },
  {
    title: "Train your people",
    body: "Everyone who handles client information needs security training, seasonal help included. Whoever runs your security has to keep their own knowledge current.",
    cite: "314.4(e)",
  },
  {
    title: "Check your vendors and apps",
    body: "Choose companies that can protect client information, put that duty in the contract, and check on them again later.",
    cite: "314.4(f), (c)(4)",
  },
  {
    title: "Keep the plan up to date",
    body: "Have a set way to handle new devices, software and other changes. Update the plan when your office changes.",
    cite: "314.4(c)(7), (g)",
  },
  {
    title: "Report certain breaches",
    body: "If unencrypted information on 500 or more consumers is taken without permission, tell the FTC as soon as possible, and within 30 days of finding out. If you e-file individual returns, the IRS has its own, shorter deadline: the next business day after you confirm it. State law may ask for more.",
    cite: "314.4(j)",
  },
];

/** The four parts 314.6 lifts for offices under 5,000 consumers. */
export const optionalUnder5000: { skip: string; still: string; cite: string }[] = [
  {
    skip: "Putting your risk assessment in writing",
    still: "You still have to think through your risks.",
    cite: "314.4(b)(1)",
  },
  {
    skip: "Continuous monitoring, or yearly penetration tests plus vulnerability assessments every six months",
    still: "You still have to check that your protections work.",
    cite: "314.4(d)(2)",
  },
  {
    skip: "A written incident response plan",
    still: "You still have to report certain breaches, so keep a page of who to call.",
    cite: "314.4(h)",
  },
  {
    skip: "A yearly written report from the person in charge",
    still: "You still need a person in charge.",
    cite: "314.4(i)",
  },
];

export const templateCovers = [
  "A full sample plan with blanks for your firm's details",
  "Naming the people responsible",
  "Sample policies for passwords, Wi-Fi, remote access and keeping records",
  "Steps for handling a breach",
  "A training sign-off page for staff",
  "Lists for your equipment and for who can see client information",
];

export const templateLeavesOut = [
  "It doesn't mention the under-5,000 exemption.",
  "Its sample login policy spells out the second step only for remote access. The rule covers anyone getting into any of your systems.",
  "It leaves tax software companies out of its vendor checks. The rule doesn't.",
  "It has no steps for AI tools. Decide which ones your staff may use, and keep client information out of the rest.",
  "It can't turn anything on. If the plan says every login has a second step, someone still has to set that up.",
];

export const faqs: QA[] = [
  {
    q: "Does the rule apply to a one-person office?",
    a: "Yes, if you're in the business of preparing income tax returns. The FTC rule names tax preparers and covers them at any size. What you do should fit the size of your office, so a solo plan can be short.",
  },
  {
    q: "I only do bookkeeping. Am I covered?",
    a: "It depends. The rule doesn't name bookkeepers. If you're also in the business of preparing income tax returns, you're covered. If you handle client records for a tax office, that office has to choose you with care and put your duty to protect them in the contract. If you only keep books, ask an attorney.",
  },
  {
    q: "Do I need a plan to renew my PTIN?",
    a: "The renewal form, W-12, asks you to confirm you are aware that the law requires a written security plan. It doesn't ask you to attach or send the plan. The duty to have one comes from the FTC rule, not from the renewal form.",
  },
  {
    q: "Can I do this myself?",
    a: "Yes. Plenty of the work is lists and settings, and the IRS template is a good start. If you only have a couple of open items, doing them yourself may well cost you less than hiring us.",
  },
  {
    q: "If I hire Copper Bay, are you responsible for the plan?",
    a: "Your firm stays responsible. We do the work with you and leave you the proof. If you name an outside company as the person in charge, the rule says your firm keeps the responsibility and picks a senior person to oversee them.",
  },
  {
    q: "Do you only work in Sonoma County?",
    a: "We visit offices in Sonoma and Marin. For the rest of California we work over screen share.",
  },
];

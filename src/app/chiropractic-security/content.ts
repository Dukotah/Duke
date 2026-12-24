// Words that only /chiropractic-security uses. Rule statements follow 45 CFR
// Parts 160 to 164, HHS guidance and California law, read December 23, 2026.
// Read them again before changing any wording here.

import type { Fact, Rule } from "@/components/compliance";
import { sharedQuestions, type QA } from "@/content/compliance/questions";
import type { NamedText, Step } from "@/content/compliance/services";
import { SOURCES, cfr, type Source } from "@/content/compliance/sources";

export const visit: NamedText[] = [
  {
    name: "They sign in",
    body: "On a tablet or a clipboard. Can the next person in line see the last person's name or answers?",
  },
  {
    name: "The desk pulls up the chart",
    body: "If three people share one computer and one login, there's no record of who looked at what. Can someone at the counter read the screen?",
  },
  {
    name: "You take an x-ray",
    body: "The picture is saved on a computer somewhere. Find out which one, who can open it, and whether it's backed up.",
  },
  {
    name: "You write your notes",
    body: "Maybe on a laptop or tablet you carry from room to room. If it went missing, could someone read what's on it?",
  },
  {
    name: "The visit gets billed",
    body: "To the patient, an insurer or a billing service. Each one is another place the record goes.",
  },
  {
    name: "They stop coming in",
    body: "The record stays for years after the last visit. It still needs a safe place and a backup.",
  },
];

export const payment: Fact[] = [
  {
    label: "You send claims to health plans by computer",
    answer: "HIPAA covers your office.",
    source: SOURCES.hipaaWho,
  },
  {
    label: "You only check coverage online",
    answer: "That counts too, even if you never send a claim.",
    source: { label: "45 CFR 162.1201", href: cfr(45, "162.1201") },
  },
  {
    label: "A billing service sends claims for you",
    answer: "If they go electronically, it's the same as if you sent them.",
    source: SOURCES.hhsBilling,
  },
  {
    label: "Cash or card only",
    answer: "HIPAA may not cover you, as long as nobody sends claims, checks coverage or does other insurance business electronically for you. Check before you count on it.",
    source: SOURCES.coveredTool,
  },
  {
    label: "Only car insurance or workers' compensation",
    answer: "We haven't found a clear answer from the federal health department. Ask an attorney.",
  },
];

export const rules: Rule[] = [
  {
    title: "Say how shared computers are used",
    body: "Write down what each computer is for and where it sits, then secure it so only the right people can use it.",
    cite: "164.310(b), (c)",
    href: cfr(45, "164.310"),
  },
  {
    title: "Give each person a login",
    body: "On a shared computer, people still sign in as themselves. It takes a few seconds, and then the record shows who did what.",
    cite: "164.312(a)(2)(i)",
    href: cfr(45, "164.312"),
  },
  {
    title: "Log out idle screens",
    body: "This one is “addressable.” You do it, or you write down why it doesn't fit and use another safeguard where that's reasonable. It doesn't mean you can skip it.",
    cite: "164.312(a)(2)(iii)",
    href: cfr(45, "164.312"),
  },
  {
    title: "Look at who has been opening records",
    body: "The rule asks you to go over logs and access reports regularly. Pick a day, look, and write down that you did.",
    cite: "164.308(a)(1)(ii)(D)",
    href: cfr(45, "164.308"),
  },
  {
    title: "Put your risks and policies in writing",
    body: "List what could go wrong with patient records on your computers and what you'll do about each thing. Then write the office's rules and name who is in charge.",
    cite: "164.308(a), 164.316",
    href: cfr(45, "164.308"),
  },
  {
    title: "Train part-time help and trainees too",
    body: "HIPAA counts employees, trainees and volunteers who work under you, paid or not.",
    cite: "164.308(a)(5)",
    href: cfr(45, "164.308"),
  },
  {
    title: "Plan for a day the computers are down",
    body: "Know how you'd see patients safely, and how you'd get lost records back.",
    cite: "164.308(a)(7)",
    href: cfr(45, "164.308"),
  },
];

export const keepingRecords = [
  "Where the old charts and x-rays are, on paper and on computers",
  "How they're backed up, and when someone last got one back",
  "Whether you could still open old records if you stopped paying for the software",
  "How you wipe or destroy a computer before it leaves the office",
];

export const firstSteps: Step[] = [
  {
    title: "Fix the front desk",
    body: "Turn the screen away from the counter. Set it to lock after a few minutes. Give each person who uses it their own login.",
  },
  {
    title: "Find the x-rays",
    body: "Ask whoever set up the system where the images are saved. Add that computer to your backup if it isn't there.",
  },
  {
    title: "Check who still has a login",
    body: "Past front desk staff, associates and billing help. Turn off the ones who've left.",
  },
  {
    title: "Settle whether HIPAA covers you",
    body: "Use the table above and the free decision tool. If it's still unclear, ask an attorney, then write down the answer and the date.",
  },
];

export const weSetUp: NamedText[] = [
  { name: "Front desk", body: "Separate logins, screen locks and a second step for email and records." },
  { name: "Laptops and computers", body: "Encryption, so a thief can't read what's on a stolen laptop." },
  { name: "Old records", body: "A list of where they are, and a tested backup kept apart from the office computers." },
  { name: "The paperwork", body: "The risk list, the policies and the names, written for your office." },
  { name: "Your staff", body: "Training for everyone who touches records, with a sign-off sheet to keep." },
];

export const faqs: (QA & { sources?: Source[] })[] = [
  {
    q: "We're cash only. Can we ignore this?",
    a: "HIPAA may not cover you, but it's worth checking, because looking up coverage online even once in a while can count. California's medical privacy law names chiropractors and doesn't depend on how you bill.",
    sources: [SOURCES.hipaaWho, SOURCES.caMedicalWho],
  },
  {
    q: "Separate logins slow the front desk down. Do we have to?",
    a: "If HIPAA covers you, yes. Each person needs their own. Many systems let people switch quickly, and we can set that up so it gets in the way as little as possible.",
    sources: [SOURCES.hipaaTechnical],
  },
  {
    q: "Is anything in HIPAA changing soon?",
    a: "Yes, on the privacy side. A HIPAA Privacy Rule change was published in November 2026, and offices have until July 19, 2027 to follow it. Your privacy notice and your steps for records requests may need an update. That's separate from the computer security work we do, so ask your association or an attorney about it.",
    sources: [SOURCES.privacyRule2026],
  },
  {
    q: "Who do we have to tell if records get out?",
    a: "If HIPAA covers you, the patients affected, without unreasonable delay and within 60 days at most. California's law on computer records gives you 30 days. The federal health department has to be told as well, right away or in a yearly report, depending on the number of people. A page of who to call, filled in ahead of time, helps you move quickly.",
    sources: [SOURCES.hipaaBreach, SOURCES.hipaaBreachReport, SOURCES.caBreachLaw],
  },
  sharedQuestions.ownSelfByPhone,
  sharedQuestions.where,
];

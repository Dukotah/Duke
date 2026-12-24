// Words that only /dental-security uses. Rule statements follow 45 CFR Parts
// 160 to 164 and HHS guidance, read December 23, 2026. Read them again before
// changing any wording here.

import type { Fact, Rule } from "@/components/compliance";
import { sharedQuestions, type QA } from "@/content/compliance/questions";
import type { NamedText, Step } from "@/content/compliance/services";
import { SOURCES, cfr, type Source } from "@/content/compliance/sources";

export const places: NamedText[] = [
  {
    name: "Front desk",
    body: "The schedule, insurance details and email. Does each person sign in as themselves? Does the screen lock when nobody is there?",
  },
  {
    name: "Operatories",
    body: "A chairside computer can stay signed in from one patient to the next. Decide who opens charts there, and how soon the screen locks.",
  },
  {
    name: "X-ray and scanner computers",
    body: "An image with a patient's name on it is a patient record. These computers are easy to miss because nobody reads email on them.",
  },
  {
    name: "Backups",
    body: "Find out what gets copied. Charts and images may be saved in two different places, and a backup can cover one and miss the other.",
  },
  {
    name: "Reminders and online forms",
    body: "Texts, emails and new patient forms may go through another company. Write down which one.",
  },
  {
    name: "The closet",
    body: "An old computer or drive still holds records until someone wipes it.",
  },
];

export const companies: Fact[] = [
  {
    label: "Practice software",
    answer: "Yes, if the company stores your charts, or its support staff can see them when they help you.",
    source: SOURCES.hhsSoftware,
  },
  {
    label: "Online backup or file storage",
    answer: "Yes. That's true even if the files are encrypted and the company can't open them.",
    source: SOURCES.hhsCloud,
  },
  { label: "Billing service", answer: "Yes.", source: SOURCES.hipaaWho },
  {
    label: "Text and email reminders",
    answer: "Yes, if the company holds or sends patient details for you.",
    source: SOURCES.hipaaWho,
  },
  {
    label: "Computer help, including us",
    answer: "Yes, if the work could let them see patient information.",
    source: SOURCES.hhsVendors,
  },
  {
    label: "Dental lab",
    answer:
      "It depends. A provider who gets information in order to treat the patient doesn't need one for that. Ask an attorney if your lab fits.",
    source: SOURCES.hipaaWho,
  },
  {
    label: "Cleaners and electricians",
    answer: "No, if they would only ever see patient information by accident.",
    source: SOURCES.hhsVendors,
  },
];

export const rules: Rule[] = [
  {
    title: "Write down your risks",
    body: "Where patient information is, what could go wrong, how likely and how serious that is, and what you'll do about it. HIPAA sets no yearly deadline. We suggest once a year, and whenever you change computers, software or key staff.",
    cite: "164.308(a)(1)",
    href: cfr(45, "164.308"),
  },
  {
    title: "Put one person in charge",
    body: "It can be the dentist or the office manager. Write the name in the plan.",
    cite: "164.308(a)(2)",
    href: cfr(45, "164.308"),
  },
  {
    title: "Give each person their own login",
    body: "Hygienists, assistants and temps too. With one shared login, nobody can tell who opened a chart.",
    cite: "164.312(a)(2)(i)",
    href: cfr(45, "164.312"),
  },
  {
    title: "Keep a backup you can restore",
    body: "You need copies of your electronic records, and a written plan for getting lost ones back.",
    cite: "164.308(a)(7)",
    href: cfr(45, "164.308"),
  },
  {
    title: "Decide on encryption, in writing",
    body: "The rule marks this item “addressable.” That doesn't mean optional. You do it, or you write down why it doesn't fit your office and use another safeguard where that's reasonable.",
    cite: "164.312(a)(2)(iv)",
    href: cfr(45, "164.312"),
  },
  {
    title: "Clear old computers before they leave",
    body: "Have a set way to get rid of drives, and wipe any you plan to use again.",
    cite: "164.310(d)(2)",
    href: cfr(45, "164.310"),
  },
  {
    title: "Train everyone, the dentist included",
    body: "HIPAA doesn't set a yearly date. Once a year, plus training for new people, is a sensible habit.",
    cite: "164.308(a)(5)",
    href: cfr(45, "164.308"),
  },
  {
    title: "Keep your policies for six years",
    body: "The six years start when you write a policy or stop using it, whichever is later. This is about your policies and your record of what you did. It isn't about patient charts.",
    cite: "164.316(b)(2)",
    href: cfr(45, "164.316"),
  },
];

export const firstSteps: Step[] = [
  {
    title: "Walk the office and make the list",
    body: "Use the six places above. Write down each computer, each program and each outside company.",
  },
  {
    title: "Shut off old logins",
    body: "Go through the names in your charting software, x-ray software, email and insurance websites. Turn off anyone who has left.",
  },
  {
    title: "Get one chart and one x-ray back from the backup",
    body: "Until you've tried it, you don't know that it works. Write down the date and what you got back.",
  },
  {
    title: "Ask each company for your signed agreement",
    body: "Start with your practice software and your backup. Put the copies in one folder.",
  },
];

export const weSetUp: NamedText[] = [
  { name: "The written plan", body: "The risks, the policies, who is in charge, and your list of computers, programs and companies." },
  { name: "Logins", body: "One for each person, old ones shut off, and a second step such as a code on a phone." },
  { name: "Computers", body: "Encryption and screen locks, at the front desk and in the operatories." },
  { name: "Backups", body: "A copy kept apart from the office computers, with a test that gets files back." },
  { name: "Staff training", body: "In plain words, with a signed and dated sheet for each person." },
];

export const faqs: (QA & { sources?: Source[] })[] = [
  {
    q: "Our practice software says it handles HIPAA. Isn't that enough?",
    a: "It may do its own part well. It can't write down the risks in your office, train your staff, or shut off a login to a different program. Ask the company which parts it handles and which it leaves to you.",
  },
  {
    q: "We have a HIPAA binder. Do we need this too?",
    a: "Open it and see if it covers your computers, or mostly the privacy forms patients sign. If it covers the computers, it's up to date, and the office does what it says, you may not need us.",
  },
  {
    q: "What if patient records are lost or stolen?",
    a: "HIPAA says to tell the people affected without unreasonable delay, and no later than 60 days after you find out. California has a separate law for computer records, with a 30-day limit. Both can apply, so plan around the shorter one and call your attorney early. The federal health department has to be told too. How soon depends on how many people are affected.",
    sources: [SOURCES.hipaaBreach, SOURCES.hipaaBreachReport, SOURCES.caBreachLaw],
  },
  {
    q: "Isn't there a new HIPAA security rule?",
    a: "Not yet. The Department of Health and Human Services proposed a stronger one in January 2025. As of December 23, 2026 it is not final, and the current rule still applies.",
    sources: [SOURCES.securityRuleProposal],
  },
  sharedQuestions.itPerson,
  sharedQuestions.where,
];

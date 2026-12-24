// Words that only /therapy-security uses. Rule statements follow 45 CFR Parts
// 160 to 164, HHS guidance and California law, read December 23, 2026. Read
// them again before changing any wording here.

import type { Rule } from "@/components/compliance";
import type { QA } from "@/content/compliance/questions";
import type { NamedText, Step } from "@/content/compliance/services";
import { SOURCES, cfr, type Source } from "@/content/compliance/sources";

export const coveredIf = [
  "You send claims to health plans.",
  "You check a client's coverage or benefits, even on a health plan's website.",
  "You ask a health plan to approve a referral.",
  "A billing service does any of this for you.",
];

export const maybeNotIf = [
  "Clients pay you directly.",
  "You never send claims, check coverage or do other insurance business electronically.",
  "Nobody does it on your behalf.",
];

export const therapyOnly: Rule[] = [
  {
    title: "Your private session notes",
    body: "HIPAA gives extra protection to “psychotherapy notes.” That's a narrow term. It means notes that look closely at what was said in a session and are kept apart from the rest of the record. Session times, test results, and summaries of diagnosis, treatment plan and progress don't count. If you keep notes like these, store them away from the chart and limit who can open them.",
    cite: "164.501",
    href: cfr(45, "164.501"),
  },
  {
    title: "Video visits and note-taking apps",
    body: "If HIPAA covers you, a company that stores recordings or transcripts for you needs a signed business associate agreement. Ask your video service two things: will you sign one, and what do you keep? Ask the same of any app that writes up sessions.",
    cite: "HHS guidance",
    href: SOURCES.hhsPhoneVideo.href,
  },
  {
    title: "Consent to telehealth",
    body: "California asks you to tell the client you'd like to use telehealth, get their spoken or written consent, and make a note of it.",
    cite: "B&P Code 2290.5",
    href: SOURCES.caTelehealth.href,
  },
  {
    title: "How long you keep records",
    body: "Marriage and family therapists, clinical social workers, professional clinical counselors and educational psychologists keep them at least seven years after therapy ends. For a minor, it's at least seven years after they turn 18. If you're a psychologist, check with your own board.",
    cite: "State law book",
    href: SOURCES.caTherapyBoard.href,
  },
];

export const ifCovered: Rule[] = [
  {
    title: "A written look at your risks",
    body: "Where client information is, what could go wrong, and what you'll do about it. For one person with a laptop and a phone, this can be short. It still has to be honest and complete.",
    cite: "164.308(a)(1)",
    href: cfr(45, "164.308"),
  },
  {
    title: "Written policies, with a name on them",
    body: "Someone has to be in charge of security. In a solo practice, that's you. Keep each policy for six years after you stop using it.",
    cite: "164.308(a)(2), 164.316",
    href: cfr(45, "164.316"),
  },
  {
    title: "Protection for the devices you carry",
    body: "Encryption and automatic log-off are “addressable” items. That isn't the same as optional. You do them, or you write down why they don't fit and use another safeguard where that's reasonable.",
    cite: "164.312(a)(2)",
    href: cfr(45, "164.312"),
  },
  {
    title: "Agreements with the companies you rely on",
    body: "Your records system, online storage, email and billing service, if they hold client information for you.",
    cite: "164.308(b)",
    href: cfr(45, "164.308"),
  },
  {
    title: "Training, even if it's only you",
    body: "The rule asks for security training for everyone who works in the practice. If you work alone, we suggest you do some each year and keep a dated note of it.",
    cite: "164.308(a)(5)",
    href: cfr(45, "164.308"),
  },
];

export const firstSteps: Step[] = [
  {
    title: "Encrypt the laptop and lock the phone",
    body: "Look in the security settings on each one. Encryption means a thief can't read the files without your password. Set both to lock themselves after a few minutes.",
  },
  {
    title: "Add a second step to your email login",
    body: "Then do the same for your records system. HIPAA doesn't name this step. We recommend it, because a password on its own can be guessed or stolen.",
  },
  {
    title: "Give your practice its own accounts",
    body: "Keep client email and files out of your personal account. If family members use the computer, they need their own login.",
  },
  {
    title: "Write down every place client information goes",
    body: "Laptop, phone, records system, email, texts, video service, paper. Next to each company, write whether you have a signed agreement.",
  },
];

export const weSetUp: NamedText[] = [
  { name: "The plan", body: "Written around how you practice, including work from home if you do that." },
  { name: "Your devices", body: "Encryption and screen locks on the computers you use for clients." },
  { name: "Your accounts", body: "Practice accounts kept apart from personal ones, each with a second step to sign in." },
  { name: "Sending files", body: "A safer way than plain email to send and receive private files." },
  { name: "Where notes live", body: "We help you decide where separate session notes are kept and who can open them. We don't need to read them to do that." },
];

export const faqs: (QA & { sources?: Source[] })[] = [
  {
    q: "I don't take insurance. Do I need any of this?",
    a: "HIPAA may not cover you. Check first, using the tool linked above, or ask an attorney or your professional association. California's medical privacy law can still apply. And if client notes are on a laptop, encrypting it is worth doing either way.",
  },
  {
    q: "I give clients a receipt and they file for themselves. Does that count?",
    a: "We haven't found a clear answer from the Department of Health and Human Services. You aren't the one sending the claim, which points away from coverage, but we can't tell you that settles it. Ask an attorney.",
  },
  {
    q: "Can I email clients?",
    a: "The HIPAA Security Rule doesn't ban email. It says client information sent by email has to be protected, and that you write down how you decided to do it.",
    sources: [SOURCES.hhsEmail],
  },
  {
    q: "Is my video service okay to use?",
    a: "We won't judge a product by its name. It depends on which plan you have, whether the company signs an agreement with you, and what it stores. We can help you ask.",
  },
  {
    q: "What if my laptop is stolen?",
    a: "Call your attorney and your insurer soon. If HIPAA covers you, you may have to tell clients without unreasonable delay, and within 60 days at most. California's law on computer records has a 30-day limit. Encryption can make a real difference here, because both laws treat properly encrypted information differently.",
    sources: [SOURCES.hipaaBreach, SOURCES.caBreachLaw],
  },
  {
    q: "It's just me. Should I hire you or do it myself?",
    a: "Try it yourself first if you're comfortable with settings and paperwork. The steps above and the free tool will take you a long way. Call us if you get stuck, or if you'd rather have someone do it with you.",
  },
];

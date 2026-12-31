// Words for the general side of the site: the home page and the pages it links to.
// Prices aren't posted for this work. Each job is quoted.

import { REPLY_TIME, VISIT_AREA } from "./compliance/contact";
import { AUTOMATION_URL, IT_URL, WEBSITE_URL } from "./compliance/navigation";
import type { QA } from "./compliance/questions";
import type { NamedText, Step } from "./compliance/services";

/** What people call about, in their words. */
export const callAbout = [
  "The printer stopped, again",
  "The Wi-Fi drops in the back room",
  "Nobody knows who can log in to our website",
  "Someone quit, and they still have the passwords",
  "We type the same thing into three places",
  "I got an odd email. Is it real?",
];

export const helpWith: (NamedText & { href: string; link: string })[] = [
  {
    name: "Everyday IT",
    body: "Computers, printers, Wi-Fi, email and backups. Set up right, fixed when they break, and shut off properly when someone leaves.",
    href: IT_URL,
    link: "IT support",
  },
  {
    name: "Busywork",
    body: "The job someone does by hand every week. We connect the programs you already use so it mostly does itself, then keep improving it.",
    href: AUTOMATION_URL,
    link: "Automation",
  },
  {
    name: "Websites",
    body: "A clear, quick site that works on a phone. A new one, or the one you have cleaned up and put in your name.",
    href: WEBSITE_URL,
    link: "Websites",
  },
  {
    name: "Security",
    body: "A second step on logins, encrypted laptops and backups that have been tested. If you have security questions to answer for an insurer, we go through them with you.",
    href: "/cybersecurity-small-business",
    link: "Security for a small office",
  },
];

export const howItGoes: Step[] = [
  { title: "You call", body: "Tell Duke what's broken or what's slow. The first call is free." },
  { title: "You get a price", body: "In writing, before any work starts. You can say no." },
  { title: "We fix it", body: "At your place or over screen share. You see what changed, in plain words." },
  { title: "It stays fixed", body: "Call when you need us, or ask about regular help each month." },
];

export const homeQuestions: QA[] = [
  {
    q: "What does it cost?",
    a: "It depends on the job, so we look first. You get one price in writing before any work starts. If something turns up that it doesn't cover, we stop and price that part with you.",
  },
  {
    q: "Is it one job, or every month?",
    a: "Either. Many problems are one visit. If you want someone to keep things updated and be there to call, ask about regular help and we'll put it in writing.",
  },
  {
    q: "What if you can't do it?",
    a: "We'll say so on the first call. This is one person, so a big office or one that needs someone on call day and night should hire a larger firm.",
  },
  {
    q: "We already have an IT person. Can you still help?",
    a: "Yes, with a website, a slow process or a security plan. We work beside them, with your okay.",
  },
  { q: "Where do you work?", a: `${VISIT_AREA} Copper Bay Tech is based in Santa Rosa.` },
];

export const facts: NamedText[] = [
  { name: "First call", body: "Free, and you talk to Duke" },
  { name: "Price", body: "In writing, before any work" },
  { name: "Visits", body: "Sonoma and Marin, or by screen share" },
  { name: "You hear back", body: REPLY_TIME.replace(/^w/, "W") },
];


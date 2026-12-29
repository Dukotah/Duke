import type { QA } from "@/content/compliance/questions";
import { sharedQuestions } from "@/content/compliance/questions";
import { PHONE } from "@/content/compliance/contact";
import { GAP_VISIT_MAX_OPEN, PRICES, dollars } from "@/content/compliance/prices";
import { FTC_OFFICES, HEALTH, MORTGAGE, TAX_ONLY } from "@/content/compliance/open";
import { SOURCES, cfr, type Source } from "@/content/compliance/sources";

type Item = QA & { sources?: readonly Source[] };

const hipaaGeneral: Source = { label: "45 CFR 164.306", href: cfr(45, "164.306") };
/** Sources for the health half of an answer. */
const health = (...s: Source[]) => (HEALTH ? s : []);
const parts314 = (s: string): Source => ({ label: `16 CFR ${s}`, href: cfr(16, s) });

export const groups: { title: string; items: Item[] }[] = [
  {
    title: "Before you hire us",
    items: [
      sharedQuestions.ownSelf,
      sharedQuestions.itPerson,
      {
        q: "What size of office do you work with?",
        a: "About 1 to 10 people. If you're bigger than that, call and we'll talk about whether one person can do the job. The price would be a quote.",
      },
      sharedQuestions.where,
      sharedQuestions.realBusiness,
    ],
  },
  {
    title: "The rules",
    items: [
      {
        q: "Does our office need a written security plan?",
        a: `If you prepare income tax returns for pay${MORTGAGE ? " or broker mortgages" : ""}, the FTC Safeguards Rule names you and asks for one.${HEALTH ? " If you're a health office that sends claims to health plans or checks coverage electronically, even through a billing service, the HIPAA Security Rule asks for a written risk analysis and written policies." : ""}`,
        sources: [SOURCES.safeguardsWho, parts314("314.3"), ...health(SOURCES.hipaaWho, SOURCES.hipaaRisk, SOURCES.hipaaWritten)],
      },
      {
        q: "We're tiny. Is there an exception?",
        a: `Partly. Under the FTC rule, an office with information on fewer than 5,000 consumers can skip four parts, but not the written plan.${HEALTH ? " The HIPAA Security Rule applies to covered offices of any size, but it lets you weigh your size and costs when you choose how to do each thing." : ""}`,
        sources: [parts314("314.6"), ...health(SOURCES.hipaaWho, hipaaGeneral)],
      },
      {
        q: "How often does the plan need another look?",
        a: `${
          HEALTH
            ? "Neither rule sets a yearly date for looking at your risks. Both expect"
            : "The FTC rule doesn't set a yearly date for looking at your risks. It expects"
        } you to update the plan when things change. We suggest once a year, plus any time you add staff, software or a new location.`,
        sources: [parts314("314.4"), ...health(SOURCES.hipaaRisk, SOURCES.hipaaWritten)],
      },
      {
        q: "Will you tell us we've met the law?",
        a: "No. We can show you what's in place, what isn't, and which part of the rule each item comes from. Whether that meets the law is a question for an attorney.",
      },
      sharedQuestions.responsible,
    ],
  },
  {
    title: "The work",
    items: [
      {
        q: "Do you need our passwords?",
        a: "No. When something needs a password, you type it. Please don't send passwords or login codes to anyone, including us.",
      },
      {
        q: `Will you see our clients'${HEALTH ? " or patients'" : ""} files?`,
        a: "We don't need to read them to write the plan or change a setting. Please close them before we sit down at a screen. If we'll be working on your computers, we agree on that in writing first.",
      },
      {
        q: "Do you watch our systems?",
        a: "No. Upkeep is a check once a month, not round-the-clock watching. If something looks odd, call us.",
      },
      {
        q: "What if something goes wrong?",
        a: `Call ${PHONE}, and your IT person if you have one. Use a phone or computer that isn't part of the problem. We can help with the first steps. Finding out exactly what happened may take a specialist, so call your insurer early and ask who they'd send.`,
      },
      {
        q: "What if Duke is busy or away?",
        a: "He works alone, so he can't always pick up. The plan and records stay with your office and include a page of who to call, so you're never waiting on him to start.",
      },
    ],
  },
  {
    title: "Prices",
    items: [
      {
        q: "What does it cost?",
        a: `Setup is ${dollars(PRICES.setupSmall)} for 1 to 3 people and ${dollars(PRICES.setupMid)} for 4 to 10. If you have a written plan and ${GAP_VISIT_MAX_OPEN} or fewer open items, a Gap Visit is ${dollars(PRICES.gapVisit)}. More than 10 people is a quote. You get the exact price in writing before any work starts.`,
      },
      {
        q: "Do we have to pay every month?",
        a: `No. Upkeep is optional. ${HEALTH ? `For ${FTC_OFFICES} offices it's` : "It's"} ${dollars(PRICES.upkeepSmall)} a month for 1 to 3 people and ${dollars(PRICES.upkeepMid)} for 4 to 10.${HEALTH ? " Health offices, please ask for a price." : ""}`,
      },
      {
        q: "Is the free check really free?",
        a: `Yes, and you keep the list whether or not you hire us. ${TAX_ONLY ? "You" : "Tax offices"} can do it online. The answers stay in your browser, and you don't need to give an email. ${
          TAX_ONLY ? "Or call" : "For any other office, call"
        } and we'll go through it with you.`,
      },
    ],
  },
];

export const allQuestions: QA[] = groups.flatMap((g) => g.items).map(({ q, a }) => ({ q, a }));

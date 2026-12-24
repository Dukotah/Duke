import type { Metadata } from "next";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CallToAction,
  CompliancePage,
  PageHeader,
  PlainList,
  PriceTable,
  QuestionList,
  ResponsibilityNote,
  Section,
  SubSection,
  TextLink,
  styles,
} from "@/components/compliance";
import { CHECK_URL, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { GAP_VISIT_MAX_OPEN, ONE_TIME_RANGE, allPrices } from "@/content/compliance/prices";
import { HEALTH, MORTGAGE, OFFICE_KINDS } from "@/content/compliance/open";
import type { QA } from "@/content/compliance/questions";
import { SOURCES } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";

const URL = `${SITE_URL}/pricing`;
const TITLE = "Prices for Security Plans and Setup | Copper Bay Tech";
const DESCRIPTION =
  `Posted prices for small ${OFFICE_KINDS} offices, what each one includes and leaves out, when you don't need us, and how to do it yourself for free.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Copper Bay Tech",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const included = [
  {
    name: "Setup",
    gets: [
      "A visit, or a screen share, to learn how your office works",
      "The written plan, for your office",
      "The settings it calls for, turned on with you",
      "Staff training and signed sheets",
      "Dated proof for each item, and a list of what's still open",
    ],
    not: [
      "Software, equipment and paid accounts. If you need any, we tell you the cost first",
      "Sorting through years of old files",
      "Checks after the job is done. That's Upkeep",
    ],
  },
  {
    name: "Gap Visit",
    gets: [
      `Up to ${GAP_VISIT_MAX_OPEN} open items, worked through with you`,
      "Dated proof for each one we close",
      "Your plan updated to match",
    ],
    not: ["Writing a plan from scratch", "Software, equipment and paid accounts"],
  },
  {
    name: "Upkeep",
    gets: [
      "A check every month, with a dated record",
      "A test of your backup every third month",
      "A yearly review of the plan, and yearly staff training",
    ],
    not: [
      "Watching your systems around the clock",
      "Day-to-day computer help",
      "New projects. Those get their own price in writing",
    ],
  },
];

const dontNeedUs = [
  "Your plan is written and current, and the office does what it says.",
  "Your IT person will write it and keep it up.",
  "You work alone and don't mind paperwork. Try the free guides first.",
  `You have ${GAP_VISIT_MAX_OPEN} or fewer things left to do, and you know how to do them.`,
  "You need someone on call day and night, or you have many locations. You need a bigger firm than us.",
  "You want to know if you've met the law. That's a question for an attorney.",
];

const freeGuides = [
  {
    name: "Tax offices",
    body: (
      <>
        <TextLink href={SOURCES.irsTemplate.href}>IRS Publication 5708</TextLink> is a sample plan you can fill in. Our{" "}
        <TextLink href={CHECK_URL}>free check</TextLink> shows what to fix first. It also compares our price with the
        cost of your own time, and sometimes the answer is to do it yourself.
      </>
    ),
  },
  MORTGAGE && {
    name: "Mortgage offices",
    body: (
      <>
        <TextLink href={SOURCES.ftcGuide.href}>The FTC&apos;s guide to the Safeguards Rule</TextLink> goes through what
        the rule asks for, part by part.
      </>
    ),
  },
  HEALTH && {
    name: "Dental, therapy and chiropractic offices",
    body: (
      <>
        The{" "}
        <TextLink href="https://healthit.gov/privacy-security/security-risk-assessment-tool/">
          Security Risk Assessment Tool
        </TextLink>{" "}
        from HealthIT.gov walks small and medium offices through the risk part. It doesn&apos;t write your policies, and
        it may not find every risk.
      </>
    ),
  },
].filter((g) => g !== false);

const questions: QA[] = [
  {
    q: "Who counts as a person in the office?",
    a: "Everyone who works there, counting you. Include part-time and seasonal help.",
  },
  {
    q: "What do you charge if we have more than 10 people?",
    a: "We'd need to see the office first. Then you get a price in writing, and you can say no.",
  },
  {
    q: "Could the price go up after you start?",
    a: "You get the exact price in writing before we start. If we find something that isn't covered by it, we stop and give you a price for that part first.",
  },
  {
    q: "Do we have to buy Upkeep?",
    a: "No. The plan and the records are yours, and you can do the monthly checks and the yearly review yourself.",
  },
  ...(HEALTH
    ? [{
        q: "Why is there no Upkeep price for health offices?",
        a: "We haven't set one yet. Ask, and you'll have it in writing before you decide.",
      }]
    : []),
];

export default function PricingPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({
          name: "Security plans and setup for small offices",
          description: DESCRIPTION,
          url: URL,
          areaServed: "California",
          offer: ONE_TIME_RANGE,
        }),
        faqSchema(questions),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Pricing" }]),
      ]}
    >
      <PageHeader
        title="What it costs, and when you can skip us"
        lead="The price depends on how many people work in your office and how much is left to do. You get it in writing before any work starts."
        actions={<ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>}
      />

      <Section id="prices" title="Prices">
        <PriceTable rows={allPrices} caption="Prices for Setup, Gap Visit and Upkeep" />
      </Section>

      <Section title="What's in each price" lead="An open item is something your office should have in place and doesn't yet.">
        <div className="divide-y divide-hairline border-y border-hairline">
          {included.map((s) => (
            <section key={s.name} className="py-7">
              <h3 className="font-[family-name:var(--font-body)] text-2xl font-medium text-white">{s.name}</h3>
              <div className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-2">
                <div>
                  <h4 className="mb-2.5 font-semibold text-white">Includes</h4>
                  <PlainList items={s.gets} />
                </div>
                <div>
                  <h4 className="mb-2.5 font-semibold text-white">Leaves out</h4>
                  <PlainList items={s.not} />
                </div>
              </div>
            </section>
          ))}
        </div>
        <p className={styles.BODY}>
          <TextLink href="/sample-plan">See a sample</TextLink> of the plan, the open items and a monthly record.
        </p>
      </Section>

      <Section tint title="When you don't need us">
        <PlainList items={dontNeedUs} />
        <SubSection title="Doing it yourself for free">
          <dl className="divide-y divide-hairline border-y border-hairline">
            {freeGuides.map((g) => (
              <div key={g.name} className="grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[13rem_minmax(0,1fr)]">
                <dt className="font-semibold text-white">{g.name}</dt>
                <dd className={styles.BODY}>{g.body}</dd>
              </div>
            ))}
          </dl>
        </SubSection>
      </Section>

      <Section title="Questions about price">
        <QuestionList items={questions} />
        <ResponsibilityNote kind="all" />
      </Section>

      <CallToAction
        check="phone"
        title="Find out which price is yours"
        body="Call and we'll go through plain questions about your office. You'll know what's open and what it would cost, and you can stop there. Please don't tell us any passwords, or anything about a client or patient."
      />
    </CompliancePage>
  );
}

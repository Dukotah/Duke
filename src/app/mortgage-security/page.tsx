import type { Metadata } from "next";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CallToAction,
  CompliancePage,
  FactTable,
  NamedList,
  PageHeader,
  PlainList,
  PriceTable,
  QuestionList,
  ResponsibilityNote,
  RuleList,
  Section,
  SourcesLine,
  Steps,
  SubSection,
  TextLink,
  styles,
} from "@/components/compliance";
import { BOOKING_URL, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { ONE_TIME_RANGE, officePrices } from "@/content/compliance/prices";
import { SOURCES, cfr } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";
import { canSkip, faqs, firstSteps, licenses, loanFile, weSetUp, wholeFirm } from "./content";

const URL = `${SITE_URL}/mortgage-security`;
const TITLE = "Security Programs for Mortgage Brokers | Copper Bay Tech";
const DESCRIPTION =
  "The FTC Safeguards Rule names mortgage brokers. See what it asks at each step of a loan file, how to count to 5,000, and what a small firm can skip.";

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

export default function MortgageSecurityPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({
          name: "Written security programs and setup for small mortgage brokers",
          description: DESCRIPTION,
          url: URL,
          areaServed: "California",
          offer: ONE_TIME_RANGE,
        }),
        faqSchema(faqs),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Security for mortgage brokers" }]),
      ]}
    >
      <PageHeader
        title="Protect the loan file from application to disposal"
        lead="The FTC Safeguards Rule names mortgage brokers. It asks for a written security program, whatever the size of the firm. Here is what that means for a small brokerage, and which parts you may be able to skip."
        actions={
          <>
            <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
            <ButtonLink href={BOOKING_URL} look="second">Book a call</ButtonLink>
          </>
        }
      />

      <Section
        title="What the rule asks, one loan at a time"
        lead={
          <p>
            A loan file holds tax returns, bank statements, Social Security numbers and a credit report. Follow one
            through your firm. <TextLink href={SOURCES.safeguardsRule.href}>The rule</TextLink>{" "}
            has something to say at each point, on paper or on a computer.
          </p>
        }
      >
        <RuleList items={loanFile} />
      </Section>

      <Section title="What it asks of the whole firm">
        <RuleList items={wholeFirm} />
      </Section>

      <Section
        tint
        title="Fewer than 5,000 people?"
        lead={
          <p>
            If you hold information on fewer than 5,000 consumers,{" "}
            <TextLink href={cfr(16, "314.6")}>four parts of the rule don&apos;t apply</TextLink>. The written program
            still does.
          </p>
        }
      >
        <PlainList items={canSkip} />
        <SubSection title="Count applicants too">
          <p className={styles.BODY}>
            Count people, not loans. Include past borrowers whose files you still have. The rule doesn&apos;t spell out
            how to count applicants who never closed, so the safe course is to count them. If you&apos;re near 5,000,
            ask an attorney before you skip anything.
          </p>
        </SubSection>
      </Section>

      <Section
        title="Your state license matters too"
        lead="Look at who issued it. California splits mortgage brokers between two departments."
      >
        <FactTable caption="State licenses" head={["License from", "What to know"]} rows={licenses} />
      </Section>

      <Section tint title="What to do first" lead="Four things you can do without us.">
        <Steps items={firstSteps} />
        <SubSection title="The free official guide">
          <p className={styles.BODY}>
            Read{" "}
            <TextLink href={SOURCES.ftcGuide.href}>the FTC&apos;s plain guide to the Safeguards Rule</TextLink>. It goes
            through the rule part by part. You may also come across the IRS sample plan. It&apos;s
            written for tax offices, so don&apos;t fill it in as if it were yours.
          </p>
        </SubSection>
      </Section>

      <Section title="What we set up">
        <NamedList items={weSetUp} />
        <p className={styles.BODY}>
          If we could see borrower files while we work, your contract with us has to say how we protect them. The rule
          asks that of any outside company you use, and we&apos;re one.
        </p>
      </Section>

      <Section id="prices" tint title="Prices" lead="Count the broker, loan officers, processors and assistants who work for your firm.">
        <PriceTable rows={officePrices} caption="Prices for mortgage brokers" />
        <ResponsibilityNote kind="mortgage" />
      </Section>

      <Section title="Questions brokers ask">
        <QuestionList items={faqs} />
        <SourcesLine
          read="December 22 and 23, 2026"
          sources={[SOURCES.safeguardsRule, SOURCES.ftcGuide, SOURCES.caBrokerRecords, SOURCES.caBreachLaw, SOURCES.dfpiStatement]}
        />
      </Section>

      <CallToAction
        check="phone"
        title="See what your firm has in place"
        body="Call and we'll go through plain questions about your logins, borrower documents, vendors and written program. It's free, and you keep the list. Please don't tell us any passwords or anything about a borrower."
      />
    </CompliancePage>
  );
}

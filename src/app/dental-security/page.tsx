import type { Metadata } from "next";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/components/JsonLd";
import {
  AgreementNote,
  ButtonLink,
  CallToAction,
  CompliancePage,
  FactTable,
  NamedList,
  PageHeader,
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
import { ONE_TIME_RANGE, healthPrices } from "@/content/compliance/prices";
import { HEALTH_SOURCES_READ, SOURCES } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";
import { companies, faqs, firstSteps, places, rules, weSetUp } from "./content";

const URL = `${SITE_URL}/dental-security`;
const TITLE = "Computer Security for Small Dental Offices | Copper Bay Tech";
const DESCRIPTION =
  "Where patient records sit in a dental office, which outside companies need a signed agreement, what HIPAA asks for, and what to do first. Posted prices.";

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

export default function DentalSecurityPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({
          name: "Security plans and setup for small dental offices",
          description: DESCRIPTION,
          url: URL,
          areaServed: "California",
          offer: ONE_TIME_RANGE,
        }),
        faqSchema(faqs),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Security for dental offices" }]),
      ]}
    >
      <PageHeader
        title="Keep charts, x-rays and backups safe in a small dental office"
        lead="Patient records aren't only in your charting software. They're on the x-ray computer, in the backup and in the text reminders. Here is how to find them all, what HIPAA asks you to do, and what to fix first."
        actions={
          <>
            <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
            <ButtonLink href={BOOKING_URL} look="second">Book a call</ButtonLink>
          </>
        }
      />

      <Section
        title="Six places to look"
        lead="Walk through the office with a notepad. What you write down is the start of the risk list HIPAA asks for."
      >
        <NamedList items={places} />
      </Section>

      <Section
        tint
        title="Which companies need a signed agreement"
        lead="HIPAA calls it a business associate agreement. It's a written contract that says how an outside company protects your patient information. You need one before the company gets any."
      >
        <FactTable caption="Outside companies and agreements" head={["Company", "Agreement needed?"]} rows={companies} />
      </Section>

      <Section
        title="What HIPAA asks for"
        lead={
          <>
            <p>
              The <TextLink href={SOURCES.hipaaSecurityRule.href}>HIPAA Security Rule</TextLink> covers a dental office
              that sends claims to health plans or checks coverage electronically, or has a billing service do it. If yours does neither,
              the free <TextLink href={SOURCES.coveredTool.href}>{SOURCES.coveredTool.label}</TextLink>{" "}
              can help you
              find out where you stand. California&apos;s own{" "}
              <TextLink href={SOURCES.caMedicalPrivacy.href}>medical privacy law</TextLink> covers licensed dentists
              however they bill.
            </p>
            <p>These are the parts that take the most work in a small office. They aren&apos;t the whole rule.</p>
          </>
        }
      >
        <RuleList items={rules} />
      </Section>

      <Section tint title="What to do first" lead="You can do all four of these without us.">
        <Steps items={firstSteps} />
        <SubSection title="Then use the free official tool">
          <p className={styles.BODY}>
            The federal health department has a free{" "}
            <TextLink href={SOURCES.riskTool.href}>{SOURCES.riskTool.label}</TextLink>{" "}
            for small and medium offices. It asks about your office step by step and helps you write down your risks.
            It runs on Windows, or as an Excel workbook. Have your list from step 1 beside you. The tool&apos;s own page
            says you don&apos;t have to use it, and that using it doesn&apos;t prove you&apos;ve met the law.
          </p>
        </SubSection>
      </Section>

      <Section title="What we set up" lead="If you'd rather not do it alone, we do it with you. Anything that isn't finished goes in the plan as “not yet,” with a date.">
        <NamedList items={weSetUp} />
        <SubSection title="Before we touch a computer">
          <div className="space-y-4">
            <AgreementNote people="patient" />
            <p className={styles.BODY}>You type your own passwords. We don&apos;t need to know them.</p>
          </div>
        </SubSection>
      </Section>

      <Section id="prices" tint title="Prices" lead="Count everyone who works in the office, the dentist included.">
        <PriceTable rows={healthPrices} caption="Prices for dental offices" />
        <ResponsibilityNote kind="health" />
      </Section>

      <Section title="Questions dental offices ask">
        <QuestionList items={faqs} />
        <SourcesLine
          read={HEALTH_SOURCES_READ}
          sources={[SOURCES.hipaaWho, SOURCES.hipaaSecurityRule, SOURCES.hhsRiskGuide, SOURCES.hhsVendors, SOURCES.riskTool]}
        />
      </Section>

      <CallToAction
        check="phone"
        title="Go through it with us by phone, free"
        body="We ask plain questions about your logins, x-ray computers, backups and agreements. You keep the list of what's in place and what isn't yet. Please don't tell us any passwords or anything about a patient."
      />
    </CompliancePage>
  );
}

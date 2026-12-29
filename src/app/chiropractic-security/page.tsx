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
import { ONE_TIME_RANGE, healthPrices } from "@/content/compliance/prices";
import { HEALTH_SOURCES_READ, SOURCES } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";
import { faqs, firstSteps, keepingRecords, payment, rules, visit, weSetUp } from "./content";

const URL = `${SITE_URL}/chiropractic-security`;
const TITLE = "Computer Security for Chiropractic Offices | Copper Bay Tech";
const DESCRIPTION =
  "Shared front desk computers, x-rays and years of old records. When HIPAA covers a chiropractic office, when it may not, and what to fix first.";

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

export default function ChiropracticSecurityPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({
          name: "Security plans and setup for small chiropractic offices",
          description: DESCRIPTION,
          url: URL,
          areaServed: "California",
          offer: ONE_TIME_RANGE,
        }),
        faqSchema(faqs),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Security for chiropractic offices" }]),
      ]}
    >
      <PageHeader
        title="One front desk computer, several people, years of patient records"
        lead="That's where security gets hard in a small chiropractic office. Here is what to look at, when HIPAA covers you and when it may not, and what to fix first."
        actions={
          <>
            <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
            <ButtonLink href={BOOKING_URL} look="second">Book a call</ButtonLink>
          </>
        }
      />

      <Section
        title="Follow one patient through your office"
        lead="Think of a patient you saw this week. At each point, their information lands somewhere new."
      >
        <NamedList items={visit} />
      </Section>

      <Section
        tint
        title="How you get paid matters"
        lead="HIPAA doesn't cover every chiropractor. It depends on whether you do insurance business with health plans electronically."
      >
        <FactTable caption="How you get paid and whether HIPAA covers you" head={["How you get paid", "What it means"]} rows={payment} />
        <p className={styles.BODY}>
          Outside HIPAA, you still have duties. California&apos;s{" "}
          <TextLink href={SOURCES.caMedicalWho.href}>medical privacy law</TextLink>{" "}
          covers licensed chiropractors, whether patients pay cash or use insurance.
        </p>
      </Section>

      <Section
        title="If HIPAA covers you"
        lead={
          <p>
            The <TextLink href={SOURCES.hipaaSecurityRule.href}>Security Rule</TextLink>{" "}
            is about patient information on computers. We picked out the parts that matter most where people share
            computers. There&apos;s more in the full rule.
          </p>
        }
      >
        <RuleList items={rules} />
      </Section>

      <Section
        tint
        title="Five years of old records"
        lead={
          <p>
            California chiropractors must keep patient records for{" "}
            <TextLink href={SOURCES.caChiroBoard.href}>five years after the last treatment</TextLink>, unless another
            law requires longer (section 318 of the state board&apos;s rules). Your plan should answer:
          </p>
        }
      >
        <PlainList items={keepingRecords} />
      </Section>

      <Section title="What to do first" lead="None of this needs us, and most of it is free.">
        <Steps items={firstSteps} />
        <SubSection title="For the written risk list">
          <p className={styles.BODY}>
            Use the free <TextLink href={SOURCES.riskTool.href}>{SOURCES.riskTool.label}</TextLink>{" "}
            from the federal health department. It&apos;s made for small and medium offices, and comes as a Windows app
            or an Excel workbook. It may not catch every risk, so add what you saw when you followed your patient
            through the office.
          </p>
        </SubSection>
      </Section>

      <Section title="What we can take off your hands">
        <NamedList items={weSetUp} />
        <AgreementNote people="patient" />
      </Section>

      <Section id="prices" tint title="Prices" lead="The price goes by how many people work in the office, part-time help included.">
        <PriceTable rows={healthPrices} caption="Prices for chiropractic offices" />
        <ResponsibilityNote kind="health" />
      </Section>

      <Section title="Questions chiropractors ask">
        <QuestionList items={faqs} />
        <SourcesLine
          read={HEALTH_SOURCES_READ}
          sources={[SOURCES.hipaaWho, SOURCES.hipaaSecurityRule, SOURCES.hhsBilling, SOURCES.caMedicalWho, SOURCES.caChiroBoard]}
        />
      </Section>

      <CallToAction
        check="phone"
        title="Not sure where your office stands?"
        body="Call and we'll go through it together, free. We ask about the front desk, the x-ray computer, your backup and your logins. You keep the list. Please leave out passwords and anything about a patient."
      />
    </CompliancePage>
  );
}

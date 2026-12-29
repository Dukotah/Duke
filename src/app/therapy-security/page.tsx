import type { Metadata } from "next";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/components/JsonLd";
import {
  AgreementNote,
  ButtonLink,
  CallToAction,
  CompliancePage,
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
import { coveredIf, faqs, firstSteps, ifCovered, maybeNotIf, therapyOnly, weSetUp } from "./content";

const URL = `${SITE_URL}/therapy-security`;
const TITLE = "Computer Security for Therapy Practices | Copper Bay Tech";
const DESCRIPTION =
  "Does HIPAA cover your therapy practice? How to check, what to do about session notes and video visits, and the first fixes for a solo or small practice.";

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

export default function TherapySecurityPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({
          name: "Security plans and setup for small therapy practices",
          description: DESCRIPTION,
          url: URL,
          areaServed: "California",
          offer: ONE_TIME_RANGE,
        }),
        faqSchema(faqs),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Security for therapy practices" }]),
      ]}
    >
      <PageHeader
        title="Keep session notes private on the laptop and phone you work from"
        lead="A small therapy practice can run on one laptop, one phone and a few online accounts. Here is how to find out if HIPAA covers you, what to protect first, and how much of it you can do yourself."
        actions={
          <>
            <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
            <ButtonLink href={BOOKING_URL} look="second">Book a call</ButtonLink>
          </>
        }
        note="With a client? Book a time instead, and we'll call you then."
      />

      <Section
        title="First, does HIPAA cover you?"
        lead={
          <p>
            Not every therapist is covered. It depends on whether you do{" "}
            <TextLink href={SOURCES.hipaaWho.href}>certain insurance business</TextLink>{" "}
            electronically. Using email, online booking or electronic notes{" "}
            <TextLink href={SOURCES.hhsWho.href}>doesn&apos;t decide it</TextLink>.
          </p>
        }
      >
        <div className="grid gap-10 md:grid-cols-2">
          <SubSection title="It covers you if any of these is done electronically">
            <PlainList items={coveredIf} />
          </SubSection>
          <SubSection title="It may not cover you if all of these are true">
            <PlainList items={maybeNotIf} />
          </SubSection>
        </div>
        <p className={styles.BODY}>
          So some cash-only practices may fall outside HIPAA. Check before you count on it. The government has a free{" "}
          <TextLink href={SOURCES.coveredTool.href}>{SOURCES.coveredTool.label}</TextLink>, and an attorney can tell
          you for sure.
        </p>
        <p className={styles.BODY}>
          Being outside HIPAA doesn&apos;t mean there are no privacy rules. California has its own{" "}
          <TextLink href={SOURCES.caMedicalPrivacy.href}>medical privacy law</TextLink>. It covers licensed providers,
          therapists included, and it doesn&apos;t depend on how you bill.
        </p>
      </Section>

      <Section tint title="What's different about therapy" lead="Four things to settle that a dentist or a tax office doesn't have to think about in the same way.">
        <RuleList items={therapyOnly} />
      </Section>

      <Section
        title="Start with the laptop and the phone"
        lead="These help whether or not HIPAA covers you. You can do them without us."
      >
        <Steps items={firstSteps} />
      </Section>

      <Section
        tint
        title="If HIPAA covers you"
        lead={
          <p>
            A solo practice doesn&apos;t get a pass. The rule does let you{" "}
            <TextLink href={SOURCES.hipaaSize.href}>weigh your size, your costs and your risks</TextLink>{" "}
            when you choose how to do things. These are the main parts, not all of it.
          </p>
        }
      >
        <RuleList items={ifCovered} />
        <SubSection title="A free tool for the risk part">
          <p className={styles.BODY}>
            The federal health department&apos;s{" "}
            <TextLink href={SOURCES.riskTool.href}>{SOURCES.riskTool.label}</TextLink>{" "}
            walks you through the questions. The app is for Windows and keeps your answers on your own computer. If you
            work on a Mac, look at the Excel version. It covers the risks. You still write your own policies.
          </p>
        </SubSection>
      </Section>

      <Section title="What we do, if you want help">
        <NamedList items={weSetUp} />
        <p className={styles.BODY}>
          We don&apos;t need to know who your clients are.
        </p>
        <AgreementNote people="client" />
      </Section>

      <Section id="prices" tint title="Prices" lead="A solo practice is the “1 to 3 people” price. If you only have a few things left to fix, ask about a Gap Visit.">
        <PriceTable rows={healthPrices} caption="Prices for therapy practices" />
        <ResponsibilityNote kind="health" />
      </Section>

      <Section title="Questions therapists ask">
        <QuestionList items={faqs} />
        <SourcesLine
          read={HEALTH_SOURCES_READ}
          sources={[SOURCES.hipaaWho, SOURCES.hipaaSecurityRule, SOURCES.hhsPhoneVideo, SOURCES.caMedicalWho, SOURCES.caTelehealth, SOURCES.caTherapyBoard]}
        />
      </Section>

      <CallToAction
        check="phone"
        title="Talk it through between sessions"
        body="It's free. We ask plain questions about your laptop, phone, accounts and video service. You keep the list of what's in place and what isn't yet. Please don't tell us any passwords or anything about a client."
      />
    </CompliancePage>
  );
}

import type { Metadata } from "next";
import { breadcrumbSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CallToAction,
  CompliancePage,
  NamedList,
  PageHeader,
  PlainList,
  ResponsibilityNote,
  Section,
  SourcesLine,
  Steps,
  SubSection,
  TextLink,
  styles,
} from "@/components/compliance";
import { BOOKING_URL, PHONE, PHONE_HREF, VISIT_AREA } from "@/content/compliance/contact";
import { HEALTH } from "@/content/compliance/open";
import { stages } from "@/content/compliance/services";
import { ALL_SOURCES_READ, SOURCES, cfr } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";

const URL = `${SITE_URL}/process`;
const TITLE = "How a Security Setup Goes | Copper Bay Tech";
const DESCRIPTION =
  "What happens from the first call to handover: intake, visit, setup, proof. Plus what to have ready at your office, and what we'll never ask you to send.";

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

const haveReady = [
  "Any security plan or policies you already have",
  "A list of everyone who works there, including seasonal and part-time help",
  "A list of the computers, phones and equipment used for work",
  `A list of the software and outside companies that handle client ${HEALTH ? "or patient " : ""}information`,
  "Someone who can sign in to your main accounts and change settings, with the phone that gets the login codes",
];

const afterwards = [
  { name: "When someone leaves", body: "Shut off their logins that day." },
  { name: "When someone starts", body: "Train them before they get a login." },
  { name: "When you buy something", body: "Add the new computer, phone or program to the plan." },
  { name: "Once a year", body: "Read the plan and fix what's no longer true. The timing is our advice, and the IRS sample plan suggests the same." },
];

export default function ProcessPage() {
  return (
    <CompliancePage schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "How it works" }])]}>
      <PageHeader
        title="How the work goes, from first call to handover"
        lead="Five stages. You know the price before the visit, you type your own passwords, and everything we make stays with you."
        actions={<ButtonLink href={BOOKING_URL}>Book a call</ButtonLink>}
        note={<>Or call <TextLink href={PHONE_HREF}>{PHONE}</TextLink>. The first call is free.</>}
      />

      <Section title="The five stages">
        <Steps items={stages} />
        <p className={styles.BODY}>{VISIT_AREA} The stages are the same either way.</p>
      </Section>

      <Section
        tint
        title="What to have ready"
        lead="Rough lists are fine. If you don't have one, we'll make it together at the visit."
      >
        <PlainList items={haveReady} />
        <SubSection title="Keep these at the office">
          <p className={styles.BODY}>
            Please don&apos;t email us the lists, or any passwords, login codes, or client or patient files. We&apos;ll
            never ask you to. If a message that seems to be from us does, don&apos;t answer it. Call us at the number you
            already have.
          </p>
        </SubSection>
      </Section>

      {HEALTH && <Section title="If you're a health office">
        <p className={styles.BODY}>
          If HIPAA covers you, it calls for a written contract with outside companies that handle patient information for
          you (<TextLink href={cfr(45, "164.308")}>45 CFR 164.308(b)</TextLink>). That can include us, so ask us about it
          before you book a visit. Our questions are never about a patient. When we&apos;re there, please close patient
          records before we sit down at a screen.
        </p>
      </Section>}

      <Section
        title="After handover"
        lead={
          <>
            The plan stays true only if the office keeps it that way. This part is yours. On Upkeep, we check it with you
            each month. <TextLink href="/sample-plan">See what the records look like</TextLink>.
          </>
        }
      >
        <NamedList items={afterwards} />
        <ResponsibilityNote kind="all" />
        <SourcesLine read={ALL_SOURCES_READ} sources={[SOURCES.irsTemplate, ...(HEALTH ? [SOURCES.hipaaRisk] : [])]} />
      </Section>

      <CallToAction check="phone" title="Start with the free call" />
    </CompliancePage>
  );
}

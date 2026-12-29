import type { Metadata } from "next";
import { breadcrumbSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CallToAction,
  CompliancePage,
  NamedList,
  OfficeList,
  PageHeader,
  ResponsibilityNote,
  Section,
  SourcesLine,
  SubSection,
  TextLink,
  styles,
} from "@/components/compliance";
import { BOOKING_URL, PHONE, PHONE_HREF, VISIT_AREA } from "@/content/compliance/contact";
import { HEALTH, MORTGAGE, OFFICE_NAMES, TAX_ONLY, listOpen } from "@/content/compliance/open";
import { offices } from "@/content/compliance/offices";
import { HEALTH_SOURCES_READ, SOURCES } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";

const URL = `${SITE_URL}/industries`;
const TITLE = `Who We Help: ${TAX_ONLY ? "Small Tax" : listOpen("Tax", HEALTH && "Health", MORTGAGE && "Mortgage")} Offices | Copper Bay Tech`;
const DESCRIPTION =
  `We write security plans and set them up for small ${OFFICE_NAMES} offices. ${
    TAX_ONLY ? "What the rule asks for" : "Find your office, your rule"
  }, and when you don't need us.`;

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

const officeListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Offices Copper Bay Tech helps",
  itemListElement: offices.map((o, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: o.name,
    url: `${SITE_URL}${o.href}`,
  })),
};

const notForYou = [
  {
    name: "Your plan is done",
    body: "It's written, it's current, and the office does what it says. Look it over once a year and when something changes.",
  },
  {
    name: "Your IT person will do it",
    body: "If they'll write the plan and keep it up, let them. It helps to have one person on it.",
  },
  {
    name: "You need someone there every day",
    body: "Copper Bay Tech is one person. An office with many locations, or one that needs daily help at the desk, needs a bigger firm.",
  },
  {
    name: "You want a legal answer",
    body: "We can't tell you whether a law covers you. An attorney can.",
  },
];

export default function WhoWeHelpPage() {
  return (
    <CompliancePage
      schema={[officeListSchema, breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Who we help" }])]}
    >
      <PageHeader
        title="Who we help"
        lead={`Small ${TAX_ONLY ? "tax offices, about 1 to 10 people" : "offices, about 1 to 10 people, that keep other people's private information"}. We write the security plan with you and set up what's in it.`}
        actions={
          <>
            <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
            <ButtonLink href={BOOKING_URL} look="second">Book a call</ButtonLink>
          </>
        }
      />

      <Section
        title={TAX_ONLY ? "What we'd go through" : "Find your office"}
        lead={
          TAX_ONLY
            ? "The tax page covers what the rule asks for, what we set up and what it costs."
            : "Each page covers how that kind of office works, what its rule asks for, and what to do first."
        }
      >
        <OfficeList items={offices} />
      </Section>

      <Section tint title={HEALTH ? "Two different rules" : "The rule behind it"}>
        <SubSection title={TAX_ONLY ? "The FTC Safeguards Rule" : `${listOpen("Tax", MORTGAGE && "mortgage")}: the FTC Safeguards Rule`}>
          <p className={styles.BODY}>
            It names <TextLink href={SOURCES.safeguardsWho.href}>{listOpen("tax preparers", MORTGAGE && "mortgage brokers")}</TextLink>{" "}
            and covers them at any size. It asks for a written plan and lists what goes in it. Offices with
            information on fewer than 5,000 consumers can skip four parts.
          </p>
        </SubSection>
        {HEALTH && <SubSection title="Dental, therapy and chiropractic: the HIPAA Security Rule">
          <p className={styles.BODY}>
            It covers offices that do{" "}
            <TextLink href={SOURCES.hipaaWho.href}>certain insurance business electronically</TextLink>, such as sending
            claims or checking coverage. Some cash-only offices may fall outside it and should check. California&apos;s{" "}
            <TextLink href={SOURCES.caMedicalPrivacy.href}>medical privacy law</TextLink>{" "}
            can apply either way.
          </p>
        </SubSection>}
        <ResponsibilityNote kind="all" />
        <SourcesLine
          read={HEALTH_SOURCES_READ}
          sources={[
            SOURCES.safeguardsRule,
            ...(HEALTH ? [SOURCES.hipaaWho, SOURCES.hipaaSecurityRule, SOURCES.caMedicalPrivacy] : [SOURCES.safeguardsWho]),
          ]}
        />
      </Section>

      <Section title="When you don't need us" lead="If one of these is you, we'll say so on the phone.">
        <NamedList items={notForYou} />
        <SubSection title={TAX_ONLY ? "Not a tax office?" : "Not on the list?"}>
          <p className={styles.BODY}>
            Call and ask. If your office keeps private records and we&apos;re not the right fit, we&apos;ll tell you.{" "}
            {VISIT_AREA}
          </p>
        </SubSection>
      </Section>

      <CallToAction check="phone" />
    </CompliancePage>
  );
}

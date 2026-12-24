import { breadcrumbSchema, serviceSchema } from "@/components/JsonLd";
import {
  ButtonLink, CallToAction, CompliancePage, OfficeList, PageHeader, Prose, Section, Steps, TextLink,
} from "@/components/compliance";
import { HOURS, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { offices } from "@/content/compliance/offices";
import { OFFICE_KINDS } from "@/content/compliance/open";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { ONE_TIME_RANGE } from "@/content/compliance/prices";
import { SITE_URL } from "@/config/site";

const PATH = "/santa-rosa";
const DESCRIPTION =
  `Copper Bay Tech is based in Santa Rosa. We visit small ${OFFICE_KINDS} offices here to write their security plan and set up what's in it.`;

export const metadata = pageMetadata({ path: PATH, title: "Office Security Plans in Santa Rosa | Copper Bay Tech", description: DESCRIPTION });

const visit = [
  { title: "Before we come", body: "We agree on a day and send a short list of what to have ready: who works there, the computers and phones you use, and the companies that hold your files. Rough lists are fine." },
  { title: "At your office", body: "We go through how the office works, look at where private files are kept, and agree on what to do first. Someone who can sign in to your main accounts should be there." },
  { title: "Before we go", body: "You know what's in place, what isn't yet, and who is doing what next." },
];

export default function SantaRosaPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({
          name: "Security plans for small offices in Santa Rosa",
          description: DESCRIPTION,
          url: `${SITE_URL}${PATH}`,
          areaServed: "Santa Rosa, California",
          offer: ONE_TIME_RANGE,
        }),
        breadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Where we visit", url: `${SITE_URL}/locations` },
          { name: "Santa Rosa" },
        ]),
      ]}
    >
      <PageHeader
        title="Security plans for small offices in Santa Rosa"
        lead="We're based here. We come to your office, write the security plan with you, and set up what's in it at the desks where your staff work."
        actions={
          <>
            <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
            <ButtonLink href="/schedule" look="second">Book a call</ButtonLink>
          </>
        }
        note={`${HOURS}. We come to you. There's no walk-in office.`}
      />
      <Section title="What a first visit is like">
        <Steps items={visit} />
      </Section>
      <Section tint title="Offices we help">
        <OfficeList items={offices} />
      </Section>
      <Section title="Outside Santa Rosa">
        <Prose>
          <p>
            We visit the rest of Sonoma County and Marin too. <TextLink href="/locations">See where we visit</TextLink>.
          </p>
        </Prose>
      </Section>
      <CallToAction check="phone" />
    </CompliancePage>
  );
}

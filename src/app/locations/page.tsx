import { breadcrumbSchema } from "@/components/JsonLd";
import {
  ButtonLink, CallToAction, CompliancePage, NamedList, PageHeader, PlainList, Prose, Section, SubSection, TextLink,
} from "@/components/compliance";
import { PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SITE_URL } from "@/config/site";

export const metadata = pageMetadata({
  path: "/locations",
  title: "Where We Visit: Sonoma and Marin | Copper Bay Tech",
  description: "We visit small offices anywhere in Sonoma and Marin counties, and work by screen share with offices in the rest of California.",
});

const sonoma =
  "Santa Rosa, Petaluma, Rohnert Park, Cotati, Sebastopol, Windsor, Healdsburg, Cloverdale, Sonoma, Glen Ellen, Guerneville, Bodega Bay and the places between.";
const marin = "Novato, San Rafael and the rest of the county.";

const inPerson = [
  "Walk through the office and list every computer, phone and drive that holds private files",
  "See where paper files are kept and who can reach them",
  "Turn on encryption and the second login step at each desk, with the person who uses it",
  "Train the staff together and collect the sign-offs",
];

const byScreen = [
  "Go through the questions and write the plan with you",
  "Change settings in email, storage and other online accounts while you share your screen",
  "Train the staff over a video call",
  "Talk you through the parts only you can see, like where paper files are kept",
];

export default function LocationsPage() {
  return (
    <CompliancePage schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Where we visit" }])]}>
      <PageHeader
        title="Where we visit"
        lead="We come to offices anywhere in Sonoma and Marin counties. For the rest of California, we work with you over a call and a shared screen. We don't have a walk-in office."
        actions={
          <>
            <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
            <ButtonLink href="/schedule" look="second">Book a call</ButtonLink>
          </>
        }
      />
      <Section title="By visit">
        <NamedList items={[{ name: "Sonoma County", body: sonoma }, { name: "Marin County", body: marin }]} />
        <Prose>
          <p>
            Copper Bay Tech is based in <TextLink href="/santa-rosa">Santa Rosa</TextLink>. Not sure if you&apos;re in
            range? Call and ask.
          </p>
        </Prose>
      </Section>
      <Section title="What changes if we can't visit" lead="You get the same written plan and records. You do more of the hands-on part, while we talk you through it.">
        <div className="grid gap-10 md:grid-cols-2">
          <SubSection title="On a visit, we">
            <PlainList items={inPerson} />
          </SubSection>
          <SubSection title="By screen share, we">
            <PlainList items={byScreen} />
          </SubSection>
        </div>
        <Prose>
          <p>
            Before you share a screen, close anything with a client or patient on it. You stay at the keyboard, and you
            type any password yourself.
          </p>
        </Prose>
      </Section>
      <CallToAction check="phone" />
    </CompliancePage>
  );
}

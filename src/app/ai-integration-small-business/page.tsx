import { breadcrumbSchema, serviceSchema } from "@/components/JsonLd";
import { SITE_URL } from "@/config/site";
import { ButtonLink, CallToAction, CompliancePage, NamedList, PageHeader, Section, Steps, TextLink } from "@/components/compliance";
import { BOOKING_URL } from "@/content/compliance/contact";
import { HEALTH } from "@/content/compliance/open";
import { GENERAL_IMAGE, pageMetadata } from "@/content/compliance/pageMetadata";

const PATH = "/ai-integration-small-business";
const DESCRIPTION =
  "We connect the programs you already use, so the job someone does by hand each week mostly does itself. One small step at a time.";

export const metadata = pageMetadata({
  path: PATH,
  image: GENERAL_IMAGE,
  title: "Automation for Small Businesses | Copper Bay Tech",
  description: DESCRIPTION,
});

const jobs = [
  { name: "Typing it twice", body: "Moving a name, a date or an order from one program to another without retyping it." },
  { name: "Reminders and follow-ups", body: "The email or text someone sends by hand, sent on time by itself." },
  { name: "The weekly report", body: "Numbers pulled together for you, ready when you sit down." },
  { name: "Calls and messages", body: "A tool that answers simple questions, takes a message and passes it to you." },
  { name: "First drafts", body: "Replies and quotes drafted for you. A person reads each one before it goes out." },
];

const steps = [
  { title: "Show us", body: "We watch how the job gets done now, and count how long it takes." },
  { title: "Fix the slowest part", body: "Just one part, with a price in writing first. The old way keeps working while we test." },
  { title: "See if it helped", body: "If it saved time, we do the next part. If it didn't, we change it or stop." },
];

const limits = [
  { name: "It makes mistakes", body: "Any AI tool can be wrong and sound sure. Keep a person in charge of anything that matters." },
  { name: "Private files need care", body: `Don't put client ${HEALTH ? "or patient " : ""}information into a tool until you've checked its contract and the rule for your office.` },
];

export default function AiPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({ name: "Automation for small businesses", description: DESCRIPTION, url: `${SITE_URL}${PATH}`, areaServed: "Sonoma County, California" }),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Automation" }]),
      ]}
    >
      <PageHeader
        title="Get rid of the job nobody wants to do"
        lead={
          <>
            Somebody in your business copies, retypes or chases the same thing every week. Tell us which job it is. We
            connect the programs you already use, so it mostly does itself.
          </>
        }
        actions={<ButtonLink href={BOOKING_URL}>Tell us about the job</ButtonLink>}
      />
      <Section title="What it could be">
        <NamedList items={jobs} />
      </Section>
      <Section title="How we do it">
        <Steps items={steps} />
      </Section>
      <Section tint title="Before you use an AI tool" lead="Some of these jobs use one. Many don't need it.">
        <NamedList items={limits} />
        <p className="max-w-[65ch] leading-relaxed text-zinc-300">
          We wrote a guide for <TextLink href="/blog/ai-for-professional-services-sonoma-county">tax offices</TextLink>
          {HEALTH && <>{" "}and one for <TextLink href="/blog/ai-for-healthcare-practices-sonoma-county">health offices</TextLink></>}.
        </p>
      </Section>
      <CallToAction check="phone" title="Talk it through" body="Call, or book a time. The first call is free, and any work is priced in writing first." />
    </CompliancePage>
  );
}

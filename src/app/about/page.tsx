import Image from "next/image";
import { breadcrumbSchema } from "@/components/JsonLd";
import {
  ButtonLink, CallToAction, CompliancePage, NamedList, PageHeader, PlainList, Prose, Section, TextLink,
} from "@/components/compliance";
import { HOME_BASE, HOURS, OWNER, PHONE, PHONE_HREF, REPLY_TIME, VISIT_AREA } from "@/content/compliance/contact";
import { OFFICE_KINDS } from "@/content/compliance/open";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { wontDo } from "@/content/compliance/services";
import { BUSINESS_NAME, PHONE_E164, SITE_URL, SOCIAL } from "@/config/site";

const PATH = "/about";
const DESCRIPTION =
  "Copper Bay Tech is one person, Duke Hutcheon, in Santa Rosa, California. What he does, how he works, and what he will never ask you for.";

export const metadata = pageMetadata({ path: PATH, title: "About Duke Hutcheon | Copper Bay Tech", description: DESCRIPTION });

const facts = [
  { name: "Who", body: `${OWNER}. He owns the business and does all the work.` },
  { name: "Based in", body: `${HOME_BASE}. There's no walk-in office. ${VISIT_AREA}` },
  { name: "Hours", body: `${HOURS}. If he's with another office, leave a message and he'll get back to you ${REPLY_TIME}.` },
  { name: "Also does", body: "IT and website work for current clients. New work is security plans and setup." },
];

const ways = [
  { name: "The price comes first", body: "You get it in writing before any work starts." },
  { name: "He works beside you", body: "He asks how your office runs, and writes that down. When a login is needed, you or your staff type it." },
  { name: "“Not yet” is an answer", body: "If something isn't in place, the plan says so and gives a date. It never says a thing is done when it isn't." },
  { name: "You keep everything", body: "The plan, the lists and the records stay with your office. If you stop working with us, you still have them." },
  { name: "He'll say if you don't need him", body: "If you have a plan and your office follows it, or you can finish it yourself for less, he'll tell you." },
];

const neverAsk = [
  "Your passwords, or the codes sent to your phone",
  "A client's or patient's name, file or tax return, on a call or by email",
  "A way into your computer on a first call. Work on your computers is agreed in writing first",
];

const withIt = [
  { name: "They keep doing", body: "The day-to-day: computers, updates, the network, and help when something breaks." },
  { name: "We do", body: "The written plan, the staff training, and the dated record that each item is in place." },
  { name: "We agree together", body: "Who turns on what, and who checks it later." },
];

export default function AboutPage() {
  return (
    <CompliancePage
      schema={[
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Copper Bay Tech",
          url: `${SITE_URL}${PATH}`,
          description: DESCRIPTION,
          mainEntity: {
            "@type": "Person",
            name: OWNER,
            jobTitle: "Owner",
            worksFor: { "@type": "LocalBusiness", "@id": `${SITE_URL}/#business`, name: BUSINESS_NAME, telephone: PHONE_E164 },
            ...(SOCIAL.linkedin ? { sameAs: [SOCIAL.linkedin] } : {}),
          },
        },
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "About" }]),
      ]}
    >
      <PageHeader
        title="Copper Bay Tech is one person, Duke Hutcheon"
        lead={`Duke writes security plans with small ${OFFICE_KINDS} offices, then helps set up what's in them. When this site says “we,” it means him. The person you talk to is the person who does the work.`}
        actions={
          <>
            <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
            <ButtonLink href="/schedule" look="second">Book a call</ButtonLink>
          </>
        }
        aside={
          <Image
            src="/team/duke.webp"
            alt="Duke Hutcheon"
            width={640}
            height={640}
            priority
            sizes="(min-width: 1024px) 22rem, 16rem"
            className="aspect-square w-64 rounded-md object-cover lg:w-[22rem] lg:justify-self-end"
          />
        }
      />
      <Section title="The basics">
        <NamedList items={facts} />
      </Section>
      <Section title="How he works">
        <NamedList items={ways} />
      </Section>
      <Section
        tint
        title="What he'll never ask you for"
        lead="You're being asked to trust someone with how your office works. These hold from the first call to the last."
      >
        <PlainList items={neverAsk} />
        <Prose>
          <p>
            If a call or email from &ldquo;Copper Bay Tech&rdquo; asks for any of these, don&apos;t answer it. Call{" "}
            <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink> and tell us.{" "}
            <TextLink href="/security">How we protect what you do tell us</TextLink>.
          </p>
        </Prose>
      </Section>
      <Section
        title="If you have an IT person"
        lead="Keep them. We'd like to talk to them early, with your okay. Here is one way to split the work."
      >
        <NamedList items={withIt} />
      </Section>
      <Section title="What we don't do">
        <NamedList items={wontDo.filter((w) => w.name !== "Ask for your passwords")} />
      </Section>
      <Section title="Check who we are">
        <Prose>
          <p>
            Please do. Look up Copper Bay Tech yourself and call the number you find, not one from a message.{" "}
            {SOCIAL.linkedin && (
              <>Duke is also on <TextLink href={SOCIAL.linkedin}>LinkedIn</TextLink>. </>
            )}
            Copper Bay Tech is a private business. It isn&apos;t part of the IRS, the FTC or any other agency, and none of them sent us.
          </p>
        </Prose>
      </Section>
      <CallToAction check="phone" />
    </CompliancePage>
  );
}

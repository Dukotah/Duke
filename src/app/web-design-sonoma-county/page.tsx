import type { Metadata } from "next";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CallToAction,
  CompliancePage,
  NamedList,
  PageHeader,
  PlainList,
  QuestionList,
  Section,
  TextLink,
} from "@/components/compliance";
import { BOOKING_URL, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import type { QA } from "@/content/compliance/questions";
import { SITE_URL } from "@/config/site";

const URL = `${SITE_URL}/web-design-sonoma-county`;
const TITLE = "Websites for Small Businesses in Sonoma County | Copper Bay Tech";
const DESCRIPTION =
  "A clear small website for your business, or the one you have fixed, cleaned up and put in your name. Based in Santa Rosa. Quoted in writing.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Copper Bay Tech",
    images: [{ url: "/og/general.png", width: 1200, height: 630 }],
  },
};

const jobs = [
  {
    name: "Build a small new site",
    body: "A few clear pages: what you do, who you are, where you are and how to reach you. It works on a phone.",
  },
  {
    name: "Fix the contact form",
    body: "A plain contact form is for a name and a phone number. We take out questions that invite private details, and send people somewhere safer for files.",
  },
  {
    name: "Sort out who owns what",
    body: "We find out who can log in to your website, your domain name and your hosting. They should be in your business's name, with old helpers removed.",
  },
  {
    name: "Clean up an old site",
    body: "Remove add-ons nobody uses, update the rest, and make sure every page loads over a secure connection.",
  },
];

const leavesOut = [
  "Search ranking, ads and social media",
  "Online stores and custom software",
  "Photos, logos and the cost of hosting or a domain name",
];

const questions: QA[] = [
  {
    q: "What does it cost?",
    a: "It depends on the site, so we look at yours first. You get one price in writing before any work starts, and you can say no.",
  },
  {
    q: "Do we need a whole new site?",
    a: "Maybe not. If the one you have only needs a few fixes, we'll say so. That usually costs less.",
  },
  {
    q: "You already look after our site. What changes?",
    a: "This page doesn't change your agreement. Call or email the way you do now.",
  },
];

export default function WebsiteHelpPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({ name: "Websites for small businesses", description: DESCRIPTION, url: URL, areaServed: "California" }),
        faqSchema(questions),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Websites" }]),
      ]}
    >
      <PageHeader
        title="A website that does its job"
        lead={
          <>
            People should find out what you do, where you are and how to reach you in a few seconds, on a phone. We
            build small sites that do that, and fix the ones that don&apos;t.
          </>
        }
        actions={<ButtonLink href={BOOKING_URL}>Ask for a quote</ButtonLink>}
        note={<>Or call <TextLink href={PHONE_HREF}>{PHONE}</TextLink>.</>}
      />

      <Section title="What we can do">
        <NamedList items={jobs} />
      </Section>

      <Section tint title="What we leave out" lead="These aren't part of the job.">
        <PlainList items={leavesOut} />
      </Section>

      <Section title="Questions">
        <QuestionList items={questions} />
      </Section>

      <CallToAction
        check="phone"
        title="Tell us what's wrong with your site"
        body="Call, or book a time. We'll look at the site with you and tell you if it's worth paying to fix."
      />
    </CompliancePage>
  );
}

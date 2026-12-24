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
const TITLE = "Website Help for Small Offices | Copper Bay Tech";
const DESCRIPTION =
  "Website help as an add-on to our security work: safer contact forms, logins and domain names sorted out, or a small new site. Quoted in writing.";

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

const jobs = [
  {
    name: "Fix the contact form",
    body: "A plain contact form is for a name and a phone number. We take out questions that invite private details, and send people to your portal for files.",
  },
  {
    name: "Sort out who owns what",
    body: "We find out who can log in to your website, your domain name and your hosting. They should be in your office's name, with old helpers removed.",
  },
  {
    name: "Clean up an old site",
    body: "Remove add-ons nobody uses, update the rest, and make sure every page loads over a secure connection.",
  },
  {
    name: "Build a small new one",
    body: "A few clear pages: what you do, who you are, where you are and how to reach you. It works on a phone.",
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
    q: "Do we need a new website to have a security plan?",
    a: "No. Most of the plan is about logins, computers, files and people. If your site only shows your hours and phone number, it may just need a line in the plan.",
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
        serviceSchema({ name: "Website help for small offices", description: DESCRIPTION, url: URL, areaServed: "California" }),
        faqSchema(questions),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Website help" }]),
      ]}
    >
      <PageHeader
        title="Website help, when your office needs it"
        lead={
          <>
            Our main work is <TextLink href="/services">security plans and setup</TextLink>. Your website is sometimes
            part of that, so we fix or rebuild small sites for offices we already work with. Each one is quoted.
          </>
        }
        actions={<ButtonLink href={BOOKING_URL}>Ask for a quote</ButtonLink>}
        note={<>Or call <TextLink href={PHONE_HREF}>{PHONE}</TextLink>.</>}
      />

      <Section title="What we can do">
        <NamedList items={jobs} />
      </Section>

      <Section tint title="What we leave out" lead="These aren't part of website help.">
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

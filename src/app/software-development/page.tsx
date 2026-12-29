import type { Metadata } from "next";
import { ButtonLink, CallToAction, CompliancePage, NamedList, PageHeader, Section, TextLink } from "@/components/compliance";
import { BOOKING_URL } from "@/content/compliance/contact";
import { unlistedMetadata } from "@/content/compliance/pageMetadata";

// Reachable by its address only. Not in the menu or sitemap, and kept out of search.
export const metadata: Metadata = unlistedMetadata({
  path: "/software-development",
  title: "Small Software Jobs | Copper Bay Tech",
  description: "Ask us about a small internal tool, a form, or a link between two programs. Quoted in writing first.",
});

const jobs = [
  { name: "A small internal tool", body: "One place for a job your office now does in a spreadsheet." },
  { name: "A link between two programs", body: "So nobody has to type the same thing twice." },
  { name: "A form or a simple portal", body: "For information you collect again and again." },
];

const howItGoes = [
  { name: "We talk first", body: "You tell us how the work gets done now. If a program you can buy would do it, we'll say so." },
  { name: "You get one price in writing", body: "It says what the first version does, what it costs and when you'd have it. You can say no." },
  { name: "It's yours", body: "The code and the accounts are in your name, so you can take them to someone else." },
];

export default function SoftwarePage() {
  return (
    <CompliancePage>
      <PageHeader
        title="Small software jobs"
        lead={
          <>
            Our main work is <TextLink href="/services">security plans and setup</TextLink>{" "}
            for small offices. If you have a small software job in mind, ask. We&apos;ll tell you if it&apos;s one we can take on.
          </>
        }
        actions={<ButtonLink href={BOOKING_URL}>Ask about a job</ButtonLink>}
      />
      <Section title="What it could be">
        <NamedList items={jobs} />
      </Section>
      <Section tint title="How it goes">
        <NamedList items={howItGoes} />
      </Section>
      <CallToAction check="phone" title="Tell us what you need" body="Call, or book a time. The first call is free." />
    </CompliancePage>
  );
}

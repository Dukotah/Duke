import type { Metadata } from "next";
import { ButtonLink, CallToAction, CompliancePage, NamedList, PageHeader, Section, TextLink } from "@/components/compliance";
import { BOOKING_URL } from "@/content/compliance/contact";
import { HEALTH } from "@/content/compliance/open";
import { unlistedMetadata } from "@/content/compliance/pageMetadata";

// Reachable by its address only. Not in the menu or sitemap, and kept out of search.
export const metadata: Metadata = unlistedMetadata({
  path: "/ai-integration-small-business",
  title: "Help With AI Tools | Copper Bay Tech",
  description: "Ask us about setting up an AI tool for calls, messages or drafts, and what to keep out of it.",
});

const jobs = [
  { name: "Calls and messages", body: "A tool that answers simple questions, takes a message and passes it to you." },
  { name: "First drafts", body: "Replies and quotes drafted for you. A person reads each one before it goes out." },
  { name: "Copying between programs", body: "Moving a name or a date from one program to another without retyping it." },
];

const limits = [
  { name: "It makes mistakes", body: "Any AI tool can be wrong and sound sure. Keep a person in charge of anything that matters." },
  { name: "Private files need care", body: `Don't put client ${HEALTH ? "or patient " : ""}information into a tool until you've checked its contract and the rule for your office.` },
];

export default function AiPage() {
  return (
    <CompliancePage>
      <PageHeader
        title="Help with AI tools"
        lead={
          <>
            Our main work is <TextLink href="/services">security plans and setup</TextLink>{" "}
            for small offices. If you&apos;re thinking about an AI tool, ask. We&apos;ll tell you if it&apos;s a job we can take on.
          </>
        }
        actions={<ButtonLink href={BOOKING_URL}>Ask about a tool</ButtonLink>}
      />
      <Section title="What it could be">
        <NamedList items={jobs} />
      </Section>
      <Section tint title="Before you use one">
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

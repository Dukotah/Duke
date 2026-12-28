import { breadcrumbSchema } from "@/components/JsonLd";
import { ButtonLink, CallToAction, CompliancePage, PageHeader, PlainList, Section, TextLink } from "@/components/compliance";
import { BUILDER_URL, CHECK_URL, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { TAX_ONLY } from "@/content/compliance/open";
import { SITE_URL } from "@/config/site";

// The title and description are in ./layout.tsx.

const checkFacts = [
  "15 questions about logins, laptops, backups, training and your written plan",
  "A list of what's in place, what to fix first and what a small office can skip",
  "Your answers stay in your browser, and you don't need to give an email",
];

export default function ToolsPage() {
  return (
    <CompliancePage schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Free tools" }])]}>
      <PageHeader
        title="Free tools for your office"
        lead="Four tools you can use without signing up. Start with the security check, or go straight to writing your plan. The other two are handy when something looks odd."
      />
      <Section
        title="Security check for tax offices"
        lead="See where your written security plan stands, in plain questions."
      >
        <PlainList items={checkFacts} />
        <ButtonLink href={CHECK_URL}>Start the free check</ButtonLink>
        <p className="max-w-[65ch] leading-relaxed text-zinc-300">
          {TAX_ONLY ? "Rather do it by phone? Call" : "Not a tax office? The questions online are about the tax rule. Call"}{" "}
          <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink>{" "}
          and we&apos;ll go through {TAX_ONLY ? "the questions with you" : "ones that fit your office"}, also free.
        </p>
      </Section>
      <Section
        title="Security plan builder for tax offices"
        lead="Tap through three short screens and leave with your own draft written plan as a Word file, plus a dated list of what isn't done yet."
      >
        <p><TextLink href={BUILDER_URL} className="text-lg font-semibold">Write your plan</TextLink></p>
      </Section>
      <Section
        title="Email header reader"
        lead="Someone in the office got a strange email? Paste its headers to see where it came from and whether it passed the usual checks."
      >
        <p><TextLink href="/tools/email-headers" className="text-lg font-semibold">Read an email&apos;s headers</TextLink></p>
      </Section>
      <Section
        title="Password check"
        lead="See how strong a password is and whether it shows up in known leaks. The password stays in your browser."
      >
        <p><TextLink href="/tools/password" className="text-lg font-semibold">Test a password</TextLink></p>
      </Section>
      <Section title="Looking for an older tool?">
        <p className="max-w-[65ch] leading-relaxed text-zinc-300">
          The website audit, website comparison, IT health check and calculators are gone. We work on office security now,
          and these four tools fit that better.
        </p>
      </Section>
      <CallToAction
        check="phone"
        title="Rather talk it through?"
      />
    </CompliancePage>
  );
}

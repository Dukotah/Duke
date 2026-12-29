import { breadcrumbSchema } from "@/components/JsonLd";
import { ButtonLink, CallToAction, CompliancePage, PageHeader, PlainList, Section, TextLink } from "@/components/compliance";
import { BUILDER_URL, CHECK_URL, COUNT_URL, LETTER_URL, PHONE, PHONE_HREF, SETUP_URL } from "@/content/compliance/contact";
import { TAX_ONLY } from "@/content/compliance/open";
import { SITE_URL } from "@/config/site";

// The title and description are in ./layout.tsx.

const planFacts = [
  "Tap what your office has. If you aren't sure, skip it and it goes on your list",
  "Add a staff sign-off sheet, a vendor letter and a check log, ready to print",
  "Your answers stay in your browser, and you don't need to give an email",
];

const checkFacts = [
  "15 questions about logins, laptops, backups, training and your written plan",
  "A list of what's in place, what to fix first and what a small office can skip",
  "Your answers stay in your browser, and you don't need to give an email",
];

const small = [
  { href: SETUP_URL, name: "Which settings should I turn on?", body: "Pick your tax software, email and computer. Get the steps, in order, with links to the makers' own pages." },
  { href: COUNT_URL, name: "Do I have fewer than 5,000 clients?", body: "Who counts under the FTC rule, and which four parts become optional." },
  { href: LETTER_URL, name: "What do I ask the companies we use?", body: "A letter asking how they protect client information. Copy it or download it." },
];

export default function ToolsPage() {
  return (
    <CompliancePage schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Free tools" }])]}>
      <PageHeader
        title="Free tools for your office"
        lead="Seven tools you can use without signing up. Write your plan, or take the security check first to see where you stand. The small ones each answer one question."
      />
      <Section
        title="Security plan builder for tax offices"
        lead="Tap through three short screens and leave with your own draft written plan as a Word file, plus a dated list of what isn't done yet."
      >
        <PlainList items={planFacts} />
        <ButtonLink href={BUILDER_URL}>Write your plan, free</ButtonLink>
      </Section>
      <Section
        title="Security check for tax offices"
        lead="See where your written security plan stands, in plain questions."
      >
        <PlainList items={checkFacts} />
        <ButtonLink href={CHECK_URL} look="second">Start the free check</ButtonLink>
        <p className="max-w-[65ch] leading-relaxed text-zinc-300">
          {TAX_ONLY ? "Rather do it by phone? Call" : "Not a tax office? The questions online are about the tax rule. Call"}{" "}
          <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink>{" "}
          and we&apos;ll go through {TAX_ONLY ? "the questions with you" : "ones that fit your office"}, also free.
        </p>
      </Section>
      <Section
        title="Three quick ones for tax offices"
        lead="Each answers one question, and can carry your answer into the plan builder."
      >
        <dl className="divide-y divide-hairline border-y border-hairline">
          {small.map((t) => (
            <div key={t.href} className="py-4">
              <dt><TextLink href={t.href} className="text-lg font-semibold">{t.name}</TextLink></dt>
              <dd className="mt-1 max-w-[65ch] leading-relaxed text-zinc-300">{t.body}</dd>
            </div>
          ))}
        </dl>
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
          and these tools fit that better.
        </p>
      </Section>
      <CallToAction
        check="phone"
        title="Rather talk it through?"
      />
    </CompliancePage>
  );
}

import type { Metadata } from "next";
import { serviceSchema, faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CallToAction,
  CompliancePage,
  KeepList,
  JumpLinks,
  PageHeader,
  PlainList,
  PriceCards,
  QuestionList,
  ResponsibilityNote,
  RuleList,
  Section,
  SourcesLine,
  SubSection,
  TextLink,
} from "@/components/compliance";
import { BOOKING_URL, BUILDER_URL, CHECK_URL } from "@/content/compliance/contact";
import { ONE_TIME_RANGE, officePrices } from "@/content/compliance/prices";
import { keeps, services } from "@/content/compliance/services";
import { SOURCES, cfr } from "@/content/compliance/sources";
import { guideBySlug } from "@/app/blog/_guides/library";
import { G } from "@/app/blog/_guides/sources";
import { SITE_URL } from "@/config/site";
import { faqs, optionalUnder5000, requirements, templateCovers, templateLeavesOut } from "./content";

const URL = `${SITE_URL}/tax-security`;
const TITLE = "Security Plans for Small Tax Offices | Copper Bay Tech";
const DESCRIPTION =
  "What the FTC rule asks of a small tax office, what you can skip under 5,000 consumers, and what the free IRS template covers. Plain words, posted prices.";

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

const goDeeper = [
  "wisp-example-one-person-tax-office",
  "under-5000-clients-ftc-safeguards",
  "do-you-need-a-wisp-to-renew-your-ptin",
  "mfa-for-tax-preparers-which-logins",
  "tax-office-data-breach-who-to-tell",
];

/** "314.4(b), (c)(2)" links to section 314.4. */
const sectionOf = (cite: string) => cfr(16, cite.split("(")[0]);

export default function TaxSecurityPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({
          name: "Security plans for small tax offices",
          description: DESCRIPTION,
          url: URL,
          areaServed: "California",
          offer: ONE_TIME_RANGE,
        }),
        faqSchema(faqs),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Security for tax offices" }]),
      ]}
    >
      <PageHeader
        title="The security plan your tax office needs, in plain words"
        lead="If your business prepares tax returns, a federal rule says you need a written security plan. Here is what it asks for, what a small office can skip, and how to do it yourself for free. If you'd rather hand it off, our prices are below."
        actions={
          <>
            <ButtonLink href={BUILDER_URL}>Write your plan, free</ButtonLink>
            <ButtonLink href={CHECK_URL} look="second">Start the free check</ButtonLink>
          </>
        }
        note={<>Rather hand it off? <TextLink href={BOOKING_URL}>Book a call</TextLink>.</>}
      />

      <JumpLinks
        items={[
          { id: "rule", label: "What the rule asks for" },
          { id: "skip", label: "What you can skip" },
          { id: "template", label: "The free IRS template" },
          { id: "prices", label: "Prices" },
          { id: "questions", label: "Common questions" },
        ]}
      />

      <Section
        id="rule"
        title="What the rule asks for"
        lead={
          <>
            <p>
              It&apos;s called the <TextLink href={SOURCES.safeguardsRule.href}>FTC Safeguards Rule</TextLink>. It
              covers paid tax preparers at any size, and it counts paper files as well as computer files. These parts
              apply to every covered office.
            </p>
            <p>The numbers point to the section of the rule, so you can check us.</p>
          </>
        }
      >
        <RuleList items={requirements.map((r) => ({ ...r, href: sectionOf(r.cite) }))} />
        <p className="max-w-[65ch] leading-relaxed text-zinc-300">
          California has its own breach law, with its own deadlines and no 500-person minimum for telling the people
          affected. <TextLink href={SOURCES.caBreachLaw.href}>Read Civil Code 1798.82</TextLink>.
        </p>
      </Section>

      <Section
        tint
        id="skip"
        title="What you can skip under 5,000 consumers"
        lead="If you hold information on fewer than 5,000 consumers, four parts are optional under the FTC rule. Everything above still applies, including the written plan."
      >
        <RuleList
          items={optionalUnder5000.map((o) => ({ title: o.skip, body: o.still, cite: o.cite, href: sectionOf(o.cite) }))}
        />
        <SubSection title="How to count">
          <p className="max-w-[65ch] leading-relaxed text-zinc-300">
            Count people, not returns. Include past clients whose files you still have. Exactly 5,000 is over the line.
            If you&apos;re close, or unsure how to count spouses, dependents or business clients, ask an attorney before
            you skip anything. Your insurer, your contracts or state law may also ask for more than the FTC does.
          </p>
        </SubSection>
      </Section>

      <Section
        id="template"
        title="Start with the free IRS template"
        lead={
          <>
            <TextLink href={SOURCES.irsTemplate.href}>IRS Publication 5708</TextLink>{" "}
            is a sample plan written for small tax practices. Fill it in, take out anything that isn&apos;t true of your
            office, and you have a real start.
          </>
        }
      >
        <div className="grid gap-10 md:grid-cols-2">
          <SubSection title="What it covers">
            <PlainList items={templateCovers} />
          </SubSection>
          <SubSection title="What it leaves to you">
            <PlainList items={templateLeavesOut} />
          </SubSection>
        </div>
      </Section>

      <Section
        id="prices"
        tint
        wide
        title="What Copper Bay does, and what it costs"
        lead="We help small offices make the plan true. That means writing it, then setting up the logins, encryption, training and records it describes."
      >
        <PriceCards rows={officePrices} services={services} />
      </Section>

      <Section title="Go deeper" lead="Guides on the parts people ask about most.">
        <ul className="divide-y divide-hairline border-y border-hairline">
          {goDeeper.map((slug) => (
            <li key={slug} className="py-4">
              <TextLink href={`/blog/${slug}`} className="font-semibold">{guideBySlug(slug).title}</TextLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="What you keep">
        <KeepList items={keeps} />
      </Section>

      <Section id="questions" title="Common questions">
        <QuestionList items={faqs} />
        <ResponsibilityNote kind="tax" />
        <SourcesLine
          sources={[SOURCES.safeguardsRule, SOURCES.ftcGuide, SOURCES.irsTemplate, SOURCES.formW12, G.irs1345]}
        />
      </Section>

      <CallToAction check="online" />
    </CompliancePage>
  );
}

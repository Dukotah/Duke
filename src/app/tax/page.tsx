import Image from "next/image";
import ChatWidget from "@/components/ChatWidget";
import Contact from "@/components/Contact";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CompliancePage,
  FactStrip,
  KeepList,
  OfficeList,
  PageHeader,
  PlainList,
  PlanSheet,
  PriceCards,
  QuestionFold,
  ResponsibilityNote,
  Section,
  SourceList,
  SourcesLine,
  StepsAcross,
  SubSection,
  TextLink,
} from "@/components/compliance";
import { BUILDER_URL, CHECK_URL, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { HEALTH, OFFICE_KINDS, OFFICE_NAMES, TAX_ONLY } from "@/content/compliance/open";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { offices } from "@/content/compliance/offices";
import { ONE_TIME_RANGE, PRICES, allPrices, dollars } from "@/content/compliance/prices";
import { sharedQuestions } from "@/content/compliance/questions";
import { planCovers, services, setupIncludes, stages, wontDo } from "@/content/compliance/services";
import { ALL_SOURCES_READ, SOURCES } from "@/content/compliance/sources";
import GuideCards from "@/app/blog/_guides/GuideCards";
import { startWith } from "@/app/blog/_guides/library";
import { SITE_URL } from "@/config/site";

// The security plan side of the business. This was the home page until the site
// went back to general tech help. Its tools and guides keep their own addresses.
const PATH = "/tax";
const DESCRIPTION = `We write your office's security plan with you, then set up what's in it. For small ${OFFICE_NAMES} offices in Sonoma and Marin.`;

export const metadata = pageMetadata({
  path: PATH,
  title: `Written Security Plans (WISPs) for Small ${TAX_ONLY ? "Tax " : ""}Offices | Copper Bay Tech`,
  description: DESCRIPTION,
});

const questions = [
  sharedQuestions.ownSelf,
  sharedQuestions.itPerson,
  sharedQuestions.responsible,
  sharedQuestions.where,
  sharedQuestions.realBusiness,
];

const facts = [
  { name: "Free plan builder", body: "Three short screens, no email needed" },
  { name: "One-time setup", body: `${dollars(PRICES.setupSmall)} for 1 to 3 people` },
  { name: "Visits", body: "Sonoma and Marin, or by screen share" },
  { name: "You hear back", body: "Within one business day" },
];

/** One row for each rule, for the offices that are open. */
const rules = ([["tax", "Tax"], ["mortgage", "Mortgage"], ["dental", "Dental, therapy and chiropractic"]] as const).flatMap(
  ([id, name]) => offices.filter((o) => o.id === id).map((o) => ({ name, rule: o.rule, sources: o.sources })),
);

export default function TaxHome() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({ name: "Written security plans and setup", description: DESCRIPTION, url: `${SITE_URL}${PATH}`, areaServed: "California", offer: ONE_TIME_RANGE }),
        faqSchema(questions),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Security plans" }]),
      ]}
      after={<ChatWidget />}
    >
      <PageHeader
        title={TAX_ONLY ? "Written security plans (WISPs) for small tax offices" : `Written security plans for small ${OFFICE_KINDS} offices`}
        lead="We write the plan with you, then set up what's in it: logins, encrypted laptops, backups and staff training. You keep the plan and the records that show it's done."
        actions={
          <>
            <ButtonLink href={BUILDER_URL}>Write your plan, free</ButtonLink>
            <ButtonLink href={CHECK_URL} look="second">Start the free check</ButtonLink>
          </>
        }
        note={
          TAX_ONLY
            ? <>The builder gives you a draft as a Word file. The check is 15 plain questions. Neither asks for an email. Rather talk? Call <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink>, also free.</>
            : "The online check is written for tax offices. For any other office, call and we'll go through the questions with you, also free."
        }
        aside={<PlanSheet />}
      />

      <FactStrip items={facts} />

      <Section
        title={TAX_ONLY ? "Does this apply to you?" : "Who we help"}
        lead={
          TAX_ONLY
            ? undefined
            : "Offices of about 1 to 10 people that hold other people's private information. Pick yours to see what the rules ask for and what we'd go through with you."
        }
      >
        {TAX_ONLY ? (
          rules.map((r) => (
            <div key={r.name} className="space-y-5">
              <p className="max-w-[34ch] font-[family-name:var(--font-body)] text-2xl leading-snug text-white sm:text-[1.75rem]">{r.rule}</p>
              <p className="max-w-[62ch] text-lg leading-relaxed text-zinc-300">
                That includes a one-person office. The IRS calls the plan a WISP, short for Written Information Security
                Plan. We work with offices of about 1 to 10 people.
              </p>
              <p className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                {offices.map((o) => (
                  <TextLink key={o.id} href={o.href} className="font-semibold">See what the rule asks for, and what you can skip</TextLink>
                ))}
                <span className="text-sm text-zinc-400">Source: <SourceList sources={r.sources} /></span>
              </p>
            </div>
          ))
        ) : (
          <>
            <OfficeList items={offices} />
            <SubSection title="Why a written plan">
              <div className="max-w-[65ch] space-y-3 leading-relaxed text-zinc-300">
                {rules.map((r) => (
                  <p key={r.name}>
                    <strong className="font-semibold text-white">{r.name}.</strong>{" "}
                    {r.rule} Source: <SourceList sources={r.sources} />.
                  </p>
                ))}
              </div>
            </SubSection>
          </>
        )}
      </Section>

      <Section
        tint
        wide
        title="We write the plan, then make it true"
        lead="A plan only helps if it matches your office. So we do both parts: the writing, and the work it describes."
      >
        <div className="grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline md:grid-cols-2">
          <div className="bg-ink-0 px-5 py-6 sm:px-8 sm:py-8">
            <SubSection title="The written plan says">
              <PlainList items={planCovers} />
            </SubSection>
          </div>
          <div className="bg-ink-0 px-5 py-6 sm:px-8 sm:py-8">
            <SubSection title="Then we set up">
              <PlainList items={setupIncludes} />
            </SubSection>
          </div>
        </div>
      </Section>

      <Section wide title="How it goes">
        <StepsAcross items={stages.map((s) => ({ title: s.title, body: s.short }))} />
        <p><TextLink href="/process">What each stage involves, and what to have ready</TextLink></p>
      </Section>

      <Section id="prices" tint wide title="Prices" lead="Posted here so you can decide before you call.">
        <PriceCards rows={allPrices} services={services} />
      </Section>

      <Section title="Who does the work">
        <div className="grid items-start gap-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-9">
          <Image
            src="/team/duke.webp"
            alt="Duke Hutcheon"
            width={320}
            height={320}
            className="h-32 w-32 rounded-md object-cover sm:h-44 sm:w-44"
          />
          <div className="space-y-4 text-lg leading-relaxed text-zinc-300">
            <p>
              Copper Bay Tech is one person, Duke Hutcheon, based in Santa Rosa. When this site says &ldquo;we,&rdquo; it
              means Duke. He does the visits, the writing and the setup himself, so the person you talk to is the person
              who does the work.
            </p>
            <p>
              It also means he can&apos;t always pick up right away. Leave a message and he&apos;ll get back to you within
              one business day. The firm also does <TextLink href="/">general tech help</TextLink> for small businesses.
            </p>
            <p><TextLink href="/about">More about Duke</TextLink></p>
          </div>
        </div>
        <SubSection title="What we don't do">
          <KeepList items={wontDo} />
        </SubSection>
      </Section>

      <Section tint wide title="Guides you can use without us" lead="Each one answers a question tax offices ask, with the rule linked beside it.">
        <GuideCards slugs={startWith} />
        <p><TextLink href="/blog">All guides</TextLink></p>
      </Section>

      <Section title="Questions">
        <QuestionFold items={questions} />
        <ResponsibilityNote kind="all" />
        <SourcesLine
          read={TAX_ONLY ? undefined : ALL_SOURCES_READ}
          sources={[
            SOURCES.safeguardsRule,
            SOURCES.safeguardsWho,
            ...(HEALTH ? [SOURCES.hipaaWho, SOURCES.hipaaRisk, SOURCES.hipaaWritten] : []),
          ]}
        />
      </Section>

      <Contact />
    </CompliancePage>
  );
}

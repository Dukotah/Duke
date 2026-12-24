import type { Metadata } from "next";
import ChatWidget from "@/components/ChatWidget";
import Contact from "@/components/Contact";
import {
  aggregateRatingSchema,
  faqSchema,
  localBusinessSchema,
  organizationSchema,
  websiteSchema,
} from "@/components/JsonLd";
import {
  ButtonLink,
  CompliancePage,
  NamedList,
  OfficeList,
  PageHeader,
  PlainList,
  PlanSheet,
  PriceTable,
  QuestionList,
  ResponsibilityNote,
  Section,
  SourceList,
  SourcesLine,
  Steps,
  SubSection,
  TextLink,
} from "@/components/compliance";
import { CHECK_URL, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { offices } from "@/content/compliance/offices";
import { allPrices } from "@/content/compliance/prices";
import { sharedQuestions } from "@/content/compliance/questions";
import { planCovers, services, setupIncludes, stages, wontDo } from "@/content/compliance/services";
import { ALL_SOURCES_READ, SOURCES } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";
import { aggregateRating } from "@/lib/reviews";

// Title, description and social image come from the site-wide metadata in layout.tsx.
export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

const questions = [
  sharedQuestions.ownSelf,
  sharedQuestions.itPerson,
  sharedQuestions.responsible,
  sharedQuestions.where,
  sharedQuestions.realBusiness,
];

const ruleFor = (id: string) => offices.find((o) => o.id === id)!;

export default function Home() {
  // Null until real, approved reviews exist (src/lib/reviews.ts).
  const rating = aggregateRating();
  return (
    <CompliancePage
      schema={[
        localBusinessSchema(),
        organizationSchema(),
        websiteSchema(),
        faqSchema(questions),
        ...(rating
          ? [aggregateRatingSchema({ ratingValue: rating.ratingValue, reviewCount: rating.reviewCount })]
          : []),
      ]}
      after={<ChatWidget />}
    >
      <PageHeader
        title="Written security plans for small tax, health and mortgage offices"
        lead="We write the plan with you, then set up what's in it: logins, encrypted laptops, backups and staff training. You keep the plan and the records that show it's done."
        actions={
          <>
            <ButtonLink href={CHECK_URL}>Start the free check</ButtonLink>
            <ButtonLink href={PHONE_HREF} look="second">Call {PHONE}</ButtonLink>
          </>
        }
        note="The online check is written for tax offices. For any other office, call and we'll go through the questions with you, also free."
        aside={<PlanSheet />}
      />

      <Section
        title="Who we help"
        lead="Offices of about 1 to 10 people that hold other people's private information. Pick yours to see what the rules ask for and what we'd go through with you."
      >
        <OfficeList items={offices} />
        <SubSection title="Why a written plan">
          <div className="max-w-[65ch] space-y-3 leading-relaxed text-zinc-300">
            {(["tax", "mortgage", "dental"] as const).map((id) => (
              <p key={id}>
                <strong className="font-semibold text-white">
                  {{ tax: "Tax", mortgage: "Mortgage", dental: "Dental, therapy and chiropractic" }[id]}.
                </strong>{" "}
                {ruleFor(id).rule} Source: <SourceList sources={ruleFor(id).sources} />.
              </p>
            ))}
          </div>
        </SubSection>
      </Section>

      <Section
        tint
        title="What the plan and setup include"
        lead="A plan only helps if it's true. So we do both parts: the writing, and the work it describes."
      >
        <div className="grid gap-10 md:grid-cols-2">
          <SubSection title="The written plan says">
            <PlainList items={planCovers} />
          </SubSection>
          <SubSection title="Then we set up">
            <PlainList items={setupIncludes} />
          </SubSection>
        </div>
      </Section>

      <Section title="Who does the work">
        <p className="max-w-[62ch] text-lg leading-relaxed text-zinc-300">
          Copper Bay Tech is one person, Duke Hutcheon, based in Santa Rosa. When this site says &ldquo;we,&rdquo; it
          means Duke. He does the visits, the writing and the setup himself, so the person you talk to is the person who
          does the work. It also means he can&apos;t always pick up right away. Leave a message and he&apos;ll get back
          to you within one business day. The firm also does IT and website work for its current clients.{" "}
          <TextLink href="/about">More about Duke</TextLink>.
        </p>
      </Section>

      <Section tint title="How it goes">
        <Steps items={stages.map((s) => ({ title: s.title, body: s.short }))} />
        <p><TextLink href="/process">What each stage involves, and what to have ready</TextLink></p>
      </Section>

      <Section id="prices" title="Prices">
        <PriceTable rows={allPrices} />
        <NamedList items={services} />
      </Section>

      <Section tint title="What we don't do">
        <NamedList items={wontDo} />
      </Section>

      <Section title="Questions">
        <QuestionList items={questions} />
        <ResponsibilityNote kind="all" />
        <SourcesLine
          read={ALL_SOURCES_READ}
          sources={[
            SOURCES.safeguardsRule,
            SOURCES.safeguardsWho,
            SOURCES.hipaaWho,
            SOURCES.hipaaRisk,
            SOURCES.hipaaWritten,
          ]}
        />
      </Section>

      <Contact />
    </CompliancePage>
  );
}

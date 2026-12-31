import Image from "next/image";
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
  ButtonRow,
  CompliancePage,
  FactStrip,
  PageHeader,
  PlainList,
  QuestionFold,
  Section,
  StepsAcross,
  TextLink,
  styles,
} from "@/components/compliance";
import { BOOKING_URL, BUILDER_URL, HOURS, PHONE, PHONE_HREF, TAX_URL } from "@/content/compliance/contact";
import { callAbout, facts, helpWith, homeQuestions, howItGoes } from "@/content/general";
import { SITE_URL } from "@/config/site";
import { aggregateRating } from "@/lib/reviews";
import type { Metadata } from "next";

// Title, description and social image come from the site-wide metadata in layout.tsx.
export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

export default function Home() {
  // Null until real, approved reviews exist (src/lib/reviews.ts).
  const rating = aggregateRating();
  return (
    <CompliancePage
      schema={[
        localBusinessSchema(),
        organizationSchema(),
        websiteSchema(),
        faqSchema(homeQuestions),
        ...(rating
          ? [aggregateRatingSchema({ ratingValue: rating.ratingValue, reviewCount: rating.reviewCount })]
          : []),
      ]}
      after={<ChatWidget />}
    >
      <PageHeader
        title="One local person for all your business tech"
        lead="Computers, Wi-Fi, email, your website, and the busywork that eats your day. Call when something breaks, or when it could just work better. We're in Santa Rosa, and we come to you."
        actions={
          <>
            <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
            <ButtonLink href={BOOKING_URL} look="second">Book a call</ButtonLink>
          </>
        }
        note={`For small businesses in Sonoma and Marin. ${HOURS}.`}
        aside={
          <div className="rounded-md border border-hairline bg-ink-1 px-6 py-7 sm:px-8">
            <h2 className={styles.H3}>Call about things like</h2>
            <div className="mt-5"><PlainList items={callAbout} /></div>
          </div>
        }
      />

      <FactStrip items={facts} />

      <Section title="What we help with" lead="One number to call for all of it, so you're not chasing four companies.">
        <dl className="divide-y divide-hairline border-y border-hairline">
          {helpWith.map((h) => (
            <div key={h.name} className="grid gap-x-8 gap-y-1.5 py-6 sm:grid-cols-[10rem_minmax(0,1fr)]">
              <dt className={styles.H3}>{h.name}</dt>
              <dd className={styles.BODY}>
                {h.body}
                <span className="mt-2 block"><TextLink href={h.href}>{h.link}</TextLink></span>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        tint
        title="Pick the job you hate most"
        lead={
          <>
            <p>
              Every business has one: the list that gets retyped, the reminder someone sends by hand, the report that
              takes all Friday. Start there.
            </p>
            <p>
              We watch how it&apos;s done now, fix the slowest part, and see if it helped. Then we do the next part.
              Small steps, so nothing you count on stops working.
            </p>
          </>
        }
      >
        <p className={styles.BODY}><TextLink href="/ai-integration-small-business">What we can take off your hands</TextLink></p>
      </Section>

      <Section wide title="How it goes">
        <StepsAcross items={howItGoes} />
      </Section>

      <Section tint title="Who does the work">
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
              means Duke. The person you talk to is the person who does the work.
            </p>
            <p>
              It also means he can&apos;t always pick up right away. Leave a message and he&apos;ll get back to you within
              one business day.
            </p>
            <p><TextLink href="/about">More about Duke</TextLink></p>
          </div>
        </div>
      </Section>

      <Section
        title="Run a tax office?"
        lead="Paid tax preparers need a written security plan, even one-person offices. Our free builder writes you a draft in three short screens, with no email needed. If you'd rather hand it off, we do that too."
      >
        <ButtonRow>
          <ButtonLink href={BUILDER_URL}>Write your plan, free</ButtonLink>
          <ButtonLink href={TAX_URL} look="second">Security plans for tax offices</ButtonLink>
        </ButtonRow>
      </Section>

      <Section tint title="Questions">
        <QuestionFold items={homeQuestions} />
      </Section>

      <Contact lead="Tell us what's broken, what's slow, or what you'd like to have. A sentence or two is plenty." />
    </CompliancePage>
  );
}

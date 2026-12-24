import type { Metadata } from "next";
import { breadcrumbSchema, serviceSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CallToAction,
  CompliancePage,
  KeepList,
  NamedList,
  PageHeader,
  PlainList,
  PlanSheet,
  ResponsibilityNote,
  Section,
  SubSection,
  TextLink,
  styles,
} from "@/components/compliance";
import { PHONE, PHONE_HREF, VISIT_AREA } from "@/content/compliance/contact";
import { GAP_VISIT_MAX_OPEN, PRICES, dollars } from "@/content/compliance/prices";
import { HEALTH, FTC_OFFICES, OFFICE_KINDS } from "@/content/compliance/open";
import { keeps, services, setupIncludes, wontDo } from "@/content/compliance/services";
import { SITE_URL } from "@/config/site";

const URL = `${SITE_URL}/services`;
const TITLE = "Setup, Gap Visit and Upkeep | Copper Bay Tech";
const DESCRIPTION =
  `Three services for small ${OFFICE_KINDS} offices: write the security plan and set it up, finish the last few items, or keep it current. And what we don't do.`;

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

const whichOne = [
  { name: "No written plan", body: "Setup. We write the plan first, because it tells us what to fix." },
  { name: "A plan, but it's old or a sample", body: "Usually Setup. If most of it is still true, it may only take a Gap Visit." },
  { name: `A plan, and ${GAP_VISIT_MAX_OPEN} or fewer open items`, body: "Gap Visit. Or close them yourself." },
  { name: "All in place", body: "You may not need us. Look the plan over once a year, or have us do it as part of Upkeep." },
];

const upkeepSchedule = [
  { name: "Every month", body: "Who can log in, the second step at login, updates, antivirus and backups. You get a dated record." },
  { name: "Every third month", body: "We bring one test file back from your backup. We also go through your logins and outside companies with you." },
  { name: "Once a year", body: "We go through the whole plan and update it, and hold staff training again." },
];

const others = [
  { name: "Website help", body: "An add-on for offices we already work with, quoted in writing.", href: "/web-design-sonoma-county" },
  { name: "IT support", body: "For our current IT clients.", href: "/it-support-sonoma-county" },
];

const text = (name: string) => services.find((s) => s.name === name)!.body;

export default function ServicesPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({
          name: "Security plan setup",
          description: text("Setup"),
          url: `${URL}#setup`,
          areaServed: "California",
          offer: { low: PRICES.setupSmall, high: PRICES.setupMid },
        }),
        serviceSchema({
          name: "Gap Visit",
          description: text("Gap Visit"),
          url: `${URL}#gap-visit`,
          areaServed: "California",
          offer: { low: PRICES.gapVisit, high: PRICES.gapVisit },
        }),
        serviceSchema({ name: "Upkeep", description: text("Upkeep"), url: `${URL}#upkeep`, areaServed: "California" }),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "What we do" }]),
      ]}
    >
      <PageHeader
        title="We write your security plan, then do what it says"
        lead="Setup gets a small office from nothing written down to a plan that's true. Gap Visit finishes the last few items. Upkeep keeps it current. Most offices need one of these, and some need none."
        actions={<ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>}
        note="Not sure which one? The first call is free, and so is the check we do on it."
        aside={<PlanSheet />}
      />

      <Section title="Which one fits">
        <NamedList items={whichOne} />
      </Section>

      <Section
        id="setup"
        title="Setup"
        lead={
          <>
            <p>For an office with no written plan, or a plan nobody follows. We learn how you work, by visit or screen share, and write it with you. Then we set up what&apos;s in it.</p>
            <p>
              {dollars(PRICES.setupSmall)} for 1 to 3 people. {dollars(PRICES.setupMid)} for 4 to 10. One time.
            </p>
          </>
        }
      >
        <SubSection title="What we set up with you">
          <PlainList items={setupIncludes} />
        </SubSection>
        <p className={styles.BODY}>
          Some things can&apos;t be finished in one job, like a contract you&apos;re waiting on. Those go in the plan as
          &ldquo;not yet,&rdquo; with a date.
        </p>
      </Section>

      <Section
        id="gap-visit"
        title="Gap Visit"
        lead={
          <>
            <p>
              For an office that has a written plan and {GAP_VISIT_MAX_OPEN} or fewer open items. We work through them
              with you, save the proof, and update the plan.
            </p>
            <p>{dollars(PRICES.gapVisit)}, one time. If an item needs more than one visit, we tell you before you pay.</p>
          </>
        }
      />

      <Section
        id="upkeep"
        title="Upkeep"
        lead={
          <>
            <p>Optional, and monthly. Plans go stale when people leave or a new laptop shows up. We check, write down what we saw, and call you if something needs fixing.</p>
            <p>
              {HEALTH && `For ${FTC_OFFICES} offices, `}{dollars(PRICES.upkeepSmall)} a month for 1 to 3 people and{" "}
              {dollars(PRICES.upkeepMid)} for 4 to 10.{HEALTH && " Dental, therapy and chiropractic offices, ask for a price."}
            </p>
          </>
        }
      >
        <NamedList items={upkeepSchedule} />
        <p className={styles.BODY}>
          The <TextLink href="/sample-plan#monthly">sample monthly record</TextLink>{" "}
          shows what you&apos;d get.
        </p>
      </Section>

      <Section
        tint
        title="What you keep"
        lead={
          <>
            It all stays at your office, and it&apos;s yours if you never call us again.{" "}
            <TextLink href="/sample-plan">See a sample</TextLink>.
          </>
        }
      >
        <KeepList items={keeps} />
      </Section>

      <Section title="What we don't do">
        <NamedList items={wontDo} />
        <ResponsibilityNote kind="all" />
      </Section>

      <Section title="Where we work, and other work" lead={VISIT_AREA}>
        <dl className="divide-y divide-hairline border-y border-hairline">
          {others.map((o) => (
            <div key={o.href} className="grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[13rem_minmax(0,1fr)]">
              <dt className={styles.H3}><TextLink href={o.href}>{o.name}</TextLink></dt>
              <dd className={styles.BODY}>{o.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CallToAction check="phone" />
    </CompliancePage>
  );
}

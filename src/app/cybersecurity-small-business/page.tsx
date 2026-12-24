import type { Metadata } from "next";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CallToAction,
  CompliancePage,
  NamedList,
  OfficeList,
  PageHeader,
  QuestionList,
  ResponsibilityNote,
  Section,
  SourcesLine,
  Steps,
  SubSection,
  TextLink,
  styles,
} from "@/components/compliance";
import { PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { HEALTH, MORTGAGE, OFFICE_KINDS, TAX_ONLY, listOpen } from "@/content/compliance/open";
import { offices } from "@/content/compliance/offices";
import { ONE_TIME_RANGE } from "@/content/compliance/prices";
import { sharedQuestions } from "@/content/compliance/questions";
import type { Step } from "@/content/compliance/services";
import { ALL_SOURCES_READ, SOURCES, cfr, type Source } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";
import { SAFEGUARDS_VS_HIPAA } from "./content";

const URL = `${SITE_URL}/cybersecurity-small-business`;
const TITLE = "Computer Security for Small Offices | Copper Bay Tech";
const DESCRIPTION =
  `Seven things to check in a small office, ${
    HEALTH ? "how the FTC and HIPAA security rules differ" : "what the FTC security rule asks for"
  }, and what to do first if something looks wrong. With links to the ${HEALTH ? "rules" : "rule"}.`;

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

const FTC_BREACH_GUIDE: Source = {
  label: "the FTC's data breach guide",
  href: "https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business",
};
const IRS_4557: Source = { label: "IRS Publication 4557", href: "https://www.irs.gov/pub/irs-pdf/p4557.pdf" };

const checks = [
  { name: "A second step at login", body: "Sign in to your email from a computer you've never used. If a password alone gets you in, turn on a second step, like a code on your phone." },
  { name: "Old logins", body: "List everyone who can open your email and main software. Shut off anyone who has left, seasonal help and old IT people included." },
  { name: "Laptops", body: "Ask whoever set them up if the drives are encrypted. If a laptop is stolen, encryption keeps the thief from reading the files." },
  { name: "Sending files", body: "Look at how the last few private files went out. If they were plain email attachments, use a portal or an encrypted file instead." },
  { name: "Backups", body: "Bring one file back from your backup into a separate folder. If it opens, write down the date. If nobody knows how, start there." },
  { name: "Updates", body: "Check that every computer updates itself and runs security software. A restart that keeps getting put off counts as an update you don't have." },
  { name: "People", body: "Ask your staff who they'd tell if they clicked a bad link. Everyone should have the same name." },
];

const firstSteps: Step[] = [
  { title: "Take the computer off the internet", body: `Unplug the cable or turn off its Wi-Fi. Leave it on, and don't delete anything.${HEALTH ? " If it runs equipment in use on a patient, look after the patient first." : ""} If a laptop or phone is lost, lock it from another device.` },
  { title: "Write down the time and what you saw", body: "A few lines on paper will do." },
  { title: "Get help", body: "Call your IT person from a different phone or computer. If money may have gone to the wrong place, call your bank first." },
  { title: "Change passwords from a different computer", body: "Start with email." },
  { title: "Call your insurer, and your lawyer if private information may be out", body: "Do it the same day. Some notices are due within 30 days, and the office decides who to tell, with its lawyer." },
];

const questions = [
  {
    q: "Doesn't our software handle security?",
    a: "It may do a good job with what's inside it. It usually can't cover your laptops, your regular email, paper files, or the login of someone who left. Those are the parts we look at.",
  },
  sharedQuestions.itPerson,
  {
    q: "Do you watch our computers around the clock?",
    a: "No. Upkeep is a monthly check. If you need someone watching day and night, you need a bigger firm, and we'll say so.",
  },
  {
    q: `We're not a ${OFFICE_KINDS.replace(" and ", " or ")} office. Can you still help?`,
    a: "Call and ask. The seven checks on this page fit any small office. The rules on this page may not, and we'll tell you if we don't know yours.",
  },
];

export default function SecurityPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({ name: "Computer security for small offices", description: DESCRIPTION, url: URL, areaServed: "California", offer: ONE_TIME_RANGE }),
        faqSchema(questions),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Security for small offices" }]),
      ]}
    >
      <PageHeader
        title="Computer security for small offices, without the jargon"
        lead="Most of it comes down to who can log in, what happens if a laptop goes missing, and whether anyone wrote it down. You can check a lot of that yourself today."
        actions={
          <>
            <ButtonLink href="#checks">See the seven checks</ButtonLink>
            <ButtonLink href={PHONE_HREF} look="second">Call {PHONE}</ButtonLink>
          </>
        }
        note={<>Is something wrong right now? <TextLink href="#something-wrong">Go to the first steps</TextLink>.</>}
      />

      <Section
        id="checks"
        title="Seven things to check yourself"
        lead="If you only do one, do the first. All seven are a good start, not the whole job. You'd still need a look at your risks, training and a written plan."
      >
        <NamedList items={checks} />
      </Section>

      <Section
        tint
        title={HEALTH ? "What the two rules ask for" : "What the FTC rule asks for"}
        lead={
          <>
            <p>
              {listOpen("Tax preparers", MORTGAGE && "mortgage brokers")}{" "}follow the FTC Safeguards Rule.
              {HEALTH &&
                " Health offices that send claims to health plans or check coverage electronically, or have a billing service do it, follow the HIPAA Security Rule."}
            </p>
            <p>{HEALTH && "They overlap, but they aren't the same. "}Each entry links to the rule.</p>
          </>
        }
      >
        <div className="divide-y divide-hairline border-y border-hairline">
          {SAFEGUARDS_VS_HIPAA.map((r) => (
            <section key={r.topic} className="py-6">
              <h3 className={styles.H3}>{r.topic}</h3>
              <dl className={`mt-2.5 grid gap-x-10 gap-y-4 ${HEALTH ? "md:grid-cols-2" : ""}`}>
                {[{ rule: "FTC rule", ...r.ftc }, ...(HEALTH ? [{ rule: "HIPAA", ...r.hipaa }] : [])].map((side) => (
                  <div key={side.rule}>
                    <dt className={HEALTH ? "text-[0.9375rem] font-semibold text-zinc-400" : "sr-only"}>{side.rule}</dt>
                    <dd className="mt-0.5 leading-relaxed text-zinc-300">
                      {side.says}{" "}
                      <span className="block text-sm">
                        <TextLink href={side.href}>{side.cite}</TextLink>
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <SubSection title={TAX_ONLY ? "Read more" : "Read more for your office"}>
          <OfficeList items={offices} />
        </SubSection>
      </Section>

      <Section
        id="something-wrong"
        title="If something looks wrong"
        lead="A login you don't recognize, a code you didn't ask for, a lost laptop, a file sent to the wrong person, or a click you wish you hadn't made. If you're not sure, treat it as real."
      >
        <Steps items={firstSteps} />
        <p className={styles.BODY}>
          Keep a printed copy of these steps by the phone. Finding out exactly what happened can take a specialist, so ask
          your insurer who they&apos;d send. The FTC has a longer guide:{" "}
          <TextLink href={FTC_BREACH_GUIDE.href}>Data Breach Response</TextLink>.
        </p>
      </Section>

      <Section title="Common questions">
        <QuestionList items={questions} />
        <ResponsibilityNote kind="all" />
        <SourcesLine
          read={ALL_SOURCES_READ}
          sources={[
            SOURCES.safeguardsRule,
            ...(HEALTH
              ? [SOURCES.hipaaWho, SOURCES.hipaaRisk, { label: "45 CFR 164.312", href: cfr(45, "164.312") }, SOURCES.hipaaWritten]
              : []),
            SOURCES.caBreachLaw,
            FTC_BREACH_GUIDE,
            IRS_4557,
          ]}
        />
      </Section>

      <CallToAction
        check="phone"
        title="Rather have someone do this with you?"
        body={
          <>
            We write the plan and set up what&apos;s in it. <TextLink href="/pricing">Prices are posted</TextLink>. Call
            and we&apos;ll go through where your office stands, for free. Please don&apos;t tell us any passwords, or
            anything about a client or patient.
          </>
        }
      />
    </CompliancePage>
  );
}

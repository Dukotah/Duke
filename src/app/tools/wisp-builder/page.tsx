import { breadcrumbSchema, faqSchema } from "@/components/JsonLd";
import {
  CallToAction, CompliancePage, JumpLinks, PageHeader, PlainList, QuestionList, ResponsibilityNote, Section, SourcesLine, Steps, SubSection, TextLink, styles,
} from "@/components/compliance";
import PlanBuilder from "@/components/plan-builder/PlanBuilder";
import PlanView from "@/components/plan-builder/PlanView";
import { SITE_URL } from "@/config/site";
import { BUILDER_URL, CHECK_URL } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SOURCES } from "@/content/compliance/sources";
import { taxContent } from "@/content/builder/tax";
import { SAMPLE_DAY, taxSample } from "@/content/builder/taxSample";
import { buildPlan } from "@/lib/plan-builder/plan";
import type { FieldId, Words } from "@/lib/plan-builder/types";

export const metadata = pageMetadata({
  path: BUILDER_URL,
  title: "Free WISP Builder for Tax Offices | Copper Bay Tech",
  description:
    "Answer plain questions and leave with your own draft written security plan as a Word file, plus a dated list of what isn't done. Free, with no sign-up.",
});

const c = taxContent;
const staff = (w: Words) => (typeof w === "string" ? w : w.staff);

/** Every question the tool asks, in its order, so the page can't fall behind the tool. */
const FIELDS_IN: Record<string, FieldId[]> = {
  office: ["size", "officeName", "address", "lead", "outside", "senior", "backup", "people", "under", "number", "counted"],
  information: ["kinds", "places", "keepFor"],
  equipment: ["devices", "companies"],
  safeguards: ["cadence"],
  trouble: ["risks", "ownRisk", "decider", "states", "phones"],
  review: ["review", "keptAt"],
};
const steps = c.steps.map((s) => ({
  ...s,
  questions: [
    ...(s.id === "safeguards"
      ? c.groups.flatMap((g) => c.safeguards.filter((x) => x.group === g.id)).map((g) => ({
          ask: staff(g.ask),
          why: staff(g.why),
          note: g.need === "small" ? "Optional under 5,000 people." : g.need === "advice" ? "IRS advice. The FTC rule doesn't name it." : "",
          source: g.source,
        }))
      : []),
    ...FIELDS_IN[s.id].map((id) => ({ ask: staff(c.fields[id].ask), why: staff(c.fields[id].why), note: "", source: null })),
  ],
}));

const questions = [
  {
    q: "Is it really free?",
    a: "Yes. There is no sign-up, no email and no payment, and the whole plan is yours. We made it to show how we work. If you'd rather have someone set it all up with you, that is what we sell.",
  },
  {
    q: "Do you see my answers?",
    a: "No. The plan is made on your own computer, and your answers are never sent to us. We count that someone opened the tool or downloaded a Word file, and nothing about who or what.",
  },
  {
    q: "I work alone. Do I still need a written plan?",
    a: "If you prepare income tax returns for pay, yes. The FTC rule has no lower limit on size. Under 5,000 people, it makes four parts optional, and the written plan isn't one of them. If you pick “Just me,” the tool leaves out the parts about staff.",
    sources: [SOURCES.safeguardsWho, { label: "16 CFR 314.6", href: "https://www.ecfr.gov/current/title-16/section-314.6" }],
  },
  {
    q: "What if I don't know an answer?",
    a: "Pick “Don't know.” It goes on your “not yet” list with a first step for finding out. An honest list is more use than a plan that says everything is done.",
  },
  {
    q: "How is this different from the IRS template?",
    a: "IRS Publication 5708 is a free sample plan that you edit yourself. This tool asks questions and writes the draft from your answers. Either one works if what it says is true of your office.",
    sources: [SOURCES.irsTemplate],
  },
  {
    q: "Do I send the plan to anyone?",
    a: "The FTC rule doesn't ask you to send it in. Keep it where the people in your office can find it. An insurer, a client or an agency may ask to see it.",
  },
  {
    q: "Can I stop and come back?",
    a: "Yes. Save your answers as a file on your own computer, and reopen it here later. You can also use that file next year, when it's time to read the plan again.",
  },
  {
    q: "Can I use it for another kind of business?",
    a: "No. The questions, the deadlines and the rules in it are for people who are paid to prepare tax returns.",
  },
];

export default function WispBuilderPage() {
  return (
    <CompliancePage
      schema={[faqSchema(questions), breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Free tools", url: `${SITE_URL}/tools` }, { name: "WISP builder" }])]}
    >
      <PageHeader
        title="Write your tax office's security plan"
        lead="Answer plain questions about your office. Leave with your own draft written information security plan (WISP), as a Word file or a printout, and a dated list of what isn't done yet."
        note="Free. No sign-up and no email. Your answers stay on your computer."
      />
      <JumpLinks
        items={[
          { id: "build", label: "Build your plan" },
          { id: "who", label: "Who needs one" },
          { id: "questions", label: "Every question" },
          { id: "sample", label: "A finished plan" },
          { id: "limits", label: "What it can't do" },
          { id: "common", label: "Common questions" },
        ]}
      />

      <Section id="build" title="Build your plan" lead="Six short steps. Skip what you don't know and come back to it." wide>
        <noscript>
          <p className="mb-6 font-semibold text-copper-bright">
            The builder needs JavaScript. Without it, you can still read every question and a finished plan below, or use the free template in IRS Publication 5708.
          </p>
        </noscript>
        <PlanBuilder content={c} short={{ href: CHECK_URL, label: "Take the short check instead" }} />
      </Section>

      <Section
        id="who"
        title="Who needs a written plan"
        lead="Anyone in the business of preparing income tax returns for pay, at any size. That includes a person working alone from home."
      >
        <p className={styles.BODY}>
          The rule is the FTC Safeguards Rule. It asks for a written plan, one named person in charge, and protections such as a second step at login and encryption. People often call the plan a WISP, short for written information security plan.
        </p>
        <SubSection title="Under 5,000 people, four things are optional">
          <p className={styles.BODY}>
            Count every person whose information you hold, current and past. If it&apos;s fewer than 5,000, the FTC rule doesn&apos;t require these. The tool tells you which ones apply when you answer.
          </p>
          <dl className="mt-4 divide-y divide-hairline border-y border-hairline">
            {c.optionalParts.map((o) => (
              <div key={o.rule} className="py-4">
                <dt className={styles.H3}>{o.skip}</dt>
                <dd className={`${styles.BODY} mt-1`}>{o.still}</dd>
              </div>
            ))}
          </dl>
        </SubSection>
        <SourcesLine sources={[SOURCES.safeguardsRule, SOURCES.safeguardsWho]} read={c.read} />
      </Section>

      <Section title="What you get" tint>
        <Steps
          items={[
            { title: "Your plan", body: "A Word file with headings and tables you can change. It covers who is in charge, where client information is, what could go wrong, your rules, and what to do in an incident. It also has a check log and, if you have staff, a training sign-in sheet." },
            { title: "Your “not yet” list", body: "Each thing that isn't done, with a first step, a name and a date. It comes as its own page, and as a file you can add to your calendar." },
            { title: "Your answers", body: "A file you keep, so you can come back and change the plan when something changes." },
          ]}
        />
        <p className={styles.BODY}>
          The plan only says something is in place if you answered Yes. Anything you skipped prints as a blank to fill in. We never fill it in for you.
        </p>
      </Section>

      <Section id="questions" title="Every question, and why we ask" lead="You can read these first and look things up before you start. If you work alone, you'll see fewer.">
        {steps.map((s, i) => (
          <SubSection key={s.id} title={`${i + 1}. ${s.title}`}>
            <dl className="divide-y divide-hairline border-y border-hairline">
              {s.questions.map((x) => (
                <div key={x.ask} className="py-3.5">
                  <dt className="font-medium text-white">{x.ask}</dt>
                  <dd className="mt-0.5 max-w-[65ch] text-[0.9375rem] leading-relaxed text-zinc-300">
                    {x.why}{x.note && ` ${x.note}`}
                    {x.source && <>{" "}<TextLink href={x.source.href} className="whitespace-nowrap">{x.source.label}</TextLink></>}
                  </dd>
                </div>
              ))}
            </dl>
          </SubSection>
        ))}
        <p className={styles.BODY}>
          For each protection you can answer Yes, Partly, Not yet or Don&apos;t know, and add a note, a name, a date and where the proof is.
        </p>
      </Section>

      <Section
        id="sample"
        title="A finished plan"
        lead="This is what the builder made for a tax office we invented, with three people. The names and the address are made up. It has nine open items, because a real office usually has some."
      >
        <details className="rounded-md border border-hairline bg-ink-0">
          <summary className="cursor-pointer px-5 py-4 text-lg font-semibold text-white hover:text-copper-bright sm:px-8">Read the whole sample plan</summary>
          <div className="border-t border-hairline px-4 py-6 sm:px-8">
            <PlanView doc={buildPlan(c, taxSample, SAMPLE_DAY)} top={3} />
          </div>
        </details>
        <p className={styles.BODY}>
          Want to see the records an office keeps after that? <TextLink href="/sample-plan">Look at our sample records</TextLink>.
        </p>
      </Section>

      <Section id="limits" title="What it can't do" tint>
        <PlainList
          items={[
            "It can't check your answers. If you say Yes and it isn't so, the plan will be wrong.",
            "It can't tell you that you meet the law. Nothing on this page is legal advice.",
            "It doesn't turn anything on. The plan says what your office will do, and then someone has to do it.",
            "It has California's deadlines for telling people about a break-in. For other states, it leaves a blank for you and your attorney.",
            "It isn't made for offices of more than 10 people, or for work other than preparing tax returns.",
          ]}
        />
        <ResponsibilityNote kind="tax" />
      </Section>

      <Section id="common" title="Common questions">
        <QuestionList items={questions} />
        <p className={styles.BODY}>
          Rather have help? <TextLink href="/pricing">See what we do and what it costs</TextLink>.
        </p>
        <SourcesLine sources={c.sources} read={c.read} />
      </Section>
      <CallToAction check="online" title="Not ready for the whole plan?" body="The short check has 15 questions. It shows what is in place and what to fix first." />
    </CompliancePage>
  );
}

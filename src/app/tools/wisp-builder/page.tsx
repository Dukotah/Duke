import { breadcrumbSchema, faqSchema } from "@/components/JsonLd";
import {
  CallToAction, CompliancePage, JumpLinks, PlainList, QuestionList, ResponsibilityNote, Section, SourcesLine, Steps, SubSection, TextLink, styles,
} from "@/components/compliance";
import PlanView from "@/components/plan-builder/PlanView";
import { SITE_URL } from "@/config/site";
import { BUILDER_URL, COUNT_URL, LETTER_URL, SETUP_URL } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SOURCES } from "@/content/compliance/sources";
import { taxContent } from "@/content/builder/tax";
import { SAMPLE_DAY, taxSample } from "@/content/builder/taxSample";
import { openItems } from "@/lib/plan-builder/answers";
import { buildPlan } from "@/lib/plan-builder/plan";
import type { DetailId, FieldId, Link, Words } from "@/lib/plan-builder/types";
import TaxPlanBuilder from "./TaxPlanBuilder";

export const metadata = pageMetadata({
  path: BUILDER_URL,
  title: "Free WISP Builder for Tax Offices | Copper Bay Tech",
  description:
    "Three short screens, mostly taps, and you leave with your own draft written security plan as a Word file, plus a dated list of what isn't done. Free, with no sign-up.",
});

const c = taxContent;
const staff = (w: Words) => (typeof w === "string" ? w : w.staff);

/** Every question the tool asks, in its order, so the page can't fall behind the tool. */
const FIELDS_IN: Record<DetailId, FieldId[]> = {
  office: ["address", "outside", "senior", "backup", "people", "number", "counted"],
  information: ["kinds", "keepFor"],
  equipment: ["devices", "companies"],
  "protections-1": [],
  "protections-2": [],
  "protections-3": [],
  "protections-4": ["cadence"],
  trouble: ["risks", "ownRisk", "decider", "states", "phones"],
  dates: ["review", "keptAt"],
};
type Asked = { ask: string; why: string; source?: Link };
const field = (id: FieldId): Asked => ({ ask: staff(c.fields[id].ask), why: staff(c.fields[id].why) });
const quick: { title: string; questions: Asked[] }[] = [
  { title: `1. ${c.quick.office}`, questions: (["size", "under", "officeName", "lead"] as const).map(field) },
  { title: `2. ${c.quick.files}`, questions: [field("places"), ...c.brands.map((b) => ({ ask: staff(b.ask), why: "It goes in the plan's list of programs. You can pick “Other” or skip it." }))] },
  {
    title: `3. ${c.quick.checklist}`,
    questions: c.groups.flatMap((g) => c.safeguards.filter((x) => x.group === g.id)).map((g) => ({
      ask: staff(g.tick),
      why: `${staff(g.why)}${g.need === "small" ? " Optional under 5,000 people." : g.need === "advice" ? " IRS advice. The FTC rule doesn't name it." : ""}`,
      source: g.source,
    })),
  },
];
const more = c.details.map((d) => ({ title: d.title, adds: d.adds, questions: FIELDS_IN[d.id].map(field) }));
const sampleOpen = openItems(c, taxSample, SAMPLE_DAY).length;
const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

function Asks({ items }: { items: Asked[] }) {
  return (
    <dl className="divide-y divide-hairline border-y border-hairline">
      {items.map((x) => (
        <div key={x.ask} className="py-3.5">
          <dt className="font-medium text-white">{x.ask}</dt>
          <dd className="mt-0.5 max-w-[65ch] text-[0.9375rem] leading-relaxed text-zinc-300">
            {x.why}
            {x.source && <>{" "}<TextLink href={x.source.href} className="whitespace-nowrap">{x.source.label}</TextLink></>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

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
    a: "Leave it. Anything you don't tick goes on your “not yet” list with a first step and a suggested date. An honest list is more use than a plan that says everything is done.",
  },
  {
    q: "What do I have to type?",
    a: "Nothing. You can type your office name and the person in charge, or fill them in later in Word. The rest is taps. More detailed questions are there if you want a fuller plan.",
  },
  {
    q: "Does it guess anything?",
    a: "A few things that aren't claims: the kinds of client information most tax offices hold, your usual equipment, how serious each risk is, how often you'll check, and your next review date. Your plan marks them as guesses so you can change them. It never guesses that a protection is in place.",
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
      {/* Shorter than the other pages' header, so the tool starts on the first screen. */}
      <header id="build" className="scroll-mt-20 border-b border-hairline">
        <div className={`${styles.WIDTH} pb-12 pt-6 sm:pb-16 sm:pt-9`}>
          <h1 className="font-[family-name:var(--font-body)] text-[1.75rem] font-medium leading-tight tracking-[-0.01em] text-white sm:text-4xl">Write your tax office&apos;s security plan</h1>
          <p className="mt-2 max-w-[70ch] leading-relaxed text-zinc-300">
            Three short screens, then download your draft written information security plan (WISP). Free, no sign-up.
          </p>
          <noscript>
            <p className="mt-4 font-semibold text-copper-bright">
              The builder needs JavaScript. Without it, you can still read every question and a finished plan below, or use the free template in IRS Publication 5708.
            </p>
          </noscript>
          <h2 className="sr-only">Build your plan</h2>
          <div className="mt-5"><TaxPlanBuilder /></div>
          <p className="mt-3 max-w-[70ch] text-[0.9375rem] leading-relaxed text-zinc-300">
            Your answers stay on your computer. Don&apos;t type passwords, client names or Social Security numbers.
          </p>
        </div>
      </header>
      <JumpLinks
        items={[
          { id: "who", label: "Who needs one" },
          { id: "get", label: "What you get" },
          { id: "questions", label: "Every question" },
          { id: "sample", label: "A finished plan" },
          { id: "limits", label: "What it can't do" },
          { id: "common", label: "Common questions" },
        ]}
      />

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

      <Section id="get" title="What you get" tint>
        <Steps
          items={[
            { title: "Your plan", body: "A Word file you can change. The first pages say who is in charge, what you hold and where, your rules with where each one stands today, what isn't done yet, what to do if something goes wrong, and where to sign. Page one lists the blanks to finish. The back has the risk table, a map to each part of the rule, and pages to copy for your records." },
            { title: "Your “not yet” list", body: "Each thing that isn't done, with a first step and a suggested date. The ones that matter most and take the least time come first. It comes as its own file, and as dates you can add to your calendar." },
            { title: "Steps for what you use", body: "Pick your tax software, email and computer, and each open item shows how to fix it, with a link to the maker's page and the day we read it. Where we couldn't confirm the steps, it says so and tells you what to ask." },
            { title: "The full folder, if you want it", body: "One more button makes a .zip file with the papers that go with the plan: staff rules with a sign-off sheet, a letter to each outside company, a training record, a monthly check log and an equipment list. If you work alone, it leaves out the staff rules." },
            { title: "Your answers", body: "A file you keep, so you can come back and change the plan when something changes." },
          ]}
        />
        <p className={styles.BODY}>
          The plan only says something is in place if you said so. Names and details you skipped print as blanks to fill in. The few things we guess to save you time are marked as guesses.
        </p>
        <p className={styles.BODY}>
          Only need one piece? <TextLink href={COUNT_URL}>Count your clients</TextLink>,{" "}
          <TextLink href={LETTER_URL}>write a letter to a company</TextLink> or{" "}
          <TextLink href={SETUP_URL}>get the settings for your programs</TextLink>.
        </p>
      </Section>

      <Section id="questions" title="Every question, and why we ask" lead="The first three screens make a whole plan. You can skip any question on them.">
        {quick.map((q) => <SubSection key={q.title} title={q.title}><Asks items={q.questions} /></SubSection>)}
        <SubSection title="More detail, only if you want it">
          <p className={styles.BODY}>After you see your plan, you can add to it one part at a time. For each protection you can also answer Partly, Not yet or Don&apos;t know, and add a note, a name, a date and where the proof is.</p>
        </SubSection>
        {more.map((m) => (
          <SubSection key={m.title} title={m.title}>
            <p className={`${styles.BODY} ${m.questions.length ? "mb-3" : ""}`}>{m.adds}</p>
            {m.questions.length > 0 && <Asks items={m.questions} />}
          </SubSection>
        ))}
      </Section>

      <Section
        id="sample"
        title="A finished plan"
        lead={`This is what the builder made for a tax office we invented, with three people and some extra detail added. The names and the address are made up. It has ${WORDS[sampleOpen] ?? sampleOpen} open items, because a real office usually has some.`}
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
            "It can't check your answers. If you tick something and it isn't so, the plan will be wrong.",
            "It can't tell you that you meet the law. Nothing on this page is legal advice.",
            "It doesn't turn anything on. The plan says what your office will do, and then someone has to do it.",
            "It has California's deadlines for telling people about a break-in. For other states, you need your attorney or the state's own website.",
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
      <CallToAction check="online" title="Want to see where you stand first?" body="The short check has 15 questions. It shows what is in place and what to fix first, and you can bring your answers here." />
    </CompliancePage>
  );
}

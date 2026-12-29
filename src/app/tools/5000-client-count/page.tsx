import { faqSchema } from "@/components/JsonLd";
import { FactTable, QuestionList, ResponsibilityNote, Section, SourcesLine, SubSection, TextLink, styles } from "@/components/compliance";
import { taxContent as c } from "@/content/builder/tax";
import { COUNT_URL } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SOURCES } from "@/content/compliance/sources";
import { CAN_SKIP } from "@/lib/wisp/questions";
import { COUNT_ROWS, SIDES } from "@/lib/wisp/count";
import SmallTool from "../_small/SmallTool";
import Counter from "./Counter";

export const metadata = pageMetadata({
  path: COUNT_URL,
  title: "FTC Safeguards Rule 5,000 Client Exemption: Who Counts | Copper Bay Tech",
  description: "Count the people in your tax office's files, and see which four parts of the FTC Safeguards Rule become optional under 5,000. Free, with no sign-up.",
});

const EXEMPT = { label: "16 CFR 314.6", href: "https://www.ecfr.gov/current/title-16/section-314.6" };
const WHY = { label: "The FTC's 2021 explanation, footnote 344", href: "https://www.federalregister.gov/d/2021-25736" };

const questions = [
  { q: "Do past clients count?", a: "Yes, for as long as you hold their information. The FTC says it counts “both current and former customers.” Paper in a storage unit and files on an old drive count too.", sources: [WHY] },
  { q: "Is one client with ten years of returns ten people?", a: "No. That's one person. The FTC says many transactions with one customer still count as one.", sources: [WHY] },
  { q: "Do spouses and dependents count?", a: "The rule doesn't say, and we found no FTC statement about it for tax offices. So make two counts: your clients, and everyone on file. If both are under 5,000, it doesn't matter." },
  { q: "Is exactly 5,000 under the line?", a: "No. The rule says fewer than 5,000.", sources: [EXEMPT] },
  { q: "Under 5,000, do I still need a written security plan?", a: "Yes, if you prepare income tax returns for pay. The size line takes away four parts. The written plan isn't one of them.", sources: [EXEMPT, SOURCES.safeguardsRule] },
];

export default function CountPage() {
  return (
    <SmallTool
      title="Fewer than 5,000 clients? Who counts under the FTC rule"
      name="5,000 client count"
      lead="Count people, not returns. Include past clients whose files you still have. Under 5,000, four parts of the FTC Safeguards Rule are optional for a tax office."
      noScript="The counter needs JavaScript. You can do the same sum on paper: the lines to add up, and what each answer means, are below."
      tool={<Counter />}
      under="The numbers stay in your browser. We don't see them."
      schema={[faqSchema(questions)]}
    >
      <Section id="optional" title="The four parts that become optional" lead="With fewer than 5,000 people on file, 16 CFR 314.6 says these don't apply to you. Everything else in the rule still does.">
        <dl className="divide-y divide-hairline border-y border-hairline">
          {CAN_SKIP.map((o) => (
            <div key={o.rule} className="py-4">
              <dt className={styles.H3}>{o.skip} <span className="font-normal text-zinc-400">({o.rule})</span></dt>
              <dd className={`${styles.BODY} mt-1`}>{o.still}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="count" title="How to count" tint>
        <SubSection title="Add these up, once per person">
          <FactTable caption="Who to count" head={["Who", "How"]} rows={COUNT_ROWS.map((r) => ({ label: r.label, answer: r.help }))} />
          <p className={`${styles.BODY} mt-4`}>The first two lines are your clients. All five are everyone on file.</p>
        </SubSection>
        <SubSection title="What your number means">
          <dl className="divide-y divide-hairline border-y border-hairline">
            {Object.values(SIDES).map((s) => (
              <div key={s.title} className="py-4">
                <dt className={styles.H3}>{s.title}</dt>
                <dd className={`${styles.BODY} mt-1`}>{s.body}</dd>
              </div>
            ))}
          </dl>
        </SubSection>
        <p className={styles.BODY}>
          Not sure how to get a clean list out of your software? Our guide has the steps, and a count sheet to keep:{" "}
          <TextLink href="/blog/under-5000-clients-ftc-safeguards">Under 5,000 clients: how to count, and what you can skip</TextLink>.
        </p>
      </Section>
      <Section id="common" title="Common questions">
        <QuestionList items={questions} />
        <ResponsibilityNote kind="tax" />
        <SourcesLine sources={[SOURCES.safeguardsRule, EXEMPT, WHY]} read={c.read} />
      </Section>
    </SmallTool>
  );
}

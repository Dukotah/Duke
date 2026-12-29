import { faqSchema } from "@/components/JsonLd";
import { PlainList, QuestionList, ResponsibilityNote, Section, SourcesLine, Steps, SubSection, TextLink, styles } from "@/components/compliance";
import { taxContent as c } from "@/content/builder/tax";
import { LETTER_URL } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SOURCES } from "@/content/compliance/sources";
import SmallTool from "../_small/SmallTool";
import Letter from "./Letter";

export const metadata = pageMetadata({
  path: LETTER_URL,
  title: "Vendor Security Letter for Tax Offices: Free Template | Copper Bay Tech",
  description: "Pick what a company does for your tax office and get a letter asking how it protects client information. Copy it or download it as a Word file. No sign-up.",
});

const RULE = { label: "16 CFR 314.4(f)", href: "https://www.ecfr.gov/current/title-16/section-314.4" };
const w = c.folder.letter;

const questions = [
  { q: "Does the rule say I have to send a letter?", a: "No. It says to choose companies that can protect client information, to have that promise in the contract, and to check them from time to time. Asking in writing is one simple way to do that, and it leaves you something to keep.", sources: [RULE] },
  { q: "What if the company won't answer?", a: "Look for its security page and its terms, and save a dated copy of what they say. Write down what you couldn't find out. If it won't promise to protect client information anywhere, think about using someone else." },
  { q: "Is an answer by email enough?", a: "It helps, but the promise should be in the contract or the terms you agreed to. If the answer names a section, open it and read it.", sources: [RULE] },
  { q: "Which companies should get one?", a: "Any company that can see, store or carry client information. For most tax offices that's the tax software, email, the client portal, storage, the IT person and the shredding company." },
  { q: "How often should I ask again?", a: "The rule says “periodically” and gives no number. We suggest once a year, and sooner if the terms change or the company tells you about a break-in.", sources: [RULE] },
];

export default function LetterPage() {
  return (
    <SmallTool
      title="Vendor security letter for a tax office"
      name="Vendor security letter"
      lead="Ask a company how it protects your clients' information. Pick what it does for you, and the letter changes to fit."
      noScript="Choosing a company and the buttons need JavaScript. The letter to a tax software company is here in full, and the questions for every other kind of company are below."
      tool={<Letter />}
      under="What you type stays in your browser. Don't put client names or Social Security numbers in the letter."
      schema={[faqSchema(questions)]}
    >
      <Section id="questions" title="What the letter asks" lead="Everyone gets the first list. Each kind of company gets a question or two of its own.">
        <SubSection title="Every company"><PlainList items={Object.values(w.asks)} /></SubSection>
        <SubSection title="Then, for each kind">
          <dl className="divide-y divide-hairline border-y border-hairline">
            {w.kinds.map((k) => (
              <div key={k.id} className="py-3.5">
                <dt className="font-semibold text-white">{c.companies.find((x) => x.id === k.id)!.label}</dt>
                <dd className="mt-0.5 max-w-[65ch] leading-relaxed text-zinc-300">{k.more.join(" ")}</dd>
              </div>
            ))}
          </dl>
          <p className={`${styles.BODY} mt-4`}>A shredding company doesn&apos;t get the questions about encryption and logins.</p>
        </SubSection>
      </Section>
      <Section id="after" title="What to do with the answer" tint>
        <Steps
          items={[
            { title: "Read it against the letter", body: "Did it answer each question? If it points to a page, open the page and save a dated copy." },
            { title: "Find the promise", body: "Open the contract or terms and find the part it named. If there's no such part, ask for wording that could be added." },
            { title: "Write it down", body: "In your plan, note the company, the day you checked, where the answer is kept, and anything you still don't know." },
          ]}
        />
        <p className={styles.BODY}>
          Asking your tax software company? Our guide shows a filled-in record of the answer:{" "}
          <TextLink href="/blog/does-tax-software-cover-your-wisp">Does your tax software cover your WISP?</TextLink>
        </p>
      </Section>
      <Section id="common" title="Common questions">
        <QuestionList items={questions} />
        <ResponsibilityNote kind="tax" />
        <SourcesLine sources={[RULE, SOURCES.safeguardsRule]} read={c.read} />
      </Section>
    </SmallTool>
  );
}

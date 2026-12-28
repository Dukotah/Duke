import { JumpLinks, PlainList, Section, SubSection, TextLink, styles } from "@/components/compliance";
import SetupSteps from "@/components/plan-builder/SetupSteps";
import { taxContent as c } from "@/content/builder/tax";
import { BUILDER_URL, SETUP_URL } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { fixesIn } from "@/lib/plan-builder/setups";
import { listed } from "@/lib/plan-builder/words";
import SmallTool from "../_small/SmallTool";
import Finder from "./Finder";

export const metadata = pageMetadata({
  path: SETUP_URL,
  title: "Security Settings for Drake, ProSeries, Gmail, Outlook and Windows | Copper Bay Tech",
  description: "Pick your tax software, email and computer. Get the security settings to turn on, in order, with steps from each maker's own help page and the day we read it.",
});

const HEADS = { email: "Email", software: "Tax software", computer: "Computers", phone: "Phones", storage: "Cloud storage" } as const;
const bare = c.setups.filter((s) => !s.notes.some((n) => n.steps));

export default function SetupPage() {
  return (
    <SmallTool
      title="Security settings to turn on in your tax office, step by step"
      name="Fix my setup"
      lead="Pick what you use. You get the settings to turn on, in order, with a link to the maker's own page for each one."
      noScript="Picking needs JavaScript. Every set of steps is listed below, by program."
      tool={<Finder />}
      under="What you pick stays in your browser. It asks for names of programs only."
    >
      <JumpLinks items={[...c.setupKinds.map((k) => ({ id: k.id, label: HEADS[k.id] })), { id: "limits", label: "What we couldn't confirm" }]} />
      {c.setupKinds.map((k, i) => (
        <Section key={k.id} id={k.id} title={HEADS[k.id]} tint={i % 2 === 1}>
          <div className="divide-y divide-hairline border-y border-hairline">
            {c.setups.filter((s) => s.kind === k.id).map((s) => (
              <details key={s.id} id={s.id} className="group">
                <summary className={`${styles.H3} flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 hover:text-copper-bright`}>
                  <h3>{s.name}</h3>
                  <span className="text-sm font-normal text-zinc-400">{s.notes.length} {s.notes.length === 1 ? "setting" : "settings"}</span>
                </summary>
                <div className="space-y-6 pb-7">{fixesIn(c, [s]).map(({ note }) => <SetupSteps key={note.title} note={note} />)}</div>
              </details>
            ))}
          </div>
        </Section>
      ))}
      <Section id="limits" title="What we couldn't confirm">
        <PlainList
          items={[
            `We have no steps from the maker for ${listed(bare.map((s) => s.name))}. For those, you get the questions to ask.`,
            "We read these pages. We didn't sign in to each program and try it, and your version may look different.",
            "Makers move their menus. If a step doesn't match, open the maker's page. It wins.",
            "These are common settings, not everything the FTC rule asks for. Nothing here is legal advice.",
          ]}
        />
        <SubSection title="Then write down what you did">
          <p className={styles.BODY}>
            Turning a setting on is half of it. Your written plan should say so, with the date. No plan yet?{" "}
            <TextLink href={BUILDER_URL}>Write one in three short screens</TextLink>. Our guide has a{" "}
            <TextLink href="/blog/wisp-log-and-records-to-keep">filled-in month of records</TextLink> to copy.
          </p>
        </SubSection>
      </Section>
    </SmallTool>
  );
}

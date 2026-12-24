import { TextLink } from "@/components/compliance";
import { HEALTH, listOpen, MORTGAGE } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, List, Named, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "how-to-choose-an-it-company-sonoma-county";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="You're about to give someone the keys to your office. Ask what they'll do, what it costs, who else can see your files, and how you'd leave. A good company won't mind the questions."
      sources={[G.ftcParts, ...(HEALTH ? [G.hipaaRisk, G.hhsVendor] : [])]}
      related={["what-is-managed-it-support", "cloud-vs-local-server-small-business", "why-your-business-needs-mfa"]}
      next={{ title: "Ask us the same questions" }}
      sections={[
        {
          title: "Ten questions to ask",
          body: (
            <Named
              items={[
                { name: "What's included, and what costs extra?", body: "Ask for a written list. Look for visits, new computers, after-hours calls and setup fees." },
                { name: "Who will we talk to?", body: "Find out if it's one person, a team or a call center, and who covers when that person is away." },
                { name: "How fast do you answer, and how fast do you fix?", body: "Those are different numbers. Ask for both in writing, and for the hours they apply." },
                { name: "Who can get into our computers?", body: "They should be able to name each person. Each one should have their own login, with a second step." },
                { name: "Who owns the accounts?", body: "Your web address, email and software should be in your office's name, with a login you hold." },
                { name: "What do you write down for us?", body: "Ask to see a sample. You want a list of your devices, accounts and settings, and your own copy." },
                { name: "How do you test our backups?", body: "“They run every night” isn't a test. Ask when they last restored a file for a client." },
                { name: "What happens if you get hacked?", body: "A company with a way into many offices is worth attacking. Ask how they'd tell you, and how soon." },
                { name: "Can we talk to an office like ours?", body: "A newer firm may not have one. It should say so." },
                { name: "How do we leave?", body: "Ask about the notice period, and get a promise in writing that you'll receive every password and record." },
              ]}
            />
          ),
        },
        {
          title: `If you hold tax ${HEALTH ? "or patient " : ""}records`,
          body: (
            <>
              <P>Ask these too.</P>
              <List
                items={[
                  <>
                    {listOpen("Tax", MORTGAGE && "mortgage")}{" "}offices: will the contract say they&apos;ll protect client information? The FTC rule asks you to
                    choose companies that can, put it in the contract and check on them again. <Cite s={G.ftcParts}>314.4(f)</Cite>
                  </>,
                  HEALTH && <>
                    Health offices covered by HIPAA: will they sign a business associate agreement before they get access? HHS
                    gives a company that sees patient information while fixing software as an example of who needs one.{" "}
                    <Cite s={G.hhsVendor} />
                  </>,
                  "Have they read our security plan, and will they work the way it says?",
                ].filter((i) => i !== false)}
              />
              <P>
                Fixing computers and writing a security plan are different jobs. Ask which of them they do. Either way, the duty
                stays with your office.
              </P>
            </>
          ),
        },
        {
          title: "Local or national?",
          body: (
            <>
              <P>Neither is better for everyone.</P>
              <Table
                caption="Local and national IT companies compared"
                head={["", "A local company", "A national one"]}
                body={[
                  ["Coming to the office", "Easier to get someone at the door", "May send a contractor, or no one"],
                  ["Nights and weekends", "Often limited. Ask", "More likely to have staff on all hours"],
                  ["Who you talk to", "Usually the same few people", "Whoever takes the ticket"],
                  ["If someone is out", "A small firm may have no backup", "Someone else picks it up"],
                ]}
              />
            </>
          ),
        },
        {
          title: "Reasons to keep looking",
          body: (
            <List
              items={[
                "They promise you'll pass any audit, or that you can't be hacked.",
                "They won't put the price in writing.",
                "They ask for your password by email or text.",
                "They hold your accounts in their own name.",
                "They push you to sign today.",
              ]}
            />
          ),
        },
        {
          title: "How we'd answer",
          body: (
            <>
              <P>
                Copper Bay Tech is a one-person firm. You&apos;d talk to the same person every time. It also means there&apos;s no team
                behind them, and nobody is watching your systems overnight. If you need that, a larger company is a better fit.
              </P>
              <P>
                We write security plans and set up what&apos;s in them, and we can work beside an IT company you already like. You type
                your own passwords. The price is in writing before we start.{" "}
                <TextLink href="/pricing">Our prices are posted here</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

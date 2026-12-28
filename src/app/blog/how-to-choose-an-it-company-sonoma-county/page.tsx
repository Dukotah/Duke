import { TextLink } from "@/components/compliance";
import { HEALTH, listOpen, MORTGAGE } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, Example, H, List, Named, P, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "how-to-choose-an-it-company-sonoma-county";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="You're about to give someone the keys to your office. Here are ten questions to ask, what a good answer sounds like, and what to settle in the contract."
      answer={
        <>
          Pick the company that will put three things in writing: who can get into your computers, how soon it would tell you about a
          break-in, and how you&apos;d leave. If you prepare tax returns, the contract also has to require it to protect client
          information. Hiring help doesn&apos;t move that duty off your office.
        </>
      }
      sources={[
        G.ftcParts, G.safeguardsWho, G.taxExceptions,
        ...(HEALTH ? [G.hipaaRisk, G.hhsVendor] : []),
      ]}
      read="December 28, 2026"
      related={[
        "who-can-be-the-qualified-individual",
        "what-should-a-wisp-cost",
        "what-is-managed-it-support",
        "does-tax-software-cover-your-wisp",
      ]}
      next={{ title: "Ask us the same questions" }}
      sections={[
        {
          title: "Ten questions, and what a good answer sounds like",
          body: (
            <>
              <P>Send these by email so the answers come back in writing. The questions are our suggestions.</P>
              <Table
                caption="Ten questions to ask an IT company"
                head={["Ask", "A good answer", "Keep asking if you hear"]}
                body={[
                  [
                    "What's included, and what costs extra?",
                    "A written list, with visits, new computers, after-hours calls and setup fees on it.",
                    "“Everything's covered.”",
                  ],
                  [
                    "Who will we talk to?",
                    "A name or a team, and who covers when that person is away.",
                    "Only an address for sending tickets.",
                  ],
                  [
                    "How fast do you answer, and how fast do you fix?",
                    "Two separate times, with the hours they apply. Ask about filing season.",
                    "“Right away,” with nothing in writing.",
                  ],
                  [
                    "Who can get into our computers?",
                    "The names. Each person has their own login with a second step.",
                    "“Our technicians,” or one login they all use.",
                  ],
                  [
                    "Who owns the accounts?",
                    "Your office does, and you hold an administrator login to each one.",
                    "“We keep those for you.”",
                  ],
                  [
                    "What do you write down for us?",
                    "A list of your devices, accounts and settings, with your own copy. They can show you a sample.",
                    "“It's all in our system.”",
                  ],
                  [
                    "How do you test our backups?",
                    "They restore a file on a set schedule and send you the date and result.",
                    "“They run every night.”",
                  ],
                  [
                    "What happens if you get hacked?",
                    "Who would call you, and within how many hours.",
                    "“That won't happen.”",
                  ],
                  [
                    "Can we talk to an office like ours?",
                    "Yes, or an honest “not yet” from a newer firm.",
                    "A reason you can't, and no other way to check.",
                  ],
                  [
                    "How do we leave?",
                    "A notice period, and a promise to hand over every password, recovery key and record.",
                    "“Nobody ever leaves.”",
                  ],
                ]}
              />
              <P>
                The question about hacking matters because an IT company has a way into many offices. A thief who breaks into the
                company may be able to reach its customers.
              </P>
            </>
          ),
        },
        {
          title: `If you hold tax ${HEALTH ? "or patient " : ""}records`,
          body: (
            <>
              <P>
                {listOpen("Tax", MORTGAGE && "mortgage")}{" "}offices have three jobs under the FTC Safeguards Rule when an outside
                company can get to client information. An IT company that can open your computers usually can.{" "}
                <Cite s={G.safeguardsWho}>314.2(r)</Cite>
              </P>
              <Checklist
                items={[
                  { item: "Take reasonable steps to choose a company that can protect the information", cite: "314.4(f)(1)", href: G.ftcParts.href },
                  { item: "Require those protections in the contract", cite: "314.4(f)(2)", href: G.ftcParts.href },
                  { item: "Check on the company from time to time, based on the risk", cite: "314.4(f)(3)", href: G.ftcParts.href },
                ]}
              />
              <P>
                The rule doesn&apos;t give contract wording or say how often to check. We suggest once a year, and after any
                break-in. Keep the answers with your security plan.
              </P>
              <P>
                Then ask whether they&apos;ve read your plan and will work the way it says. Fixing computers and writing a security
                plan are different jobs, so ask which of them they do.
              </P>
              {HEALTH && (
                <P>
                  Health offices covered by HIPAA: ask if they will sign a business associate agreement before they get access. HHS
                  gives a company that sees patient information while fixing software as an example of who needs one.{" "}
                  <Cite s={G.hhsVendor} />
                </P>
              )}
            </>
          ),
        },
        {
          title: "Has your IT person had the tax privacy notice?",
          body: (
            <>
              <P>
                This one is only for tax offices, and it&apos;s easy to miss. A federal tax privacy rule lets you share tax return
                information with a contractor who works on “equipment or software used for purposes of tax return preparation.” The
                work it lists is “programming, maintenance, repair, testing, or procurement.” There are two conditions:{" "}
                <Cite s={G.taxExceptions}>26 CFR 301.7216-2(d)(2)</Cite>
              </P>
              <List
                items={[
                  "You share only what the person needs to do the job.",
                  <>
                    You make sure “all individuals who are to receive disclosures of tax return information receive a written
                    notice.” It tells them that sections 6713 and 7216 of the tax code apply to them, and describes what those
                    sections require and their penalties.
                  </>,
                ]}
              />
              <P>
                The notice goes to each person, so one letter to the company may not be enough. The rule asks that they receive it. It
                doesn&apos;t mention a signature. We suggest getting one, with a date, because it shows the notice was given. Have an
                attorney write or check the notice, since it has to describe the law correctly.
              </P>
              <H>What isn&apos;t settled</H>
              <P>
                The rule talks only about equipment and software used to prepare returns. It doesn&apos;t say whether other work fits,
                such as looking after your email. Ask the attorney who checks the notice. We&apos;d give the notice to anyone who could
                see client files, before they get a login.
              </P>
              <P>
                Ask where the company&apos;s help desk is, nights included. The rule generally requires the client&apos;s consent before a
                U.S. office sends return information to a preparer in another country.{" "}
                <Cite s={G.taxExceptions}>301.7216-2(c) and (d)</Cite>{" "}If anyone with access is outside the United States, talk to an
                attorney before you give it to them.
              </P>
            </>
          ),
        },
        {
          title: "What to settle in the contract",
          body: (
            <>
              <P>
                Most IT companies have their own agreement. Read it beside this list, ask about anything that&apos;s missing, and have
                an attorney look before you sign. For a tax office, the FTC rule requires the first one. The rest are our suggestions.
              </P>
              <Named
                items={[
                  {
                    name: "Protecting client information",
                    body: <>That they&apos;ll put safeguards in place for it and keep them up. <Cite s={G.ftcParts}>314.4(f)(2)</Cite></>,
                  },
                  { name: "Tax privacy notice", body: "That each person who could see return information gets the notice first, and how you'll keep a record of it." },
                  { name: "Who gets in, and from where", body: "The names, a login and second step for each, how you hear about changes, and whether anyone works outside the United States." },
                  { name: "Break-ins", body: "How many hours they have to call you if their systems or yours may have been broken into, and who they call." },
                  { name: "The work", body: "What's included, and that anything extra needs your approval and a price first." },
                  { name: "Backups", body: "How often they restore a test file, and that they send you the result." },
                  { name: "Your accounts", body: "That your web address, email, software and backups are in your office's name, with an administrator login you hold." },
                  { name: "Yearly check", body: "That they'll answer your questions once a year and show you these things are being done." },
                  { name: "Leaving", body: "The notice period. Also when they hand over passwords, recovery keys and records, remove their software and delete your client information." },
                ]}
              />
            </>
          ),
        },
        {
          title: "If they'll also be your Qualified Individual",
          body: (
            <>
              <P>
                The FTC rule wants one named person in charge of security. It calls that person the Qualified Individual, and lets it
                be someone at an outside company. If you do that, three things stay with your office:{" "}
                <Cite s={G.ftcParts}>314.4(a)(1) to (3)</Cite>
              </P>
              <List
                items={[
                  "You're still responsible for following the rule.",
                  "You name a senior person in your office to direct and oversee them. In a small office that's usually the owner.",
                  "You require their company to keep a security program of its own that protects you.",
                ]}
              />
              <P>
                Being your IT company doesn&apos;t give them this job. Get a named person to agree to it in writing.
                {linkIsUp("/blog/who-can-be-the-qualified-individual") && (
                  <>
                    {" "}
                    <TextLink href="/blog/who-can-be-the-qualified-individual">Who can hold it, with wording for your plan</TextLink>
                  </>
                )}
              </P>
            </>
          ),
        },
        {
          title: "Two answers side by side",
          body: (
            <>
              <Example title="A made-up office choosing between two companies">
                <P>
                  Alder Street Tax is invented, and so are both companies. Three people work there. The owner, June, sends the
                  same questions to Company A and Company B.
                </P>
              </Example>
              <Table
                caption="How two made-up IT companies answered"
                head={["June asked", "Company A", "Company B"]}
                body={[
                  ["Who can get in?", "“Any of our technicians.”", "Two names, each with their own login and a second step."],
                  ["Last test restore for a client?", "“Backups run every night.”", "“Tuesday. We can send you a sample report.”"],
                  ["Where is the help desk?", "Outside the United States after 6 p.m.", "In the office until 6 p.m. Nobody answers at night."],
                  ["Will you take the tax privacy notice?", "“We've never heard of that.”", "“We hadn't heard of it. Send it over and we'll both sign.”"],
                  ["How do we leave?", "A three-year term.", "Thirty days' notice, and they hand over the passwords."],
                ]}
              />
              <P>
                June picks Company B. She gives up night support, so she adds a note to her plan about who to call after 6 p.m.
                Neither company knew about the notice, and she didn&apos;t hold that against them. What counted was whether they were
                willing to read it.
              </P>
              <P>
                Before Company B gets a login, June has an attorney check the notice and the contract, collects both signatures, and
                writes the two names in her plan.
              </P>
            </>
          ),
        },
        {
          title: "Local or national?",
          body: (
            <>
              <P>
                Neither is better for everyone. These are common differences, so ask each company instead of assuming.
              </P>
              <Table
                caption="Local and national IT companies compared"
                head={["", "A local company", "A national one"]}
                body={[
                  ["Coming to the office", "Easier to get someone at the door", "May send a contractor, or no one"],
                  ["Nights and weekends", "Often limited", "More likely to have staff on all hours"],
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
                "They say hiring them means the security rules are taken care of.",
                "They won't put the price in writing.",
                "They ask for your password by email or text.",
                "They hold your accounts in their own name.",
                "They push you to sign today.",
              ]}
            />
          ),
        },
        {
          title: "When you change companies",
          body: (
            <>
              <P>Do these in order, so you aren&apos;t locked out and the old company isn&apos;t left with a way in.</P>
              <Named
                items={[
                  {
                    name: "Before you give notice",
                    body: "Check that you hold an administrator login to your email, web address, tax software, backup and router. Find the recovery key for each encrypted computer.",
                  },
                  {
                    name: "On the last day",
                    body: "Turn off every login the old company had. Have its remote access software removed from each computer, and change any password it knew.",
                  },
                  {
                    name: "The same week",
                    body: "Restore a file from backup to be sure backups still run. Get written confirmation that the old company holds no client information. Then change the name in your security plan.",
                  },
                ]}
              />
              <P>
                The plan has to keep up with changes like this one. <Cite s={G.ftcParts}>314.4(g)</Cite>
                {linkIsUp("/blog/how-often-to-update-your-wisp") && (
                  <>
                    {" "}
                    <TextLink href="/blog/how-often-to-update-your-wisp">A half-page form for recording a change</TextLink>
                  </>
                )}
              </P>
            </>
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
                {linkIsUp("/blog/what-should-a-wisp-cost") && (
                  <>
                    {" "}If you&apos;re comparing offers for the plan itself, read{" "}
                    <TextLink href="/blog/what-should-a-wisp-cost">what a WISP should cost</TextLink>.
                  </>
                )}
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

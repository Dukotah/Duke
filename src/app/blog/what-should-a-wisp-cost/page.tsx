import { TextLink } from "@/components/compliance";
import { H3 } from "@/components/compliance/styles";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Named, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "what-should-a-wisp-cost";
export const metadata = guideMetadata(SLUG);

/** The made-up cold offer, line by line. */
const offer: { line: string; mark: string; why: React.ReactNode }[] = [
  {
    line: "FINAL NOTICE: your firm's security plan is overdue.",
    mark: "Sales pressure",
    why: (
      <>
        A stranger can&apos;t know whether you have a plan, and a seller can&apos;t set you a legal deadline.{" "}
        <TextLink href="/blog/is-there-a-wisp-deadline">Is there a WISP deadline?</TextLink>
      </>
    ),
  },
  {
    line: "You can't renew your PTIN until your WISP is on file.",
    mark: "Not what the form says",
    why: (
      <>
        Line 11 of the form says you&apos;re “aware that paid tax return preparers are required by law to create and maintain
        a written information security plan.” You check Yes or No. It doesn&apos;t ask you to attach the plan.
        The duty to have one is real, and it comes from the FTC rule. <Cite s={[G.formW12, G.ftcWritten]} />
      </>
    ),
  },
  {
    line: "Your complete custom plan arrives in 24 hours. No call needed.",
    mark: "Ask how",
    why: (
      <>
        Quick is fine. But if nobody asks where your client files are or who can open them, the plan can&apos;t describe your
        office. The IRS says “there is no one-size-fits-all WISP.” <Cite s={G.irsTemplate}>Publication 5708, page 3</Cite>
      </>
    ),
  },
  {
    line: "Includes the yearly penetration test the law requires of every tax office.",
    mark: "Wrong",
    why: (
      <>
        A penetration test is a hired, planned break-in attempt. That part of the rule doesn&apos;t apply if you hold
        information on fewer than 5,000 people. Larger offices can use continuous monitoring instead.{" "}
        <Cite s={[G.ftcExempt, G.ftcParts]} />{" "}
        <TextLink href="/blog/penetration-test-small-tax-office">Does a small tax office need one?</TextLink>
      </>
    ),
  },
  {
    line: "Once you sign up, the responsibility is ours.",
    mark: "Wrong",
    why: (
      <>
        You can hire an outside person to run your security program. The rule says you still “retain responsibility.”{" "}
        <Cite s={G.ftcParts}>314.4(a)(1)</Cite>
      </>
    ),
  },
  {
    line: "Only $599 if you pay by midnight.",
    mark: "Sales pressure",
    why: "Your office will need the same plan tomorrow. Ask for the offer in writing, and take a day to read it.",
  },
  {
    line: "A $299 yearly renewal keeps your plan valid.",
    mark: "Ask what you get",
    why: (
      <>
        The rule has no yearly renewal, and a plan doesn&apos;t run out on a set date. You do have to adjust it when your
        office changes in a way that matters, or when your testing or risk review turns something up. The IRS sample also calls for a yearly review. Paying someone to do that
        work can make sense. Paying to keep the same file doesn&apos;t.{" "}
        <Cite s={[G.ftcParts, G.irsTemplate]} />
      </>
    ),
  },
  {
    line: "To get started, reply with your EFIN and your computer password.",
    mark: "Stop here",
    why: (
      <>
        Nobody needs either one to write a plan. Don&apos;t reply.{" "}
        <TextLink href="/blog/email-asking-for-efin-letter">What to do with an email that asks about your EFIN</TextLink>.
      </>
    ),
  },
  {
    line: "You'll get a Word copy that you can change yourself.",
    mark: "Good",
    why: "This is worth paying for. Get it into the agreement.",
  },
];

const QUESTIONS = `Before we decide, please answer these in writing.

1. Who will talk to us about how our office works, and for how long?
2. What exactly will we have when you're done? Please list each document.
3. Which settings will you turn on with us, and which are left for us to do?
4. What is the total price for the first year? For each year after that?
5. What do we get for the yearly fee, and what happens if we stop paying it?
6. Will we get a copy we can edit, and can we keep it if we leave?
7. Will you be able to see any client information? If so, how will you protect it?
8. Which parts of 16 CFR 314.4 does your plan cover, and which does it leave out?
9. We hold information on about [number] people, counting past clients. Which parts of the rule are optional for us?
10. Can we see a sample plan for an office our size, with no real client's details in it?`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          It can cost nothing but your time, because the IRS gives away a sample plan. On December 27, 2026, posted prices we
          found ran from $39 for fill-in forms to $999 for a plan written for you. Judge an offer by how much of the work it
          takes off your hands.
        </>
      }
      lead={
        <>
          For owners of small tax offices who are deciding whether to pay for a written security plan, or who just got an
          offer by email. We sell this work, so we have a stake in your answer.{" "}
          <TextLink href="/pricing">Our prices are posted here</TextLink>.
        </>
      }
      sources={[G.irsTemplate, G.ftcWritten, G.ftcParts, G.ftcExempt, G.safeguardsWho, G.formW12]}
      read="December 27, 2026"
      related={[
        "how-to-fill-in-the-irs-security-plan-template",
        "wisp-example-one-person-tax-office",
        "is-my-wisp-good-enough",
        "how-to-choose-an-it-company-sonoma-county",
      ]}
      next={{ title: "See how much work your office has left before you pay anyone" }}
      sections={[
        {
          title: "Start with the free route",
          body: (
            <>
              <P>
                <Src s={G.irsTemplate} />{" "}is a sample plan with blanks to fill in. It was made to help “tax professionals,
                particularly smaller practices.” There&apos;s no charge for it, and the rule doesn&apos;t say you have to hire
                anyone to write yours. <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>.
              </P>
              <P>
                Your cost is time. Our estimate for one person starting from nothing, with information on fewer than 5,000
                people, is about 10 hours. About two and a half of
                those are for putting the plan together. The rest go to listing where client files are, turning on
                protections, checking your outside companies and training. A five-person office might need about 15 hours,
                also our estimate.
              </P>
              <P>
                We have a <TextLink href="/blog/how-to-fill-in-the-irs-security-plan-template">guide to filling in the IRS sample</TextLink>{" "}
                and <TextLink href="/blog/wisp-example-one-person-tax-office">a filled-in plan with a one-week schedule</TextLink>.
                Both are free. If you work alone and don&apos;t mind paperwork, try them before you pay anyone, including us.
              </P>
            </>
          ),
        },
        {
          title: "Posted prices on December 27, 2026",
          body: (
            <>
              <P>
                We searched for WISP services for tax offices that day and opened the pages of 10 sellers that post a price.
                This isn&apos;t the whole market. We compete with these companies, so we don&apos;t name or rank them. We read
                their pages and didn&apos;t test what they sell. Our own prices aren&apos;t in the table.{" "}
                <TextLink href="/pricing">See them on our price page</TextLink>.
              </P>
              <Table
                caption="Posted prices for written security plans, read December 27, 2026"
                head={["What you'd be buying", "Posted price", "Over three years", "What to know"]}
                body={[
                  ["The IRS sample", "Free", "Free", "You do all the writing and all the setup."],
                  [
                    "Fill-in forms (1 seller)",
                    "$39",
                    "$39 or $117",
                    "The page called it a one-time cost in one place and a yearly price in another.",
                  ],
                  [
                    "A website that builds a plan from your answers (2 sellers)",
                    "$69.99 or $249 a year",
                    "About $210, or $747",
                    "You answer the questions. The $249 price was for up to two users. That seller offers one-on-one help for $595 more, paid once.",
                  ],
                  [
                    "A plan someone writes for you, paid once (4 sellers)",
                    "$500, $699, $749 and up, or $999",
                    "The same, if you do the updates",
                    "The $500 page called it a launch price. The $749 price was for up to five users. The $699 page didn't say whether there's a renewal. The $999 page said there's none.",
                  ],
                  [
                    "A plan someone writes for you, paid yearly (2 sellers)",
                    "$399 or $999 a year",
                    "$1,197 or $2,997",
                    "The $999 price includes changes all year. The $399 seller charges $100 a year more for upkeep, and its page also showed a $299 summer deal.",
                  ],
                  [
                    "A monthly security service that includes a written plan (1 seller)",
                    "$75 a month for one device, and $50 for each one after that",
                    "$2,700 for one computer. $6,300 for three.",
                    "It also includes security software and people watching your computers, so compare it with other security services. The same seller's $45 plan comes with a WISP template instead.",
                  ],
                ]}
              />
              <P>
                The three-year figures are our arithmetic. They use the regular price, assume it stays the same, and leave out extras and
                discounts.
              </P>
            </>
          ),
        },
        {
          title: "What the price should include",
          body: (
            <>
              <P>
                The rule tells you to “develop, implement, and maintain” your security program. <Cite s={G.ftcWritten} />{" "}
                Writing the plan is the first of those. Find out which of the three an offer covers.
              </P>
              <Table
                caption="The three parts of the work, and how an offer might cover them"
                head={["Part of the work", "A document only", "Done with you"]}
                body={[
                  [
                    "Write the plan",
                    "You get a finished file, sometimes after a call.",
                    "Someone learns how your office works first. The plan names your people, devices and programs.",
                  ],
                  [
                    "Put it in place",
                    "You get a list of what to do next.",
                    "Someone turns on second login steps and encryption with you, sorts out who can open what, and trains your staff.",
                  ],
                  [
                    "Keep it going",
                    "You get a reminder, or nothing.",
                    "Someone checks that things are still on, writes down the date, and updates the plan when the office changes.",
                  ],
                ]}
              />
              <P>
                A document alone can be a fair purchase if you&apos;ll do the rest yourself. The trouble comes when the plan says
                every laptop is encrypted and nobody has looked.{" "}
                <TextLink href="/blog/is-my-wisp-good-enough">Ten questions to test a finished plan</TextLink>.
              </P>
              <H>Work out whether it saves you money</H>
              <P>
                Divide the price by what an hour of your time is worth. The answer is how many hours the seller has to save you
                before you come out ahead.
              </P>
              <Table
                caption="Hours an offer has to save you to pay for itself"
                head={["Price", "If your hour is worth $60", "If your hour is worth $150"]}
                body={[
                  ["$399", "About 6.7 hours", "About 2.7 hours"],
                  ["$699", "About 11.7 hours", "About 4.7 hours"],
                  ["$999", "About 16.7 hours", "About 6.7 hours"],
                ]}
              />
              <P>
                Set that against our estimate of 10 hours for all the work in a one-person office. At $60 an hour, a $699
                document can&apos;t pay for itself in time. At $150 an hour it could, if it saves you about five hours. Only about two and a half
                of the 10 are for putting the plan together, so ask which other hours it saves. Count the
                hours you&apos;d spend answering the seller&apos;s questions too. You may still choose to pay because you want a
                second pair of eyes, or because you know you&apos;ll never sit down and do it.
              </P>
            </>
          ),
        },
        {
          title: "A cold offer, marked up",
          body: (
            <>
              <P>
                We made this offer up. It isn&apos;t copied from any company. Each line is followed by what we&apos;d write in the
                margin.
              </P>
              <ol className="divide-y divide-hairline border-y border-hairline">
                {offer.map((o) => (
                  <li key={o.line} className="py-4">
                    <p className={H3}>“{o.line}”</p>
                    <p className="mt-1.5 max-w-[65ch] text-[1.0625rem] leading-relaxed text-zinc-300">
                      <strong className="text-copper-bright">{o.mark}.</strong> {o.why}
                    </p>
                  </li>
                ))}
              </ol>
              <P>
                One bad line doesn&apos;t prove an offer is a scam. A request for a password or your EFIN is reason enough to stop. For
                the rest, send the questions below and see what comes back.
              </P>
            </>
          ),
        },
        {
          title: "Questions to send before you pay",
          body: (
            <>
              <P>Paste these into a reply. Ask us the same ones.</P>
              <CopyText title="Ten questions for a WISP seller" text={QUESTIONS} />
              <P>
                For question 9, <TextLink href="/blog/under-5000-clients-ftc-safeguards">count your clients first</TextLink>. A
                seller who knows the rule should be able to name the four parts that drop away under 5,000 people.
              </P>
            </>
          ),
        },
        {
          title: "What to look for in the agreement",
          body: (
            <>
              <Named
                items={[
                  { name: "The work, listed", body: "Each document, visit and setting, and what's left for you to do." },
                  {
                    name: "The whole price",
                    body: "The first payment, any yearly or monthly fee, how to cancel, and whether it renews by itself.",
                  },
                  { name: "A finish date", body: "And what happens to your money if the work is late or never arrives." },
                  { name: "Your copy", body: "A file you can edit, that stays yours after you stop paying." },
                  {
                    name: "How they get into your computers",
                    body: "Who can connect, when, and how that access ends. You should be able to type your own passwords.",
                  },
                  {
                    name: "A promise to protect client information, if they can see any",
                    body: (
                      <>
                        A company that is “permitted access to customer information” while working for you is your service
                        provider. The rule says to choose one that can protect it, put that in the contract, and check on them
                        from time to time. <Cite s={[G.safeguardsWho, G.ftcParts]} />
                      </>
                    ),
                  },
                ]}
              />
              <P>
                Be wary of a promise that you&apos;ll pass any inspection. A seller can&apos;t know what your office will do after
                they leave. If the contract is long or you&apos;re unsure about a term, ask an attorney before you sign.
              </P>
            </>
          ),
        },
        {
          title: "When paying makes sense",
          body: (
            <List
              items={[
                "You've had the IRS sample open for months and it's still blank.",
                "You have several people, and nobody has time to set up their logins and laptops.",
                "You can write the plan, but you don't know how to turn on what it calls for. Pay for that part only.",
                "Your plan is written and a few items are still open. You need a small job, so don't buy a new plan.",
                <>
                  You already pay an IT company. Ask it first what it would charge, and{" "}
                  <TextLink href="/blog/who-can-be-the-qualified-individual">who would be in charge</TextLink>.
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}

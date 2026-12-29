import { TextLink } from "@/components/compliance";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "who-can-be-the-qualified-individual";
export const metadata = guideMetadata(SLUG);

const NAME_SELF = `Who is in charge of security

[Name], [owner or job title], is our Qualified Individual under 16 CFR 314.4(a), starting [date]. [Name] oversees this security plan, carries it out and makes sure everyone here follows it. Where the IRS sample plan says Data Security Coordinator, we mean the same person.

Two-step login is required on every system that holds client information or connects to one that does. [Name] must approve in writing, before we use it, any other login method, and only if it is about as secure or more. [Name] must also review and approve any other protection we use where encryption isn't feasible.

[Name of helper or IT company] helps with [tasks]. [Name] stays in charge of the whole plan.

If [Name] is away or ill, [stand-in] will [tasks, such as calling our IT company and turning off a login]. If [Name] will be gone for more than [number] days, the owner will decide in writing who is the Qualified Individual until they return.

[Name] speaks for the office if client information is lost or stolen.

Signed: [owner]    Date: [date]
Signed: [Qualified Individual, if not the owner]    Date: [date]`;

const NAME_OUTSIDER = `Who is in charge of security

[Person's name] of [company] is our Qualified Individual under 16 CFR 314.4(a), starting [date]. [Person's name] oversees this security plan, carries it out and makes sure everyone here follows it.

Two-step login is required on every system that holds client information or connects to one that does. [Person's name] must approve in writing, before we use it, any other login method, and only if it is about as secure or more. [Person's name] must also review and approve any other protection we use where encryption isn't feasible.

Our office remains responsible for following the FTC Safeguards Rule.

[Name], [owner or senior person here], directs and oversees [person's name]. They meet every [number] months and keep a dated note of what was decided.

Our contract with [company], dated [date], requires it to keep an information security program that protects our office as 16 CFR Part 314 requires.

If [person's name] is away or leaves [company], [company] will tell us by [how soon], and [name of our owner or senior person] will decide in writing who takes over.

Signed: [owner]    Date: [date]
Signed: [Qualified Individual]    Date: [date]`;

const REPORT = `YEARLY SECURITY REPORT

Office: [name]     Year covered: [dates]
From: [name], Qualified Individual     To: [owner or senior officer, or "the security file"]
Date: [date]

1. Overall, how is our security plan doing? [answer]
2. Are we following the FTC Safeguards Rule? [yes, or list each part we aren't meeting yet]
3. Risk assessment: [when it was last updated, and the biggest risks]
4. What we decided to do about those risks: [decisions, and who made them]
5. Outside companies: [who we checked, and any problem]
6. Results of testing: [what was tested, when, what was found and what was fixed]
7. Security events: [what happened and what we did, or "none that we know of"]
8. What should change: [change, who does it, by when]

Read by: [owner or senior officer]     Date: [date]
What they decided: [answer]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Either can do it. The FTC rule asks for one named person who knows enough for an office like yours, and it
          doesn&apos;t name a license, degree or job title. If you pick someone outside the office, you still answer for the
          rule, and someone senior in your office has to oversee them.
        </>
      }
      lead="For owners of small tax offices who are filling in the name at the top of a security plan. Below are the titles you'll run into, what the job includes, and wording to copy."
      sources={[G.ftcParts, G.ftcExempt, G.ftcRulemaking, G.ftcGuide, G.irsTemplate, G.irs3112]}
      read="December 27 and 28, 2026"
      related={[
        "wisp-example-one-person-tax-office",
        "wisp-example-office-with-employees",
        "how-often-to-update-your-wisp",
        "how-to-choose-an-it-company-sonoma-county",
      ]}
      next={{ title: "Named someone? See what's left to do" }}
      sections={[
        {
          title: "What “qualified” means",
          body: (
            <>
              <P>
                The rule tells you to “designate a qualified individual responsible for overseeing and implementing your
                information security program.” That program is your written security plan, or{" "}
                <TextLink href="/blog/what-is-a-wisp">WISP</TextLink>, and the work of following it.{" "}
                <Cite s={G.ftcParts}>314.4(a)</Cite>
              </P>
              <P>
                The FTC&apos;s guide says: “The person doesn&apos;t need a particular degree or title. What matters is
                real-world know-how suited to your circumstances.” <Cite s={G.ftcGuide} />
              </P>
              <P>
                How much know-how depends on the office. The FTC says the person at a firm “with a very small and simple
                information system will need less training and expertise” than one at a firm with a large, complex system.{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70282</Cite>
              </P>
              <P>
                The rule has no line that says “the owner may do it.” It also has nothing that rules the owner out, and the
                IRS says it covers tax offices “regardless of size.” We read that to mean that if you work alone and can do
                the job, you can name yourself. <Cite s={G.irsTemplate}>IRS Publication 5708, page 2</Cite>
              </P>
              <H>Pick one person</H>
              <P>
                The rule wants a single person, so write a person&apos;s name and not just “our IT company.” Others can do
                parts of the work. The job can also sit beside other duties. The FTC requires “only that one individual assume
                the ultimate responsibility for overseeing and enforcing the program.”{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70283</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Six titles, and which ones you need",
          body: (
            <>
              <P>
                The FTC rule, the IRS sample plan (Publication 5708) and the IRS e-file application each use their own names.
                We read the first two rows as the same job. The last three have to do with e-filing, and holding one doesn&apos;t make someone your
                Qualified Individual.
              </P>
              <Table
                caption="Security and e-file titles, where they come from and whether they are required"
                head={["Title", "What the person does", "Do you need one?", "Who can it be?"]}
                body={[
                  [
                    "Qualified Individual",
                    <>
                      Oversees, carries out and enforces the security plan. <Cite s={G.ftcParts}>FTC rule, 314.4(a)</Cite>
                    </>,
                    "Yes. It's required at any size.",
                    "You, an employee, or someone at an outside company.",
                  ],
                  [
                    "Data Security Coordinator (DSC)",
                    <>
                      Will “implement, supervise, and maintain the WISP.”{" "}
                      <Cite s={G.irsTemplate}>IRS sample plan, page 7</Cite>
                    </>,
                    "The job, yes. The title, no. The rule doesn't use it.",
                    "The same person. The sample assumes an employee, but the FTC rule also allows an outsider.",
                  ],
                  [
                    "Public Information Officer (PIO)",
                    <>
                      The “one voice” that speaks for the firm to clients, police and the news, such as after a breach.{" "}
                      <Cite s={G.irsTemplate}>IRS sample plan, page 13</Cite>
                    </>,
                    "No. The IRS sample suggests it. The FTC rule doesn't mention it.",
                    "You or someone else you choose. The sample says that in most firms of two or more practitioners, the DSC and PIO “should be different individuals.”",
                  ],
                  [
                    "Principal",
                    <>
                      The owner, partner or officer listed on the IRS e-file application.{" "}
                      <Cite s={G.irs3112}>Publication 3112, page 6</Cite>
                    </>,
                    "Only if your firm applies to e-file.",
                    "In a sole proprietorship, the owner. Partnerships, corporations and LLCs have their own lines in the publication.",
                  ],
                  [
                    "Responsible Official",
                    <>
                      Has authority over e-filing at a location and is the first point of contact with the IRS.{" "}
                      <Cite s={G.irs3112}>Publication 3112, page 6</Cite>
                    </>,
                    "It's a role on the e-file application. The publication doesn't say it must be someone other than the Principal.",
                    <>
                      Someone with that authority who meets the IRS rules on age, citizenship or permanent residence, and any
                      state or local licensing. A Principal has to meet them too.{" "}
                      <Cite s={G.irs3112}>Publication 3112, page 5</Cite>
                    </>,
                  ],
                  [
                    "Primary Contact",
                    <>
                      Answers IRS questions about the application and e-file problems.{" "}
                      <Cite s={G.irs3112}>Publication 3112, page 6</Cite>
                    </>,
                    "Yes, on each e-file application.",
                    "It may be a Principal or Responsible Official.",
                  ],
                ]}
              />
              <P>
                The IRS sample plan adds to the mix-up. Its heading for the DSC and PIO is “Identified Responsible Officials,”
                which isn&apos;t the e-file role. If you work alone, your own name will usually go in every row you need.
              </P>
              <P>
                Keep the two lists apart when someone leaves. The security plan is yours to change. A change to the names on
                your e-file application has to reach the IRS within 30 days.{" "}
                <Cite s={G.irs3112}>Publication 3112, page 12</Cite>
              </P>
            </>
          ),
        },
        {
          title: "What the job includes",
          body: (
            <>
              <P>The rule gives the Qualified Individual these tasks by name:</P>
              <List
                items={[
                  <>
                    Oversee the plan, carry it out and enforce it. <Cite s={G.ftcParts}>314.4(a)</Cite>
                  </>,
                  <>
                    Review and approve another protection if you decide encryption isn&apos;t feasible somewhere.{" "}
                    <Cite s={G.ftcParts}>314.4(c)(3)</Cite>
                  </>,
                  <>
                    Approve in writing any login method used in place of a second step. The other method has to be about as secure, or more.{" "}
                    <Cite s={G.ftcParts}>314.4(c)(5)</Cite>
                  </>,
                  <>
                    Report in writing at least once a year, if you hold information on 5,000 or more people.{" "}
                    <Cite s={G.ftcParts}>314.4(i)</Cite>
                  </>,
                ]}
              />
              <H>Are you ready to do it?</H>
              <P>The rule has no test. These questions are our suggestion. Can you:</P>
              <List
                items={[
                  "List every place client information is kept, including phones and paper?",
                  "Say who can open each of those places, and turn off a login the same day?",
                  "Check that the second login step and encryption are on?",
                  "Tell whether a backup worked?",
                  "Say who you'd call first if a laptop went missing?",
                  "Tell a coworker, or the owner, to stop doing something unsafe?",
                ]}
              />
              <P>
                If one or two are a “no,” get help with those parts, learn them, and keep the job. If most are a “no,” and you
                don&apos;t expect that to change, look for someone else to hold it.
              </P>
            </>
          ),
        },
        {
          title: "If you choose your IT person",
          body: (
            <>
              <P>
                Fixing your computers doesn&apos;t make someone your Qualified Individual. You have to name them, and they
                should agree to the whole job. When that person works for an outside company, the rule leaves three duties with
                your office. <Cite s={G.ftcParts}>314.4(a)(1) to (3)</Cite>
              </P>
              <Numbered
                items={[
                  {
                    title: "You stay responsible for following the rule",
                    body: <p>You can pay someone to do the work. The FTC&apos;s guide says “the buck still stops with you.”</p>,
                  },
                  {
                    title: "Someone senior in your office directs and oversees them",
                    body: (
                      <p>
                        In a small office that&apos;s usually the owner. The FTC says this overseer “does not
                        need to be qualified to coordinate the information security program him or herself.” They do need to
                        know what the office needs and what is being done about it. <Cite s={G.ftcRulemaking}>86 FR 70283</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "You require their company to protect you too",
                    body: (
                      <p>
                        The company has to keep a security program of its own that protects your office the way the rule asks.
                        Put that in the contract. The rule already requires contract terms on safeguards for any company that
                        handles your client information. <Cite s={G.ftcParts}>314.4(f)(2)</Cite>
                      </p>
                    ),
                  },
                ]}
              />
              <P>Before you sign, get answers to these in writing:</P>
              <List
                items={[
                  "Which person will hold the job, and who covers for them?",
                  "Will they look after paper files, staff training and your other software companies, or only the computers?",
                  "How often will they sit down with you, and what will they give you in writing?",
                  "If they recommend something they also sell, will they tell you?",
                ]}
              />
              <P>
                You can also split it. Keep the job yourself and have the IT company do the technical tasks. Our guide to{" "}
                <TextLink href="/blog/how-to-choose-an-it-company-sonoma-county">choosing an IT company</TextLink>{" "}
                has more questions to ask.
              </P>
            </>
          ),
        },
        {
          title: "A two-person office, filled in",
          body: (
            <>
              <Example title="A made-up office: one preparer and one office manager">
                <P>
                  This office is invented. Rosa Sample owns it and prepares the returns. Theo Sample runs the front desk and
                  sets up the logins. An outside IT company looks after the computers.
                </P>
                <Named
                  items={[
                    {
                      name: "Qualified Individual: Theo",
                      body: "He knows where the files are and who can open them. Rosa puts in writing that he can say no to anyone, including her.",
                    },
                    {
                      name: "Technical work: the IT company",
                      body: "It sets up encryption, updates and backups. Theo checks each month that they're working. The company's contract says how it will protect client information.",
                    },
                    {
                      name: "Speaking for the office: Rosa",
                      body: "If there's a breach, Theo works on the problem while Rosa talks to clients. She uses the IRS sample's idea of two people for two jobs.",
                    },
                    {
                      name: "E-file application: Rosa",
                      body: "She's a sole proprietor, so she's the Principal. Naming Theo in the security plan doesn't change that application.",
                    },
                    {
                      name: "When Theo is out: Rosa",
                      body: "She has the IT company's number and can turn off a login. If he'll be gone more than two weeks, she names herself in writing until he's back.",
                    },
                  ]}
                />
              </Example>
              <P>
                Rosa could have named herself instead. She chose Theo because he already does most of the work. She still owns
                the office, so it still has to follow the rule if he misses something.
              </P>
              <H>Cover for when you&apos;re ill</H>
              <P>
                The rule doesn&apos;t say you need a stand-in. We suggest one, because a stolen laptop won&apos;t wait until
                you&apos;re well. If you work alone, ask someone you trust to make calls for you. Give them your IT
                company&apos;s number and a page that says what to do first. They don&apos;t need to open client files for that.
              </P>
            </>
          ),
        },
        {
          title: "Do you owe a yearly written report?",
          body: (
            <>
              <P>
                Not if you hold information on fewer than 5,000 people. The yearly report is in
                314.4(i), and the rule says that part doesn&apos;t apply below that number. You still have to name the person. <Cite s={G.ftcExempt} />
              </P>
              <P>
                Count current and former clients, and count people, not returns.{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to do the count</TextLink>.
              </P>
              <P>
                At 5,000 or more, the report is required at least once a year. It goes to your board. With no board, it goes to
                “a senior officer responsible for your information security program.” It covers how the program is doing,
                whether you&apos;re following the rule, and anything important that happened or should change.{" "}
                <Cite s={G.ftcParts}>314.4(i)</Cite>
              </P>
              <P>
                The rule doesn&apos;t say what to do if you&apos;re both the Qualified Individual and the only owner. We suggest
                writing the report anyway, dating it and keeping it with your plan. Ask an attorney if you want a firm answer.
              </P>
              <P>
                The IRS sample plan has something different: a review of the plan itself “at least annually.” That&apos;s a good
                habit at any size. <Cite s={G.irsTemplate}>IRS sample plan, page 7</Cite>{" "}
                <TextLink href="/blog/how-often-to-update-your-wisp">A one-page yearly review</TextLink>{" "}
                has a form to copy.
              </P>
            </>
          ),
        },
        {
          title: "What a yearly written report looks like, filled in two ways",
          body: (
            <>
              <P>
                The rule asks for two things: how the program is doing and whether you&apos;re following the rule, and any
                &ldquo;material matters,&rdquo; meaning things important enough for the owner to know. It lists examples of those, and
                the FTC says you don&apos;t have to include every one. It also says the rule doesn&apos;t call for &ldquo;overly detailed
                reports.&rdquo; <Cite s={[G.ftcParts, G.ftcRulemaking]}>314.4(i) and 86 FR 70299</Cite>
              </P>
              <P>
                Both offices below are made up, and both hold information on more than 5,000 people. Jordan works for an outside company
                and reports to Alma, who owns the first office. Marcus owns the second office and is its Qualified Individual.
              </P>
              <Table
                caption="Two made-up yearly security reports, one from an outside Qualified Individual to the owner and one an owner wrote for the file"
                head={["Topic", "Jordan's report to Alma", "Marcus's report for his file"]}
                body={[
                  ["From, to and date", "From Jordan to Alma. December 10, 2026.", "From Marcus to the security file. December 11, 2026."],
                  [
                    "Overall status",
                    "The plan is in use. Encryption and the second login step are on for everyone. Old paper files are the weak spot.",
                    "The plan is in use. The second login step is on for everyone. Two new laptops were encrypted before they were used.",
                  ],
                  [
                    "Are we following the rule?",
                    "One part isn't met. The scanning company's contract says nothing about protecting client information.",
                    "One part isn't met. The rule calls for a scan for weak spots at least every six months here. The second one is late.",
                  ],
                  [
                    "Risk assessment",
                    "Updated in October. The biggest risk is fake emails to staff.",
                    "Updated in September. New risk: one preparer now works from home.",
                  ],
                  [
                    "Decisions about risks",
                    "Alma approved a locked room for the paper files and a second training talk in February.",
                    "I gave the preparer at home an office laptop and limited her to her own clients.",
                  ],
                  [
                    "Outside companies",
                    "Six checked. Five have security terms in their contracts. The scanning company doesn't.",
                    "Four checked. All have security terms in their contracts.",
                  ],
                  [
                    "Results of testing",
                    "The July penetration test found an old remote login. It was shut off and tested again. Scans in March and September found missing updates, now installed.",
                    "The January penetration test found nothing serious. The March scan found one old program, now removed.",
                  ],
                  [
                    "Security events",
                    "One. A preparer typed her password into a fake page in February. It was changed within the hour, and the sign-in record shows nobody else got in.",
                    "None that I know of.",
                  ],
                  [
                    "What should change",
                    "Get the contract terms by January 15, 2027, or change companies. Alma agreed on December 10.",
                    "Run the late scan on December 18. Put both 2027 scans on the calendar.",
                  ],
                ]}
              />
              <P>
                Write down what isn&apos;t done, as both reports do. The report doesn&apos;t excuse a missing part, so put a name and
                a date on each fix. If the gap is serious, talk to an attorney.
              </P>
              <CopyText title="Blank yearly report" text={REPORT} />
            </>
          ),
        },
        {
          title: "Wording to copy into your plan",
          body: (
            <>
              <P>
                Use the first one if the person works in your office, including if it&apos;s you. Use the second for someone at
                an outside company. Change any line that isn&apos;t true for you. If you work alone, take out the second signature.
              </P>
              <CopyText title="You or an employee" text={NAME_SELF} />
              <CopyText title="Someone at an outside company" text={NAME_OUTSIDER} />
              <P>
                In the second one, don&apos;t delete the lines about staying responsible, overseeing the person, or the
                company&apos;s own security program. The rule requires all three. If one isn&apos;t true yet, fix that before
                you sign. <Cite s={G.ftcParts}>314.4(a)(1) to (3)</Cite>
              </P>
              <P>
                The rule doesn&apos;t ask for signatures here. We suggest them so nobody is surprised to learn they have the
                job. When the person changes, write a new page and keep the old one.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import { cfr, type Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, H, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "what-is-a-wisp";
export const metadata = guideMetadata(SLUG);

const S = {
  who: { label: "16 CFR 314.2", href: cfr(16, "314.2") },
  practiceOffice: {
    label: "IRS practice office, Issue 2026-22",
    href: "https://www.irs.gov/pub/opr-taxpros/issue-number-2026-22-how-to-be-a-careful-wisper.pdf",
  },
  volunteerSites: { label: "IRS Publication 4299", href: "https://www.irs.gov/pub/irs-pdf/p4299.pdf" },
  treasuryProposal: {
    label: "Treasury's 2024 proposal",
    href: "https://www.federalregister.gov/documents/2024/12/26/2024-29371/regulations-governing-practice-before-the-internal-revenue-service",
  },
} as const satisfies Record<string, Source>;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          A WISP is a written plan for keeping your clients&apos; information safe. WISP stands for Written Information
          Security Plan. You may also hear it called a data security plan. If you&apos;re in the
          business of preparing income tax returns, federal rules say you need one, even if you work alone.
        </>
      }
      lead={
        <>
          This page is for anyone who prepares returns, keeps books or runs a small tax office and has just been told they
          need a WISP. It covers who has to have one, what goes in it and how to start for free. Know that already?{" "}
          <TextLink href="#find-your-situation-and-what-to-read-next">Find your situation</TextLink>.
        </>
      }
      sources={[
        S.who,
        G.ftcWritten,
        G.ftcParts,
        G.ftcExempt,
        G.ftcRulemaking,
        G.abaCase,
        G.irsTemplate,
        G.irs4557,
        S.practiceOffice,
        S.volunteerSites,
        S.treasuryProposal,
      ]}
      read="December 28, 2026"
      related={[
        "wisp-example-one-person-tax-office",
        "do-you-need-a-wisp-to-renew-your-ptin",
        "under-5000-clients-ftc-safeguards",
        "how-to-fill-in-the-irs-security-plan-template",
      ]}
      next={{ title: "See which parts of a plan you already have" }}
      sections={[
        {
          title: "Do you need one?",
          body: (
            <>
              <P>Find the row closest to your situation. If two rows fit, use the one that says yes. If you&apos;re an attorney, use the last row.</P>
              <Table
                caption="Who needs a written security plan, by situation"
                head={["Your situation", "Need one?", "What the sources say"]}
                body={[
                  [
                    "You prepare returns for pay, on your own",
                    "Yes",
                    <>
                      The FTC was asked to leave out sole proprietors and declined. It said whether a business “is operated by a
                      single individual is not determinative.” <Cite s={G.ftcRulemaking}>86 FR 70276 to 70277</Cite>
                    </>,
                  ],
                  [
                    "You're an enrolled agent who prepares returns",
                    "Yes",
                    <>
                      The rule covers a “tax preparation service that is in the business of completing income tax returns.” It has
                      no exception for enrolled agents. <Cite s={S.who}>314.2(h)(2)(viii)</Cite>
                    </>,
                  ],
                  [
                    "You run a CPA firm that prepares returns",
                    "Yes",
                    <>
                      The same line starts with “An accountant or other tax preparation service.” The rule has no exception for a
                      CPA license. <Cite s={S.who}>314.2(h)(2)(viii)</Cite>
                    </>,
                  ],
                  [
                    "You prepare returns for pay from home",
                    "Yes",
                    <>
                      The rule makes no exception for a home office. Client records count “whether in paper, electronic,
                      or other form,” so a file drawer at home is included. <Cite s={S.who}>314.2(d)</Cite>
                      {linkIsUp("/blog/home-based-tax-preparer-wisp") && (
                        <>
                          {" "}
                          <TextLink href="/blog/home-based-tax-preparer-wisp">What a home plan says</TextLink>
                        </>
                      )}
                    </>,
                  ],
                  [
                    "You do a few paid returns on the side",
                    "Not settled. We'd treat it as yes",
                    <>
                      The rule leaves out businesses “not significantly engaged” in financial activities. It gives no number of
                      returns. <Cite s={S.who}>314.2(h)(3)(iv)</Cite>
                    </>,
                  ],
                  [
                    "You keep books and don't prepare returns",
                    "Not settled",
                    <>
                      The rule doesn&apos;t name bookkeepers. If you handle client records for a tax office, that office has to
                      require safeguards from you by contract. <Cite s={G.ftcParts}>314.4(f)</Cite>
                      {linkIsUp("/blog/do-bookkeepers-need-a-wisp") && (
                        <>
                          {" "}
                          <TextLink href="/blog/do-bookkeepers-need-a-wisp">Our bookkeeper guide</TextLink>{" "}
                          goes through each case.
                        </>
                      )}
                    </>,
                  ],
                  [
                    "You volunteer at a VITA or TCE free tax site",
                    "The site needs one",
                    <>
                      This comes from the IRS program. Sites, except some self-service ones, “must prepare an annual security plan
                      to safeguard taxpayer data.” They can use the program&apos;s own Form 15272. Volunteers have to know what the plan
                      says. If you also prepare returns for pay, the FTC rule still applies to that work,
                      so your own office needs its own plan. <Cite s={S.volunteerSites}>Publication 4299, pages 10 and 11</Cite>
                    </>,
                  ],
                  [
                    "You're an attorney who prepares returns",
                    "Not settled. Ask an attorney who knows this rule",
                    <>
                      The rule doesn&apos;t name attorneys. In 2024 the Treasury Department wrote that practitioners “who also
                      prepare returns have a legal obligation” to follow it. <Cite s={S.treasuryProposal} />{" "}
                      Attorneys are one kind of practitioner. <Cite s={S.practiceOffice} />{" "}
                      A 2005 court ruling points the other way. There&apos;s more on that{" "}
                      <TextLink href="#what-isn-t-settled">further down</TextLink>.
                    </>,
                  ],
                ]}
              />
              <H>If you work for someone else&apos;s tax office</H>
              <P>
                As we read the rule, the duty is on the business. If all your returns go through your employer, the office
                needs the plan and you follow it. Ask to read it. If you also take paid clients of your own, look at the rows above for that work.
              </P>
            </>
          ),
        },
        {
          title: "Is it an IRS rule or an FTC rule?",
          body: (
            <>
              <P>
                It&apos;s an FTC rule, called the Safeguards Rule. It comes from a 1999 banking law that has a part on
                protecting customers&apos; information, and it treats a tax preparation business as a “financial
                institution.” <Cite s={S.who}>314.2(h)</Cite>{" "}
                That&apos;s why a one-person tax office is under the same rule as a finance company.
              </P>
              <P>
                The rule says you must have an “information security program that is written in one or more readily accessible
                parts.” <Cite s={G.ftcWritten}>314.3(a)</Cite>{" "}
                It never uses the word WISP. That&apos;s the name the IRS uses for the same document. IRS papers also call it a
                “data security plan.” <Cite s={G.irs4557}>Publication 4557, page 4</Cite>{" "}
                All of these names mean the same plan.
              </P>
              <H>The main requirement for a tax preparer</H>
              <P>
                You must “develop, implement, and maintain” a written security program that fits your office.{" "}
                <Cite s={G.ftcWritten}>314.3(a)</Cite>{" "}
                In plain words, write the plan, do what it says and keep it up to date. The rule then lists what the
                plan has to include, such as one person in charge, a look at your own risks, a second step at login, encryption, staff training
                and checks on the outside companies you use. <Cite s={G.ftcParts} />
              </P>
              <P>
                You hear about it from the IRS because the IRS reminds preparers and publishes a free sample plan. Its own
                practice office says the law is “enforced by the FTC” and “requires tax return preparers to create and maintain a
                written information security program (aka a WISP).” <Cite s={S.practiceOffice} />
              </P>
              <P>
                The PTIN form mentions the plan too.{" "}
                <TextLink href="/blog/do-you-need-a-wisp-to-renew-your-ptin">Our PTIN renewal guide</TextLink>{" "}
                shows what the form asks and what it doesn&apos;t.
              </P>
            </>
          ),
        },
        {
          title: "What goes in it",
          body: (
            <>
              <P>
                The rule has a longer list, but most of it comes down to six plain questions.{" "}
                <Cite s={G.ftcParts} />{" "}
                The right-hand column shows how a made-up preparer, working alone at home, might begin each answer. A real plan says more under each one.
              </P>
              <Table
                caption="Six questions a security plan answers, with a made-up example"
                head={["The plan says", "A made-up solo preparer might write"]}
                body={[
                  [
                    <>
                      Who is in charge of it
                      {linkIsUp("/blog/who-can-be-the-qualified-individual") && (
                        <>
                          .{" "}
                          <TextLink href="/blog/who-can-be-the-qualified-individual">Who can do the job</TextLink>
                        </>
                      )}
                    </>,
                    "I'm responsible for this plan and for keeping it up to date.",
                  ],
                  [
                    "What client information you have, and where",
                    "Client files are in my tax software, my email, one laptop, one backup drive and a locked cabinet.",
                  ],
                  [
                    "What could go wrong",
                    "The laptop could be stolen. Someone could get into my email. I could send a return to the wrong person.",
                  ],
                  [
                    "What you do to protect it",
                    "The laptop is encrypted. My email and tax software ask for a code as well as a password. I shred old paper on a set schedule.",
                  ],
                  [
                    "Who else can get to it, and what they've agreed to",
                    "My IT person can reach the laptop. Our contract says how he protects client files. I have no staff to train, so I keep up my own training.",
                  ],
                  [
                    "How you check it, and what you do after a breach",
                    "I check these items on the first Monday of each month and write down the date. The numbers to call are on the last page.",
                  ],
                ]}
              />
              <P>
                Write only what&apos;s true of your office. If something isn&apos;t done yet, say so and put a date beside it. For
                every requirement with its rule number, see{" "}
                <TextLink href="/tax-security#rule">the full list</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "How long it has to be, and where it goes",
          body: (
            <>
              <P>
                The rule sets no page count. It says the plan has to be “appropriate to your size and complexity,” the work you do
                and how sensitive the information is. <Cite s={G.ftcWritten}>314.3(a)</Cite>
              </P>
              <P>
                The IRS says “a sole practitioner can use a more abbreviated and simplified plan than a 10-partner accounting
                firm.” <Cite s={G.irsTemplate}>Publication 5708, page 3</Cite>{" "}
                It can be more than one file. A short plan with a separate device list and vendor list is fine, as long as you can
                find them all.
              </P>
              <P>
                The FTC rule has no step for sending your plan to anyone or having it approved. Volunteer tax sites are
                different. A local IRS office has to approve theirs before the site opens.{" "}
                <Cite s={S.volunteerSites}>Publication 4299, page 11</Cite>
              </P>
              <P>
                Keep it where you and your staff
                can open it. The IRS publication also recommends a copy outside the office or in the cloud.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 3</Cite>{" "}
                A client, an insurer or an agency could still ask about it.
                {linkIsUp("/blog/who-can-ask-to-see-your-wisp") && (
                  <>
                    {" "}
                    <TextLink href="/blog/who-can-ask-to-see-your-wisp">Who can ask, and what to show them</TextLink>
                  </>
                )}
              </P>
              <P>
                You also have to keep it current. The rule says to adjust it after a big change in the business, or when your
                checks turn up a problem. <Cite s={G.ftcParts}>314.4(g)</Cite>{" "}
                The IRS sample says to review it at least once a year. <Cite s={G.irsTemplate}>Publication 5708, page 5</Cite>
                {linkIsUp("/blog/how-often-to-update-your-wisp") && (
                  <>
                    {" "}
                    <TextLink href="/blog/how-often-to-update-your-wisp">When to update it</TextLink>{" "}
                    has examples and a form.
                  </>
                )}
              </P>
            </>
          ),
        },
        {
          title: "What a small office can skip",
          body: (
            <>
              <P>
                If you hold information on fewer than 5,000 consumers, you can skip four things: the written version of the risk
                assessment, constant monitoring or yearly break-in tests, the written incident plan and the yearly written report.{" "}
                <Cite s={G.ftcExempt} />
              </P>
              <P>
                You still need the written security plan, and you still have to think through your risks. You also still have
                to tell the FTC about a breach of unencrypted information on 500 or more people.{" "}
                <Cite s={G.ftcParts}>314.4(j)</Cite>{" "}
                So keep a short list of who to call, even without the full incident plan.
              </P>
              <P>
                The count includes past clients whose files you kept, so check before you skip anything.{" "}
                <Cite s={G.ftcRulemaking}>FTC explanation, footnote 344</Cite>{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count, and what stays</TextLink>{" "}
                has a worked example.
              </P>
            </>
          ),
        },
        {
          title: "Three ways to get one",
          body: (
            <>
              <Table
                caption="Three ways to get a written security plan"
                head={["Way", "What you get", "What's left to you"]}
                body={[
                  [
                    "Fill in the free IRS sample",
                    <>
                      <Src s={G.irsTemplate} />, a sample plan with blanks and six attachments. It was written with smaller
                      practices in mind.
                    </>,
                    <>
                      Some lines promise things a small office may not do, so read each one and change it to what you do.
                      {linkIsUp("/blog/how-to-fill-in-the-irs-security-plan-template") && (
                        <>
                          {" "}
                          <TextLink href="/blog/how-to-fill-in-the-irs-security-plan-template">Our template guide</TextLink>{" "}
                          lists the ones to look at.
                        </>
                      )}
                    </>,
                  ],
                  [
                    "Work from a finished example",
                    <>
                      <TextLink href="/blog/wisp-example-one-person-tax-office">A filled-in plan for a one-person office</TextLink>,
                      free to copy. If you have staff, <TextLink href="/sample-plan">our sample plan</TextLink>{" "}
                      shows the records a made-up three-person office keeps.
                    </>,
                    "Change every line to match your own office. Someone else's plan with your name on it doesn't describe how you work.",
                  ],
                  [
                    "Pay someone to help",
                    <>
                      Someone to write it with you and set up what it describes. We sell this, and{" "}
                      <TextLink href="/tax-security#prices">our prices are posted</TextLink>.
                      {linkIsUp("/blog/what-should-a-wisp-cost") && (
                        <>
                          {" "}
                          <TextLink href="/blog/what-should-a-wisp-cost">How to judge any offer</TextLink>, ours included.
                        </>
                      )}
                    </>,
                    "You stay responsible for the plan. Read it before you sign, and make sure you could explain it.",
                  ],
                ]}
              />
              <P>
                Tax software isn&apos;t a fourth way. It can help protect what&apos;s inside the software, but your email, paper
                files, devices and staff are still yours to cover.
                {linkIsUp("/blog/does-tax-software-cover-your-wisp") && (
                  <>
                    {" "}
                    <TextLink href="/blog/does-tax-software-cover-your-wisp">What tax software covers</TextLink>{" "}
                    shows the split.
                  </>
                )}
              </P>
              <H>If you&apos;re starting today</H>
              <Numbered
                items={[
                  {
                    title: "Write down who is in charge",
                    body: <p>In a one-person office that&apos;s you. Put your name and today&apos;s date at the top of a page.</p>,
                  },
                  {
                    title: "List every place client information sits",
                    body: (
                      <p>
                        Include email, phones, backup drives, paper and websites. Most of the plan comes out of this list.
                      </p>
                    ),
                  },
                  {
                    title: "Turn on a second login step",
                    body: (
                      <p>
                        Start with email and tax software.{" "}
                        <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Which logins need a second step</TextLink>{" "}
                        covers the rest.
                      </p>
                    ),
                  },
                  {
                    title: "Open the example or the IRS sample and fill it in",
                    body: <p>Use your list from step 2. Mark anything you haven&apos;t done as “not yet,” with a date.</p>,
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Find your situation, and what to read next",
          body: (
            <Named
              items={[
                {
                  name: "Something has already gone wrong",
                  body: (
                    <>
                      Call your insurer and your IT person, and don&apos;t wipe anything. Then see{" "}
                      <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
                      {linkIsUp("/blog/first-day-lost-laptop-suspicious-login") && (
                        <>
                          {" "}
                          <TextLink href="/blog/first-day-lost-laptop-suspicious-login">What to do on the first day</TextLink>{" "}
                          has the rest.
                        </>
                      )}
                    </>
                  ),
                },
                linkIsUp("/blog/home-based-tax-preparer-wisp") && {
                  name: "I do 40 returns from my kitchen table, and my niece helps",
                  body: (
                    <>
                      <TextLink href="/blog/home-based-tax-preparer-wisp">Working from home</TextLink>{" "}
                      shows what the plan has to say about your house. If your niece can open client files, she goes in the plan too, and{" "}
                      <TextLink href="/blog/wisp-training-small-tax-office">she needs some training</TextLink>.
                    </>
                  ),
                },
                linkIsUp("/blog/wisp-example-office-with-employees") && {
                  name: "I have a few employees",
                  body: (
                    <>
                      <TextLink href="/blog/wisp-example-office-with-employees">A finished plan for an office with a few employees</TextLink>{" "}
                      is there to copy from.
                    </>
                  ),
                },
                linkIsUp("/blog/tax-office-risk-assessment-example") && {
                  name: "I'm writing the plan",
                  body: (
                    <>
                      After the example and the template guide above, use{" "}
                      <TextLink href="/blog/tax-office-risk-assessment-example">the risk assessment example</TextLink>{" "}
                      to work out what could go wrong in your office.
                    </>
                  ),
                },
                linkIsUp("/blog/starting-a-tax-practice-security") && {
                  name: "I'm opening my first office",
                  body: (
                    <>
                      <TextLink href="/blog/starting-a-tax-practice-security">Starting a tax practice</TextLink>{" "}
                      puts the setup and the plan in order, one week from start to finish.
                    </>
                  ),
                },
                linkIsUp("/blog/is-my-wisp-good-enough") && {
                  name: "I already have a plan",
                  body: (
                    <>
                      <TextLink href="/blog/is-my-wisp-good-enough">Is it good enough?</TextLink>{" "}
                      has ten questions to ask it.
                    </>
                  ),
                },
                linkIsUp("/blog/is-there-a-wisp-deadline") && {
                  name: "I saw a deadline in an ad",
                  body: (
                    <>
                      <TextLink href="/blog/is-there-a-wisp-deadline">Is there a WISP deadline?</TextLink>{" "}
                      lists the real dates.
                    </>
                  ),
                },
                {
                  name: "Clients email me their W-2s",
                  body: (
                    <>
                      <TextLink href="/blog/can-clients-email-tax-documents">Can clients email you their tax documents?</TextLink>{" "}
                      has messages you can send them.
                    </>
                  ),
                },
                {
                  name: "I need to set things up",
                  body: (
                    <>
                      <TextLink href="/blog/why-your-business-needs-mfa">How to add a second step to your logins</TextLink>{" "}
                      and <TextLink href="/blog/how-to-back-up-your-small-business-data">how to back up your files</TextLink>{" "}
                      go step by step.
                    </>
                  ),
                },
                linkIsUp("/blog/seasonal-staff-logins-tax-season") && {
                  name: "I hire help for tax season",
                  body: (
                    <>
                      <TextLink href="/blog/seasonal-staff-logins-tax-season">Seasonal staff logins</TextLink>{" "}
                      covers their first day, their training and their last day.
                    </>
                  ),
                },
                {
                  name: "We use AI tools",
                  body: (
                    <>
                      <TextLink href="/blog/ai-for-professional-services-sonoma-county">AI tools and client tax information</TextLink>{" "}
                      has a short staff policy to copy.
                    </>
                  ),
                },
                linkIsUp("/blog/efin-shows-too-many-returns") && {
                  name: "The IRS shows more returns than I filed",
                  body: (
                    <>
                      Start with <TextLink href="/blog/efin-shows-too-many-returns">your firm&apos;s EFIN count</TextLink>{" "}
                      or <TextLink href="/blog/ptin-shows-returns-you-did-not-prepare">your own PTIN count</TextLink>.
                    </>
                  ),
                },
                linkIsUp("/blog/client-return-rejected-already-filed") && {
                  name: "A client's return was rejected because one was already filed",
                  body: (
                    <>
                      <TextLink href="/blog/client-return-rejected-already-filed">What to do about the reject</TextLink>{" "}
                      has the steps for that day.
                    </>
                  ),
                },
              ].filter((i) => i !== false)}
            />
          ),
        },
        {
          title: "What isn't settled",
          body: (
            <>
              <P>
                You may read elsewhere that everyone who touches a tax document needs a WISP. The sources we read don&apos;t go
                that far. If one of these is you, an attorney can tell you how the rule applies.
              </P>
              <Named
                items={[
                  {
                    name: "How few returns is too few",
                    body: (
                      <>
                        The rule doesn&apos;t say. Its examples of businesses that aren&apos;t “significantly engaged” are shops,
                        such as a grocery store that cashes a check for a shopper. None is a tax preparer.{" "}
                        <Cite s={S.who}>314.2(h)(4)</Cite>{" "}
                        We suggest a short plan anyway, because even one return has a Social Security number on it.
                      </>
                    ),
                  },
                  {
                    name: "Bookkeeping only",
                    body: (
                      <>
                        The IRS sample says “tax and accounting professionals” are covered “regardless of size.”{" "}
                        <Cite s={G.irsTemplate}>Publication 5708, page 2</Cite>{" "}
                        The FTC&apos;s own example is narrower. It describes someone in the business of completing income tax returns.
                      </>
                    ),
                  },
                  {
                    name: "Attorneys",
                    body: (
                      <>
                        In 2005 a federal appeals court ruled that the FTC couldn&apos;t apply the same law&apos;s privacy rules to
                        attorneys practicing law. <Cite s={G.abaCase} />{" "}
                        The case didn&apos;t decide anything on security plans. The Treasury statement in the table came later, in the
                        explanation of a proposed rule, so it isn&apos;t a rule itself. We found nothing that settles it for a law office
                        that prepares returns.
                      </>
                    ),
                  },
                  {
                    name: "Business returns only",
                    body: (
                      <>
                        Two parts of the rule point different ways. Its tax preparer example says “income tax returns” and
                        doesn&apos;t leave out business ones. <Cite s={S.who}>314.2(h)(2)(viii)</Cite>{" "}
                        But in 2021 the FTC wrote that the rule “applies only to transactions” that are for personal, family or
                        household purposes. It was explaining the rule for a different kind of business.{" "}
                        <Cite s={G.ftcRulemaking}>86 FR 70276</Cite>{" "}
                        We found nothing from the FTC on an office that prepares only business returns, so ask an attorney. Business files
                        often hold owners&apos; Social Security numbers too, so we&apos;d write the plan either way.
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}

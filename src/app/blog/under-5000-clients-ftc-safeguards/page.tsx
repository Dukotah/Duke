import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "under-5000-clients-ftc-safeguards";
export const metadata = guideMetadata(SLUG);

const S = {
  privacyNotice: { label: "12 CFR 1016.9", href: "https://www.ecfr.gov/current/title-12/section-1016.9" },
  irs5709: { label: "IRS Publication 5709", href: "https://www.irs.gov/pub/irs-pdf/p5709.pdf" },
  excelDuplicates: {
    label: "Microsoft's page on removing duplicates",
    href: "https://support.microsoft.com/en-us/excel/get-started/filter-for-unique-values-or-remove-duplicate-values",
  },
  massachusetts: { label: "201 CMR 17.00", href: "https://www.sec.state.ma.us/reg_pub/pdf/200/201017.pdf" },
} as const satisfies Record<string, Source>;

const COUNT_SHEET = `CLIENT COUNT FOR THE FTC'S 5,000 LINE (16 CFR 314.6)

Office: [name]
Date of this count: [date]
Counted by: [name]

Places we looked
Tax software, years [first year] to [last year]
Client portal and cloud storage: [names]
Email: [accounts]
Computers, backups and old drives: [list]
Paper files, on site and in storage: [places]
Files from another preparer: [where from, or none]

Each person is counted once, however many years or returns we hold.

A. Individual clients we served this year: [number]
B. Former individual clients whose information we still hold: [number]
C. Clients, A plus B: [number]
D. Spouses not already counted: [number]
E. Dependents not already counted: [number]
F. Anyone else whose personal details we hold, not already counted: [number]
G. Everyone on file, C plus D plus E plus F: [number]

Result (keep one)
[ ] G is 4,999 or less. We are under the line in 314.6.
[ ] C is 4,999 or less, but G is 5,000 or more. We treat all four parts as required until an attorney advises us.
[ ] C is 5,000 or more. All four parts apply to us.
[ ] We haven't finished, or what we couldn't count could bring G to 5,000. We treat all four parts as required for now.

How we removed repeats: [for example, matched on Social Security number]
Anything we could not count, and why: [note, or none]
Next count due: [date], or sooner if we take over another preparer's files

Signed: [owner or person in charge]
Date: [date]`;

const PLAN_NOTE = `Size of our client files

On [date] we counted the people whose information we hold, including former clients. We counted each person once. The total was [number], counting spouses, dependents and everyone else on file.

Because this is fewer than 5,000 consumers, the FTC Safeguards Rule does not require us to follow 16 CFR 314.4(b)(1), (d)(2), (h) or (i). See 16 CFR 314.6. All other parts of the rule still apply to us.

This count is only for the federal rule. Our clients live in [states]. We asked [attorney] on [date] what those states require.

We have chosen to keep these optional parts anyway: [list them, or write "none"].

[Name] will count again by [date], and whenever we take over files from another preparer. If the total reaches 5,000, we will add the four parts to this plan.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Count people, not returns. Include every current and former client whose information you still hold, once each. If
          the total is fewer than 5,000, four parts of the FTC Safeguards Rule don&apos;t apply to you. You still need a
          written security plan, and state rules can still apply.
        </>
      }
      lead={
        <>
          For owners of small tax offices who have heard they&apos;re exempt and want to know from what. There&apos;s a worked
          count below, and a blank count sheet to copy.
        </>
      }
      sources={[
        G.ftcExempt,
        G.ftcParts,
        G.safeguardsWho,
        G.ftcWritten,
        G.ftcRulemaking,
        S.privacyNotice,
        G.irsTemplate,
        S.irs5709,
        S.excelDuplicates,
        S.massachusetts,
        G.caBreachLaw,
      ]}
      read="December 27, 2026"
      related={[
        "what-is-a-wisp",
        "wisp-example-one-person-tax-office",
        "tax-office-risk-assessment-example",
        "how-long-tax-preparers-keep-client-files",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "See what your office still has to do" }}
      sections={[
        {
          title: "What the rule counts",
          body: (
            <>
              <P>
                The whole exemption is one sentence. It says four paragraphs of the rule “do not apply to financial
                institutions that maintain customer information concerning fewer than five thousand consumers.” The rule
                treats a business that prepares tax returns as a financial institution.{" "}
                <Cite s={[G.ftcExempt, G.safeguardsWho]} />
              </P>
              <P>
                The FTC explained how it reads that sentence when it issued the rule. It counts “all individual consumers
                about which a financial institution maintains customer information, including both current and former
                customers.” It also says 100 transactions with one customer count as one consumer.{" "}
                <Cite s={G.ftcRulemaking}>The FTC&apos;s 2021 explanation, footnote 344</Cite>
              </P>
              <P>For a tax office, that means:</P>
              <List
                items={[
                  "Ten years of returns for one person is one person.",
                  <>
                    Paper counts, and so does a file another company stores for you. The rule covers records “in paper,
                    electronic, or other form” that are kept “by or on behalf of you.”{" "}
                    <Cite s={G.safeguardsWho}>314.2(d)</Cite>
                  </>,
                  "Exactly 5,000 is over the line. The rule says fewer than 5,000.",
                ]}
              />
              <P>
                The exemption doesn&apos;t mention staff size, income or the number of returns you file. A one-person office
                with many years of old files can be over the line.
              </P>
              <P>
                The written security plan, often called a WISP, is required on either side of the line.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>
              </P>
            </>
          ),
        },
        {
          title: "Do past clients count?",
          body: (
            <>
              <P>
                Yes, for as long as you hold their information. The FTC&apos;s words are “both current and former
                customers,” and neither the rule nor that note gives a year when an old client stops counting.{" "}
                <Cite s={G.ftcRulemaking}>Footnote 344</Cite>
              </P>
              <Table
                caption="Whether a past client counts toward 5,000"
                head={["The past client", "Count them?"]}
                body={[
                  ["Left six years ago, and the return is still in your tax software", "Yes, once."],
                  ["Only in a box in storage, or on an old backup drive", "Yes. Where you keep it doesn't matter."],
                  ["Came with a practice you bought, and never hired you", "We'd count them. You hold their file, and the rule doesn't say to leave them out."],
                  ["Everything about them has been destroyed, backups included", "No."],
                  ["Left, then came back this year", "Once, as a current client."],
                ]}
              />
              <P>
                So counting only this season&apos;s clients can put you on the wrong side of the line.
              </P>
            </>
          ),
        },
        {
          title: "Spouses, dependents and business clients",
          body: (
            <>
              <P>
                The rule doesn&apos;t say how to count these people in a tax office, and we found no FTC statement that does.
                So make two counts. The first is your individual clients. The second is everyone on file. If both are under
                5,000, the open question doesn&apos;t change your answer.
              </P>
              <Table
                caption="How to count spouses, dependents and business clients"
                head={["Who", "What the sources say", "What we suggest"]}
                body={[
                  [
                    "Both spouses on a joint return",
                    <>
                      Not settled for this count. A separate federal rule, on privacy notices, talks about “two or more
                      consumers” who “jointly obtain” a service. That points toward counting two.{" "}
                      <Cite s={S.privacyNotice}>12 CFR 1016.9(h)</Cite>
                    </>,
                    "Count both. The one you didn't list as the client goes in the second count.",
                  ],
                  [
                    "Children and other dependents",
                    <>
                      Not settled. A consumer is someone who “obtains or has obtained” a service from you, and a child on a
                      parent&apos;s return may not have. But you do hold the child&apos;s details.{" "}
                      <Cite s={G.safeguardsWho}>314.2(b)</Cite>
                    </>,
                    "Put them in the second count.",
                  ],
                  [
                    "A corporation or partnership",
                    <>
                      A consumer is “an individual” who gets a service “primarily for personal, family, or household
                      purposes.” A company isn&apos;t an individual. <Cite s={G.safeguardsWho}>314.2(b)</Cite>
                    </>,
                    "Don't count the company. Count its owner if you also do the owner's own return.",
                  ],
                  [
                    "Partners, shareholders, employees and trust beneficiaries named in a client's file",
                    "Not settled.",
                    "Put them in the second count.",
                  ],
                  [
                    "Someone who sent documents and never hired you",
                    <>
                      Not settled for tax work. The rule&apos;s own examples do count people who only applied for a personal loan
                      or asked about financial advice. <Cite s={G.safeguardsWho}>314.2(b)(2)</Cite>
                    </>,
                    "Put them in the second count, or safely get rid of what they sent if you have no reason to keep it.",
                  ],
                ]}
              />
              <P>
                The second count is the cautious one. It may be higher than the rule asks for.
              </P>
            </>
          ),
        },
        {
          title: "How to do the count",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "List every place you keep client information",
                    body: (
                      <p>
                        Include old years in your tax software, the client portal, cloud folders, email, backup drives, the
                        computer in the closet, paper files and any storage unit. If you bought another preparer&apos;s
                        practice, include those files too.
                      </p>
                    ),
                  },
                  {
                    title: "Get one list of clients for each tax year",
                    body: (
                      <p>
                        Look in your tax software for a client list or report you can save as a spreadsheet. Ask the
                        software&apos;s support line if you can&apos;t find it. You need the client, the spouse and the
                        dependents, with something that tells two people with the same name apart. This list may hold names and
                        Social Security numbers, so keep it on an encrypted office computer and don&apos;t email it.
                      </p>
                    ),
                  },
                  {
                    title: "Put every person on a separate row",
                    body: (
                      <p>
                        A joint return with two children becomes four rows. Add one column that says client, spouse, dependent
                        or other, and one for the tax year. Leave out companies.
                      </p>
                    ),
                  },
                  {
                    title: "Remove the repeats",
                    body: (
                      <>
                        <p>
                          Match on Social Security or taxpayer number if you have it. If you match on names alone, someone who
                          changed their name is counted twice, and two people who share a name are counted once.
                        </p>
                        <p>
                          In Excel, work on a copy, because the repeats are deleted for good. Write every number the same way,
                          with or without dashes, or Excel may miss a match. Move rows with no number to another sheet and count
                          those by hand.
                        </p>
                        <p>
                          Sort by the client or spouse column, A to Z, and then by tax year, newest first. Excel keeps the first
                          row of each set of repeats, so a child who later became a client is counted as a client. Select the
                          whole list, choose Data, then Remove Duplicates, and tick only the number column.{" "}
                          <Cite s={S.excelDuplicates} />
                        </p>
                        <p>
                          In the rows that are left, a client whose tax year is the latest one you&apos;ve worked on is a
                          current client. A client with only older years is a former one.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Add people who are only on paper or in email",
                    body: (
                      <p>
                        Go through the old cabinets and check each name against the list. If there are too many to check, count
                        everyone named in each folder as a new person. That will probably make your total too high, which is the
                        safe direction.
                      </p>
                    ),
                  },
                  {
                    title: "Write down the totals, then delete the working list",
                    body: (
                      <p>
                        That spreadsheet now holds nearly every client&apos;s name and number in one file. When you
                        finish, delete it, along with any copies and the reports you saved from your tax software. Then empty the
                        recycle bin. Keep only the count sheet, which has no names on it.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                The rule doesn&apos;t say how often to count. We suggest once a year after tax season, and again whenever you take
                over another preparer&apos;s files.
              </P>
            </>
          ),
        },
        {
          title: "A worked count",
          body: (
            <>
              <Example title="A made-up office: 500 clients a year for 10 years">
                <P>
                  This office is invented. It has prepared about 500 individual returns a year for 10 years, and it has never
                  thrown a file away. Most clients come back each year.
                </P>
                <P>
                  After removing repeats, it finds 500 clients from this year and 340 former clients. Those files also name 390
                  spouses and 610 dependents who aren&apos;t already on the client list. It prepares returns for some small companies too.
                  Their owners are all on the list already, and it holds no details about anyone else at those companies.
                </P>
              </Example>
              <Table
                caption="Right and wrong ways to count the made-up office"
                head={["Method", "The sum", "Total", "Is it right?"]}
                body={[
                  [
                    "Returns on file",
                    "500 returns × 10 years",
                    "5,000",
                    "No. It counts a loyal client 10 times, and puts the office over the line by mistake.",
                  ],
                  [
                    "This year's clients",
                    "500",
                    "500",
                    "No. It leaves out 340 people whose files are still in the office.",
                  ],
                  [
                    "Clients, once each",
                    "500 current + 340 former",
                    "840",
                    "Yes. This is the first count.",
                  ],
                  [
                    "Clients and spouses",
                    "840 + 390",
                    "1,230",
                    "A step on the way to the cautious count.",
                  ],
                  [
                    "Everyone on file",
                    "1,230 + 610 dependents",
                    "1,840",
                    "Yes. This is the second, cautious count.",
                  ],
                ]}
              />
              <P>
                Both counts, 840 and 1,840, are well under 5,000. This office can treat the four parts as optional without
                settling the question about spouses and dependents.
              </P>
            </>
          ),
        },
        {
          title: "A count sheet to copy",
          body: (
            <>
              <P>
                The rule doesn&apos;t ask you to file anything to use the exemption, and it doesn&apos;t ask for a count sheet. We
                suggest keeping one with your plan, so you can show how you got your number. Want the adding done for you? Use{" "}
                <TextLink href="/tools/5000-client-count">the free counter</TextLink>.
              </P>
              <CopyText title="Client count sheet" text={COUNT_SHEET} />
            </>
          ),
        },
        {
          title: "What your number means",
          body: (
            <>
              <Table
                caption="What to do with your two counts"
                head={["Your counts", "What it means", "What to do"]}
                body={[
                  [
                    "Both are under 5,000",
                    "The four parts don't apply to you.",
                    "Decide which ones to keep anyway. Do everything else in the rule.",
                  ],
                  [
                    "Clients under 5,000, everyone on file 5,000 or more",
                    "The rule doesn't settle it.",
                    "Ask an attorney. Until you have an answer, treat all four parts as required.",
                  ],
                  [
                    "Clients alone are 5,000 or more",
                    "The whole rule applies.",
                    "Add the four parts to your plan.",
                  ],
                  [
                    "You can't tell yet",
                    "You don't know whether you're exempt.",
                    "Treat nothing as optional until you've finished the count.",
                  ],
                ]}
              />
              <P>
                If you grow past the line, the exemption gives no grace period. If you&apos;re getting close, start on the four
                parts early.
              </P>
            </>
          ),
        },
        {
          title: "The four parts you can skip, and what stays",
          body: (
            <>
              <P>
                Each part you can skip has a related duty that stays. <Cite s={[G.ftcExempt, G.ftcParts]} />
              </P>
              <Table
                caption="The four optional parts under 5,000 consumers, and what stays"
                head={["Optional under 5,000", "Still required"]}
                body={[
                  [
                    "A written risk assessment with the rule's three set parts, 314.4(b)(1)",
                    <>
                      Work out what could go wrong with client information and whether your protections are enough. Do it again
                      from time to time. 314.4(b) and (b)(2).
                      {linkIsUp("/blog/tax-office-risk-assessment-example") && (
                        <>
                          {" "}Our{" "}
                          <TextLink href="/blog/tax-office-risk-assessment-example">risk assessment example</TextLink>{" "}
                          shows one way.
                        </>
                      )}
                    </>,
                  ],
                  [
                    "Continuous monitoring, or yearly penetration tests (a hired expert tries to break in) plus vulnerability assessments (checks for known weak spots) at least every six months, 314.4(d)(2)",
                    "Regularly test or check that your main protections work, such as updates, antivirus and logins. 314.4(d)(1). Keep activity records for the people who use your systems, and watch for misuse. 314.4(c)(8)",
                  ],
                  [
                    "A written incident response plan that covers seven set topics, 314.4(h)",
                    <>
                      Tell the FTC about certain breaches that involve 500 or more consumers, as soon as possible and no later than
                      30 days after you discover them. 314.4(j).
                      State law and the IRS have their own deadlines. See{" "}
                      <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell after a breach</TextLink>.
                    </>,
                  ],
                  [
                    "A written report, at least once a year, from the person in charge of security to the board or a senior officer, 314.4(i)",
                    "Put one qualified person in charge. 314.4(a). In a small office that can be the owner. Update the plan when things change. 314.4(g)",
                  ],
                ]}
              />
              <H>Everything else also stays</H>
              <P>This is the rest of the list for an office of any size.</P>
              <Checklist
                items={[
                  { item: "A written security plan that fits your office", cite: "314.3(a)", href: G.ftcWritten.href },
                  { item: "Only the right people can open client information, and you review who they are", cite: "314.4(c)(1)", href: G.ftcParts.href },
                  { item: "You know what data, people, devices and systems you have, and you keep track of them. A list is the simplest way", cite: "314.4(c)(2)", href: G.ftcParts.href },
                  { item: "Client information is encrypted when stored and when sent outside the office. Where that isn't feasible, it's protected another way that works and that the person in charge has approved", cite: "314.4(c)(3)", href: G.ftcParts.href },
                  { item: "You check the security of the software you use for client information", cite: "314.4(c)(4)", href: G.ftcParts.href },
                  { item: "A second step at login, or an equal or stronger control approved in writing", cite: "314.4(c)(5)", href: G.ftcParts.href },
                  { item: "A way to safely get rid of old client information, and a regular look at how long you keep it", cite: "314.4(c)(6)", href: G.ftcParts.href },
                  { item: "A procedure for changes, such as new computers or software", cite: "314.4(c)(7)", href: G.ftcParts.href },
                  { item: "Security training for staff, and someone with real security know-how, on staff or outside, who keeps it current", cite: "314.4(e)", href: G.ftcParts.href },
                  { item: "Vendors chosen with care, with security in the contract, and checked again later", cite: "314.4(f)", href: G.ftcParts.href },
                ]}
              />
              <P>
                <TextLink href="/tax-security">Our tax office page</TextLink>{" "}
                explains each of these. To see them in a finished plan, read{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">a filled-in plan for a one-person office</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "State rules can still apply under 5,000",
          body: (
            <>
              <P>
                The 5,000 line belongs to the FTC rule. A state can ask for more, and which state&apos;s rules you follow can depend on
                where your clients live. Two examples:
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Massachusetts.</strong>{" "}
                    Its rule covers “all persons that own or license personal information about a resident,” such as a name with a
                    Social Security number. It calls for a written security program that includes “identifying and assessing” risks.
                    If you have clients there, ask an attorney what it means for your office.{" "}
                    <Cite s={S.massachusetts}>17.01 to 17.03</Cite>
                  </>,
                  <>
                    <strong className="text-white">California.</strong>{" "}
                    Its breach law sets no minimum number of people for telling residents that their information was taken. The FTC
                    notice starts at 500. <Cite s={G.caBreachLaw} />
                  </>,
                ]}
              />
              <P>
                We didn&apos;t check every state. While you have your client list open for the count, write down the states your clients live in, and ask an
                attorney what those states add.
              </P>
            </>
          ),
        },
        {
          title: "Common mistakes",
          body: (
            <Named
              items={[
                {
                  name: "“We're under 5,000, so we don't need a written plan”",
                  body: (
                    <>
                      The written plan comes from 314.3, which isn&apos;t in the exemption. The FTC said exempt firms “will still
                      need to conduct risk assessments, design and implement a written information security program with the
                      required elements,” and more. <Cite s={[G.ftcWritten, G.ftcRulemaking]} />
                    </>
                  ),
                },
                {
                  name: "“We don't have to think about risk”",
                  body: (
                    <>
                      You can skip the formal written version. You still have to do the thinking, because the plan must be based
                      on it. We&apos;d write a dated page of notes anyway, since it&apos;s hard to show thinking nobody wrote
                      down. <Cite s={G.ftcParts}>314.4(b)</Cite>
                    </>
                  ),
                },
                {
                  name: "“We don't have to test anything”",
                  body: (
                    <>
                      You can skip continuous monitoring and penetration tests. You still have to check regularly that your protections work.{" "}
                      <Cite s={G.ftcParts}>314.4(d)(1)</Cite>
                      {linkIsUp("/blog/penetration-test-small-tax-office") && (
                        <>
                          {" "}Here are <TextLink href="/blog/penetration-test-small-tax-office">five tests you can do yourself</TextLink>.
                        </>
                      )}
                    </>
                  ),
                },
                {
                  name: "“We're too small to report a breach”",
                  body: (
                    <>
                      The FTC notice starts at 500 consumers, not 5,000. The made-up office above has 840 clients. If someone
                      took its whole unencrypted client file, it would have to tell the FTC.{" "}
                      <Cite s={[G.ftcParts, G.safeguardsWho]} />
                    </>
                  ),
                },
                {
                  name: "“The IRS sample plan would have told us”",
                  body: (
                    <>
                      <Src s={G.irsTemplate} />{" "}
                      doesn&apos;t mention the 5,000 line. If you started from it, look for promises about monitoring and
                      testing that you don&apos;t keep. Change them to what your office really does,
                      and make sure that still includes regular checks.
                      {linkIsUp("/blog/publication-4557-5708-and-the-ftc-rule") && (
                        <>
                          {" "}See{" "}
                          <TextLink href="/blog/publication-4557-5708-and-the-ftc-rule">where the IRS booklets differ from the rule</TextLink>.
                        </>
                      )}
                    </>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Getting rid of old files can lower the count",
          body: (
            <>
              <P>
                The FTC expected this. It wrote that a firm “may choose to dispose of information so it holds information on few
                enough consumers to qualify for exemption.” <Cite s={G.ftcRulemaking} />
              </P>
              <P>
                The rule also requires every office to have a way to safely get rid of client information no later than two years after it was last used
                to serve that client. There are exceptions. You can keep what you need for business or another legitimate
                purpose, what a law says to keep, and what can&apos;t reasonably be separated out.{" "}
                <Cite s={G.ftcParts}>314.4(c)(6)</Cite>{" "}
                {linkIsUp("/blog/how-long-tax-preparers-keep-client-files") && (
                  <>
                    Our <TextLink href="/blog/how-long-tax-preparers-keep-client-files">record-by-record table</TextLink>{" "}
                    shows how long to keep each paper.
                  </>
                )}
              </P>
              <P>
                Check how long you have to keep each kind of record before you shred or delete. Some periods don&apos;t start on the
                filing date, and some states ask for longer. If there&apos;s an open audit, complaint or lawsuit, ask an attorney first.
              </P>
              <H>When someone comes off the count</H>
              <P>
                A person comes off when you no longer hold their information anywhere. Check the tax software, portal, email,
                cloud folders, backups and paper. If you delete the return but keep a list with the person&apos;s name and Social
                Security number, you still hold information about them, so keep counting them. Even the
                fact that someone was your client can count as protected information. <Cite s={G.safeguardsWho}>314.2(o)</Cite>{" "}The shorter list still leaves less to steal.
              </P>
              <P>
                Write down what you destroyed, how and when. List it by year or box, without client names.
              </P>
            </>
          ),
        },
        {
          title: "Why you might keep the optional parts anyway",
          body: (
            <>
              <List
                items={[
                  <>
                    <strong className="text-white">The IRS suggests something close to one of them.</strong>{" "}
                    It “recommends tax professionals create a data theft response plan.” That&apos;s advice, separate from the FTC
                    rule. <Cite s={S.irs5709} />
                  </>,
                  "Your insurer or a contract may ask for a written risk assessment or an incident plan. Read your policy and the application you signed. The FTC exemption doesn't change either one.",
                  "On a bad day, a page of names, phone numbers and first steps saves time. It doesn't need to cover all seven topics in the rule to be useful.",
                  "If your count is climbing, the work will be done before you need it.",
                ]}
              />
              <P>
                In a small office, we&apos;d keep a short written risk list and a one-page incident plan. We&apos;d leave out
                yearly penetration tests unless an insurer or contract asks for them, or a check turns up something you
                can&apos;t explain.
              </P>
              <P>
                If both your counts are under 5,000, you can put this in your plan. Fill in the brackets and take out anything
                that isn&apos;t true.
              </P>
              <CopyText title="Paragraphs for your plan" text={PLAN_NOTE} />
            </>
          ),
        },
      ]}
    />
  );
}

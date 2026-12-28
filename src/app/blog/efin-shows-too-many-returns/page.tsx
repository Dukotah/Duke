import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "efin-shows-too-many-returns";
export const metadata = guideMetadata(SLUG);

const S = {
  monitor: {
    label: "the IRS page on monitoring your EFIN",
    href: "https://www.irs.gov/tax-professionals/how-to-maintain-monitor-and-protect-your-efin",
  },
  statsPictures: {
    label: "the IRS picture guide to EFIN counts",
    href: "https://www.irs.gov/pub/irs-efile/check_efin_statistics.pdf",
  },
  efinFaq: {
    label: "IRS questions and answers on EFINs",
    href: "https://www.irs.gov/e-file-providers/faqs-about-electronic-filing-identification-numbers-efin",
  },
  helpDeskManual: {
    label: "the IRS manual for its e-help Desk, 3.42.7",
    href: "https://www.irs.gov/irm/part3/irm_03-042-007",
  },
  ptinCount: { label: "the IRS page on returns per PTIN", href: "https://www.irs.gov/tax-professionals/returns-per-ptin" },
  proseriesReports: {
    label: "Intuit's page on ProSeries e-file reports",
    href: "https://accountants.intuit.com/support/en-us/help-article/electronic-filing/creating-printing-e-file-reports-proseries/L5BWA3GDW_US_en_US",
  },
} as const satisfies Record<string, Source>;

const CALL_SHEET = `CALL TO THE IRS E-HELP DESK, 866-255-0654

Firm name and EIN: [name, number]
EFIN: [number]
Caller and role on the e-file application: [name, Principal or Responsible Official]

What to say
"I'm calling to report a possible compromised EFIN. On [date], our EFIN Status page showed [number] accepted Form [type] returns. Our records show [number]. We checked for rejected returns, other computers, other software and other form types, and we can't explain the other [number]."

What to ask
1. Can you see when the extra returns were sent, and whether they are still coming in?
2. Will you make our EFIN inactive today?
3. What happens to returns we've sent that aren't accepted yet?
4. How do we get a new EFIN, and what do you need from us?
5. Should we also report this to our Stakeholder Liaison?
6. What is the case number?

Answers: [notes]
Person we spoke to: [name or ID]
Date and time: [date, time]`;

const WEEKLY_LOG = `WEEKLY EFIN COUNT

EFIN: [number]
Use one block for each form type, each week.

Date checked: [date]
Checked by: [name]
Form type and processing year: [for example, 1040, 2027]

IRS page
Transmitted: [number]
Accepted: [number]
Rejected: [number]

Our records, every computer and program added together
Transmitted: [number]
Accepted: [number]
Rejected: [number]

IRS accepted minus our accepted: [number]
IRS rejected minus our rejected: [number]
Form types on the IRS page that we don't file: [list, or none]

What explains any gap: [reason, and how we checked it]

Result (keep one)
[ ] The numbers match.
[ ] The IRS number is lower. We sent returns after its last update. Check again next week.
[ ] The IRS number was higher. We found the reason and wrote it above.
[ ] The IRS number is higher and we can't explain it. Called the e-help Desk on [date, time]. Case number: [number]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Compare the accepted returns on the IRS&apos;s EFIN Status page with the accepted returns in your tax software,
          one form type at a time. If the IRS still shows more and you can&apos;t find out why, call the IRS e-help Desk at
          866-255-0654 that day.
        </>
      }
      lead={
        <>
          For small tax offices that e-file under their own EFIN, the number the IRS gives a firm to e-file. Below are the
          ordinary reasons to rule out, words for the phone call, and a filled-in weekly log.
        </>
      }
      sources={[
        S.monitor,
        S.statsPictures,
        S.efinFaq,
        G.irs4557,
        G.irs1345,
        G.irs3112,
        S.helpDeskManual,
        G.irsBreach,
        G.irsLiaison,
        G.ftcBreachGuide,
        S.ptinCount,
        S.proseriesReports,
      ]}
      read="December 27, 2026"
      related={[
        "ptin-shows-returns-you-did-not-prepare",
        "efin-dropped-or-inactive",
        "email-asking-for-efin-letter",
        "tax-office-data-breach-who-to-tell",
        "wisp-log-and-records-to-keep",
      ]}
      next={{ title: "See what else your office should be checking" }}
      sections={[
        {
          title: "Where the IRS shows the count",
          body: (
            <>
              <P>
                Type IRS.gov into your browser yourself. Don&apos;t use a link in an email, because thieves make fake
                e-Services pages to steal passwords. Sign in to e-Services and open your e-file application. Then, in the
                IRS&apos;s words: <Cite s={S.monitor} />
              </P>
              <List
                items={[
                  "“Select your Organization.”",
                  "“Select the View/Edit icon.”",
                  "“Select EFIN Status from the menu at the top of the Application Summary Screen.”",
                  "“Locate the EFIN Stats at the bottom of the EFIN Status page.”",
                ]}
              />
              <P>
                An IRS picture guide from 2016 shows a table with one row for each form type, such as 1040, 1065 or 1120S.
                Each row has
                three totals for the year so far. The screens may look different now. <Cite s={S.statsPictures} />
              </P>
              <Table
                caption="What the three EFIN totals mean"
                head={["Column", "What it means, in our words"]}
                body={[
                  ["Transmitted YTD", "Everything sent this year, whether it was accepted or rejected."],
                  ["Accepted YTD", "Returns the IRS took in. This is the number to compare first."],
                  [
                    "Rejected YTD",
                    <>
                      Returns the IRS sent back. It treats them as not filed.{" "}
                      <Cite s={G.irs1345}>Publication 1345, page 21</Cite>
                    </>,
                  ],
                ]}
              />
              <P>
                In the IRS&apos;s sample, the 1040 row shows 51 transmitted, 50 accepted and 1 rejected. That office
                didn&apos;t
                file 51 individual returns. It filed 50.
              </P>
              <P>
                The IRS updates the numbers weekly. <Cite s={S.monitor} />{" "}
                The table in its picture guide has totals only, with no client names.
              </P>
            </>
          ),
        },
        {
          title: "Count the same thing on your side",
          body: (
            <>
              <P>
                Use acknowledgments, the replies that say each return was accepted or rejected. Don&apos;t use your client
                list.
                One client can have a personal return, a business return and an amended return.
              </P>
              <Numbered
                items={[
                  {
                    title: "Run the e-file report in your tax software",
                    body: (
                      <p>
                        Look for a report of accepted and rejected returns. ProSeries, for example, has reports named
                        Acknowledgments, Accepted Returns and Rejected Returns. It has separate ones for extensions and
                        for amended business returns, so run those too. <Cite s={S.proseriesReports} />{" "}
                        If you can&apos;t find yours, ask the software&apos;s support line for “all federal returns sent
                        under our EFIN this year.”
                      </p>
                    ),
                  },
                  {
                    title: "Include everything sent since January 1",
                    body: (
                      <p>
                        The IRS table has a column for processing year. We read that as the year you sent the return, so a
                        2024 return sent this year belongs in this year&apos;s count.
                      </p>
                    ),
                  },
                  {
                    title: "Leave out state returns",
                    body: (
                      <p>
                        Some reports mix federal and state. Every row in the IRS sample is a federal form, so count only
                        federal returns.
                      </p>
                    ),
                  },
                  {
                    title: "Compare one form type at a time",
                    body: (
                      <p>
                        Put your accepted 1040s next to the IRS&apos;s accepted 1040s, and so on down the page. A grand
                        total can hide a problem in one row. If your firm has more than one EFIN, do each one separately.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Ordinary reasons to rule out first",
          body: (
            <>
              <P>
                We found no IRS list of harmless reasons, so this one is ours. Where an IRS page backs up part of a row, we
                link to it.
              </P>
              <Table
                caption="Ordinary reasons the IRS count can be higher than yours"
                head={["Possible reason", "How to check", "What we based it on"]}
                body={[
                  [
                    "You compared Transmitted with your accepted returns",
                    "Use the Accepted column. A return rejected once and then accepted should add two to Transmitted and one to Accepted.",
                    <>
                      The IRS counts sent, accepted and rejected returns separately. <Cite s={S.statsPictures} />
                    </>,
                  ],
                  [
                    "You left out amended returns",
                    "Look for amended returns you e-filed. They're easy to miss if your software lists them in a separate report.",
                    <>
                      Amended individual returns can be e-filed for tax years 2019 and later. We found no IRS page that
                      says which row they go in.{" "}
                      <Cite s={G.irs1345}>Publication 1345, page 21</Cite>
                    </>,
                  ],
                  [
                    "Your report is older than the IRS count",
                    "Run your report again today.",
                    "Our suggestion",
                  ],
                  [
                    "Some returns were sent from another computer or program",
                    "Ask everyone who files. Check laptops, a second office, last year's software and any second tax program.",
                    "Our suggestion",
                  ],
                  [
                    "Your report leaves out prior years or business returns",
                    "Check the report's filters for year, form type and preparer.",
                    "Our suggestion",
                  ],
                  [
                    "Extensions are in one count and not the other",
                    "See if the IRS page gives them their own row. Then run your software's extension report.",
                    "We found no IRS page that says how extensions are counted.",
                  ],
                  [
                    "You're looking at a PTIN count",
                    "A PTIN count follows one preparer. An EFIN count covers everyone who files under that EFIN. Compare like with like.",
                    <>
                      The IRS keeps the two counts in different accounts.{" "}
                      <Cite s={G.irs4557}>Publication 4557, page 9</Cite>
                    </>,
                  ],
                ]}
              />
              <H>These are not ordinary reasons</H>
              <List
                items={[
                  <>
                    <strong className="text-white">Someone who left is still using your EFIN.</strong>{" "}
                    The IRS gives this as an example of invalid use: “Using an EFIN owned by a previous
                    employer.” <Cite s={S.efinFaq} />{" "}
                    See{" "}
                    <TextLink href="/blog/efin-when-your-firm-moves-or-changes#when-a-person-leaves">what to do when a person leaves</TextLink>.
                  </>,
                  <>
                    <strong className="text-white">You let a preparer outside your firm use it.</strong>{" "}
                    The IRS says providers must “never share” an
                    EFIN. <Cite s={G.irs3112}>Publication 3112, page 9</Cite>{" "}
                    Ask them to stop now. We suggest talking to an attorney before you explain this one to the IRS.
                  </>,
                  <>
                    <strong className="text-white">There&apos;s a form type you never file.</strong>{" "}
                    Treat even one as unexplained.
                  </>,
                  <>
                    <strong className="text-white">The IRS shows rejected returns you can&apos;t account for.</strong>{" "}
                    Someone may be trying to file under your number and failing. Check the reasons above, then call.
                  </>,
                ]}
              />
              <P>
                If the IRS number is lower than yours, you may have sent returns after its last weekly update. Check again
                next
                week. If it&apos;s still lower, make sure every return you sent has an acknowledgment.
              </P>
            </>
          ),
        },
        {
          title: "How big a gap is big enough to call?",
          body: (
            <>
              <P>
                We found no set number, and IRS pages differ a little. One says to call if you see “a significantly higher
                volume than you transmitted.” Publication 4557 says to call “if the return totals exceed the number of
                returns
                you filed.” <Cite s={[S.monitor, G.irs4557]} />
              </P>
              <P>
                We suggest the stricter reading. Once you&apos;ve been through the table above, call about any extra return
                you can&apos;t explain, even one. You don&apos;t have to prove misuse first.
              </P>
            </>
          ),
        },
        {
          title: "Still too many: what to do that day",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Save what you see",
                    body: (
                      <p>
                        Print or save the EFIN Status page and your own report, with the date and time. Don&apos;t delete
                        anything
                        from your computers or tax software.
                      </p>
                    ),
                  },
                  {
                    title: "Call the IRS e-help Desk: 866-255-0654",
                    body: (
                      <>
                        <p>
                          It&apos;s open 6:30 a.m. to 6 p.m. Central time, and the IRS manual says Monday through
                          Friday.{" "}
                          <Cite s={[S.efinFaq, S.helpDeskManual]} />{" "}
                          If it&apos;s closed, do the next steps now and call when it opens.
                        </p>
                        <p>
                          Have a Principal or Responsible Official call. Those are the people named in those roles on your
                          e-file
                          application. If the EFIN is compromised, meaning someone unauthorized has used it, the IRS makes
                          it
                          inactive. It gives you a new one after one of those people calls and proves who they are.{" "}
                          <Cite s={S.efinFaq} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Call your tax software company",
                    body: (
                      <p>
                        Use the number on its website or your bill. Ask for a list of every return sent under your EFIN,
                        with the date and the user name. Ask if your EFIN is set up on any account besides yours. Then ask
                        how to block sending until this is sorted out, and how to load a new EFIN.
                      </p>
                    ),
                  },
                  {
                    title: "Change your logins from a clean computer",
                    body: (
                      <>
                        <p>
                          Use one that hasn&apos;t shown anything strange and wasn&apos;t used for the logins you&apos;re
                          worried
                          about. If a thief can see what you type there, the new password is stolen too.
                        </p>
                        <p>
                          Start with email, since it can reset the others. Then do the login you use for IRS e-Services,
                          your tax software, your client portal and any remote access. Turn on a second step for each.
                          Remove users
                          you
                          don&apos;t know and people who have left.
                        </p>
                        <p>
                          The FTC says that if a hacker stole logins, “your system will remain vulnerable until you change
                          those
                          credentials.” If a computer is acting strangely, take it off the network but leave it turned on,
                          so an
                          expert can look. <Cite s={G.ftcBreachGuide} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Find out if client information was taken",
                    body: (
                      <>
                        <p>
                          A high count doesn&apos;t prove that. A thief could have only your EFIN, which is{" "}
                          <TextLink href="/blog/hide-efin-ptin-on-client-copy">printed on some papers clients get</TextLink>. But the
                          IRS lists a high count as a clue to data theft. Look for other clues, such as clients whose returns are rejected because one
                          was
                          already
                          filed, or IRS letters to clients who haven&apos;t filed.{" "}
                          <Cite s={[G.irs4557, G.irsBreach]} />{" "}
                          <TextLink href="/blog/did-client-identity-theft-come-from-my-office">Our one-hour office check</TextLink>{" "}
                          shows where to look.
                        </p>
                        <p>
                          If you think client information was stolen, contact your{" "}
                          <Src s={G.irsLiaison}>IRS Stakeholder Liaison</Src>{" "}
                          right away.
                        </p>
                        <p>
                          There&apos;s also a deadline. Firms that e-file individual returns must report a security incident
                          to the IRS as soon as possible, and no later than the next business day after confirming it. The
                          IRS counts any event that can lead to taxpayer information being misused, changed, destroyed or
                          seen by the wrong
                          person. It doesn&apos;t say whether a high EFIN count alone is one.{" "}
                          <Cite s={G.irs1345}>Publication 1345, page 6</Cite>{" "}
                          If you can&apos;t explain the count, we suggest contacting the liaison that day too.
                        </p>
                        <p>
                          Insurance, state and FTC notices have their own rules. Follow{" "}
                          <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                Plan for a pause in e-filing. List the returns that are due soon, and ask the e-help Desk what to do with
                them.
                Don&apos;t send them under another firm&apos;s EFIN. The IRS advises finding out how a theft happened, and
                fixing it, before you go back to preparing returns and get a new
                EFIN. <Cite s={G.irs4557}>Publication 4557, page 12</Cite>{" "}
                We found no IRS page that says how long it takes to replace a misused number. If yours is already off,
                read{" "}
                <TextLink href="/blog/efin-dropped-or-inactive">how to get an EFIN back</TextLink>.
              </P>
              <P>
                Be careful with anyone who calls or emails you about this. Thieves pose as the e-Services help desk. Hang up
                and
                dial the number above yourself. <Cite s={S.monitor} />
              </P>
              <CopyText title="What to say to the e-help Desk" text={CALL_SHEET} />
            </>
          ),
        },
        {
          title: "A filled-in weekly log",
          body: (
            <>
              <Example title="A made-up office with two preparers">
                <P>
                  This office and its numbers are invented. It checks the IRS page once a week. These are its Form 1040
                  rows. The three numbers are transmitted, accepted and rejected, for the year so far.
                </P>
              </Example>
              <Table
                caption="Four weeks of EFIN checks at a made-up office, Form 1040"
                head={["Date", "IRS page", "Our records", "Accepted gap", "What we found and did"]}
                body={[
                  ["Feb 1", "18, 17, 1", "18, 17, 1", "0", "Match. Nothing to do."],
                  [
                    "Feb 8",
                    "41, 38, 3",
                    "46, 43, 3",
                    "IRS 5 lower",
                    "We sent 5 returns after the last IRS update, and all 5 were accepted. Check again next week.",
                  ],
                  [
                    "Feb 16",
                    "74, 69, 5",
                    "71, 67, 4",
                    "IRS 2 higher",
                    "Our report left out Dana's laptop: 3 sent, 2 accepted, 1 rejected. With those added we match. The laptop is now on the weekly list.",
                  ],
                  [
                    "Feb 22",
                    "128, 121, 7",
                    "97, 91, 6",
                    "IRS 30 higher",
                    "Ran our report again with the laptop included. Checked amended returns, prior years and the old software. No reason found. Saved both pages at 9:40. Called the e-help Desk at 10:05 and the software company at 10:50. Changed logins from a home computer never used for work. Emailed the Stakeholder Liaison at 11:30.",
                  ],
                ]}
              />
              <P>
                In the third week the gap had a reason, and the office wrote it down. In the fourth it had none, so the
                office
                called within the half hour. It didn&apos;t wait a week to see if the number changed.
              </P>
            </>
          ),
        },
        {
          title: "A weekly log to copy",
          body: (
            <>
              <P>
                Weekly is IRS advice, and it matches how often the numbers change. The IRS stresses filing season. We&apos;d
                keep checking in the quieter months too, perhaps monthly, because a thief can use your number then as
                well. <Cite s={[G.irs4557, S.monitor]} />{" "}
                A check should take about 10 minutes, by our estimate.
              </P>
              <CopyText title="Weekly EFIN log" text={WEEKLY_LOG} />
              <P>
                Name the person who does this check in your written security plan, and keep the log with it. If you
                don&apos;t have
                a plan yet, start with <TextLink href="/blog/what-is-a-wisp">what a WISP is</TextLink>. For the other
                records worth keeping, see{" "}
                <TextLink href="/blog/wisp-log-and-records-to-keep">a filled-in month of records</TextLink>.
              </P>
              <P>
                The EFIN count won&apos;t catch everything. Check the count on your own PTIN as well. It&apos;s in your online PTIN account, under “Returns per
                PTIN.” The IRS page on that count, updated October 15, 2026, says it&apos;s there for everyone with returns processed
                under their PTIN this year. <Cite s={S.ptinCount} />{" "}
                Publication 4557, from June 2024, says only some preparers who file 50 or more returns can see it.{" "}
                <Cite s={G.irs4557}>Page 8</Cite>{" "}
                Look for yours either way. If it&apos;s too high, see{" "}
                <TextLink href="/blog/ptin-shows-returns-you-did-not-prepare">what to do about returns you didn&apos;t prepare</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

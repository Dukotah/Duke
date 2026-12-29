import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "wisp-log-and-records-to-keep";
export const metadata = guideMetadata(SLUG);

const S = {
  googleKeeps: { label: "Google's list of how long it keeps activity", href: "https://support.google.com/a/answer/7061566?hl=en" },
  googleSignIns: { label: "Google's page on user log events", href: "https://support.google.com/a/answer/4580120?hl=en" },
  gmailActivity: { label: "Gmail's page on account activity", href: "https://support.google.com/mail/answer/45938?hl=en" },
  microsoftKeeps: {
    label: "Microsoft's page on how long it keeps sign-ins",
    href: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention",
  },
  microsoftSignIns: {
    label: "Microsoft's page on your sign-ins",
    href: "https://support.microsoft.com/en-us/account-billing/view-your-work-or-school-account-sign-in-activity-from-my-sign-ins-9e7d108c-8e3f-42aa-ac3a-bca892898972",
  },
  microsoftAudit: {
    label: "Microsoft on turning its activity record on",
    href: "https://learn.microsoft.com/en-us/purview/audit-log-enable-disable",
  },
  drakeUsers: { label: "Drake's page on its User Manager", href: "https://kb.drakesoftware.com/kb/Drake-User-Manager/17861.htm" },
  lacerteLog: {
    label: "Intuit's page on the Lacerte client log",
    href: "https://accountants.intuit.com/support/en-us/help-article/client-letters/viewing-printing-client-log-lacerte/L9eZWp6eA_US_en_US",
  },
} as const satisfies Record<string, Source>;

const BLANK_LOG = `SECURITY LOG FOR [MONTH, YEAR]

Office: [name]
Person in charge: [name]
No client names, Social Security numbers, passwords or codes on this page.

EVERY WEEK (copy this block for each week)
Date and who checked: [date, name]
Sign-ins to email, portal and file storage since the last check: [nothing odd, or what we saw]
EFIN count, IRS page and our records: [number, number]
Fixed or decided: [what, who, date done]

ONCE A MONTH
Date and who checked: [date, name]
Updates and antivirus, every computer: [what we found]
Encryption still on, every computer: [what we found]
One file restored from the backup and opened: [yes or no, how long it took]
Everyone with a login still works here and needs it: [what we found]
Tax software activity: [what we found]
Paper files locked, shred box emptied: [what we found]
Fixed or decided: [what, who, date done]

ANYTHING ELSE THIS MONTH
Fake emails, lost items, odd calls: [date, what happened, what we did]
New or removed people, computers and programs: [date, what changed]
Checks we missed: [which, and why]

STILL OPEN
[what, who will do it, by what date]

Signed by the person in charge: [name, date]`;

const PLAN_NOTE = `Checks and records

[Name] looks at sign-ins to our email, client portal and file storage every [week]. [Name] does the monthly checks on our security log. Each check is written down with the date, who did it, what they found and what was fixed.

We keep the log and the records listed with it for [five years]. We chose this period ourselves. If we have a security problem, a complaint or a legal claim, we keep everything connected to it until an attorney says we can let it go.

The log has no client names, Social Security numbers, passwords or codes on it.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Keep one short log of your security checks: the date, who looked, what they found and what got fixed. Put your training
          sheets, access list, device list and vendor contracts in the same folder. The FTC rule sets no period for keeping
          the log that we could find. We suggest five years.
        </>
      }
      lead={
        <>
          For small tax offices that have a written security plan and want to be able to show they follow it. There&apos;s a
          filled-in month below, and a blank log to copy.
        </>
      }
      sources={[
        G.ftcWritten,
        G.ftcParts,
        G.ftcExempt,
        G.ftcRulemaking,
        G.irsTemplate,
        G.irs4557,
        G.irs1345,
        S.microsoftKeeps,
        S.microsoftSignIns,
        S.microsoftAudit,
        S.googleKeeps,
        S.googleSignIns,
        S.gmailActivity,
        S.drakeUsers,
        S.lacerteLog,
      ]}
      read="December 27, 2026"
      related={[
        "how-often-to-update-your-wisp",
        "how-long-tax-preparers-keep-client-files",
        "seasonal-staff-logins-tax-season",
        "irs-visit-tax-office-security-plan",
      ]}
      next={{ title: "See which checks your office still needs" }}
      sections={[
        {
          title: "A filled-in month",
          body: (
            <>
              <Example title="A made-up office of three, February 2026">
                <P>
                  This office is invented. Rosa owns it and is in charge of security. Ben prepares returns. Kim works the front
                  desk. They have four computers. Rosa looks at sign-ins and the EFIN count every Monday, and the rest is checked
                  once a month.
                </P>
              </Example>
              <Table
                caption="Security log for February 2026 at a made-up office"
                head={["Date and who", "Looked at", "Found", "Fixed or decided"]}
                body={[
                  ["Feb 2, Rosa", "Sign-ins to email, portal and file storage", "All ours, from the office or home.", "Nothing to fix."],
                  ["Feb 2, Rosa", "EFIN count", "IRS page 19 accepted. Our records 19.", "Match."],
                  [
                    "Feb 4, Kim",
                    "An odd email",
                    "It asked for a copy of our EFIN letter. Kim didn't click or answer.",
                    "Kim told Rosa right away. Rosa showed it to Ben, reported it to phishing@irs.gov, then deleted it. Done Feb 4.",
                  ],
                  [
                    "Feb 9, Rosa",
                    "Sign-ins",
                    "Kim's portal login was used Saturday at 9:40 pm. Kim says it was her, on her home computer.",
                    "That computer isn't on our device list. Kim will use the office laptop. She checked at home and had saved no client files. Done Feb 10.",
                  ],
                  [
                    "Feb 9, Rosa",
                    "EFIN count",
                    "IRS page 46 accepted. Our records 48.",
                    "We sent 2 after the IRS last updated its page, and both were accepted. Look again Feb 16.",
                  ],
                  [
                    "Feb 16, Rosa",
                    "Sign-ins",
                    "14 failed tries on Ben's email overnight, from a place we don't know. None got in.",
                    "The second step is on. Told Ben to refuse any sign-in request he didn't start. Done Feb 16.",
                  ],
                  ["Feb 16, Rosa", "EFIN count", "IRS page 83 accepted. Our records 83.", "Match. The 2 from last week are there."],
                  ["Feb 23, Rosa", "Sign-ins and EFIN count", "Sign-ins all ours. IRS page 121 accepted. Our records 121.", "Nothing to fix."],
                  [
                    "Feb 27, Ben",
                    "Updates, antivirus and encryption, 4 computers",
                    "The front desk computer had an update waiting for a restart. The other 3 were up to date. Encryption is on for all 4.",
                    "Restarted it. Looked again at 4:30 pm and the update was in. Done Feb 27.",
                  ],
                  [
                    "Feb 27, Ben",
                    "Backup",
                    "Restored one 2024 return and opened it. Took 12 minutes.",
                    "Works. Deleted the test copy.",
                  ],
                  [
                    "Feb 27, Rosa",
                    "Who has a login",
                    "Last spring's helper left April 17, 2025, and still had a portal login. The portal shows no sign-in since April 14, 2025.",
                    "Removed the login. Added the portal to our list for people who leave. Done Feb 27.",
                  ],
                  ["Feb 27, Rosa", "Tax software activity", "All changes were made by Rosa or Ben.", "Nothing to fix."],
                  ["Feb 27, Kim", "Paper files", "Cabinets locked. The shred box was full.", "Shredding company picked it up. Receipt is in the folder. Done Feb 27."],
                  [
                    "Feb 27, Rosa",
                    "Still open",
                    "We can't find the security terms for the client portal.",
                    "Ben will get them from the portal company by March 13.",
                  ],
                ]}
              />
              <P>Signed, Rosa, February 27, 2026.</P>
              <P>
                For an office this size, our estimate is 15 minutes a week and about an hour once a month. A one-person office can
                use the same page with one name on it.
              </P>
              <H>What makes this log useful later</H>
              <List
                items={[
                  "It includes the checks that found nothing. Those lines show that someone looked.",
                  "Every problem has a finish date. The one that isn't finished has a name and a due date.",
                  "It names no clients. The backup line says “one 2024 return” and stops there.",
                  "Each line was written on the day. If you miss a week, write “not done” and carry on. Don't fill it in afterward.",
                ]}
              />
            </>
          ),
        },
        {
          title: "A blank log to copy",
          body: (
            <>
              <P>
                Keep it as a document, a spreadsheet or a sheet of paper. Take out any line that doesn&apos;t fit your office, and
                make sure what&apos;s left matches your plan. The list of checks and how often to do them are our suggestion. The rule
                doesn&apos;t set them.
              </P>
              <CopyText title="Monthly security log" text={BLANK_LOG} />
              <P>
                We have separate guides to{" "}
                <TextLink href="/blog/efin-shows-too-many-returns">an EFIN count that doesn&apos;t match</TextLink>,{" "}
                <TextLink href="/blog/email-asking-for-efin-letter">reporting an email that asks for your EFIN letter</TextLink>{" "}
                and{" "}
                <TextLink href="/blog/how-to-back-up-your-small-business-data">testing a backup</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What the rule says must be in writing",
          body: (
            <>
              <P>
                The FTC rule asks for less paper than many offices expect. It never asks for a “monthly log” by name. It does
                tell you to do the checks, and a log is the simplest way to show you did.
              </P>
              <Table
                caption="What the FTC Safeguards Rule asks for in writing"
                head={["Record", "What the rule says", "Fewer than 5,000 people on file"]}
                body={[
                  [
                    "Your security plan",
                    <>
                      A program “written in one or more readily accessible parts.” <Cite s={G.ftcWritten}>314.3(a)</Cite>
                    </>,
                    "Still required",
                  ],
                  [
                    "Activity records",
                    <>
                      A way to “monitor and log the activity of authorized users.” Your programs can keep these.{" "}
                      <Cite s={G.ftcParts}>314.4(c)(8)</Cite>
                    </>,
                    "Still required",
                  ],
                  [
                    "Any stand-in for a second step at login",
                    <>
                      The person in charge must have “approved in writing” something as strong or stronger.{" "}
                      <Cite s={G.ftcParts}>314.4(c)(5)</Cite>
                    </>,
                    "Still required, if you use one",
                  ],
                  [
                    "Vendor security promises",
                    <>
                      You require them “by contract.” <Cite s={G.ftcParts}>314.4(f)(2)</Cite>
                    </>,
                    "Still required",
                  ],
                  [
                    "Risk assessment",
                    <>
                      It “shall be written,” with three set parts. <Cite s={G.ftcParts}>314.4(b)(1)</Cite>
                    </>,
                    "The written version is optional. You still have to assess your risks.",
                  ],
                  [
                    "Incident response plan",
                    <>
                      A “written incident response plan.” One part covers how you document security events. <Cite s={G.ftcParts}>314.4(h)</Cite>
                    </>,
                    "Optional",
                  ],
                  [
                    "Yearly report from the person in charge",
                    <>
                      A report “in writing,” at least once a year. <Cite s={G.ftcParts}>314.4(i)</Cite>
                    </>,
                    "Optional",
                  ],
                ]}
              />
              <P>
                The last column comes from <Src s={G.ftcExempt} />. Former clients count toward the 5,000.{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count</TextLink>. If you don&apos;t have a written
                plan yet, start with <TextLink href="/blog/what-is-a-wisp">what a WISP is</TextLink>.
              </P>
              <P>
                The checks themselves are required at any size. You must “regularly test or otherwise monitor” whether your main
                protections work. The rule doesn&apos;t say how often “regularly” is, or how to record it.{" "}
                <Cite s={G.ftcParts}>314.4(d)(1)</Cite>{" "}
                Offices with 5,000 or more people on file have more specific testing duties.{" "}
                <TextLink href="/blog/penetration-test-small-tax-office">Our guide to security testing</TextLink>{" "}
                covers those. It also has five hands-on tests for any office, to do every three months.
              </P>
            </>
          ),
        },
        {
          title: "Watching activity in a small office",
          body: (
            <>
              <P>
                There are two kinds of log here. Your programs record who signed in and what they did. Your own log says that a
                person looked at those records. The rule asks for the first kind, and for a way to spot misuse. The second kind is our
                suggestion, because it shows that someone looked. <Cite s={G.ftcParts}>314.4(c)(8)</Cite>
              </P>
              <P>
                The FTC says logging lets an office “understand what was accessed and when” after a problem.{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70291</Cite>{" "}
                It doesn&apos;t have to be elaborate. The FTC&apos;s chair at the time wrote that businesses “with smaller and simpler
                systems may determine that minimal procedures are required” for this and a few other parts.{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70310</Cite>
              </P>
              <H>What to look for</H>
              <List
                items={[
                  "A sign-in from a place or device nobody recognizes. The place shown is only a guess, so ask the person first.",
                  "A sign-in at an hour when nobody was working.",
                  "Many failed tries on one account.",
                  "Any activity by someone who has left.",
                  "A new user, or a change to someone's access, that nobody asked for.",
                  "Client files opened or changed by someone who doesn't work on them.",
                ]}
              />
              <H>Look before the record disappears</H>
              <P>
                Some programs erase their activity records quickly. If yours keeps seven days and you look once a month, you miss
                about three weeks. This is what a few makers say about their own products.
              </P>
              <Table
                caption="Where some common products show activity, and how far back"
                head={["Product", "Where to look", "How far back"]}
                body={[
                  [
                    "Microsoft 365 work accounts",
                    <>
                      Each person can open My Account, then Recent Activity. <Cite s={S.microsoftSignIns} />{" "}
                      Whoever manages your accounts can look in Microsoft Entra, where sign-in records are kept.
                    </>,
                    <>
                      In Entra, seven days with Entra ID Free. 30 days with Entra ID P1 or P2. <Cite s={S.microsoftKeeps} />
                    </>,
                  ],
                  [
                    "Files and email in Microsoft 365",
                    <>
                      The Audit page in the Microsoft Purview portal. Microsoft says this record isn&apos;t on by default for
                      Business Basic, Standard and Premium, so an administrator has to turn it on.{" "}
                      <Cite s={S.microsoftAudit} />
                    </>,
                    "180 days, starting when it's turned on",
                  ],
                  [
                    "Google Workspace",
                    <>
                      The administrator can search “User log events” in the Admin console. <Cite s={S.googleSignIns} />
                    </>,
                    <>
                      Six months. <Cite s={S.googleKeeps} />
                    </>,
                  ],
                  [
                    "Gmail",
                    <>
                      On a computer, choose Details at the bottom right of the inbox. <Cite s={S.gmailActivity} />
                    </>,
                    "The last 10 internet addresses that opened the account",
                  ],
                  [
                    "Drake User Manager",
                    <>
                      The User Activity tab shows actions taken for a user&apos;s account, such as role changes. A user with the
                      Admin role sees everyone&apos;s. <Cite s={S.drakeUsers} />
                    </>,
                    "The page doesn't say",
                  ],
                  [
                    "Lacerte",
                    <>
                      Pick a client, press F4 and open the Client Log tab. It shows the date, the time and who made changes.{" "}
                      <Cite s={S.lacerteLog} />
                    </>,
                    "Until someone clears it. It can't be brought back.",
                  ],
                ]}
              />
              <P>
                For anything else, ask the company: “Where can I see who signed in and what they opened, and how long do you keep
                it?” Write the answer in your plan. If a program keeps no record at all, write that down too, and decide with the
                person in charge how you&apos;ll watch it or replace it.{" "}
                <TextLink href="/blog/who-opened-client-return-activity-log">What each tax program records, and what to do without a log</TextLink>.
              </P>
              <H>How often</H>
              <P>
                The IRS gives some figures, as advice. Its sample plan has event logs reviewed at intervals “not to exceed 90
                days” and a security review “at least every 30 days.” <Cite s={G.irsTemplate}>Publication 5708, page 11</Cite>{" "}
                It tells tax offices to check their EFIN and PTIN counts weekly.{" "}
                <Cite s={G.irs4557}>Publication 4557, page 4</Cite>{" "}
                Our log leaves the PTIN count out, because not every preparer sees one. Add a line if you can see yours.{" "}
                <Cite s={G.irs4557}>Page 8</Cite>{" "}
                We suggest looking at sign-ins weekly during tax season, and in the quiet months at least as often as your
                shortest record needs.
              </P>
              <H>If you find something you can&apos;t explain</H>
              <P>
                Save a copy of the activity record that day, before it&apos;s erased, and store it with your protected client
                files. Then follow <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the first-day steps</TextLink>.
                If client information may have been seen,{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>{" "}
                has the deadlines.
              </P>
            </>
          ),
        },
        {
          title: "What the IRS sample plan says to sign, date or keep",
          body: (
            <>
              <P>
                The IRS sample plan is a model you can change. It isn&apos;t the rule. It says signing and dating training
                “leaves a good documentation trail you can keep on file.” <Cite s={G.irsTemplate}>Publication 5708, page 3</Cite>{" "}
                These are the records it has you sign, date or keep.
              </P>
              <Table
                caption="Records the IRS sample plan says to sign, date or keep"
                head={["Record", "What goes on it", "Page"]}
                body={[
                  ["The plan", "Signed and dated by the owner and by the person in charge of security", "12"],
                  ["The date the plan was last changed or reviewed", "Updated at least once a year", "5"],
                  [
                    "Staff and contractor sheets",
                    "Signed and dated by each person, to say they've read the plan and been trained. Redone every year",
                    "3, 17 and 23",
                  ],
                  ["Who can open client information", "Name, role, level of access, date given and date ended", "18 and 25"],
                  ["Computers and other devices", "Where it is, who uses it, date put to use and date last checked", "24"],
                  ["Changes to the plan after a reportable incident", "Added to the back of the plan and kept", "10"],
                ]}
              />
              <P>
                When someone&apos;s access changes, the sample suggests closing the old line and adding a new one, so the
                history stays. <Cite s={G.irsTemplate}>Page 18</Cite> For what to teach and a sheet to sign, see{" "}
                <TextLink href="/blog/wisp-training-small-tax-office">our training guide</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Does the rule say to keep records for two years?",
          body: (
            <>
              <P>
                Not that we can find. You may read online that the FTC makes every tax office keep six kinds of security records
                for at least two years, with no exception for small offices. We read the rule for this, and it doesn&apos;t say
                that.
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">The two-year line is about client information.</strong>{" "}
                    It says to safely get rid of it “no later than two years after the last date the information is used” to
                    serve that client, with exceptions. So it limits how long you keep things. It doesn&apos;t set a minimum.{" "}
                    <Cite s={G.ftcParts}>314.4(c)(6)</Cite>
                  </>,
                  <>
                    <strong className="text-white">The FTC said so itself.</strong>{" "}
                    When it updated the rule in 2021, it wrote that the rule “does not impose any reporting or any specific
                    recordkeeping requirements.” A duty to report some breaches was added in 2023.{" "}
                    <Cite s={G.ftcRulemaking}>86 FR 70303</Cite> <Cite s={G.ftcParts}>314.4(j)</Cite>
                  </>,
                  <>
                    <strong className="text-white">There is a size exception.</strong>{" "}
                    With fewer than 5,000 people on file, you can skip the written risk assessment, the written incident plan and
                    the yearly written report, among other things. <Cite s={G.ftcExempt} />
                  </>,
                ]}
              />
              <P>
                You still need something on paper. In the same document the FTC wrote that each business “must summarize its
                compliance efforts in one or more written documents.” <Cite s={G.ftcRulemaking}>86 FR 70301</Cite>
              </P>
              <P>
                Tax records are a different matter. Signed e-file forms and copies of returns do have set periods.{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How long to keep client files</TextLink>{" "}
                lists them.
              </P>
            </>
          ),
        },
        {
          title: "How long we'd keep each record",
          body: (
            <>
              <P>
                These periods are our suggestion. No rule we found sets them. We chose five years because one number is easy to
                follow, and it outlasts the three years the IRS sets for signed e-file forms.{" "}
                <Cite s={G.irs1345} />{" "}
                Your insurer, a contract, your license or your state may ask for longer.
              </P>
              <Table
                caption="Suggested periods for security records"
                head={["Record", "Our suggestion"]}
                body={[
                  ["Monthly logs and yearly reviews", "Five years from the date on them"],
                  ["Old versions of the plan", "Five years after a new version replaces them"],
                  ["Signed training sheets", "While the person works for you, and five years after"],
                  ["Access and device lists", "Keep one running list. Keep each closed line for five years"],
                  ["Vendor contracts and security terms", "While you use the company, and five years after"],
                  ["Written approval of a stand-in for the second step", "While you use it, and five years after"],
                  ["Shredding receipts and notes of what you destroyed", "Five years"],
                  ["Anything about a break-in, complaint or legal claim", "Until an attorney says you can let it go"],
                ]}
              />
              <P>
                You don&apos;t need to export every sign-in record from every program. The rule doesn&apos;t say how long to keep
                those either. Know how long each program holds them, and save a copy when something looks wrong.
              </P>
              <P>
                Keep the folder where only the people who need it can open it, and back it up. It shows how your office is
                protected, which a thief would like to read. Leave out passwords, recovery keys and client names.
              </P>
            </>
          ),
        },
        {
          title: "Words for your plan",
          body: (
            <>
              <P>
                Your plan should say who does the checks and how often. Promise only what you&apos;ll do. If you start from the
                IRS sample, look at its line that says all computers “will be continually monitored.” Change it if that
                isn&apos;t true of your office. <Cite s={G.irsTemplate}>Page 11</Cite>
              </P>
              <CopyText title="Paragraphs for your plan" text={PLAN_NOTE} />
            </>
          ),
        },
      ]}
    />
  );
}

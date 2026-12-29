import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, Named, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "how-often-to-update-your-wisp";
export const metadata = guideMetadata(SLUG);

const S = {
  massachusetts: { label: "201 CMR 17.00", href: "https://www.sec.state.ma.us/reg_pub/pdf/200/201017.pdf" },
} as const satisfies Record<string, Source>;

const CHANGE_STEP = `Changes to our office

Before we add, replace or remove a device, a program, or a company that can reach client information, [name] fills in a change note. No client information goes onto the new item until the first part of the note is done.

We also fill in a note when someone joins or leaves, when we move, and after a security problem. [Name] updates this plan and its lists within a week of the change, and tells everyone who works here, in writing, what is different. When someone leaves, we shut off their logins the same day.

We keep the notes with this plan.`;

const CHANGE_NOTE = `CHANGE NOTE

What is changing: [new, replaced or removed item, person or place]
Why: [reason]
Date of the change: [date]
Client information it will hold or reach: [kinds, or none]

BEFORE THE CHANGE
What could go wrong: [one or two lines]
What we checked: [encryption, second step at login, updates, who can open it, the company's contract]
What has to be cleared or closed on the old one: [item, or nothing]
OK to go ahead: [name, date]

AFTER THE CHANGE
Parts of the plan we updated: [parts]
Who we told: [names, date]
Still to do: [task, who, by when, or nothing]
Closed: [name, date]`;

const YEARLY_REVIEW = `YEARLY REVIEW OF OUR SECURITY PLAN

Office: [name]
Date: [date]    Done by: [names]
Date of the plan we reviewed: [date]

For each line, write "still true" or what has to change.

1. Person in charge of security: [answer]
2. People who work here, and what each one can open: [answer]
3. Logins of people who left: [answer]
4. Computers, phones, drives and printers: [answer]
5. Programs and online accounts that hold client information: [answer]
6. Outside companies that can reach it, and their contracts: [answer]
7. Second step at login, on every account: [answer]
8. Encryption, updates and antivirus: [answer]
9. Backup, and the date we last restored a file: [answer]
10. Old files due to be destroyed: [answer]
11. Staff training, and the date of the last one: [answer]
12. Who we call if something goes wrong: [answer]

Problems since the last review, and what we learned: [list, or none]
New risks, and what we will do about them: [list, or none]
Change notes still open: [list, or none]
Number of people whose information we hold: [number, date counted]

TO FIX
[Task]. Who: [name]. By: [date]. Done: [date]

Plan updated on: [date]
Next review: [date]
Signed: [person in charge]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          The FTC rule doesn&apos;t set a yearly date. It says to adjust your plan when something important changes, or when
          your own checks turn up a problem. The IRS sample plan and a Massachusetts rule call for a review at least once a
          year. We suggest every office do both.
        </>
      }
      lead={
        <>
          For small tax offices that have a written security plan and want to keep it up to date without rewriting it. There
          are two short forms to copy, and both are filled in for a made-up office.
        </>
      }
      sources={[G.ftcParts, G.ftcExempt, G.safeguardsWho, G.ftcRulemaking, G.irsTemplate, S.massachusetts]}
      read="December 27, 2026"
      related={[
        "wisp-log-and-records-to-keep",
        "new-computer-tax-office",
        "tax-office-risk-assessment-example",
        "is-my-wisp-good-enough",
      ]}
      next={{ title: "See which parts of your plan need an update" }}
      sections={[
        {
          title: "What each source says",
          body: (
            <>
              <Table
                caption="How often to update a security plan, by source"
                head={["Source", "What it says", "Who it's for"]}
                body={[
                  [
                    "FTC Safeguards Rule",
                    <>
                      Adjust the plan after “any material changes to your operations or business arrangements.” Also adjust it
                      for what your testing and risk reviews find, and for anything else you know may have a material impact on
                      your security. <Cite s={G.ftcParts}>314.4(g)</Cite>
                    </>,
                    "Anyone in the business of preparing tax returns. This is a federal rule.",
                  ],
                  [
                    "IRS sample plan",
                    <>
                      The cover page says “Should review and update at least annually.”{" "}
                      <Cite s={G.irsTemplate}>Publication 5708, page 5</Cite>
                    </>,
                    "Any tax office that wants a model. It's a sample, so the yearly review is advice.",
                  ],
                  [
                    "Massachusetts",
                    <>
                      Review your security measures “at least annually or whenever there is a material change in business
                      practices” that may affect the security of the records. <Cite s={S.massachusetts}>17.03(2)(i)</Cite>
                    </>,
                    <>
                      Anyone who holds certain personal information about a Massachusetts resident, such as a name with a Social Security
                      number. It doesn&apos;t say your office has to be in the state.{" "}
                      <Cite s={S.massachusetts}>17.01 and 17.02</Cite>
                    </>,
                  ],
                ]}
              />
              <P>
                We read “material” as big enough to matter. The FTC rule doesn&apos;t define it, and it doesn&apos;t give a number of
                days for making the update. We read only one state&apos;s rule for this guide. If you have clients in other
                states, ask an attorney whether those states add anything.
              </P>
              <P>
                Holding information on fewer than 5,000 people doesn&apos;t remove the duty to update.{" "}
                <Cite s={G.ftcExempt} />{" "}
                At 5,000 or more, the rule adds duties, and some do come with a set schedule. One is a written report from the person
                in charge of security to the owner, at least once a year. <Cite s={G.ftcParts}>314.4(i)</Cite>{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">Our guide to the 5,000 line</TextLink>{" "}
                covers the rest.
              </P>
              <P>
                If you don&apos;t have a plan yet, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is, and who needs one</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "If you copied the IRS sample, check what you promised",
          body: (
            <>
              <P>
                Your own plan may set a stricter schedule than the FTC rule does. The IRS sample includes these lines, and they
                stay in your plan unless you change them:
              </P>
              <List
                items={[
                  <>
                    All security measures “shall be reviewed annually,” starting on a date you fill in.{" "}
                    <Cite s={G.irsTemplate}>Page 9</Cite>
                  </>,
                  <>
                    When the plan changes, “employees will be informed in writing.” <Cite s={G.irsTemplate}>Page 9</Cite>
                  </>,
                  <>
                    The person in charge does a “top-down security review at least every 30 days.”{" "}
                    <Cite s={G.irsTemplate}>Page 11</Cite>
                  </>,
                ]}
              />
              <P>
                The FTC rule doesn&apos;t set that 30-day review. Keep the line if you do the work. If you don&apos;t, write in the
                schedule you will really follow. The rule still says to test or check your main protections “regularly.”{" "}
                <Cite s={G.ftcParts}>314.4(d)(1)</Cite>
              </P>
              <P>
                Some lines in the sample are out of date or ask for less than the rule does.{" "}
                <TextLink href="/blog/publication-4557-5708-and-the-ftc-rule">Which lines, and what to write instead</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Changes that call for an update",
          body: (
            <>
              <P>
                Ask one question: does this change where client information is, who can reach it, or how it&apos;s protected? If so,
                update the plan. The examples and timing below are our suggestions.
              </P>
              <Table
                caption="Changes that call for an update to the plan"
                head={["What changed", "What to update", "When"]}
                body={[
                  [
                    "A new, replaced or retired computer, phone, drive or printer",
                    "The device list, and the backup section if it names the old one",
                    "Check it before client files go on it. Update the plan that week.",
                  ],
                  [
                    "New tax software, portal, email or cloud storage",
                    "The list of programs, the list of outside companies, and how clients send you files",
                    "Check it before the first client uses it. Update the plan that week.",
                  ],
                  [
                    "Someone joins",
                    "Who works here, what they can open, and their training date",
                    "Before their first day with client files",
                  ],
                  [
                    "Someone leaves",
                    "Who works here, and which logins and keys were taken back",
                    "The same day",
                  ],
                  [
                    "You move, add an office, or someone starts working from home",
                    "Places where client information is kept, locks, and office internet",
                    "Before the move. Finish the plan that week.",
                  ],
                  [
                    "You hire or drop an IT person or another outside company",
                    "The list of outside companies, and who can reach your computers from outside",
                    "Before they get access, or the day they lose it",
                  ],
                  [
                    "You buy another preparer's files",
                    "Where the files are, your risks, and your count of people on file",
                    "Before the files arrive",
                  ],
                  [
                    "A break-in, a lost device, a scam that worked, or a near miss",
                    "Whatever let it happen, and who you call",
                    "Deal with the problem first. Update the plan as soon as it's under control.",
                  ],
                  [
                    "A check fails, such as a backup that won't restore",
                    "The part of the plan that turned out not to be true",
                    "When you fix it",
                  ],
                ]}
              />
              <P>
                Everyday upkeep doesn&apos;t need a plan update. That includes monthly Windows updates, a changed password, or a
                new client who sends papers the usual way.
              </P>
            </>
          ),
        },
        {
          title: "The step to take before a change",
          body: (
            <>
              <P>
                The FTC rule has a second, shorter line that is easy to miss: “Adopt procedures for change management.”{" "}
                <Cite s={G.ftcParts}>314.4(c)(7)</Cite>{" "}
                In plain words, have a set way to check something new before you start using it, and to think about what happens
                when you remove something old.
              </P>
              <P>
                This applies to an office of any size, even one that rarely changes anything. The FTC said that “all financial
                institutions must have procedures for when the changes occur.” It also said, “A simple system may have equally
                simple change management procedures.” <Cite s={G.ftcRulemaking}>86 FR 70292</Cite>{" "}
                The rule counts tax preparers as financial institutions. <Cite s={G.safeguardsWho}>314.2(h)</Cite>
              </P>
              <P>
                For a small office, we suggest one paragraph in the plan and a half-page note for each change. You can paste in
                this paragraph.
              </P>
              <CopyText title="Paragraph for your plan" text={CHANGE_STEP} />
              <P>
                And this is the note. Our estimate is 15 minutes to fill it in, on top of the work itself. The rule doesn&apos;t
                give a form, so change ours to fit.
              </P>
              <CopyText title="Blank change note" text={CHANGE_NOTE} />
            </>
          ),
        },
        {
          title: "Filled in: a new laptop",
          body: (
            <>
              <P>
                The next three examples are from one made-up office. Dana owns it and is in charge of security. Luis prepares
                returns. The people, dates and details are invented.
              </P>
              <Example title="Change note 1 (made up)">
                <Named
                  items={[
                    { name: "What is changing", body: "New laptop for Luis. It replaces the 2019 laptop, which is too slow." },
                    { name: "Date of the change", body: "October 14, 2026" },
                    { name: "Client information it will hold", body: "Tax returns in progress, scans and work email." },
                    {
                      name: "What could go wrong",
                      body: "Luis takes it home two days a week, so it could be lost or stolen. The old laptop still has two years of returns on it.",
                    },
                    {
                      name: "What we checked",
                      body: "Updates installed. Drive encryption on, and the recovery key is locked in Dana's file cabinet. Antivirus on. Luis has his own login. The screen locks after five minutes. The second step works for email and the tax software.",
                    },
                    {
                      name: "What has to be cleared on the old one",
                      body: "Everything. It stays locked in the supply closet until the new backup is tested. Then we erase it.",
                    },
                    { name: "OK to go ahead", body: "Dana, October 13, 2026" },
                    {
                      name: "Parts of the plan we updated",
                      body: "Device list: new laptop added, old one marked out of use. Backup section: changed the laptop's name.",
                    },
                    { name: "Who we told", body: "Luis, by email, October 14" },
                    { name: "Still to do", body: "Erase the old laptop and write down the date. Dana, by October 30." },
                    { name: "Closed", body: "Dana, October 29, 2026. Restored a file from the new laptop's backup on October 28, and it opened. Old laptop erased today." },
                  ]}
                />
              </Example>
              <P>
                The steps for the move itself are in{" "}
                <TextLink href="/blog/new-computer-tax-office">our guide to a new office computer</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Filled in: a new client portal",
          body: (
            <>
              <P>
                A portal is run by another company, so there is more to check. The rule has you look at the security of outside
                software, choose companies that can protect the information, and put that protection in the contract.{" "}
                <Cite s={G.ftcParts}>314.4(c)(4) and (f)</Cite>
              </P>
              <Example title="Change note 2 (made up)">
                <Named
                  items={[
                    {
                      name: "What is changing",
                      body: "New client portal. It replaces the old portal, which many clients couldn't use without calling us.",
                    },
                    { name: "Date of the change", body: "November 9, 2026" },
                    {
                      name: "Client information it will hold",
                      body: "W-2s, 1099s, ID copies and finished returns.",
                    },
                    {
                      name: "What could go wrong",
                      body: "Someone gets into a client's account with a stolen password. We send a file to the wrong client. Files stay behind on the old portal.",
                    },
                    {
                      name: "What we checked",
                      body: "The company's security page says files are encrypted when sent and when stored. Its contract says it will protect client information and tell us about a break-in. We saved copies of both. The second step is on for Dana, Luis and every client. Luis can open only his own clients. We sent a test file to ourselves.",
                    },
                    {
                      name: "What has to be closed on the old one",
                      body: "Download anything we need to keep, delete the client files, then close the account.",
                    },
                    { name: "OK to go ahead", body: "Dana, November 6, 2026" },
                    {
                      name: "Parts of the plan we updated",
                      body: "Programs that hold client information. Outside companies. How clients send us documents. The risk list, with “file sent to the wrong client” added.",
                    },
                    {
                      name: "Who we told",
                      body: "Luis, by email, November 9. Clients got a letter with the new address, so they won't trust a fake one.",
                    },
                    { name: "Still to do", body: "Empty and close the old portal. Luis, by November 30." },
                    { name: "Closed", body: "Not yet" },
                  ]}
                />
              </Example>
              <P>
                If you e-file, a new portal may raise one more question:{" "}
                <TextLink href="/blog/register-tax-website-with-irs">whether you have to register it with the IRS</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "The yearly review, on one page",
          body: (
            <>
              <P>
                Pick a date in the fall, so there&apos;s time to fix things before tax season. Open the plan and walk around the
                office with it. Look at each device and log in to each account, because memory misses things. Our estimate is one
                to two hours for an office of one to five people.
              </P>
              <CopyText title="Blank yearly review" text={YEARLY_REVIEW} />
              <P>Here is the same page for Dana and Luis. It found three things to fix.</P>
              <Example title="Yearly review, December 2, 2026 (made up)">
                <P>Done by Dana and Luis. Date of the plan reviewed: November 9, 2026.</P>
                <Table
                  caption="A filled-in yearly review for a made-up office"
                  head={["Line", "What they wrote"]}
                  body={[
                    ["1. Person in charge", "Still true. Dana."],
                    ["2. People and what they can open", "Still true. Dana opens everything. Luis opens his own clients."],
                    [
                      "3. Logins of people who left",
                      "Has to change. Our spring helper left April 17 and still has a cloud storage login.",
                    ],
                    ["4. Devices", "Still true. New laptop is on the list. Old one was erased October 29."],
                    [
                      "5. Programs and accounts",
                      "Has to change. The old portal is still open, with 2025 returns on it.",
                    ],
                    ["6. Outside companies", "Still true. Portal contract saved November 6. Read the tax software terms again today."],
                    ["7. Second step at login", "Still true. Logged in to all six accounts to check."],
                    ["8. Encryption, updates, antivirus", "Still true. Looked at all three computers."],
                    [
                      "9. Backup",
                      "Has to change. The plan says we test each computer's backup every three months. We tested Luis's laptop October 28, but Dana's computer hasn't been tested since June.",
                    ],
                    ["10. Old files to destroy", "Still true. One box went to the shredding company August 20. Receipt is in the folder."],
                    ["11. Training", "Still true. Both of us did it January 8. Next one is January 7, 2027."],
                    ["12. Who we call", "Still true. Checked each phone number."],
                    ["Problems since last review", "One fake email asking for our EFIN letter. Nobody answered it."],
                    ["New risks", "None beyond the portal risk we added in November."],
                    ["Change notes still open", "The portal note."],
                    ["People on file", "1,130, counted May 12, 2026."],
                  ]}
                />
                <P><strong className="text-white">To fix</strong></P>
                <List
                  items={[
                    "Remove the helper's cloud storage login. Dana, today. Done December 2.",
                    "Empty and close the old portal. Luis, by December 9. Done December 8.",
                    "Restore one file from the backup of Dana's computer, and put the next three test dates on the calendar. Dana, by December 4. Done December 4.",
                  ]}
                />
                <P>Plan updated December 9, 2026. Next review December 1, 2027. Signed, Dana.</P>
              </Example>
              <P>
                The FTC rule also says to look at your risks again “periodically.” <Cite s={G.ftcParts}>314.4(b)(2)</Cite>{" "}
                You can do that on the same day, using{" "}
                <TextLink href="/blog/tax-office-risk-assessment-example">our risk assessment example</TextLink>. For the checks
                you do during the year, see{" "}
                <TextLink href="/blog/wisp-log-and-records-to-keep">a filled-in month of records</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What to keep from old versions",
          body: (
            <>
              <P>
                The FTC rule doesn&apos;t say to keep old versions of the plan, or for how long. In its part on
                security incidents, the IRS sample says changes to the plan are “tracked and kept on file as an addendum,” which means pages added at the back.{" "}
                <Cite s={G.irsTemplate}>Page 10</Cite>
              </P>
              <P>We suggest this:</P>
              <List
                items={[
                  "Save a new copy each time you change the plan, with the date in the file name. Don't type over the old one.",
                  "Keep the old plan, the change notes and the yearly reviews together in one folder. They show what your plan said on a given day.",
                  <>
                    Keep each old version for five years after a new one replaces it, and each yearly review for five years. If
                    you&apos;ve had a break-in or a complaint, ask an attorney before you throw any away.{" "}
                    <TextLink href="/blog/wisp-log-and-records-to-keep">Why five years, and what else to keep</TextLink>.
                  </>,
                  "Give staff only the newest version, and take back old printed copies.",
                  "Leave passwords and recovery keys out of every version.",
                ]}
              />
            </>
          ),
        },
        {
          title: "If you haven't opened the plan in years",
          body: (
            <P>
              Do the yearly review now and put today&apos;s date on it. Don&apos;t fill in reviews for the years you missed. List
              what&apos;s no longer true, and fix the logins of people who left first. Then give everything else a name and a date.
              If most of the lines are wrong, it may be quicker to start again from the{" "}
              <Src s={G.irsTemplate}>IRS sample</Src>.{" "}
              <TextLink href="/blog/how-to-fill-in-the-irs-security-plan-template">Our guide to filling it in</TextLink>{" "}
              goes through it.
            </P>
          ),
        },
      ]}
    />
  );
}

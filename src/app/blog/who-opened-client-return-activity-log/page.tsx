import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "who-opened-client-return-activity-log";
export const metadata = guideMetadata(SLUG);

const INTUIT = "https://accountants.intuit.com/support/en-us/help-article";
const ULTRATAX = "https://www.thomsonreuters.com/en-us/help/ultratax-cs";

const S = {
  microsoftOn: {
    label: "Microsoft on turning the record on",
    href: "https://learn.microsoft.com/en-us/purview/audit-log-enable-disable",
  },
  microsoftSearch: {
    label: "Microsoft on searching the record",
    href: "https://learn.microsoft.com/en-us/purview/audit-search",
  },
  microsoftEvents: {
    label: "Microsoft's list of what is recorded",
    href: "https://learn.microsoft.com/en-us/purview/audit-log-activities",
  },
  windowsFolder: {
    label: "Microsoft on recording use of a Windows folder",
    href: "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/apply-a-basic-audit-policy-on-a-file-or-folder",
  },
  googleDrive: { label: "Google on Drive activity", href: "https://support.google.com/a/answer/4579696?hl=en" },
  ultrataxEvents: { label: "UltraTax CS list of events", href: `${ULTRATAX}/platform/screens/hidh_ssu_didyouknow` },
  ultrataxLog: {
    label: "UltraTax CS event history",
    href: `${ULTRATAX}/clients/log-status-events-for-a-single-client`,
  },
  ultrataxReports: {
    label: "UltraTax CS client reports",
    href: `${ULTRATAX}/clients/analyze-and-print-client-listing-reports`,
  },
  lacerteLog: {
    label: "Intuit on the Lacerte Client Log",
    href: `${INTUIT}/client-letters/viewing-printing-client-log-lacerte/L9eZWp6eA_US_en_US`,
  },
  lacerteLock: {
    label: "Intuit on locking a Lacerte return",
    href: `${INTUIT}/state-taxes/locking-unlocking-tax-returns-lacerte/L8V6yw5QZ_US_en_US`,
  },
  proconnectLog: {
    label: "Intuit on the ProConnect Tax Audit Log",
    href: "https://accountants.intuit.com/taxprocenter/practice-management/workflow-tools/managing-tax-return-review-and-approvals-across-offices-on-cloud-tax-software/",
  },
  proconnectLock: {
    label: "Intuit on locking a ProConnect Tax return",
    href: `${INTUIT}/electronic-filing/lock-unlock-returns-proconnect-tax/L3Suxy6wy_US_en_US`,
  },
  proseriesRights: {
    label: "Intuit on ProSeries Access Rights",
    href: `${INTUIT}/employee-management/managing-access-rights-proseries/L724rIRBw_US_en_US`,
  },
  proseriesPasswords: {
    label: "Intuit on ProSeries passwords",
    href: `${INTUIT}/access-permissions/setting-primary-client-level-electronic-filing/L7ijZOFpX_US_en_US`,
  },
  drakeManual: {
    label: "the 2025 Drake Tax manual",
    href: "https://www.drakesoftware.com/sharedassets/manuals/draketaxusersmanual.pdf",
  },
  lacerteFiled: {
    label: "Intuit on the Lacerte e-file activity report",
    href: `${INTUIT}/electronic-filing/print-e-file-activity-report/L3fvKBZQW_US_en_US`,
  },
  proconnectFiled: {
    label: "Intuit on the ProConnect Tax e-file history",
    href: `${INTUIT}/electronic-filing/finding-return-submission-identification-number/L5IwrkMBd_US_en_US`,
  },
  proseriesFiled: {
    label: "Intuit on ProSeries e-file reports",
    href: `${INTUIT}/electronic-filing/creating-printing-e-file-reports-proseries/L5BWA3GDW_US_en_US`,
  },
  proseriesLock: {
    label: "Intuit on locking a ProSeries return",
    href: `${INTUIT}/data-security/lock-return-proseries/L9wJipBQn_US_en_US`,
  },
} as const satisfies Record<string, Source>;

const QUESTIONS = `Hello,

We use [product, version and tax year]. Please answer in writing.

1. Does the program record when a user opens a client's return, even if they change nothing?
2. Does it record changes? Does it show the field, the old value and the new value?
3. Does it record printing, saving as a PDF, exporting and e-filing?
4. Does each entry show the user, the date and the time?
5. Is the record on by default? If not, how do we turn it on?
6. How long is it kept, and does it carry over when we install next year's program?
7. Who can edit, clear or turn off the record?
8. If the program has no such record, can your support team look up activity for us?

Thank you,
[name]`;

const SIGN_OFF = `BANK ACCOUNT CHANGE SIGN-OFF

Client file number: [number]
Date and time of the request: [date, time]
How it came in: [phone, email, portal, in person]
Old account, last 4 digits only: [0000]
New account, last 4 digits only: [0000]
Client called at the number already in our file: [date, time, who called]
Client confirmed the new account: [yes or no]
Entered by: [name]
Checked against the client's document by a second person: [name, date]
Client signed after the change: [date]`;

const TEST_SHEET = `ACTIVITY RECORD PRACTICE SEARCH

Program and version: [name, version]
Date: [date]
Practice client used: [made-up name]
Person who did the actions: [name, login used]
Person who searched: [name]

What we did, and when
Opened only: [time]
Changed the phone number: [time, old number, new number]
Printed or saved a PDF: [time]

What the record showed
Opened: [yes or no]
Changed: [yes or no. Old and new number shown?]
Printed: [yes or no]
Right person: [yes or no]
Right time: [yes or no]

Where we found it: [menu or report name]
How far back it goes: [oldest entry]
Who can clear it or turn it off: [names]
What we'll do about anything missing: [action, name, date]`;

const PLAN_WITH = `Records of who used client files

[Program] records [opened / changed / printed / filed], with the user and the time. Each person signs in with their own login, and logins are not shared. Only [name] can clear the record or change its settings.

[Name] looks at the record every [month] and writes down the date and what they found. We save a copy every [month], because the program keeps it for [period]. We tested the record on [date].`;

const PLAN_WITHOUT = `Known gap: no record of who opened a return

On [date], [software company] told us that [program and version] does not record [who opened a return / who changed a return / what was changed]. Their reply is saved in [place].

Until that changes, we do the following:

Each person has their own Windows login and their own login to [program]. Nobody shares one.
Only [names] can open the folder where client returns are stored. [Windows / our file storage] records use of that folder by login. It does not show what changed inside a return.
Returns are [locked / password-protected] after filing. Only [name] can unlock them.
Two people sign off on any change to a client's bank account.
[Name] looks at the sign-in and folder records every [month] and writes down what they found.

These steps do not show who opened a particular return inside the program. [Name] accepted that risk on [date] and will ask the software company again, or look at other programs, by [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 28, 2026"
      answer={
        <>
          Sometimes. UltraTax CS records that a client was opened. Lacerte and ProConnect Tax record who made changes. We
          found no log of who opened or changed a return in the 2025 Drake Tax manual or in Intuit&apos;s ProSeries help
          pages. Microsoft 365 can show who opened a file stored there, but on Business plans you have to turn that on first.
        </>
      }
      lead={
        <>
          For owners and managers of small tax offices where more than one person works in the client files. If you think
          someone is misusing client files now, go to{" "}
          <a href="#if-you-suspect-someone-what-to-save-first" className="text-copper-bright underline underline-offset-4">
            what to save first
          </a>.
        </>
      }
      sources={[
        G.safeguardsWho, G.ftcParts, G.ftcExempt, G.irs4557, G.irs1345,
        S.ultrataxEvents, S.ultrataxLog, S.ultrataxReports, S.lacerteLog, S.lacerteLock, S.lacerteFiled, S.proconnectLog,
        S.proconnectLock, S.proconnectFiled, S.proseriesRights, S.proseriesPasswords, S.proseriesLock, S.proseriesFiled,
        S.drakeManual, S.microsoftOn, S.microsoftSearch, S.microsoftEvents, S.windowsFolder, S.googleDrive,
      ]}
      related={[
        "wisp-log-and-records-to-keep",
        "limit-remote-preparer-to-their-clients",
        "seasonal-staff-logins-tax-season",
        "fake-client-email-changed-refund-account",
      ]}
      next={{ title: "See what else your office should be keeping track of" }}
      sections={[
        {
          title: "What each tax program records",
          body: (
            <>
              <P>
                This table covers only what the makers&apos; own pages say. “Not stated” means the pages we read
                don&apos;t mention it. The program may still do it, so ask.
              </P>
              <Table
                caption="What tax programs record about a client's return, according to their makers, December 2026"
                head={["Program", "Opened", "Changed", "Printed", "Filed", "By whom"]}
                body={[
                  ["UltraTax CS", "Yes", "Some events, such as a changed entity type", "Yes", "Yes", "Shown in the event history. Ask if that covers every automatic event"],
                  ["Lacerte", "Not stated", "Yes, as a count of fields changed", "Yes, but not which forms", "Yes, with dates", "Yes, for changes"],
                  ["ProConnect Tax", "Not stated", "Yes, for 2025 returns and later", "Not stated", "Yes, in the e-file history", "Yes, for changes"],
                  ["Drake Tax", "Not stated", "Only the date of the last change", "Not stated", "Yes, with dates", "Shows who worked on the return, but not who made each change"],
                  ["Drake Documents (stored files, such as PDFs)", "Yes", "Moves and renames", "Not stated", "Does not apply", "Yes"],
                  ["ProSeries", "Not stated", "Not stated", "Not stated", "Yes, with date and time", "Not stated"],
                ]}
              />
              <H>Where to find the record, and its limits</H>
              <Named
                items={[
                  {
                    name: "UltraTax CS",
                    body: (
                      <>
                        Go to Utilities, then Client Listing Reports, and choose Client Status History. The list of automatic
                        events includes “Opened client” and “Return printed.” There&apos;s also a User Activity report, sorted
                        by user. The help page shows how to change the time on a logged event or delete one, so
                        don&apos;t treat the history as proof. <Cite s={[S.ultrataxEvents, S.ultrataxReports, S.ultrataxLog]} />
                      </>
                    ),
                  },
                  {
                    name: "Lacerte",
                    body: (
                      <>
                        On the Clients tab, highlight the client, press F4 and open the Client Log tab. It shows the date, the
                        time, the person and how many fields changed. It doesn&apos;t tell you which fields. The Clear Log button
                        erases it, and you can&apos;t get it back. <Cite s={S.lacerteLog} />{" "}
                        Filing dates are in a separate report, under E-File, then e-file Reports/Messages.{" "}
                        <Cite s={S.lacerteFiled} />
                      </>
                    ),
                  },
                  {
                    name: "ProConnect Tax",
                    body: (
                      <>
                        The Audit Log lets you review changes, see who made them, and preview or bring back an earlier version.
                        Intuit says it covers tax year 2025 returns and later. <Cite s={S.proconnectLog} />{" "}
                        For filing, open the E-File Dashboard and click the return&apos;s status.{" "}
                        <Cite s={S.proconnectFiled} />
                      </>
                    ),
                  },
                  {
                    name: "Drake Tax",
                    body: (
                      <>
                        The manual describes a Client Status Manager. It can show who worked on a return, the date of the last
                        change, and when the return was sent and answered. That&apos;s a tracking list, and the manual
                        doesn&apos;t describe a history of each change. Ask Drake about your version.{" "}
                        <Cite s={S.drakeManual}>2025 Drake Tax manual, pages 94 and 225</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Drake Documents",
                    body: (
                      <>
                        Select a file and press F9. The audit log shows opening, exporting, copying, moving and renaming,
                        with the user and the time. It covers the stored document, not the return in Drake Tax.{" "}
                        <Cite s={S.drakeManual}>2025 Drake Tax manual, page 321</Cite>
                      </>
                    ),
                  },
                  {
                    name: "ProSeries",
                    body: (
                      <>
                        We found no Intuit help page that describes a record of who opened or changed a return, so ask Intuit
                        about your version. For filing, the Electronic Filing Client Status History report shows each status
                        with its date and time. <Cite s={S.proseriesFiled} />{" "}
                        ProSeries Professional also has Access Rights, which limit what each user can do.{" "}
                        <Cite s={S.proseriesRights} />
                      </>
                    ),
                  },
                  {
                    name: "CCH, TaxSlayer Pro, TaxAct and others",
                    body: "We couldn't confirm what these record from a page we could open. Send the maker the questions below.",
                  },
                ]}
              />
              <P>
                For a client&apos;s books in QuickBooks Online, see{" "}
                <TextLink href="/blog/quickbooks-access-former-clients-and-staff">whose QuickBooks your office can still open</TextLink>.
                It says where Intuit keeps the logs.
              </P>
              <CopyText title="Questions for your software company" text={QUESTIONS} />
            </>
          ),
        },
        {
          title: "Microsoft 365: check that the record is on",
          body: (
            <>
              <P>
                Microsoft says this record, called auditing, isn&apos;t on by default for Business Basic, Business Standard
                and Business Premium. Someone with an admin login has to turn it on. <Cite s={S.microsoftOn} />
              </P>
              <Numbered
                items={[
                  {
                    title: "Open the Audit page",
                    body: (
                      <p>
                        Sign in to the Microsoft Purview portal with your admin login. Choose Audit. If you don&apos;t see it,
                        choose View all solutions first.
                      </p>
                    ),
                  },
                  {
                    title: "Look for the banner",
                    body: (
                      <p>
                        If auditing is off, a banner says “Start recording user and admin activity.” Select it. If you get an
                        error or can&apos;t open the page, your login may not have permission. Ask whoever manages your
                        Microsoft account.
                      </p>
                    ),
                  },
                  {
                    title: "Wait, then test it",
                    body: (
                      <p>
                        Microsoft says it can take up to 60 minutes to turn on, and several hours before activity shows up in a
                        search. Open a test file, then search for it the next day.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                For files in OneDrive and SharePoint, the record includes files opened, changed, downloaded and moved.{" "}
                <Cite s={S.microsoftEvents} />{" "}
                A search result shows the date, the user, the file and the internet address
                the person used. <Cite s={S.microsoftSearch} />
              </P>
              <H>Four limits to know</H>
              <List
                items={[
                  "It starts when you turn it on. You can't search for anything before that.",
                  <>
                    Business plans keep it for 180 days, unless you&apos;ve bought a higher-level add-on. To hold on to a longer history, export a copy before then.{" "}
                    <Cite s={S.microsoftSearch} />
                  </>,
                  "Times are in UTC, which is hours ahead of U.S. time. A file opened at 5 pm in California shows as the next day.",
                  "It covers files kept in Microsoft 365. It won't show what someone did inside a tax program that stores its returns on your own computer or server.",
                ]}
              />
              <P>
                Google Workspace has something similar. An admin can go to Reporting, Audit and investigation, then Drive log
                events. Google says most of these are recorded only for files owned by users on supported plans, so check
                yours. <Cite s={S.googleDrive} />
              </P>
            </>
          ),
        },
        {
          title: "What to do if your program keeps no log",
          body: (
            <>
              <P>
                These steps won&apos;t rebuild a history you don&apos;t have. They give you something to look at from now on, and
                they make a quiet change harder. They&apos;re our suggestions.
              </P>
              <Numbered
                items={[
                  {
                    title: "Give each person their own logins",
                    body: (
                      <p>
                        That means one for Windows and one for the tax program. If two people share a login, every record will
                        show the same name. This helps even if your program does keep a log.
                      </p>
                    ),
                  },
                  {
                    title: "Turn on records for the client folder",
                    body: (
                      <>
                        <p>
                          If returns sit in a folder on your computer or server, Windows can record which login used the files.
                          It&apos;s off until someone sets it up, and it can fill up quickly, so have your IT person do it.{" "}
                          <Cite s={S.windowsFolder} />
                        </p>
                        <p>
                          Ask them to cover only the client folder, make the log large enough to last between your checks, and show
                          you how to read it. It can show that a file was used. It won&apos;t show which line of the return changed.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Lock returns once they're filed",
                    body: (
                      <>
                        <p>
                          In Lacerte, ProConnect Tax and ProSeries, a locked return can be read but not changed.{" "}
                          <Cite s={[S.lacerteLock, S.proconnectLock, S.proseriesLock]} />{" "}
                          Drake Tax has an option to lock a return after it&apos;s accepted. The manual says unlocking isn&apos;t
                          available in every setup, so try it on a practice return.{" "}
                          <Cite s={S.drakeManual}>2025 Drake Tax manual, page 272</Cite>
                        </p>
                        <p>
                          Drake Tax and ProSeries can also put a password on one client&apos;s file.{" "}
                          <Cite s={[S.drakeManual, S.proseriesPasswords]} />{" "}
                          In any program, a lock only helps if few people can undo it. Ask who can.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Have a second person sign off on bank changes",
                    body: (
                      <>
                        <p>
                          A changed refund account can do the most harm the fastest. Call the client at the number already in your
                          file. Then have someone other than the person who typed it compare the account with the client&apos;s
                          document. If you work alone, make the call and fill in the same slip.
                        </p>
                        <p>
                          The IRS also sets a hard stop for e-filed returns: “Providers must not alter the Direct Deposit
                          information in the electronic record after taxpayers have signed the tax return.”{" "}
                          <Cite s={G.irs1345} />
                        </p>
                      </>
                    ),
                  },
                ]}
              />
              <CopyText title="Bank account change sign-off" text={SIGN_OFF} />
            </>
          ),
        },
        {
          title: "If you suspect someone: what to save first",
          body: (
            <>
              <P>
                If money is moving, or a stranger may be in your systems, start with{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login">what to do on the first day</TextLink>. If a
                refund account was changed, use{" "}
                <TextLink href="/blog/fake-client-email-changed-refund-account">
                  the steps for a changed refund account
                </TextLink>. Otherwise, go in this order.
              </P>
              <Numbered
                items={[
                  {
                    title: "Stop more harm without erasing anything",
                    body: (
                      <p>
                        If client information is at risk, turn off the person&apos;s access now. Disable the login. Don&apos;t
                        delete it, and don&apos;t wipe or reset their computer. Hold any unfiled return you&apos;re worried about.
                      </p>
                    ),
                  },
                  {
                    title: "Save the records that can disappear",
                    body: (
                      <p>
                        Print or export the program&apos;s log, the Microsoft or Google record, and the sign-in history. Ask your
                        IT person to copy the Windows logs and any remote access history. Put the copies where the person
                        can&apos;t reach them. Don&apos;t use a “clear log” button.
                      </p>
                    ),
                  },
                  {
                    title: "Save the return as it is now, and as it was filed",
                    body: (
                      <p>
                        Keep the last good backup from being overwritten. Find the filed copy and make a PDF of the current one.
                        Try not to save the live return again, because your name may replace the last one shown.
                      </p>
                    ),
                  },
                  {
                    title: "Write down what you know",
                    body: (
                      <p>
                        Note the client, what looks wrong, when you noticed, and each thing you did, with the time. Keep facts
                        and guesses apart.
                      </p>
                    ),
                  },
                  {
                    title: "Look for an ordinary reason",
                    body: (
                      <p>
                        A software update can change the numbers on a return that was already filed. Intuit says so about
                        Lacerte. <Cite s={S.lacerteLog} />{" "}
                        A log also names a login, which isn&apos;t always the person.{" "}
                        Someone may have used a computer that was left signed in, or a stolen password.
                      </p>
                    ),
                  },
                  {
                    title: "Get advice before you accuse anyone",
                    body: (
                      <p>
                        Talk to an attorney before you confront or dismiss someone, or look through their personal phone or
                        accounts. Your insurance company may also need to hear from you early.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If someone did misuse or change client information, you may have to report it. The IRS says e-file providers of
                individual returns must report a security incident “as soon as possible but not later than the next business day
                after confirmation of the incident.” <Cite s={G.irs1345} />{" "}
                Here&apos;s{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who else to tell, and by when</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Run a practice search before you need one",
          body: (
            <>
              <P>
                This shows you what your own version records. It takes two people and about 30 minutes, which is our estimate. If
                you work alone, do both parts.
              </P>
              <Numbered
                items={[
                  {
                    title: "Make a practice client",
                    body: (
                      <p>
                        Use a made-up name and no real Social Security number. Never e-file it. If you pay for each return, ask the
                        software company first whether a practice return will be charged.
                      </p>
                    ),
                  },
                  {
                    title: "Have one person do three things",
                    body: (
                      <p>
                        They open the return and close it. They open it again, change the phone number and save. Then they print it
                        or save a PDF. They write down the time of each step and don&apos;t show you.
                      </p>
                    ),
                  },
                  {
                    title: "Try to find all three",
                    body: (
                      <p>
                        Use only the program&apos;s records. For Microsoft 365, use a test file and search the next day. Fill in
                        the sheet, including what you couldn&apos;t find.
                      </p>
                    ),
                  },
                ]}
              />
              <Example title="Example: a practice search at a made-up office">
                <P>
                  This office is invented. Lena owns it and Marcus prepares returns. At 10:05 Marcus opens the practice return and
                  closes it. At 10:10 he changes the phone number, and at 10:15 he prints.
                </P>
                <P>
                  Lena finds the 10:10 change under Marcus&apos;s name, but not the old phone number. She finds that something was
                  printed. She can&apos;t find the 10:05 visit at all. She also sees that Marcus could have cleared the log.
                </P>
                <P>
                  She writes in the plan that the program doesn&apos;t show who only looked at a return. She asks the software
                  company how to stop staff from clearing the log, and starts saving a copy on the first of each month.
                </P>
              </Example>
              <CopyText title="Practice search sheet" text={TEST_SHEET} />
            </>
          ),
        },
        {
          title: "What the rule asks for, and what to write in your plan",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers tax preparers. <Cite s={G.safeguardsWho} />{" "}
                It says to have “policies, procedures, and controls designed to
                monitor and log the activity of authorized users and detect unauthorized access or use of, or tampering with,
                customer information by such users.” <Cite s={G.ftcParts}>314.4(c)(8)</Cite>{" "}
                The exception for offices with fewer than 5,000 people on file doesn&apos;t remove this part.{" "}
                <Cite s={G.ftcExempt} />
              </P>
              <P>
                IRS Publication 4557 suggests audit logs that show “who performed the activity, when it was performed, and what
                changes were made.” <Cite s={G.irs4557} />
              </P>
              <P>
                The rule doesn&apos;t say what each entry must show, or what to do when a program can&apos;t keep a log. So
                we can&apos;t tell you that the steps above are enough. If your main tax program has no log, ask an attorney
                about your plan&apos;s wording, and keep asking the software company.
              </P>
              <P>
                Your written security plan, often called{" "}
                <TextLink href="/blog/what-is-a-wisp">a WISP</TextLink>, should describe what your office really does. Use the
                wording that fits, and take out any line that isn&apos;t true yet.
              </P>
              <CopyText title="Plan wording, if your program keeps a record" text={PLAN_WITH} />
              <CopyText title="Plan wording, if your program has no log" text={PLAN_WITHOUT} />
              <P>
                Then look at the records on a set day. Our{" "}
                <TextLink href="/blog/wisp-log-and-records-to-keep">filled-in monthly log</TextLink>{" "}
                shows where to write down what you found.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

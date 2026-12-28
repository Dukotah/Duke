import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, Checklist, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "seasonal-staff-logins-tax-season";
export const metadata = guideMetadata(SLUG);

const S = {
  googleLeaves: { label: "Google on when someone leaves", href: "https://support.google.com/a/answer/6329207" },
  googleKey: { label: "Google on security keys", href: "https://support.google.com/accounts/answer/6103523?hl=en" },
  googleSuspend: { label: "Google on suspending a user", href: "https://support.google.com/a/answer/33312" },
  microsoftBlock: {
    label: "Microsoft on blocking sign-in",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1",
  },
  microsoftLeaves: {
    label: "Microsoft on when someone leaves",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee",
  },
  irsEfin: {
    label: "the IRS page on looking after your EFIN",
    href: "https://www.irs.gov/tax-professionals/how-to-maintain-monitor-and-protect-your-efin",
  },
} as const satisfies Record<string, Source>;

const LOG = `SEASONAL LOGIN AND SHUT-OFF LOG

Office: [name]
Person: [name]
Role: [job]
What the job needs: [programs and folders]
Planned last day: [date]

BEFORE ACCESS STARTS
Trained by, and date: [name, date]
Signed that they read the plan: [date]
Second step set up: [key, app or other, and the spare]

ACCESS (one line for each login or item)
[Tax software]. What they can open: [detail]. On: [date]. Off: [date, time, by whom]
[Office email]. On: [date]. Off: [date, time, by whom]. Mail now goes to: [name]
[Client portal]. What they can open: [detail]. On: [date]. Off: [date, time, by whom]
[Cloud storage]. What they can open: [detail]. On: [date]. Off: [date, time, by whom]
[Remote access]. On: [date]. Off: [date, time, by whom]
[Computer login]. On: [date]. Off: [date, time, by whom]
[Scheduling, payroll, phone system]. On: [date]. Off: [date, time, by whom]
[Keys, badge, laptop, security key]. Given: [date]. Back: [date]

ON THE LAST DAY
Shared passwords and door or alarm codes changed: [which, date]
On the IRS e-file application? [no, or yes and the date removed]
Tried to sign in after shut-off, and it failed: [which logins, time]
Shut off by: [name]
Anything still open: [what, who, by when]

Don't write passwords or codes on this log.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      answer={
        <>
          Give each seasonal person their own login, only for what the job needs, after they&apos;ve been trained. Add a second
          step on something they carry. On their last day, shut off every login while they&apos;re still in the building, and
          write down the time.
        </>
      }
      lead="For small tax offices that bring in help from January to April. There's a log to copy that starts on the first day and ends on the last, with one made-up person filled in."
      sources={[
        G.ftcParts, G.safeguardsWho, G.irsTemplate, G.irs4557, G.irs3112, S.irsEfin,
        S.googleKey, S.googleLeaves, S.googleSuspend, S.microsoftBlock, S.microsoftLeaves,
      ]}
      related={[
        "limit-remote-preparer-to-their-clients",
        "wisp-training-small-tax-office",
        "second-step-without-a-smartphone",
        "tax-season-security-checklist",
      ]}
      next={{ title: "Check the rest before the season starts" }}
      sections={[
        {
          title: "What the rule says about seasonal help",
          body: (
            <>
              <P>
                The FTC Safeguards Rule has no separate track for temporary staff. It defines an authorized user as “any employee,
                contractor, agent, customer, or other person” allowed into your systems or data.{" "}
                <Cite s={G.safeguardsWho}>16 CFR 314.2(a)</Cite>{" "}Three parts matter most here:
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Limits.</strong>{" "}People get access “only to customer information that they need to
                    perform their duties and functions.” <Cite s={G.ftcParts}>314.4(c)(1)(ii)</Cite>
                  </>,
                  <>
                    <strong className="text-white">A second step.</strong>{" "}You must “implement multi-factor authentication for any
                    individual accessing any information system,” unless the person in charge of security approves something as
                    strong in writing. <Cite s={G.ftcParts}>314.4(c)(5)</Cite>
                  </>,
                  <>
                    <strong className="text-white">Training.</strong>{" "}You must provide “your personnel with security awareness
                    training.” <Cite s={G.ftcParts}>314.4(e)(1)</Cite>
                  </>,
                ]}
              />
              <P>
                The IRS sample plan goes further. It says “all new employees will be trained before PII access is granted.” PII is
                personal information, such as a client&apos;s name and Social Security number. <Cite s={G.irsTemplate}>Publication 5708, page 12</Cite>
              </P>
              <P>
                None of this says how many days before the start date to do it. We suggest at least a week, because
                Google says you may have to wait 7 days before a new security key works at sign-in. <Cite s={S.googleKey} />
              </P>
            </>
          ),
        },
        {
          title: "Before their first day",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Decide what the job needs",
                    body: (
                      <p>
                        Write it down before you create a login. The table after this list has examples.
                      </p>
                    ),
                  },
                  {
                    title: "Make a login for each person",
                    body: (
                      <p>
                        Use their name, not “temp1” or “front desk.” With a shared login, you can&apos;t tell who opened a file, and
                        you can&apos;t shut one person out without changing it for all of them. The IRS says not to share passwords
                        among employees. <Cite s={G.irs4557}>Publication 4557, page 6</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Set up the second step together",
                    body: (
                      <>
                        <p>
                          Do it at their desk, on a phone or key that they&apos;ll have with them. Don&apos;t send every code to the
                          owner&apos;s phone. It leads to reading codes out loud, and that&apos;s the habit a scam caller wants.
                        </p>
                        <p>
                          If they&apos;d rather not use their own phone, or don&apos;t have a smartphone, give them a security key and
                          collect it on the last day.{" "}
                          <TextLink href="/blog/second-step-without-a-smartphone#staff-who-won-t-use-their-own-phone">Other choices for staff</TextLink>.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Train them, then have them sign",
                    body: (
                      <p>
                        Allow about 30 minutes, by our estimate. Here&apos;s{" "}
                        <TextLink href="/blog/wisp-training-small-tax-office">an agenda and a sign-in sheet</TextLink>. The IRS sample
                        plan has a handout for new and temporary people, Attachment B, and a page for them to sign, Attachment D.{" "}
                        <Cite s={G.irsTemplate}>Publication 5708, pages 20 and 23</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Start their log",
                    body: (
                      <p>
                        Write down every login as you turn it on, with the date. Add keys, alarm codes and any office laptop. This is
                        the list you&apos;ll work from in April. There&apos;s one to copy below.
                      </p>
                    ),
                  },
                ]}
              />
              <Table
                caption="Example access for three seasonal jobs"
                head={["Job", "Probably needs", "Probably doesn't need"]}
                body={[
                  ["Scanning and filing", "The folder where new documents go", "Tax software, finished returns, the email of others"],
                  ["Front desk", "The calendar, the phone and their own email", "Client folders, tax software"],
                  ["Seasonal preparer", "Tax software and documents for the clients they work on", "Everyone else's clients, user settings, the full client export"],
                ]}
              />
              <P>
                These are our examples. Limiting a preparer to certain clients depends on your software.{" "}
                <TextLink href="/blog/limit-remote-preparer-to-their-clients">How to show a preparer only their own clients</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "During the season",
          body: (
            <List
              items={[
                <>
                  Keep client files off personal laptops, phones and memory sticks that the office doesn&apos;t control. The IRS sample
                  plan suggests making that a policy. <Cite s={G.irsTemplate}>Publication 5708, page 18</Cite>
                </>,
                "If someone's job changes, change their access that day and note it on the log.",
                "Make it easy to report a mistake. A person who clicked something should tell you in the first minute, not at closing time.",
                <>
                  Once a week, compare the number of returns filed under your EFIN, your e-file number, with the number you sent. The IRS recommends a
                  weekly check. It&apos;s in your e-Services account, under EFIN Status.{" "}
                  <Cite s={G.irs4557}>Publication 4557, pages 8 and 9</Cite>{" "}
                  <TextLink href="/blog/efin-shows-too-many-returns">What to do if the IRS number is higher</TextLink>.
                </>,
              ]}
            />
          ),
        },
        {
          title: "The last day",
          body: (
            <>
              <P>
                IRS Publication 4557 says to keep people who leave out of client information by “immediately deactivating their
                passwords and user names.” <Cite s={G.irs4557}>Page 15</Cite>{" "}The sample plan says “at the time of termination.”{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 9</Cite>{" "}Have them finish and hand things over first. Then work
                down this list while they&apos;re still there. If you&apos;re parting on bad terms, shut off the logins before you
                talk.
              </P>
              <Checklist
                items={[
                  { item: "Tax software login, including any download or update account, and last year's program" },
                  { item: "Office email. Sign it out of their phone, and decide who gets their messages" },
                  { item: "Client portal and cloud storage, including folders shared to a personal address" },
                  { item: "Remote access to the office" },
                  { item: "Computer login, scheduling, payroll and phone system" },
                  { item: "Any password they knew that others use, such as the Wi-Fi" },
                  { item: "Keys, badge, security key, alarm code and office devices" },
                  { item: "The IRS e-file application, if they're on it" },
                  { item: "A test sign-in that fails, and the time written on the log" },
                ]}
              />
              <H>Changing the password may not sign them out right away</H>
              <P>A phone or home computer that was already signed in can stay in for a while. The two big email companies say this:</P>
              <Table
                caption="How to shut off email in Google Workspace and Microsoft 365"
                head={["Account", "What to do"]}
                body={[
                  ["Google Workspace", <>Change the password, reset their sign-in cookies, remove their recovery email and phone, and take their security keys and app passwords off the account. Also remove any other apps they connected to it. <Cite s={S.googleLeaves} /></>],
                  ["Microsoft 365", <>Reset the password and choose “Sign out of all sessions.” They&apos;re asked to sign in again within an hour, or when they leave the page they&apos;re on. Then block sign-in. Microsoft says the block alone can take up to 24 hours. <Cite s={S.microsoftBlock} /></>],
                ]}
              />
              <H>The IRS e-file application</H>
              <P>
                Most seasonal staff aren&apos;t on it. Check if you ever made someone a Contact, the person the IRS calls
                about the application, or a Delegated User, someone you let handle the application or use e-Services. The IRS says you “must submit updates within 30 days of a
                change of any information,” and names removing people who are no longer with the firm. Submit the application again after you
                remove a Delegated User or Contact. <Cite s={G.irs3112}>Publication 3112, page 12</Cite>{" "}Late updates “may result in the
                inactivation of your EFIN.” <Cite s={S.irsEfin} />{" "}We suggest doing it the same day.
              </P>
              <P>
                If the person leaving is an owner or the one in charge, there&apos;s more to change.{" "}
                <TextLink href="/blog/efin-when-your-firm-moves-or-changes#when-a-person-leaves">When a person leaves</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "A shut-off log, filled in and blank",
          body: (
            <>
              <P>
                The rule doesn&apos;t ask for this log. It does ask you to review who has access from time to time, and the log makes
                that quick. The IRS sample plan has a shorter version, Attachment F, with the dates access began and ended.{" "}
                <Cite s={[G.ftcParts, G.irsTemplate]} />
              </P>
              <Example title="A made-up helper, start to finish">
                <P>
                  This office and these people are invented. Priya Example scanned documents and answered the phone from January 11 to
                  April 16. Sam, the owner, shut everything off. It took 35 minutes.
                </P>
                <Table
                  caption="A made-up seasonal helper's login and shut-off log"
                  head={["Login or item", "What she could open", "On", "Off"]}
                  body={[
                    ["Training", "Signed the sheet on January 8", "Jan. 8", "Not needed"],
                    ["Office email", "Her own mailbox", "Jan. 11", "Apr. 16, 3:05 p.m. Signed out everywhere. Mail goes to Sam."],
                    ["Cloud storage", "The “To file” folder only", "Jan. 11", "Apr. 16, 3:10 p.m."],
                    ["Scheduling", "Calendar, no client notes", "Jan. 11", "Apr. 16, 3:15 p.m."],
                    ["Client portal", "Added March 1 to help with uploads", "Mar. 1", "Apr. 16, 3:20 p.m."],
                    ["Computer login", "Front desk computer", "Jan. 11", "Apr. 16, 3:25 p.m."],
                    ["Tax software", "Never had one", "None", "Checked the user list. Not there."],
                    ["Front door key and security key", "One of each", "Jan. 11", "Both back Apr. 16"],
                    ["Wi-Fi password", "She knew it", "Jan. 11", "Changed Apr. 16, 3:35 p.m."],
                    ["E-file application", "Not on it", "None", "Checked Apr. 16"],
                    ["Test", "Tried email and storage on her phone", "None", "Both refused at 3:40 p.m."],
                  ]}
                />
                <P>
                  The portal line is the one that&apos;s easy to miss. It was added in March, and nobody would have remembered it
                  without the log.
                </P>
              </Example>
              <CopyText title="Seasonal login and shut-off log" text={LOG} />
              <P>
                Keep the finished log with your security plan.{" "}
                <TextLink href="/blog/wisp-log-and-records-to-keep">Other records worth keeping</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "If they're coming back next year",
          body: (
            <>
              <P>
                Shut the login off anyway. An account nobody uses from May to January is one nobody is watching. You don&apos;t
                always have to delete it, but check what your email company does first:
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Google Workspace.</strong>{" "}You can suspend the account and turn it back on later.
                    The mail and files stay, but new email is blocked, and Google charges the same price as for an active account.{" "}
                    <Cite s={S.googleSuspend} />
                  </>,
                  <>
                    <strong className="text-white">Microsoft 365.</strong>{" "}You can block sign-in and keep the account. If you take away
                    the paid license, the person&apos;s email is kept for 30 days and then deleted for good. Save anything you need
                    first. <Cite s={S.microsoftLeaves} />
                  </>,
                ]}
              />
              <P>
                Client messages in that mailbox may be records you have to keep. Here&apos;s{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">how long to keep client files</TextLink>.
              </P>
              <P>
                When they return, train them again before you turn anything on. Have them sign a new sheet, and start a new log. Don&apos;t
                reuse last year&apos;s access without checking that the job is the same.
              </P>
            </>
          ),
        },
        {
          title: "If you missed someone",
          body: (
            <P>
              It happens. Open the user list in your email, tax software and portal today, and look for names that shouldn&apos;t be
              there. Shut them off and write down the date. Then look at when each one was last used. If it was used after the
              person left, treat it as{" "}
              <TextLink href="/blog/first-day-lost-laptop-suspicious-login">a suspicious login</TextLink>.
            </P>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "free-gmail-or-yahoo-for-tax-business";
export const metadata = guideMetadata(SLUG);

const S = {
  irsTip: {
    label: "IRS Tax Tip 2019-122",
    href: "https://www.irs.gov/newsroom/tax-preparers-can-follow-these-simple-steps-to-protect-client-data",
  },
  irsPtin: {
    label: "the IRS page on PTIN accounts",
    href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-ptin-application-renewal-assistance",
  },
  ownStep: { label: "Google on 2-Step Verification", href: "https://support.google.com/accounts/answer/185839" },
  devices: { label: "Google on devices with access", href: "https://support.google.com/accounts/answer/3067630" },
  lastActivity: { label: "Google on Gmail account activity", href: "https://support.google.com/mail/answer/45938" },
  delegates: { label: "Google on letting others into a mailbox", href: "https://support.google.com/mail/answer/138350" },
  checkSettings: { label: "Google's Gmail security tips", href: "https://support.google.com/mail/answer/7036019" },
  forward: { label: "Google on forwarding Gmail", href: "https://support.google.com/mail/answer/10957" },
  autoReply: { label: "Google on automatic replies", href: "https://support.google.com/mail/answer/25922" },
  search: { label: "Google's list of Gmail searches", href: "https://support.google.com/mail/answer/7190" },
  remove: { label: "Google on deleting messages", href: "https://support.google.com/mail/answer/7401" },
  inactive: { label: "Google on inactive accounts", href: "https://support.google.com/accounts/answer/12418290" },
  oneUser: { label: "Google on shared logins", href: "https://support.google.com/a/answer/33330" },
  suspend: { label: "Google on suspending a user", href: "https://support.google.com/a/answer/33312" },
  logs: { label: "Google on how long logs are kept", href: "https://support.google.com/a/answer/7061566" },
  addendum: { label: "Google's data processing addendum", href: "https://workspace.google.com/terms/dpa_terms.html" },
  bringMail: { label: "Google on importing email", href: "https://support.google.com/a/answer/9476255" },
  msBlock: {
    label: "Microsoft on blocking a former employee",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1",
  },
  msLogs: { label: "Microsoft on activity records", href: "https://learn.microsoft.com/en-us/purview/audit-solutions-overview" },
  msLogsOn: {
    label: "Microsoft on turning the record on",
    href: "https://learn.microsoft.com/en-us/purview/audit-log-enable-disable",
  },
  gmailPop: {
    label: "Google on mail from other accounts",
    href: "https://support.google.com/mail/answer/17101213?hl=en",
  },
} as const satisfies Record<string, Source>;

const MESSAGE = `Subject: Our email address is changing

Hi [first name],

On [date], our office email changes from [old address] to [new address].

You don't need to do anything today. When you next write to us, please use the new address. Our phone number, [office phone number], and our street address are the same.

There's nothing to click or open in this message, and we aren't asking you for any information. If you'd like to check that it's really from us, call the number you already have for us, or the one on the copy of last year's return.

We won't email you new bank details or payment instructions. If you get a message like that, call us before you do anything.

Please don't email tax papers to either address. Send them through [portal name], or bring them in.

[Your name]
[Office name]`;

const AUTO_REPLY = `Subject: We have a new email address

Thank you for writing. [Office name] now uses [new address]. Please send your message there.

We check this old mailbox only [once a week]. If it's urgent, call the office at the number you already have.

Please don't email tax forms, Social Security numbers or bank details to either address.`;

const PLAN = `OFFICE EMAIL

Our work email is [address], with [company and plan]. It is used only for work. [Name] is in charge of it.

These people can open it: [names]. Each person has their own login with a second step. Nobody shares a password.

[Name] looks at the devices and sign-ins on [day] each month and writes down the date and anything odd. When someone leaves, [name] shuts off their access the same day.

We checked the company's terms for its security promises on [date]. A copy is in [place]. Questions still open: [list].

Our old address is [old address]. Only [name] can open it. It has a second step and is checked every [week/month]. Old client papers in it are being cleared, finished through [month and year]. We will decide whether to close it on [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          The FTC rule doesn&apos;t ban free email, but it doesn&apos;t say whether a free account&apos;s standard terms are enough. If
          you work alone, a free Gmail account used only for work, with a second step such as a code at sign-in, can be a reasonable
          start. Once anyone else handles client email, we suggest a paid business account. Yahoo&apos;s terms restrict commercial
          use, so ask Yahoo before you rely on it.
        </>
      }
      lead={
        <>
          For paid tax preparers whose clients have written to the same free address for years. It helps you decide whether to
          change, and how to do it by next tax season.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.ftcParts, G.safeguardsWho, G.irs4557, G.irsTemplate, S.irsTip, G.irs3112, S.irsPtin,
        S.ownStep, S.devices, S.lastActivity, S.delegates, S.checkSettings, S.forward, S.autoReply, S.search, S.remove, S.inactive,
        S.oneUser, G.googleTwoStep, S.suspend, S.logs, S.addendum, S.bringMail, G.microsoftTwoStep, S.msBlock, S.msLogs, S.msLogsOn, S.gmailPop,
      ]}
      related={[
        "google-workspace-vs-microsoft-365-small-business",
        "can-clients-email-tax-documents",
        "starting-a-tax-practice-security",
        "someone-pretending-to-be-your-tax-office",
      ]}
      next={{ title: "See what else your office needs besides safe email" }}
      sections={[
        {
          title: "What the FTC rule and the IRS say about free email",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers people who prepare tax returns for pay.{" "}
                <Cite s={G.safeguardsWho}>16 CFR 314.2(h)</Cite>{" "}
                It doesn&apos;t name any email company or say you must pay for one. These parts matter most for a mailbox with client
                information in it:
              </P>
              <List
                items={[
                  <>A second step for “any individual accessing any information system.” The person in charge of your plan can approve something as safe or safer, in writing. <Cite s={G.ftcParts}>314.4(c)(5)</Cite></>,
                  <>Access only for people who need it. <Cite s={G.ftcParts}>314.4(c)(1)</Cite></>,
                  <>A way to “monitor and log the activity of authorized users.” <Cite s={G.ftcParts}>314.4(c)(8)</Cite></>,
                  <>A contract that requires companies holding client information for you to protect it. <Cite s={G.ftcParts}>314.4(f)(2)</Cite></>,
                ]}
              />
              <P>
                The rule doesn&apos;t say whether the standard terms of a free account are enough for that last one. Ask an attorney if
                you plan to keep client information in one.
              </P>
              <P>
                The IRS gives advice on this too: “Use separate personal and business email accounts.”{" "}
                <Cite s={[S.irsTip, G.irs4557]} />{" "}
                Its sample security plan adds: “Do not send sensitive business information to personal email addresses.”{" "}
                <Cite s={G.irsTemplate} />{" "}
                So don&apos;t use the same mailbox for clients and family.
              </P>
            </>
          ),
        },
        {
          title: "Do Google, Yahoo and AOL allow business use of a free account?",
          body: (
            <>
              <P>
                We read the companies&apos; own terms on December 28, 2026. They can change, so read yours before you decide.
              </P>
              <Table
                caption="What Google, Yahoo and AOL say about using a free email account for business"
                head={["Company", "What its terms say", "What to do"]}
                body={[
                  [
                    "Google (Gmail)",
                    "Its Terms of Service have a section on using Google “on behalf of an organization or business.” An “authorized representative” of the business must agree to the terms.",
                    "Business use is allowed. Check the security points below.",
                  ],
                  [
                    "Yahoo",
                    "Under “Use of Services”: “Unless otherwise expressly stated, you may not access or reuse the Services, or any portion thereof, for any commercial purpose.” Another part bars “commercial activity on non-commercial properties or apps” without Yahoo's written consent. Yet the terms also mention people using Yahoo for a business.",
                    "The terms don't clearly settle it for ordinary office email. Ask Yahoo in writing, or plan to move.",
                  ],
                  [
                    "AOL",
                    "We couldn't open AOL's terms, so we can't confirm this.",
                    "Read the terms linked from your own account, or ask AOL.",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "Free or paid: what changes when you have staff",
          body: (
            <>
              <P>
                “Paid” here means a business plan the office controls, such as Google Workspace or a Microsoft 365 business plan.
                Paying to remove ads or add storage to a personal account doesn&apos;t make it one.
              </P>
              <Table
                caption="Free and paid email accounts compared, for a tax preparer working alone and for a tax office with staff"
                head={["What you need", "Free, working alone", "Free, with staff", "Paid business account"]}
                body={[
                  [
                    "A second step at sign-in",
                    <>You turn it on yourself. Gmail, Yahoo and AOL all offer one. <Cite s={S.ownStep}>Google</Cite></>,
                    "Each person has to turn it on. You can't require it or see from one place who has.",
                    <>An administrator can require it for everyone. <Cite s={[G.googleTwoStep, G.microsoftTwoStep]} /></>,
                  ],
                  [
                    "A record of activity",
                    <>Gmail shows recent devices and the last 10 internet addresses that opened the mailbox. The rule doesn&apos;t say whether that&apos;s enough. <Cite s={[S.devices, S.lastActivity]} /></>,
                    <>You&apos;d have to look in each person&apos;s account. With a shared password, you can&apos;t tell who did what. Google says an account is for one person. <Cite s={S.oneUser} /></>,
                    <>Records for the whole office. Google keeps Gmail records for 6 months. Microsoft keeps its standard records for 180 days, but on its Business plans someone has to turn them on first. <Cite s={[S.logs, S.msLogs, S.msLogsOn]} />{" "}<TextLink href="/blog/who-opened-client-return-activity-log">How to turn them on</TextLink>.</>,
                  ],
                  [
                    "Letting a helper in",
                    "Not needed.",
                    <>Gmail lets you add up to 10 “delegates.” They read, send and delete mail from their own login and can&apos;t change your password. Clients see the helper&apos;s address on what they send. <Cite s={S.delegates} /></>,
                    "Everyone gets their own login and address. Shared addresses are possible too.",
                  ],
                  [
                    "Shutting a helper out",
                    "Not needed.",
                    <>You can remove a delegate. You can&apos;t shut off a helper&apos;s own free account, or get back client mail that&apos;s in it.</>,
                    <>You shut off the login, and the mailbox stays with the office. Microsoft says a block can take up to 24 hours, so reset the password first. Google blocks new mail to a suspended login, so choose where clients should write instead. <Cite s={[S.suspend, S.msBlock]} /></>,
                  ],
                  [
                    "Written promises about security",
                    "General terms for the public. We didn't find a specific promise to protect your clients' data in Google's or Yahoo's terms of service.",
                    "The same, and each person agreed to them separately.",
                    <>Google&apos;s addendum for Workspace says it will “implement and maintain technical, organizational, and physical measures to protect Customer Data.” Ask any other company for its version. <Cite s={S.addendum} /></>,
                  ],
                  [
                    "An address you own",
                    "No. You can't take a gmail.com or yahoo.com address to another company.",
                    "No.",
                    "Yes, if you register your own domain, the part after the @. You can keep the address if you change email companies.",
                  ],
                ]}
              />
              <P>
                With your own domain you can also set up checks that make it harder to fake your address. You can&apos;t do that for
                gmail.com or yahoo.com.{" "}
                <TextLink href="/blog/someone-pretending-to-be-your-tax-office">How those checks work</TextLink>.
              </P>
              <P>
                Paying doesn&apos;t make ordinary email a safe way to send a tax return. You still need a portal or{" "}
                <TextLink href="/blog/send-encrypted-email-outlook-gmail">encrypted email</TextLink>. For plans and prices, see{" "}
                <TextLink href="/blog/google-workspace-vs-microsoft-365-small-business">Google Workspace or Microsoft 365</TextLink>.
              </P>
              <Example title="Example: two made-up offices">
                <P>
                  Lena works alone. She has a Gmail account only for clients, with a second step, and clients send papers through a
                  portal. She keeps it this season, writes that in her plan, and will look again in May.
                </P>
                <P>
                  Sam has a seasonal assistant, and both sign in to one Yahoo mailbox with the same password. He gives her the portal
                  login she needs, changes the Yahoo password, signs out every other device, turns on the second step, and handles the mailbox himself until April.
                  In May he starts the move below.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "If you keep the free account, set it up this way",
          body: (
            <>
              <Checklist
                items={[
                  { item: "It's used only for work. Family, shopping and social accounts use a different address", cite: "IRS advice", href: G.irs4557.href },
                  { item: "It has its own password and a second step, and your backup codes are somewhere safe" },
                  { item: "The recovery phone and email are yours, up to date, and protected too" },
                  { item: "Nobody else knows the password. A helper in Gmail is a delegate instead, with a second step on their own login", cite: "Google's steps", href: S.delegates.href },
                  { item: "You know every device and app that's signed in, and you check each month", cite: "Google's steps", href: S.devices.href },
                  { item: "No forwarding, filter or delegate is there that you didn't set up", cite: "Google's steps", href: S.checkSettings.href },
                  { item: "Clients have a portal or another safe way to send papers" },
                  { item: "The account, and the company behind it, are listed in your security plan" },
                ]}
              />
              <P>
                If you find a device or a forwarding address you don&apos;t know, someone may be in your mailbox. Change the password
                from a computer you trust, then follow{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the first-day steps for a strange login</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "How to move to a new address by next tax season",
          body: (
            <>
              <P>
                Don&apos;t switch between January and the April deadline. If it&apos;s already that time of year, use the checklist
                above now and start in May. The dates are our suggestion.
              </P>
              <Table
                caption="A plan for moving a tax office from a free email address to a business address between May and the following May"
                head={["When", "What to do", "Done when"]}
                body={[
                  ["May", "Register a domain in the business's name, with automatic renewal and a second step on that account. Choose an email plan. Make a login for each person and require the second step.", "You can send and receive at the new address, and the domain is in the office's name."],
                  ["June", "Change your address in every account that uses the old one: tax software, portal, bank, payroll, IRS and state accounts. Change the website, letterhead and email signature.", "You've signed in to each account and seen a message arrive at the new address."],
                  ["July", "Send clients the message below. Mail a letter to people who don't use email much. Turn on the automatic reply at the old address.", "Every current client has been told once by email or letter."],
                  ["August to October", "Answer from the new address, even when a client writes to the old one. Clear old client papers in small batches.", "New mail at the old address is down to a few messages a week."],
                  ["November and December", "Tell clients again in the yearly letter. Call the few who still use the old address. Update your security plan.", "The new address is on everything you send for the season."],
                  ["January to April", "Look in the old mailbox, and its spam folder, at least once a week. Keep the automatic reply on.", "Nothing from a client has sat there for more than a week."],
                  ["The next May", "List who still wrote to the old address and which accounts still use it. Decide whether to keep it another year.", "The decision and date are in your plan."],
                ]}
              />
              <H>IRS accounts to change</H>
              <List
                items={[
                  <>
                    <strong className="text-white">Your PTIN account.</strong>{" "}Sign in and choose “Edit Account Information.” Do it while
                    you can still open the old mailbox. <Cite s={S.irsPtin} />
                  </>,
                  <>
                    <strong className="text-white">Your IRS e-file application.</strong>{" "}It lists an email address for each person in
                    charge. The IRS says updates are due “within 30 days of a change of any information.” <Cite s={G.irs3112} />
                  </>,
                  <>
                    <strong className="text-white">ID.me or Login.gov.</strong>{" "}These belong to you, not the office. A personal address
                    you&apos;ll keep is fine. If yours uses the old mailbox, change it before you close that mailbox.{" "}
                    <TextLink href="/blog/idme-or-logingov-tax-preparer">More about those two logins</TextLink>.
                  </>,
                ]}
              />
              <H>Should you forward the old mailbox?</H>
              <P>
                Forwarding helps for a season, but it also sends any emailed W-2 into the new account. Gmail doesn&apos;t forward spam, so
                you still have to look there. <Cite s={S.forward} />{" "}
                Yahoo&apos;s help page for its older desktop version says you need Mail Plus, its paid upgrade, to forward. Never forward the new work address to a
                personal one.
              </P>
              <P>
                Don&apos;t count on Gmail to collect mail from an old Yahoo or AOL address for you. Google says that in January
                2027 Gmail on the web stops pulling in mail from other companies&apos; accounts with its “Check mail from other
                accounts” setting. Mail it already brought in stays. <Cite s={S.gmailPop} />
              </P>
              <P>
                In Gmail, the automatic reply is called “Vacation responder.” If someone keeps writing, they can get it again after four
                days. <Cite s={S.autoReply} />
              </P>
            </>
          ),
        },
        {
          title: "What to tell clients about the new address",
          body: (
            <>
              <P>
                Thieves also send “our email has changed” messages. So make yours easy to check: send it from the old address, leave out
                links and attachments, and ask for nothing. Send it to one client at a time or use Bcc, so clients don&apos;t see each
                other&apos;s addresses.
              </P>
              <CopyText title="Message to clients" text={MESSAGE} />
              <CopyText title="Automatic reply at the old address" text={AUTO_REPLY} />
              <P>
                For a longtime client who won&apos;t change, ask them to open your next email from the new address and save it as a
                contact while you&apos;re on the phone. If they still write to the old one, answer from the new one.
              </P>
            </>
          ),
        },
        {
          title: "How to clear old W-2s out of the free account",
          body: (
            <>
              <P>
                Do this before you copy old mail to the new account, or the W-2s move too. If you use Google&apos;s import tool,
                you can set a start date and leave older mail behind. <Cite s={S.bringMail} />
              </P>
              <Numbered
                items={[
                  {
                    title: "Check for anything you must keep",
                    body: (
                      <p>
                        Don&apos;t delete mail tied to a tax notice, complaint, lawsuit or possible break-in. Ask your attorney first. For
                        the rest, use your{" "}
                        <TextLink href="/blog/how-long-tax-preparers-keep-client-files">record-keeping schedule</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Find the attachments",
                    body: (
                      <p>
                        In Gmail, type <strong className="text-white">has:attachment older_than:2y</strong>{" "}in the search box. Then
                        search for W-2, 1099 and Social Security. Look in Sent mail too. <Cite s={S.search} />
                      </p>
                    ),
                  },
                  {
                    title: "Save, open, then delete",
                    body: (
                      <p>
                        Save what belongs in the client&apos;s file and open the saved copy. Then delete the email and empty the trash.
                        Until you do, Gmail keeps deleted mail for up to 30 days. <Cite s={S.remove} />
                      </p>
                    ),
                  },
                  {
                    title: "Look for other copies",
                    body: (
                      <p>
                        Outlook, Apple Mail, a phone or an old computer may hold its own copy of the mailbox. Check those before you call
                        it done.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                <TextLink href="/blog/can-clients-email-tax-documents">Our guide to emailed tax documents</TextLink>{" "}
                has more searches and a reply for clients who keep emailing papers.
              </P>
            </>
          ),
        },
        {
          title: "How long to keep the old address, and what happens if you stop using it",
          body: (
            <>
              <P>
                Keep it locked down and check it through at least one full tax season after the move. A client may still write there. An
                account you forgot may still send its password resets there, too. Don&apos;t hand the login to anyone.
              </P>
              <Table
                caption="What happens to a free Gmail, Yahoo or AOL mailbox that nobody uses"
                head={["Account", "If you stop using it", "How to keep it"]}
                body={[
                  [
                    "Gmail",
                    <>After two years without use, Google may delete the account and everything in it. <Cite s={S.inactive} /></>,
                    "Sign in and read or send an email.",
                  ],
                  [
                    "Yahoo",
                    "Yahoo's help page says that after 12 months without use the mailbox stops getting mail, and its emails, folders and contacts are permanently deleted.",
                    "Open the mailbox itself. Yahoo says that signing in to the account alone doesn't count.",
                  ],
                  ["AOL", "We couldn't confirm AOL's time limit. Ask AOL.", "Open the mailbox at least once a month."],
                ]}
              />
              <P>
                Close it only when no client has written for a full season, no account uses it to sign in or reset a password, and the
                papers you need are saved elsewhere. If you&apos;re unsure, keep it another year.
              </P>
            </>
          ),
        },
        {
          title: "What to write in your security plan about email",
          body: (
            <>
              <P>
                Your plan should name the account you really use, even if it&apos;s free.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a written security plan is, and who needs one</TextLink>. Change this wording
                until it&apos;s true for your office, and drop the last paragraph if you haven&apos;t moved.
              </P>
              <CopyText title="Office email" text={PLAN} />
            </>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "someone-pretending-to-be-your-tax-office";
export const metadata = guideMetadata(SLUG);

const S = {
  ftcPhished: {
    label: "the FTC's steps for a business whose name was used",
    href: "https://www.ftc.gov/business-guidance/blog/2017/03/has-phishing-scam-hooked-your-companys-good-name",
  },
  ftcEmail: {
    label: "the FTC on email authentication",
    href: "https://www.ftc.gov/business-guidance/blog/2019/02/cybersecurity-small-business-email-authentication",
  },
  ftcReport: { label: "the FTC's fraud report site", href: "https://reportfraud.ftc.gov/" },
  irsPhishing: { label: "the IRS page on reporting fake messages", href: "https://www.irs.gov/help/report-fraud/report-fake-irs-treasury-or-tax-related-emails-and-messages" },
  cisaEmail: {
    label: "CISA's email directive for federal agencies",
    href: "https://www.cisa.gov/news-events/directives/bod-18-01-enhance-email-and-web-security",
  },
  googleHeader: { label: "Google on full email headers", href: "https://support.google.com/mail/answer/29436" },
  googleLog: { label: "Google on Email Log Search", href: "https://support.google.com/a/answer/2604578" },
  googleAbuse: { label: "Google's form for reporting a Gmail account", href: "https://support.google.com/mail/contact/abuse" },
  googleSites: { label: "Google on reporting phishing sites", href: "https://support.google.com/websearch/answer/6223687" },
  googleSpf: { label: "Google on SPF", href: "https://support.google.com/a/answer/33786" },
  googleDkim: { label: "Google on DKIM", href: "https://support.google.com/a/answer/174124" },
  googleDmarc: { label: "Google on DMARC", href: "https://support.google.com/a/answer/2466580" },
  googleRollout: { label: "Google on turning DMARC on in stages", href: "https://support.google.com/a/answer/10032473" },
  googlePrinter: { label: "Google on printers and scanners", href: "https://support.google.com/a/answer/176600" },
  microsoftHeader: {
    label: "Microsoft on viewing message headers",
    href: "https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook",
  },
  microsoftResults: {
    label: "Microsoft on what the header lines mean",
    href: "https://learn.microsoft.com/en-us/defender-office-365/message-headers-eop-mdo",
  },
  microsoftTrace: {
    label: "Microsoft on message trace",
    href: "https://learn.microsoft.com/en-us/exchange/monitoring/trace-an-email-message/message-trace-modern-eac",
  },
  microsoftWhy: {
    label: "Microsoft on why email needs these checks",
    href: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about",
  },
  microsoftSpf: {
    label: "Microsoft on SPF",
    href: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-spf-configure",
  },
  microsoftDkim: {
    label: "Microsoft on DKIM",
    href: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dkim-configure",
  },
  microsoftDmarc: {
    label: "Microsoft on DMARC",
    href: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure",
  },
} as const satisfies Record<string, Source>;

const CALL = `Hi, this is [name] at [office name]. Someone is sending emails that pretend to be from us, and I think you got one. Please don't click anything in it, open the attachment or reply.

If you'd like to check that this is really me, hang up and call the office at the number on your last tax return or our business card.

Did you click a link, open a file, type in a password, send any documents or pay anything?

[If no] Good. Please send a picture of the message, showing the sender's full address, to [a phone number or address you know is safe]. Then leave the email where it is, in case we need to check it.

[If yes] Thank you for telling me. Let's go through what happened and what to do next.`;

const CLIENTS = `Subject: Fake emails using our name

Some people have received emails that pretend to be from [office name]. We did not send them.

The fake emails [ask you to open a tax document / ask for a payment / say our bank details changed]. They were sent around [date]. [The sender's address was not ours. / The sender's address was forged to look exactly like ours.]

If you got one, please don't click, open, reply or pay. Call us if you already did, even if you aren't sure it matters.

We will not email you to ask for your password, your Social Security number or your bank details. If a message from us ever seems odd, call the office at the number on your last tax return.

There are no links in this email on purpose.

[Your name]
[Office name]`;

const WEBSITE = `Fake emails are using our name. If you get a message from us that you didn't expect, don't click or reply. Call [office phone number].

Our staff's email addresses end in @[your domain]. A fake can show that address too, so call us if anything seems odd. We don't ask for passwords, Social Security numbers or bank details by email, and we won't email you new payment instructions.

Posted [date].`;

const REPORT = `Subject: Phishing: [fake domain] is impersonating our business

The domain [fake domain] is being used to impersonate [office name], a tax office at [address]. Our real website is [your website].

What it's doing: [sending emails to our clients that ask for tax documents / showing a copy of our website with a login form]
First seen: [date, time and time zone]
Attached: [picture of the email showing the sender's address, with client details covered] [picture of the fake page, sent to us by a client]

We did not register this domain and nobody at our office controls it. Please suspend it and send me a reference number.

[Name, title, office phone number, work email]`;

const VENDOR = `Do you send any email to our clients or staff for us?
What address does the recipient see in the From line: yours, or one ending in @[our domain]?
If it's ours, how do we set up DKIM signing with our own domain? Please send the exact DNS records.
Once that's done, will your emails pass DMARC for our domain?
If we'd rather not do that, can you send from your own address and put ours in Reply-To?`;

const SENDERS = `WHO SENDS EMAIL AS @[OUR DOMAIN]

Checked by [name] on [date]

Sender: [service or device]
What it sends: [reminders, invoices, scans]
From address the recipient sees: [address]
Set up with our domain: [SPF yes/no] [DKIM yes/no]
Test email passed DMARC: [yes/no, date]
Who fixes it: [name]

[Repeat for each sender: staff email, tax software, portal, signing service, scheduler, invoices and payments, payroll, newsletter, website contact form, scanner, anything we stopped using]

Domain host: [company]     Who can sign in: [names]
DMARC setting today: [none / quarantine / reject]     Reports go to: [address]     Read by: [name]`;

const RECORDS = `Name:   _dmarc.[your domain]
Type:   TXT

Watch only:       v=DMARC1; p=none; rua=mailto:[report address at your domain]
Send to spam:     v=DMARC1; p=quarantine; rua=mailto:[report address at your domain]
Refuse:           v=DMARC1; p=reject; rua=mailto:[report address at your domain]`;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          First check whether the emails came from your real mailbox. If they did, or you can&apos;t tell, treat it as a break-in.
          If someone forged your exact address, a setting on your domain called DMARC can tell other mail systems to refuse the
          fakes. If they used a lookalike address, report it to the company that registered it. Either way, call the clients who got one today.
        </>
      }
      lead="For small tax offices whose clients are getting emails, or seeing a website, that pretends to be them. Start at the top if it's happening now."
      read="December 28, 2026"
      sources={[...Object.values(S), G.googleHacked, G.microsoftHacked, G.irsBreach, G.fbi, G.safeguardsWho, G.safeguardsRule]}
      related={[
        "first-day-lost-laptop-suspicious-login",
        "tax-office-data-breach-who-to-tell",
        "fake-client-email-changed-refund-account",
        "new-client-email-scam-tax-preparer",
      ]}
      next={{
        title: "Check the rest of your office's security",
        body: "When this is under control, 15 plain questions show what else to look at. It's free, and you don't give an email. If someone may be in your mailbox now, get your IT person first.",
      }}
      sections={[
        {
          title: "What to do in the first hour",
          body: (
            <Numbered
              items={[
                {
                  title: "Get a picture of the fake email",
                  body: (
                    <p>
                      Ask the client for a screenshot that shows the sender&apos;s full address, the date and the message. Ask them to
                      keep the email. Nobody should click its links, open its files or reply to it, including you.
                    </p>
                  ),
                },
                {
                  title: "Run the test in the next section",
                  body: (
                    <p>
                      It tells you whether to report a stranger or lock down your own email. Until you know, don&apos;t send warnings
                      from a mailbox that may be broken into. Use the phone.
                    </p>
                  ),
                },
                {
                  title: "Call the clients who got it",
                  body: (
                    <p>
                      Ask if they clicked, opened, typed or paid. If money was sent, they should call their bank right away and ask it
                      to stop or recall the payment. The table further down covers the rest.
                    </p>
                  ),
                },
                {
                  title: "Write down what you find",
                  body: <p>Note who told you, when, and what you checked. You may need the times later.</p>,
                },
              ]}
            />
          ),
        },
        {
          title: "Forged, lookalike or broken into: how to tell",
          body: (
            <>
              <P>
                Look at the full address, not the name beside it. Anyone can type your name as the sender. On a phone, tap the name
                to see the address. Compare it with yours one letter at a time.
              </P>
              <Table
                caption="How to tell a lookalike address, a forged address and a break-in apart"
                head={["What happened", "What you'll see", "What to do"]}
                body={[
                  [
                    "Lookalike address",
                    "The address isn't yours. It has a letter swapped, an added word, a different ending such as .net, or it's a free email account with your name on it.",
                    "Warn clients and report the address. The DMARC setting can't block it, because it isn't your domain.",
                  ],
                  [
                    "Forged address",
                    "The address is exactly yours, but your email system has no record of sending the message. The message failed the DMARC check, or your domain has no DMARC setting yet.",
                    "Warn clients. Then set up DMARC blocking on your domain.",
                  ],
                  [
                    "Broken into",
                    "The message is in your sent mail or your email system's log. Or you find a sign-in, forwarding rule or connected app nobody recognizes.",
                    "Stop here and lock the account. See the next section.",
                  ],
                ]}
              />
              <H>If the address is exactly yours, check these three places</H>
              <P>First ask everyone in the office whether they sent it. Sometimes a strange email is a real one.</P>
              <Numbered
                items={[
                  {
                    title: "The mailbox",
                    body: (
                      <p>
                        Look in sent and deleted mail, then at email rules and forwarding. Microsoft lists rules that forward mail to
                        unknown addresses, or move it to folders such as Notes or RSS, as signs of a break-in.{" "}
                        <Cite s={G.microsoftHacked} />{" "}
                        An empty sent folder proves nothing, because a thief can delete messages.
                      </p>
                    ),
                  },
                  {
                    title: "The log of what your email system sent",
                    body: (
                      <p>
                        Your administrator can search for the client&apos;s address and the time. In Microsoft 365 it&apos;s called
                        message trace. It shows only the last two days unless you change the dates, and goes back 90 days.{" "}
                        <Cite s={S.microsoftTrace} />{" "}
                        In Google Workspace it&apos;s Email Log Search. <Cite s={S.googleLog} />{" "}
                        If the log shows the fake message going out from your account, treat it as a break-in. Search soon, because older messages are harder to look up.
                      </p>
                    ),
                  },
                  {
                    title: "The hidden details on the client's copy",
                    body: (
                      <>
                        <p>
                          Every email carries a block of text called the header. Look at it on the client&apos;s own copy, because a forwarded
                          one shows different details. Opening it is safe, and doesn&apos;t click anything in the
                          message. In Gmail on a computer, open the message, then choose More and Show original. In new
                          Outlook or Outlook on the web, choose View, then View message details. In classic Outlook, open the message and
                          choose File, then Properties. <Cite s={[S.googleHeader, S.microsoftHeader]} />
                        </p>
                        <p>
                          Look for <strong className="text-white">dmarc=</strong>{" "}on the line that starts Authentication-Results.{" "}
                          <Cite s={S.microsoftResults} />{" "}
                          Then check that the domain after header.from= is exactly yours. If it isn&apos;t, you have a lookalike.
                        </p>
                        <p>
                          If it is yours, “fail” points to a forgery. “Pass” usually means it went out through a mailbox or a service
                          that can send as you, so treat it as a break-in. “None” or “bestguesspass” means your domain has no DMARC
                          record. In that case, or if there&apos;s no dmarc= at all, go by the log.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                One of these alone can mislead you. A real email can fail the check after it&apos;s forwarded, for example. If the
                results disagree, or you can&apos;t get to the log, treat it as a break-in and get an IT person to look.
              </P>
              <P>
                If the message passed but isn&apos;t in your log, a service that sends for you, such as a newsletter
                or portal account, may be the one broken into. And if a fake quotes a real conversation, knows a client&apos;s
                refund amount or reaches many of your clients, ask how the sender got that. Someone may have been in your mailbox, your
                portal or a client list, even if the message itself was forged. Check them for a break-in too.
              </P>
            </>
          ),
        },
        {
          title: "If it came from your real mailbox",
          body: (
            <>
              <P>
                From a different, clean device, block the account or change its password, and sign it out everywhere. Then follow{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login#if-there-s-a-strange-login">
                  our first-day steps for a strange login
                </TextLink>
                . They cover the rules, apps and app passwords a thief can leave behind. If someone in the office typed a code from a
                message into a Microsoft page, use{" "}
                <TextLink href="/blog/microsoft-code-email-scam">the steps for that scam</TextLink>. Google and Microsoft have their own lists.{" "}
                <Cite s={[G.googleHacked, G.microsoftHacked]} />
              </P>
              <P>
                Call your insurer and an attorney the same day. Client information in that mailbox may count as taken. The FTC rule
                presumes so when someone got into unencrypted information, unless you have reliable evidence otherwise.{" "}
                <Cite s={G.safeguardsWho}>16 CFR 314.2(m)</Cite>{" "}
                If client information was stolen, the IRS says to contact your stakeholder liaison “immediately.”{" "}
                <Cite s={G.irsBreach} />{" "}
                Some limits are short, so read{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
              </P>
              <P>
                A forged address doesn&apos;t by itself mean anyone got into your client information. The FTC rule doesn&apos;t mention
                forged emails. If a client sent documents to the impostor, ask an attorney
                whether you have to notify anyone.
              </P>
            </>
          ),
        },
        {
          title: "What to tell clients",
          body: (
            <>
              <P>
                The FTC tells businesses in this spot to warn customers quickly by email, letter or social media, and to leave links
                out of the email. <Cite s={[S.ftcPhished, S.ftcEmail]} />{" "}
                Call the people who got the fake. Write to everyone else.
              </P>
              <CopyText title="Phone call to a client who got it" text={CALL} />
              <P>
                Send the next one only after the test shows your mailbox is safe. Put your own address in To and the clients in Bcc,
                so they don&apos;t see each other. If client information may have been taken, don&apos;t use this message. Your attorney
                should help with that letter.
              </P>
              <CopyText title="Email or letter to all clients" text={CLIENTS} />
              <P>
                Don&apos;t write “we were not hacked” unless someone has checked. Take out any promise you don&apos;t keep. If your
                office does ask for bank details by email, change that habit first.
              </P>
              <Table
                caption="What a client should do next, by what they already did with the fake email"
                head={["What the client did", "What to tell them"]}
                body={[
                  ["Only read it", "Keep it until you've done your checks. Then report it as phishing and delete it."],
                  [
                    "Typed a password",
                    "Change it now by going to the real site directly, and anywhere else they use it. Turn on a second login step. If it was your portal's password, block their account until it's changed.",
                  ],
                  [
                    "Opened a file or let someone connect",
                    "Disconnect that computer from the internet, don't use it for banking or taxes, and have a technician they trust look at it.",
                  ],
                  ["Paid, or gave card or bank details", "Call the bank or card company at the number on the card or statement, right away."],
                  [
                    "Sent a Social Security number or tax papers",
                    <>
                      Go to IdentityTheft.gov, the government&apos;s site for identity theft. Ask the IRS for an{" "}
                      <TextLink href="/blog/client-ip-pins-tax-preparer">Identity Protection PIN</TextLink>, which helps stop someone else
                      from filing in their name.
                    </>,
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "Where to report the fake address or website",
          body: (
            <>
              <P>
                Don&apos;t visit a fake site to look around. Work from the client&apos;s screenshot. These reports can get an address
                shut down, but don&apos;t count on it, or on how fast.
              </P>
              <Table
                caption="Where to report a fake email address or website that uses your office's name"
                head={["What was used", "Who to report it to"]}
                body={[
                  [
                    "A lookalike domain, for email or a website",
                    "The company that registered it, called the registrar. Go to lookup.icann.org, the lookup tool run by ICANN, the group that sets rules for registrars. Type the fake domain into its search box, not your browser's address bar. Look for the abuse contact under Registrar Information, and send it the report below. Some country endings may not show one.",
                  ],
                  [
                    "A fake website",
                    <>
                      The registrar, and the web host if the lookup or your IT person can name it. Also report the page to Google. <Cite s={S.googleSites} />
                    </>,
                  ],
                  [
                    "A Gmail account with your name on it",
                    <>
                      <Src s={S.googleAbuse} />. It asks for the full header and text of the email, so the person who got it is the best one to fill it in. For another free service, look for its abuse page.
                    </>,
                  ],
                  [
                    "Any of these, or your own address forged",
                    <>
                      <Src s={G.fbi}>The FBI&apos;s Internet Crime Complaint Center</Src> and <Src s={S.ftcReport} />. The FBI says it
                      can&apos;t answer every report.
                    </>,
                  ],
                  [
                    "A message that also claims to be from the IRS",
                    <>
                      The IRS, at phishing@irs.gov. Send the email as an attachment, because plain forwarding removes details the IRS uses.{" "}
                      <Cite s={S.irsPhishing} />
                    </>,
                  ],
                ]}
              />
              <CopyText title="Report to a registrar or web host" text={REPORT} />
              <P>
                A picture or an email header can show a client&apos;s name and address. Cover them, or ask an attorney before you send
                them to an outside company. If the registrar asks for the header, the client can send their own copy.
              </P>
              <P>
                If the registrar has had reasonable time and hasn&apos;t acted, you can complain to ICANN on its
                website. It doesn&apos;t handle country endings such as .us.
                If the domain copies your business name, ask an attorney about your options.
              </P>
            </>
          ),
        },
        {
          title: "What SPF, DKIM and DMARC do",
          body: (
            <>
              <P>
                These are three public entries for your domain, the part of your email address after the @. They&apos;re kept at your
                domain host, usually where you bought the name. Other mail systems read them when a message says it&apos;s from you.
              </P>
              <Table
                caption="SPF, DKIM and DMARC in plain words"
                head={["Name", "What it does", "What it can't do alone"]}
                body={[
                  [
                    "SPF",
                    <>A list of the systems allowed to send your email. <Cite s={[S.googleSpf, S.microsoftSpf]} /></>,
                    <>It doesn&apos;t check the From address your client sees. <Cite s={S.microsoftWhy} /></>,
                  ],
                  [
                    "DKIM",
                    <>A signature on each message that shows which domain signed it. <Cite s={[S.googleDkim, S.microsoftDkim]} /></>,
                    "The domain that signed can be different from the one in the From address, so a signature alone doesn't prove it's you.",
                  ],
                  [
                    "DMARC",
                    <>
                      Checks that SPF or DKIM matches the From address. Then it says what to do if neither does: nothing, send to spam,
                      or refuse. It can also send you reports. <Cite s={[S.googleDmarc, S.microsoftDmarc]} />
                    </>,
                    "It covers only your own domain. It doesn't stop lookalikes, or a thief using your real mailbox.",
                  ],
                ]}
              />
              <P>
                CISA, the federal cybersecurity agency, says a DMARC policy of “reject” provides “the strongest protection against
                spoofed email.” It wrote that for federal agencies. <Cite s={S.cisaEmail} />{" "}
                The other mail system still decides what happens to the message. <Cite s={S.microsoftDmarc} />
              </P>
              <P>
                The FTC Safeguards Rule doesn&apos;t name SPF, DKIM or DMARC. <Cite s={G.safeguardsRule} />{" "}
                The FTC recommends all three in separate advice for small businesses, and suggests having your email host set them up.{" "}
                <Cite s={S.ftcEmail} />
              </P>
              <P>
                If your address ends in gmail.com or yahoo.com, you can&apos;t change these settings, because you don&apos;t own the
                domain. <TextLink href="/blog/free-gmail-or-yahoo-for-tax-business">Our guide to free email addresses</TextLink>{" "}
                covers that choice.
              </P>
            </>
          ),
        },
        {
          title: "Who sends email in your office's name",
          body: (
            <>
              <P>
                Make this list before you block anything. If you miss a sender, its real messages can land in spam or never arrive. For
                each one, send yourself a test and look at the From address. If it ends in your domain, it needs to be set up. If it
                ends in the service&apos;s own domain, your DMARC setting doesn&apos;t affect it.
              </P>
              <Table
                caption="Services and devices that may send email as a tax office, and how to check each one"
                head={["Sender", "What it may send", "How to check"]}
                body={[
                  ["Staff email", "Everyday mail, from every mailbox and shared address", "Ask your Microsoft 365 or Google Workspace administrator if DKIM is on for your own domain."],
                  ["Client portal", "Invitations, upload notices, reminders", "Send a test request to your own personal email."],
                  ["Signing service", "Form 8879 and engagement letter requests", "Send yourself a blank test document to sign."],
                  ["Tax software", "Return status notices, organizers", "Look for an email settings page, and see if it uses your address."],
                  ["Scheduler", "Booking confirmations, appointment reminders", "Book a test appointment."],
                  ["Invoices, payments and payroll", "Bills, receipts, pay stub notices", "Send yourself a test invoice."],
                  ["Newsletter service", "Tax tips, deadline notices", "Send a test. These services often use your address in From."],
                  ["Website contact form", "The message you get when someone fills it in", "Fill in your own form. It may use your address as the sender."],
                  [
                    "Scanner or copier",
                    "Scans sent by email",
                    <>
                      Scan a blank page to a personal email. Google says your SPF record must cover devices that send from your domain.{" "}
                      <Cite s={S.googlePrinter} />
                    </>,
                  ],
                  ["Something you stopped using", "Nothing, you hope", "Look for old names in the SPF record. Remove one only after you know nothing uses it."],
                ]}
              />
              <CopyText title="Questions to send each service" text={VENDOR} />
              <CopyText title="Your list of senders" text={SENDERS} />
              <Example title="Example: a made-up three-person office">
                <P>
                  Harbor Lane Tax is made up. It thinks only Microsoft 365 sends its mail. The owner tests each service and finds this:
                </P>
                <Table
                  caption="Email senders found at a made-up tax office, and what each one needed"
                  head={["Sender", "From address on the test", "What the office did"]}
                  body={[
                    ["Microsoft 365", "The office's domain", "Turned on DKIM for its own domain"],
                    ["Portal", "The portal company's domain", "Nothing. DMARC on the office's domain doesn't affect it"],
                    ["Newsletter", "The office's domain", "Added the DKIM records the newsletter company gave them"],
                    ["Scheduler", "The office's domain", "Switched it to send from the scheduler's own address"],
                    ["Scanner", "The office's domain, through the internet company", "Set it to send through Microsoft 365"],
                  ]}
                />
                <P>
                  Without the list, blocking would have put the newsletter, appointment reminders and scans at risk in the middle of tax season.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "How to turn on blocking without losing real mail",
          body: (
            <>
              <P>
                Hand this to whoever manages your domain, and stay involved, because you know which senders are real. A wrong change can
                stop your email.
              </P>
              <Numbered
                items={[
                  {
                    title: "Save what's there now",
                    body: (
                      <p>
                        Sign in to your domain host and take pictures of every DNS record. Don&apos;t delete any. If a DMARC record
                        already exists, change that one. Don&apos;t add a second. A domain can have only one SPF record too, so new
                        senders go into the one you have. <Cite s={S.microsoftSpf} />
                      </p>
                    ),
                  },
                  {
                    title: "Set up SPF and DKIM for every sender",
                    body: (
                      <p>
                        Use each company&apos;s own instructions. In Microsoft 365, DKIM isn&apos;t on for your own domain until you
                        set it up. <Cite s={S.microsoftDkim} />{" "}
                        Then wait at least 48 hours before you add DMARC. <Cite s={S.googleRollout} />
                      </p>
                    ),
                  },
                  {
                    title: "Watch",
                    body: (
                      <>
                        <p>
                          Start DMARC at “none.” This blocks nothing. It asks other mail systems to send you reports of who sends as
                          you. Use a separate mailbox, because reports can come daily. They&apos;re hard to read, and Google suggests
                          considering a service that sorts them. <Cite s={[S.googleDmarc, S.googleRollout]} />
                        </p>
                        <p>
                          Google says to watch for at least a week. We suggest a month, so you catch monthly invoices and newsletters.
                          Look for a real service that fails, and fix it.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Send failures to spam",
                    body: (
                      <p>
                        Change “none” to “quarantine” when every real sender passes. A mistake is easier to survive here, because people
                        can still find the message. Tell staff to report missing mail, and keep reading the reports.
                      </p>
                    ),
                  },
                  {
                    title: "Refuse failures",
                    body: (
                      <p>
                        Change it to “reject” after a few quiet weeks. Failed messages are then refused and never delivered.{" "}
                        <Cite s={S.googleRollout} />{" "}
                        If mail goes missing, step back to “none,” find the sender and fix it. Changes can take a day or two to
                        reach everyone.
                      </p>
                    ),
                  },
                ]}
              />
              <CopyText title="The DMARC record at each step" text={RECORDS} />
              <P>
                We suggest not moving to a stricter step in the last two weeks before a filing deadline. If forged emails are going out
                now and only one or two services send as you, your IT person may be able to go faster.
              </P>
              <P>
                Check the list again whenever you add a service that emails clients. If you own other domains that never send email,
                Microsoft suggests setting those to “reject” from the start. <Cite s={S.microsoftDmarc} />
              </P>
            </>
          ),
        },
        {
          title: "A notice for your website",
          body: (
            <>
              <P>
                Put this near the top of your home page while the fakes are going out. Later, keep the middle paragraph on your contact
                page. Use only the lines that are true for your office.
              </P>
              <CopyText title="Website notice" text={WEBSITE} />
              <P>
                Afterward, add what happened and what you changed to your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>, along with your list of senders and who
                looks after the domain.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

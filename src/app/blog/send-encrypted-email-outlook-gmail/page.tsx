import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "send-encrypted-email-outlook-gmail";
export const metadata = guideMetadata(SLUG);

const S = {
  msFaq: { label: "Microsoft's message encryption FAQ", href: "https://learn.microsoft.com/en-us/purview/ome-faq" },
  msPlans: {
    label: "Microsoft's Exchange Online plan table",
    href: "https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description",
  },
  msAddOn: {
    label: "Microsoft on Azure Information Protection plans",
    href: "https://learn.microsoft.com/en-us/office365/servicedescriptions/azure-information-protection",
  },
  msSend: {
    label: "Microsoft on sending encrypted email in Outlook",
    href: "https://support.microsoft.com/en-us/outlook/mail/send-s-mime-or-microsoft-purview-encrypted-emails-in-outlook",
  },
  msHome: {
    label: "Microsoft on encryption in Personal and Family plans",
    href: "https://support.microsoft.com/en-us/outlook/send-encrypted-messages-with-a-microsoft-365-personal-or-family-subscription",
  },
  msOpen: {
    label: "Microsoft on opening encrypted messages",
    href: "https://support.microsoft.com/en-us/outlook/mail/open-encrypted-and-protected-messages",
  },
  msAbout: { label: "Microsoft on message encryption", href: "https://learn.microsoft.com/en-us/purview/ome" },
  msFix: {
    label: "Microsoft's fixes for message encryption",
    href: "https://learn.microsoft.com/en-us/troubleshoot/microsoft-365/purview/office-message-encryption/fix-message-encryption-issue-microsoft-purview",
  },
  msRevoke: {
    label: "Microsoft on taking back an encrypted email",
    href: "https://learn.microsoft.com/en-us/purview/revoke-ome-encrypted-mail",
  },
  msTls: {
    label: "Microsoft on email encryption between companies",
    href: "https://learn.microsoft.com/en-us/purview/exchange-online-uses-tls-to-secure-email-connections",
  },
  gConfidential: {
    label: "Google on confidential mode",
    href: "https://support.google.com/mail/answer/7674059",
  },
  gConfidentialAdmin: {
    label: "Google on how confidential mode works",
    href: "https://support.google.com/a/answer/7684332",
  },
  gExtra: { label: "Google on extra encryption in Gmail", href: "https://support.google.com/mail/answer/13317990" },
  gOutside: {
    label: "Google on encrypted email to outside people",
    href: "https://support.google.com/a/answer/14757842",
  },
  gSmime: { label: "Google on S/MIME plans", href: "https://support.google.com/a/answer/6374496" },
  gTls: { label: "Google on how Gmail encrypts email", href: "https://support.google.com/mail/answer/6330403" },
  gLock: { label: "Google on checking email security", href: "https://support.google.com/mail/answer/7039474" },
  irsEmail: {
    label: "the IRS page on sending email securely",
    href: "https://www.irs.gov/help/sending-and-receiving-emails-securely",
  },
} as const satisfies Record<string, Source>;

const TEST = `ENCRYPTED EMAIL TEST

Date: [date]
Tested by: [name]
Sent from: [office address], on [plan name]
Sent to: [test address], opened on [phone or computer]
Option used: [Encrypt / other]

The message and attachment did not show in the test inbox: [yes / no]
We needed a code or a sign-in to open it: [yes / no]
The attachment opened and could be saved: [yes / no]
A reply with an attachment reached the office: [yes / no]
The reply was marked as encrypted when it arrived: [yes / no]

Anything to fix, and who will do it: [notes]
Test again: [date, or after any change to our email plan]`;

const CLIENT = `Hi [first name], your tax return is ready. In the next few minutes you'll get an email from [office address] with the subject "Your document from [office name]."

It has a button to read the message. Choose the one-time passcode. A code will come in a second email. Type it on the page where you asked for it, then save the attachment.

If you weren't expecting this, or the page asks for anything else, stop and call us at [office phone number]. We'll never ask you to tell us the code.`;

const PLAN = `SENDING CLIENT DOCUMENTS BY EMAIL

We don't send client documents in ordinary email. We use [portal name]. If a client can't use it, we send an encrypted email with [plan and feature name].

These people can send encrypted email: [names].

Before sending, we check the address against the client's file. The subject line never has a client's name, a Social Security number or any other private detail.

We tested sending, opening and replying on [date]. We test again after any change to our email plan. The test record is kept in [place].

If a message goes to the wrong person, we tell [name] right away.

Approved by [name] on [date].`;

const PLAIN = "An ordinary email. It's encrypted on the way only if the client's email service accepts that.";

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          In Outlook, open a new message, choose Options, then Encrypt. Your account needs a plan that includes it, such as
          Microsoft 365 Business Premium. Business Basic and Business Standard don&apos;t. Free Gmail and
          Google&apos;s Business plans have no matching feature, and confidential mode isn&apos;t one. Send the file through a
          portal or lock it with a password.
        </>
      }
      lead={
        <>
          For tax offices that need to send a return to a client who won&apos;t use a portal, or that don&apos;t have one. Find
          your plan in the table, then run the short test before you send anything real.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.msFaq, S.msPlans, S.msAddOn, S.msSend, S.msHome, S.msOpen, S.msAbout, S.msFix, S.msRevoke, S.msTls,
        S.gConfidential, S.gConfidentialAdmin, S.gExtra, S.gOutside, S.gSmime, S.gTls, S.gLock,
        S.irsEmail, G.ftcParts, G.safeguardsWho, G.irs4557,
      ]}
      related={[
        "can-clients-email-tax-documents",
        "password-protect-tax-return-pdf",
        "google-workspace-vs-microsoft-365-small-business",
        "free-gmail-or-yahoo-for-tax-business",
      ]}
      next={{ title: "See what else protects your client files" }}
      sections={[
        {
          title: "Which Microsoft and Google plans include encrypted email",
          body: (
            <>
              <P>
                This table comes from Microsoft&apos;s and Google&apos;s own pages, read on December 28, 2026. “Encrypted email”
                here means the message itself stays locked until the client proves who they are. Plans change, so check yours
                before you buy.
              </P>
              <Table
                caption="Encrypted email by Microsoft and Google plan, as of December 28, 2026"
                head={["Plan", "Is encrypted email included?", "What the client sees", "What happens when they reply"]}
                body={[
                  [
                    "Microsoft 365 Business Premium",
                    <>Yes, with no extra license. <Cite s={S.msFaq} /></>,
                    <>
                      In most versions of Outlook, it opens like other mail. In Gmail, Yahoo and others, they get a link, then sign
                      in or enter a code. <Cite s={S.msOpen} />
                    </>,
                    <>Their reply is encrypted too. They don&apos;t need a subscription. <Cite s={[S.msAbout, S.msFaq]} /></>,
                  ],
                  [
                    "Microsoft 365 Business Basic or Business Standard",
                    <>
                      No. <Cite s={S.msPlans} />{" "}An add-on called Azure Information Protection Plan 1 brings it in, but Microsoft
                      says new customers can no longer buy that on its own, as of January 2024. <Cite s={[S.msFaq, S.msAddOn]} />
                    </>,
                    `${PLAIN} With the add-on, the same as Business Premium.`,
                    "An ordinary reply. With the add-on, the same as Business Premium.",
                  ],
                  [
                    "Microsoft 365 or Office 365 E3 and E5",
                    <>Yes. <Cite s={S.msFaq} /></>,
                    "The same as Business Premium.",
                    "The same as Business Premium.",
                  ],
                  [
                    "Exchange Online Plan 1 or Plan 2 (email only)",
                    <>
                      Microsoft&apos;s pages disagree. The <Src s={S.msPlans}>plan table</Src>{" "}says yes. The{" "}
                      <Src s={S.msFaq}>FAQ</Src>{" "}says you need the add-on. Ask Microsoft, in writing.
                    </>,
                    "If it's turned on, the same as Business Premium.",
                    "If it's turned on, the same as Business Premium.",
                  ],
                  [
                    "Microsoft 365 Personal or Family, with an Outlook.com address",
                    <>
                      Yes. <Cite s={S.msHome} />{" "}These are home plans. We couldn&apos;t confirm that their terms allow office use,
                      so ask Microsoft.
                    </>,
                    "The same as Business Premium.",
                    "They can reply on the page where they read it. Check the reply in your test.",
                  ],
                  [
                    "Google Workspace Business Starter, Standard or Plus",
                    <>
                      No. Google lists its two kinds of extra email encryption only for Enterprise Plus, Frontline Plus and some
                      school plans. <Cite s={[S.gSmime, S.gExtra]} />
                    </>,
                    PLAIN,
                    "An ordinary reply.",
                  ],
                  [
                    "Google Workspace Enterprise Plus",
                    <>
                      Partly. Writing to any client needs an add-on called Assured Controls, and setup by an administrator.{" "}
                      <Cite s={S.gOutside} />{" "}One Google page still calls this a beta, so ask Google whether you can get it.{" "}
                      <Cite s={S.gExtra} />
                    </>,
                    <>
                      With the add-on, they get an invitation and may have to make a Google guest account. Without it, the client
                      needs an encryption certificate of their own. <Cite s={S.gExtra} />
                    </>,
                    <>
                      Google says the add-on handles encrypted messages with outside people. <Cite s={S.gOutside} />{" "}
                      Check a reply in your test.
                    </>,
                  ],
                  [
                    "Free Gmail",
                    <>No. The extra encryption isn&apos;t listed for free accounts. <Cite s={S.gExtra} /></>,
                    PLAIN,
                    "An ordinary reply.",
                  ],
                ]}
              />
              <P>
                With Microsoft, each person who uses the feature needs a license for it. <Cite s={S.msFaq} />{" "}
                If only one person sends returns, ask Microsoft or your reseller whether you can move just that person to Business
                Premium.
              </P>
              <P>
                Microsoft&apos;s FAQ still lists the add-on for Business Basic and Business Standard. Your office may already have it, so
                look under licenses in the Microsoft 365 admin center. If it isn&apos;t there, look at the plans that include the
                feature.
              </P>
            </>
          ),
        },
        {
          title: "How to send an encrypted email in Outlook",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Start a new message and choose Options, then Encrypt",
                    body: (
                      <p>
                        Microsoft gives the same steps for new and classic Outlook. <Cite s={S.msSend} />
                      </p>
                    ),
                  },
                  {
                    title: "Pick Encrypt, not Do Not Forward",
                    body: (
                      <p>
                        Clients often need to pass a return to a bank or a spouse. Do Not Forward gets in the way of that. And a
                        PDF may not stay locked after it&apos;s downloaded. <Cite s={S.msHome} />
                      </p>
                    ),
                  },
                  {
                    title: "Attach the file itself",
                    body: (
                      <p>
                        Don&apos;t send a OneDrive or SharePoint link this way. Microsoft says the message is encrypted but those
                        linked files aren&apos;t covered. The whole message can be up to 25 MB. <Cite s={S.msFaq} />
                      </p>
                    ),
                  },
                  {
                    title: "Write a plain subject and check the address",
                    body: <p>“Your document from [office name]” is enough. Compare the address with the one in the client&apos;s file.</p>,
                  },
                ]}
              />
              <H>If you don&apos;t see the Encrypt button</H>
              <P>
                Check that your plan is on the list, that the license is assigned to you, and that Outlook is signed in with that
                account. If it is, a Microsoft 365 administrator can run Microsoft&apos;s own check and follow its fixes.{" "}
                <Cite s={S.msFix} />
              </P>
              <P>
                One Microsoft page says new Outlook needs an E3 license for this. <Cite s={S.msSend} />{" "}
                Its FAQ and plan table both list Business Premium. If you have Premium and it won&apos;t work, show Microsoft support
                the FAQ.
              </P>
              <P>
                You may also see S/MIME in the menus. That&apos;s another kind of encryption, and the client needs a certificate on
                their computer to open it. It doesn&apos;t suit most clients at home. <Cite s={S.msSend} />
              </P>
            </>
          ),
        },
        {
          title: "What to do if your office uses Gmail",
          body: (
            <>
              <P>
                On Enterprise Plus with the add-on set up, choose Compose, then Message security, then Turn on under “Additional
                encryption.” Attachments are limited to 5 MB. <Cite s={S.gExtra} />
              </P>
              <P>On a Business plan or free Gmail, you have three workable choices:</P>
              <List
                items={[
                  <>
                    <strong className="text-white">Use a portal or secure upload link.</strong>{" "}Your tax software may include one.
                    The file never goes through email. <TextLink href="/blog/can-clients-email-tax-documents">Ways to trade files with clients, compared</TextLink>, and{" "}
                    <TextLink href="/blog/portal-second-step-for-clients">how to turn on a second login step for them</TextLink>.
                  </>,
                  <>
                    <strong className="text-white">Lock the PDF with a strong password.</strong>{" "}Give the client the password by
                    phone. <TextLink href="/blog/password-protect-tax-return-pdf">How to pick one, and what your tax program uses</TextLink>.
                  </>,
                  <>
                    <strong className="text-white">Add an encryption service from another company.</strong>{" "}Ask it what the client
                    must do to open a message, whether replies are encrypted, and how it protects what it stores. Then run the test
                    below.
                  </>,
                ]}
              />
              <H>Gmail confidential mode isn&apos;t encrypted email</H>
              <P>
                Confidential mode limits what a client can do with a message. It can set an end date, take away access, and remove the
                buttons to forward, copy, print and download. Google warns that people can still take screenshots or photos.{" "}
                <Cite s={S.gConfidential} />
              </P>
              <P>
                Google keeps the message and sends a link in its place. <Cite s={S.gConfidentialAdmin} />{" "}
                The two Google pages we read about it never say it adds encryption. It also gets in the way of a tax return, because
                the client needs to keep a copy and may not be able to download it.
              </P>
              <P>
                If you use it for something else, know what the passcode setting does. With “No SMS passcode,” a client on Gmail opens
                the message directly. Anyone already in that mailbox can too.{" "}
                <Cite s={S.gConfidential} />
              </P>
            </>
          ),
        },
        {
          title: "A five-minute test before you send a real return",
          body: (
            <>
              <P>
                You need a second email address of your own at a different service, such as a free Gmail or Yahoo account. Five
                minutes is our estimate. Don&apos;t use a client&apos;s address or a real tax file.
              </P>
              <Numbered
                items={[
                  { title: "Make a harmless file", body: <p>Type “This is a test” in a document and save it as a PDF.</p> },
                  {
                    title: "Send it with encryption on",
                    body: <p>Send it from your office account to your second address, with a subject such as “Test document.”</p>,
                  },
                  {
                    title: "Open it on your phone, as a client would",
                    body: (
                      <p>
                        In the second inbox you should see a notice and a link. You shouldn&apos;t see your message or the PDF. Get the
                        code, open the message, and save the PDF.
                      </p>
                    ),
                  },
                  {
                    title: "Reply from that page and attach the file again",
                    body: <p>This is how a client would send you a signed form or a missing W-2.</p>,
                  },
                  {
                    title: "Look at the reply in your office inbox",
                    body: <p>Make sure it arrived, the attachment opens, and the message is marked as encrypted. Then fill in the record below.</p>,
                  },
                ]}
              />
              <Table
                caption="What the encrypted email test shows, and what to do about it"
                head={["What you saw", "What it means", "What to do"]}
                body={[
                  [
                    "A link, then a code or sign-in, then the message",
                    "Encryption worked for a client on that email service.",
                    "Save the record. You're ready to send.",
                  ],
                  [
                    "The message and PDF opened right in the Gmail or Yahoo inbox",
                    "It went as ordinary email.",
                    "Don't send returns this way. Check your plan, your license and the button you chose.",
                  ],
                  [
                    "The message opened normally in an Outlook inbox",
                    "This can be correct. Outlook unlocks it for the person who's signed in.",
                    "Test again with a Gmail or Yahoo address so you can see the lock work.",
                  ],
                  [
                    "The code never came",
                    "It may be in the junk folder, or a company's email filter may be holding it.",
                    "Look in junk. If it isn't there, ask for a new code.",
                  ],
                  [
                    "The reply came back as a new, ordinary email",
                    "It was probably written in the regular inbox, not on the secure page.",
                    "Tell clients to press Reply on the page where they read the message.",
                  ],
                ]}
              />
              <CopyText title="Test record" text={TEST} />
            </>
          ),
        },
        {
          title: "What your client does to open it and reply",
          body: (
            <>
              <P>These steps are for a Microsoft encrypted message opened in Gmail, Yahoo or another service.</P>
              <Numbered
                items={[
                  { title: "Open the email and select Read the message", body: <p>The message opens in a web browser. There&apos;s nothing to install.</p> },
                  {
                    title: "Choose the one-time passcode",
                    body: (
                      <p>
                        The page may also offer to sign in with Google, Yahoo or Microsoft. We suggest the passcode, so clients
                        don&apos;t get used to typing their email password after following a link.
                      </p>
                    ),
                  },
                  {
                    title: "Type in the code from the second email",
                    body: <p>Each code runs out after 15 minutes. If that happens, start again from the first email. <Cite s={S.msOpen} /></p>,
                  },
                  {
                    title: "Save the attachment",
                    body: (
                      <p>
                        Ask them to save their copy right away. The page works only while your office&apos;s Microsoft account is
                        active. <Cite s={S.msFaq} />
                      </p>
                    ),
                  },
                  { title: "Press Reply on that same page", body: <p>A reply sent from there is encrypted, and so is anything attached to it. <Cite s={S.irsEmail} /></p> },
                ]}
              />
              <P>
                An email with a button and a code looks a lot like a scam. Call or text the client before you send it, at the number in
                their file. If they use Outlook, tell them it may simply open, with no button or code. Here&apos;s wording for everyone else:
              </P>
              <CopyText title="Before you send the encrypted email" text={CLIENT} />
              <P>
                The IRS has used Microsoft&apos;s service for some email with taxpayers, and{" "}
                <Src s={S.irsEmail}>its instructions</Src>{" "}show the same steps. When we read the page, it said the IRS policy
                allowing that email ran through October 31, 2026.
              </P>
            </>
          ),
        },
        {
          title: "What an encrypted email still leaves open",
          body: (
            <List
              items={[
                <>
                  <strong className="text-white">The subject line.</strong>{" "}The IRS puts it plainly: “Encrypted email does not encrypt
                  the subject line.” <Cite s={S.irsEmail} />{" "}Google says the same about its extra encryption. <Cite s={S.gExtra} />{" "}
                  Leave out names, numbers and anything like “amended return for the Millers.”
                </>,
                <>
                  <strong className="text-white">The wrong address.</strong>{" "}The code goes to whoever got the message, so a stranger
                  can open it. Taking a message back needs Microsoft&apos;s advanced version, and even then works only for some
                  messages. <Cite s={S.msRevoke} />{" "}
                  If it happens, use <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
                </>,
                <>
                  <strong className="text-white">A mailbox someone has broken into.</strong>{" "}The code goes to the same inbox as the
                  message. If a thief can read the client&apos;s email, they can use it. If the client says their email was hacked, use
                  the phone and paper until it&apos;s fixed.
                </>,
                <>
                  <strong className="text-white">The saved copy.</strong>{" "}A PDF is an ordinary file once the client downloads it.
                  Your own copy stays in your Sent folder.
                </>,
              ]}
            />
          ),
        },
        {
          title: "Is ordinary email encryption enough? The rule doesn't say",
          body: (
            <>
              <P>
                Most email is already encrypted while it travels. The usual method is called TLS. Google says almost all major email
                services use it. <Cite s={S.gTls} />{" "}
                But it depends on the other side. Unless you change the setting, Microsoft&apos;s business email goes out unencrypted
                if the client&apos;s service can&apos;t accept TLS. Microsoft also says TLS “doesn&apos;t encrypt the message, just the
                connection.” <Cite s={S.msTls} />
              </P>
              <P>
                The FTC Safeguards Rule covers paid tax preparers. <Cite s={G.safeguardsWho}>16 CFR 314.2(h)(2)(viii)</Cite>{" "}
                It says to protect client information “by encryption” when
                it&apos;s sent “over external networks” and when it&apos;s stored. If that isn&apos;t workable, the person in charge of
                your security plan can approve another protection that works. <Cite s={G.ftcParts}>16 CFR 314.4(c)(3)</Cite>
              </P>
              <P>
                The rule doesn&apos;t name TLS, message encryption or any product. It doesn&apos;t say whether TLS alone is enough for
                a tax return. If you want to rely on it, ask an attorney.
              </P>
              <P>
                IRS advice is firmer. It says to send clients only documents that are encrypted and locked with a password, if you
                must use email at all. <Cite s={G.irs4557}>Publication 4557, page 10</Cite>{" "}
                <TextLink href="/blog/can-clients-email-tax-documents">Our guide to emailed tax documents</TextLink>{" "}
                has the exact IRS wording.
              </P>
              <P>Our suggestion is to treat ordinary email as fine for setting a time, and to send returns another way.</P>
              <P>
                In Gmail, you can see how one message was protected. Open its details and look for the lock. A red open lock means it
                wasn&apos;t encrypted at all. <Cite s={[S.gLock, S.gTls]} />
              </P>
            </>
          ),
        },
        {
          title: "What to write in your security plan",
          body: (
            <>
              <P>
                Your <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>{" "}should say how returns leave the
                office. Change this to match what you do, and take out anything that isn&apos;t true.
              </P>
              <CopyText title="Plan wording" text={PLAN} />
              <P>
                On a Microsoft business plan with the feature, an administrator can also set a rule that encrypts email automatically, for
                example when the subject has a certain word in it. <Cite s={S.msAbout} />{" "}
                That helps on the day someone forgets the button. Test the rule the same way.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

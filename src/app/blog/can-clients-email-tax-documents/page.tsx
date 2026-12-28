import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "can-clients-email-tax-documents";
export const metadata = guideMetadata(SLUG);

const S = {
  loanCase: {
    label: "the FTC's 2005 complaint against a home loan company",
    href: "https://www.ftc.gov/sites/default/files/documents/cases/2005/09/050928comp0523136.pdf",
  },
  irsEmail: {
    label: "the IRS page on sending email securely",
    href: "https://www.irs.gov/help/sending-and-receiving-emails-securely",
  },
  gmailLock: { label: "Google on checking email security", href: "https://support.google.com/mail/answer/7039474" },
  gmailTls: { label: "Google on how Gmail encrypts email", href: "https://support.google.com/mail/answer/6330403" },
  googleStored: { label: "Google on encrypting stored data", href: "https://support.google.com/googlecloud/answer/6056693" },
  microsoftStored: { label: "Microsoft on encryption in Microsoft 365", href: "https://learn.microsoft.com/en-us/purview/encryption" },
  gmailDelete: { label: "Google on deleting messages", href: "https://support.google.com/mail/answer/7401" },
  gmailSearch: { label: "Google's list of Gmail searches", href: "https://support.google.com/mail/answer/7190" },
  microsoftTls: {
    label: "Microsoft on email encryption between companies",
    href: "https://learn.microsoft.com/en-us/purview/exchange-online-uses-tls-to-secure-email-connections",
  },
  microsoftMessage: { label: "Microsoft on message encryption", href: "https://learn.microsoft.com/en-us/purview/ome" },
  microsoftDelete: {
    label: "Microsoft on deleted email",
    href: "https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention",
  },
} as const satisfies Record<string, Source>;

const beforeSeason = `Subject: How to send us your tax papers this year

Hi [first name],

It's nearly time to collect your tax papers. Please send them one of these ways:

1. Upload them at [portal address]. Sign in with the email address this message came to. You can take a photo of each page with your phone.
2. Drop off paper copies at [office address], [days and hours].

Please don't attach W-2s, 1099s, ID or bank papers to an email, or send them by text. Copies can sit in both our mailboxes for years, and we want fewer copies of your Social Security number around.

If you get stuck, or you aren't sure a message is really from us, call our usual number, [office phone number].

[Your name]
[Office name]`;

const emailedAnyway = `Subject: We have your papers

Hi [first name],

Your [document] reached us and it's saved in your file. You don't need to send it again.

We've deleted the email from our mailbox. Once you have your own copy saved somewhere safe, please delete it from your Sent folder and your trash too. It has your personal information in it.

For the rest of your papers, please use [portal address] or drop them off. If the portal is giving you trouble, call [office phone number] and we'll do it together.

Thank you,
[Your name]`;

const noPortal = `Subject: Other ways to get us your papers

Hi [first name],

That's fine, you don't have to use the website. Pick whichever is easiest:

1. Bring the papers in. We'll scan them while you wait and hand them back. We're here [days and hours].
2. Mail copies to [office address]. Please keep the originals.
3. Ask a family member you trust to drop them off. Tell us who to expect.

If none of those work, call [office phone number] before you send anything and we'll find another way.

[Your name]`;

const letterText = `How we exchange documents

We send and receive your tax papers through [portal name], in person or by mail. Please don't send us tax forms, Social Security numbers, bank details or ID by ordinary email or text message.

If you send papers by ordinary email or text anyway, we will save them to your file and delete the message from our mailbox or phone. We can't protect the copy that stays in your own account.

We won't send your return, or anything with your full Social Security number or bank details, by ordinary email, even if you ask us to. If you can't use [portal name], call [office phone number] and we will agree on another way.

If we get a message asking us to change your bank details, we will call you at the number in our file before we change them.`;

const planText = `How clients send us documents

Clients send us tax documents through [portal name], on paper in person, or by mail. We tell them this before each season.

We don't ask clients to email or text tax documents. If a file has to go by email, it is locked with a password first, and the password is given by phone.

When a client emails or texts a document anyway, we first make sure it really came from the client. Then we save it to [client folder], check that the copy opens, delete the message from the mailbox and the trash, and send the client our standard reply. We do this by the end of [the same working day]. We don't delete anything we've been told to keep for a legal matter.

Once a month, [name] searches our mailboxes for attachments that were missed. Once a year, [name] clears older mail using our record-keeping schedule.

Work email needs a second step to sign in. So does [portal name], for our staff and for clients. Client email is not kept on [personal phones].

[Name], who is in charge of this plan, approved [portal name] on [date] after checking how it protects client files. [Name] approves any exception in writing, with the reason and what we do instead.

Not done yet: [clearing mail from before (year)]. Finish by [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Yes. The FTC rule doesn&apos;t ban it, but it does tell you to encrypt client information that you send or keep. We
          suggest giving clients a safer way to send papers. When a W-2 comes by email anyway, save it to the client&apos;s file
          and delete the email.
        </>
      }
      lead={
        <>
          For paid tax preparers whose clients keep attaching W-2s. This covers files coming in: what the rule says, what to do
          with the ones you already have, and messages you can send. We don&apos;t sell a portal or an email service.
        </>
      }
      read="December 27, 2026"
      sources={[
        G.ftcParts, G.safeguardsWho, G.ftcRulemaking, S.loanCase, G.irs4557, G.irsTemplate, G.irs1345, S.irsEmail,
        S.gmailLock, S.gmailTls, S.gmailDelete, S.gmailSearch, S.microsoftTls, S.googleStored, S.microsoftStored,
        S.microsoftMessage, S.microsoftDelete,
      ]}
      related={[
        "client-texted-photo-of-w2",
        "password-protect-tax-return-pdf",
        "collect-ssn-with-online-form",
        "client-tax-files-in-google-drive-or-dropbox",
        "how-long-tax-preparers-keep-client-files",
      ]}
      next={{ title: "See what else your office still needs to do" }}
      sections={[
        {
          title: "What the FTC rule says",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers businesses that prepare tax returns.{" "}
                <Cite s={G.safeguardsWho}>16 CFR 314.2(h)(2)(viii)</Cite>{" "}It never mentions email. This is the sentence that
                matters:
              </P>
              <P>
                “Protect by encryption all customer information held or transmitted by you both in transit over external networks
                and at rest.” <Cite s={G.ftcParts}>16 CFR 314.4(c)(3)</Cite>
              </P>
              <P>Encrypted means scrambled so that only someone with the key can read it. Here is how we read the rest:</P>
              <Named
                items={[
                  {
                    name: "“Transmitted by you”",
                    body: "Files you send. When a client emails you, the client is the one sending. The rule doesn't say what your duty is while that message is on its way.",
                  },
                  {
                    name: "“Held” and “at rest”",
                    body: "Files you keep. Once the W-2 is in your mailbox you hold it, whoever sent it and however it got there. The same goes for a copy on your phone or in your downloads folder.",
                  },
                  {
                    name: "If encryption can't be done",
                    body: "The rule allows other effective protections when encryption is “infeasible”, meaning not workable. The person in charge of your security plan has to review and approve them. A client finding the portal annoying is a weak reason. We'd write down any exception.",
                  },
                ]}
              />
              <P>
                The FTC has objected to unprotected email before. In a 2005 complaint, it said a home loan company failed to “encrypt or
                otherwise protect sensitive customer information before sending it by email.” That was a much larger company,
                under an earlier version of the rule, and it was about email the company sent.{" "}
                <Cite s={S.loanCase} />
              </P>
              <P>
                How you handle client files belongs in your written security plan.{" "}
                <TextLink href="/blog/what-is-a-wisp">What the plan is, and who needs one</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What the IRS says",
          body: (
            <>
              <P>This is IRS advice to tax offices, and it&apos;s more direct than the rule.</P>
              <List
                items={[
                  <>
                    “Send only password-protected and encrypted documents if you must share files with clients via email”. It also suggests secure
                    file transfer instead of email.{" "}
                    <Cite s={G.irs4557}>Publication 4557, page 10</Cite>
                  </>,
                  <>
                    “Caution customers against transmitting sensitive data, like account numbers, via email”.{" "}
                    <Cite s={G.irs4557}>Publication 4557, page 16</Cite>
                  </>,
                  <>
                    Never open attachments from unknown senders, “including potential clients”. Contact them first, by
                    phone for example.{" "}
                    <Cite s={G.irs4557}>Publication 4557, page 10</Cite>
                  </>,
                  <>
                    The IRS sample plan keeps private information out of email “unless encryption or password protection is
                    present”. The password goes another way, such as a phone call or text. It also allows a password-protected
                    portal once the person in charge has approved its security.{" "}
                    <Cite s={G.irsTemplate}>Publication 5708, page 11</Cite>
                  </>,
                ]}
              />
              <P>
                Some clients also email a password, such as the login for a crypto exchange. Don&apos;t sign in with it.{" "}
                <TextLink href="/blog/crypto-client-exchange-login">What to do if a client sends you a login</TextLink>.
              </P>
              <P>
                If you use the sample plan, read that part before you sign. It says your firm doesn&apos;t send client
                information by unprotected email. Make sure that&apos;s true.
              </P>
            </>
          ),
        },
        {
          title: "Isn't email encrypted already?",
          body: (
            <>
              <P>
                Often, on the way. Most email services now scramble messages as they travel from one company to another. Google
                says “almost all major email services” do this. <Cite s={S.gmailTls} />
              </P>
              <P>There are two gaps:</P>
              <List
                items={[
                  <>
                    <strong className="text-white">It depends on both sides.</strong>{" "}Unless it&apos;s set up to insist, Microsoft&apos;s
                    business email sends a message unencrypted when the other company can&apos;t receive it encrypted.{" "}
                    <Cite s={S.microsoftTls} />
                  </>,
                  <>
                    <strong className="text-white">It protects the trip only.</strong>{" "}Microsoft&apos;s words are that it
                    “doesn&apos;t encrypt the message, just the connection”. The W-2 then sits in the client&apos;s Sent folder and your
                    inbox. Anyone who gets into either account can open it. <Cite s={S.microsoftTls} />
                  </>,
                ]}
              />
              <P>
                Google and Microsoft also say they encrypt the business email stored on their servers.{" "}
                <Cite s={[S.googleStored, S.microsoftStored]} />{" "}That helps with the “at rest” part of the rule. It doesn&apos;t
                stop someone who signs in with your password, and it doesn&apos;t cover copies saved on a computer or phone.
              </P>
              <P>
                To check one message in Gmail on a computer, open it, click “Show details” beside the recipient, and read the
                line next to “security”. “Standard encryption (TLS)” means it was scrambled on the way.{" "}
                <Cite s={S.gmailLock} />
              </P>
            </>
          ),
        },
        {
          title: "Ways to get papers in, compared",
          body: (
            <>
              <Table
                caption="Ways a client can send tax documents to your office"
                head={["Way in", "Good for", "What you have to do"]}
                body={[
                  [
                    "Client portal",
                    "Most clients, and anyone sending several papers. The files skip your inbox.",
                    "Check how the company protects files. Turn on the second login step for staff and clients. Clear out old files.",
                  ],
                  [
                    "Secure upload link",
                    "Clients who won't make an account. They open a link and drop the file in.",
                    "The same checks as a portal. Have the link expire, if your service offers that.",
                  ],
                  [
                    "File locked with a password",
                    "One or two papers from a client who is good with computers.",
                    <>
                      Get the password by phone. Save the file in the client&apos;s folder and delete the email. The free Acrobat
                      Reader can&apos;t lock a PDF.{" "}
                      <TextLink href="/blog/password-protect-tax-return-pdf">How to choose a good password</TextLink>.
                    </>,
                  ],
                  [
                    "Encrypted email service",
                    "Clients who will only use email. You send the first message and they reply inside it.",
                    <>
                      Test it with a real reply and attachment. Check where the file ends up on your side.{" "}
                      <TextLink href="/blog/send-encrypted-email-outlook-gmail">Which Outlook and Gmail plans include it</TextLink>.
                    </>,
                  ],
                  [
                    "Fax",
                    "Clients who already have a fax machine.",
                    <>
                      Know where the pages land: a paper tray, or an online service that stores a file.{" "}
                      <TextLink href="/blog/fax-client-tax-documents">How to fax tax papers safely</TextLink>.
                    </>,
                  ],
                  [
                    "Paper, by hand or by mail",
                    "Clients who don't use computers.",
                    <>
                      Scan it to the client&apos;s folder, not to email. Hand it back, lock it up or shred it.{" "}
                      <TextLink href="/blog/scan-to-email-tax-office">Why scan to email leaves extra copies</TextLink>.
                    </>,
                  ],
                  [
                    "Ordinary email or text",
                    "Setting a time, or saying that papers are ready.",
                    "Keep tax papers, Social Security numbers and bank numbers out of it. Clean up when they come anyway.",
                  ],
                ]}
              />
              <P>
                The note about Acrobat Reader comes from <Src s={S.irsEmail} />. It also warns that encrypted email doesn&apos;t
                hide the subject line, so keep names and numbers out of that. Microsoft explains its own service in{" "}
                <Src s={S.microsoftMessage}>its page on message encryption</Src>.
              </P>
              <H>What if a client hands you a flash drive?</H>
              <P>
                Don&apos;t plug it in. Ask for an upload or paper first. A drive can carry harmful software the client doesn&apos;t
                know about. The IRS sample plan says not to insert “any unknown CD, DVD, or USB drive.”{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 20</Cite>{" "}
                It doesn&apos;t say whether a client&apos;s own drive counts as unknown. We&apos;d treat it that way.
              </P>
              <P>
                If there&apos;s no other way to get the files, ask your IT person to open the drive on a spare computer that has no
                client files and isn&apos;t connected to your office network.
              </P>
              <H>Do you need a portal?</H>
              <P>
                No. We found nothing in the FTC rule or these IRS publications that says you must have one. For most small
                offices it&apos;s the easiest way to keep files out of the inbox. Look at your tax software first, because it may
                already offer one.
              </P>
              <H>Before you turn one on</H>
              <P>
                A company that stores client files for you is a service provider under the rule. You choose it with care, get its
                duty to protect the files into the contract, and check on it from time to time.{" "}
                <Cite s={G.ftcParts}>314.4(f)</Cite>
              </P>
              <Checklist
                items={[
                  { item: "The company says in writing that files are encrypted when sent and when stored", cite: "314.4(c)(3)", href: G.ftcParts.href },
                  { item: "The contract or terms promise to protect client information", cite: "314.4(f)(2)", href: G.ftcParts.href },
                  { item: "Everyone in the office signs in with a second step", cite: "314.4(c)(5)", href: G.ftcParts.href },
                  { item: "Clients sign in with a second step too", cite: "314.4(c)(5)", href: G.ftcParts.href },
                  { item: "Each client sees only their own files. Test it with two pretend clients", cite: "314.4(c)(1)", href: G.ftcParts.href },
                  { item: "The email that says “you have a new file” doesn't attach the file" },
                  { item: "You can delete old files, and you know how long deleted ones are kept" },
                  { item: "You sent a photo from a phone, as a client would, and it worked" },
                ]}
              />
              <P>
                A link shows the part of the rule behind that item. The ways to check it, and the items with no link, are our
                suggestions.
              </P>
              <P>
                Client logins are easy to miss. The FTC wrote that a second step is required when “any individual”, whether
                “employee, customer or otherwise”, gets into an information system.{" "}
                <Cite s={G.ftcRulemaking} />{" "}The person in charge of your plan can approve an equal or stronger protection in
                writing instead. <Cite s={G.ftcParts}>314.4(c)(5)</Cite>{" "}
                <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Which logins need a second step</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "A W-2 just landed in your inbox",
          body: (
            <>
              <P>Our estimate is five minutes for one email. Do it the same day, while you remember.</P>
              <Numbered
                items={[
                  {
                    title: "Make sure it's really from your client",
                    body: (
                      <p>
                        Were you expecting it? Is the address the one you have on file? If anything is off, don&apos;t open the
                        attachment. Call the number you already have, not one in the email.
                      </p>
                    ),
                  },
                  {
                    title: "Save it where client files belong",
                    body: (
                      <p>
                        Put it in the client&apos;s folder or your tax software, on an encrypted computer or service. Open the
                        saved copy to check it. If the email itself says something you need, save that too. Offices that e-file
                        returns have to keep copies of Forms W-2, W-2G and 1099-R until the end of the calendar year. <Cite s={G.irs1345} />
                      </p>
                    ),
                  },
                  {
                    title: "Delete the email, then empty the trash",
                    body: (
                      <>
                        <p>
                          <strong className="text-white">Gmail:</strong>{" "}deleted mail stays in Trash for up to 30 days. Open
                          Trash, check the box beside the message and click “Delete forever”. <Cite s={S.gmailDelete} />
                        </p>
                        <p>
                          <strong className="text-white">Outlook with a Microsoft 365 work account:</strong>{" "}delete the
                          message, then delete it again from the Deleted Items folder. Microsoft still
                          keeps it for 14 days unless your office changed that. You can clear it sooner with “Recover Deleted
                          Items”, which can purge as well as restore. A legal hold overrides this.{" "}
                          <Cite s={S.microsoftDelete} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Look for other copies",
                    body: (
                      <p>
                        Check the downloads folder and the desktop. Check your phone&apos;s files and photos if you opened it
                        there. Check any shared mailbox, any coworker it was forwarded to, and your Sent folder if you replied
                        with the numbers still in the message.
                      </p>
                    ),
                  },
                  {
                    title: "Tell the client, and offer the better way",
                    body: (
                      <p>
                        Start a new message instead of replying, so their numbers don&apos;t go out again. The second message below
                        is written for this. Put a note in the client&apos;s file so someone helps them before next season.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                A photo sent by text needs the same care, and phones make extra copies of their own.{" "}
                <TextLink href="/blog/client-texted-photo-of-w2">What to do with a texted W-2</TextLink>.
              </P>
              <Example title="Example: one emailed W-2 at a made-up office">
                <P>
                  Harbor Lane Tax is made up. Two people work there, Rosa and Ben. On a Tuesday in February, a longtime client
                  emails Ben a photo of her W-2 and a voided check.
                </P>
                <List
                  items={[
                    "Ben was expecting the W-2, and the address matches the one on file. He wasn't expecting the check, so he calls the number in her file. She gives the code word they set last year, says she wants to change her direct deposit account, and reads him the new numbers.",
                    "He saves both to her folder and opens each one to check it.",
                    "He deletes the email, then deletes it from the trash.",
                    "He had looked at it on his phone at lunch. He finds a copy of the W-2 in the phone's downloads and deletes that too.",
                    "He sends the “we have your papers” message. In her file he writes: “Emailed W-2 and check, Feb 9. Moved and deleted. Help her with the portal in January.”",
                  ]}
                />
                <P>
                  Rosa is in charge of the security plan. She sees the note, and they agree to take work email off both phones.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "Work through your old mail",
          body: (
            <>
              <P>
                Ten years of attachments can be the largest pile of client information in the office. If a thief gets into the
                mailbox, you have to work out whose papers were in it. The rule presumes that unencrypted information someone got
                into was taken, unless you have reliable evidence it wasn&apos;t. <Cite s={G.safeguardsWho}>314.2(m)</Cite>{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who you would have to tell</TextLink>.
              </P>
              <P>
                The rule also has a limit on keeping things: two years after you last used the information to serve that client,
                unless you need it for business, a law says to keep it, or the way it&apos;s stored means you can&apos;t reasonably pick it
                out. <Cite s={G.ftcParts}>314.4(c)(6)</Cite>{" "}An email copy of
                something already in the client&apos;s file is rarely needed.
              </P>
              <Numbered
                items={[
                  {
                    title: "Check what you have to keep",
                    body: (
                      <p>
                        Look at your record-keeping schedule. If you don&apos;t have one, start with{" "}
                        <TextLink href="/blog/how-long-tax-preparers-keep-client-files">how long to keep each record</TextLink>. If there&apos;s a dispute, an audit or a legal request about a client,
                        don&apos;t delete anything of theirs until you&apos;ve asked your attorney.
                      </p>
                    ),
                  },
                  {
                    title: "Protect the mailbox first",
                    body: <p>Turn on the second login step today. It helps while the old mail is still there.</p>,
                  },
                  {
                    title: "Search in small batches",
                    body: (
                      <>
                        <p>Start with the oldest year. These work in the Gmail search box (<Src s={S.gmailSearch} />):</p>
                        <Table
                          caption="Gmail searches for finding old attachments"
                          head={["Type this", "To find"]}
                          body={[
                            ["has:attachment older_than:2y", "Anything with an attachment, more than two years old"],
                            ["filename:pdf after:2023/01/01 before:2023/05/01", "PDFs from one tax season"],
                            ['has:attachment "W-2"', "Messages with an attachment that mention a W-2"],
                            ["from:me has:attachment", "Files you sent out"],
                          ]}
                        />
                        <p>In Outlook, search the mailbox for mail with attachments and sort it by date.</p>
                      </>
                    ),
                  },
                  {
                    title: "Save what's missing, then delete",
                    body: (
                      <p>
                        Move anything that belongs in a client&apos;s file and isn&apos;t there yet. Delete the rest, and empty the trash
                        after each batch. Do the Sent folder too.
                      </p>
                    ),
                  },
                  {
                    title: "Write down how far you got",
                    body: (
                      <p>
                        One line each time is enough: “Inbox and Sent, 2019 to 2021, cleared May 12, Rosa.” Leave out client
                        names. An hour a week after April is a fair pace. If a computer or backup keeps its own copy of your
                        mail, put that on the list as well.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Three messages to send clients",
          body: (
            <>
              <P>
                Change the parts in [brackets]. Email the first one in early January, and print a copy for people who come in.
                A crook could send a fake “upload your documents” email, so tell clients they can call your usual number to check that a
                message is really from you.
              </P>
              <CopyText title="Before the season" text={beforeSeason} />
              <CopyText title="When someone emails papers anyway" text={emailedAnyway} />
              <CopyText title="For a client who can't use a portal" text={noPortal} />
              <H>If a client says “I don&apos;t mind, just use email”</H>
              <P>
                You can say: “I understand. I have to protect your papers once I have them, and this is how our office does it.
                I can help you with the first upload right now.” Doing it together once, on the phone, solves more than a second
                reminder.
              </P>
            </>
          ),
        },
        {
          title: "Can a client sign something and keep using ordinary email?",
          body: (
            <>
              <P>
                It isn&apos;t settled, and we wouldn&apos;t count on it. The encryption rule is written as your duty. We found
                nothing in it, or in the FTC&apos;s 2021 explanation, that says a client&apos;s permission lifts that duty or that
                it doesn&apos;t. <Cite s={[G.ftcParts, G.ftcRulemaking]} />
              </P>
              <P>A signed form leaves these problems in place:</P>
              <List
                items={[
                  "The papers still sit in your mailbox, where you hold them. The client's signature doesn't change who can get in with your password.",
                  "The one written exception is for encryption that's infeasible. The person in charge of your plan has to approve other protections that work. A client's signature isn't part of that.",
                  "A joint return has two people's information on it, and often their children's. One spouse's signature may not speak for everyone.",
                ]}
              />
              <P>
                If you want to use a form like this, or already have a drawer of signed ones, show it to an attorney who knows the
                Safeguards Rule. Until you have an answer, treat those clients&apos; papers like everyone else&apos;s.
              </P>
              <H>What to put in your engagement letter instead</H>
              <P>
                This wording tells clients how you work and doesn&apos;t ask them to give anything up. It&apos;s ours, not from the
                rule. Have an attorney read it before it goes in a letter clients sign, and change anything that isn&apos;t true for
                your office.
              </P>
              <CopyText title="Engagement letter paragraph" text={letterText} />
            </>
          ),
        },
        {
          title: "Does a line in your email signature help?",
          body: (
            <>
              <P>
                A “this message is confidential” notice doesn&apos;t encrypt anything. It doesn&apos;t change how the file traveled or
                where it&apos;s kept. We found nothing in the FTC rule that gives you credit for one.
              </P>
              <P>A line that tells clients what to do is more useful:</P>
              <CopyText
                title="Email signature line"
                text="Please don't email or text tax papers. Upload them at [portal address], or call [office phone number] for another way."
              />
            </>
          ),
        },
        {
          title: "A paragraph for your plan",
          body: (
            <>
              <P>
                Paste this into the part of your plan about sharing information. In the IRS sample, that&apos;s “Electronic Exchange
                of PII Policy”. Take out any line that isn&apos;t true yet, or move it to “not done yet” with a date.
              </P>
              <CopyText title="How clients send us documents" text={planText} />
              <P>
                To see where this sits in a whole plan, read{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">our filled-in example for a one-person office</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What isn't settled",
          body: (
            <>
              <Named
                items={[
                  {
                    name: "Whether everyday email encryption is enough",
                    body: (
                      <>
                        The rule says encrypt “in transit over external networks” and doesn&apos;t name a method. Its
                        definition of encryption asks for “current cryptographic standards”.{" "}
                        <Cite s={G.safeguardsWho}>314.2(f)</Cite>{" "}In 2021 the FTC
                        wrote that free or low cost tools make encryption workable “in most situations”, “particularly for data in
                        transit”. <Cite s={G.ftcRulemaking} />{" "}We found no FTC statement on whether the encryption
                        between email companies always meets the rule. On its page about emailing the IRS, the IRS tells
                        taxpayers, “Standard email is not encrypted.” <Cite s={S.irsEmail} />{" "}We&apos;d follow the more careful reading.
                      </>
                    ),
                  },
                  {
                    name: "What you owe before the email arrives",
                    body: "The rule speaks of information you hold or transmit. It doesn't say what applies while a client's own message is on its way to you. Telling clients about a safer way is still worth doing, and the IRS suggests it.",
                  },
                ]}
              />
              <P>If one of these decides something important for your office, ask an attorney who knows the Safeguards Rule.</P>
            </>
          ),
        },
      ]}
    />
  );
}

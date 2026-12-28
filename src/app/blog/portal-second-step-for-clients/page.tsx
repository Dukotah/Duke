import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "portal-second-step-for-clients";
export const metadata = guideMetadata(SLUG);

const S = {
  canopyFirm: {
    label: "Canopy on firm-wide settings",
    href: "https://support.getcanopy.com/en/articles/11643236-how-do-i-manage-firm-wide-mfa-settings-for-team-members-and-clients",
  },
  canopyLogin: {
    label: "Canopy on signing in",
    href: "https://support.getcanopy.com/en/articles/9375753-login-with-two-factor-authentication-2fa",
  },
  canopyClient: {
    label: "Canopy on client portal settings",
    href: "https://support.getcanopy.com/en/articles/9376254-client-portal-settings",
  },
  shareFile: {
    label: "ShareFile on the second step",
    href: "https://docs.sharefile.com/en-us/sharefile/account_settings/security/multi_factor_authentication",
  },
  shareFileLinks: {
    label: "ShareFile on share settings",
    href: "https://docs.sharefile.com/en-us/sharefile/account_settings/file_settings/share_setting",
  },
  shareFileRequests: {
    label: "ShareFile on request settings",
    href: "https://docs.sharefile.com/en-us/sharefile/account_settings/file_settings/request_settings",
  },
  safeSend: {
    label: "SafeSend on client codes",
    href: "https://www.thomsonreuters.com/en-us/help/safesend/tax-returns-get-started/settings/mfa-taxpayers",
  },
  safeSendMove: {
    label: "SafeSend on its 2026 sign-in change",
    href: "https://www.thomsonreuters.com/en-us/help/safesend/tax-returns-common-questions/general-questions/user-questions/sign-in-migration",
  },
  safeSendReturns: {
    label: "SafeSend on Returns settings",
    href: "https://www.thomsonreuters.com/en-us/help/safesend/tax-returns-guides/reports/return-settings-overview",
  },
  safeSendTransfer: {
    label: "SafeSend on file transfer settings",
    href: "https://www.thomsonreuters.com/en-us/help/safesend/secure-file-transfer/usage-guides/settings/exchange-settings-overview",
  },
  drake: { label: "Drake Portals, client side", href: "https://kb.drakesoftware.com/kb/Drake-Portals/16521.htm" },
  drakeGuest: { label: "Drake on Guest Exchange", href: "https://kb.drakesoftware.com/kb/Drake-Portals/13760.htm" },
  drakeSettings: { label: "Drake on file expiration", href: "https://kb.drakesoftware.com/kb/Drake-Portals/16379.htm" },
  drakeClients: { label: "Drake on activation links", href: "https://kb.drakesoftware.com/kb/Drake-Portals/16381.htm" },
  intuit: {
    label: "Intuit on the second step",
    href: "https://accountants.intuit.com/support/en-us/help-article/account-management/safeguarding-online-account-two-factor/L3IentZSm_US_en_US",
  },
  intuitLink: {
    label: "Intuit on Link invitations",
    href: "https://accountants.intuit.com/support/en-us/help-article/login-password/accept-intuit-link-invitation-sent-tax-preparer/L8cUBx9og_US_en_US",
  },
} as const satisfies Record<string, Source>;

const ASK_MAKER = `Hello, we're a tax office and our clients sign in to your portal. Please answer these in writing.

1. Can we require a second step for every client? Where is the setting?
2. If we require it, can a client turn it off or skip it?
3. Which kinds can clients use: an app, a text, a phone call, an email code?
4. Can we see which clients have it on?
5. If a client loses their phone, who resets it, and does the reset leave the second step off?
6. Can a client open a file from a link without signing in? Can we turn that off?
7. When do links, invitations and files expire, and can we change that?

Thank you,
[name], [firm name]`;

const MESSAGE_ON = `Subject: A new step when you sign in to our portal

Hi [first name],

Starting [date], our client portal will ask for a second step after your password. This helps keep your tax documents private even if someone learns your password.

The next time you sign in, the portal should ask you to set it up. You can use [an app on your phone, a text, or a phone call].

Go to the portal the way you usually do. There is no link in this email on purpose.

We will never ask you to tell us the code. If someone calls, texts or emails asking for it, don't give it to them, even if they say they're from our office.

If you'd like help, or don't want to use the portal, call us at [office phone number]. We can take your documents on paper.

[Name], [firm name]`;

const MESSAGE_ASK = `Subject: Please turn on one setting before you send us documents

Hi [first name],

Please turn on the second step for your portal account by [date]. Then a stolen password won't be enough to open your tax documents.

1. Sign in to our portal the way you usually do. There is no link in this email on purpose.
2. Click your name at the top right, then Account.
3. Under Two Factor Authentication, choose Application or Text Message, and follow the steps on the screen.
4. Reply "It's on" to this email. Please don't send us the code.

We will never ask you to tell us a code. If someone does, don't give it to them, even if they say they're from our office.

If you get stuck, or don't want to use the portal, call us at [office phone number]. We can take your documents on paper.

[Name], [firm name]`;

const RECORD = `Client who isn't using the second step

Client: [name]
Date we talked: [date], by [staff name]
Reason: [no phone, can't use it, doesn't want it]

What we did:
[ ] Saved the files we need from the portal, before closing anything
[ ] Closed the client's portal account, or made sure one was never opened
[ ] Agreed on another way: [paper in person, mail]

Next check: [date]`;

const PLAN = `CLIENT PORTAL

Clients sign in to [portal name] with a password and a second step. We allow [app / text / phone call]. The setting is [Required for all clients / turned on by each client, because the portal has no setting for us to require it].

[Name] checks this on [day] every [month / quarter], and after any change by the maker. If clients turn it on themselves, [name] keeps a list of who has done it. We don't put returns in a client's portal until it's on.

Files are shared only with people who sign in. Links that open without a sign-in are [off / not used]. Links expire after [number] days. Files stay in the portal for [time].

If a client loses a phone, we call the client at the number already in our file before we reset anything. We don't reset from an email or an incoming call. After a reset, we check that the second step is back on.

Clients who can't or won't use a second step don't get a portal account. They use [paper in person / mail].

Any other exception is approved in writing by [name], our Qualified Individual, before it is used.

Approved by [name] on [date].`;

const unread = "We couldn't confirm this. Ask the maker.";

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 28, 2026"
      answer={
        <>
          It depends on the portal. In ShareFile, the office can require a second step in its security settings. SafeSend lets the office send codes by text, and Canopy says it&apos;s always on for clients. In Drake Portals,
          each client has to turn it on, so you need to ask them.
        </>
      }
      lead="For tax offices whose clients sign in to send documents or pick up returns. Below you'll find what each maker says, where the setting is, and a message to send your clients."
      sources={[
        G.ftcParts, G.safeguardsWho, G.ftcRulemaking, G.nistPasswords,
        S.canopyFirm, S.canopyLogin, S.canopyClient, S.shareFile, S.shareFileLinks, S.shareFileRequests,
        S.safeSend, S.safeSendMove, S.safeSendReturns, S.safeSendTransfer,
        S.drake, S.drakeGuest, S.drakeSettings, S.drakeClients, S.intuit, S.intuitLink,
      ]}
      related={[
        "mfa-for-tax-preparers-which-logins",
        "second-step-without-a-smartphone",
        "is-this-caller-really-your-client",
        "why-your-business-needs-mfa",
      ]}
      next={{ title: "See what else your office needs besides the portal setting" }}
      sections={[
        {
          title: "Which portals let the office require a second step?",
          body: (
            <>
              <P>
                This is what the makers&apos; own help pages said on December 28, 2026. The portals are in alphabetical order.
                Makers change these settings, so check yours.
              </P>
              <Table
                caption="Second login step for clients by portal, as of December 28, 2026: who controls it and which codes work"
                head={["Portal", "Can the office require it?", "Can the client turn it off?", "Kinds of code"]}
                body={[
                  [
                    "Canopy",
                    <>It&apos;s already required for all client logins. The office picks the method. <Cite s={[S.canopyLogin, S.canopyFirm]} /></>,
                    <>
                      No, by that statement. A client can choose to skip the code for a while on one device. One Canopy page says 30
                      days and another says 3. <Cite s={[S.canopyLogin, S.canopyClient]} />
                    </>,
                    "Email, text or app. Email is the default.",
                  ],
                  [
                    "Drake Portals",
                    <>The client page says clients “have the option.” It shows no setting for the office to require it. <Cite s={S.drake} /></>,
                    "It's off until the client turns it on. The page doesn't cover turning it off.",
                    "App, email or text.",
                  ],
                  [
                    "Intuit Link",
                    <>
                      We found no office setting. Clients use an Intuit account. Intuit says a code is automatic on a new device and
                      from time to time, on a page written for tax firms, not Link clients. <Cite s={[S.intuitLink, S.intuit]} />
                    </>,
                    "The automatic code is for everyone. Asking for one at every sign-in is the account holder's choice.",
                    "For every sign-in: text, phone call or Google Authenticator.",
                  ],
                  [
                    "SafeSend",
                    <>
                      A code is part of opening a return. The office&apos;s Taxpayers switch sends it by text instead of email.{" "}
                      <Cite s={S.safeSend} />
                    </>,
                    "The page shows no way for a client to skip the code.",
                    "Text or email. An emailed code goes to the same address as the link to the return.",
                  ],
                  [
                    "ShareFile",
                    <>Yes. Choose Required for client contacts. <Cite s={S.shareFile} /></>,
                    "The page doesn't say so directly. If the office clears Required, it becomes optional. A client can choose not to be asked again on one device.",
                    "App, text or phone call. Internet phone numbers such as Google Voice aren't supported.",
                  ],
                  ["SmartVault", unread, unread, unread],
                  ["TaxDome", unread, unread, unread],
                ]}
              />
              <P>
                SmartVault&apos;s and TaxDome&apos;s help sites didn&apos;t let us read their pages, so we left those rows blank. If
                you use one of them, or a portal that isn&apos;t listed, send the maker these questions.
              </P>
              <CopyText title="Questions for your portal's maker" text={ASK_MAKER} />
            </>
          ),
        },
        {
          title: "Where is the setting in each portal?",
          body: (
            <>
              <Named
                items={[
                  {
                    name: "Canopy",
                    body: (
                      <>
                        Click your profile icon, then Settings, then Security. Under Multi-factor Authentication, choose a method for
                        client portal users and click Update MFA Settings. Clients are asked to set it up the next time they sign in.{" "}
                        <Cite s={S.canopyFirm} />
                      </>
                    ),
                  },
                  {
                    name: "Drake Portals",
                    body: (
                      <>
                        The client signs in, clicks their name at the top right, and chooses Account. Under Two Factor
                        Authentication, they choose Application, Email or Text. <Cite s={S.drake} />
                      </>
                    ),
                  },
                  {
                    name: "Intuit Link",
                    body: (
                      <>
                        For a code at every sign-in, the client signs in to their Intuit Account and selects Sign in &amp; Security.
                        Under Two-step verification, they select Turn on. <Cite s={S.intuit} />
                      </>
                    ),
                  },
                  {
                    name: "SafeSend",
                    body: (
                      <>
                        Go to Product Settings, then Security, then Multifactor Authentication, and turn the Taxpayers switch on.
                        Enter the client&apos;s mobile number while you process the return. <Cite s={S.safeSend} />{" "}
                        SafeSend moved staff sign-in settings out of that Security page in April 2026 and says nothing changed for
                        taxpayers. If you can&apos;t find the switch, ask SafeSend. <Cite s={S.safeSendMove} />
                      </>
                    ),
                  },
                  {
                    name: "ShareFile",
                    body: (
                      <>
                        Go to Account settings, then Security, then Sign in policy, then Multi-Factor authentication. Select Edit,
                        choose Required for client contacts, and save. ShareFile says the second step is turned on automatically for client contacts, but it can still be
                        optional, so check that Required is selected. <Cite s={S.shareFile} />
                      </>
                    ),
                  },
                ]}
              />
              <H>Turn it on without locking clients out</H>
              <Numbered
                items={[
                  {
                    title: "Pick a quiet week and tell clients first",
                    body: <p>We suggest doing it before you send organizers. The message is below.</p>,
                  },
                  {
                    title: "Try it as a client",
                    body: (
                      <p>
                        Make a test client with a second email address of your own and no real tax documents. Sign in from a private
                        browser window. You&apos;ll see what clients see.
                      </p>
                    ),
                  },
                  {
                    title: "Turn it on, then test again",
                    body: <p>The test account should not open with only a password. Save a dated picture of the setting for your records.</p>,
                  },
                  {
                    title: "Check your own logins too",
                    body: (
                      <p>
                        Staff and clients often have separate settings. Our guide lists{" "}
                        <TextLink href="/blog/mfa-for-tax-preparers-which-logins">which office logins need a second step</TextLink>.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Do clients really need a second step?",
          body: (
            <>
              <P>
                Yes, if they sign in to your portal. The FTC Safeguards Rule covers tax preparation firms. It calls for
                multi-factor authentication, meaning a second step, “for any individual accessing any information system.” The one
                exception is a control that&apos;s about as strong or stronger, approved in writing by the person who runs your
                security plan. <Cite s={[G.ftcParts, G.safeguardsWho]} />
              </P>
              <P>
                When the FTC wrote the rule, it said this applies whenever anyone signs in, “employee, customer or otherwise.”{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70272, page 70290</Cite>
              </P>
              <H>Which kind of code should clients use?</H>
              <P>
                We suggest an app first, then a text or phone call. Use emailed codes only if your portal offers nothing else.
                Portal invitations and password resets usually go to the client&apos;s email, so a thief who gets into that mailbox
                may have everything needed to sign in.
              </P>
              <P>
                The FTC says its rule “neither prohibits nor recommends” texts, and that the office has to weigh the risk. It adds
                that texts may not be reasonable “when extremely sensitive information can be obtained.”{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70272, page 70277</Cite>{" "}
                The rule doesn&apos;t mention emailed codes. The federal standards agency, NIST, says email “SHALL NOT be used” for this kind of code,
                partly because a mailbox may open with only a password. NIST wrote that for government
                systems, so it&apos;s advice for your office. <Cite s={G.nistPasswords} />
              </P>
              <P>
                The rule also doesn&apos;t say whether a code asked for only on a new device is enough. If your portal works that way,
                write down why you accepted it, and ask an attorney if you need a firm answer.
              </P>
            </>
          ),
        },
        {
          title: "Who resets a lost phone, and when do links expire?",
          body: (
            <>
              <P>
                In Drake Portals and ShareFile, your office resets a client who lost a phone. Drake Portals, SafeSend and ShareFile
                let the office set when some links or files expire. We left SmartVault and TaxDome out of this table because we
                couldn&apos;t read their help pages.
              </P>
              <Table
                caption="Lost phones, links without a sign-in and expiry by portal, as of December 28, 2026"
                head={["Portal", "Who resets a client's lost phone", "Files without a sign-in", "When links or files expire"]}
                body={[
                  [
                    "Canopy",
                    <>
                      The reset steps cover staff only. The office can&apos;t change the phone number on someone&apos;s second step. Ask Canopy
                      about clients. <Cite s={[S.canopyFirm, S.canopyLogin]} />
                    </>,
                    "Not covered on the pages we read.",
                    "Not covered on the pages we read.",
                  ],
                  [
                    "Drake Portals",
                    <>
                      The office. You reset the client&apos;s password and remove the old second step. No files are lost.{" "}
                      <Cite s={S.drake} />
                    </>,
                    <>Yes, through Guest Exchange, if you turn it on. The guest uses an emailed link and a PIN, or a download code. <Cite s={S.drakeGuest} /></>,
                    <>
                      Files you send to guests: 30 days unless you change it. Files guests send you: never, unless you change it. Client files: from 7 days to 6 months, or never. You also
                      set how long activation links last. <Cite s={[S.drakeGuest, S.drakeSettings, S.drakeClients]} />
                    </>,
                  ],
                  [
                    "Intuit Link",
                    "Not covered on the pages we read.",
                    <>Anyone invited needs a user ID and password. <Cite s={S.intuitLink} /></>,
                    "Not covered on the pages we read.",
                  ],
                  [
                    "SafeSend",
                    "The page on client codes doesn't say. Ask SafeSend how to change the number on a return you've already sent.",
                    <>
                      For individual returns, the client uses the emailed link, part of a Social Security number, and the code.{" "}
                      <Cite s={S.safeSend} />
                    </>,
                    <>
                      The office sets how long returns are kept. File transfers can be kept from 1 day to 7 years.{" "}
                      <Cite s={[S.safeSendReturns, S.safeSendTransfer]} />
                    </>,
                  ],
                  [
                    "ShareFile",
                    <>
                      An administrator in your office. ShareFile Support can&apos;t do it. Clients who saved backup codes can use one
                      of those. <Cite s={S.shareFile} />
                    </>,
                    <>Yes, if you allow “Anyone (public)” links. You can limit links to people who sign in. <Cite s={S.shareFileLinks} /></>,
                    <>
                      The office sets the longest time a share or request link works.{" "}
                      <Cite s={[S.shareFileLinks, S.shareFileRequests]} />
                    </>,
                  ],
                ]}
              />
              <H>How to set links</H>
              <List
                items={[
                  <>
                    <strong className="text-white">Turn off links that open without a sign-in or a code.</strong>{" "}A public link opens for
                    whoever has it, so the second step never comes up. In ShareFile, check both Share settings and Request
                    settings.
                  </>,
                  <>
                    <strong className="text-white">Pick a short expiry.</strong>{" "}The rule doesn&apos;t give a number of days for links.
                    We suggest 14 to 30 days, and sending a new one if the client misses it.
                  </>,
                  <>
                    <strong className="text-white">Save your own copy before files expire.</strong>{" "}You may have to keep some of
                    them. Here&apos;s{" "}
                    <TextLink href="/blog/how-long-tax-preparers-keep-client-files">how long to keep client files</TextLink>.
                  </>,
                ]}
              />
              <H>How to reset a client safely</H>
              <P>
                A thief who has the password may call or email and say they lost their phone. Before you reset anything, call the
                client at the number already in your file. Don&apos;t use a number from the message. If you can&apos;t reach them,
                wait.
              </P>
              <P>
                After the reset, make sure the second step goes back on. In Drake Portals, the client chooses whether to turn it on
                again, so it can stay off without anyone noticing. <Cite s={S.drake} />
              </P>
              <P>
                If the client didn&apos;t ask for a reset, or got a code they didn&apos;t request, someone may have their password.
                Help them change it, look at the portal&apos;s activity record, and follow the steps for{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login">a strange login</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What to send clients",
          body: (
            <>
              <P>
                Use the first message if you can require the second step. Use the second if clients turn it on themselves. Its steps
                match Drake Portals, so change them for another portal. Neither has a link, because a fake version of this email is
                easy to make.
              </P>
              <P>
                If a client hasn&apos;t turned it on and old returns are already in the portal, we suggest saving your own copies and
                taking those files down until the second step is on.
              </P>
              <CopyText title="The office is turning it on" text={MESSAGE_ON} />
              <CopyText title="Please turn it on yourself" text={MESSAGE_ASK} />
              <Example title="Example: a made-up office with Drake Portals">
                <P>
                  Rosa&apos;s office is made up. It has 90 clients in Drake Portals. She sends the second message on January 4 and
                  keeps a list with three columns: name, date it was turned on, and what to do next.
                </P>
                <P>
                  By January 15, 61 clients have replied. Her front desk calls the other 29. Twenty turn it on during the call. Six
                  choose paper. Three can&apos;t be reached, so Rosa doesn&apos;t post anything to their portals until they&apos;ve
                  talked.
                </P>
                <P>
                  In March, a client gets a new phone. The front desk calls him back at the number on file, resets his account, and
                  stays on the line until he has turned the second step on again.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "What if a client can't or won't do it?",
          body: (
            <>
              <P>
                Offer another way to work together. A client who never signs in to your portal doesn&apos;t need a second step there. Someone with
                only a landline may be able to use a phone call, if your portal offers it. Our guide has{" "}
                <TextLink href="/blog/second-step-without-a-smartphone">options without a smartphone and a letter for clients who want paper</TextLink>.
                For a client who will only use email, see{" "}
                <TextLink href="/blog/send-encrypted-email-outlook-gmail">how to send an encrypted email</TextLink>.
              </P>
              <P>
                Don&apos;t put your own phone number or email on a client&apos;s account to get past the code. You&apos;d be able to
                sign in as them, and the record would show the client did it.
              </P>
              <P>
                A client saying no isn&apos;t enough for a written exception. The rule allows one only for “reasonably equivalent or
                more secure access controls,” approved in writing by your Qualified Individual.{" "}
                <Cite s={G.ftcParts}>314.4(c)(5)</Cite>{" "}
                A longer password is still only a password. If you do have something as strong, use{" "}
                <TextLink href="/blog/mfa-for-tax-preparers-which-logins">the approval form in our login guide</TextLink>.
              </P>
              <P>
                For everyone else, save the files you need, then close the portal account and keep a short note. The order matters.
                Drake says deleting a client permanently deletes that client&apos;s folders and files. <Cite s={S.drakeClients} />
              </P>
              <CopyText title="Note for the client's file" text={RECORD} />
            </>
          ),
        },
        {
          title: "What to write in your security plan",
          body: (
            <>
              <P>
                Your <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>{" "}
                should say how clients sign in and who checks the setting. Fill in the blanks, and keep only what&apos;s true for your
                office.
              </P>
              <CopyText title="Client portal section" text={PLAN} />
            </>
          ),
        },
      ]}
    />
  );
}

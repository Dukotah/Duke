import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "second-step-without-a-smartphone";
export const metadata = guideMetadata(SLUG);

const S = {
  googleSecond: { label: "Google on second steps", href: "https://support.google.com/accounts/answer/185839?hl=en" },
  googleKey: { label: "Google on security keys", href: "https://support.google.com/accounts/answer/6103523?hl=en" },
  googlePasskey: { label: "Google on passkeys", href: "https://support.google.com/accounts/answer/13548313?hl=en" },
  googleCodes: { label: "Google on backup codes", href: "https://support.google.com/accounts/answer/1187538?hl=en" },
  msTexts: {
    label: "Microsoft on the end of texts and calls",
    href: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement",
  },
  msTextsFaq: {
    label: "Microsoft's questions on texts and calls",
    href: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement-faq",
  },
  msHello: {
    label: "Microsoft on Windows Hello",
    href: "https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/",
  },
  msPasskey: {
    label: "Microsoft on passkeys",
    href: "https://support.microsoft.com/en-us/accounts-billing/security/what-are-passkeys-why-they-matter",
  },
  appleCodes: {
    label: "Apple on verification codes on a Mac",
    href: "https://support.apple.com/guide/passwords/verification-codes-mchl873a6e72/mac",
  },
  drakeApp: { label: "Drake Tax setup", href: "https://kb.drakesoftware.com/kb/Drake-Tax/15895.htm" },
  drakeReset: { label: "Drake Tax reset steps", href: "https://kb.drakesoftware.com/kb/Drake-Tax/17921.htm" },
  drakeSso: { label: "Drake Tax single sign-on", href: "https://kb.drakesoftware.com/kb/Drake-Tax/19012.htm" },
  drakePortal: { label: "Drake Portals, client side", href: "https://kb.drakesoftware.com/KB/Drake-Portals/16521.htm" },
  intuit: {
    label: "Intuit on the second step",
    href: "https://accountants.intuit.com/support/en-us/help-article/account-management/safeguarding-online-account-two-factor/L3IentZSm_US_en_US",
  },
  thomson: {
    label: "Thomson Reuters on its account",
    href: "https://www.thomsonreuters.com/en-us/help/account-management/set-up-two-factor-authentication/security-changes-to-the-thomson-reuters-account",
  },
  thomsonCode: {
    label: "Thomson Reuters on recovery codes",
    href: "https://www.thomsonreuters.com/content/helpandsupp/en-us/help/account-management/thomson-reuters-account/get-a-new-two-factor-authentication-recovery-code.html",
  },
  ultraTax: {
    label: "UltraTax CS requirements",
    href: "https://www.thomsonreuters.com/content/helpandsupp/en-us/help/ultratax-cs/get-started/guidelines/system-requirements.html",
  },
  safeSend: {
    label: "SafeSend on client codes",
    href: "https://www.thomsonreuters.com/en-us/help/safesend/tax-returns-get-started/settings/mfa-taxpayers",
  },
  irsAccount: { label: "the IRS page on accounts", href: "https://www.irs.gov/help/creating-an-account-for-irsgov" },
} as const satisfies Record<string, Source>;

const CLIENT_LETTER = `Dear [client name],

You don't need a cell phone or an online account to have us prepare your return. Here is how we'll do it on paper.

1. Bring your documents to [office address] during [hours], and hand them to a person. Please don't leave them outside or in a drop box. You can also mail them. Copies are fine, so keep your originals.
2. We'll call you at [number we have on file] if we have questions. If you aren't sure a call is from us, hang up and call [office phone number].
3. When the return is ready, come in to go over it, or we'll mail you a paper copy to read.
4. If you agree with it, sign and date Form 8879 in ink. Hand it to us or mail it back. We can't e-file until we have it.
5. We'll give you a complete paper copy to keep.

[Preparer name], [firm name]`;

const LOST_SHEET = `LOST PHONE OR KEY SHEET

Office: [firm name]
Filled in by: [name]   Date: [date]
Call first: [name and phone number]
If they can't be reached: [name and phone number]

RIGHT AWAY
[ ] Tell the person above. Write down what was lost, when it was last seen, and what it could open.
[ ] If a phone was lost, call the phone company and ask it to stop service on the number: [company and phone number]
[ ] Sign in to each account below with the spare. Remove the lost phone or key from the account.
[ ] Change the password if the lost item was unlocked, or if a password was kept with it.
[ ] Check recent sign-ins. If you see one nobody recognizes, treat it as a possible break-in.
[ ] Set up a new second step, and a new spare. Test both.

ACCOUNTS (copy these lines for each person and each login)
Login: [email, tax software, portal, storage, IRS account]
Used by: [name]
Usual second step: [key, computer sign-in, code app, text, call]
Spare: [second key, backup codes]
Where the spare is: [place, not the codes themselves]
Who in the office can reset it: [name]
Maker's support number, from its own website: [number]
Last tested: [date]

Don't write passwords or codes on this sheet.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      answer={
        <>
          Use a small security key that plugs into the computer, a fingerprint or PIN sign-in on the computer itself, or an app
          that shows codes on the computer. Print backup codes as a spare. Your tax software has to accept the one you
          choose, and some programs still ask for a mobile device.
        </>
      }
      lead={
        <>
          For tax offices where the owner, an employee or a client has a flip phone, a landline or no phone at all. There&apos;s
          a table of what software makers say they accept, a letter for clients who want paper, and a lost-phone sheet.
        </>
      }
      sources={[
        G.safeguardsWho, G.ftcParts, G.ftcRulemaking, G.irs1345, G.nistPasswords, G.taxConsent, S.irsAccount,
        S.googleSecond, S.googleKey, S.googlePasskey, S.googleCodes, S.msTexts, S.msTextsFaq, S.msHello, S.msPasskey, G.microsoftTwoStep,
        S.appleCodes, S.drakeApp, S.drakeReset, S.drakeSso, S.drakePortal, S.intuit, S.thomson, S.thomsonCode,
        S.ultraTax, S.safeSend,
      ]}
      related={[
        "mfa-for-tax-preparers-which-logins",
        "why-your-business-needs-mfa",
        "paper-tax-files-security",
        "tax-office-password-rules",
      ]}
      next={{ title: "See which of your logins still need a second step" }}
      sections={[
        {
          title: "Four ways that don't need a smartphone",
          body: (
            <>
              <P>
                The FTC Safeguards Rule requires a second step, but it doesn&apos;t say it has to be a phone. It asks for two
                different kinds of proof: something you know, such as a password; something you have, “such as a token”; or
                something you are, such as a fingerprint. <Cite s={G.safeguardsWho}>16 CFR 314.2(k)</Cite>{" "}
                <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Which logins need one</TextLink>.
              </P>
              <P>Here they are, strongest first. The order is ours.</P>
              <Numbered
                items={[
                  {
                    title: "A security key",
                    body: (
                      <>
                        <p>
                          This is a small device that looks like a USB stick. You plug it in and touch it when you sign in. It
                          shows no codes to copy, though some keys also ask for a PIN. Google says keys protect against fake login pages, and that any
                          key made to the FIDO1 or FIDO2 standard works as its second step.{" "}
                          <Cite s={[S.googleSecond, S.googleKey]} />
                        </p>
                        <p>
                          Look for “FIDO2” on the package, and check that it fits your computer&apos;s USB port. Buy two for each
                          person. One is the spare.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "The computer's own fingerprint, face or PIN sign-in",
                    body: (
                      <>
                        <p>
                          On Windows this is called Windows Hello. <Cite s={S.msHello} />{" "}Some websites let you save a “passkey” on the computer, and
                          then you sign in with your fingerprint, face or PIN. Microsoft counts that as two kinds of proof: the
                          computer you have, plus the finger or PIN that unlocks it. <Cite s={S.msPasskey} />
                        </p>
                        <p>
                          Set this up only on a computer that one person uses. Google warns that anyone who can unlock the
                          device can then get into the account. <Cite s={S.googlePasskey} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "A code app on the computer",
                    body: (
                      <>
                        <p>
                          This does the same job as a phone app. It shows a six-digit code that keeps changing. The Passwords app
                          on a Mac can do it, for example. When a website shows a square barcode to scan, choose the option to use
                          a “setup key” and paste that into the app. <Cite s={S.appleCodes} />
                        </p>
                        <p>
                          On Windows, you&apos;d install a code app. Ask your IT person which one to use.
                        </p>
                        <p>
                          The weak spot is that the code and the login are on the same machine. The rule doesn&apos;t mention
                          this. We suggest a PIN or password on the computer itself, and using this only on a computer one person
                          uses. If the app keeps your passwords too, anyone who opens it has both.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Printed backup codes, as the spare",
                    body: (
                      <p>
                        These are one-time codes you print ahead of time. Google gives you 10, and each works once. That makes
                        them good for a lost key and poor for daily use. Lock them away from the computer.{" "}
                        <Cite s={S.googleCodes} />
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                Do this before the season starts. Google says a new key, passkey or phone number may take up to 7 days before you
                can use it. <Cite s={[S.googleKey, S.googlePasskey, S.googleSecond]} />
              </P>
            </>
          ),
        },
        {
          title: "What each login accepts",
          body: (
            <>
              <P>
                We read each maker&apos;s own help page on December 27, 2026. “Not listed” means that page doesn&apos;t mention it,
                so ask before you buy anything.
              </P>
              <Table
                caption="Second steps without a smartphone, by login"
                head={["Login", "Key or computer sign-in", "Code app", "Text or call", "Watch for"]}
                body={[
                  [
                    "Email: Google",
                    "Both.",
                    "Yes.",
                    "Both.",
                    <>In an office account, whoever manages it may limit the choices. Google also says it sometimes requires scanning a square barcode with a phone. <Cite s={[S.googleSecond, S.googlePasskey]} /></>,
                  ],
                  [
                    "Email: Microsoft 365 work accounts",
                    "Both.",
                    "Yes. Microsoft says other makers' code apps work too.",
                    "Ending in 2027. See the next section.",
                    <>Whoever manages the account may have to allow passkeys, which include security keys, first. <Cite s={[S.msTexts, S.msTextsFaq, G.microsoftTwoStep]} /></>,
                  ],
                  [
                    "Tax software: Drake Tax on your computer",
                    "Not listed.",
                    "Yes, but Drake says you must have a mobile device with a camera.",
                    "Not listed for the regular login.",
                    <>
                      Offices that turned on Hub Data Sync (Beta) sign in differently. They get a code by email, and can add
                      an app or a text. The email choice can&apos;t be turned off. <Cite s={[S.drakeApp, S.drakeSso]} />
                    </>,
                  ],
                  [
                    "Tax software: Intuit account, for Lacerte and ProSeries",
                    "Passkeys, yes. A separate key isn't mentioned.",
                    "Yes, but only after you first turn on text or call. Intuit describes the app as being on your phone.",
                    "Both. Intuit suggests the call if you “must use a landline.”",
                    <>The call works with no cell phone. <Cite s={S.intuit} /></>,
                  ],
                  [
                    "Tax software: Thomson Reuters account",
                    "Both, on devices that support them.",
                    "Yes. It says the app can be on a desktop computer.",
                    "Both. It mentions calls for landlines.",
                    <>
                      The UltraTax CS page says sending returns with a second step takes its mobile app, on at least one staff
                      member&apos;s mobile device. <Cite s={[S.thomson, S.ultraTax]} />
                    </>,
                  ],
                  [
                    "IRS account",
                    "The IRS lists “face or touch unlock.” A separate key isn't mentioned.",
                    "Yes.",
                    "Text is listed. A call isn't.",
                    <>
                      The IRS says to choose ID.me, not Login.gov, if you have no smartphone or tablet with a camera. ID.me&apos;s own steps ask for a phone with a front camera, so ask its support first.{" "}
                      <Cite s={S.irsAccount} />
                    </>,
                  ],
                  [
                    "Client portal: Drake Portals",
                    "Not listed.",
                    "Yes, in an app on a mobile device.",
                    "Text only.",
                    <>It&apos;s off until the client turns it on. An emailed code is also offered. <Cite s={S.drakePortal} /></>,
                  ],
                  [
                    "Client delivery: SafeSend",
                    "Not listed.",
                    "Not listed.",
                    "Text only.",
                    <>The other choice is an emailed code. <Cite s={S.safeSend} /></>,
                  ],
                ]}
              />
              <H>If your software isn&apos;t in the table</H>
              <P>Ask the maker these four questions, and keep the answers with your security plan:</P>
              <List
                items={[
                  "Can I sign in with a FIDO2 security key?",
                  "Will a code app on my computer work, and is there a setup key I can type in?",
                  "Can the code come by phone call to a landline?",
                  "If I lose my second step in March, who resets it, and how long does it take?",
                ]}
              />
              <H>If the software insists on a mobile device</H>
              <P>
                The office can own one. A tablet kept in a locked drawer can run a code app without a phone plan. Google says its
                app works with no internet or mobile service. <Cite s={S.googleSecond} />{" "}Put a passcode on the tablet and add
                it to your list of devices. Check with the software maker first that a tablet is fine.
              </P>
            </>
          ),
        },
        {
          title: "Texts and calls on a flip phone",
          body: (
            <>
              <P>
                Texted codes aren&apos;t banned, but the FTC says they may not be reasonable for very sensitive information.{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70272, page 70277</Cite>{" "}
                <TextLink href="/blog/mfa-for-tax-preparers-which-logins#are-text-message-codes-allowed">What it said about texts</TextLink>. The rule doesn&apos;t mention codes read out over a
                landline. We&apos;d treat them the same way.
              </P>
              <P>
                A tax office holds Social Security numbers, so we&apos;d use a text or call only where nothing in the first section
                works. Phone numbers can be stolen, and anyone can be talked into reading a code aloud. If the code goes to an
                office landline, make sure it isn&apos;t left on a voicemail or forwarded to someone else.
              </P>
              <H>Microsoft 365 is ending its texts and calls</H>
              <P>
                Microsoft will stop sending these codes for work accounts on February 1, 2027. For Global Administrators, its name
                for the people with full control of the account, the date is July 1, 2027. If you set up the account yourself,
                you&apos;re probably one of them. <Cite s={[S.msTexts, G.microsoftTwoStep]} />
              </P>
              <P>
                After that date, someone whose only second step is a text or call has to set up a passkey before they can sign in.
                It can be on a security key or a Windows computer, so nobody needs a smartphone. <Cite s={S.msTexts} />{" "}Do it now, while nobody is waiting on a return. A larger office can arrange texts through another company, but for
                a small one a security key or a code app is simpler.
              </P>
            </>
          ),
        },
        {
          title: "Does an emailed code count?",
          body: (
            <>
              <P>
                The rule doesn&apos;t say. Its definition doesn&apos;t mention email, and we found no FTC statement that settles it.
                IRS Publication 1345 points both ways on the same page, in a passage about taxpayers who have an online account
                with a provider:
              </P>
              <List
                items={[
                  <>It lists “a second factor (email, phone or other secure authenticator).”</>,
                  <>
                    Then it says guidelines from NIST, the federal standards agency, “stipulate email shall not be used for
                    out-of-band authentication,” which means sending a code by a separate route. One reason it gives is that email
                    can be opened “using only a password.” <Cite s={G.irs1345}>Publication 1345, page 4</Cite>
                  </>,
                ]}
              />
              <P>
                NIST&apos;s own text says the same. <Cite s={G.nistPasswords} />{" "}Thomson Reuters stopped offering email as a
                standard second step on November 14, 2025. <Cite s={S.thomson} />{" "}If your office depends on emailed codes, ask
                an attorney whether they meet the rule.
              </P>
              <P>
                Our suggestion for you and your staff is to choose something else whenever the program allows it. If an emailed code
                is the only choice, put a security key on that email account. Never have the code for your email sent to that same
                email.
              </P>
            </>
          ),
        },
        {
          title: "Clients with no cell phone",
          body: (
            <>
              <P>
                The FTC says the rule requires a second step whenever anyone uses the system, “employee, customer or otherwise.” That
                includes a client signing in to your portal.{" "}
                <Cite s={G.ftcRulemaking}>Page 70290</Cite>{" "}A client who never signs in doesn&apos;t need one. So don&apos;t open
                a portal account for someone who can&apos;t use it. Offer paper.
              </P>
              <Numbered
                items={[
                  {
                    title: "Take the documents in by hand or by mail",
                    body: <p>Hand them to a person, not a box outside. Write down the date and who took them.</p>,
                  },
                  {
                    title: "Ask questions by phone",
                    body: <p>Call the number already in the file. If someone calls you to change an address or bank account, hang up and call that number.</p>,
                  },
                  {
                    title: "Go over the return together, or mail a copy to read",
                    body: <p>The client has to review the return before signing. <Cite s={G.irs1345}>Page 15</Cite></p>,
                  },
                  {
                    title: "Get Form 8879 signed in ink before you e-file",
                    body: (
                      <p>
                        The IRS lets the client return it “by hand delivery, U.S. mail, private delivery service, fax, email or an
                        Internet website.” A signature in ink that comes back by mail isn&apos;t treated as a remote electronic
                        signature. <Cite s={G.irs1345}>Pages 15 and 17</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Give the client a complete paper copy",
                    body: (
                      <p>
                        You have to give one, in a form that is “acceptable to both the taxpayer and the ERO,” meaning you, the
                        e-file provider. <Cite s={G.irs1345}>Page 20</Cite>
                      </p>
                    ),
                  },
                ]}
              />
              <CopyText title="Letter for a client who wants paper" text={CLIENT_LETTER} />
              <P>
                Paper files are covered by the rule too, so lock them up.{" "}
                <TextLink href="/blog/paper-tax-files-security">How to protect paper files</TextLink>.
              </P>
              <P>
                Don&apos;t sign in to the portal as the client, and don&apos;t put your own phone number on their account. The same goes
                for a son or daughter&apos;s number, unless the client asks for it. Whoever gets the code may be able to open the
                return. Federal tax privacy rules generally call for the client&apos;s written consent before you share return
                information with someone else. <Cite s={G.taxConsent} />
              </P>
            </>
          ),
        },
        {
          title: "Staff who won't use their own phone",
          body: (
            <>
              <P>
                The rule requires the second step. It doesn&apos;t require anyone to use a personal phone. The simplest answer is to
                buy keys and lend them out like office keys. Write down who has which one, and get them back on the
                person&apos;s last day.
              </P>
              <P>
                Don&apos;t solve it by sharing one login, or by sending everyone&apos;s codes to the owner&apos;s phone. Then nobody can
                work when the owner is out. If you do want staff to use their own phones, state law may have a say on who pays. Ask
                an employment attorney.
              </P>
              <Example title="A made-up office with one flip phone">
                <P>
                  This office is invented. The owner has a flip phone. Her one employee has a smartphone and doesn&apos;t want work on
                  it. They use Microsoft 365 for email, and Lacerte.
                </P>
                <List
                  items={[
                    "Email: each person gets two security keys. One stays on a key ring, and the spare is in the office safe.",
                    "Lacerte: each person turns on the phone call to the office landline, because Intuit starts with a text or call. Then each adds a passkey on their own computer and checks that it works with Lacerte.",
                    "IRS account: the owner chooses ID.me. She asks its help desk whether the fingerprint reader on her computer will work as the second step.",
                    "Clients: 14 older clients get the paper letter. The rest use the portal.",
                    "The lost-phone sheet is filled in and in the safe by January 8. Both people have tested their spare.",
                  ]}
                />
              </Example>
            </>
          ),
        },
        {
          title: "The lost-phone sheet",
          body: (
            <>
              <P>
                Fill this in before the season, print it, and keep it where staff can find it without a computer. Our estimate is 30
                minutes for a small office. It works for a lost key as well.
              </P>
              <CopyText title="Lost phone or key sheet" text={LOST_SHEET} />
              <P>Who can let you back in depends on the login:</P>
              <Named
                items={[
                  {
                    name: "Google",
                    body: <>Use a backup code. If you think the codes were stolen, make a new set, which cancels the old one. <Cite s={S.googleCodes} /></>,
                  },
                  {
                    name: "Drake Tax",
                    body: (
                      <>
                        The person who can sign in as ADMIN turns the second step off for that preparer, then on again. If the
                        administrator is the one locked out, Drake has an online recovery page. These steps
                        aren&apos;t for offices that use the Hub Data Sync sign-in. <Cite s={S.drakeReset} />
                      </>
                    ),
                  },
                  {
                    name: "Thomson Reuters",
                    body: (
                      <>
                        Use the recovery code you got when you set it up. You can only make a new one while you can still sign in, so
                        find it now. If you&apos;re already locked out, contact its support. <Cite s={S.thomsonCode} />
                      </>
                    ),
                  },
                  {
                    name: "A client's Drake portal",
                    body: <>You reset the client&apos;s password and remove the old second step. Their files stay put. <Cite s={S.drakePortal} /></>,
                  },
                ]}
              />
              <P>
                If the lost phone also held work email or client files, follow{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the first-day steps</TextLink> too.
              </P>
            </>
          ),
        },
        {
          title: "If nothing works with one program",
          body: (
            <P>
              The rule has one way out. Your Qualified Individual, the person in charge of your{" "}
              <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>, can approve in writing something “reasonably
              equivalent or more secure.” <Cite s={G.ftcParts}>314.4(c)(5)</Cite>{" "}Not owning a smartphone doesn&apos;t meet that
              test by itself. The approval has to rest on what protects the login instead.{" "}
              <TextLink href="/blog/mfa-for-tax-preparers-which-logins#what-a-written-exception-has-to-show">
                What a written exception has to show
              </TextLink>
              .
            </P>
          ),
        },
      ]}
    />
  );
}

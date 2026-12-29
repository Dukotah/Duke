import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import { FTC_OFFICES, HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, Example, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "why-your-business-needs-mfa";
export const metadata = guideMetadata(SLUG);

const S = {
  drake: { label: "Drake's setup steps", href: "https://kb.drakesoftware.com/kb/Drake-Tax/15895.htm" },
  intuit: {
    label: "Intuit's setup steps",
    href: "https://accountants.intuit.com/support/en-us/help-article/account-management/safeguarding-online-account-two-factor/L3IentZSm_US_en_US",
  },
  irsAccount: { label: "the IRS page on accounts", href: "https://www.irs.gov/help/creating-an-account-for-irsgov" },
  msTexts: {
    label: "Microsoft on the end of texts and calls",
    href: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement",
  },
  googleKey: { label: "Google on security keys", href: "https://support.google.com/accounts/answer/6103523?hl=en" },
  msPlans: {
    label: "Microsoft on security in each plan",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365b-security-overview",
  },
  msScanner: {
    label: "Microsoft on scanners that send email",
    href: "https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365",
  },
} as const satisfies Record<string, Source>;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 28, 2026"
      answer={
        <>
          Start with email, then your tax {HEALTH && "or practice "}software, then everything else that holds client {HEALTH && "or patient "}records.
          Turn it on in each program&apos;s security settings, set it up with each person at their desk, and give everyone a
          spare way in. Then sign out and back in to check that it asks.
        </>
      }
      lead="A second step means a password alone won't open the account. You also need something you have, like your phone or a small key. This guide gives the order to work in, where the settings are, and a made-up office's first two weeks."
      sources={[
        G.ftcParts, G.safeguardsWho, ...(HEALTH ? [G.hipaaTechnical] : []), G.cisaRansomware, G.irs4557,
        G.googleTwoStep, S.googleKey, G.microsoftTwoStep, S.msPlans, S.msTexts, S.msScanner, S.drake, S.intuit, S.irsAccount,
      ]}
      related={["mfa-for-tax-preparers-which-logins", "second-step-without-a-smartphone", "tax-office-password-rules", "first-day-lost-laptop-suspicious-login"]}
      next={{ title: "See which of your logins still need one" }}
      sections={[
        {
          title: "Is it required?",
          body: (
            <>
              <P>
                For {FTC_OFFICES}{" "}offices, yes. The FTC Safeguards Rule says to “implement multi-factor authentication for any
                individual accessing any information system.” The person in charge of security can approve something equal or
                stronger instead, but only in writing. <Cite s={G.ftcParts}>16 CFR 314.4(c)(5)</Cite>{" "}The IRS says it&apos;s
                “required for all companies regardless of size.” <Cite s={G.irs4557}>Publication 4557, page 13</Cite>
              </P>
              {HEALTH && <P>
                For health offices, the HIPAA Security Rule doesn&apos;t name it. It says to confirm that people are who they claim to
                be, and leaves the method to you. <Cite s={G.hipaaTechnical}>164.312(d)</Cite>{" "}We recommend a second step.
              </P>}
              <P>
                You may see it called MFA, two-factor, 2FA or 2-Step Verification. Two passwords don&apos;t count. It has to be two
                different kinds of proof. <Cite s={G.safeguardsWho}>16 CFR 314.2(k)</Cite>
              </P>
              <P>
                For a tax office, <TextLink href="/blog/mfa-for-tax-preparers-which-logins">which of your logins need one</TextLink>{" "}
                goes through 12 of them, the exception, and whether you can turn the code off.
              </P>
            </>
          ),
        },
        {
          title: "Which accounts to do first",
          body: (
            <>
              <P>The rule doesn&apos;t set an order. This is the one we suggest.</P>
              <Numbered
                items={[
                  { title: "Email", body: <p>Someone in your email can reset the password on almost everything else.</p> },
                  { title: "The password manager, if you use one", body: <p>It opens every other door.</p> },
                  {
                    title: HEALTH ? "Tax or practice software" : "Tax software",
                    body: (
                      <p>
                        Do every user, last year&apos;s program if you still open it, and the client {HEALTH && "or patient "}portal that goes with it.
                      </p>
                    ),
                  },
                  {
                    title: "Your IRS account, if you prepare returns",
                    body: (
                      <p>
                        You sign in to the IRS through Login.gov or ID.me. Both make you set up a second step when you open the
                        account. <Cite s={S.irsAccount} />{" "}Check which kind you chose, and that it isn&apos;t tied to an old phone. Each
                        person needs their own account.
                      </p>
                    ),
                  },
                  { title: "Cloud storage and backup", body: <p>Include the account that can delete the backups.</p> },
                  { title: "Remote access", body: <p>Anything that lets you use an office computer from somewhere else. Your IT person&apos;s way in counts too.</p> },
                  { title: "Bank, payroll and your web address", body: <p>Whoever controls your web address can take over its email.</p> },
                ]}
              />
            </>
          ),
        },
        {
          title: "Which kind to pick",
          body: (
            <>
              <P>Any second step beats none. If you have a choice, go from the top.</P>
              <Named
                items={[
                  {
                    name: "A passkey or security key",
                    body: (
                      <>
                        You touch a small key, or use your fingerprint, face or PIN on a device you&apos;ve set up. It won&apos;t work on
                        a fake login page. CISA, the federal cybersecurity agency, recommends this kind, above all for email.{" "}
                        <Cite s={G.cisaRansomware} />
                      </>
                    ),
                  },
                  { name: "An app on your phone", body: "It shows a code or asks you to approve the login. If it shows codes, it works without a phone signal." },
                  {
                    name: "A text message",
                    body: (
                      <>
                        Easy to start with, and the weakest of the three, because phone numbers can be stolen. Use it if it&apos;s
                        all a program offers.
                      </>
                    ),
                  },
                ]}
              />
              <P>
                Don&apos;t choose texts for Microsoft 365. Microsoft will stop sending its own texts and calls for work accounts on
                February 1, 2027, and on July 1, 2027 for Global Administrators, the people with full control of the account.
                After that, someone with no other second step has to set up a passkey before they can sign in.{" "}
                <Cite s={S.msTexts} />
              </P>
              <P>
                If someone has a flip phone or no phone, a security key works well. Check that each program accepts one before you buy.
                {linkIsUp("/blog/second-step-without-a-smartphone") && (
                  <>
                    {" "}
                    <TextLink href="/blog/second-step-without-a-smartphone">How to do it without a smartphone</TextLink>{" "}
                    has a table of what each login accepts.
                  </>
                )}
              </P>
            </>
          ),
        },
        {
          title: "Where the setting is",
          body: (
            <>
              <H>Google Workspace</H>
              <P>
                In the Admin console, go to Security, then Authentication, then 2-step verification. Tick the box that allows it,
                and leave enforcement off for now. Give people a date and help them set it up. Then come back and turn enforcement
                on. Until you do, it&apos;s only a choice. <Cite s={G.googleTwoStep} />
              </P>
              <P>
                On the same page, Google lets you give new people a grace period of a day to six months. During it they can sign in
                with only a password, so keep it short or skip it. <Cite s={G.googleTwoStep} />
              </P>
              <H>Microsoft 365</H>
              <P>
                In the Microsoft Entra admin center, go to Entra ID, then Overview, then Properties, and choose Manage security
                defaults. Set it to Enabled and save. Accounts opened since October 22, 2019 may have it on already. It makes everyone register, and Microsoft
                then decides when to ask for the second step. Administrators are asked every time. <Cite s={G.microsoftTwoStep} />
              </P>
              <P>
                On Business Premium, ask whoever set up the account before you touch this. That plan can use its own sign-in rules,
                called Conditional Access, in place of security defaults. <Cite s={S.msPlans} />
              </P>
              <P>
                Security defaults also block older mail programs that can&apos;t do a second step.{" "}
                <Cite s={G.microsoftTwoStep} />{" "}An office scanner that emails documents may need a new setup, so test it the same
                day. <Cite s={S.msScanner} />
              </P>
              <H>Tax software and the IRS</H>
              <Table
                caption="Where the second step is in tax software and IRS accounts"
                head={["Login", "Where to look", "Watch for"]}
                body={[
                  [
                    "Drake Tax",
                    <>Setup, then Preparers and Users, then edit the user. It&apos;s on by default since Drake Tax 2021, so look for anyone it was turned off for. <Cite s={S.drake} /></>,
                    "Drake says you need a mobile device with a camera. A lost phone has to be reset by the main administrator.",
                  ],
                  [
                    "Lacerte and ProSeries",
                    <>In the Intuit account, under Sign in &amp; Security, then Two-step verification. <Cite s={S.intuit} /></>,
                    "You start with a text or call. After that you can switch to an app.",
                  ],
                  [
                    "IRS account",
                    <>In your Login.gov or ID.me account, not on IRS.gov. <Cite s={S.irsAccount} /></>,
                    "Add a second method now, so a new phone doesn't lock you out in March.",
                  ],
                ]}
              />
              <H>Everything else</H>
              <P>
                Look under Settings, then Security or Account. If you can&apos;t find it, ask the company. If it has no second step at
                all, write that down and ask yourself whether the program should hold private information.
              </P>
            </>
          ),
        },
        {
          title: "A plan for the first two weeks",
          body: (
            <>
              <P>
                Turning it on for a whole office in one morning can lock people out. Spread it over two weeks, and avoid a filing
                deadline. Google says you may have to wait 7 days before a new security key works at sign-in, so leave time for
                that. <Cite s={S.googleKey} />
              </P>
              <Example title="A made-up office of four">
                <P>
                  This office is invented. It has an owner, two preparers and a front desk person who uses a flip phone. It runs
                  Google Workspace and Drake Tax. The times are our estimate, about three hours of the owner&apos;s time in all.
                </P>
                <Table
                  caption="A made-up office's first two weeks with a second step"
                  head={["Day", "What they did", "Time"]}
                  body={[
                    ["Monday", "Listed every login and who uses it. Ordered security keys, two for each person. Told everyone the date.", "45 minutes"],
                    ["Wednesday", "The owner set up her own email first, with a spare key. She made a second person an administrator.", "30 minutes"],
                    ["Thursday", "Sat with each person in turn. Email first, then the password manager. Printed backup codes and locked them in the file cabinet.", "1 hour"],
                    ["Friday", "Checked tax software, portal, storage, backup and remote access. The front desk person doesn't use the tax software, so her key was enough.", "30 minutes"],
                    ["Friday, a week later", "The new keys had passed the 7-day wait. Turned enforcement on in Google. Everyone signed out and back in. Tested the scanner. Wrote the list and the date.", "20 minutes"],
                  ]}
                />
              </Example>
              <H>Three habits to teach at the same time</H>
              <List
                items={[
                  "Never read a code to anyone who calls or texts, whoever they say they are.",
                  "If your phone asks you to approve a login you didn't start, say no and change that password.",
                  "Tell the office the same day if you lose your phone or key.",
                ]}
              />
              <P>
                Hiring for the season? <TextLink href="/blog/seasonal-staff-logins-tax-season">Set up seasonal logins</TextLink>{" "}
                the same way, before the first day.
              </P>
            </>
          ),
        },
        {
          title: "If someone loses their phone or key",
          body: (
            <>
              <P>
                Plan for this on the day you set it up. Many services give you backup codes to print. Lock them away from the
                computer. Have a second person who can manage each account, so that one lost phone doesn&apos;t lock out the whole
                office.
              </P>
              <P>
                If a phone goes missing, lock or erase it from another device. Remove it from each account, sign that account out
                everywhere and change the password.
                {linkIsUp("/blog/first-day-lost-laptop-suspicious-login") && (
                  <>
                    {" "}Then follow <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the first-day steps</TextLink>.
                  </>
                )}
                {linkIsUp("/blog/second-step-without-a-smartphone") && (
                  <>
                    {" "}There&apos;s a{" "}
                    <TextLink href="/blog/second-step-without-a-smartphone#the-lost-phone-sheet">lost phone or key sheet</TextLink>{" "}
                    you can copy and fill in.
                  </>
                )}
              </P>
            </>
          ),
        },
        {
          title: "Save the proof",
          body: (
            <P>
              Keep a dated list of each program, who uses it and whether the second step is on. A screenshot of the setting is
              good. Never save a code, a password or a backup code with it. There&apos;s a{" "}
              <TextLink href="/blog/mfa-for-tax-preparers-which-logins#a-worksheet-to-fill-in">worksheet to copy</TextLink>{" "}
              for tax offices.
            </P>
          ),
        },
      ]}
    />
  );
}

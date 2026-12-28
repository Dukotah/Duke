import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "microsoft-code-email-scam";
export const metadata = guideMetadata(SLUG);

const S = {
  fbiAlert: { label: "FBI alert, May 21, 2026", href: "https://www.ic3.gov/PSA/2026/PSA260521" },
  msCampaign: {
    label: "Microsoft's April 2026 report on the scam",
    href: "https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/",
  },
  msKit: {
    label: "Microsoft's September 2026 report on the scam",
    href: "https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/",
  },
  signOut: {
    label: "Microsoft on resetting, signing out and blocking a user",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1",
  },
  support: {
    label: "Microsoft on getting support",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/get-help-support",
  },
  methods: {
    label: "Microsoft on managing a user's sign-in methods",
    href: "https://learn.microsoft.com/en-us/entra/identity/authentication/howto-mfa-userdevicesettings",
  },
  devices: {
    label: "Microsoft on connected devices",
    href: "https://support.microsoft.com/en-us/accounts-billing/work-school/manage-your-work-or-school-account-connected-devices-from-the-devices-page",
  },
  logs: {
    label: "Microsoft on how long records are kept",
    href: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention",
  },
  plans: {
    label: "Microsoft on security in each business plan",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365b-security-overview",
  },
  myPlan: {
    label: "Microsoft on finding your plan",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/admin-overview/what-subscription-do-i-have",
  },
  licenses: {
    label: "Microsoft on Entra licenses",
    href: "https://learn.microsoft.com/en-us/entra/fundamentals/licensing",
  },
  setup: {
    label: "Microsoft on security defaults and Conditional Access",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/set-up-multi-factor-authentication",
  },
  managed: {
    label: "Microsoft on the policies it adds",
    href: "https://learn.microsoft.com/en-us/entra/identity/conditional-access/managed-policies",
  },
  block: {
    label: "Microsoft's steps to block device code flow",
    href: "https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-authentication-flows",
  },
  flows: {
    label: "Microsoft on device code flow",
    href: "https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-authentication-flows",
  },
  personal: {
    label: "Microsoft on signing out of a personal account everywhere",
    href: "https://support.microsoft.com/en-us/accounts-billing/manage/how-to-sign-out-of-your-microsoft-account-everywhere",
  },
} as const satisfies Record<string, Source>;

const STAFF = `CODES AND MICROSOFT SIGN-IN

Never enter a code on a Microsoft page because an email, text, call, chat or document told you to. This is true even when the page is really Microsoft's.

A code is fine in two cases:
1. You are signing in yourself, and it is your usual second-step code. You did not get to the sign-in page from a message. Type it on that sign-in page and never read it to anyone.
2. You are setting up an office device yourself, right now, and the code is on that device's own screen.

If you already entered one, call [name] at [phone number] right away. Don't email. You won't be in trouble for telling us.`;

const ASK = `Please check these for our Microsoft 365 account and tell me the answer to each in writing:

1. Which plan do we have?
2. Are security defaults on, or do we use Conditional Access?
3. Is device code flow blocked for every user right now? If a policy does it, is that policy set to On, and not Report-only?
4. Which users or devices are left out of the block, and why?
5. Do the sign-in records show anyone using device code flow? If so, who and when?`;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 28, 2026"
      answer={
        <>
          No. Don&apos;t enter a code that an email, a caller or a web page gave you, even if the Microsoft page is real. The code
          can sign a thief in to your account, and your second login step won&apos;t stop it. The usual code you get when you sign
          in yourself is different. If you already entered one from a message, start with the steps below.
        </>
      }
      lead="For small tax offices that use Microsoft 365 for email or files. It covers what to do if someone typed the code, and which Microsoft plans have a setting that blocks this."
      sources={[
        S.fbiAlert, S.msCampaign, S.msKit, S.signOut, G.microsoftHacked, S.support, S.methods, S.devices, S.logs,
        G.microsoftTwoStep, S.plans, S.myPlan, S.licenses, S.setup, S.managed, S.block, S.flows, S.personal,
        G.irs1345, G.safeguardsWho, G.ftcParts, G.fbi,
      ]}
      related={[
        "first-day-lost-laptop-suspicious-login",
        "tax-office-data-breach-who-to-tell",
        "why-your-business-needs-mfa",
        "wisp-training-small-tax-office",
      ]}
      next={{ title: "See what else could let someone into your office's accounts" }}
      sections={[
        {
          title: "Already typed the code? Do this now",
          body: (
            <>
              <P>
                Changing the password isn&apos;t enough. The thief may be signed in already, so you also have to sign the account
                out everywhere. You need the person who manages your Microsoft 365 account, called the administrator. If you have an
                IT person, call them first.
              </P>
              <Numbered
                items={[
                  {
                    title: "Tell the administrator by phone",
                    body: (
                      <p>
                        Don&apos;t use the email account, because the thief may be reading it. Write down when the code was entered.
                        Keep the message, and don&apos;t open its link again.
                      </p>
                    ),
                  },
                  {
                    title: "Reset, sign out and block the account",
                    body: (
                      <>
                        <p>
                          On a computer that wasn&apos;t used to open the message, the administrator opens the Microsoft 365 admin center and goes to Users, then
                          Active users. Do these in order:
                        </p>
                        <List
                          items={[
                            "Select the person's name, then Reset password. Give them the new one in person or by phone.",
                            "Select the name again. On the Account tab, choose Sign out of all sessions.",
                            "Select the name, then Block sign-in, and save.",
                          ]}
                        />
                        <p>
                          Signing out can take up to an hour. The block can take up to 24 hours, so don&apos;t skip the first two.{" "}
                          <Cite s={S.signOut} />
                        </p>
                        <p>
                          If the account belongs to your only administrator, don&apos;t block it, or you could lock yourself out. Do
                          the first two steps, then call your IT person or{" "}
                          <TextLink href={S.support.href}>Microsoft support</TextLink>. If you bought Microsoft 365 through another
                          company, call that company.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Save the sign-in records",
                    body: (
                      <p>
                        In the Microsoft Entra admin center, go to Entra ID, then Monitoring &amp; health, then Sign-in logs. Save or
                        take pictures of the entries for this account. The free level of Entra, which comes with Business Basic and
                        Business Standard, keeps them for only seven days. It starts keeping them the first time someone opens Entra, so an empty list
                        doesn&apos;t prove that nothing happened. <Cite s={[S.logs, S.plans]} />
                      </p>
                    ),
                  },
                  {
                    title: "Look for what the thief left behind",
                    body: (
                      <>
                        <p>
                          Microsoft has seen thieves add their own device within 10 minutes, and email rules hours later.{" "}
                          <Cite s={S.msCampaign} />{" "}Take a picture of anything strange, then remove it. Check for:
                        </p>
                        <List
                          items={[
                            "Email rules that forward, move or delete messages. Some can be hidden from the normal list, so ask your IT person to check for those too.",
                            "Forwarding to an address you don't know.",
                            "A phone or sign-in app you don't recognize.",
                            "A device you don't recognize. Disable it before the account is unblocked, or the thief's device may still get in. The user can't undo this, so be sure it isn't one of yours.",
                            "App passwords, if you use them. Resetting the main password doesn't cancel them.",
                            "Connected apps nobody chose, or administrator rights this person shouldn't have.",
                            "Sent or deleted messages the person didn't write.",
                          ]}
                        />
                        <p>
                          <Cite s={[G.microsoftHacked, S.devices, S.methods, S.msKit]} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Find out what was in the account",
                    body: (
                      <p>
                        The FBI says a thief with this access can open Outlook, Teams and OneDrive. <Cite s={S.fbiAlert} />{" "}List the
                        client files and emails the account could open. Include shared folders.
                      </p>
                    ),
                  },
                  {
                    title: "Call your insurer and an attorney the same day",
                    body: (
                      <>
                        <p>Ask the attorney which notices you owe. Two federal requirements make this urgent:</p>
                        <List
                          items={[
                            <>
                              If you e-file individual returns, you must tell the IRS no later than the next business day after you
                              confirm the incident. <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
                            </>,
                            <>
                              If someone got into unencrypted client information, the FTC rule presumes they took it unless you have
                              reliable evidence that they didn&apos;t. <Cite s={G.safeguardsWho}>16 CFR 314.2(m)</Cite>{" "}If it
                              involves at least 500 people, you must tell the FTC as soon as possible, and within 30 days of the day anyone in your office
                              first knew.{" "}
                              <Cite s={G.ftcParts}>314.4(j)</Cite>
                            </>,
                          ]}
                        />
                        <p>
                          State laws are separate.{" "}
                          <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who to tell, and by when</TextLink>{" "}has the
                          full list.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Unblock the account last",
                    body: (
                      <p>
                        Wait until the checks above are done. Set another new password and make sure the second step goes to the
                        right phone. If the thief sent messages, call the people who got them. You can also{" "}
                        <TextLink href={G.fbi.href}>report the scam to the FBI</TextLink>.
                      </p>
                    ),
                  },
                ]}
              />
              <H>If you didn&apos;t finish</H>
              <P>
                If you opened the message but never entered the code, that code didn&apos;t let anyone in. Close the page. If you typed
                your password on any page the message opened, change it. If you opened or downloaded a file, tell your IT person. If
                you entered the code and aren&apos;t sure whether you pressed Continue, follow all the steps above.
              </P>
            </>
          ),
        },
        {
          title: "How a real Microsoft page can let a thief in",
          body: (
            <>
              <P>
                Microsoft lets you sign in a TV or printer by typing a short code on your computer. Microsoft calls this device code
                flow. In the scam, the thief starts a sign-in on their own device and sends you the code. When you enter it on
                Microsoft&apos;s page and continue, you sign in the thief&apos;s device. <Cite s={[S.msCampaign, S.fbiAlert]} />
              </P>
              <P>
                That&apos;s why checking the web address doesn&apos;t help here. The thief doesn&apos;t need your password, and you
                complete the second step for them. If you&apos;re already signed in, you may not be asked for either one.{" "}
                <Cite s={S.msCampaign} />
              </P>
              <P>
                The messages can look like a shared file, an invoice, a document to sign, a voicemail, an electronic fax or a password
                that&apos;s about to expire. <Cite s={[S.msCampaign, S.msKit]} />{" "}The code may be in the email, or it may show up on
                a page after you click.
              </P>
              <Table
                caption="Which sign-in codes are normal in Microsoft 365, and which one is the scam"
                head={["What you see", "Is it normal?", "What to do"]}
                body={[
                  [
                    "Your office TV, printer or conference phone shows a code while you set it up",
                    "Yes, if you started the setup.",
                    "Enter it only if you're standing at the device and the code is on its screen.",
                  ],
                  [
                    "You sign in, and the screen shows a number to type into your Authenticator app",
                    "Yes, if you just started signing in.",
                    "Type it in the app. If you weren't signing in, deny the request and tell the office.",
                  ],
                  [
                    "You sign in, and your phone gets a text with a code or your app shows one",
                    "Yes, if you just started signing in and didn't get there from a message.",
                    "Type it on that sign-in page. Never read it or send it to anyone.",
                  ],
                  [
                    "An email, caller, chat or web page gives you a code and tells you to enter it at Microsoft",
                    "No. Treat it as the scam.",
                    "Stop. Don't enter it. If it seems to come from someone you know, call them at a number you already have.",
                  ],
                ]}
              />
              <Example title="A made-up office gets the email">
                <P>
                  This office is invented. In March, a preparer gets an email that says a client shared a K-1. The link opens a page
                  with a code and a button that says to verify at Microsoft. The Microsoft page is real.
                </P>
                <P>
                  She isn&apos;t setting up a device, so she stops. She calls the client at the number in the file. The client
                  didn&apos;t send anything. She tells the owner, who warns the rest of the office by phone.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "Which Microsoft 365 plans can block it",
          body: (
            <>
              <P>
                Business Basic, Standard and Premium all can. The cheaper ones do it with security defaults, a free on or off switch. Business Premium
                can also use Conditional Access, which lets you make exceptions. To see your plan, open the Microsoft 365 admin center
                and look under Billing, then Your products. <Cite s={S.myPlan} />
              </P>
              <Table
                caption="The setting that blocks device code sign-ins in each Microsoft plan, as of December 28, 2026"
                head={["Your plan", "What can block it", "What to do"]}
                body={[
                  [
                    "Microsoft 365 Business Basic or Business Standard",
                    <>Security defaults, at no extra cost. Conditional Access isn&apos;t included. <Cite s={S.plans} /></>,
                    "Check that security defaults are on, and confirm that they block device codes in your account. Steps are below.",
                  ],
                  [
                    "Microsoft 365 Business Premium",
                    <>Security defaults or Conditional Access. You can&apos;t have both on at once. <Cite s={[S.plans, S.setup]} /></>,
                    "Find out which one you use. If it's Conditional Access, check for a policy that blocks device code flow.",
                  ],
                  [
                    "Microsoft 365 E3, E5, F1 or F3",
                    <>The same two choices as Business Premium. <Cite s={S.licenses} /></>,
                    "Ask your IT person to check the policy.",
                  ],
                  [
                    "Business Basic or Standard, plus Microsoft Entra ID P1 bought separately",
                    <>The same two choices as Business Premium. <Cite s={S.licenses} /></>,
                    "Worth asking about only if you need an exception for a device.",
                  ],
                  [
                    "A personal Microsoft account, such as a free Outlook.com address",
                    "We didn't find a Microsoft page that offers a block for these accounts.",
                    <>
                      Rely on the rule about codes. If you entered one, change the password and use Sign out everywhere, which can
                      take up to 24 hours. <Cite s={S.personal} />
                    </>,
                  ],
                ]}
              />
              <P>
                The FBI&apos;s alert recommends blocking this with a Conditional Access policy. <Cite s={S.fbiAlert} />{" "}It
                doesn&apos;t mention security defaults. Microsoft&apos;s own page says that with security defaults on, sign-ins that
                use device code flow “are blocked.” <Cite s={G.microsoftTwoStep} />{" "}So you don&apos;t have to buy a bigger plan just
                for this.
              </P>
            </>
          ),
        },
        {
          title: "How to turn on the block with Basic or Standard",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Open the setting",
                    body: (
                      <p>
                        Sign in to the Microsoft Entra admin center as an administrator. Go to Entra ID, then Overview, then
                        Properties. At the bottom, it says whether your organization is protected by security defaults.{" "}
                        <Cite s={[G.microsoftTwoStep, S.setup]} />
                      </p>
                    ),
                  },
                  {
                    title: "Before you turn it on, check what will change",
                    body: (
                      <p>
                        Everyone will have to register for a second step. Older mail programs stop working, and so can a scanner that
                        sends email. A device that signs in with a code won&apos;t be able to. <Cite s={G.microsoftTwoStep} />{" "}
                        <TextLink href="/blog/why-your-business-needs-mfa">Our guide to adding a second step</TextLink>{" "}helps you
                        plan it.
                      </p>
                    ),
                  },
                  {
                    title: "Turn it on",
                    body: (
                      <p>
                        Choose Manage security defaults, set it to Enabled, and save. If the page says you&apos;re using Conditional
                        Access, stop and use the next section.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If yours was already on, there&apos;s one thing to confirm. Microsoft says all new accounts block device codes as part
                of security defaults starting July 1, 2026. <Cite s={G.microsoftTwoStep} />{" "}The page doesn&apos;t say when the block
                reached offices that turned security defaults on before then. Ask Microsoft support or your IT person to confirm it
                for your account. Don&apos;t turn security defaults off to test it.
              </P>
            </>
          ),
        },
        {
          title: "How to turn on the block with Business Premium",
          body: (
            <>
              <P>
                If security defaults are on, you can leave them on. If you use Conditional Access, have someone who knows it make
                this change. A mistake can lock everyone out, including you.
              </P>
              <Numbered
                items={[
                  {
                    title: "Look for a policy Microsoft already added",
                    body: (
                      <p>
                        In the Entra admin center, go to Entra ID, then Conditional Access, then Policies. Look for one about blocking
                        device code flow with Microsoft in the Created by column. <Cite s={S.managed} />
                      </p>
                    ),
                  },
                  {
                    title: "Check that it says On",
                    body: (
                      <p>
                        Report-only means it records sign-ins but doesn&apos;t block them. Off means it does nothing. Microsoft adds its
                        policies in Report-only and says it turns them on after at least 30 days, unless you set them to Off. You can
                        turn yours on sooner. <Cite s={S.managed} />
                      </p>
                    ),
                  },
                  {
                    title: "If there isn't one, create it",
                    body: (
                      <p>
                        Follow <TextLink href={S.block.href}>Microsoft&apos;s steps</TextLink>. In short, the policy covers all users
                        and all resources. Under Conditions, then Authentication flows, choose Device code flow. Under Grant, choose
                        Block access. Leave out your emergency administrator account, so you still have a way in.
                      </p>
                    ),
                  },
                  {
                    title: "Start your own policy in Report-only, then switch it to On",
                    body: (
                      <p>
                        Use Report-only to see whether anything in your office still signs in this way, such as a conference phone.
                        Put a date on your calendar to switch it to On. A device that signed in with a code before may be signed out.{" "}
                        <Cite s={[S.block, S.flows]} />
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                Don&apos;t turn off security defaults only to make this policy. Conditional Access replaces them, so your second-step
                rules would have to be built again too. <Cite s={S.setup} />
              </P>
            </>
          ),
        },
        {
          title: "What to send your IT person",
          body: (
            <>
              <P>If someone else manages Microsoft 365 for you, send them this and keep the answer with your security records.</P>
              <CopyText title="Questions about code sign-ins" text={ASK} />
            </>
          ),
        },
        {
          title: "What to tell staff",
          body: (
            <>
              <P>
                The block covers only this trick, and only in Microsoft 365 accounts you manage. Teach the rule about codes as well.
                The FTC rule asks for security training that&apos;s updated as your risks change.{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(e)(1)</Cite>{" "}Read this aloud at your next meeting, and add it to your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>.
              </P>
              <CopyText title="Staff rule for sign-in codes" text={STAFF} />
            </>
          ),
        },
      ]}
    />
  );
}

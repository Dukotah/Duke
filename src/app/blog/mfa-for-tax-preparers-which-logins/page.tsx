import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "mfa-for-tax-preparers-which-logins";
export const metadata = guideMetadata(SLUG);

const S = {
  irsRelease: {
    label: "IRS news release IR-2024-201",
    href: "https://www.irs.gov/newsroom/multi-factor-authentication-key-protection-to-tax-professionals-security-arsenal-now-required",
  },
  drake: { label: "Drake Software's page on the second step", href: "https://kb.drakesoftware.com/kb/Drake-Tax/18589.htm" },
  drakeSetup: { label: "Drake's setup steps", href: "https://kb.drakesoftware.com/kb/Drake-Tax/15895.htm" },
  drakeTimeout: { label: "Drake on time-outs", href: "https://kb.drakesoftware.com/kb/Drake-Tax/14304.htm" },
  intuit: {
    label: "Intuit on the second step",
    href: "https://accountants.intuit.com/support/en-us/help-article/account-management/safeguarding-online-account-two-factor/L3IentZSm_US_en_US",
  },
  lacerte: {
    label: "Intuit on what's new in Lacerte",
    href: "https://accountants.intuit.com/support/en-us/help-article/taxation/new-lacerte/L8R0nWT0b_US_en_US",
  },
  msTexts: {
    label: "Microsoft on the end of texts and calls",
    href: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sms-voice-retirement",
  },
  windowsHello: {
    label: "Microsoft on Windows Hello",
    href: "https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/",
  },
  windowsPin: {
    label: "Microsoft's Windows Hello questions",
    href: "https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/faq",
  },
} as const satisfies Record<string, Source>;

const LOGINS = [
  "Email",
  "Tax software",
  "Client portal",
  "Cloud storage",
  "Backup",
  "Remote access",
  "Office computers",
  "Phones and tablets",
  "Password manager",
  "IRS accounts",
  "Payroll or bookkeeping",
  "Web address (domain) account",
];

const WORKSHEET = [
  "Login worksheet for [firm name]",
  "Filled in by [name] on [date]",
  "",
  ...LOGINS.map(
    (l, i) =>
      `${i + 1}. ${l}: [product name]. Reaches client information: [yes, no or not sure]. Used by: [names]. Second step: [on for everyone, on for some, or off]. Kind: [key, passkey, app, text or other]. Checked: [date]`,
  ),
  "",
  "Anything else that holds client information or connects to something that does: [list]",
  "Still to fix: [login], by [name], before [date]",
].join("\n");

const PLAN_LINE = `Everyone who signs in to a system that holds client information, or that connects to one, proves who they are in at least two different ways, such as a password and a security key. This applies in the office and away from it. It covers staff, seasonal help, our IT person and clients who use our portal. [Name], our Qualified Individual, keeps the list of logins and checks it every [number] months. Any exception is approved in writing by our Qualified Individual before it is used, and is kept with this plan.`;

const APPROVAL = `Approval of a different access control
16 CFR 314.4(c)(5)

Firm: [firm name]
System: [program or device, and where it is]
Client information it holds or can reach: [describe]
Who uses it: [names]

Why a second step can't be used here: [what you tried, what the maker told you, and the date]

What we use instead:
1. [control]
2. [control]
3. [control]

Why this protects the system at least as well as a second step:
If someone steals the password, they still can't get in because [reason].
If someone tries from outside the office, they are stopped by [reason].
If someone sits down at the computer, they are stopped by [reason].

How we tested it, and the result: [what you did, who did it, date]

This approval ends on [date], or sooner if the system, the people using it or the controls change.

I am the Qualified Individual for [firm name]. I reviewed the controls above and approve their use for this system only.

Name: [name]
Signature: ____________________
Date: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      answer={
        <>
          Every login that reaches client information, or connects to something that does. That includes email, cloud storage and
          the client portal as well as your tax software. The one exception is for a control at least as strong, approved in
          writing by the person who runs your security plan.
        </>
      }
      lead="This is for small offices that prepare tax returns for pay. It has a worksheet for 12 common logins, and wording for the written exception if you truly need one."
      sources={[
        G.ftcParts, G.safeguardsWho, G.ftcExempt, G.ftcRulemaking, G.irs4557, G.irsTemplate, S.irsRelease,
        G.nistPasswords, G.cisaRansomware, S.drake, S.drakeSetup, S.drakeTimeout, S.intuit, S.lacerte, S.msTexts,
        S.windowsHello, S.windowsPin,
      ]}
      related={[
        "why-your-business-needs-mfa",
        "second-step-without-a-smartphone",
        "does-tax-software-cover-your-wisp",
        "tax-office-password-rules",
        "portal-second-step-for-clients",
      ]}
      next={{ title: "See which of your logins still need a second step" }}
      sections={[
        {
          title: "What the rule says",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers tax preparers. It says to “implement multi-factor authentication for any individual
                accessing any information system, unless your Qualified Individual has approved in writing the use of reasonably
                equivalent or more secure access controls.” <Cite s={G.ftcParts}>16 CFR 314.4(c)(5)</Cite>
              </P>
              <P>Three terms in that sentence decide which logins count.</P>
              <Named
                items={[
                  {
                    name: "Multi-factor authentication (MFA, or a second step)",
                    body: (
                      <>
                        At least two different kinds of proof: something you know, such as a password; something you have, such as
                        a security key or your phone; or something you are, such as a fingerprint. A password plus a security
                        question is one kind used twice, so it doesn&apos;t count. <Cite s={G.safeguardsWho}>314.2(k)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Information system",
                    body: (
                      <>
                        Electronic systems “containing customer information or connected to a system containing customer
                        information.” A program can count even if no client files are kept in it.{" "}
                        <Cite s={G.safeguardsWho}>314.2(j)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Any individual",
                    body: (
                      <>
                        Everyone who signs in: you, staff, seasonal help and your IT person. The FTC says it includes customers
                        too, so clients who sign in to your portal need a second step.{" "}
                        <Cite s={G.ftcRulemaking}>86 FR 70272, page 70290</Cite>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                The Qualified Individual is the person in charge of your written security plan, or WISP. In a one-person office
                that&apos;s often you. <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "The 12 logins to check",
          body: (
            <>
              <P>
                The middle column is our reading of the rule for a typical small office. Yours may differ, so go by what each
                account can open.
              </P>
              <Table
                caption="Twelve logins in a tax office and whether each reaches client information"
                head={["Login", "Reaches client information?", "What to check"]}
                body={[
                  ["1. Email", "Yes. Clients send documents and questions there.", "Every mailbox, including shared ones like info@. Check that old mail programs can't get in with only a password."],
                  ["2. Tax software", "Yes.", "Every user, including the administrator. If you still open last year's version, check that too."],
                  ["3. Client portal", "Yes.", "Your side and the client's side. They are often two settings."],
                  ["4. Cloud storage", "Yes, if any client file is in it.", "Personal accounts that staff have used for work files, as well as the office account."],
                  ["5. Backup", "Yes, if client files are in the backup.", "The website where backups can be opened or deleted."],
                  ["6. Remote access", "Yes. It opens an office computer from outside.", "Your IT person's connection as well as your own. Remove any tool nobody uses."],
                  ["7. Office computers", "Yes, if files or saved logins are on them.", "How each person unlocks the computer. See the section on opening a client PDF."],
                  ["8. Phones and tablets", "Yes, if work email or files are on them.", "A screen lock on the phone, and a second step on each work account it opens."],
                  ["9. Password manager", "Yes, in effect. It opens the accounts above.", "The main login, for every person."],
                  ["10. IRS accounts", "Yes, if you use them to see client records.", "The IRS runs this sign-in. Choose the strongest second step it offers, and give each person their own account."],
                  ["11. Payroll or bookkeeping", "Yes, if it holds a client's personal tax or money details. Your own books can count too, if they show who your clients are or what they paid.", "The program itself, and any bank or payment login tied to it."],
                  ["12. Web address (domain) account", "Usually not directly, so the rule may not reach it.", "Turn it on anyway. That's our suggestion. Whoever controls your web address can redirect your email."],
                ]}
              />
              <P>
                Then look for anything else connected to those systems: the router, a shared office drive, a scanner that saves to
                a folder, or an internet phone system. The FTC kept connected systems in the rule because thieves use a weak one to
                reach the one that holds the files. <Cite s={G.ftcRulemaking}>Page 70277</Cite>
              </P>
              <P>
                To turn a second step on, use <TextLink href="/blog/why-your-business-needs-mfa">our setup guide</TextLink>, or{" "}
                <TextLink href="/tools/fix-my-setup">pick your programs and get the steps</TextLink>. Start
                with email, because it can often be used to reset your other passwords. If someone has no smartphone, there are{" "}
                <TextLink href="/blog/second-step-without-a-smartphone">other ways to do it</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "A worksheet to fill in",
          body: (
            <>
              <P>
                Paste this into a document and fill in one line for each login. If you have two products of the same kind, add a
                line. Our estimate is 45 minutes for one person and an hour and a half for an office of
                five, including turning on what you find switched off.
              </P>
              <CopyText title="Login worksheet" text={WORKSHEET} />
              <P>
                Don&apos;t rely on memory for the “second step” part. Open the setting, or sign out and sign in again from a private
                browser window and see whether it asks.
              </P>
              <Example title="A made-up office, filled in">
                <P>
                  This office is invented. It has an owner, one preparer and a front desk person. The owner checked every login on
                  January 5.
                </P>
                <Table
                  caption="A made-up three-person office's login worksheet"
                  head={["Login", "Who uses it", "Second step", "What to do"]}
                  body={[
                    ["Email", "All three", "On for each person's mailbox, off for info@", "The shared info@ mailbox has only a password. Fix today."],
                    ["Tax software", "Owner, preparer", "On", "Nothing."],
                    ["Client portal", "All three, and clients", "On for staff", "Turn it on for clients before the January letter goes out."],
                    ["Cloud storage", "All three", "On", "Nothing."],
                    ["Backup", "Owner, IT person", "Off", "Turn it on for both."],
                    ["Remote access", "Preparer, IT person", "On", "Remove an old remote tool found on the front desk computer."],
                    ["Office computers", "All three", "Password only", "Ask the IT person to set up a key or Windows Hello."],
                    ["Phones", "Owner, preparer", "Screen lock on both", "Nothing. The email account on each phone has its own second step."],
                    ["Password manager", "All three", "On", "Nothing."],
                    ["IRS accounts", "Owner, preparer", "On, by text", "Switch to an app or key."],
                    ["Client bookkeeping", "Front desk", "Off", "Turn it on."],
                    ["Web address", "Owner", "Off", "Turn it on."],
                  ]}
                />
                <P>
                  Tax software was already done. Every gap was somewhere else, and two were on systems the IT person also uses.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "Can you turn off the code in Drake or ProSeries if you work alone?",
          body: (
            <>
              <P>
                Working alone isn&apos;t an exception, and neither is being tired of codes. The rule allows it only when something
                reasonably equivalent or stronger is in place and your Qualified Individual has approved it in writing. In a
                one-person office you&apos;d be approving it for yourself, and the test is the same.
              </P>
              <H>What the settings do</H>
              <List
                items={[
                  <>
                    <strong className="text-white">Drake Tax.</strong>{" "}The second step has been on by default for every preparer since
                    Drake Tax 2021. The main administrator can turn it off, for one person or for everyone, separately in each
                    year&apos;s program. So check last year&apos;s program too. <Cite s={S.drakeSetup} />
                  </>,
                  <>
                    <strong className="text-white">ProSeries and Lacerte.</strong>{" "}The setting is in your Intuit account, under Sign in &amp;
                    Security. Two things there are easy to mix up. Intuit asks everyone for a code on a new computer, and again from
                    time to time. “Two-step verification” is a separate choice that asks at every sign-in. Turning that choice off
                    doesn&apos;t stop the first kind. The same page says a second step “will be required in tax year ’24,” so ask Intuit
                    whether your version still gives you the choice. <Cite s={S.intuit} />
                  </>,
                ]}
              />
              <P>
                The rule doesn&apos;t say whether a code only on new computers and from time to time is enough. We suggest turning
                on the one that asks every time.
              </P>
              <H>Is it a violation to turn it off?</H>
              <P>The official sources don&apos;t describe this the same way:</P>
              <List
                items={[
                  <>
                    The IRS said in August 2024, “Opting out of using MFA in tax prep software is a violation of the FTC safeguards
                    rules.” That release doesn&apos;t mention the written exception, and the IRS now marks it as historical. <Cite s={S.irsRelease} />
                  </>,
                  <>
                    The rule itself has the exception, and the rule is what counts. <Cite s={G.ftcParts}>314.4(c)(5)</Cite>
                  </>,
                  <>
                    Drake, writing about its own product, says preparers with safeguards that meet or exceed the requirement may
                    turn it off, and that those who do so without adequate safeguards violate the rule. It says the other
                    safeguards have to be written into your security plan, and it recommends leaving the second step on. <Cite s={S.drake} />
                  </>,
                ]}
              />
              <P>
                So a switch in the program that lets you turn it off isn&apos;t permission to do it. For nearly every small office,
                leaving it on is less work than proving something else is as strong.
              </P>
              <H>Ways to see fewer codes without turning it off</H>
              <List
                items={[
                  "Use a security key, fingerprint or face sign-in where the program offers one. There's no code to type.",
                  <>
                    Use one main sign-in that opens several programs. The FTC says the rule doesn&apos;t prevent this if the person
                    used a second step to get into the main system, and it&apos;s set up so nobody can reach a program without having
                    done so. <Cite s={G.ftcRulemaking}>Page 70290, note 195</Cite>
                  </>,
                  "If codes come to one person's phone and everyone waits for them, give each person their own login and their own second step.",
                ]}
              />
            </>
          ),
        },
        {
          title: "What a written exception has to show",
          body: (
            <>
              <P>
                During the rulemaking, a trade group asked the FTC to allow “effective alternative compensating controls.” The FTC
                said no. In its words, “any alternative measure should provide at least as much protection as multi-factor
                authentication.” <Cite s={G.ftcRulemaking}>Page 70290</Cite>
              </P>
              <P>
                The rule has no form for this and no list of controls that pass. It asks for controls that are reasonably
                equivalent or more secure, and approval in writing by the Qualified Individual. The five things below are our
                suggestion for what to write down:
              </P>
              <Numbered
                items={[
                  { title: "One system", body: <p>Name the program or device. Don&apos;t approve an exception for “the office.”</p> },
                  { title: "The reason", body: <p>What you tried, and what the maker said. The rule doesn&apos;t ask for a reason, but it helps you check that you need the exception.</p> },
                  { title: "What you use instead", body: <p>Controls that are already working, not ones you plan to add.</p> },
                  { title: "Why it's as strong", body: <p>Say what stops someone who has the password. That&apos;s the job the second step does.</p> },
                  { title: "An end date", body: <p>The rule doesn&apos;t set one. We suggest a year at most.</p> },
                ]}
              />
              <CopyText title="Sample approval of an exception" text={APPROVAL} />
              <P>
                Signing this doesn&apos;t make a weak control strong. If you can&apos;t finish the line “they still can&apos;t get in
                because,” you don&apos;t have an exception. Turn the second step on, or stop using that system for client files.
              </P>
              <Example title="Two made-up requests">
                <P>
                  <strong className="text-white">Worth writing up.</strong>{" "}An office keeps an old tax program to look up past
                  returns. The maker has no second step for it. The program and its files are on one encrypted computer with no remote access.
                  Nobody can open that computer without a security key and a PIN. A stolen program password is no use without the
                  key, and the owner tested that. The owner writes this down, signs it and sets an end date.
                </P>
                <P>
                  <strong className="text-white">Not enough.</strong>{" "}An office wants to turn off codes in its online tax software
                  because it has long passwords, antivirus and a locked front door. Someone with a stolen password could still sign
                  in from anywhere. The second step stays on.
                </P>
                <P>
                  The first one is our view of a reasonable case. No agency has approved it. If a lot depends on your exception, have
                  an attorney read it.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "Are text message codes allowed?",
          body: (
            <>
              <P>
                They aren&apos;t banned. The FTC says its definition “neither prohibits nor recommends use of SMS text messages.” It
                also says texts “may not be a reasonable solution, such as when extremely sensitive information can be obtained,”
                or when something more secure costs about the same. <Cite s={G.ftcRulemaking}>Page 70277</Cite>
              </P>
              <P>
                Tax files hold Social Security numbers and bank details, so we&apos;d use texts only when a program offers nothing
                better. The IRS says to “use the most secure option available, not only for your tax software, but other products
                such as email accounts and storage provider accounts.” <Cite s={G.irs4557}>Publication 4557, page 6</Cite>
              </P>
              <Table
                caption="Kinds of second step, best first"
                head={["Kind", "When to use it"]}
                body={[
                  ["Security key or passkey", <>First choice, above all for email. CISA, the federal cybersecurity agency, recommends the kind that a fake login page can&apos;t trick. <Cite s={G.cisaRansomware} /></>],
                  ["App on your phone", "Good for most programs. Never approve a sign-in you didn't start."],
                  ["Text message", <>Better than a password alone. Use it if it&apos;s all you&apos;re offered, and note that on your worksheet. Microsoft is ending its own texts and calls for Microsoft 365 work accounts on February 1, 2027, and on July 1, 2027 for Global Administrators, the people with full control. <Cite s={S.msTexts} /></>],
                  ["Code sent to your email", <>Avoid it. If someone is in your email, they get the code too. NIST, which writes federal security standards, says email shall not be used this way. The FTC rule doesn&apos;t mention it. <Cite s={G.nistPasswords} /></>],
                ]}
              />
            </>
          ),
        },
        {
          title: "Does a very small office have to do this?",
          body: (
            <>
              <P>
                Yes. Offices with information on fewer than 5,000 consumers can skip four parts of the rule. The second step
                isn&apos;t one of them. <Cite s={G.ftcExempt} />{" "}The IRS says the same: “This is required for all companies
                regardless of size.” <Cite s={G.irs4557}>Publication 4557, page 13</Cite>
              </P>
              <P>
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count to 5,000, and what you can skip</TextLink>.
              </P>
              <H>Fix this line if you used the IRS sample plan</H>
              <P>
                The sample plan says the office will follow this part of the rule. Its next line, though, promises a second step only
                “for remote login authentication.” The rule also covers people signing in at the office. <Cite s={G.irsTemplate}>Publication 5708, page 11</Cite>{" "}Some commenters asked the
                FTC to leave out sign-ins from inside the office, and it didn&apos;t.{" "}
                <Cite s={G.ftcRulemaking}>Pages 70289 to 70290</Cite>
              </P>
              <P>Once it&apos;s true of every login on your worksheet, office computers included, you can use this instead:</P>
              <CopyText title="Second step wording for your plan" text={PLAN_LINE} />
            </>
          ),
        },
        {
          title: "Do you need a second step to open a client PDF on your own computer?",
          body: (
            <>
              <P>
                The rule doesn&apos;t mention opening a file. It asks for a second step when a person gets into a system that holds
                client information, or connects to one. So what matters is how you got to the PDF.
              </P>
              <Table
                caption="Where a client PDF is and where the second step belongs"
                head={["Where the PDF is", "Where the second step goes"]}
                body={[
                  ["In your portal, email or cloud storage", "On that sign-in. You don't need another one for each file."],
                  ["In a cloud folder that copies files to your computer", "On the cloud account, and on the computer too, because a copy is stored there."],
                  ["Saved only on your computer", "On the sign-in to the computer. That's our reading, and it isn't settled. See below."],
                ]}
              />
              <P>
                A password on the PDF itself isn&apos;t a second step. It&apos;s one more thing you know.{" "}
                <TextLink href="/blog/password-protect-tax-return-pdf">What a PDF password does do</TextLink>.
              </P>
              <H>What isn&apos;t settled: one computer that isn&apos;t connected to anything</H>
              <P>
                The rule doesn&apos;t say how it applies to a single stand-alone computer. The wording points toward yes: a computer
                with client files on it contains customer information, and the IRS has said a second step “should be used to secure
                client information on” a tax preparer&apos;s computer or network. <Cite s={S.irsRelease} />{" "}We found no FTC
                statement about this exact case. The same question comes up for a phone or tablet with client files on it.
              </P>
              <P>
                Our suggestion is to add a second step there too. On Windows, ask your IT person about a security key or Windows
                Hello, which opens the computer with a PIN, face or fingerprint tied to that machine. Microsoft describes Windows
                Hello as two-factor, but says it&apos;s less secure on a “local account,” meaning one that isn&apos;t tied to a Microsoft
                or work account. A stand-alone computer may use one, so ask. <Cite s={S.windowsHello} />{" "}Windows also has an
                older “convenience PIN” that still uses the password behind the scenes, so ask which one you have.{" "}
                <Cite s={S.windowsPin} />{" "}Check whether the computer still opens with only a password, because that would skip the
                second step.
              </P>
              <P>
                If you decide not to, treat it like any other exception: write down what protects the computer instead, and have your
                Qualified Individual approve it. An attorney can tell you whether your reasoning holds up.
              </P>
              <P>
                Encryption is a separate job. It protects the files if the computer is stolen.{" "}
                <TextLink href="/blog/encrypt-tax-office-computer">How to check that it&apos;s on</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Why does the software keep logging you out?",
          body: (
            <>
              <P>
                So that an open client file isn&apos;t left on the screen when you walk away. You may hear that the IRS or the FTC
                sets the number of minutes. We found no number in the FTC rule or in IRS Publication 4557. Publication 4557 says
                only to lock employee computers with a password “after a period of inactivity.”{" "}
                <Cite s={G.irs4557}>Publication 4557, page 14</Cite>
              </P>
              <P>The number comes from the software maker:</P>
              <Table
                caption="When three makers say their programs lock or sign you out"
                head={["Program", "What its maker says"]}
                body={[
                  ["Drake Tax", <>Locks after 30 minutes without activity, or 15 for an administrator. It also locks after 24 hours of steady use. An administrator can change the first number for each user, under “Inactivity Lockout Time.” <Cite s={S.drakeTimeout} /></>],
                  ["Lacerte", <>Intuit says it removed the 30-minute limit, and you can leave Lacerte running for up to 12 hours. <Cite s={S.lacerte} /></>],
                  ["ProSeries", "We found no Intuit help page that gives a number. Ask Intuit support."],
                ]}
              />
              <P>
                For comparison, NIST suggests no more than 1 hour without activity and 24 hours in all for sign-ins that use a
                second step. It writes those standards for federal agencies, and the FTC rule doesn&apos;t adopt them.{" "}
                <Cite s={G.nistPasswords} />
              </P>
              <H>Don&apos;t use a mouse jiggler</H>
              <P>
                A mouse jiggler is a gadget or program that moves the pointer so the computer thinks you&apos;re still there. It
                keeps client files open to anyone who walks up, or to anyone already connected to the computer from outside. The IRS
                sample plan says computers “must be locked from access when employees are not at their desks.” If you copied that
                line, a jiggler makes your own plan untrue. <Cite s={G.irsTemplate}>Publication 5708, page 9</Cite>
              </P>
              <H>What to do about it</H>
              <List
                items={[
                  "In Drake, do your daily work under a preparer login. The administrator login locks sooner.",
                  <>If Drake locks within seconds, check the computer&apos;s date, time and time zone. Drake says a clock that doesn&apos;t match your phone can cause that. <Cite s={S.drakeSetup} /></>,
                  "Save your work before you get up. Drake warns that you may lose unsaved work if you close the program at the lock screen.",
                  "When you leave your desk, lock the computer yourself. On Windows, hold the Windows key and press L.",
                  "Pick a number of minutes you can live with, set it on every computer, and write that number in your plan. We suggest 10 to 15 for the computer itself.",
                ]}
              />
              <H>The “remember this device” box</H>
              <P>
                The rule doesn&apos;t mention it or say how often a second step has to be asked for. We suggest leaving it unticked on
                shared, home and borrowed computers. On an office computer that locks itself, use the shortest time the program
                offers and note it on your worksheet.
              </P>
            </>
          ),
        },
        {
          title: "What to save as proof",
          body: (
            <>
              <P>
                The rule doesn&apos;t list what proof to keep for this part, apart from the written approval. We suggest a folder with
                these in it:
              </P>
              <Checklist
                items={[
                  { item: "The filled-in worksheet, with the date and who checked" },
                  { item: "A screenshot of each program's setting, or its list of users with the second step on" },
                  { item: "Any signed exception, with its end date on your calendar" },
                  { item: "A short list of what's still off, who will fix it and by when" },
                  { item: "A note each time someone joins, leaves or gets a new phone" },
                ]}
              />
              <P>
                Never save passwords, sign-in codes, backup codes or the square QR code used to set up an app in that folder. Anyone who
                opens it could use them. Crop client names out of screenshots. Backup codes belong in a locked drawer or safe.
              </P>
              <P>
                Check the list again before tax season and whenever you add a program. For January hires, use{" "}
                <TextLink href="/blog/seasonal-staff-logins-tax-season">the seasonal login guide</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "tax-office-password-rules";
export const metadata = guideMetadata(SLUG);

const S = {
  irsWisper: { label: "IRS bulletin 2026-22", href: "https://content.govdelivery.com/accounts/USIRS/bulletins/421903b" },
  irsTip: { label: "IRS Tax Tip 2018-129", href: "https://content.govdelivery.com/accounts/USIRS/bulletins/20746a7" },
  cisaBusiness: {
    label: "CISA's password page for businesses",
    href: "https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/require-strong-passwords",
  },
  cisaPeople: {
    label: "CISA's password page for individuals",
    href: "https://www.cisa.gov/audiences/individuals-and-families/use-strong-passwords",
  },
  chrome: { label: "Google's page on passwords in Chrome", href: "https://support.google.com/chrome/answer/95606?hl=en" },
  chromeNewDevice: {
    label: "Google's page on password encryption",
    href: "https://support.google.com/accounts/answer/11350823?hl=en",
  },
  edge: {
    label: "Microsoft's page on passwords in Edge",
    href: "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-security-password-manager-security",
  },
} as const satisfies Record<string, Source>;

const PLAN = `Passwords

Every person has their own login and their own password for each system that holds client information. Nobody tells anyone else their password, and nobody asks for it, including the owner. The one exception is the sealed envelope described under Emergency access. The only passwords more than one person knows are for office equipment: [the Wi-Fi, the alarm].

Each password is used for one account only. New passwords have at least 16 characters, or as many as the system allows if that is fewer. We add numbers and symbols where the system asks for them.

We do not change passwords on a calendar. We chose this because the current NIST guideline (SP 800-63B, section 3.1.1.2) says not to require periodic changes. We change a password the same day when:
- we see a sign that someone else may have it
- the user asks for a change
- it came with a new device or account (we change it before we use the device or account)
- we find it is weak, or used on more than one account
- a person who knew it leaves

If a system, contract or insurer sets a schedule, we follow that schedule. These do: [list them, or write "none"].

[Name] checks once a year that this section is still true. Next check: [date].

Password manager

Work passwords are saved in [name of password manager], and nowhere else except the sealed envelope below. Before we started using it, [name] confirmed on [date] that:
- usernames and passwords are stored encrypted. Where we read this: [page or document]
- a new device needs a second step before it can open the passwords. How we tested this: [what you did]

Each person has their own account in it and their own main password. Browsers on office computers are set not to save passwords. [Or: we use the password manager built into our browser, signed in to a work account.]

Emergency access

[Name] keeps a sealed envelope in [locked place]. It holds what is needed to open [the owner's] password manager. [Name of trusted person] can get to it, and knows when it may be opened. If it is opened, we write down who opened it and why, then change what was in it.`;

const YEARLY = `We change all passwords at least every 365 days. [Name] keeps a dated list of the accounts changed, without the passwords. Last done: [date]. We also change a password the same day when:`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          The FTC rule sets no schedule for changing passwords, and official advice conflicts. We&apos;d use a long, different
          password for each account and change it when there&apos;s a reason, such as a sign that someone else has it. Yes, you can store them in a
          password manager. The IRS suggests using one.
        </>
      }
      lead={
        <>
          For owners and managers of small tax offices who need to put a password rule in their security plan and follow it.
          There&apos;s wording to copy below.
        </>
      }
      sources={[
        G.ftcParts,
        G.irsTemplate,
        S.irsWisper,
        G.irs4557,
        G.nistPasswords,
        S.irsTip,
        S.cisaBusiness,
        S.cisaPeople,
        S.chrome,
        S.chromeNewDevice,
        S.edge,
      ]}
      read="December 27, 2026"
      related={[
        "mfa-for-tax-preparers-which-logins",
        "how-to-fill-in-the-irs-security-plan-template",
        "seasonal-staff-logins-tax-season",
      ]}
      next={{ title: "Check the rest of your logins" }}
      sections={[
        {
          title: "What each official document says",
          body: (
            <>
              <P>
                Three documents give three different answers: once a year, every three months, and not on a schedule. The two
                other rows show what the FTC rule and Publication 4557 add.
              </P>
              <Table
                caption="What official documents say about changing passwords and password length"
                head={["Document", "When to change", "Password length"]}
                body={[
                  [
                    <>IRS sample plan, Publication 5708, page 10</>,
                    <>
                      “Change all passwords every 365 days, or under specific conditions, such as user requests or when there is
                      evidence of a compromise.” <Cite s={G.irsTemplate} />
                    </>,
                    "At least 8, with upper and lower case letters, numbers and special characters",
                  ],
                  [
                    "IRS bulletin 2026-22, July 22, 2026, note 11 (password advice for tax professionals)",
                    <>
                      Says to change passwords often. “Every three months is recommended.” <Cite s={S.irsWisper} />
                    </>,
                    "“Ideally, passwords should be at least 14 characters long.”",
                  ],
                  [
                    "NIST SP 800-63B, section 3.1.1.2",
                    <>
                      Systems “SHALL NOT require subscribers to change passwords periodically.” They must force a change “if there
                      is evidence” that the password has been compromised. <Cite s={G.nistPasswords} />
                    </>,
                    "At least 15 characters if the password is the only step. At least 8 if there's a second step.",
                  ],
                  [
                    "IRS Publication 4557, pages 6 and 14",
                    <>
                      Its checklist says strong passwords “must be changed on a regular basis.” It doesn&apos;t say how often.{" "}
                      <Cite s={G.irs4557} />
                    </>,
                    "At least 8, mixing letters, numbers and symbols. For an administrator's password, “consider minimum of 16”",
                  ],
                  [
                    "FTC Safeguards Rule, 16 CFR 314.4",
                    <>
                      No schedule. It does require controls that let only the right people in, and a second step at login or an
                      approved equal. <Cite s={G.ftcParts}>314.4(c)(1) and (5)</Cite>
                    </>,
                    "Doesn't say",
                  ],
                ]}
              />
              <P>
                Of these five, only the FTC rule is a regulation. The rest are a sample, advice and a technical guideline. NIST is
                the federal agency that writes security standards. It wrote this guideline for government systems, so it
                doesn&apos;t bind your office.
              </P>
              <H>The IRS sample also disagrees with itself</H>
              <P>
                Page 10 says every 365 days. Page 11 says passwords “will be refreshed in accordance with” NIST guidelines. Page 21
                says NIST recommends a reset every 365 days. The current NIST guideline says no such thing. If you copied the
                sample into your plan, you may have promised two different things. <Cite s={[G.irsTemplate, G.nistPasswords]} />
              </P>
            </>
          ),
        },
        {
          title: "What we'd write, and why",
          body: (
            <>
              <P>
                We&apos;d follow NIST: no calendar, and a same-day change when something happens. The IRS sample itself
                points to NIST. We also think a calendar tempts people to make small edits, and the IRS warns against those. It says
                changing Bgood!17 to Bgood!18 “is not good enough.” <Cite s={G.irs4557}>Publication 4557, page 6</Cite>
              </P>
              <P>
                This is our suggestion, and it differs from the IRS advice in the table. It only makes sense if these three things are
                also true:
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Each account has its own password.</strong>{" "}
                    A password stolen from a shopping site then won&apos;t open your tax software.
                  </>,
                  <>
                    <strong className="text-white">New passwords are long.</strong>{" "}
                    We&apos;d use 16 characters or more. CISA, the federal cybersecurity agency, tells businesses the same, and
                    says 5 to 7 unrelated words also work. <Cite s={S.cisaBusiness} />
                  </>,
                  <>
                    <strong className="text-white">A second step is on.</strong>{" "}
                    See <TextLink href="/blog/mfa-for-tax-preparers-which-logins">which logins need one</TextLink>.
                  </>,
                ]}
              />
              <P>
                If you&apos;d rather follow the IRS sample, a yearly change is a reasonable choice too. So is every three months, if
                you&apos;ll really do it. Whichever you pick, write only that one in your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>{" "}
                and take out the others. If your tax software, insurer or a contract sets a schedule, follow it for the accounts it
                covers.
              </P>
              <H>When to change one the same day</H>
              <P>Here is how that works in a made-up office with an owner and two preparers.</P>
              <Table
                caption="Made-up examples of when an office changes a password"
                head={["What happened", "What the office does"]}
                body={[
                  [
                    "A preparer typed her email password into a fake sign-in page",
                    <>
                      Changes it from a different computer, signs out every device, and starts the{" "}
                      <TextLink href="/blog/first-day-lost-laptop-suspicious-login">first-day steps</TextLink>.
                    </>,
                  ],
                  [
                    "The browser warns that a saved password appeared in a data breach",
                    "Opens the site by typing its address, not from a link in an email. Changes the password there and anywhere else it was used.",
                  ],
                  ["A new router or printer arrives", "Replaces the password it came with before using it."],
                  [
                    "A preparer leaves",
                    "Shuts off her logins that day. Changes anything she knew that others still use, such as the Wi-Fi password.",
                  ],
                  [
                    "It's January, and nothing has happened",
                    "Changes nothing. The owner checks that the password section of the plan is still true and writes down the date.",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "Can a password manager store them?",
          body: (
            <>
              <P>
                Yes. A password manager is a program that saves your passwords in encrypted form, meaning scrambled so others
                can&apos;t read them. You remember one main password, and it fills in the rest. Both IRS publications bring it up:
              </P>
              <List
                items={[
                  <>
                    Publication 4557 says to use one “to track passwords, but protect it with a strong password.”{" "}
                    <Cite s={G.irs4557}>Page 6</Cite>
                  </>,
                  <>
                    Publication 5708 says you “may want to consider” one. Its sample plan calls it a “Password Utility program.”{" "}
                    <Cite s={G.irsTemplate}>Pages 11 and 21</Cite>
                  </>,
                ]}
              />
              <H>The two things to confirm first</H>
              <P>
                The sample plan has the person in charge of security confirm two points before the office uses one.{" "}
                <Cite s={G.irsTemplate}>Page 11</Cite>
              </P>
              <Named
                items={[
                  {
                    name: "“Username and password information is stored on a secure encrypted site.”",
                    body: "Find the maker's security page. Look for a plain statement that saved usernames and passwords are encrypted. Save a dated copy with your plan.",
                  },
                  {
                    name: "“Multi-factor authentication of the user is enabled to authenticate new devices.”",
                    body: "Turn on the second step. Then sign in from a computer or phone you've never used with it. If the passwords open with only the main password, the second step isn't working. Fix that before you add client logins.",
                  },
                ]}
              />
              <P>
                The IRS sample names two products as examples. That isn&apos;t an approval, and you don&apos;t have to use either.
              </P>
              <H>A master list of everyone&apos;s passwords</H>
              <P>
                The sample plan also tells the person in charge to keep a “highly secured master list” of lock combinations,
                passwords and keys. Publication 4557 says not to tell your password to anyone “for any reason.” The sample itself, two
                pages later, says staff can change a password without telling the person in charge what it is.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, pages 9 and 11</Cite>{" "}
                <Cite s={G.irs4557}>Publication 4557, page 6</Cite>
              </P>
              <P>
                Here&apos;s how we&apos;d handle it. List every account and who has a login, with no staff passwords on the list. Then
                store only the passwords that belong to the office itself, such as the router, the Wi-Fi and the alarm. If someone
                is out sick, whoever manages the system can usually reset their login. Nobody needs to know their password.
              </P>
              <P>
                If your plan came from the sample, also change its line that the firm “will not have any shared passwords.” A Wi-Fi
                password is one. <Cite s={G.irsTemplate}>Page 11</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Is it safe to save passwords in Chrome or Edge?",
          body: (
            <>
              <P>
                It can be, but the official advice isn&apos;t uniform. Publication 4557 says: “Disable stored password feature offered by some
                operating systems.” An operating system is what runs the computer, such as Windows. The line doesn&apos;t name
                Chrome, Edge or any other browser. It does sit in a list about using the internet safely, so the IRS may have meant
                browsers too. <Cite s={G.irs4557}>Page 10</Cite>
              </P>
              <P>
                CISA&apos;s page for individuals goes the other way. It lists “the built-in password managers in your web browser”
                among the free choices. <Cite s={S.cisaPeople} />
              </P>
              <P>The browser makers describe what you should know before you decide:</P>
              <List
                items={[
                  <>
                    <strong className="text-white">An unlocked computer is the weak spot.</strong>{" "}
                    Microsoft says Edge encrypts saved passwords, but someone in your signed-in session “can immediately retrieve
                    all the user&apos;s saved passwords.” It also says that even with a main password, malware can take saved passwords after you unlock them.{" "}
                    <Cite s={S.edge} />
                  </>,
                  <>
                    <strong className="text-white">Chrome may save to a personal account.</strong>{" "}
                    When someone is signed in to Chrome, passwords can be saved to that person&apos;s Google Account and used on their other
                    devices. An office password could end up on a home computer. <Cite s={S.chrome} />
                  </>,
                  <>
                    <strong className="text-white">That account needs a second step.</strong>{" "}
                    Google says you can usually open your saved passwords on a new device by signing in to your Google Account. So
                    we read the IRS sample&apos;s second step as the one on that account. <Cite s={S.chromeNewDevice} />
                  </>,
                  <>
                    <strong className="text-white">Chrome&apos;s extra lock is off at first.</strong>{" "}
                    It can ask for a fingerprint or your computer&apos;s own unlock before it fills in a password. On Windows the
                    setting is “Use Windows Hello when filling passwords.” <Cite s={S.chrome} />
                  </>,
                ]}
              />
              <P>
                We&apos;d pick one place for office passwords and switch off the others. If that place is the browser, use a work
                account with a second step, lock the screen whenever you walk away, and never save office passwords on a shared or
                family computer.
              </P>
              <P>
                To stop Chrome from saving, open its menu, then Passwords and autofill, then Google Password Manager, then Settings.
                Turn off “Offer to save passwords and passkeys.” Then delete the passwords already saved there, once you&apos;ve moved
                them and checked that they work. <Cite s={S.chrome} />
              </P>
            </>
          ),
        },
        {
          title: "From a notebook to a manager in an hour",
          body: (
            <>
              <P>
                One hour is our estimate for one person with about 20 logins. Changing many weak passwords will take longer, and you
                can spread that over a week.
              </P>
              <Numbered
                items={[
                  {
                    title: "Set up the manager (15 minutes)",
                    body: (
                      <p>
                        Confirm the two points above. Make a main password from several unrelated words that you&apos;ve never used
                        anywhere. Turn on the second step. If you have staff, each person gets their own account.
                      </p>
                    ),
                  },
                  {
                    title: "Write down the way back in (5 minutes)",
                    body: (
                      <p>
                        If the manager gives you a recovery code, put it on paper, seal it in an envelope and lock it up. Do this
                        before you add anything. Look up what the maker says happens if you forget your main password.
                      </p>
                    ),
                  },
                  {
                    title: "Move the most important logins (20 minutes)",
                    body: (
                      <p>
                        Start with email, because it can reset your other passwords. Then add tax software, IRS accounts, the client
                        portal, cloud storage, backup and the bank. Sign in to each one with the saved password to check it.
                      </p>
                    ),
                  },
                  {
                    title: "Change the reused and weak ones (20 minutes to start)",
                    body: (
                      <p>
                        Let the manager make a new password for each account. Email and tax software come first. If a password is
                        already long and used only once, leave it alone.
                      </p>
                    ),
                  },
                  {
                    title: "Clear out the old copies",
                    body: (
                      <p>
                        After a week without needing the notebook, shred it. Delete password spreadsheets, notes on your phone,
                        and any file you downloaded to move passwords. Empty the recycle bin, and take down sticky notes.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If you&apos;re staying with paper for now, lock it up. A 2018 IRS tip says to keep any password list “in a secure
                location, such as a safe or locked file cabinet.” <Cite s={S.irsTip} />
              </P>
            </>
          ),
        },
        {
          title: "Emergency access",
          body: (
            <>
              <P>
                If you&apos;re in the hospital in March, someone may need to reach your calendar, client list or software support
                line. The FTC rule and the two IRS publications don&apos;t say how to plan for that with passwords. This is what we suggest. The envelope is an
                exception to the IRS advice not to tell anyone your password, so use it only where a separate login won&apos;t work.
              </P>
              <List
                items={[
                  "Give a trusted person their own login wherever the system allows it, with only the access they'd need. That's better than handing over yours.",
                  "Where that won't work, seal your main password and recovery code in an envelope. Sign across the flap and lock it in a safe or bank box that the trusted person can get into without you.",
                  <>
                    Include a way to do the second step, such as{" "}
                    <TextLink href="/blog/second-step-without-a-smartphone">a spare security key or backup codes</TextLink>.
                    The password alone won&apos;t get anyone in.
                  </>,
                  "Tell the person where it is and when they may open it. Don't tell them what's in it.",
                  "If it's opened, change everything in it afterward.",
                  "Say in the envelope that nobody should sign in to your IRS accounts as you. Ask the IRS how a helper can get their own access.",
                ]}
              />
              <P>
                If your password manager has its own emergency access feature, read how it works before you count on it. For what a helper may do with client files, ask an attorney.
              </P>
            </>
          ),
        },
        {
          title: "Wording for your plan",
          body: (
            <>
              <P>
                Fill in the brackets and take out anything you don&apos;t do. Don&apos;t put a real password in the plan.
              </P>
              <CopyText title="Password section" text={PLAN} />
              <P>
                If you decide on yearly changes, replace the paragraph that starts “We do not change passwords on a calendar” with
                this one. Keep the list under it.
              </P>
              <CopyText title="Yearly version" text={YEARLY} />
              <P>
                Then search the rest of your plan for “365,” “refreshed” and “NIST,” so an old line doesn&apos;t say something else.
                If you started from <Src s={G.irsTemplate}>the IRS sample</Src>, our guide to{" "}
                <TextLink href="/blog/how-to-fill-in-the-irs-security-plan-template">filling it in</TextLink>{" "}
                covers the other parts to change.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

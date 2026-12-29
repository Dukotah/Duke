import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import { HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "first-day-lost-laptop-suspicious-login";
export const metadata = guideMetadata(SLUG);

const S = {
  findWindows: {
    label: "Microsoft on finding and locking a lost Windows computer",
    href: "https://support.microsoft.com/en-us/accounts-billing/security/find-and-lock-a-lost-windows-device",
  },
  findKey: {
    label: "Microsoft on finding the BitLocker key",
    href: "https://support.microsoft.com/en-us/windows/security/encryption/find-your-bitlocker-recovery-key",
  },
  findMac: { label: "Apple on a lost Mac", href: "https://support.apple.com/en-us/102481" },
  findIphone: { label: "Apple on a lost iPhone", href: "https://support.apple.com/en-us/101593" },
  findAndroid: { label: "Google on a lost Android phone", href: "https://support.google.com/accounts/answer/6160491" },
  proSeries: {
    label: "Intuit on missing ProSeries files",
    href: "https://accountants.intuit.com/support/en-us/help-article/save-data-file/restoring-missing-deleted-client-files-proseries/L8VrxOayy_US_en_US",
  },
  lacerte: {
    label: "Intuit on restoring clients in Lacerte",
    href: "https://accountants.intuit.com/support/en-us/help-article/import-export-data-files/restore-clients-lacerte/L9jupp7Pu_US_en_US",
  },
  transcripts: {
    label: "the IRS page on transcripts",
    href: "https://www.irs.gov/individuals/transcript-types-for-individuals-and-ways-to-order-them",
  },
} as const satisfies Record<string, Source>;

const RECORD = `MISSING COMPUTER: WAS IT ENCRYPTED?

Device: [make, model, serial number]     Who used it: [name]
Last seen: [place, date, time]     Found missing: [date, time, by whom]

Was it on, asleep or shut down? [what the user remembers]
Was anyone signed in when it was taken? [yes / no / don't know]
Was the password or the recovery key with it? [yes / no / don't know]

What shows it was encrypted
Our last encryption check: [date, who checked, what the screen said]
Recovery key on file: [account or place, key ID, the date we looked. Never write the key here]
IT company's record: [report name, date, what it says]
Anything else: [setup note, invoice, old picture of the screen]

What we couldn't find: [list]
Copies of all this are kept in: [folder]
Written by: [name]     Date and time: [date, time]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="These steps are for a small office with a missing laptop or phone, a login nobody recognizes, or a stranger who was let onto a computer. You can start most of them from a phone."
      answer={
        <>
          Write down the time, cut off access, then find out what was exposed. You don&apos;t always have to tell every client. A
          locked, encrypted laptop whose key is safe usually doesn&apos;t set off the FTC or California notices. If it wasn&apos;t
          encrypted, or you aren&apos;t sure, call your insurer and an attorney today. A tax office that e-files should call its IRS
          contact too.
        </>
      }
      read={HEALTH ? "December 22 to 27, 2026" : "December 27, 2026"}
      sources={[
        G.ftcBreachGuide, G.irsBreach, G.irsLiaison, G.irs1345, G.safeguardsWho, G.ftcParts,
        ...(HEALTH ? [G.hipaaBreach, G.hhsReport, G.hhsRansomware] : []),
        G.caBreachLaw,
        ...(HEALTH ? [G.caClinics] : []),
        G.googleHacked, G.microsoftHacked, ...Object.values(S),
      ]}
      related={[
        "tax-office-data-breach-who-to-tell",
        "encrypt-tax-office-computer",
        "ransomware-protection-small-business",
        "how-to-back-up-your-small-business-data",
      ]}
      next={{
        title: "Get ready before you need this",
        body: "We'll go through plain questions about your office, including who you'd call and whether your laptops are encrypted. If something is happening right now, call your insurer and your IT person first.",
      }}
      sections={[
        {
          title: "Start a log",
          body: (
            <>
              <P>
                On paper or on a computer that isn&apos;t involved, write down when you found out, who noticed and what they saw. Add
                to it as you go: what you did, when, and who you spoke to.
              </P>
              <P>
                The date matters. Under {HEALTH ? "both the FTC rule and HIPAA" : "the FTC rule"}, the clock starts when anyone in the office knows, not only the
                owner. {HEALTH && "HIPAA also counts the day you should have known. "}<Cite s={[{ ...G.ftcParts, label: "16 CFR 314.4(j)" }, ...(HEALTH ? [G.hipaaBreach] : [])]} />
              </P>
            </>
          ),
        },
        {
          title: "If a laptop or phone is missing",
          body: (
            <Numbered
              items={[
                {
                  title: "Change the passwords it knew",
                  body: (
                    <p>
                      Use a different device. Start with email, because email can reset everything else. Then tax or practice
                      software, cloud storage, the password manager and remote access. Choose “sign out everywhere” wherever you
                      see it.
                    </p>
                  ),
                },
                {
                  title: "Lock it from a distance",
                  body: (
                    <>
                      <p>
                        This only works if tracking was turned on earlier. On Windows it also needs a personal Microsoft account. Follow the maker&apos;s steps for{" "}
                        <Src s={S.findWindows}>a Windows computer</Src>, <Src s={S.findMac}>a Mac</Src>,{" "}
                        <Src s={S.findIphone}>an iPhone</Src> or <Src s={S.findAndroid}>an Android phone</Src>. Take a picture of the
                        last known place and time. Give the location to the police, and don&apos;t go and get it yourself.
                      </p>
                      <p>
                        Before you erase it, save any proof that it was encrypted and ask your insurer. Apple says you can&apos;t find
                        a Mac with its Find My service after you erase it. <Cite s={S.findMac} />{" "}If it wasn&apos;t encrypted, ask
                        today, because erasing it, if you can, may be the only way left to protect the files.
                      </p>
                    </>
                  ),
                },
                {
                  title: "If it's a phone, call the phone company too",
                  body: (
                    <p>
                      Ask them to turn off the number on that phone, so codes sent by text don&apos;t reach the thief. Then remove the
                      phone from each account that uses it for a second step. Leave an iPhone in Find My, though. Apple says taking it
                      off that list makes it easier for the thief to unlock and resell. <Cite s={S.findIphone} />{" "}
                      <TextLink href="/blog/second-step-without-a-smartphone#the-lost-phone-sheet">Our lost-phone sheet</TextLink>{" "}
                      helps you get back in.
                    </p>
                  ),
                },
                {
                  title: "List what was on it",
                  body: (
                    <p>
                      Files saved on the desktop, downloads, synced folders, email, tax software data, and any paper in the same
                      bag. Note whose information it was, if you can.
                    </p>
                  ),
                },
                {
                  title: "Report it to the police",
                  body: <p>Give them the serial number, and write down the report number. Your insurer will likely ask for it.</p>,
                },
                {
                  title: "Work out whether it was encrypted",
                  body: <p>This decides most of what comes next. The next two parts cover it.</p>,
                },
              ]}
            />
          ),
        },
        {
          title: "Encrypted, or not: what changes",
          body: (
            <>
              <P>
                Encryption scrambles the files so they can&apos;t be read without a password or key. Use the “Encrypted” answers only if all
                three are true: the drive was encrypted, nobody was signed in when it was taken, and the thief can&apos;t have the
                password or key. If you can&apos;t say yes to one of them, use the “Not encrypted, or not sure” answers.
              </P>
              <P>
                A laptop that was only closed or asleep may still have been signed in. Tell your attorney, and ask which answers fit.
              </P>
              <Table
                caption="What to do about a stolen computer, by whether it was encrypted"
                head={["What to decide", "Encrypted, and the key is safe", "Not encrypted, or not sure"]}
                body={[
                  [
                    "Call the insurer and an attorney",
                    "Yes. Ask them to agree with your reading.",
                    "Yes, today.",
                  ],
                  [
                    "Tell clients in California",
                    <>
                      The state law is generally not set off, because it covers unencrypted information, or encrypted information
                      taken along with a key that opens it. <Cite s={G.caBreachLaw}>Civil Code 1798.82(a)</Cite>
                    </>,
                    "Plan on it. The limit is 30 days, with limited exceptions. Your attorney can confirm who gets a letter.",
                  ],
                  [
                    "Tell the FTC",
                    <>
                      Generally not. The rule is about unencrypted information.{" "}
                      <Cite s={G.safeguardsWho}>16 CFR 314.2(m)</Cite>
                    </>,
                    "Yes, within 30 days, if it held information on 500 or more people.",
                  ],
                  [
                    "Tell the IRS",
                    <>
                      Ask your Stakeholder Liaison. The IRS passage on reporting doesn&apos;t mention encryption.{" "}
                      <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
                    </>,
                    "Yes, if you e-file individual returns. The limit is the next business day after you confirm it.",
                  ],
                  [
                    "Clients in other states",
                    "Ask your attorney. Each state has its own law.",
                    "Same. Have a count of clients for each state ready.",
                  ],
                  [
                    "What to save",
                    "Everything that shows it was encrypted that day.",
                    "A list of what was on it and whose it was.",
                  ],
                ]}
              />
              {HEALTH && (
                <P>
                  For health offices, HHS says a laptop that was encrypted to its standard and fully powered off when it was lost
                  doesn&apos;t call for breach notices. <Cite s={G.hhsRansomware} />
                </P>
              )}
              <P>
                Papers in the bag and files on a USB stick don&apos;t get any protection from the laptop&apos;s encryption. Look at
                each one separately.
              </P>
              <Example title="Two made-up offices, one kind of theft">
                <P>
                  Both offices are invented. Each has a laptop stolen from a car on Wednesday, January 13, 2027. Each laptop held
                  details of about 300 people, all in California. Both offices e-file.
                </P>
                <List
                  items={[
                    <>
                      <strong>Office A</strong>{" "}checked encryption on January 4 and wrote it down. The laptop was shut down, and the
                      key is in the owner&apos;s Microsoft account. The owner saves the proof, tells the insurer and the
                      attorney, and calls the liaison to ask about reporting. The attorney agrees that no client letters are
                      needed. The owner files that decision with the log.
                    </>,
                    <>
                      <strong>Office B</strong>{" "}thinks it was encrypted but finds nothing to show it. It treats the files as
                      exposed. It calls the IRS liaison by Thursday, January 14, and has until Friday, February 12 for the California
                      letters. With 300 people, it is under the FTC&apos;s 500.
                    </>,
                  ]}
                />
              </Example>
              <P>
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who to tell, and by when</TextLink>{" "}has each notice in
                full, what to have ready, and what a client letter has to cover.
              </P>
            </>
          ),
        },
        {
          title: "How to show it was encrypted",
          body: (
            <>
              <P>
                You can&apos;t check a computer you no longer have, so collect what other places know about it. Do this today, before
                you erase the laptop from a distance or remove it from an account.
              </P>
              <List
                items={[
                  <>
                    <strong>Your own list.</strong>{" "}A dated note that someone looked at the encryption screen and saw “on” is the best
                    thing to have.
                  </>,
                  <>
                    <strong>The recovery key.</strong>{" "}For a Windows laptop, use another device to go to aka.ms/myrecoverykey, or
                    aka.ms/aadrecoverykey for a work account. If someone else set up the laptop, the key may be in their account.{" "}
                    <Cite s={S.findKey} />{" "}Take a picture of the entry with the key itself covered.
                  </>,
                  <>
                    <strong>For a Mac.</strong>{" "}Look for a note or a saved recovery key that shows FileVault was turned on. Newer
                    Macs encrypt the drive on their own, but{" "}
                    <TextLink href="/blog/encrypt-tax-office-computer">the FileVault setting still matters</TextLink>.
                  </>,
                  <>
                    <strong>Your IT company.</strong>{" "}If it manages your computers, ask for a report that shows this laptop, whether
                    it was encrypted, and the last date it checked in.
                  </>,
                  <>
                    <strong>The serial number.</strong>{" "}It ties the records to the right computer. Look on the receipt or the box,
                    or under your devices at <Src s={S.findWindows}>account.microsoft.com/devices</Src>.
                  </>,
                  <>
                    <strong>What the user remembers.</strong>{" "}Was it shut down, asleep or open? Was the password on a note in the
                    bag? Write it down the same day.
                  </>,
                ]}
              />
              <P>
                A saved key shows that encryption was set up at some point. It doesn&apos;t prove the drive was still protected on the
                day it was taken, because encryption can be paused or turned off. If the key is all you have, tell your attorney
                so.
              </P>
              <CopyText title="Record for a missing computer" text={RECORD} />
              <P>
                The FTC rule doesn&apos;t list what counts as proof for a lost laptop. If your records are thin, let your attorney
                decide whether they&apos;re enough.
              </P>
            </>
          ),
        },
        {
          title: "If there's a strange login",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Don't click the alert",
                    body: (
                      <p>
                        It might be the scam. Open the account the way you normally do and look at recent activity from there.
                      </p>
                    ),
                  },
                  {
                    title: "Shut the person out",
                    body: (
                      <p>
                        From a clean device, block the account or change its password, then sign it out everywhere. In an office
                        account, your administrator can suspend it. <Cite s={[G.googleHacked, G.microsoftHacked]} />
                      </p>
                    ),
                  },
                  {
                    title: "Save the evidence",
                    body: (
                      <p>
                        Take pictures of the sign-in history, the email rules and any strange messages before you delete them. The
                        history doesn&apos;t last forever.
                      </p>
                    ),
                  },
                  {
                    title: "Look for what they left behind",
                    body: (
                      <>
                        <p>A new password doesn&apos;t undo these. Check for each one, then remove it:</p>
                        <List
                          items={[
                            "Email rules that forward, hide or delete messages",
                            "A forwarding address you don't know",
                            "A phone or app added as a second step",
                            "Other apps connected to the account",
                            <>
                              App passwords, which are separate passwords for older programs. In Microsoft 365, a password reset
                              doesn&apos;t cancel them. <Cite s={G.microsoftHacked} />
                            </>,
                            "A recovery phone or email that isn't yours",
                          ]}
                        />
                      </>
                    ),
                  },
                  {
                    title: "See what they reached",
                    body: (
                      <>
                        <p>
                          Check sent mail, and any files the account could open. If messages went out in your name, phone the people
                          who got them. Call them, because someone may still be reading the email.
                        </p>
                        <p>
                          An encrypted laptop doesn&apos;t help here, because a person who signs in sees the files the way you do.
                          The FTC rule presumes that information someone got into was taken, unless you have reliable evidence that
                          it wasn&apos;t. <Cite s={G.safeguardsWho}>16 CFR 314.2(m)</Cite>
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Check your EFIN, if you e-file",
                    body: (
                      <p>
                        If the login was to your tax software or an IRS account, or to email that could reset either one, look for
                        returns you didn&apos;t send.{" "}
                        <TextLink href="/blog/efin-shows-too-many-returns">How to compare the counts</TextLink>.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If someone typed a code from an email, a call or a web page into a Microsoft sign-in page, use{" "}
                <TextLink href="/blog/microsoft-code-email-scam">the steps for that scam</TextLink>. A new password alone won&apos;t
                shut the thief out.
              </P>
              <P>
                If a computer itself is acting strangely, unplug it from the network and turn off its Wi-Fi, but leave it on. The
                FTC&apos;s advice is not to turn machines off until an expert has looked.{" "}
                <Cite s={G.ftcBreachGuide} />{" "}If it shows a ransom note, go to{" "}
                <TextLink href="/blog/ransomware-protection-small-business">the ransomware guide</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "If you let a caller onto your computer",
          body: (
            <>
              <P>
                Hang up, unplug the network cable and turn off Wi-Fi, but leave the computer on. Use a different device to change your
                passwords, starting with email. Don&apos;t use that computer again until someone qualified has checked it.
              </P>
              <P>
                <TextLink href="/blog/call-from-tax-software-support#already-let-them-in-the-first-ten-minutes">
                  The first ten minutes after a fake support call
                </TextLink>{" "}
                has the rest, including who to call.
              </P>
            </>
          ),
        },
        {
          title: "Make these calls today",
          body: (
            <List
              items={[
                "Your insurer. Ask before you hire anyone, because some policies make you use their experts.",
                "An attorney, to tell you which notices apply to you.",
                "Your IT person, if you have one.",
                <>
                  Tax offices: your IRS Stakeholder Liaison, if client information may have been stolen.{" "}
                  <Src s={G.irsLiaison}>Find the number and your state&apos;s email address</Src>, and read{" "}
                  <Src s={G.irsBreach}>what to have ready</Src>. Your tax software company should hear too.
                </>,
              ]}
            />
          ),
        },
        {
          title: "Who else may need to know, and by when",
          body: (
            <>
              <P>
                Not every lost laptop is a breach, and not every notice applies to every office. The shortest limit is the
                IRS one, for offices that e-file individual returns: the next business day after you confirm it.{" "}
                <Cite s={G.irs1345} />{" "}
                The FTC and California notices can each be due within 30 days.{" "}
                <Cite s={[{ ...G.ftcParts, label: "16 CFR 314.4(j)" }, G.caBreachLaw]} />
              </P>
              <P>
                <TextLink href="/blog/tax-office-data-breach-who-to-tell#every-deadline-on-one-timeline">
                  Every deadline on one timeline
                </TextLink>{" "}
                shows what sets each one off. Go through it with your attorney.
              </P>
              {HEALTH && (
                <Table
                  caption="More notices for health offices"
                  head={["Who", "When", "Which offices"]}
                  body={[
                    [
                      "Patients",
                      <>Without unreasonable delay, and within 60 days. <Cite s={G.hipaaBreach} /></>,
                      "Offices covered by HIPAA. Paper records count too",
                    ],
                    [
                      "HHS",
                      <>
                        Within 60 days for 500 or more people. For fewer, within 60 days after the end of the year.{" "}
                        <Src s={G.hhsReport}>Where to file</Src>
                      </>,
                      "Offices covered by HIPAA",
                    ],
                    [
                      "State health department",
                      <>Within 15 business days. <Cite s={G.caClinics} /></>,
                      "Some state-licensed clinics. Ask your attorney if that's you",
                    ],
                  ]}
                />
              )}
              {HEALTH && <P>News outlets may also need a notice in a large HIPAA breach.</P>}
            </>
          ),
        },
        {
          title: "Getting your files back",
          body: (
            <>
              <P>
                Set up a clean, encrypted computer before you restore anything.{" "}
                <TextLink href="/blog/new-computer-tax-office">What to do before client files land on it</TextLink>. Then look for
                the files in this order.
              </P>
              <Numbered
                items={[
                  {
                    title: "Your own backup",
                    body: (
                      <p>
                        Restore it, then open this year&apos;s returns and last year&apos;s to see that they&apos;re whole. If a
                        backup drive gives errors, stop and get help. For Lacerte, Intuit says not to run a disk-repair program
                        on it. <Cite s={S.lacerte} />
                      </p>
                    ),
                  },
                  {
                    title: "Your tax software company",
                    body: (
                      <>
                        <p>
                          Ask, “Do you hold copies of our returns, for which years, and how do we get them?” If you work in online
                          software, your returns may still be in the account. Software on your own computer can be different. Intuit
                          says ProSeries “does not make automatic backups,” though it has a tool for making one.{" "}
                          <Cite s={S.proSeries} />
                        </p>
                        <p>Ask also how to install last year&apos;s program again. You may need it to open last year&apos;s files.</p>
                      </>
                    ),
                  },
                  {
                    title: "Copies you already gave out",
                    body: (
                      <p>
                        Look in your client portal, your scans and your paper files for the finished returns. Clients have their
                        own copies as well. Ask them to{" "}
                        <TextLink href="/blog/can-clients-email-tax-documents">send them safely</TextLink>, not as a plain email
                        attachment.
                      </p>
                    ),
                  },
                  {
                    title: "IRS transcripts",
                    body: (
                      <>
                        <p>
                          A client can get a tax return transcript for the current year and three years before it. It shows most
                          lines of the original 1040 with its forms and schedules, but it isn&apos;t a copy of the return. A real
                          copy takes Form 4506 and a fee. <Cite s={S.transcripts} />
                        </p>
                        <p>
                          Your own worksheets and notes aren&apos;t on a transcript. When you retype a prior year, check it against
                          the client&apos;s copy.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                Keep a list of what you couldn&apos;t get back, by client and year. Tax preparers have to{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">keep some records for years</TextLink>, so show the
                list to your attorney.
              </P>
            </>
          ),
        },
        {
          title: "What not to do",
          body: (
            <List
              items={[
                "Don't wipe or repair a computer before your insurer or an expert says you can.",
                "Don't tell clients “nothing was taken” until you know.",
                "Don't blame the person who reported it. You want them to tell you next time.",
              ]}
            />
          ),
        },
        {
          title: "Do this before it happens",
          body: (
            <P>
              <TextLink href="/blog/encrypt-tax-office-computer">Encrypt every computer and keep a dated list</TextLink>. Turn on
              tracking, and <TextLink href="/blog/why-your-business-needs-mfa">add a second step to email</TextLink>. Then print one
              page with your insurer, attorney, IT person and software companies on it, and keep it by the phone. Tax offices can use{" "}
              <TextLink href="/blog/tax-office-data-breach-who-to-tell#a-contact-sheet-to-fill-in-and-print">our contact sheet</TextLink>.
            </P>
          ),
        },
      ]}
    />
  );
}

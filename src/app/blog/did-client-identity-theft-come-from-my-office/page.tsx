import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "did-client-identity-theft-come-from-my-office";
export const metadata = guideMetadata(SLUG);

const S = {
  professionals: {
    label: "the IRS identity theft page for tax professionals",
    href: "https://www.irs.gov/identity-theft-central/identity-theft-information-for-tax-professionals",
  },
  individuals: {
    label: "the IRS identity theft guide for individuals",
    href: "https://www.irs.gov/identity-theft-central/identity-theft-guide-for-individuals",
  },
  redFlags: {
    label: "IRS news release IR-2024-193",
    href: "https://www.irs.gov/newsroom/security-summit-urges-tax-pros-to-watch-out-for-identity-theft-red-flags",
  },
  victimHelp: {
    label: "the IRS on how it helps identity theft victims",
    href: "https://www.irs.gov/individuals/how-irs-id-theft-victim-assistance-works",
  },
  fraudCopy: {
    label: "the IRS on getting a copy of a fraudulent return",
    href: "https://www.irs.gov/individuals/instructions-for-requesting-copy-of-fraudulent-returns",
  },
  getPin: {
    label: "the IRS page for getting an IP PIN",
    href: "https://www.irs.gov/identity-theft-fraud-scams/get-an-identity-protection-pin",
  },
  ptinCount: { label: "the IRS page on returns per PTIN", href: "https://www.irs.gov/tax-professionals/returns-per-ptin" },
  gmailActivity: { label: "Google on Gmail activity", href: "https://support.google.com/mail/answer/45938" },
  gmailSettings: { label: "Google on Gmail settings to check", href: "https://support.google.com/mail/answer/7036019" },
  microsoftSignIns: {
    label: "Microsoft on sign-in activity",
    href: "https://support.microsoft.com/en-us/accounts-billing/work-school/view-your-work-or-school-account-sign-in-activity-from-my-sign-ins",
  },
  outlookForwarding: {
    label: "Microsoft on Outlook forwarding",
    href: "https://support.microsoft.com/en-us/outlook/mail/turn-automatic-forwarding-on-or-off-in-outlook",
  },
  outlookRules: {
    label: "Microsoft on Outlook rules",
    href: "https://support.microsoft.com/en-us/outlook/mail/manage-email-messages-by-using-rules-in-outlook",
  },
  windowsApps: {
    label: "Microsoft on finding installed apps",
    href: "https://support.microsoft.com/en-us/windows/apps/uninstall-or-remove-apps-and-programs-in-windows",
  },
} as const satisfies Record<string, Source>;

const CHECK_SHEET = `ONE-HOUR OFFICE CHECK

What started this: [reject, letter or call, and the date]
Who first noticed, day and time: [name, date, time]
Checked by: [name]     Started: [date, time]

Look, take pictures, and write down the time. Don't delete anything.
If a check finds something you can't explain, stop and go to "Signs found." If it's in a mailbox, look at that mailbox's rules and forwarding first.

1. Other clients with the same trouble
How many, and what each one has: ____________
2. EFIN and PTIN counts
IRS count / our count / gap: ____________
3. Email sign-in history, every mailbox
Oldest date the history shows: ____________
Sign-ins nobody can explain: ____________
4. Email rules and forwarding, every mailbox
Rules or addresses nobody set up: ____________
5. Tax software and portal
Users, sign-ins or returns we don't know: ____________
6. Remote access programs, every computer
Programs or connections nobody can explain: ____________
7. Bank details on recent returns
Returns compared / any that don't match: ____________
8. Questions to everyone who works here
Clicked, shared, lost, or sent to the wrong person: ____________

What we could not check, and why: ____________

Result (keep one)
[ ] Signs found. Stopped at: [time]. Called: [who, time]
[ ] Nothing found. This does not prove nothing happened. Next check: [date]
[ ] Can't tell. Who will look next: [name, date]

Pictures and reports are saved in: [folder]`;

const FILLED_LOG = `ONE-HOUR OFFICE CHECK (made-up office)

What started this: two rejects for a number already used, and one Letter 5071C to a client who hasn't filed
Who first noticed: R. Lee, Monday, February 8, 2027, 4:10 pm
Checked by: R. Lee     Started: Tuesday, February 9, 8:30 am

8:30  Other clients. Searched this year's rejects and asked both preparers. Three clients in 6 days. Not related to each other. All three are J. Cruz's clients and emailed documents to her in January.
8:40  EFIN count. IRS shows 34 accepted Form 1040s as of its last weekly update. Our software shows 34 accepted by that date. No gap.
8:45  PTIN counts. Both match the returns each of us signed, through the date on the IRS page.
8:50  Email sign-in history. R. Lee's mailbox: nothing strange. J. Cruz's mailbox: history goes back only to February 1. One sign-in on February 3 at 2:12 am from a browser she doesn't use.
9:00  Checked that mailbox's rules before stopping. It has a rule that forwards messages with "W-2" in them to an address nobody knows. Neither of us made it. Took pictures of the rule and the sign-in.

STOPPED at 9:05. Steps 5 to 8 not done. Left for the computer expert.

Result: Signs found.
9:10  From R. Lee's computer: changed J. Cruz's password, signed her account out everywhere, turned the rule off without deleting it, and checked her second step.
9:25  Called insurer. Claim opened. They will name an expert and an attorney.
9:50  Called IRS Stakeholder Liaison, 202-317-4015. Told them what we found and that the count isn't finished.
10:15  Called tax software company. Asked for a list of sign-ins and returns sent.
11:00  Attorney called. She will decide which notices apply and by when. To be safe, she is counting days from February 8, when we first suspected something.

What we don't know yet: when the thief first got in, which messages went out, and how many people are in them.
What we told the three clients: we're looking into it and will write when we know more. Helped each with the reject or letter.`;

const FIRST_MESSAGE = `Hi [first name],

I'm sorry you're dealing with this. We don't know yet how someone got your information. We started checking our own systems on [date], and we'll tell you if we find that information we hold about you was involved.

Here is what we're doing for your return: [next step and date].

Here is what you can do now:
1. If you get an IRS letter, follow it right away and send us a copy through [portal].
2. Go to IdentityTheft.gov for the steps that fit what happened to you.
3. Ask the IRS for an Identity Protection PIN when its online system is open. It's a six-digit number that helps stop someone else from filing with your Social Security number.

If you want to be sure this message is from us, call the office number you already have.

[Your name]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          One case usually can&apos;t tell you, because a Social Security number can be stolen from many places. If two or more
          clients have trouble close together, check your office today. The check below takes about an hour, by our
          estimate, and finding nothing doesn&apos;t prove your office is in the clear.
        </>
      }
      lead={
        <>
          For small tax offices with a rejected return, an unexpected IRS letter or a worried client, and no known break-in. If
          you already know someone got in, go to{" "}
          <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.irs4557, G.irs1345, G.irsBreach, G.irsLiaison, S.professionals, S.redFlags, S.individuals, S.victimHelp, S.fraudCopy,
        S.getPin, S.ptinCount, G.safeguardsWho, G.ftcParts, S.gmailActivity, S.gmailSettings, S.microsoftSignIns, G.microsoftHacked,
        S.outlookForwarding, S.outlookRules, S.windowsApps,
      ]}
      related={[
        "first-day-lost-laptop-suspicious-login",
        "tax-office-data-breach-who-to-tell",
        "client-return-rejected-already-filed",
        "efin-shows-too-many-returns",
      ]}
      next={{
        title: "Once this is sorted out, check the rest of your office",
        body: "If you found signs of a break-in, make your calls first. The free check can wait.",
      }}
      sections={[
        {
          title: "When to skip the check and get help now",
          body: (
            <>
              <P>Any one of these is enough to act on, even with no client complaint. The IRS lists them all as signs of data theft.</P>
              <List
                items={[
                  "The cursor moves or numbers change when nobody is touching the computer.",
                  "You're unexpectedly locked out of a computer or your network.",
                  "Clients answer emails you didn't send.",
                  "The IRS shows more returns under your EFIN, your e-file number, than you filed.",
                  "The IRS sends you transcripts you didn't order, or says your CAF number was compromised. That's the number it uses for your powers of attorney.",
                ]}
              />
              <P>
                <Cite s={[S.professionals, G.irsBreach, G.irs4557]} />
              </P>
              <P>
                If a computer is acting strangely, unplug its network cable and turn off its Wi-Fi, but leave it on so an expert can
                look. Then call your insurer and your IT person from a phone.{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login#if-there-s-a-strange-login">
                  What to do about a strange login
                </TextLink>{" "}
                has the next steps. For the count, see{" "}
                <TextLink href="/blog/efin-shows-too-many-returns">what to do when your EFIN shows too many returns</TextLink>. For a
                letter about your CAF number, see{" "}
                <TextLink href="/blog/caf-number-under-review">what to do when it&apos;s under review</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What each kind of case tells you about your office",
          body: (
            <>
              <P>
                Find the row that fits. The IRS lists the warning signs, but it doesn&apos;t say how many cases point to an office.
                The “how soon” column is our advice.
              </P>
              <Table
                caption="What a client's identity theft may say about your tax office, and how soon to check"
                head={["What happened", "What it may mean", "How soon to check your office"]}
                body={[
                  [
                    "One reject because a dependent was already claimed",
                    <>
                      It may be a family mix-up. The IRS says it could be “a misunderstanding, mistake or crime like identity theft or
                      fraud.” <Cite s={S.individuals} />
                    </>,
                    "First check the number and ask who else could have claimed the dependent. If nobody could have, use the next row.",
                  ],
                  [
                    "One reject because the main filer's or spouse's number was already used",
                    "If the number is right and nobody they know filed, someone may have stolen it. One case can't show from where.",
                    "Today, look for other cases and compare your EFIN count. Do the full check this week.",
                  ],
                  [
                    "Two or more of those rejects within a week or so",
                    <>
                      This matches the first clue on the IRS list: client returns “begin to reject.”{" "}
                      <Cite s={G.irs4557}>Publication 4557, page 8</Cite>
                    </>,
                    "Do the full check today. Don't wait for a third.",
                  ],
                  [
                    "Letter 5071C, 4883C, 5747C or 6331C to a client who hasn't filed",
                    <>
                      The IRS may have a suspicious return with their name and number on it. It lists these letters as a possible
                      sign of a data breach at a tax office. <Cite s={[S.victimHelp, G.irsBreach]} />
                    </>,
                    "One client: this week. Two or more, or one plus a reject: today.",
                  ],
                  [
                    "The same kind of letter to a client who has filed",
                    <>
                      The IRS may be asking about the return you sent. <Cite s={S.victimHelp} />
                    </>,
                    <>
                      Not a sign by itself. Help the client{" "}
                      <TextLink href="/blog/irs-identity-letter-client-5071c-4883c">answer the letter</TextLink>.
                    </>,
                  ],
                  [
                    "A refund to a client who hasn't filed, or a transcript or new IRS online account the client didn't ask for",
                    <>
                      Someone may be using their tax information. All three are on the IRS list. <Cite s={G.irs4557} />
                    </>,
                    "One client: this week. Two or more: today.",
                  ],
                  [
                    "A credit card or loan in the client's name, and no tax trouble",
                    "Many businesses could have held the details that were used. This points to a tax office less than the rows above.",
                    "Write it down, and see if other clients report the same thing.",
                  ],
                ]}
              />
              <P>
                Help the client either way.{" "}
                <TextLink href="/blog/client-return-rejected-already-filed">What to do about a rejected return</TextLink>{" "}covers
                the forms and deadlines.
              </P>
            </>
          ),
        },
        {
          title: "The one-hour check",
          body: (
            <>
              <P>
                This is sized for an office of one or two people. Allow more time for each extra mailbox and computer. Use a
                computer that&apos;s behaving normally, and type web addresses yourself. Take a picture of anything odd before you
                change it. Don&apos;t open a suspicious link or file to see what it does.
              </P>
              <Table
                caption="One-hour check of a small tax office for signs of a break-in, with our time estimates"
                head={["Check", "Where to look", "What needs explaining"]}
                body={[
                  [
                    "1. Other clients (10 minutes)",
                    "This season's rejects in your tax software. Then ask everyone who answers the phone about letters and calls.",
                    "A second client with the same trouble.",
                  ],
                  [
                    "2. EFIN and PTIN counts (10 minutes)",
                    <>
                      Your e-file application at IRS.gov, under EFIN Status. <Cite s={G.irs4557}>Publication 4557, page 9</Cite>{" "}
                      Then each preparer&apos;s PTIN account, under Returns per PTIN. <Cite s={S.ptinCount} />{" "}
                      If a count isn&apos;t there, write that down and go on.
                    </>,
                    <>
                      More accepted returns than you filed. Both counts are updated weekly, so a match today can miss recent
                      ones. <Cite s={[S.professionals, S.ptinCount]} />
                    </>,
                  ],
                  [
                    "3. Email sign-in history (10 minutes)",
                    <>
                      Gmail on a computer: Details, at the bottom right. <Cite s={S.gmailActivity} />{" "}
                      Microsoft 365: your My Account page, then Recent Activity. <Cite s={S.microsoftSignIns} />{" "}
                      Do every mailbox.
                    </>,
                    "A sign-in from a device, browser or time nobody recognizes. Include any where the password worked and the second step failed. The place shown can be wrong, especially for phones, so don't go by that alone.",
                  ],
                  [
                    "4. Email rules and forwarding (5 minutes)",
                    <>
                      Gmail: See all settings, then the Accounts, Filters and Forwarding tabs. <Cite s={S.gmailSettings} />{" "}
                      Outlook in a web browser: Settings, Mail, then look at both Rules and Forwarding.{" "}
                      <Cite s={[S.outlookRules, S.outlookForwarding]} />
                    </>,
                    <>
                      Mail going to an address you don&apos;t know, or a stranger with access to the mailbox. Rules you didn&apos;t
                      make that delete mail or move it to Notes, Junk Email or RSS Subscriptions.{" "}
                      <Cite s={[G.microsoftHacked, S.gmailSettings]} />
                    </>,
                  ],
                  [
                    "5. Tax software and portal (5 minutes)",
                    <>
                      The user list, the sign-in history if there is one, and the list of returns sent.{" "}
                      <TextLink href="/blog/who-opened-client-return-activity-log">More on activity logs</TextLink>.
                    </>,
                    "A user you don't know, a former employee who still has a login, or a return nobody here sent.",
                  ],
                  [
                    "6. Remote access programs (10 minutes)",
                    <>
                      On each Windows computer: Start, Settings, Apps, Installed apps. <Cite s={S.windowsApps} />{" "}
                      On a Mac, look in Applications.
                    </>,
                    "A program that lets someone connect from outside and that nobody can explain. Ask your IT person before you remove it, because it may be theirs. If they don't know it either, treat it as a sign.",
                  ],
                  [
                    "7. Bank details (5 minutes)",
                    "The refund account on the affected clients' returns and your last ten returns. Compare each with what the client gave you.",
                    "An account that doesn't match, or one account on returns for unrelated clients.",
                  ],
                  [
                    "8. Your staff (5 minutes)",
                    "Ask each person: Did you click a link and sign in? Let someone connect to your computer? Lose a phone, laptop or paper file? Send something to the wrong person?",
                    "Any yes. Thank them for telling you.",
                  ],
                ]}
              />
              <P>
                Menu names change, so ask the maker&apos;s support line if yours look different. If you find something you
                can&apos;t explain, stop there. An expert should do the rest. The one exception is a strange sign-in: look at that
                mailbox&apos;s rules and forwarding before you stop, so you can turn off anything that is still sending mail out.
              </P>
              <CopyText title="One-hour check sheet" text={CHECK_SHEET} />
            </>
          ),
        },
        {
          title: "What do the affected clients have in common?",
          body: (
            <>
              <P>
                With two or more cases, make a list. For each client, write down who prepared the return, how their documents reached you, which
                years you have, and who else handles their information. Then look at clients who had no trouble. If they
                share the same thing, it tells you less.
              </P>
              <Table
                caption="What clients with stolen identities share, and where to look next"
                head={["What they share", "Where to look next"]}
                body={[
                  ["The same preparer at your office", "That person's mailbox, computer and logins."],
                  ["They all emailed documents to you", "The mailbox that got them, including its rules and forwarding."],
                  ["They all used your portal, and clients who didn't are fine", "The portal's user list and sign-in history. Call the company that runs it."],
                  ["They're former clients, or all from one past year", "Old computers, backup drives, a retired program, and paper files."],
                  ["The same employer, school or family", "It may have started there. Finish your own check anyway."],
                  ["Nothing you can find", "You can't tell yet. See the next section."],
                ]}
              />
              <P>
                The false return can help later. If the client was listed on it as the main filer or spouse, they can ask the IRS for
                a transcript of it with some information blacked out. The IRS says it will show enough to tell how their information
                was used. Details that were only in your file could point toward your office. Don&apos;t wait for it, though. As of
                November 30, 2026, the IRS said these requests were taking 541 days on average. <Cite s={S.fraudCopy} />
              </P>
            </>
          ),
        },
        {
          title: "Signs found, nothing found, or can't tell",
          body: (
            <>
              <Table
                caption="Three results of checking a tax office for a break-in, and what to do after each"
                head={["Result", "What to do"]}
                body={[
                  [
                    "Signs found",
                    <>
                      Save your pictures. Then, from a clean computer, change the account&apos;s password, sign it out everywhere, and
                      turn off any rule or forwarding you didn&apos;t set up. The same day, call your
                      insurer, an attorney, your <Src s={G.irsLiaison}>IRS Stakeholder Liaison</Src>{" "}and your tax
                      software company. Don&apos;t wipe or repair a computer until your insurer or an expert says so.
                    </>,
                  ],
                  [
                    "Nothing found, one client",
                    "File the check sheet. Compare your EFIN count every week and repeat the check if a second client has trouble.",
                  ],
                  [
                    "Nothing found, two or more clients",
                    "Treat this as “can't tell.” A group of cases still needs an explanation.",
                  ],
                  [
                    "Can't tell",
                    "Ask your insurer today whether your policy pays for a computer expert to look. We'd call the IRS liaison that day too, and say it's a suspicion. Save your histories and reports now, before they expire.",
                  ],
                ]}
              />
              <P>
                Before you report, know that the IRS says its data breach team will deactivate your EFIN, and that you then ask for a
                new one. <Cite s={G.irsBreach} />{" "}That stops a thief from using it, and it also interrupts your e-filing. If all you
                have is a suspicion, ask the liaison what happens next. Don&apos;t let this delay a report you have to make.{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell#expect-your-efin-to-be-turned-off">
                  How to plan for a turned-off EFIN
                </TextLink>.
              </P>
              <P>
                Finding nothing isn&apos;t proof. Gmail&apos;s page shows only the last 10 internet addresses that opened the
                mailbox, and some thieves leave little to see. <Cite s={S.gmailActivity} />{" "}
                In 2024 the IRS commissioner said that some tax professionals who were broken into “didn&apos;t realize it for
                weeks.” <Cite s={S.redFlags} />
              </P>
            </>
          ),
        },
        {
          title: "When you have to report it",
          body: (
            <>
              <P>
                <strong className="text-white">The IRS.</strong>{" "}Offices that e-file individual returns must report a security
                incident “as soon as possible but not later than the next business day after confirmation of the incident.” The
                IRS counts any event that “can result in an unauthorized disclosure, misuse, modification, or destruction of
                taxpayer information.” <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
              </P>
              <P>
                The publication doesn&apos;t say when an incident counts as confirmed, or whether a group of rejects is one. You
                don&apos;t have to be certain to call. The IRS says to act quickly “if you think client information has been
                stolen.” <Cite s={G.irsBreach} />
              </P>
              <P>
                <strong className="text-white">The FTC.</strong>{" "}Its Safeguards Rule covers tax preparers. If someone got into unencrypted
                client information without permission, the rule presumes they took it, unless you have reliable evidence that they
                didn&apos;t or couldn&apos;t. <Cite s={G.safeguardsWho}>16 CFR 314.2(h) and (m)</Cite>{" "}
                If that involves 500 or more people, you must tell the FTC as soon as possible, and no later than 30 days after you
                or anyone who works for you first knew. <Cite s={G.ftcParts}>314.4(j)</Cite>
              </P>
              <P>
                States have their own notice laws. Ask an attorney which ones apply and what day to count from, even if only one
                client is involved.{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell#every-deadline-on-one-timeline">
                  All the deadlines on one timeline
                </TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What to tell the client before you know",
          body: (
            <>
              <P>
                Say what you know and what you&apos;re doing. Don&apos;t say “it wasn&apos;t us,” because you can&apos;t show that
                yet. Don&apos;t say it was, either, until you have a reason to think so. Don&apos;t name another company, and
                don&apos;t mention other clients. If you haven&apos;t checked your email yet, or found something wrong with it, call
                instead of writing. Someone in your mailbox could read the message.
              </P>
              <CopyText title="First message to the client" text={FIRST_MESSAGE} />
              <P>
                The IRS&apos;s online PIN system is offline until mid-January 2027. <Cite s={S.getPin} />{" "}
                Don&apos;t give clients your IRS liaison&apos;s number. The IRS asks you not to. <Cite s={G.irsBreach} />
              </P>
              <H>When you have an answer</H>
              <List
                items={[
                  <>
                    <strong className="text-white">You found nothing.</strong>{" "}You could say: “We checked our email, tax
                    software, computers and e-file counts on [date] and found no sign that someone got in. That doesn&apos;t rule
                    it out, so we&apos;re still watching.” Change the list to match what you really checked.
                  </>,
                  <>
                    <strong className="text-white">You found signs.</strong>{" "}Talk to your attorney and insurer before you write
                    about the cause. Some notices to clients may have set wording and deadlines.
                  </>,
                  <>
                    <strong className="text-white">The client asks you to pay for something, or mentions a lawyer.</strong>{" "}Keep
                    helping with the return. Call your insurer and an attorney before you answer that part.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "A filled-in log",
          body: (
            <>
              <P>
                This office, its people and its clients are made up. Two preparers work there. Their check turned up a sign in the
                first 35 minutes, so they stopped and made calls.
              </P>
              <CopyText title="Check log, filled in for a made-up office" text={FILLED_LOG} />
              <P>
                The three clients had one mailbox in common, and that&apos;s where the rule was. The EFIN count matched,
                because a thief can file with stolen client details without using your EFIN.
              </P>
            </>
          ),
        },
        {
          title: "What to keep, and what to do next",
          body: (
            <Numbered
              items={[
                {
                  title: "Keep the log, even if you found nothing",
                  body: (
                    <p>
                      Put it with your <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>. If another client calls in
                      March, you&apos;ll know what you checked in February.
                    </p>
                  ),
                },
                {
                  title: "Keep a running list of client cases",
                  body: <p>Give one person the job. Note the client, the date, what happened, and who prepared the return.</p>,
                },
                {
                  title: "Compare your counts every week",
                  body: (
                    <p>
                      The IRS advises weekly checks of EFIN and PTIN totals. <Cite s={G.irs4557} />
                    </p>
                  ),
                },
                {
                  title: "Close what the check turned up",
                  body: (
                    <p>
                      Remove old users, and turn on a second login step wherever it was missing.{" "}
                      <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Which logins need one</TextLink>. If you found signs
                      of a break-in, don&apos;t delete, uninstall or wipe anything until the expert says so.
                    </p>
                  ),
                },
              ]}
            />
          ),
        },
      ]}
    />
  );
}

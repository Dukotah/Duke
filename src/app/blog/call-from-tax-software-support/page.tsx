import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "call-from-tax-software-support";
export const metadata = guideMetadata(SLUG);

const S = {
  ftcTech: {
    label: "the FTC on tech support scams",
    href: "https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams",
  },
  microsoftScams: {
    label: "Microsoft on support scams",
    href: "https://support.microsoft.com/en-us/support/protect-yourself-from-online-scams-and-attacks",
  },
  quickAssist: {
    label: "Microsoft on Quick Assist",
    href: "https://support.microsoft.com/en-us/windows/apps/solve-pc-problems-remotely-using-quick-assist",
  },
  drakeSupport: { label: "Drake's support disclosure", href: "https://www.drakesoftware.com/teamviewer/" },
  intuitCalls: {
    label: "Intuit on fake QuickBooks support calls",
    href: "https://quickbooks.intuit.com/community/getting-the-most-out-of-quickbooks-11/is-that-really-quickbooks-support-calling-how-to-verify-and-report-a-scam-call-376256",
  },
  intuitShare: {
    label: "Intuit on QuickBooks screen sharing",
    href: "https://quickbooks.intuit.com/learn-support/en-us/help-article/remote-access/use-smartlook-share-screen-support-agents/L9qN7BuTP_US_en_US",
  },
  cisaRemote: {
    label: "CISA on misuse of remote support programs",
    href: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-025a",
  },
  irs2016: {
    label: "the IRS warning of April 15, 2016",
    href: "https://www.irs.gov/newsroom/new-tax-scam-targeting-tax-professionals",
  },
} as const satisfies Record<string, Source>;

const CARD = `SOMEONE WANTS TO CONNECT TO THIS COMPUTER

1. THEY CALLED US
Say: "We don't let callers connect. I'll call support myself."
Hang up. Open the software and use the phone number in its Help menu.
Don't use a number the caller gave you.
Tell [name].

2. WE CALLED THEM, AND THE CALL IS REAL
Before: write down their name and the case number. Check that the latest backup ran. Close client files, email, the password manager and any browser tab you don't need.
Share one window, not the whole screen, if you get the choice. Use a sample return.
Type passwords yourself. Never read out a sign-in code.
Stay and watch. End it yourself if anything looks wrong.
After: check that sharing has stopped. Remove any program they added.

3. WE LET SOMEONE IN AND NOW WE'RE NOT SURE
Hang up. Unplug the network cable and turn off Wi-Fi.
Leave the computer on. Don't use it or delete anything.
From another device, change the passwords for email, tax software and the bank.
Call [person in charge]: [phone]
Call [IT person]: [phone]
Call [insurer]: [phone, policy number]
IRS Stakeholder Liaison: [phone]`;

const LOG = `REMOTE SUPPORT RECORD

Date: [date]     Computer: [name]     Our person: [name]
Company: [name]     Their person: [name]     Case number: [number]
We called them at: [number, and where we found it]
Reason: [problem]
Started: [time]     Ended: [time]
What they could see: [one window / whole screen]. Did they control the mouse? [yes / no]
Client information on the screen: [none / whose]
Program added: [name]     Removed: [date, time]
Settings they changed: [list]
Files we sent them: [none / list]
Anything odd: [notes]`;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          If they called you, don&apos;t let them connect. Hang up, then call the company at the number inside your software or on
          a bill you already have. If you already let them in, take the computer off the internet, leave it on, and change your
          passwords from another device.
        </>
      }
      lead="For anyone who answers the phone in a small tax office. It covers the surprise call, the support session you asked for, and the caller you now doubt."
      read="December 28, 2026"
      sources={[
        S.ftcTech, S.microsoftScams, S.intuitCalls, S.drakeSupport, S.intuitShare, S.quickAssist, S.cisaRemote,
        S.irs2016, G.ftcBreachGuide, G.irsBreach, G.irsLiaison, G.irs1345, G.safeguardsWho, G.ftcParts, G.taxExceptions,
      ]}
      related={[
        "tax-office-data-breach-who-to-tell",
        "remote-access-to-tax-office-computers",
        "is-this-caller-really-your-client",
        "email-asking-for-efin-letter",
      ]}
      next={{
        title: "Get ready before the next call",
        body: "The free check asks plain questions about your office, including logins and who you'd call. If a stranger has been in your computer today, make the calls on this page first.",
      }}
      sections={[
        {
          title: "Already let them in? The first ten minutes",
          body: (
            <>
              <P>Do these in order. Ten minutes is our estimate for the first five steps.</P>
              <Numbered
                items={[
                  {
                    title: "Hang up",
                    body: <p>You don&apos;t owe them a reason. If they call back, don&apos;t answer.</p>,
                  },
                  {
                    title: "Take the computer off the internet",
                    body: (
                      <p>
                        Unplug the network cable and turn off Wi-Fi. That cuts the connection. If you can&apos;t find how to do
                        either, unplug the internet box for the whole office.
                      </p>
                    ),
                  },
                  {
                    title: "Leave it on, and stop using it",
                    body: (
                      <p>
                        The FTC tells businesses with a breach to take affected equipment offline at once, “but don&apos;t turn any machines off
                        until the forensic experts arrive.” <Cite s={G.ftcBreachGuide} />{" "}
                        Don&apos;t delete the program they used, either. It can help show what they did.
                      </p>
                    ),
                  },
                  {
                    title: "Change passwords from a different device",
                    body: (
                      <p>
                        Use a phone on its own data plan, or a computer the caller never touched. Start with email, because it can
                        reset the others. Then do tax software, IRS accounts, the bank and your password manager. Choose
                        “sign out everywhere” where you see it, and turn on a second step at sign-in.
                      </p>
                    ),
                  },
                  {
                    title: "Write down what happened",
                    body: (
                      <p>
                        Note when they called, the number and name they used, how long they were connected, what was open, and what
                        you typed or read out. Take a picture of the screen with your phone.
                      </p>
                    ),
                  },
                  {
                    title: "Make the calls",
                    body: (
                      <>
                        <p>
                          Call the person in charge of security at your office, then your insurer. Ask the insurer before you hire
                          anyone, because it may want you to use its experts. Then call your IT person and an attorney.
                        </p>
                        <p>
                          Call your tax software company at the number on your bill. Ask them to lock the account and look for
                          returns you didn&apos;t send. If a bank site was open, or you paid the caller, call the bank or card
                          company now.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                Don&apos;t go back to work on that computer after a clean virus scan. CISA, the federal cybersecurity agency, says
                remote support programs generally don&apos;t set off antivirus software. <Cite s={S.cisaRemote} />{" "}
                Let someone who does this for a living check it, along with any computer that shares files with it. They may tell
                you to erase it and start again.
              </P>
              <P>
                You may read advice to remove the program and run a scan right away. In a tax office, wait until your insurer
                or its expert says so.
              </P>
            </>
          ),
        },
        {
          title: "How to tell if a support call is real",
          body: (
            <>
              <P>
                Ask one question: did you call them, at a number you found yourself? If you didn&apos;t, nobody connects. Say “We
                don&apos;t let callers connect. I&apos;ll call support myself,” and hang up. You don&apos;t have to work out whether the
                caller is lying.
              </P>
              <P>
                The FTC says: “Legitimate tech companies won&apos;t contact you by phone, email, or text message to tell you
                there&apos;s a problem with your computer.” <Cite s={S.ftcTech} />{" "}
                Intuit says caller ID can be faked, and that remote access should only happen when you contacted them
                yourself and expect that step. It also says it may sometimes call about your account, so a real call is possible.
                Hanging up and calling back works either way. <Cite s={S.intuitCalls} />
              </P>
              <Table
                caption="What a caller who says they are tax software support may tell you, and what to do"
                head={["What the caller says", "What to do"]}
                body={[
                  [
                    "“We see a problem on your computer.”",
                    "Hang up. Call support yourself if you want to check.",
                  ],
                  [
                    "“I'm returning your call.”",
                    "If you did ask for help, get the case number and hang up. Call the number in your software and give them the case number.",
                  ],
                  [
                    "“You know it's us. It's on your caller ID.”",
                    "Hang up and call back. Caller ID can be faked. Knowing your name, your software or your EFIN isn't proof either.",
                  ],
                  [
                    "“You can't e-file until we fix this today.”",
                    "Hang up. Open the software yourself and look for a notice, or call support.",
                  ],
                  [
                    "“Read me the code we just sent you.”",
                    "Don't. That code can let someone sign in as you. If you've read it out, change that password now.",
                  ],
                  [
                    "“Go to this site and download our tool.”",
                    "Don't, unless you made the call. Close the page.",
                  ],
                ]}
              />
              <H>Where to find the right number</H>
              <P>
                Look in the software&apos;s Help menu, on your bill, or in your account after you type the company&apos;s address
                yourself. Don&apos;t take a number from a search ad, an email or a pop-up. Microsoft says its error and warning
                messages never include a phone number. <Cite s={S.microsoftScams} />
              </P>
              <P>Do the same when a caller says they&apos;re from your own IT company. Call the number you always use.</P>
            </>
          ),
        },
        {
          title: "What to do during a real support session",
          body: (
            <>
              <P>You made the call and the problem is real. Take about two minutes to get ready. That&apos;s our estimate.</P>
              <Numbered
                items={[
                  {
                    title: "Get a name and a case number",
                    body: <p>Write them down with the time and the number you called.</p>,
                  },
                  {
                    title: "Check your backup",
                    body: (
                      <p>
                        Make sure the latest one ran. Drake&apos;s terms say you&apos;re responsible for backing up everything
                        before a session. <Cite s={S.drakeSupport} />
                      </p>
                    ),
                  },
                  {
                    title: "Close everything else",
                    body: (
                      <p>
                        Close client files, email, your password manager, chat windows and any browser tab you don&apos;t need. Turn over paper files if
                        a camera is on.
                      </p>
                    ),
                  },
                  {
                    title: "Share one window and open a sample return",
                    body: (
                      <p>
                        If the tool lets you pick, share only the tax software. Show the problem on a made-up client. If it only
                        happens on one real return, open that one and no others.
                      </p>
                    ),
                  },
                  {
                    title: "Say yes to one thing at a time",
                    body: (
                      <p>
                        Seeing your screen and controlling your mouse are often two separate permissions. Allow control only if
                        they need it. Ask them not to set up access that works when you&apos;re away.
                      </p>
                    ),
                  },
                  {
                    title: "Type passwords yourself",
                    body: (
                      <p>
                        A code that starts the screen share is normal on a call you made. A code that signs you in to an account
                        is different, and nobody else should hear it.
                      </p>
                    ),
                  },
                  {
                    title: "Stay and watch",
                    body: (
                      <p>
                        If they open client files or anything that has nothing to do with the problem, stop the session and call
                        the company back.
                      </p>
                    ),
                  },
                  {
                    title: "End it yourself",
                    body: (
                      <p>
                        Click stop or leave, close the tool, and check that sharing has ended. Remove whatever was installed, and
                        fill in the record below.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "What support can see on your computer",
          body: (
            <>
              <P>It depends on the tool and on what you choose to share. This is what three makers say about their own.</P>
              <Table
                caption="What remote support can see and control, according to Drake, Intuit and Microsoft"
                head={["Tool", "What they can see or control", "How you stop it"]}
                body={[
                  [
                    "Drake support",
                    <>
                      With your consent, Drake can connect to your computer and view your screen. It may need to install software or change settings. Things behind a password
                      stay closed unless you type it. Drake says its staff “will never ask you for your personal password.” It
                      also recommends closing documents with personal data first. <Cite s={S.drakeSupport} />
                    </>,
                    "Click STOP SHARING at the lower left of the window.",
                  ],
                  [
                    "QuickBooks Online screen share",
                    <>
                      The support person sees QuickBooks in your browser, but not your desktop or other tabs. They can scroll and draw on the page for you.{" "}
                      <Cite s={S.intuitShare} />
                    </>,
                    "Select Stop share, then Stop screen share.",
                  ],
                  [
                    "Intuit Meeting app, often used for QuickBooks Desktop",
                    <>
                      You pick a window or the whole screen. If you share the whole screen, they see everything on it. Intuit says they can&apos;t take over your mouse, or download and open your files. <Cite s={S.intuitShare} />
                    </>,
                    "Select Stop share, then Stop screen share.",
                  ],
                  [
                    "Microsoft Quick Assist, built for helping people you know",
                    <>
                      The helper sees your screen. They can ask for full control, and you decide. Microsoft says to use it
                      only with people you trust. <Cite s={S.quickAssist} />
                    </>,
                    "Select Cancel control to take back the mouse. Select Leave to end it.",
                  ],
                ]}
              />
              <P>
                We couldn&apos;t confirm this for ProSeries, Lacerte, TaxSlayer Pro or CCH. If you use one of those, ask before you
                connect: “What can you see, can you control my
                computer, and what gets left behind?”
              </P>
            </>
          ),
        },
        {
          title: "How to find and remove a leftover support program",
          body: (
            <>
              <P>
                Some support tools stay on the computer after the call. If one can still accept connections, it&apos;s a way back in.
                These steps are for tidying up after a real session.
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Look for it.</strong>{" "}Check the list of installed programs, the Downloads
                    folder, the desktop and the icons by the clock. Some of these programs run without being installed, so the list
                    can miss them. <Cite s={S.cisaRemote} />{" "}
                    <TextLink href="/blog/remote-access-to-tax-office-computers">Our remote access guide</TextLink>{" "}
                    shows where to click on Windows and Mac, and names to look for.
                  </>,
                  <>
                    <strong className="text-white">Ask before you remove one.</strong>{" "}Your IT company may use a program like this to
                    look after your computers.
                  </>,
                  <>
                    <strong className="text-white">Restart and look again.</strong>{" "}If it comes back, call your IT person.
                  </>,
                ]}
              />
              <P>
                If nobody can explain a program, don&apos;t uninstall it. Take the computer off the internet, leave it on, and go to{" "}
                <TextLink href="#already-let-them-in-the-first-ten-minutes">the first ten minutes</TextLink>. Do the same if the cursor moves by itself when nobody is helping you, which the IRS lists as a sign of a breach. <Cite s={G.irsBreach} />
              </P>
              <P>
                In April 2016 the IRS warned of criminals who took remote control of preparers&apos; computers, filed client returns
                and sent the refunds to their own accounts. <Cite s={S.irs2016} />{" "}
                After a bad call, it&apos;s worth{" "}
                <TextLink href="/blog/efin-shows-too-many-returns">checking your EFIN for returns you didn&apos;t send</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "When you have to report a fake support call",
          body: (
            <>
              <P>
                If you hung up and gave them nothing, the call didn&apos;t open your files to anyone. A stranger connected to a computer with client files on it may be one,
                even if you didn&apos;t see them copy anything.
              </P>
              <Table
                caption="What to do after a fake tax software support call, by what happened"
                head={["What happened", "What to do"]}
                body={[
                  ["You hung up, and gave them nothing", "Tell everyone in the office. Tell the real software company if you like."],
                  [
                    "You gave a password or a sign-in code",
                    "Change it from another device, sign out everywhere, and look at recent activity. If someone got in, follow the next row.",
                  ],
                  [
                    "They saw client information, or controlled the computer",
                    "Follow the first ten minutes above. Call your insurer, an attorney and your IRS Stakeholder Liaison the same day.",
                  ],
                  [
                    "It was the real company, on a call you made",
                    "Fill in the record. If they opened client files they had no reason to see, ask your attorney.",
                  ],
                ]}
              />
              <H>The IRS: the next business day</H>
              <P>
                If you&apos;re an authorized e-file provider for individual returns, you must report a security incident to the IRS “as soon as possible but not later
                than the next business day after confirmation of the incident.” That includes an event that “can result in an
                unauthorized disclosure” of taxpayer information. <Cite s={G.irs1345}>Publication 1345, page 6</Cite>{" "}
                It doesn&apos;t say what counts as confirmation. Our suggestion is to call the liaison the same day and ask. The number is on{" "}
                <Src s={G.irsLiaison}>the IRS contact list</Src>.
              </P>
              <H>The FTC: 500 or more people</H>
              <P>
                Tell the FTC as soon as possible, and no later than 30 days after you find out, if someone got unencrypted information on at least 500 people without permission.{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(j)</Cite>{" "}
                The rule presumes that information someone got into was taken, unless you have reliable evidence that it wasn&apos;t.{" "}
                <Cite s={G.safeguardsWho}>314.2(m)</Cite>{" "}
                Don&apos;t count on the computer&apos;s encryption here. Files you can open while you&apos;re signed in may be open to
                someone sharing your screen, too.
              </P>
              <P>
                States have their own laws and deadlines.{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who to tell, and by when</TextLink>{" "}
                has each notice, and your attorney can say which ones apply.
              </P>
            </>
          ),
        },
        {
          title: "A card to print and keep by the phone",
          body: (
            <>
              <P>Fill in the names and numbers now. Put a copy at every desk where someone answers calls.</P>
              <CopyText title="Desk card: support calls" text={CARD} />
            </>
          ),
        },
        {
          title: "What to write down after a support session",
          body: (
            <>
              <P>
                The FTC rule doesn&apos;t mention a record of support calls. We suggest one. If you later find a strange program, it can help show who put it there.
              </P>
              <CopyText title="Remote support record" text={LOG} />
              <Example title="Example: a made-up office">
                <P>
                  Rosa runs the front desk at an invented three-person office. A man calls and says he&apos;s from their tax
                  software company and needs to connect to fix e-filing. She says the line on the card and hangs up.
                </P>
                <P>
                  She opens the software, finds the support number in the Help menu and calls. Support has no record of a problem
                  or a call. She tells the other two what he said, and writes the time and his number in the log. No one connected and she gave him nothing, so no client information got out.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "How support companies fit in your security plan",
          body: (
            <>
              <P>
                Under the FTC rule, a company that&apos;s allowed to see client information while it works for you is a service
                provider. <Cite s={G.safeguardsWho}>16 CFR 314.2(r)</Cite>{" "}
                You have to choose it with care, have a contract that requires it to protect the information, and check on it from time to time. <Cite s={G.ftcParts}>314.4(f)</Cite>{" "}
                <TextLink href="/blog/does-tax-software-cover-your-wisp">Does your tax software cover your WISP?</TextLink>{" "}
                shows how to do that with a large company. Put your rule about support calls in{" "}
                <TextLink href="/blog/what-is-a-wisp">your written security plan</TextLink>.
              </P>
              <P>
                There&apos;s a separate federal tax privacy rule. It covers showing tax return information to contractors who maintain
                or repair tax software and equipment, and it calls for a written notice to the people who will see it.{" "}
                <Cite s={G.taxExceptions}>26 CFR 301.7216-2(d)(2)</Cite>{" "}
                Ask an attorney how it applies to a support call. A sample return avoids showing a client&apos;s information at all.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

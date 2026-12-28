import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "remote-access-to-tax-office-computers";
export const metadata = guideMetadata(SLUG);

const S = {
  irsTakeover: { label: "IRS news release IR-16-119", href: "https://www.irs.gov/pub/irs-news/ir-16-119.pdf" },
  cisaRemote: {
    label: "CISA's guide to remote access software",
    href: "https://www.cisa.gov/sites/default/files/2023-06/Guide%20to%20Securing%20Remote%20Access%20Software_clean%20Final_508c.pdf",
  },
  windowsApps: {
    label: "Microsoft on removing programs",
    href: "https://support.microsoft.com/en-us/windows/apps/uninstall-or-remove-apps-and-programs-in-windows",
  },
  windowsRemote: {
    label: "Microsoft on turning on Remote Desktop",
    href: "https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access",
  },
  windowsOutside: {
    label: "Microsoft on connecting from outside",
    href: "https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-outside-access",
  },
  quickAssist: {
    label: "Microsoft on Quick Assist",
    href: "https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist",
  },
  chromeRemote: {
    label: "Google on Chrome Remote Desktop",
    href: "https://support.google.com/chrome/answer/1649523?hl=en",
  },
  macSharing: {
    label: "Apple on screen sharing",
    href: "https://support.apple.com/guide/mac-help/turn-screen-sharing-on-or-off-mh11848/mac",
  },
} as const satisfies Record<string, Source>;

const STAFF = `WORKING FROM OUTSIDE THE OFFICE

Who: [Maria Lopez, preparer]. Nobody else on staff connects from outside.
What she can reach: [her own office computer, Office-2, through the office VPN]. The VPN runs on [the office router].
From which computer: only [the office laptop, Laptop-1]. Not a family computer, and not public Wi-Fi.
Second step: [a code from the sign-in app on her phone], every time she connects to the VPN.
Files: client files stay on [the office computer]. She does not save or print them at home.
Hours: [7 a.m. to 9 p.m. during tax season, and office hours the rest of the year]. The VPN is set to refuse connections at other times.
Checking: [Dana Reed] looks at the VPN sign-in record every [Monday] and writes down the date and anything odd.
If the laptop or phone is lost, or a sign-in looks wrong: she calls [Dana] right away, and [Dana] turns off her VPN login.
When she leaves or changes jobs: [Dana] turns off the login the same day.

Approved by [Dana Reed] on [January 11, 2027].`;

const IT = `OUTSIDE IT SUPPORT

Who: [Sam Ortiz of Example IT]. Anyone else from the company needs [Dana's] approval first.
What he can reach: [all three office computers]. He has no login to our tax software, email or IRS accounts.
How: [name of remote tool], with his own named login and a second step. No shared login.
When: access is off until we ask. [Dana] turns it on for one session and turns it off when the work ends.
How we check it's him: if he calls us, we hang up and call [the number on his contract].
During the session: client files are closed, and someone in the office watches the screen.
Record: every session goes in our session log the same day.
Contract: signed [January 4, 2027]. It says how his company protects our client information. We review his access every [January and July].
When we stop using him: we remove the tool from every computer, turn off his login and change any password he knew.

Approved by [Dana Reed] on [January 11, 2027].`;

const ALWAYS_ON = `When: [Example IT]'s tool stays on so it can install updates and watch for problems at night. We have agreed in writing that they won't open a computer's screen or files unless we ask or there is an emergency. They tell us the same day if they do.
Record: they send us a list of their connections every [month]. [Dana] compares it with our session log.`;

const EVENINGS = `Some of us work evenings and weekends when nobody is at the office, so remote access can be on when the office is empty. Only the people named in this plan can connect, each with their own login and a second step. Connections are refused between [9 p.m. and 7 a.m.]. [Dana Reed] checks the sign-in records every [Monday] and gets an alert when [someone signs in from a new device]. Nobody watches the connections live.`;

const SOLO = `I work alone. When I connect to my office computer, nobody is there. I am the only person who can connect, with my own login and a second step. I turn remote access off when I don't expect to need it. I check the sign-in record every [Monday]. Nobody watches it live.`;

const OFF = `Nobody connects to our computers from outside the office. Remote Desktop and screen sharing are turned off, and we removed the remote tools we found. We check each computer again every [January and July].`;

const LOG = `REMOTE SESSION LOG

Date:
Who connected, and from which company:
Who asked for it, and why:
Which computer:
Time started and time ended:
What was changed or installed:
Were any client files opened or copied? Which ones:
Who watched:
Access turned off afterward? Checked by:`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Only people named in your security plan should connect, each with their own login and a second step. For staff at home,
          use tax software that runs online, or an office laptop that connects through an office VPN, a private link to your
          network. Keep your IT person&apos;s access off until you ask for help.
        </>
      }
      lead={
        <>
          For small tax offices where someone works from home, or an IT person connects to fix things. Start by finding what&apos;s
          already on your computers.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.ftcParts, G.safeguardsWho, G.ftcExempt, G.irsTemplate, G.irs4557, S.irsTakeover, S.cisaRemote, G.cisaRansomware,
        S.windowsApps, S.windowsRemote, S.windowsOutside, S.quickAssist, S.chromeRemote, S.macSharing,
      ]}
      related={[
        "call-from-tax-software-support",
        "limit-remote-preparer-to-their-clients",
        "home-based-tax-preparer-wisp",
        "mfa-for-tax-preparers-which-logins",
      ]}
      next={{ title: "See what else your plan should cover" }}
      sections={[
        {
          title: "Find the remote tools already on your computers",
          body: (
            <>
              <P>
                A remote tool lets someone see and control a computer from somewhere else. One may be left over from an old IT
                company or a support call. In 2016 the IRS warned that thieves were using remote technology to take over
                preparers&apos; computers and file returns. It told offices to review the remote software their staff and IT support use.{" "}
                <Cite s={S.irsTakeover} />
              </P>
              <P>Do this on each computer, including laptops at home. Write down what you find before you remove anything.</P>
              <Numbered
                items={[
                  {
                    title: "Read the list of installed programs",
                    body: (
                      <>
                        <p>
                          On Windows 11, open Start, Settings, Apps, Installed apps. <Cite s={S.windowsApps} />{" "}
                          On a Mac, open the Applications folder.
                        </p>
                        <p>
                          Names to look for include AnyDesk, Atera, Chrome Remote Desktop, ConnectWise Control or ScreenConnect,
                          GoToMyPC, Kaseya, LogMeIn, N-able, RemotePC, Splashtop, TeamViewer and Zoho Assist. These are ordinary
                          products. All but Chrome Remote Desktop are on a federal list of tools that attackers may also use.{" "}
                          <Cite s={S.cisaRemote} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Check the remote setting built into the computer",
                    body: (
                      <>
                        <p>
                          On Windows, open Start, Settings, System, Remote Desktop. If nobody uses it, turn it off. Windows Home
                          can&apos;t be reached this way. <Cite s={S.windowsRemote} />
                        </p>
                        <p>
                          On a Mac, open the Apple menu, System Settings, General, Sharing. If nobody uses Screen Sharing
                          or Remote Management, turn them off. <Cite s={S.macSharing} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Check for Chrome Remote Desktop online too",
                    body: (
                      <p>
                        In Chrome, sign in to each Google account the office uses and go to remotedesktop.<wbr />google.com/access. It lists the
                        computers that account can reach. A computer someone set up under their own account may not show, so check the
                        program list on each computer too. Google&apos;s page shows how to disable one and how to uninstall the
                        program. <Cite s={S.chromeRemote} />
                      </p>
                    ),
                  },
                  {
                    title: "Ask who can get in through the router",
                    body: (
                      <p>
                        Ask your IT person two things. Is Remote Desktop open to the internet through our router? Who has a VPN
                        login? Microsoft says opening a computer to the internet that way “isn&apos;t recommended.”{" "}
                        <Cite s={S.windowsOutside} />{" "}If yours is open, have it closed now, and
                        ask them to check whether anyone got in.
                      </p>
                    ),
                  },
                  {
                    title: "Decide on each one",
                    body: (
                      <p>
                        For each tool, write who uses it and why. If it belongs to your current IT company, ask them before you
                        remove it, because updates or backups may run through it. Remove the ones you recognize and no longer need, and
                        turn off the logins that went with them. If nobody can explain a tool, don&apos;t remove it. Follow the
                        stop steps just below.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                <strong className="text-white">Stop if you see signs of a break-in.</strong>{" "}
                Examples are a tool nobody can explain, a mouse that moves by itself, or returns you didn&apos;t file.
                Disconnect that computer from the internet, leave it on, and don&apos;t delete anything. Get an IT security person to look, and
                follow <TextLink href="/blog/first-day-lost-laptop-suspicious-login">our first-day steps</TextLink>.
              </P>
              <P>
                A clean list doesn&apos;t prove nobody can connect. Some remote programs run without being installed, so they
                won&apos;t show up. <Cite s={S.cisaRemote} />{" "}Look in the Downloads folder, on the desktop and by the clock too. If
                you&apos;re unsure, have someone qualified check.
              </P>
            </>
          ),
        },
        {
          title: "Three ways to work from home, compared",
          body: (
            <>
              <P>
                Pick by where your tax software and files are now. If both are already online, you may not need to reach an office
                computer at all.
              </P>
              <Table
                caption="Three ways for tax office staff to work from home, with where files stay and where the second login step goes"
                head={["Way to work from home", "Where client files stay", "Where the second step goes", "What to watch"]}
                body={[
                  [
                    "Online tax software and storage. You sign in through a browser, and nobody connects to the office.",
                    "With the software company, until someone downloads or prints a file.",
                    "On each login: tax software, storage and email.",
                    "Downloads on a home computer. Use an office laptop.",
                  ],
                  [
                    "A remote tool. You see and control your office computer from a laptop.",
                    "On the office computer, unless you copy, print or save a file at home.",
                    "On the account that opens the tool.",
                    "The office computer stays on, and the tool can be reached from anywhere. Lock the computer when you finish.",
                  ],
                  [
                    "An office VPN. A private, encrypted connection joins your laptop to the office network.",
                    "On the office computer or server. If you open a file straight from the server, a copy can land on the laptop.",
                    "On the VPN login.",
                    "The laptop joins your office network, so it needs updates and antivirus. So does the VPN equipment.",
                  ],
                ]}
              />
              <P>
                The FTC Safeguards Rule covers paid tax preparers. <Cite s={G.safeguardsWho}>314.2(h)</Cite>{" "}
                It doesn&apos;t name a product or pick a method. It does say to use multi-factor login, the second step, “for any individual accessing any information system.” The one exception is an equal or
                stronger control that the person in charge of your plan approves in writing. <Cite s={G.ftcParts}>314.4(c)(5)</Cite>{" "}
                It also asks you to encrypt client information you send over outside networks.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3)</Cite>
              </P>
              <P>
                The laptop matters as much as the connection. The IRS sample plan suggests a policy that no client
                information is stored on personal devices, and it names home computers.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 18</Cite>
              </P>
              <H>Is Chrome Remote Desktop safe for a tax office?</H>
              <P>
                It can be used carefully, but the PIN isn&apos;t enough. Google says sessions are fully encrypted and that you enter a PIN
                to reach the computer. <Cite s={S.chromeRemote} />{" "}
                A password and a PIN are both things you know. The FTC&apos;s definition needs two different kinds, such as
                something you know and something you have. <Cite s={G.safeguardsWho}>314.2(k)</Cite>{" "}
                So turn on 2-Step Verification for the Google account. Use an account the office controls, one per person.
              </P>
              <P>
                Google&apos;s help page doesn&apos;t say whether you get a record of who connected and when. Ask Google, or
                whoever manages your account, before you rely on it.
              </P>
              <H>Is Windows Remote Desktop safe?</H>
              <P>
                Don&apos;t open it straight to the internet. The federal security agency CISA says not to.{" "}
                <Cite s={G.cisaRansomware} />{" "}
                Microsoft says a VPN is preferable. <Cite s={S.windowsOutside} />{" "}
                Have your IT person put it behind an office VPN, with the second step on the VPN.
              </P>
            </>
          ),
        },
        {
          title: "Does a tax preparer need a VPN?",
          body: (
            <>
              <P>
                If staff connect to your office network, the IRS says yes. It says multi-factor login and a secure VPN
                “should be minimum standards for remote access to the firm&apos;s office network.”{" "}
                <Cite s={G.irs4557}>Publication 4557, page 7</Cite>{" "}
                That&apos;s IRS advice. The FTC rule doesn&apos;t mention VPNs.
              </P>
              <P>If staff only use online software, there&apos;s no office network to connect to.</P>
              <P>
                The word covers two different things. An <strong className="text-white">office VPN</strong>{" "}runs on your
                router, your server or a business service, and lets named people into your office network. A{" "}
                <strong className="text-white">store-bought VPN app</strong>, the kind sold for private browsing, sends your
                internet traffic through that company. On its own, that doesn&apos;t connect you to your office. Ask the seller, “Will this let my
                laptop reach my office computer, and can I require a second step for each person?”
              </P>
              <P>
                Publication 4557 doesn&apos;t say whether an encrypted remote tool can stand in for a VPN. The IRS sample plan
                sets a different standard: “tools that encrypt both the traffic and the authentication requests,” plus
                multi-factor login. <Cite s={G.irsTemplate}>Publication 5708, page 12</Cite>{" "}
                If you use a tool without a VPN, write in your plan why you chose it and how it&apos;s protected.
              </P>
            </>
          ),
        },
        {
          title: "Should your IT person have remote access?",
          body: (
            <>
              <P>
                Yes, if you need the help, but on tighter terms than staff. An IT login can often open every computer and change its
                settings. These limits are our suggestions unless a source follows them.
              </P>
              <Named
                items={[
                  {
                    name: "Off until you ask",
                    body: "You turn it on for a session, someone watches, and you turn it off. If a company looks after your computers every day, its tool may have to stay on. Then agree in writing on when they may open a screen or a file.",
                  },
                  {
                    name: "One login for each person",
                    body: (
                      <>
                        Three technicians means three logins, each with a second step. The rule asks for controls that log what
                        authorized users do. <Cite s={G.ftcParts}>314.4(c)(8)</Cite>{" "}
                        A shared login can&apos;t show which person it was.
                      </>
                    ),
                  },
                  {
                    name: "Only what the job needs",
                    body: (
                      <>
                        The rule limits people to the client information they need for their work.{" "}
                        <Cite s={G.ftcParts}>314.4(c)(1)</Cite>{" "}
                        Fixing a printer doesn&apos;t take a login to your tax software.
                      </>
                    ),
                  },
                  {
                    name: "A contract, and a check now and then",
                    body: (
                      <>
                        For a company that can reach client information, the rule asks you to choose one able to protect
                        it, require that protection by contract, and reassess it periodically.{" "}
                        <Cite s={G.ftcParts}>314.4(f)</Cite>{" "}
                        Ask an attorney about the contract wording.
                      </>
                    ),
                  },
                  {
                    name: "You call them",
                    body: (
                      <>
                        Don&apos;t let in anyone who calls you first. Hang up and use the number on your contract. We have{" "}
                        <TextLink href="/blog/call-from-tax-software-support">a separate guide to surprise support calls</TextLink>.
                      </>
                    ),
                  },
                ]}
              />
              <H>Keep a log of each session</H>
              <P>
                Your tool may not keep a record for you. Microsoft says its Quick Assist program leaves no logs on
                either person&apos;s device. <Cite s={S.quickAssist} />{" "}
                A short log fills that gap. Filling in a line takes about two minutes, by our estimate.
              </P>
              <Table
                caption="A filled-in remote session log for a made-up tax office"
                head={["Date and time (made-up office)", "Who, and why", "Computer", "What was done", "Access off after?"]}
                body={[
                  [
                    "Jan 12, 2:10 to 2:35 p.m.",
                    "Sam Ortiz, Example IT. Dana asked him to fix the printer.",
                    "Office-1",
                    "Printer driver replaced. No client files opened. Dana watched.",
                    "Yes, Dana",
                  ],
                  [
                    "Feb 3, 9:05 to 9:50 a.m.",
                    "Sam Ortiz, Example IT. Tax software wouldn't update.",
                    "Office-2",
                    "Update installed. One sample return opened to test. Maria watched.",
                    "Yes, Maria",
                  ],
                  [
                    "Feb 20, 4:15 p.m.",
                    "A caller who said he was from Example IT.",
                    "None",
                    "Dana hung up and called Sam. It wasn't his company. Not let in.",
                    "Never on",
                  ],
                ]}
              />
              <CopyText title="Blank session log" text={LOG} />
            </>
          ),
        },
        {
          title: "What to write if you work nights and weekends",
          body: (
            <>
              <P>
                The IRS sample plan says: “Remote Access will not be available unless the Office is staffed and systems are
                monitored.” It gives the reason too: “Nights and Weekends are high threat periods for Remote Access Takeover data theft.”{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 12</Cite>
              </P>
              <P>
                If you copied that line and someone connects at 9 p.m., your plan says something you don&apos;t do. The sample is a
                starting point, and its own list of suggestions says only to “consider” a rule against after-hours access.{" "}
                <Cite s={G.irsTemplate}>page 15</Cite>{" "}
                Keep the line if it&apos;s true. Otherwise replace it with one of these, and edit it until every sentence is
                true for you.
              </P>
              <CopyText title="Staff work evenings or weekends" text={EVENINGS} />
              <CopyText title="You work alone" text={SOLO} />
              <CopyText title="Nobody connects from outside" text={OFF} />
              <P>
                Before you promise fixed hours, alerts or a sign-in record, ask your IT person or the maker whether your tool
                can do it. If it can&apos;t, take that sentence out and turn the tool off by hand when nobody needs it.
              </P>
            </>
          ),
        },
        {
          title: "Two plan entries to copy: staff at home, and IT support",
          body: (
            <>
              <P>
                These belong in your written security plan, often called{" "}
                <TextLink href="/blog/what-is-a-wisp">a WISP</TextLink>. The office and the people are made up. Change
                everything in brackets, and any sentence that isn&apos;t true for you.
              </P>
              <CopyText title="Entry 1: staff working from home (made-up office)" text={STAFF} />
              <CopyText title="Entry 2: outside IT support (made-up office)" text={IT} />
              <P>If your IT company&apos;s tool has to stay on, use this for the “When” and “Record” lines in entry 2.</P>
              <CopyText title="If the IT tool stays on (made-up office)" text={ALWAYS_ON} />
              <P>
                If the person at home is a contract preparer, also{" "}
                <TextLink href="/blog/limit-remote-preparer-to-their-clients">limit which clients they can open</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Which parts are the rule, and which are advice",
          body: (
            <>
              <Table
                caption="Remote access steps for a tax office, sorted by whether they come from the FTC rule, IRS advice or our suggestion"
                head={["Remote access step", "Where it comes from"]}
                body={[
                  ["A second login step for everyone who connects", <>FTC rule. <Cite s={G.ftcParts}>314.4(c)(5)</Cite></>],
                  ["Encryption on the connection", <>FTC rule. <Cite s={G.ftcParts}>314.4(c)(3)</Cite></>],
                  ["Access limited to what each person needs, and reviewed", <>FTC rule. <Cite s={G.ftcParts}>314.4(c)(1)</Cite></>],
                  ["Logging and watching what users do", <>FTC rule. It doesn&apos;t say how often to look. <Cite s={G.ftcParts}>314.4(c)(8)</Cite></>],
                  ["A contract with your IT company that covers security", <>FTC rule. <Cite s={G.ftcParts}>314.4(f)(2)</Cite></>],
                  ["A VPN to reach the office network", <>IRS advice. <Cite s={G.irs4557}>Publication 4557, page 7</Cite></>],
                  ["No access when the office is empty", <>IRS sample wording. <Cite s={G.irsTemplate}>Publication 5708, page 12</Cite></>],
                  ["Reviewing the remote software staff and IT use", <>IRS advice. <Cite s={S.irsTakeover} /></>],
                  ["IT access off until asked, a watched session, a paper log, a weekly look at sign-ins", "Our suggestion."],
                ]}
              />
              <List
                items={[
                  <>
                    Having few clients doesn&apos;t remove the FTC rows. The exemption for offices with information on fewer than 5,000
                    people covers other parts of the rule. <Cite s={G.ftcExempt} />
                  </>,
                  <>
                    The rule doesn&apos;t say whether a paper session log is enough logging for a small office. If you need a firm
                    answer, ask an attorney.
                  </>,
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}

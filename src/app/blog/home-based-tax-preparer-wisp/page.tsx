import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "home-based-tax-preparer-wisp";
export const metadata = guideMetadata(SLUG);

const S = {
  nistTelework: { label: "NIST SP 800-114", href: "https://csrc.nist.gov/pubs/sp/800/114/r1/final" },
  cisaTelework: {
    label: "CISA and NSA's telework tips",
    href: "https://www.cisa.gov/sites/default/files/publications/Telework_Guide_with_NSA_and_DHS_CISA.pdf",
  },
  cisaWifi: {
    label: "CISA on securing wireless networks",
    href: "https://www.cisa.gov/news-events/news/securing-wireless-networks",
  },
  cisaTravel: {
    label: "CISA's 2024 mobile workplace guide",
    href: "https://www.cisa.gov/sites/default/files/2024-08/Federal-Mobile-Workplace-Security_508_2024-08-14.pdf",
  },
  windowsAccounts: {
    label: "Microsoft on Windows accounts",
    href: "https://support.microsoft.com/en-us/windows/security/identity-signin/manage-user-accounts-in-windows",
  },
  iphoneHotspot: {
    label: "Apple's hotspot steps",
    href: "https://support.apple.com/guide/iphone/share-your-internet-connection-iph45447ca6/ios",
  },
  fbiRouters: { label: "the FBI on old routers", href: "https://www.ic3.gov/PSA/2025/PSA250507" },
  androidHotspot: { label: "Google's hotspot steps", href: "https://support.google.com/android/answer/9059108" },
} as const satisfies Record<string, Source>;

const HOME_TEXT = `Working from home

Where I work. My office is [the spare bedroom] at my home. Client information is kept only in [that room, the locked cabinet in it, my work laptop, and the online services listed in this plan]. It is not kept in [the kitchen, the garage or the car].

Who else is in the home. [Two family members] live here. They do not open client files, use the work laptop or know its password. They do not have the cabinet key.

Paper. I put client papers in the locked cabinet when I stop for the day and whenever I leave the house. If I work at [the dining table], I clear it before anyone else uses it. The key is kept [where].

Printer. The printer is in [the office] and connects by [cable]. I take pages off it right away. I shred client papers with [a shredder that makes pieces of 1 mm x 5 mm or smaller]. They never go in the household trash or recycling.

Computer. The work laptop is used only for work. Its drive is encrypted. It locks after [10] minutes, and I lock it myself whenever I leave the room.

Visitors. I meet clients [by video, or in the front room]. Before anyone comes in, I put away other clients' papers and lock the screen. Repair people and guests are not left alone in the room where I work.

Calls. I take client calls in [a room with the door closed].

Internet. My home Wi-Fi uses [WPA3 or WPA2] and its own password. I changed the router's admin password on [date]. Family devices, guests, TVs and smart speakers use the [guest network].

Access from outside. [Remote access is turned off, so nobody can connect to my computer from somewhere else.] [Or: name the tool, who may use it and its second login step.]

Checks. Every [three months] I check the cabinet lock, screen lock, encryption and router updates, and write down the date.

Reviewed by [name] on [date].`;

const TEAM_TEXT = `Working with no office

Where we work. [Firm] has no shared office. Each person works from the home on our work location list. [Name] keeps the list and updates it before anyone starts work from a new place.

Where client information lives. Client files stay in [tax software], [client portal] and [cloud storage]. Nobody keeps client files on a personal computer, a personal phone or a personal cloud account.

Computers. The firm owns or controls every computer used for client work. Each one is encrypted, locks after [10] minutes and updates itself. Only the person it was given to may use it.

Logins. Everyone has their own login with a second step, at any hour and from any place. Each person can open only the clients they work on. We do not share logins, even for one day.

Paper. Clients send papers through [the portal]. If paper arrives by mail, it goes to [name] at [mailing address], who scans it, locks it up, and returns or shreds it. Nobody else prints client papers unless [name] agrees.

Homes. Each person works where others in the home can't see the screen or hear client calls. Each home Wi-Fi has its own password and a changed router admin password.

Watching for trouble. [Name] looks at the sign-in records for [tax software, email, portal] every [week or month] and asks about any sign-in from a place or time that doesn't fit.

Records the IRS may ask for. Our signed e-file forms and return copies are kept in [place]. [Responsible Official] can get to them on any day.

Leaving. On a person's last day, [name] shuts off every login. The computer comes back by [tracked shipping or by hand] within [7] days. The person confirms in writing that they hold no client papers or files.

Reviewed by [name] on [date].`;

const LOCATION_SHEET = `WORK LOCATION LIST

Firm: [name]
Last checked: [date], by [name]

One entry for each person:
Name and job: [name, job]
Works from: [city, state, and which room]
Other places approved: [place, or none]
Computer: [name or tag], owned by [firm]
Encrypted and locks by itself: [yes or no, date checked]
Client paper at this home: [none, or what and where it's locked]
Internet: [home Wi-Fi, router password changed on date]
Others in the home can't use the computer or see the files: [yes or no]
Files e-file returns from here: [yes or no]

I will follow the firm's home and travel rules.
Signed: [name]
Date: [date]`;

const TRIP_TEXT = `Working on a trip

Before leaving. I tell [name] where I am going and for how long. I take client information only if I must work while away. I take no client paper [unless name agrees, and then only the pages needed].

What I carry. I take the firm's encrypted laptop and my phone. Client files stay in [tax software and portal] and are not copied to a USB drive.

Internet. I use my phone's own connection. I do not use Wi-Fi at a hotel, airport, café or rental for client work. If my phone has no signal, I wait [or use the firm's VPN, named here].

Screens and calls. I work where nobody can see my screen, and I don't discuss clients where others can hear.

Safekeeping. The laptop stays with me on planes and trains. It is never left in a car or checked baggage. When I leave my room, I take it with me, or turn it off fully and lock it in [the room safe].

Other people's equipment. I do not sign in on a hotel, library or family computer, and I do not print client papers there.

If something is lost. I call [name and number] at once, day or night. [Name] shuts off my logins and starts our steps for a data breach.

Other countries. I do not open client information outside the United States until [name] has checked the rules and agreed in writing.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Describe the home you really work in: where client papers are locked up, who else lives there, which computer you
          use, and how your internet is protected. The FTC rule asks for physical protections that fit your size. It has no
          exception for working from home, but this part of your plan can be short.
        </>
      }
      lead={
        <>
          For preparers who work at home, small firms with no shared office, and anyone who takes work on a trip. You can copy
          wording for all three below.
        </>
      }
      sources={[
        G.ftcWritten,
        G.ftcParts,
        G.irsTemplate,
        G.irs4557,
        G.irs3112,
        G.irs1345,
        G.taxExceptions,
        G.taxConsent,
        S.nistTelework,
        S.cisaTelework,
        S.cisaWifi,
        S.cisaTravel,
        S.fbiRouters,
        S.windowsAccounts,
        S.iphoneHotspot,
        S.androidHotspot,
      ]}
      read="December 27 and 28, 2026"
      related={[
        "wisp-example-one-person-tax-office",
        "paper-tax-files-security",
        "encrypt-tax-office-computer",
        "limit-remote-preparer-to-their-clients",
      ]}
      next={{ title: "Check the rest of your home office" }}
      sections={[
        {
          title: "What the rule says about a home office",
          body: (
            <>
              <P>
                The FTC Safeguards Rule never mentions home offices. It says your written plan must have “administrative,
                technical, and physical safeguards that are appropriate to your size and complexity.”{" "}
                <Cite s={G.ftcWritten} />
              </P>
              <P>
                Physical safeguards are things like locks, doors and shredders. The rule also asks you to identify and manage
                the “data, personnel, devices, systems, and facilities” your business uses. At home, that means the room, the
                cabinet and the computer. <Cite s={G.ftcParts}>16 CFR 314.4(c)(2)</Cite>
              </P>
              <P>
                IRS Publication 4557 says: “Develop policies for employees who telecommute.” Its example is deciding
                whether staff may “keep or access customer data at home.” <Cite s={G.irs4557}>Publication 4557, page 15</Cite>
              </P>
              <P>
                This guide covers the home part of the plan. For the rest, see{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Lines in the IRS sample that don't fit a home",
          body: (
            <>
              <P>
                The free <Src s={G.irsTemplate}>IRS sample plan</Src>{" "}
                reads as if the firm has an office. If you copy these lines without changing them, your plan will describe a
                place you don&apos;t have.
              </P>
              <Table
                caption="IRS sample plan lines, and how to change them for a home or a firm with no office"
                head={["The sample says", "If you work at home", "If nobody has an office"]}
                body={[
                  [
                    "Keep records “securely on premises at all times”",
                    "Name the room and the locked cabinet. That is your premises.",
                    "Name the online systems where files live. Say that homes hold no client paper, or list the ones that do.",
                  ],
                  [
                    "Never leave client documents or devices “unattended in an employee's car, home, or in any other potentially insecure location”",
                    "You can't promise never to leave the house. Say what is locked, turned off or encrypted when you go out.",
                    "Say the same for each home, and keep the ban on cars.",
                  ],
                  [
                    "“An escort will accompany all visitors” in areas where client information is stored",
                    "Say where you meet clients, and what you put away first. Include guests and repair people.",
                    "Say that clients are met by video, or name the meeting place.",
                  ],
                  [
                    "Employees may not keep files “open on their desks when they are not at their desks”",
                    "Name the table you really use, and say when it gets cleared.",
                    "Make it a rule for each home. Add screens and phone calls.",
                  ],
                  [
                    "Guest Wi-Fi “will be on a different network”",
                    "Put family devices, TVs and guests on the guest network.",
                    "Ask each person to do this at home, and write down when they did.",
                  ],
                  [
                    "No remote access “unless the Office is staffed and systems are monitored”",
                    "If you never connect from elsewhere, say it's turned off.",
                    "This line can't work for you. Replace it with a second login step for everyone and a set day for checking sign-in records.",
                  ],
                  [
                    "Leavers surrender “all keys, IDs or access codes or badges”",
                    "Cut it if nobody else works with you.",
                    "Replace it with shutting off logins and getting the computer back.",
                  ],
                ]}
              />
              <P>
                The quotes come from the sample&apos;s policies on accountability, disclosure, Wi-Fi and remote access. The
                changes are our suggestions, and full wording follows.
              </P>
            </>
          ),
        },
        {
          title: "Wording for a home office",
          body: (
            <>
              <P>
                Change anything in brackets, and cut any line that isn&apos;t true. If something isn&apos;t in place yet, write
                down what is missing and the date you&apos;ll fix it.
              </P>
              <CopyText title="Home office wording" text={HOME_TEXT} />
              <P>
                The line on shredding uses the size the IRS gives e-file providers. Check your machine before you keep it. To see
                this section inside a whole plan, read{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">a filled-in plan for one person working at home</TextLink>.
              </P>
              <P>
                If anyone does connect to your computer from somewhere else,{" "}
                <TextLink href="/blog/remote-access-to-tax-office-computers">our remote access guide</TextLink>{" "}
                helps you fill in the “Access from outside” line.
              </P>
            </>
          ),
        },
        {
          title: "Paper, the printer and the family computer",
          body: (
            <Named
              items={[
                {
                  name: "Paper",
                  body: (
                    <>
                      The IRS checklist says to store records “in a room or cabinet that is locked when unattended.”{" "}
                      <Cite s={G.irs4557}>Publication 4557, page 15</Cite>{" "}
                      If your office is a corner of a shared room, use a cabinet that locks. Our{" "}
                      <TextLink href="/blog/paper-tax-files-security">paper files guide</TextLink>{" "}
                      has a key list and an end-of-day check.
                    </>
                  ),
                },
                {
                  name: "Printer",
                  body: (
                    <>
                      The IRS suggests not using Wi-Fi, if you can avoid it, for computers and devices that “process, display, or
                      print client information.” <Cite s={G.irs4557}>Publication 4557, page 6</Cite>{" "}
                      For a printer, you can run a cable to the laptop and turn off the printer&apos;s Wi-Fi.{" "}
                      Collect pages right away, so a child doesn&apos;t take a W-2 along with their homework.
                    </>
                  ),
                },
                {
                  name: "Shredding",
                  body: (
                    <>
                      The IRS sample plan calls for “cross-cut shredding or incineration.”{" "}
                      <Cite s={G.irsTemplate}>Publication 5708, Attachment A</Cite>{" "}
                      If you e-file individual returns, another IRS booklet gives a size: pieces of 1 mm x 5 mm or smaller.{" "}
                      <Cite s={G.irs1345}>Publication 1345, page 23</Cite>{" "}
                      The word “cross-cut” doesn&apos;t tell you the size, so read{" "}
                      <TextLink href="/blog/shred-client-files-and-wipe-computers">how to check yours</TextLink>. Keep a lidded box marked “shred” inside the locked cabinet, and empty it on a set day.
                    </>
                  ),
                },
                {
                  name: "The family computer",
                  body: (
                    <>
                      Use a separate computer for client work. Federal telework advice lists this under Don&apos;t: “Share devices (e.g. with
                      family or other household members) that are used for work.” That advice is for government staff, but it suits a
                      home tax office. <Cite s={S.cisaTelework} />{" "}
                      If you must share one for now, give each person their own standard account with a password.{" "}
                      <Cite s={S.nistTelework} />{" "}
                      Keep the administrator account for yourself. Microsoft says administrators can “access all files.”{" "}
                      <Cite s={S.windowsAccounts} />{" "}
                      When you buy a separate one, follow{" "}
                      <TextLink href="/blog/new-computer-tax-office">our steps for a new computer</TextLink>.
                    </>
                  ),
                },
                {
                  name: "The work computer",
                  body: (
                    <>
                      Encrypt it, so a burglar who takes it can&apos;t simply read the drive.{" "}
                      <TextLink href="/blog/encrypt-tax-office-computer">How to check and turn on encryption</TextLink>.
                    </>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Home Wi-Fi in ten minutes",
          body: (
            <>
              <P>
                The IRS would rather you plug the work computer into the router with a cable. If you use Wi-Fi, set it up this
                way. The steps follow IRS and CISA advice, plus a few suggestions of ours.
              </P>
              <P>
                Ten minutes is our estimate for changing the settings. Reconnecting everything in the house can take longer. Look
                for the router&apos;s address or app name on its label, or ask your internet company how to sign in.
              </P>
              <Numbered
                items={[
                  {
                    title: "Change the router's admin password",
                    body: (
                      <p>
                        This is the password for the router&apos;s settings. It&apos;s separate from the one you use to join the
                        Wi-Fi. CISA warns that the passwords routers come with are “easily available to obtain online.”{" "}
                        <Cite s={S.cisaWifi} />
                      </p>
                    ),
                  },
                  {
                    title: "Pick the strongest Wi-Fi security",
                    body: (
                      <p>
                        Look for a menu called Wireless Security. The IRS says to use WPA3 and not WEP.{" "}
                        <Cite s={G.irs4557}>Publication 4557, page 7</Cite>{" "}
                        If your router offers only WPA2, use that and plan to replace the router. If it offers only WEP, replace it
                        before you do more client work on its Wi-Fi.
                      </p>
                    ),
                  },
                  {
                    title: "Change the Wi-Fi name and password",
                    body: (
                      <p>
                        Choose a name that doesn&apos;t give away your name or your business. Use a long password you
                        haven&apos;t used anywhere else.
                      </p>
                    ),
                  },
                  {
                    title: "Turn on the guest network",
                    body: (
                      <p>
                        Give it a different password. Move family phones, game consoles, TVs, smart speakers and visitors to it.
                        Leave only your work devices on the main network.
                      </p>
                    ),
                  },
                  {
                    title: "Update the router",
                    body: (
                      <>
                        <p>
                          Look for Update or Firmware, and turn on automatic updates if you can. Then write today&apos;s date in your
                          plan.
                        </p>
                        <p>
                          Look up the model on the maker&apos;s website to see whether it still gets updates. If it doesn&apos;t,
                          replace it. That&apos;s the FBI&apos;s advice too, and it says routers from 2010 or earlier likely no longer
                          get them. It also says to turn off remote administration, which lets someone change the router&apos;s
                          settings from outside your home. <Cite s={S.fbiRouters} />
                        </p>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                If your landlord or building runs the Wi-Fi, you can&apos;t check these settings. Ask your internet company about
                your own connection, or use your phone&apos;s connection for client work.
              </P>
            </>
          ),
        },
        {
          title: "A team in several homes",
          body: (
            <>
              <P>
                A firm with no office needs to know where its people are working. Keep one list. Here is how it might look for a
                made-up firm.
              </P>
              <Example title="A made-up firm of three, with no office">
                <P>
                  Pat owns the firm and works in a spare room. Robin prepares returns from an apartment in another city. Lee helps
                  from February to April. Only Pat receives client mail, and only Pat e-files.
                </P>
              </Example>
              <Table
                caption="Work location list for the made-up firm"
                head={["Who", "Where", "Computer", "Client paper", "Still to do"]}
                body={[
                  ["Pat, owner", "Spare room, with a door", "Firm laptop 1, encrypted", "Locked cabinet, key kept by Pat", "Nothing"],
                  ["Robin, preparer", "Desk in a shared living room", "Firm laptop 2, encrypted", "None allowed", "Turn the desk so the screen faces a wall"],
                  ["Lee, seasonal", "Parents' house", "Firm laptop 3, encrypted", "None allowed", "Change the router's admin password before February 1"],
                ]}
              />
              <CopyText title="Work location list" text={LOCATION_SHEET} />
              <P>
                You can&apos;t walk past someone&apos;s desk to check it. We suggest a short video call before each season to look at
                the work area, with client papers put away and screens locked. Write down the date.
              </P>
              <CopyText title="No-office wording" text={TEAM_TEXT} />
              <P>
                For the settings behind “only the clients they work on,” see{" "}
                <TextLink href="/blog/limit-remote-preparer-to-their-clients">
                  how to show a remote preparer only their own clients
                </TextLink>.
              </P>
              <P>
                Two e-file points belong in this part of your plan:
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Where returns are sent from.</strong>{" "}
                    The IRS requires a separate EFIN for each “fixed location” that starts the electronic sending of returns. It
                    calls a fixed location “an office owned or leased” by the firm. It says no new application is needed for a
                    place the firm owns where returns are only prepared. It doesn&apos;t say how this works for staff homes.
                    Having one person e-file from one place avoids the question. Otherwise, ask the IRS e-help Desk at 866-255-0654.{" "}
                    <Cite s={G.irs3112}>Publication 3112, page 10</Cite>{" "}
                    If you&apos;re moving house, read{" "}
                    <TextLink href="/blog/efin-when-your-firm-moves-or-changes">what a move does to your EFIN</TextLink>.
                  </>,
                  <>
                    <strong className="text-white">Where records are kept.</strong>{" "}
                    Signed e-file forms and other required records must be at the business address the return was sent from, or
                    somewhere you can “readily access” them if the IRS asks.{" "}
                    <Cite s={G.irs1345}>Publication 1345, Record Keeping and Documentation Requirements</Cite>
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "Working on a trip",
          body: (
            <>
              <P>
                Carry less. A file you leave at home can&apos;t be lost at the airport. The IRS sample says that when records leave
                the office, “only the minimum information necessary will be checked out.”{" "}
                <Cite s={G.irsTemplate}>Publication 5708, PII Disclosure Policy</Cite>
              </P>
              <P>
                Then use your phone&apos;s connection. The IRS says not to use public Wi-Fi, “for example, at a coffee café or
                airport,” to open business email or sensitive documents. <Cite s={G.irs4557}>Publication 4557, page 7</Cite>{" "}
                We&apos;d treat hotel and rental Wi-Fi the same way. Your phone can share its own internet with your laptop. This is
                called a hotspot. <Cite s={[S.iphoneHotspot, S.androidHotspot]} />
              </P>
              <P>
                A phone connection is harder to listen in on than Wi-Fi, but a 2016 NIST guide says not to rely on it alone for
                sensitive information. <Cite s={S.nistTelework}>NIST SP 800-114, Appendix A.3</Cite>{" "}
                Keep client work inside tax software and portals that encrypt what they send.
              </P>
              <Checklist
                items={[
                  { item: "The laptop is encrypted and up to date. Install updates at home, before you leave" },
                  { item: "You can sign in with your second step while away, and you have a backup way in" },
                  { item: "You tested the hotspot at home, and it has a password" },
                  { item: "Client paper stays locked up at home" },
                  { item: "The laptop goes in your carry-on, never in checked baggage", cite: "CISA, written for federal staff", href: S.cisaTravel.href },
                  { item: "Someone knows where you are, and you have the number to call if the laptop is lost" },
                  { item: "Mail with client papers is held or collected by someone you trust, and stays sealed until you're back" },
                ]}
              />
              <CopyText title="Travel wording" text={TRIP_TEXT} />
            </>
          ),
        },
        {
          title: "Living or working abroad: what isn't settled",
          body: (
            <>
              <P>
                One part is clear. If a client gives tax information to your firm in the United States, you need the
                client&apos;s written consent before you share it with a preparer located in another country. That&apos;s true
                even if they work for your own firm. For someone at another firm, the IRS example says it&apos;s true even if
                they can only view the file on a screen. U.S. territories count as the United States here.{" "}
                <Cite s={G.taxExceptions}>26 CFR 301.7216-2(c) and (d)</Cite>
              </P>
              <P>
                For the Form 1040 family of returns, there is a stricter rule for Social Security numbers. You can&apos;t get
                consent to share one with a preparer located abroad unless special data protections are in place. Without them,
                the number has to be masked first. <Cite s={G.taxConsent}>26 CFR 301.7216-3(b)(4)</Cite>
              </P>
              <P>These questions are less clear:</P>
              <Named
                items={[
                  {
                    name: "You or a staff member takes a short trip abroad",
                    body: (
                      <>
                        The consent rule has a line about travel. It says a preparer located outside the United States doesn&apos;t
                        include one who is “continuously and regularly employed in the United States” and is “in a temporary travel
                        status” abroad. <Cite s={G.taxConsent}>26 CFR 301.7216-3(b)(4)(i)</Cite>{" "}
                        The line says it applies to that section. It doesn&apos;t say how long “temporary” is, or whether it covers
                        an owner who works for themselves. Ask an attorney who knows tax privacy law before you rely on it.
                      </>
                    ),
                  },
                  {
                    name: "You're the owner, and you live abroad",
                    body: (
                      <>
                        The consent rule talks about giving information to someone who is abroad. It doesn&apos;t plainly say what
                        happens when you open it there yourself. There is also a separate rule for clients who first give their
                        information to a preparer already abroad. <Cite s={G.taxExceptions}>26 CFR 301.7216-2(c)(3)</Cite>{" "}
                        Ask an attorney how these fit your firm.
                      </>
                    ),
                  },
                  {
                    name: "You want to e-file from abroad with your own EFIN",
                    body: (
                      <>
                        The IRS requires the people in charge of an e-file firm to be U.S. citizens or lawful permanent residents.
                        We found nothing in Publication 3112 that says whether they must be in the country when they file.{" "}
                        <Cite s={G.irs3112}>Publication 3112, Principals and Responsible Officials</Cite>{" "}
                        Individual returns also carry the internet address of the computer used, so the IRS receives that detail.{" "}
                        <Cite s={G.irs1345}>Publication 1345, Internet Protocol Information</Cite>{" "}
                        Ask the e-help Desk, and write down the date and the answer.
                      </>
                    ),
                  },
                  {
                    name: "The people in charge aren't citizens or permanent residents",
                    body: (
                      <>
                        The IRS has a separate path called a foreign EFIN. An approved e-file firm that has a business relationship
                        with yours applies for it, and answers for how you follow the e-file rules. <Cite s={G.irs3112}>Publication 3112, Obtaining a Foreign EFIN</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Your software may not let you in",
                    body: "Ask your tax software, portal and email companies whether they block sign-ins from the country you're going to. Ask before you travel, and don't try to hide where you are to get around a block.",
                  },
                ]}
              />
              <P>Until you have answers, the simplest rule for your plan is no client information outside the United States.</P>
            </>
          ),
        },
      ]}
    />
  );
}

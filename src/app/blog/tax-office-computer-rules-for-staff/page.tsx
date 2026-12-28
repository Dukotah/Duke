import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "tax-office-computer-rules-for-staff";
export const metadata = guideMetadata(SLUG);

const S = {
  nistOld: { label: "NIST's page for IR 7621", href: "https://csrc.nist.gov/pubs/ir/7621/r1/final" },
  cisaUsb: { label: "CISA on USB drives", href: "https://www.cisa.gov/news-events/news/using-caution-usb-drives" },
  chromePermissions: {
    label: "Google on add-on permissions",
    href: "https://support.google.com/chrome_webstore/answer/186213?hl=en",
  },
  chromeExtensions: {
    label: "Google on managing add-ons",
    href: "https://support.google.com/chrome_webstore/answer/2664769?hl=en",
  },
  edgeExtensions: {
    label: "Microsoft on Edge add-ons",
    href: "https://support.microsoft.com/en-us/edge/add-turn-off-or-remove-extensions-in-microsoft-edge",
  },
  chromeSecure: {
    label: "Google on checking a site's connection",
    href: "https://support.google.com/chrome/answer/95617?hl=en",
  },
  windowsKeys: {
    label: "Microsoft's Windows shortcuts",
    href: "https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows",
  },
  macKeys: { label: "Apple's Mac shortcuts", href: "https://support.apple.com/en-us/102650" },
  laborLaw: {
    label: "29 U.S.C. 157",
    href: "https://www.govinfo.gov/content/pkg/USCODE-2024-title29/html/USCODE-2024-title29-chap7-subchapII-sec157.htm",
  },
} as const satisfies Record<string, Source>;

const SHEET = `OUR COMPUTER AND CLIENT FILE RULES

SOMETHING WRONG, LOST OR SENT TO THE WRONG PERSON? Tell [name] right away at [phone]. No answer? Call [backup name] at [phone]. Do it even if you aren't sure, and even if you clicked.

1. Use your own login. Never give anyone a password or sign-in code. Don't approve a sign-in you didn't start. Don't enter a code because a message or caller told you to.

2. Lock your screen every time you stand up. Windows: hold the Windows key and press L. Mac: press Control, Command and Q.

3. Put client papers away when you leave your desk, and lock them in [place] at the end of the day. Don't leave papers or a laptop in a car.

4. Send and receive client papers through [portal]. Check the client's name before you send.

5. Keep client information out of your own email, phone and online storage.

6. Don't put client information in an AI tool unless it's on this list: [approved tools, or none].

7. Ask [name] before you add any program, app or browser add-on.

8. Plug in only the drives and devices the office gave you. Don't plug in one a client hands you.

9. Don't open a link or file you weren't expecting. Call the sender first, at a number we already have.

10. If a call, email or text asks for client information or a new bank account, stop. Call the client at the number already in their file.

11. Don't call a number in a pop-up, and don't let a caller connect to your computer. Get [name].

12. Don't post or talk about clients outside the office. That includes photos that show a screen or paperwork.

Updated [date]`;

const PLAN = `Everyday rules. Everyone who uses our computers or handles client papers gets the one-page rule sheet before they get a login. That includes seasonal and contract help. [Name] goes through it with them, and they sign and date a copy.

The sheet is posted at [each desk, the front counter]. [Name] reviews it every [December], and whenever we change software or how we handle files. When the sheet changes, everyone gets the new one and the old ones come down.

If someone needs an exception, they ask [name] first. [Name] writes down what was allowed, why, and until when.`;

const SIGN = `I've read the office computer and client file rules dated [date]. My questions were answered. I know who to tell if something looks wrong.

Name: [name]
Signature: ____________
Date: ________`;

const keep = <strong className="text-white">Keep</strong>;
const change = <strong className="text-white">Change</strong>;
const cut = <strong className="text-white">Cut</strong>;

const HEAD = ["What the IRS sample says", "Our mark", "Why, and what to do instead"];

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Staff should use their own logins, lock the screen when they stand up, send client papers only through the portal, ask
          before installing or plugging in anything, call back on a known number, and report a problem right away. The 12-rule
          sheet below fits on one page.
        </>
      }
      lead={
        <>
          For owners and office managers with even one helper. Copy the sheet, fill in the blanks and post it. If you already use
          the IRS sample&apos;s two pages of staff rules, the tables further down show which lines to keep.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.safeguardsWho, G.ftcParts, G.irsTemplate, G.irs4557, G.nistPasswords, S.nistOld, S.cisaUsb, S.chromePermissions, S.chromeExtensions,
        S.edgeExtensions, S.chromeSecure, S.windowsKeys, S.macKeys, S.laborLaw,
      ]}
      related={[
        "wisp-training-small-tax-office",
        "how-to-fill-in-the-irs-security-plan-template",
        "wisp-example-office-with-employees",
        "tax-office-password-rules",
      ]}
      next={{ title: "See what else your office's plan should cover" }}
      sections={[
        {
          title: "The one-page sheet: 12 rules for each desk",
          body: (
            <>
              <P>
                Paste this into a blank document, replace everything in [brackets], and print it. Change any rule that isn&apos;t
                how your office works. Leave passwords off it, because visitors may see it.
              </P>
              <CopyText title="Desk sheet" text={SHEET} />
              <P>
                The wording is ours. The FTC Safeguards Rule covers paid tax preparers.{" "}
                <Cite s={G.safeguardsWho}>16 CFR 314.2(h)(2)(viii)</Cite>{" "}
                It tells you to train your staff and to limit who can open client information. It doesn&apos;t mention a sheet of staff rules.{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(c)(1) and (e)(1)</Cite>{" "}
                The IRS sample plan suggests one, and says it can be posted “in the breakroom, at desks, and as a guide for new hires
                and temporary employees.” <Cite s={G.irsTemplate}>Publication 5708, page 17</Cite>
              </P>
              <Example title="How a made-up office filled in the blanks">
                <P>
                  Example Tax Office is made up. Dana owns it, Lee runs the front desk and Sam prepares returns in the season.
                </P>
                <List
                  items={[
                    "Who to tell: Dana, on her cell phone. The backup is Lee, because Sam isn't there all year.",
                    "Rule 3: the gray cabinet in the back room. Lee has the key and locks it at 5:30.",
                    "Rule 6: none. Dana hasn't approved an AI tool yet, so the sheet says so.",
                    "Rule 8: Lee said a few older clients bring files on a USB stick. Dana added, “Offer to help them use the portal, or take paper.”",
                  ]}
                />
              </Example>
            </>
          ),
        },
        {
          title: "Browsing, downloads and browser add-ons: what to allow",
          body: (
            <>
              <P>
                Staff need the web for IRS pages, state sites and research, so a ban on browsing won&apos;t last. We suggest keeping
                work computers for work and having one person approve anything that gets installed.
              </P>
              <P>
                Browser add-ons, also called extensions, are easy to miss because they install in seconds. Coupon finders and writing
                helpers are common examples. Google says an add-on allowed to use your data on all websites can “read,
                request or modify data from every page you visit.” <Cite s={S.chromePermissions} />{" "}
                That could include a client&apos;s page in your portal.
              </P>
              <P>To see what is already there, check each person&apos;s browser on each computer:</P>
              <List
                items={[
                  <>
                    <strong className="text-white">Chrome.</strong>{" "}Select the three dots at the top right, then Extensions, then
                    Manage extensions. <Cite s={S.chromeExtensions} />
                  </>,
                  <>
                    <strong className="text-white">Edge.</strong>{" "}Select the Extensions button to the right of the address bar. If it isn&apos;t
                    there, select Settings and more, then Extensions.{" "}
                    <Cite s={S.edgeExtensions} />
                  </>,
                ]}
              />
              <P>
                Remove the ones nobody needs. If you don&apos;t know what one does, ask whoever set up the computer first, because
                your tax software, portal or password manager may use it.
              </P>
            </>
          ),
        },
        {
          title: "Personal email, USB drives and social media: where the line is",
          body: (
            <Table
              caption="Common staff questions about personal email, USB drives and social media in a tax office, with our suggested answers"
              head={["The question", "Our suggested answer", "Why"]}
              body={[
                [
                  "Can I email a file to myself to finish at home?",
                  "No. Use the portal, or the remote access the office set up.",
                  "The copy stays in an account the office can't check or close.",
                ],
                [
                  "Can I read my own email at work?",
                  "On your own phone, away from client files.",
                  "It keeps a bad link in personal mail off the computer that holds returns.",
                ],
                [
                  "A client handed me a USB stick. Can I plug it in?",
                  "No. Offer the portal or paper. If neither works, the person in charge decides with your IT person.",
                  <>
                    A drive can carry harmful software its owner doesn&apos;t know about. CISA, the federal cybersecurity agency, says not to
                    plug in an unknown one. <Cite s={S.cisaUsb} />
                  </>,
                ],
                [
                  "Can I charge my phone from the computer?",
                  "Use a wall plug.",
                  "A phone is a storage device too. One simple rule for all of them is easier to follow.",
                ],
                [
                  "Can I post a photo from the office?",
                  "Only after checking that no screen, paper, mail or client is in it.",
                  "A name on a folder tells people who your client is.",
                ],
                [
                  "Can I answer an online review?",
                  "Leave it to the owner. Never confirm that the person is a client.",
                  "Even a kind reply can give away that you did someone's taxes.",
                ],
              ]}
            />
          ),
        },
        {
          title: "What to do with your desk and screen when you stand up",
          body: (
            <>
              <P>
                The IRS sample plan has a rule for this, but it&apos;s in the main plan and not in the staff handout.
                It says “Computers must be locked from access when employees are not at their desks,” and staff may not leave client
                files open on a desk while they&apos;re away. <Cite s={G.irsTemplate}>Publication 5708, page 9</Cite>
              </P>
              <Table
                caption="A clean desk and locked screen routine for a tax office"
                head={["When", "Screen", "Paper"]}
                body={[
                  [
                    "You stand up, even for a minute",
                    <>
                      Lock it. On Windows, hold the Windows key and press L. On a Mac, press Control, Command and Q.{" "}
                      <Cite s={[S.windowsKeys, S.macKeys]} />
                    </>,
                    "Close the folder and put it in a drawer.",
                  ],
                  [
                    "A client sits down with you",
                    "Close other clients' returns. Turn the screen so only this client's work shows.",
                    "Have only this client's papers out.",
                  ],
                  ["You print, copy or scan", "Check which printer you picked.", "Go and get the pages now. Look under the scanner lid."],
                  [
                    "You leave for the day",
                    "Sign out, or lock it if updates run at night.",
                    "Lock up papers, trays and sticky notes. Shred only what the office has said you can.",
                  ],
                ]}
              />
              <P>
                People forget, so also set each computer to lock itself. The IRS&apos;s checklist says to do this “after a period of
                inactivity” and gives no number. <Cite s={G.irs4557}>Publication 4557, page 14</Cite>{" "}
                We suggest 10 minutes or less, and shorter at a front counter. For cabinets, keys and an end-of-day check, see{" "}
                <TextLink href="/blog/paper-tax-files-security">our guide to paper files</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Who staff should tell, and how to make it easy to speak up",
          body: (
            <>
              <P>
                Put two names and phone numbers at the top of the sheet. Choose people who answer. If the person in charge is often
                with clients, say that this is a reason to interrupt.
              </P>
              <P>
                Speed also matters for the FTC deadline. An event that has to be reported there is due as soon as possible, and no
                later than 30 days after it&apos;s discovered. The office is treated as knowing about it once any employee knows, other
                than the person who did it. <Cite s={G.ftcParts}>314.4(j)(1) and (2)</Cite>{" "}
                So a week of silence can use up a week of that time.
              </P>
              <P>When someone reports a mistake, try saying this: “Thank you for telling me. What did you see, and what time was it?”</P>
              <P>
                If they opened a file or a strange message is on the screen, have them stop using that computer. Unplug its network
                cable, turn off its Wi-Fi and leave it on. Then call your IT person from a phone and follow{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the first-day steps</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "IRS sample Attachment B: which staff rules to keep, change or cut",
          body: (
            <>
              <P>
                Attachment B is the staff rules handout in the IRS sample plan, Publication 5708. It&apos;s a sample, so you can edit
                it. The marks below are our opinion. “Cut” means take it off the staff sheet. Some of those lines are still jobs for the
                owner or IT person, and we say so.
              </P>
              <Table
                caption="IRS Publication 5708, Attachment B, page 20: each staff rule marked keep, change or cut"
                head={HEAD}
                body={[
                  [
                    "The rules come from NISTIR 7621, a government guide for small businesses.",
                    cut,
                    <>NIST withdrew that guide on November 2, 2026, and replaced it with one called CSWP 50. <Cite s={S.nistOld} />{" "}The habits can stay without the title.</>,
                  ],
                  [
                    "Everyone who uses the systems should complete and sign the rules.",
                    keep,
                    "A signed, dated copy shows that each person saw them.",
                  ],
                  [
                    "Don't click a link or open an attachment you weren't expecting.",
                    keep,
                    "It's rule 9 on our sheet.",
                  ],
                  [
                    "If it looks important, call the sender to check.",
                    change,
                    "Add “at a number we already have.” The number in a fake email reaches the thief.",
                  ],
                  [
                    "Hover over a link to see the real address.",
                    cut,
                    <>
                      There&apos;s no mouse to hover with on a phone, and some scams use{" "}
                      <TextLink href="/blog/microsoft-code-email-scam">a real sign-in page</TextLink>. A link can
                      look right and still be a trick. Teach hovering in training as a way to spot trouble.
                    </>,
                  ],
                  [
                    "Train employees to spot fake messages and know who to notify.",
                    change,
                    "Training is the owner's job. On the sheet, print the name and number.",
                  ],
                  [
                    "Use separate personal and business computers, phones and email.",
                    change,
                    "Keep it if it's true. If staff use their own phone for sign-in codes, say that's allowed and what isn't.",
                  ],
                  [
                    "Don't do business on a personal computer or device.",
                    change,
                    "Keep it if the office supplies every computer. If a remote preparer uses their own, write down what that computer must have.",
                  ],
                  [
                    "No web surfing, gaming or video downloads on business computers.",
                    change,
                    "Read strictly, “web surfing” covers looking things up. Try “Work computers are for work.”",
                  ],
                  [
                    "Don't send sensitive business information to personal email addresses.",
                    change,
                    "Your clients have personal email addresses, so staff can't tell what this means. Say “your own email,” and name the portal for clients.",
                  ],
                  [
                    "Don't connect personal, unknown or untrusted drives, discs or hardware.",
                    keep,
                    "Add the USB stick a client brings in. Staff will be handed one.",
                  ],
                  [
                    "Don't share USB or external drives between personal and business computers.",
                    keep,
                    "“Only the drives the office gave you” covers it in fewer words.",
                  ],
                  [
                    "Turn off AutoRun for USB ports and disc drives.",
                    cut,
                    <>Still do it, once, on every computer. It&apos;s a setting for the owner or IT person. CISA gives the same advice. <Cite s={S.cisaUsb} /></>,
                  ],
                  [
                    "Don't download software from an unknown web page. Be careful with free software.",
                    change,
                    "“Careful” leaves each person to guess. Say who to ask, and add browser add-ons, which the sample leaves out.",
                  ],
                  [
                    "What social engineering is, and how a scammer researches a business.",
                    cut,
                    "It's good training material. On the sheet, one action is enough: stop and call back.",
                  ],
                  [
                    "Never respond to unexpected calls that ask for sensitive information.",
                    change,
                    <>
                      Clients call without warning all day. Tell staff to call back at the number on file. Our{" "}
                      <TextLink href="/blog/is-this-caller-really-your-client">phone card</TextLink>{" "}sorts out which requests need it.
                    </>,
                  ],
                  [
                    "Tell management about any attempt to get sensitive information.",
                    keep,
                    "Replace “management” with a name.",
                  ],
                  [
                    "Never give out usernames or passwords.",
                    keep,
                    "Add sign-in codes. A thief who has the password may ask for the code next.",
                  ],
                  [
                    "Beware of people asking which system, firewall, browser or programs you use.",
                    change,
                    "Real support people ask this too. Say “Send questions about our computers to [name].”",
                  ],
                ]}
              />
              <Table
                caption="IRS Publication 5708, Attachment B, page 21: each staff rule marked keep, change or cut"
                head={HEAD}
                body={[
                  [
                    "Don't click OK in pop-up windows.",
                    change,
                    "Ordinary programs show OK boxes. The danger is a pop-up that says you have a virus, or gives a number to call. Say “Don't click or call. Get [name].”",
                  ],
                  [
                    "Use a pop-up blocker, and allow pop-ups only on trusted sites.",
                    cut,
                    "Still do it. The owner or IT person can set it on each computer, and allow the tax and state sites that need pop-ups.",
                  ],
                  [
                    "Good passwords mix letters, numbers and symbols. NIST recommends at least 12 characters.",
                    cut,
                    <>
                      It&apos;s out of date. NIST now tells services to require at least 15 characters when the password is the only proof, or at least 8
                      when there&apos;s a second step, and not to demand a mix. <Cite s={G.nistPasswords} />
                    </>,
                  ],
                  [
                    "Use more than one form of identification for systems with important information.",
                    change,
                    <>
                      The FTC rule is broader. It covers “any individual accessing any information system,” unless the person in charge
                      approves an equal or stronger protection in writing. <Cite s={G.ftcParts}>314.4(c)(5)</Cite>{" "}
                      The owner turns it on. Staff need to know not to approve a sign-in they didn&apos;t start.
                    </>,
                  ],
                  [
                    "Change the password a device came with right away, and regularly after that.",
                    cut,
                    "Still do the first part, for the router, printer and cameras. It's a setup job, so it belongs on the owner's list.",
                  ],
                  [
                    "Reset passwords every 365 days, or after a break-in.",
                    change,
                    <>
                      Drop the yearly change and keep the second half. NIST now says services shouldn&apos;t force changes on a schedule,
                      but must after signs of a break-in. <Cite s={G.nistPasswords} />{" "}
                      If your software or insurer asks for more, follow that.
                    </>,
                  ],
                  [
                    "Don't reuse passwords for business accounts.",
                    keep,
                    <>A password manager makes this possible. <TextLink href="/blog/tax-office-password-rules">Our password guide</TextLink>{" "}has the details.</>,
                  ],
                  [
                    "You may want to consider a password manager.",
                    change,
                    "Make the choice, then tell staff which one to use. “Consider” isn't a rule anyone can follow.",
                  ],
                  [
                    "Bank and buy online only over a secure connection, shown by a small lock in the browser window.",
                    change,
                    <>
                      Keep the secure connection. Don&apos;t treat it as proof that a site is real. Google says to check the site name in
                      the address bar even on a secure connection. <Cite s={S.chromeSecure} />
                    </>,
                  ],
                  [
                    "Erase the browser's cache, cookies and history regularly, and after using a public computer.",
                    change,
                    <>
                      Publication 4557, page 10, gives the same advice about clearing on a regular schedule, so the owner should choose one.
                      Expect to sign in again afterward. For staff, say “Never do client work on a public computer.” <Cite s={G.irs4557} />
                    </>,
                  ],
                ]}
              />
              <P>
                The left column shortens the sample&apos;s wording. The full text is on{" "}
                <TextLink href={G.irsTemplate.href}>pages 20 and 21 of Publication 5708</TextLink>. Attachment B has no rule on locking
                screens, putting papers away, AI tools or lost devices. Our sheet covers the first three, and the line at the top covers
                the last.
              </P>
            </>
          ),
        },
        {
          title: "Should the sheet threaten discipline? Ask an attorney first",
          body: (
            <>
              <P>
                We left discipline off the sheet. The IRS does raise it. Its checklist for tax offices says to “Impose disciplinary
                measures for security policy violations.” <Cite s={G.irs4557}>Publication 4557, page 15</Cite>{" "}
                The part of the FTC rule that lists what your plan needs doesn&apos;t mention it. <Cite s={G.ftcParts} />
              </P>
              <P>
                Check your own plan for this wording. The IRS sample says anyone who “fails to comply with these policies will face
                immediate disciplinary action,” from a warning up to losing their job. <Cite s={G.irsTemplate}>Publication 5708, page 9</Cite>{" "}
                If you copied it, your plan promises that for an honest mistake too, which may keep people quiet. The
                sample&apos;s signature page, Attachment D, has a softer version: breaking the rules “may result in disciplinary actions.”
              </P>
              <P>
                Ask an employment attorney in your state before you use either one. If contractors will sign the sheet, ask about that
                too, and show the attorney rule 12. Federal labor law says employees have the right to engage in “concerted activities for the purpose of
                collective bargaining or other mutual aid or protection.” <Cite s={S.laborLaw} />{" "}
                So keep rule 12 about clients, and ask before you add limits on what staff may say about work.
              </P>
            </>
          ),
        },
        {
          title: "How to introduce the rules in ten minutes",
          body: (
            <>
              <P>
                Before you meet, follow the sheet yourself for a day. Fix anything that gets in the way, such as a cabinet with no key.
                The times are our estimate.
              </P>
              <Numbered
                items={[
                  {
                    title: "Say why, 1 minute",
                    body: <p>“These are the habits that protect our clients&apos; files. They apply to me too.”</p>,
                  },
                  {
                    title: "Save the two numbers, 1 minute",
                    body: <p>Everyone puts both contacts from the top of the sheet in their phone.</p>,
                  },
                  {
                    title: "Lock and unlock the screen, 1 minute",
                    body: <p>Each person does it on their own computer.</p>,
                  },
                  {
                    title: "Read the 12 rules aloud, 4 minutes",
                    body: <p>Take turns. Stop at any word someone doesn&apos;t know.</p>,
                  },
                  {
                    title: "Ask which rule is hardest to follow, 2 minutes",
                    body: (
                      <p>
                        Listen for the real reason, such as a client who can&apos;t use the portal. Write it down and say when
                        you&apos;ll have an answer.
                      </p>
                    ),
                  },
                  {
                    title: "Sign and date, 1 minute",
                    body: <p>Keep the signed copies with your plan. Post the clean one.</p>,
                  },
                ]}
              />
              <CopyText title="Line to sign" text={SIGN} />
              <P>
                This is a short introduction. <TextLink href="/blog/wisp-training-small-tax-office">Our training guide</TextLink>{" "}has a
                30-minute session with practice messages. Do both before a new or seasonal person gets a login.
              </P>
              <P>
                Then add the sheet to your written security plan, often called a WISP. If you don&apos;t have one yet, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is</TextLink>. This wording says how your office uses the sheet:
              </P>
              <CopyText title="Wording for your plan" text={PLAN} />
            </>
          ),
        },
      ]}
    />
  );
}

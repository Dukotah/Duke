import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "scan-to-email-tax-office";
export const metadata = guideMetadata(SLUG);

const S = {
  reminder: {
    label: "Microsoft, December 16, 2026",
    href: "https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078",
  },
  timeline: {
    label: "Microsoft's timeline, updated December 2026",
    href: "https://techcommunity.microsoft.com/blog/exchange/updated-exchange-online-smtp-auth-basic-authentication-deprecation-timeline/4489835",
  },
  devices: {
    label: "Microsoft on scanners that send email",
    href: "https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365",
  },
  smtpAuth: {
    label: "Microsoft on the sign-in setting scanners use",
    href: "https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/authenticated-client-smtp-submission",
  },
  googlePrinters: { label: "Google on printers and scanners", href: "https://support.google.com/a/answer/176600" },
  googleAppPasswords: { label: "Google on app passwords", href: "https://support.google.com/accounts/answer/185833" },
  windowsScan: {
    label: "Microsoft on the Windows Scan app",
    href: "https://support.microsoft.com/en-us/windows/hardware/printer/install-and-use-a-scanner-in-windows",
  },
  windowsShare: {
    label: "Microsoft on sharing a folder",
    href: "https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows",
  },
  windowsAccounts: {
    label: "Microsoft on Windows accounts",
    href: "https://support.microsoft.com/en-us/windows/security/identity-signin/manage-user-accounts-in-windows",
  },
  oldSharing: {
    label: "Microsoft on SMB version 1",
    href: "https://learn.microsoft.com/en-us/windows-server/storage/file-server/troubleshoot/smbv1-not-installed-by-default-in-windows",
  },
  gmailSearch: { label: "Google's list of Gmail searches", href: "https://support.google.com/mail/answer/7190" },
  gmailDelete: { label: "Google on deleting messages", href: "https://support.google.com/mail/answer/7401" },
  gmailRestore: { label: "Google on restoring deleted email", href: "https://support.google.com/a/answer/112445" },
  outlookSearch: {
    label: "Microsoft on searching Outlook",
    href: "https://support.microsoft.com/en-us/outlook/getstarted/how-to-search-in-outlook",
  },
  outlookDeleted: {
    label: "Microsoft on deleted email",
    href: "https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention",
  },
  nist: { label: "NIST on copiers and printers", href: "https://csrc.nist.gov/pubs/ir/8023/final" },
  copier: {
    label: "the FTC's copier guide",
    href: "https://www.ftc.gov/business-guidance/resources/digital-copier-data-security-guide-businesses",
  },
} as const satisfies Record<string, Source>;

const SEARCHES = `Gmail:
from:scanner@youroffice.com has:attachment

Outlook:
from:"Office Scanner" hasattachment:yes`;

const PLAN = `PRINTERS AND SCANNING

Our printer is [make and model], in [place]. [Name] looks after it. Only [name] and [backup person] have its settings password, which is kept in [password manager].

We scan client papers to [folder name] on [computer or service]. Only [names or roles] can open that folder. The machine doesn't email scans.

The person who scans a document checks that every page can be read, moves it to the client's file the same day, and takes the paper with them. [Name] checks on [day] each week that the scan folder is empty.

The factory password is changed. The printer uses [a cable, with wireless off / our private office Wi-Fi]. Jobs aren't kept in its memory after they finish. [Name] checks for updates every [three months].

A service technician works on it only when we have asked for the visit, and someone from the office stays with them.

Before the machine leaves the office, its storage is overwritten, destroyed or returned to us, and we keep a written record.

Approved by [name] on [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Scan to email leaves a copy of every page in at least one mailbox, so we suggest scanning to a locked folder instead. If
          your scanner stopped sending, it may be signing in with only a username and password. Google Workspace stopped
          accepting that in 2025, except for special app passwords, and Microsoft 365 starts switching it off toward the
          end of January 2027.
        </>
      }
      lead={
        <>
          For small tax offices with a printer that also scans. If yours is broken today, you can probably{" "}
          <a href="#how-to-scan-to-a-locked-folder-instead" className="text-copper-bright underline underline-offset-4">
            scan from your computer
          </a>{" "}
          while you decide what to do.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.ftcParts, G.irsTemplate, G.irs4557,
        S.reminder, S.timeline, S.devices, S.smtpAuth, S.googlePrinters, S.googleAppPasswords,
        S.windowsScan, S.windowsShare, S.windowsAccounts, S.oldSharing,
        S.gmailSearch, S.gmailDelete, S.gmailRestore, S.outlookSearch, S.outlookDeleted,
        S.nist, S.copier,
      ]}
      related={[
        "find-where-client-information-is-kept",
        "can-clients-email-tax-documents",
        "fax-client-tax-documents",
        "shred-client-files-and-wipe-computers",
      ]}
      next={{ title: "See what else in your office needs a look" }}
      sections={[
        {
          title: "Is scan to email safe for client files?",
          body: (
            <>
              <P>
                The FTC Safeguards Rule, which covers tax preparers, doesn&apos;t mention scanners. It does say to encrypt client
                information when it&apos;s stored and when it travels over outside networks.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3)</Cite>{" "}
                If that isn&apos;t feasible, the person in charge of your security can review and approve other effective
                controls. So whether scan to email fits depends on your email service and how the machine connects to it.
              </P>
              <P>Even with a good connection, scan to email causes three problems:</P>
              <List
                items={[
                  <>
                    <strong className="text-white">The copies pile up.</strong>{" "}Every W-2 and ID you scan stays in the inbox until
                    someone deletes it. With Microsoft&apos;s usual setup for scanners, there&apos;s a second copy in the Sent Items
                    folder of the account the scanner uses. <Cite s={S.devices} />
                  </>,
                  <>
                    <strong className="text-white">One wrong button sends it to the wrong person.</strong>{" "}Many machines let you type
                    any address or pick from an old list.
                  </>,
                  <>
                    <strong className="text-white">It makes fake scans easier to believe.</strong>{" "}Scammers can send emails that
                    look like they came from an office copier. If your machine never sends email, you can tell everyone not to open one.
                  </>,
                ]}
              />
              <P>
                Check your own <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink> too. The IRS sample plan says
                client details won&apos;t be emailed “unless encryption or password protection is present.”{" "}
                <Cite s={G.irsTemplate} />{" "}
                If you copied that line, ordinary scan to email may break your own rule.
              </P>
            </>
          ),
        },
        {
          title: "Why did your scanner stop sending email?",
          body: (
            <>
              <P>
                Many scanners sign in to an email account with a saved username and password. They can&apos;t do a second login step.
                Email companies are closing that kind of sign-in. Microsoft calls it Basic authentication for SMTP AUTH.
              </P>
              <Table
                caption="Reasons an office scanner stops sending email, by email service"
                head={["Your email", "What may have happened", "What to know"]}
                body={[
                  [
                    "Microsoft 365, from late January 2027",
                    <>
                      Microsoft&apos;s change reached you. It starts “toward the end of January 2027” and spreads gradually, so
                      offices won&apos;t all be affected on the same day. <Cite s={S.reminder} />
                    </>,
                    <>
                      Scanners that use the newer sign-in, called OAuth, can keep working. Ask the maker if yours has it.{" "}
                      <Cite s={S.devices} />
                    </>,
                  ],
                  [
                    "Microsoft 365, before that date",
                    <>
                      The account&apos;s password changed, or the scanner&apos;s kind of sign-in is off. It&apos;s off if Microsoft&apos;s
                      security defaults are on. It also starts off for organizations created after January 2020.{" "}
                      <Cite s={[S.smtpAuth, S.devices]} />
                    </>,
                    "A machine that can't use TLS 1.2 or later, a way of encrypting the connection, can't send this way either.",
                  ],
                  [
                    "Google Workspace",
                    <>
                      Since May 1, 2025, Google hasn&apos;t accepted a normal account password from a device.{" "}
                      <Cite s={S.googlePrinters} />
                    </>,
                    <>
                      Some scanners use an app password, a separate code made for one device. Google says they aren&apos;t
                      recommended, and cancels them when you change the account&apos;s password. <Cite s={S.googleAppPasswords} />
                    </>,
                  ],
                  [
                    "Any service",
                    "The machine was moved, the internet or Wi-Fi password changed, or the mailbox is full or closed.",
                    "Look for an error message on the machine's screen before you change any settings.",
                  ],
                ]}
              />
              <H>Microsoft&apos;s dates, as of December 28, 2026</H>
              <P>
                These dates moved in December, so older articles may be wrong. Microsoft now lets an administrator exempt up to 50
                mailboxes until March 31, 2027. The request is made in the Microsoft 365 admin center. Microsoft says the older
                on/off setting doesn&apos;t exempt a mailbox from this change. <Cite s={S.reminder} />
              </P>
              <P>
                Microsoft&apos;s two pages don&apos;t fully agree. Its timeline still says administrators can turn the old sign-in
                back on if needed, and that the final shutoff date will be announced in the second half of 2027.{" "}
                <Cite s={S.timeline} />{" "}
                The newer post offers only the exemption. Replying to questions there, Microsoft staff said more updates will
                come before March 31, so don&apos;t count on extra time.
              </P>
              <P>
                To see if you&apos;re affected, have your administrator open the Exchange admin center and look at the “SMTP AUTH
                Clients Submission report.” It lists the accounts that still sign in the old way.{" "}
                <Cite s={S.reminder} />
              </P>
            </>
          ),
        },
        {
          title: "What not to turn off to fix a scanner",
          body: (
            <>
              <P>
                Advice online may tell you to lower your email security until the scanner works. That puts every mailbox at
                risk to save one machine. Don&apos;t do any of these, and don&apos;t let a repair person do them for you:
              </P>
              <List
                items={[
                  <>
                    Turn off Microsoft&apos;s security defaults. Microsoft says the scanner&apos;s old sign-in needs them off, but
                    they also protect your staff&apos;s logins. <Cite s={S.smtpAuth} />
                  </>,
                  "Turn off the second login step for a person's account.",
                  "Save your own email password, or an administrator's, in the scanner.",
                  "Send scans to a personal Gmail or Yahoo address to get around the problem.",
                ]}
              />
              <P>
                If you must have scan to email for a while, use a mailbox made only for the scanner. Limit the machine to sending to
                your own office addresses. Put an end date on it.
              </P>
              <P>
                Both companies also offer a relay, which can recognize your office&apos;s internet address in place of a
                password. It needs careful setup by your IT person, and scans still land in mailboxes. <Cite s={[S.devices, S.googlePrinters]} />
              </P>
            </>
          ),
        },
        {
          title: "How to scan to a locked folder instead",
          body: (
            <>
              <P>There are three ways. If you work alone or scan a few pages at a time, start with the first.</P>
              <Table
                caption="Three ways to scan client papers without email"
                head={["Way to scan", "How it works", "Watch for"]}
                body={[
                  ["From your computer", "You start the scan on the computer and choose the folder.", "The folder the program picks if you don't choose one."],
                  ["Scan to a network folder", "You press a button on the machine and the file appears in a shared office folder.", "Who can open the folder, and whether the machine is too old to connect safely."],
                  ["Scan to an online folder", "The machine sends the file to an online storage account.", "The file may pass through the machine maker's service. Ask the maker what it keeps, and add it to your list of vendors."],
                ]}
              />
              <H>Scan from a Windows computer</H>
              <P>
                Open the Windows Scan app. Select Show more, then the link under “Save file to,” and pick the client&apos;s folder. If
                you don&apos;t, scans go to a Scans folder inside Pictures. Check there for old ones. If the app isn&apos;t on your computer,
                it&apos;s in the Microsoft Store. <Cite s={S.windowsScan} />{" "}
                On a Mac, use the scanner maker&apos;s instructions.
              </P>
              <H>Set up a network folder</H>
              <P>This takes about an hour, our estimate. If you haven&apos;t shared a folder before, have your IT person do it.</P>
              <Numbered
                items={[
                  {
                    title: "Ask whether the machine supports SMB 2 or SMB 3",
                    body: (
                      <p>
                        SMB is how it saves to a Windows folder. The maker or your copier company can tell you. If it only has
                        version 1, stop and scan from a computer. Microsoft says version 1 has “significant security
                        vulnerabilities,” and Windows 11 leaves it out by default. Don&apos;t add it back.{" "}
                        <Cite s={S.oldSharing} />
                      </p>
                    ),
                  },
                  {
                    title: "Make one folder for incoming scans",
                    body: (
                      <p>
                        Call it something like Scans In. Put it on a computer or server that stays on and{" "}
                        <TextLink href="/blog/encrypt-tax-office-computer">has encryption turned on</TextLink>. Don&apos;t point the
                        machine at the folder that holds all your client files.
                      </p>
                    ),
                  },
                  {
                    title: "Give the scanner its own sign-in",
                    body: (
                      <p>
                        On that computer, add a local account for the scanner with a long password you don&apos;t use elsewhere. Leave it
                        as a standard account, never an administrator. <Cite s={S.windowsAccounts} />
                      </p>
                    ),
                  },
                  {
                    title: "Share the folder with named people only",
                    body: (
                      <p>
                        Right-click the folder, then choose Show more options, Give access to, Specific people. Add the scanner&apos;s
                        account and the people who file scans, and set each to Read/Write so they can save and move files. Don&apos;t
                        pick Everyone. Microsoft&apos;s troubleshooting steps say to
                        turn off password protected sharing. <Cite s={S.windowsShare} />{" "}
                        For client files, leave it on. Each person
                        will then usually need an account with a password on that computer.
                      </p>
                    ),
                  },
                  {
                    title: "Add the folder to the machine and test it",
                    body: (
                      <p>
                        Enter the folder&apos;s address and the scanner&apos;s sign-in in the machine&apos;s settings. Scan a blank form, not a client&apos;s.
                        Then try to open the folder from a login that shouldn&apos;t have access. It should refuse.
                      </p>
                    ),
                  },
                  {
                    title: "Turn off scan to email on the machine",
                    body: (
                      <p>
                        Delete the saved email password and the address list. If the scanner used a Google app password, remove it from the Google
                        account too. If it had a mailbox of its own, follow the steps in the next section
                        before you close it.
                      </p>
                    ),
                  },
                  {
                    title: "Empty the folder every day",
                    body: (
                      <p>
                        Whoever scans a page checks that it can be read and moves it to the client&apos;s file. Otherwise you&apos;ve
                        moved the pile from the inbox to the folder.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "How to clear old scans out of email",
          body: (
            <>
              <P>
                Stop first if you think someone got into the mailbox, or if there&apos;s a dispute or legal request about a client.
                Don&apos;t delete anything until you&apos;ve talked to an attorney. If it may be a break-in, see{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell about a data breach</TextLink>.
              </P>
              <Numbered
                items={[
                  {
                    title: "Find the name or address your scans come from",
                    body: <p>Open one old scan email and look at the sender. Older machines may have used a different one.</p>,
                  },
                  {
                    title: "Search for it",
                    body: (
                      <p>
                        Use the searches below with your own sender. Read through the results before you select them all, because a search
                        can catch other mail. <Cite s={[S.gmailSearch, S.outlookSearch]} />
                      </p>
                    ),
                  },
                  {
                    title: "Make sure each scan is in the client's file",
                    body: (
                      <p>
                        Open the saved copy and check it. Work one month at a time if there are a lot. Some papers have to be kept
                        for years, so check{" "}
                        <TextLink href="/blog/how-long-tax-preparers-keep-client-files">how long to keep each record</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Delete the emails, then empty the trash",
                    body: (
                      <>
                        <p>
                          In Gmail, open Trash and choose Empty Trash now. Left alone, messages stay there for 30 days. In Google Workspace, an
                          administrator can get them back for 25 more days once those 30 are over.{" "}
                          <Cite s={[S.gmailDelete, S.gmailRestore]} />
                        </p>
                        <p>
                          In Outlook with Microsoft 365, empty Deleted Items. Those emails can still be recovered for 14 days
                          unless your office changed the setting. The longest it can be is 30. <Cite s={S.outlookDeleted} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Look in the other places",
                    body: (
                      <p>
                        Repeat this for everyone who received scans, any shared mailbox, and the Sent folder of the account the
                        scanner used. Then check Downloads folders. If you have an email archive or backup, ask that company how long it
                        keeps deleted mail.
                      </p>
                    ),
                  },
                  {
                    title: "Write down what you did",
                    body: <p>Note the date, the mailboxes and who did it. Put it with your security plan records.</p>,
                  },
                ]}
              />
              <CopyText title="Searches that find old scans" text={SEARCHES} />
              <Example title="Example: a made-up office with three years of scans">
                <P>
                  Priya&apos;s office is made up. She and one employee, Tom, use one machine that emails scans to both of them. She
                  searches each inbox for the scanner&apos;s address and finds scans going back three years.
                </P>
                <P>
                  She does one month at a time. Four scans were never saved to a client&apos;s file, so she saves those first. Then she
                  finds the same scans again in the Sent Items of the account the scanner used, and deletes them there. She
                  empties the trash in all three mailboxes and writes the date in her log.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "Office printer settings to check, by task",
          body: (
            <>
              <P>
                Print this table and take it to the machine. You can change some settings on its screen. For the rest, find the
                machine&apos;s network address in its network menu, then type that address into a web browser on an office computer.
                Write down each old setting before you change it, and print and scan a test page after each change.
              </P>
              <Table
                caption="One-page setup for an office printer that scans, listed by task"
                head={["Task", "What to set", "Words to look for"]}
                body={[
                  [
                    "Getting into the settings",
                    <>
                      Replace the factory password with a long one of your own. Save it in your password manager. IRS Publication 4557
                      names printers when it says to change default passwords. <Cite s={G.irs4557} />
                    </>,
                    "Administrator, EWS, system password",
                  ],
                  [
                    "Connecting",
                    "Use a cable and turn wireless off, or join your private office Wi-Fi. Never use the guest Wi-Fi. Turn off direct phone connections if you don't use them.",
                    "Wireless, Wi-Fi Direct, Bluetooth",
                  ],
                  [
                    "Reaching it from outside",
                    <>
                      Turn off remote access you don&apos;t use. NIST lists limiting it, including for service technicians.{" "}
                      <Cite s={S.nist} />{" "}
                      Ask your IT person to check that the settings page can&apos;t be opened from the internet.
                    </>,
                    "Remote management, cloud printing, web services",
                  ],
                  [
                    "Scanning",
                    "Leave only the scan folder. Remove saved email passwords, old addresses and USB scanning if you don't use it.",
                    "Address book, destinations, SMTP, USB",
                  ],
                  [
                    "Printing client papers",
                    "Hold the job until the person enters a PIN at the machine. If yours can't do that, move it away from the waiting room.",
                    "Secure print, private print, PIN print",
                  ],
                  [
                    "Clearing stored jobs",
                    <>
                      Delete saved jobs. Turn on encryption and overwriting if the machine has a drive. The FTC says a copier&apos;s
                      drive “stores data about the documents it copies, prints, scans, faxes or emails.” <Cite s={S.copier} />
                    </>,
                    "Job storage, mailbox, image overwrite, hard disk security",
                  ],
                  [
                    "Updating",
                    <>
                      Install the maker&apos;s updates, and don&apos;t cut the power during one. NIST calls outdated software on these
                      machines “a common vulnerability.” <Cite s={S.nist} />
                    </>,
                    "Firmware, software update",
                  ],
                  [
                    "Getting it repaired or replaced",
                    <>
                      Stay with the technician. Before the machine leaves, use{" "}
                      <TextLink href="/blog/shred-client-files-and-wipe-computers">our steps for a copier&apos;s storage</TextLink>.
                    </>,
                    "Your lease or service contract",
                  ],
                ]}
              />
              <P>
                If the maker no longer updates the machine, plan to replace it. Until then, turn off everything on it you don&apos;t use, and ask
                your IT person to keep it apart from the computers that hold client files. If you don&apos;t know the
                settings password, ask the company that installed the machine. A full reset can erase your setup.
              </P>
            </>
          ),
        },
        {
          title: "What the IRS sample plan says about wireless printers",
          body: (
            <>
              <P>
                The IRS sample security plan covers anything with wireless, including printers, copiers, fax machines and TVs. It says their
                factory passwords will be changed. Then it gives three choices: “All default passwords will be reset or the device
                will be disabled from wireless capability or the device will be replaced with a non-wireless capable device.”{" "}
                <Cite s={G.irsTemplate} />
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Change the password.</strong>{" "}Start here. It keeps the machine you have.
                  </>,
                  <>
                    <strong className="text-white">Turn off wireless.</strong>{" "}This works if you can run a cable. Change the
                    password anyway, because a wired printer has a settings page too.
                  </>,
                  <>
                    <strong className="text-white">Replace the machine.</strong>{" "}Do this if you can&apos;t change its password or turn
                    its wireless off.
                  </>,
                ]}
              />
              <P>
                This is a sample, and the FTC rule itself doesn&apos;t mention printer passwords. The rule does say to identify and
                manage the devices you rely on. <Cite s={G.ftcParts}>314.4(c)(2)</Cite>{" "}
                If your plan was copied from the IRS sample, your office has said it will do this.
              </P>
            </>
          ),
        },
        {
          title: "What to write in your security plan about scanning",
          body: (
            <>
              <P>Fill in the brackets and delete what doesn&apos;t fit. Don&apos;t write that something is done until it is.</P>
              <CopyText title="Printers and scanning" text={PLAN} />
              <P>
                Add the printer to your equipment list as well, and the scan folder to{" "}
                <TextLink href="/blog/find-where-client-information-is-kept">your list of places client information is kept</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

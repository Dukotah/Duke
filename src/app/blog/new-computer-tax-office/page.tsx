import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "new-computer-tax-office";
export const metadata = guideMetadata(SLUG);

const INTUIT = "https://accountants.intuit.com/support/en-us/help-article";
const WINDOWS = "https://support.microsoft.com/en-us/windows";

const S = {
  drakeMove: { label: "Drake's steps for a new computer", href: "https://kb.drakesoftware.com/kb/Drake-Tax/16279.htm" },
  drakeNeeds: { label: "Drake Tax system requirements", href: "https://kb.drakesoftware.com/kb/Drake-Tax/11776.htm" },
  proseriesMove: {
    label: "Intuit's steps for ProSeries on a new computer",
    href: `${INTUIT}/install-products/installing-proseries-new-computer/L1krO1eyV_US_en_US`,
  },
  proseriesBackup: {
    label: "Intuit on the ProSeries Local Backup tool",
    href: `${INTUIT}/back-data/use-proseries-local-backup-tool/L0B4Jywiy_US_en_US`,
  },
  proseriesNeeds: {
    label: "ProSeries system requirements",
    href: `${INTUIT}/product-system-requirements/system-requirements-proseries-fixed-asset-manager/L33ipWfgx_US_en_US`,
  },
  lacerteMove: {
    label: "Intuit's steps for Lacerte on a new computer",
    href: `${INTUIT}/download-products/install-lacerte-new-computer/L5kH8e3C2_US_en_US`,
  },
  lacerteNeeds: {
    label: "Lacerte system requirements",
    href: `${INTUIT}/product-system-requirements/lacerte-system-requirements/L4QtkL7WO_US_en_US`,
  },
  ultrataxMove: {
    label: "Thomson Reuters' steps for UltraTax CS",
    href: "https://www.thomsonreuters.com/en-us/help/ultratax-cs/get-started/install-and-update/move-cs-professional-suite-applications",
  },
  taxactMove: {
    label: "TaxAct's steps for Professional Editions",
    href: "https://www.taxact.com/support/24468/transfer-to-new-computer-professional-editions",
  },
  updates: { label: "Microsoft on Windows updates", href: `${WINDOWS}/deployment/updates-lifecycle/install-windows-updates` },
  deviceEncryption: {
    label: "Microsoft on Device Encryption",
    href: `${WINDOWS}/security/encryption/device-encryption-in-windows`,
  },
  bitlocker: {
    label: "Microsoft on BitLocker Drive Encryption",
    href: `${WINDOWS}/security/encryption/bitlocker-drive-encryption`,
  },
  accounts: { label: "Microsoft on user accounts", href: `${WINDOWS}/security/identity-signin/manage-user-accounts-in-windows` },
  windowsBackup: {
    label: "Microsoft on Windows Backup",
    href: `${WINDOWS}/experience/backup-recovery/back-up-and-restore-with-windows-backup`,
  },
  oneDriveFolders: {
    label: "Microsoft on OneDrive folder backup",
    href: "https://support.microsoft.com/en-us/onedrive/back-up-your-folders-with-onedrive",
  },
  windowsReset: { label: "Microsoft's page on resetting a PC", href: `${WINDOWS}/experience/backup-recovery/reset-your-pc` },
  macMove: { label: "Apple on Migration Assistant", href: "https://support.apple.com/en-us/102613" },
} as const satisfies Record<string, Source>;

const SWAP_SHEET = `NEW COMPUTER: SWAP-DAY SHEET

Office: [name]
New computer: [make, model, serial number]
Old computer: [make, model, serial number]
Person doing the move: [name]. If from outside the office, privacy notice given: [date]
Swap day: [date, with nothing due]

BEFORE SWAP DAY, NEW COMPUTER (no client files yet)
[ ] Windows or macOS updates installed, until none are left
[ ] Antivirus and firewall on
[ ] Drive encryption on and finished
[ ] Recovery key saved away from this computer, and we know how to get to it without this computer
[ ] Each person has their own login. Daily work is not done in an administrator account
[ ] Screen locks by itself after a few minutes
[ ] Checked which folders copy themselves to OneDrive or iCloud
[ ] Tax software installed from the maker's site, for each year we need

SWAP DAY, OLD COMPUTER
[ ] Waiting e-files sent, and acknowledgements downloaded
[ ] Everyone has stopped working in the tax software
[ ] EFIN, firm details and software settings written down
[ ] Full backup made with the tax software's own backup tool
[ ] Files kept outside the tax software listed and copied
[ ] Copies made only on: [encrypted drive or stick, and its label]

SWAP DAY, NEW COMPUTER
[ ] Backup restored with the maker's steps
[ ] Client count matches for each tax year
[ ] Three old returns opened: [tax years only, no names]
[ ] One signed Form 8879 and one scan opened
[ ] One return printed to PDF
[ ] Second step works for tax software, email, portal and cloud storage
[ ] Antivirus and firewall still on
[ ] New backup job set up, run, and one file restored from it
[ ] No new work goes on the old computer from: [date]

AFTERWARD
[ ] Old computer off, unplugged and locked in: [place]
[ ] Transfer drive or stick locked in: [place]
[ ] Device list and change notes updated in our security plan
[ ] Earliest date to erase the old computer: [date]
[ ] Old computer erased, drive destroyed, log filled in: [date]
[ ] Transfer drive or stick destroyed, or added to our device list: [date]

Checked by: [name]    Date: [date]`;

const PLAN_LINES = `LINE 1: DEVICE LIST

[New computer: make, model, last 4 of serial number]. Location: [place]. Main user: [name]. Holds: [tax returns, scans, email]. Encrypted: yes, checked [date]. Recovery key kept in: [place, never the key itself]. In service: [date]. Last checked: [date].

[Old computer: make, model, last 4 of serial number]. Out of service: [date]. Now in: [locked place]. Erased: [date]. Drive destroyed: [date]. Record kept in: [place].

LINE 2: CHANGES

[Date]: Replaced [old computer] with [new computer]. Before client files moved, [name] checked updates, encryption, logins and antivirus. Files moved on [encrypted device]. We opened three old returns and restored one file from the new backup on [date]. Still to do: [erase old computer by (date), or nothing].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Update and encrypt the new computer before any client file touches it. Move the files on an encrypted drive using
          your tax software&apos;s own steps, then open three old returns and test a new backup. Lock the old computer away
          until you&apos;re sure nothing is missing. Then erase it and have its drive destroyed.
        </>
      }
      lead={
        <>
          For small offices that keep tax software and client files on their own computers. There&apos;s a one-page sheet for
          swap day and the two lines to change in your security plan.
        </>
      }
      read="December 27, 2026"
      sources={[G.ftcParts, G.ftcExempt, G.ftcRulemaking, G.irs4557, G.irsTemplate, G.taxExceptions, ...Object.values(S)]}
      related={[
        "encrypt-tax-office-computer",
        "shred-client-files-and-wipe-computers",
        "how-to-back-up-your-small-business-data",
        "windows-10-tax-office",
      ]}
      next={{ title: "New computer sorted? Check the rest of the office" }}
      sections={[
        {
          title: "Start with your software maker's steps",
          body: (
            <>
              <P>
                These pages tell you how to move the program and its data. Open yours before you pick a day.
              </P>
              <Table
                caption="Tax software makers' pages on moving to a new computer"
                head={["Program", "What the maker says", "Watch for"]}
                body={[
                  [
                    "Drake Tax",
                    <>
                      Make a backup, install the program fresh, then restore. Don&apos;t copy the installation itself.{" "}
                      <Cite s={S.drakeMove} />
                    </>,
                    "“Dropbox or similar file transfer systems are not supported.” The backup screen also has an optional box called “Include DD Archive Cabinet.” Ask Drake whether you need it for your stored documents.",
                  ],
                  [
                    "ProSeries",
                    <>
                      Install each year on the new computer. Then use Migrate ProSeries in the File menu to back up on the old one and
                      restore on the new one.{" "}
                      <Cite s={[S.proseriesBackup, S.proseriesMove]} />
                    </>,
                    "The tool only picks up files in the default data folder. It puts the backup in a folder on your desktop. Pay-per-return balances in prior-year programs don't transfer.",
                  ],
                  [
                    "Lacerte",
                    <>
                      Back up clients and options, install, then restore. <Cite s={S.lacerteMove} />
                    </>,
                    <>
                      Syncing services such as Dropbox, Google Drive and OneDrive “aren&apos;t supported for data storage, backup,
                      or sharing purposes.” <Cite s={S.lacerteNeeds} />
                    </>,
                  ],
                  [
                    "UltraTax CS",
                    <>
                      Back up, install the oldest year first, then restore. <Cite s={S.ultrataxMove} />
                    </>,
                    "Send waiting e-files before you move. Write down your EFIN and firm details from the old setup.",
                  ],
                  [
                    "TaxAct Professional",
                    <>
                      Install from your online account, then copy the whole Client Data folder to the same place.{" "}
                      <Cite s={S.taxactMove} />
                    </>,
                    "Keep each year's files separate.",
                  ],
                ]}
              />
              <P>
                If yours isn&apos;t listed, search the maker&apos;s help site for “new computer,” or call its support line. If your tax
                program runs entirely online, there may be no returns to move. Your downloads, scans and saved PDFs still need the
                steps below.
              </P>
              <H>Before you buy</H>
              <P>
                Check the maker&apos;s system requirements against the exact model. A computer can be new and still not run your
                program. Drake says computers with ARM-based processors “are not supported,” and that Windows in S mode won&apos;t
                work with it. You can switch S mode off, but not back on. ProSeries isn&apos;t supported on Windows 11 S either.{" "}
                <Cite s={[S.drakeNeeds, S.proseriesNeeds]} />{" "}
                Ask the seller about both.
              </P>
              <P>
                Also ask whether it has Windows Home or Pro. The Windows tool for encrypting a memory stick or outside drive,
                BitLocker Drive Encryption, comes with Pro and not with Home. <Cite s={S.bitlocker} />
              </P>
            </>
          ),
        },
        {
          title: "The whole swap on one page",
          body: (
            <>
              <P>
                Print this and tick it by hand. The order is our suggestion. It keeps client files off the new computer until
                it&apos;s protected, and keeps the old one until you know the move worked.
              </P>
              <CopyText title="Swap-day sheet" text={SWAP_SHEET} />
              <P>Pick a day with nothing due. If you&apos;re in the middle of filing season and the old computer still works safely, wait.</P>
              <H>If someone outside the office does the move</H>
              <P>
                A computer repair person may be able to see client files. Federal tax privacy rules let someone you&apos;ve contracted
                with to maintain or repair your tax equipment see return information only as far as the job requires. Each person who
                will see it must first get a written notice about the privacy laws, sections 6713 and 7216, and their penalties.{" "}
                <Cite s={G.taxExceptions}>26 CFR 301.7216-2(d)(2)</Cite>{" "}
                If you can, turn on the new computer&apos;s encryption and copy the client files yourself.
              </P>
            </>
          ),
        },
        {
          title: "Before any client file lands on it",
          body: (
            <>
              <P>
                The FTC Safeguards Rule requires encryption for stored client information, and a second step at login for anyone using your
                systems. Each has a narrow exception that the person in charge of your security has to approve. <Cite s={G.ftcParts}>314.4(c)(3) and (c)(5)</Cite>{" "}
                Having fewer than 5,000 clients doesn&apos;t remove either one. <Cite s={G.ftcExempt} />
              </P>
              <Numbered
                items={[
                  {
                    title: "Install every update",
                    body: (
                      <p>
                        On Windows 11, open Settings, then Windows Update, and check for updates. Restart and check again until
                        nothing is left. <Cite s={S.updates} />
                      </p>
                    ),
                  },
                  {
                    title: "Turn on encryption and save the key",
                    body: (
                      <>
                        <p>
                          Look, even on a brand-new computer. Windows turns Device Encryption on when you set up with a Microsoft,
                          work or school account. With a local account, it doesn&apos;t turn on by itself.{" "}
                          <Cite s={S.deviceEncryption} />
                        </p>
                        <p>
                          Then save the recovery key somewhere away from the computer, and make sure you can get to it from another device or on paper.{" "}
                          <TextLink href="/blog/encrypt-tax-office-computer">Our encryption guide</TextLink>{" "}
                          shows each screen for Windows and Mac.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Give each person their own login",
                    body: (
                      <p>
                        Keep one administrator account for installing programs, and use a standard account for daily work. Microsoft
                        warns that administrators can “access all files.” In Settings, go to Accounts, then Other user.{" "}
                        <Cite s={S.accounts} />
                      </p>
                    ),
                  },
                  {
                    title: "Set up the second step again",
                    body: (
                      <p>
                        Sign in to your tax software, email, client portal and cloud storage from the new computer. Make sure each
                        one asks for a second step. Later, remove the old computer from any list of trusted devices.
                      </p>
                    ),
                  },
                  {
                    title: "See where your folders are being copied",
                    body: (
                      <>
                        <p>
                          Windows Backup can send your Desktop and Documents folders to OneDrive. Microsoft says the app is
                          made for personal accounts, and that work or school accounts won&apos;t work with it.{" "}
                          <Cite s={S.windowsBackup} />{" "}
                          So a backup folder saved to the desktop could end up in someone&apos;s personal cloud storage.
                        </p>
                        <p>
                          Check both computers. Open OneDrive&apos;s settings, choose the Sync and backup tab, then Manage backup.
                          When you turn a folder off, read the choice carefully. One option removes the files from your computer,
                          and the other removes them from OneDrive. <Cite s={S.oneDriveFolders} />
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Moving the files, and counting the copies",
          body: (
            <>
              <P>
                A move can leave client files in four or five places. Know where each copy is and what happens to it.
              </P>
              <Table
                caption="Copies made during a computer move and what to do with each"
                head={["Copy", "During the move", "Afterward"]}
                body={[
                  [
                    "The old computer",
                    "Stop adding work to it once the backup is made. Otherwise you'll have two versions of the same return.",
                    "Lock it up, then erase it and have the drive destroyed.",
                  ],
                  [
                    "The memory stick or outside drive",
                    "Encrypt it before the first file goes on. Label it. Don't leave it in a bag or a car.",
                    "Lock it up until the new backup is tested. Then have it destroyed, or keep it on your device list. Deleting the files isn't enough.",
                  ],
                  [
                    "A backup folder on the desktop",
                    "Check whether that desktop copies itself to a cloud account.",
                    "Delete it from the new computer and any cloud account, and empty the trash in both.",
                  ],
                  [
                    "Files sent by email or a sharing link",
                    "Don't move client files this way. Copies can stay in the sent folder, the inbox and the link.",
                    "If someone already did, delete each copy and turn off the link.",
                  ],
                  [
                    "The old computer's regular backup",
                    "Leave it alone. It's your safety net.",
                    "Keep it until the new backup is tested and you've decided what you still have to keep.",
                  ],
                ]}
              />
              <P>
                The IRS sample security plan says to use BitLocker or similar encryption on USB drives that hold client
                information. <Cite s={G.irsTemplate} />{" "}
                If neither computer has Windows Pro, use a drive with its own built-in encryption. Unlock it on the new computer
                before you count on it.
              </P>
              <H>Files your tax software won&apos;t bring along</H>
              <List
                items={[
                  "Scans, signed forms and PDFs saved in Documents, Downloads or on the desktop.",
                  "Spreadsheets, engagement letters and organizers.",
                  "Email stored only on that computer.",
                  <>
                    Passwords saved in the browser. Move them to{" "}
                    <TextLink href="/blog/tax-office-password-rules">a password manager</TextLink>. Don&apos;t export them to a file
                    and leave it on the stick.
                  </>,
                  "The scanner's settings. It may still be sending scans to a folder on the old computer.",
                  "Shared folders. Another computer in the office may be opening files from the old one.",
                ]}
              />
              <H>On a Mac</H>
              <P>
                Migration Assistant can copy accounts, documents, apps and settings straight from the old Mac. Apple says to turn
                off antivirus, firewall or VPN software until you&apos;re done. Turn it back on the same day. <Cite s={S.macMove} />
              </P>
            </>
          ),
        },
        {
          title: "Test it before you trust it",
          body: (
            <>
              <P>
                “Restore complete” tells you the copying finished. Opening files tells you they work. Choose three returns that are
                different from each other.
              </P>
              <List
                items={[
                  "One from last season.",
                  "One from the oldest year you still have to keep.",
                  "One with extras, such as a business, a second state or attached PDFs.",
                ]}
              />
              <P>
                For each one, look at the numbers, the preparer details and any attachments. Then compare the number of clients in each tax
                year on both computers. If the counts don&apos;t match, stop and call the maker&apos;s support line while you still have the
                old computer.
              </P>
              <P>
                Next, set up the backup on the new computer. The old backup job doesn&apos;t follow you. Run it once, then restore one
                file to a new folder and open it.{" "}
                <TextLink href="/blog/how-to-back-up-your-small-business-data">How to back up and test it</TextLink>{" "}
                has the details. The IRS tells tax offices to keep encrypted backups on outside drives or in cloud storage.{" "}
                <Cite s={G.irs4557} />
              </P>
            </>
          ),
        },
        {
          title: "Can you use the family computer?",
          body: (
            <>
              <P>
                The FTC rule doesn&apos;t mention family computers. We suggest you don&apos;t, and the IRS sample plan gives the same advice.
                It says to “use separate personal and business computers,” and that this matters most when other people, such as
                children, use the personal one. <Cite s={G.irsTemplate} />
              </P>
              <P>
                Separate logins help only partly. Anyone with an administrator account on that computer can get to all the files on it.{" "}
                <Cite s={S.accounts} />{" "}
                The IRS sample plan also says not to use a business computer for web surfing, gaming or downloading videos.{" "}
                <Cite s={G.irsTemplate}>Sample Attachment B</Cite>
              </P>
              <P>
                If it&apos;s the only computer you have, make it a work computer. Move the family&apos;s things off, remove their
                accounts, and do every step above. If you must share it for now, see{" "}
                <TextLink href="/blog/home-based-tax-preparer-wisp">working from home</TextLink>. It also works the other way: don&apos;t hand the old office computer down to a relative
                after a simple reset.
              </P>
            </>
          ),
        },
        {
          title: "The old computer: hold, erase, log",
          body: (
            <Numbered
              items={[
                {
                  title: "Hold it",
                  body: (
                    <>
                      <p>
                        Shut it down, unplug it and lock it up. We suggest keeping it for about 30 days, and longer if you
                        haven&apos;t yet opened everything you need. The rule doesn&apos;t set a number of days.
                      </p>
                      <p>
                        It still holds client files, so it still needs encryption and a place on your device list.
                      </p>
                    </>
                  ),
                },
                {
                  title: "Decide whether it's really leaving",
                  body: (
                    <>
                      <p>
                        You may need an old computer for old tax years. Intuit says you can keep using your current computer for ProSeries
                        2020 and earlier. It recommends doing that if you have a pay-per-return balance in a prior-year program.{" "}
                        <Cite s={S.proseriesMove} />
                      </p>
                      <p>
                        If you keep it, it&apos;s a working office computer with the same rules as the others. If it runs Windows 10,
                        read <TextLink href="/blog/windows-10-tax-office">whether you can still use it</TextLink> first.
                      </p>
                    </>
                  ),
                },
                {
                  title: "Erase it, then have the drive destroyed",
                  body: (
                    <>
                      <p>
                        IRS Publication 4557 says to delete all information from a device before you get rid of it, and to
                        physically destroy hard drives. Another list in the same booklet says to “wipe clean or destroy” them. Doing
                        both is our suggestion. <Cite s={G.irs4557} />{" "}
                        Microsoft says the erasing done by its own reset “does not meet government and industry data erasure
                        standards,” so don&apos;t stop there. <Cite s={S.windowsReset} />
                      </p>
                      <p>
                        <TextLink href="/blog/shred-client-files-and-wipe-computers">How to wipe an old computer</TextLink>{" "}
                        has the steps and a filled-in disposal log. Check{" "}
                        <TextLink href="/blog/how-long-tax-preparers-keep-client-files">how long you have to keep files</TextLink>{" "}
                        before you erase the last copy of anything.
                      </p>
                    </>
                  ),
                },
                {
                  title: "Log it",
                  body: (
                    <p>
                      Write down the serial number, the date, what was done and who did it. Keep the destruction company&apos;s
                      record with it. Then remove the old computer from your Microsoft or Apple account and your software&apos;s list
                      of devices. Save any BitLocker key you still need first.
                    </p>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "The two lines to change in your plan",
          body: (
            <>
              <P>
                Your <TextLink href="/blog/what-is-a-wisp">written security plan, or WISP</TextLink>, should match the computers you
                really have. Two parts of the FTC rule apply here.
              </P>
              <Named
                items={[
                  {
                    name: "The device list",
                    body: (
                      <>
                        The rule says to “identify and manage” your devices and systems. <Cite s={G.ftcParts}>314.4(c)(2)</Cite>{" "}
                        The IRS sample plan has a table for this, with each item&apos;s location, main user, in-service date and
                        last check. <Cite s={G.irsTemplate}>Sample Attachment E</Cite>
                      </>
                    ),
                  },
                  {
                    name: "The note about changes",
                    body: (
                      <>
                        The rule also says to “adopt procedures for change management.” <Cite s={G.ftcParts}>314.4(c)(7)</Cite>{" "}
                        The FTC explained that an office adding machines “would need to evaluate the security of the new
                        devices.” <Src s={G.ftcRulemaking}>The FTC&apos;s 2021 explanation</Src>{" "}
                        also covers the effect of removing one. The rule doesn&apos;t give a form for this. A dated note is our suggestion.
                      </>
                    ),
                  },
                ]}
              />
              <Example title="Both lines, filled in for a made-up office">
                <P>This two-person office, its dates and its serial numbers are invented.</P>
                <P>
                  <strong className="text-white">Device list.</strong>{" "}
                  Front desk desktop, serial ending 7Q21. Main user: Lee. Holds tax returns, scans and email. Encrypted, checked
                  November 9, 2026. Recovery key printed in the owner&apos;s safe. In service November 12, 2026.
                </P>
                <P>
                  Old front desk desktop, serial ending 3B08. Out of service November 12, 2026. Locked in the supply cabinet. Erased
                  December 14. Drive destroyed December 16. Record in the Disposal folder.
                </P>
                <P>
                  <strong className="text-white">Changes.</strong>{" "}
                  November 12, 2026: Replaced the front desk computer. Pat checked updates, encryption, logins and antivirus on
                  November 9, before client files moved. Files moved on an encrypted drive. Opened returns from 2022, 2023 and 2025,
                  and restored one file from the new backup. The scanner was still sending to the old computer. Fixed the same day.
                </P>
              </Example>
              <CopyText title="Two plan lines to copy" text={PLAN_LINES} />
              <P>
                Anything else in the plan that names the old computer needs the same fix, such as the backup section. For other
                changes that call for an update, see{" "}
                <TextLink href="/blog/how-often-to-update-your-wisp">how often to update your WISP</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

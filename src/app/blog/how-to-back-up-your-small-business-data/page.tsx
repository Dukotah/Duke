import { TextLink } from "@/components/compliance";
import { cfr, type Source } from "@/content/compliance/sources";
import { FTC_OFFICES, HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "how-to-back-up-your-small-business-data";
export const metadata = guideMetadata(SLUG);

const INTUIT = "https://accountants.intuit.com/support/en-us/help-article";
const S = {
  cisaBackup: {
    label: "CISA on backing up business data",
    href: "https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/back-up-business-data",
  },
  drakeBackup: { label: "Drake on automatic backups", href: "https://kb.drakesoftware.com/kb/Drake-Tax/14306.htm" },
  drakeRestore: { label: "Drake on restoring a backup", href: "https://kb.drakesoftware.com/kb/Drake-Tax/14309.htm" },
  proseriesBackup: {
    label: "Intuit on ProSeries backups",
    href: `${INTUIT}/back-data/copy-back-client-files-using-proseries/L5Gr8VDZ6_US_en_US`,
  },
  proseriesRestore: {
    label: "Intuit on restoring ProSeries files",
    href: `${INTUIT}/back-data/restoring-client-data-files-using-proseries/L0oHSVmsm_US_en_US`,
  },
  lacerteFiles: {
    label: "Intuit on where Lacerte keeps its files",
    href: `${INTUIT}/file-management/understanding-lacerte-data-file-structure/L0o9T6jSz_US_en_US`,
  },
  lacerteBackup: {
    label: "Intuit on Lacerte backups",
    href: `${INTUIT}/back-data/backing-client-files-lacerte/L0nJ7Tpfd_US_en_US`,
  },
  proconnect: { label: "Intuit's ProConnect Tax questions", href: "https://accountants.intuit.com/tax-software/tax-online/faqs/" },
  recoveryKey: {
    label: "Microsoft on backing up the recovery key",
    href: "https://support.microsoft.com/en-us/windows/security/encryption/back-up-your-bitlocker-recovery-key",
  },
  timeMachine: {
    label: "Apple on Time Machine backup disks",
    href: "https://support.apple.com/guide/mac-help/choose-a-backup-disk-set-encryption-options-mh11421/mac",
  },
} as const satisfies Record<string, Source>;

const RECORD = `BACKUP TEST

Date and who tested: [date, name]
Backup tested: [online backup, or which drive]
Date of the backup we used: [date]
What we restored: [type of file and year, no client names]
Where we restored it: [new folder or spare computer]
Did it open, and was it complete: [yes or no, what we checked]
How long it took: [minutes]
Problems, and who will fix them by when: [note, or none]
Test copies deleted: [date]
Next test: [date]`;

const PLAN = `Backups

We back up [tax software data, scanned client papers, email, office files] from [computers and accounts].

An encrypted online backup runs every [day] by itself and keeps older versions for [length of time]. A second copy goes onto an encrypted drive every [week, or day in tax season]. The drive is unplugged afterward and locked in [place].

[Name] gets an alert if a backup fails and fixes it within [two] working days. The backup account has its own password and a second step.

The password and recovery key for each backup are kept in [place], away from the computers and the backup drive. [Name] and [name] can get to them.

Every [three months], [name] restores [two] files to a separate folder, opens them and writes down the result.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Back up to an online service that runs by itself every day, and keep a second encrypted copy on a drive you unplug. Then
          restore a file and open it. Until you&apos;ve done that, you don&apos;t know the backup works.
        </>
      }
      lead="For a small office with no IT department. It covers where tax programs keep client data, how to look after the recovery key, and a test record you can copy."
      read={HEALTH ? undefined : "December 28, 2026"}
      sources={[G.irs4557, G.ftcParts, ...(HEALTH ? [G.hipaaRisk, G.hhsCloud] : []), G.cisaRansomware, G.oneDriveRestore, ...Object.values(S)]}
      related={[
        "encrypt-tax-office-computer",
        "ransomware-protection-small-business",
        "new-computer-tax-office",
        "wisp-log-and-records-to-keep",
        "tax-office-fire-evacuation-plan",
      ]}
      next={{ title: "Not sure your backup works?" }}
      sections={[
        {
          title: "Syncing isn't a backup",
          body: (
            <>
              <P>
                OneDrive, Google Drive and Dropbox keep the same files in several places. That&apos;s handy, but when a file is deleted
                or scrambled on one computer, the change can copy to all of them.
              </P>
              <P>
                These services do keep older versions for a while. With a paid Microsoft 365 plan, for example, you can
                take a whole OneDrive back to any point in the last 30 days. <Cite s={G.oneDriveRestore} />{" "}That helps if you notice in time. It won&apos;t help if the account
                itself is closed or taken over, or if you find out in month three.
              </P>
            </>
          ),
        },
        {
          title: "What the rules say",
          body: (
            <>
              {HEALTH && <P>
                If HIPAA covers your office, a backup you can restore from is required, and so is a plan for restoring lost data.{" "}
                <Cite s={G.hipaaRisk}>164.308(a)(7)</Cite>{" "}
                <TextLink href="/blog/hipaa-security-checklist-sonoma-county-healthcare">The rest of the HIPAA list</TextLink>.
              </P>}
              <P>
                The FTC rule for {FTC_OFFICES}{" "}offices doesn&apos;t name backups. It does say client information you store has to be
                encrypted, unless that isn&apos;t feasible and the person in charge of your plan approves another way to protect it. A
                backup is stored client information. <Cite s={G.ftcParts}>314.4(c)(3)</Cite>
              </P>
              <P>
                Making backups is IRS advice. Publication 4557 tells tax offices to back up to a safe outside place “not connected
                fulltime to a network,” and to encrypt the copies. It suggests a monthly backup, “or more often during the filing
                season.” <Cite s={G.irs4557}>Pages 4, 7 and 12</Cite>{" "}We think a month is too long to lose, so the setup below runs
                every day.
              </P>
            </>
          ),
        },
        {
          title: "Where your tax software keeps client data",
          body: (
            <>
              <P>
                A backup of your Documents folder can miss your tax returns, because the tax program may keep them somewhere else.
                This is what the makers&apos; own pages said on December 28, 2026.
              </P>
              <Table
                caption="Where tax programs keep client data and what the maker says about backups"
                head={["Program", "Where the data is", "What to know"]}
                body={[
                  [
                    "Drake Tax on your computer",
                    "In the program's own folders. Copy them with its backup tool, under Tools, File Maintenance, Backup.",
                    <>
                      Automatic backups run only on the computer where you turned them on, while it&apos;s on and someone is logged in.
                      Scanned papers in Drake Documents go in only if you tick “Include DD Archive Cabinet.”{" "}
                      <Cite s={S.drakeBackup} />
                    </>,
                  ],
                  [
                    "ProSeries on your computer",
                    <>
                      In a folder for each year, such as C:\ProWin25 for ProSeries Professional. The names differ for ProSeries Basic
                      and for networks. <Cite s={S.proseriesBackup} />
                    </>,
                    "Intuit lists the exact folders to include. It says it doesn't offer a cloud backup service for desktop users, and it advises against backup tools that sync in real time.",
                  ],
                  [
                    "Lacerte on your computer",
                    <>
                      In a folder for each year and type of return. Press F10 in the program to see the location.{" "}
                      <Cite s={S.lacerteFiles} />
                    </>,
                    <>
                      Back up every one of those folders and the system file folder. Intuit says it doesn&apos;t keep a backup of your
                      Lacerte data. <Cite s={S.lacerteBackup} />
                    </>,
                  ],
                  [
                    "ProConnect Tax",
                    "On Intuit's servers.",
                    <>
                      Closing your account removes your access. Intuit recommends saving your own copies regularly.{" "}
                      <Cite s={S.proconnect} />
                    </>,
                  ],
                ]}
              />
              <P>
                For any other program, ask the company two questions. Which folders do we need to back up? If you store the data, how do
                we get our own copy?
                {linkIsUp("/blog/does-tax-software-cover-your-wisp") && (
                  <>
                    {" "}For more on who does what, read{" "}
                    <TextLink href="/blog/does-tax-software-cover-your-wisp">what your tax software covers and what it leaves to you</TextLink>.
                  </>
                )}
              </P>
            </>
          ),
        },
        {
          title: "A setup that works for a small office",
          body: (
            <>
              <P>
                CISA, the federal cybersecurity agency, suggests three copies of important files, on two kinds of storage, with one
                copy away from the office. <Cite s={S.cisaBackup} />{" "}
                Your working files are the first copy. These steps make the other two.
              </P>
              <Numbered
                items={[
                  {
                    title: "List what you'd miss",
                    body: (
                      <p>
                        Client {HEALTH && "or patient "}files, tax {HEALTH && "or practice "}software data, email, accounting, and{" "}
                        {HEALTH && "x-rays or "}scans if you have them. Check the computers where someone saves to the desktop.
                      </p>
                    ),
                  },
                  {
                    title: "Set up an automatic online backup",
                    body: (
                      <p>
                        Use a backup service, not only a synced folder. Set it to run every day by itself and to keep older versions
                        for at least a month. Add the tax software folders by hand if it only picks up Documents. The company will
                        hold client information, so{" "}
                        <TextLink href="/blog/soc-2-report-for-tax-software">check it like any other vendor</TextLink>.
                        {HEALTH && (
                          <>
                            {" "}Health offices need a signed agreement with the company, even if the files are encrypted.{" "}
                            <Cite s={G.hhsCloud} />
                          </>
                        )}
                      </p>
                    ),
                  },
                  {
                    title: "Keep a second copy on a drive",
                    body: (
                      <p>
                        Encrypt it. Plug it in to make the copy, then unplug it and lock it up. A drive that&apos;s always connected can be
                        scrambled along with everything else.
                      </p>
                    ),
                  },
                  {
                    title: "Protect the backup account",
                    body: (
                      <p>
                        Give it its own password and a second step. Someone who can log in to it can delete your copies.
                      </p>
                    ),
                  },
                  {
                    title: "Turn on failure alerts",
                    body: <p>Send them to a person who reads them. Backups can stop for months without anyone noticing.</p>,
                  },
                ]}
              />
              <H>Keep the recovery key away from the drive</H>
              <P>
                An encrypted drive opens with the password you set. If you forget it, a drive locked with Windows BitLocker can be
                opened with a 48-digit recovery key. Microsoft says it can&apos;t find or replace a lost one.{" "}
                <Cite s={S.recoveryKey} />{" "}
                On a Mac, Time Machine asks you to choose a password for an encrypted backup disk. <Cite s={S.timeMachine} />
              </P>
              <P>
                Save the password and the key in your password manager and on a printout in a locked place. Don&apos;t tape either one to
                the drive. Don&apos;t keep the only copy on the computer you&apos;re backing up, because you&apos;ll need it on the day that
                computer is gone.
                {linkIsUp("/blog/encrypt-tax-office-computer") && (
                  <>
                    {" "}
                    <TextLink href="/blog/encrypt-tax-office-computer">How to encrypt a drive and save the key</TextLink>
                  </>
                )}
              </P>
            </>
          ),
        },
        {
          title: "How to test it",
          body: (
            <>
              <P>
                CISA says to test backups regularly and keep them offline. <Cite s={G.cisaRansomware} />
                {HEALTH && (
                  <>
                    {" "}For health offices, testing the plan is part of the rule, marked addressable.{" "}
                    <Cite s={{ label: "164.308(a)(7)(ii)(D)", href: cfr(45, "164.308") }} />
                  </>
                )}
              </P>
              <P>A small test takes about 15 minutes, by our estimate.</P>
              <List
                items={[
                  "Pick a file from last week and one from a few months ago.",
                  "Restore both to a new folder, so you don't write over anything.",
                  "Open them. Check that they're complete.",
                  "Write down the date, what you restored and how long it took. Then delete the test copies.",
                ]}
              />
              <H>Take care with tax software files</H>
              <P>
                A backed-up PDF opens by itself. A tax software file has to go back through the program, and that can put an old
                version over a return you&apos;ve since changed. In ProSeries, for example, the restore screen normally points at your
                live data folder, and you can choose a different one. <Cite s={S.proseriesRestore} />{" "}
                Drake lets you pick which files to restore. <Cite s={S.drakeRestore} />
              </P>
              <P>
                Pick a finished return from an earlier year. Make a fresh backup first. If you aren&apos;t sure where the file will
                land, call the software company&apos;s support line and do the test with them.
              </P>
              <P>
                We suggest testing every three months, and once in the weeks before tax season. Once a year, ask the bigger question. If
                every computer here were gone, how would we open on Monday?
              </P>
            </>
          ),
        },
        {
          title: "A test record, filled in",
          body: (
            <>
              <Example title="A made-up office's backup test">
                <P>This two-person office is invented. Its first try didn&apos;t work, and the record says so.</P>
                <List
                  items={[
                    "Date and who tested: December 11, 2026, Rosa",
                    "Backup tested: the online backup, using the copy from December 10",
                    "What we restored: one scanned W-2 from last week, and one finished 2024 return",
                    "Where we restored it: a new folder called Restore test",
                    "Did it open: the scan did. The return wasn't in the backup, because the tax software folder had never been added",
                    "How long it took: 20 minutes",
                    "Problem and fix: Rosa added the folder that day. She ran the test again on December 14, and the return opened with all its pages",
                    "Test copies deleted: December 14",
                    "Next test: January 11, 2027, before tax season",
                  ]}
                />
              </Example>
              <CopyText title="Blank backup test record" text={RECORD} />
            </>
          ),
        },
        {
          title: "Wording for your security plan",
          body: (
            <>
              <P>Change the brackets, and take out anything you don&apos;t do yet. List that as work to finish, with a date.</P>
              <CopyText title="Backup paragraph" text={PLAN} />
            </>
          ),
        },
        {
          title: "Easy to miss",
          body: (
            <Named
              items={[
                { name: "Cloud software", body: `Ask your tax ${HEALTH ? "or practice " : ""}software company what they back up, how far back it goes, and how you'd get a copy.` },
                { name: "The backup service's own key", body: "Some services let you set a private key and can't recover it for you. Keep it with your other recovery keys." },
                {
                  name: "A new computer",
                  body: (
                    <>
                      The old backup job may not follow you.{" "}
                      <TextLink href="/blog/new-computer-tax-office">Set it up again and test it</TextLink>.
                    </>
                  ),
                },
                {
                  name: "Old backup drives",
                  body: (
                    <>
                      They can hold everything the computers do.{" "}
                      <TextLink href="/blog/shred-client-files-and-wipe-computers">Wipe or destroy them</TextLink>, and note the date.
                    </>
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

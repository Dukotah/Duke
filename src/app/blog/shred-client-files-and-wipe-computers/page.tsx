import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "shred-client-files-and-wipe-computers";
export const metadata = guideMetadata(SLUG);

const S = {
  irs1075: { label: "IRS Publication 1075", href: "https://www.irs.gov/pub/irs-pdf/p1075.pdf" },
  copier: {
    label: "the FTC's copier guide",
    href: "https://www.ftc.gov/business-guidance/resources/digital-copier-data-security-guide-businesses",
  },
  nist: { label: "NIST SP 800-88, Revision 2", href: "https://csrc.nist.gov/pubs/sp/800/88/r2/final" },
  nistQuestions: {
    label: "NIST's questions and answers on it",
    href: "https://csrc.nist.gov/files/pubs/sp/800/88/r2/final/docs/sp800-88r2-faq.pdf",
  },
  windowsReset: {
    label: "Microsoft's page on resetting a PC",
    href: "https://support.microsoft.com/en-us/windows/experience/backup-recovery/reset-your-pc",
  },
  macErase: { label: "Apple's page on erasing a Mac", href: "https://support.apple.com/en-us/102664" },
  macDisk: {
    label: "Apple's page on erasing a storage device",
    href: "https://support.apple.com/guide/disk-utility/erase-and-reformat-a-storage-device-dskutl14079/mac",
  },
  iphone: { label: "Apple's page on erasing an iPhone or iPad", href: "https://support.apple.com/en-us/109511" },
  android: {
    label: "Google's page on resetting an Android phone",
    href: "https://support.google.com/android/answer/6088915?hl=en",
  },
} as const satisfies Record<string, Source>;

const COPIER_EMAIL = `Subject: Returning our copier: what happens to the stored data?

Hello,

We lease a [make and model], serial number [number], under account [number]. The lease ends on [date]. We use it to copy and scan confidential client records.

Before it leaves our office, please answer these three questions in writing:

1. Does this machine have a hard drive or any other storage that can keep copies of what we print, scan, copy or fax? If so, how many?
2. Will you overwrite each drive, destroy it, or remove it and give it to us? Please tell us the method, who does it, whether it happens at our office, and what it costs.
3. Will you send us a dated record that shows the machine's serial number, each drive's serial number, what was done and who did it?

Please don't schedule the pickup until we have agreed on this.

Thank you,
[Name]
[Office and phone number]`;

const PLAN_TEXT = `Getting rid of client information

Before anything is destroyed, [name] checks our list of how long we keep each kind of record. Nothing connected to an open exam, complaint, lawsuit or insurance claim is destroyed.

Paper: We shred it on a machine that makes pieces of 1 mm x 5 mm or smaller. [Or: We use (company), under a written agreement. It destroys the paper by (method).] Paper waiting to be destroyed stays locked in [place].

Computers, drives, memory sticks, phones and tablets: We erase the whole device using its maker's steps. Then we have the storage destroyed. We don't rely on deleting files or on a quick reformat. If a device won't start, we have its storage destroyed.

Printers and copiers: Before one leaves, we get a written answer about any storage inside it, and a record that the storage was overwritten, destroyed or returned to us.

[Name] writes each disposal in our log on the day it happens.`;

const BLANK_LOG = `DISPOSAL LOG

Office: [name]
Log kept by: [name]

Date: [date]
What: [boxes and tax years, or the device with its make, model and serial number]
OK to destroy, checked by: [name]
Kept copy tested, or not needed: [note]
Method: [shredded here, shredded by a company, erased, overwritten, destroyed]
Tool or company: [name]
Done by: [name]
How we know it worked: [what you saw or checked]
Proof and where it is: [invoice, letter, photo]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          For offices that e-file individual returns, IRS Publication 1345 gives a size: pieces of 1 mm x 5 mm or smaller. For
          an old computer, erase the whole machine with its maker&apos;s reset steps, then have the drive destroyed. Deleting
          files isn&apos;t enough.
        </>
      }
      lead={
        <>
          For small tax offices with boxes to shred or an old machine in the closet. There&apos;s an email to send your copier
          company, wording for your plan and a filled-in disposal log.
        </>
      }
      read="December 27, 2026"
      sources={[
        G.irs1345,
        G.irs4557,
        G.irsTemplate,
        S.irs1075,
        G.safeguardsWho,
        G.ftcParts,
        S.copier,
        G.taxExceptions,
        S.nist,
        S.nistQuestions,
        S.windowsReset,
        S.macErase,
        S.macDisk,
        S.iphone,
        S.android,
      ]}
      related={[
        "how-long-tax-preparers-keep-client-files",
        "new-computer-tax-office",
        "paper-tax-files-security",
        "encrypt-tax-office-computer",
      ]}
      next={{ title: "See what else your office needs to protect" }}
      sections={[
        {
          title: "What three IRS booklets say about shredding",
          body: (
            <>
              <P>Only one of them gives a size.</P>
              <Table
                caption="Shredding instructions in three IRS publications"
                head={["Booklet", "What it says", "What kind of statement it is"]}
                body={[
                  [
                    "Publication 1345, October 2026",
                    <>
                      “Destroy paper using crosscut shredders which produce particles that are 1 mm x 5mm (0.04 in. x 0.2 in.) in
                      size (or smaller).” <Cite s={G.irs1345}>Page 23</Cite>
                    </>,
                    "An instruction to authorized e-file providers of individual returns",
                  ],
                  [
                    "Publication 4557",
                    <>
                      Tax offices should “shred or burn all documents containing taxpayer information before throwing away.” <Cite s={G.irs4557} />
                    </>,
                    "Safety advice for tax professionals. No size",
                  ],
                  [
                    "Publication 5708, August 2024",
                    <>
                      “Paper-based records shall be securely destroyed by cross-cut shredding or incineration.”{" "}
                      <Cite s={G.irsTemplate}>Sample Attachment A</Cite>
                    </>,
                    "Sample wording for your own plan. No size",
                  ],
                ]}
              />
              <P>
                Publication 1345 also allows a disintegrator, a machine that grinds paper through a screen. The screen should have
                3/32 inch (2.4 mm) holes. Just before giving these sizes, it says that once the time to keep records is over, taxpayer information “must be destroyed by properly
                shredding, burning, mulching, pulping or pulverizing beyond recognition and reconstruction.” <Cite s={G.irs1345} />
              </P>
              <P>
                The FTC Safeguards Rule covers paid tax preparers whether or not they e-file.{" "}
                <Cite s={G.safeguardsWho}>314.2(h)</Cite>{" "}
                It requires a way to securely dispose of client information “in any format,” but gives no shred size.{" "}
                <Cite s={G.ftcParts}>314.4(c)(6)</Cite>{" "}
                Your steps for this belong in your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan, or WISP</TextLink>.
              </P>
              <P>
                Before you destroy anything, check that you&apos;re allowed to. The FTC rule also sets a two-year limit on keeping
                client information, with exceptions. Both are covered in{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">how long to keep Form 8879, W-2 copies and client files</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "How to read the size on a shredder",
          body: (
            <>
              <P>
                One millimeter is the smallest mark on most metric rulers. Look for “1 mm x 5 mm” or smaller in the machine&apos;s
                specifications. The words “cross-cut” and “micro-cut” don&apos;t tell you the size. If the box or web page
                leaves it out, ask the seller for the piece size in millimeters.
              </P>
              <P>
                Compare the area of one piece. The IRS piece is 1 x 5, or 5 square millimeters. For example, a shredder that lists 4 mm x 40 mm
                makes pieces of 160 square millimeters, which is 32 times as large. It can be sold as cross-cut and still miss the
                IRS size.
              </P>
              <P>
                Before you buy, also check how many sheets it takes at once, how long it can run before it has to cool down, and whether it
                takes staples. A machine that makes very small pieces may be slow for a closet full of boxes.
              </P>
            </>
          ),
        },
        {
          title: "Your own shredder, or a shredding company?",
          body: (
            <>
              <Table
                caption="Ways to destroy client paper"
                head={["Choice", "It may fit when", "What to check"]}
                body={[
                  [
                    "A shredder that makes 1 mm x 5 mm pieces",
                    "You have a small, steady amount of paper",
                    "The size in the specifications. Shred often, so paper doesn't pile up.",
                  ],
                  [
                    "A shredding company",
                    "You have years of boxes, or no time to feed a machine",
                    "Its piece size, what happens to the pieces next, and a written agreement.",
                  ],
                  [
                    "Your current shredder, then a company",
                    "Your machine makes larger pieces",
                    "Lock up the shredded paper too, until the company takes it to be pulped, burned or cut smaller.",
                  ],
                ]}
              />
              <P>
                The third choice borrows from Publication 1075. That booklet is for agencies that receive tax data from the IRS, so
                it isn&apos;t a rule for your office. It gives the same 1 mm x 5 mm size. If the pieces are larger, it says to protect them until they are made unreadable another way, “such as burning or pulping.”{" "}
                <Cite s={S.irs1075}>Section 2.F.3</Cite>
              </P>
              <H>What to ask a shredding company</H>
              <List
                items={[
                  "What size are the pieces, in millimeters? If they're larger than 1 mm x 5 mm, are they pulped or burned afterward, and by whom?",
                  "Do you shred at our office while we watch, or take the paper away first?",
                  "Who can reach the paper between pickup and shredding? Is the bin locked?",
                  "Will the written agreement say how you protect our clients' information until it is destroyed?",
                  "Will we get a dated record of what was destroyed, where and how?",
                ]}
              />
              <P>
                The agreement matters because the FTC rule covers companies that handle client information for you. You have to
                choose them with care, require safeguards by contract, and check on them from time to time.{" "}
                <Cite s={G.ftcParts}>314.4(f)</Cite>
              </P>
              <P>
                Federal tax privacy rules also limit who may see return information. They let a repair or maintenance contractor see it
                when needed to work on your tax equipment, but only after everyone who will see it gets a written notice about the privacy
                laws. The passage doesn&apos;t mention shredding companies or drive destruction. A locked bin, or shredding while
                you watch, makes it less likely that anyone reads the paper. If a company&apos;s workers could read your files, ask
                an attorney what you need.{" "}
                <Cite s={G.taxExceptions}>26 CFR 301.7216-2(d)(2)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "How to wipe an old office computer",
          body: (
            <>
              <P>
                Publication 4557 says to delete all information from a device before you dispose of it, and to physically destroy hard
                drives. We suggest doing both, in that order. If one step falls short, the other still helps. <Cite s={G.irs4557} />
              </P>
              <Numbered
                items={[
                  {
                    title: "Move what you have to keep",
                    body: (
                      <p>
                        Copy the files to the new computer or your office storage. Open several from the new place, including one old
                        return and one signed form. Our{" "}
                        <TextLink href="/blog/new-computer-tax-office">new computer guide</TextLink>{" "}
                        covers the move.
                      </p>
                    ),
                  },
                  {
                    title: "Write down the serial number",
                    body: <p>Note the make, model and serial number for your log while you can still turn the computer on.</p>,
                  },
                  {
                    title: "Erase the whole computer",
                    body: (
                      <>
                        <p>
                          <strong className="text-white">Windows 11.</strong>{" "}
                          Open Settings, then System, then Recovery, and select Reset PC. Choose “Remove everything.” Turn on “Clean
                          data” in the settings. If the drive is encrypted, have your BitLocker recovery key ready.
                        </p>
                        <p>
                          <strong className="text-white">Windows 10.</strong>{" "}
                          Open Settings, then Update &amp; Security, then Recovery. Under “Reset this PC,” select Get started. Then make
                          the same choices.
                        </p>
                        <p>
                          On either one, the screen may stay black for 15 minutes or more. Leave it alone, because restarting it yourself
                          can make the reset fail. <Cite s={S.windowsReset} />
                        </p>
                        <p>
                          <strong className="text-white">Mac.</strong>{" "}
                          Open System Settings, then General, then Transfer or Reset. Click “Erase All Content and Settings.” This
                          needs macOS Monterey or later, and a Mac with Apple silicon or the T2 chip. Apple&apos;s page has the steps for
                          Monterey, where the menu is different, and links to steps for older Macs. <Cite s={S.macErase} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Have the drive destroyed",
                    body: (
                      <>
                        <p>
                          Microsoft says its reset is for consumers and “does not meet government and industry data erasure
                          standards.” So we wouldn&apos;t sell or give away a Windows office computer after a reset alone.{" "}
                          <Cite s={S.windowsReset} />
                        </p>
                        <p>
                          Ask a repair shop or a destruction company to take out every drive and destroy it. In some laptops the
                          storage is part of the main board, so the whole board has to go.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Get a record and fill in your log",
                    body: <p>Ask for the date, the serial number of each drive, the method and the name of the person who did it.</p>,
                  },
                ]}
              />
              <P>
                If the computer won&apos;t start, you can&apos;t erase it this way. Go straight to having the drive destroyed. The
                client files are still on it, so keep it locked up until then, and treat the destruction company like a company that
                takes your paper files: a written agreement first, and watch the work if you can.
              </P>
              <H>Why not just drill a hole in it?</H>
              <P>
                NIST, the federal agency that writes security standards, says drilling, bending or cutting may damage only part of a drive and
                leave some of the data readable in a lab. It also says to avoid shredding drives for anything but the least
                sensitive data, because modern drives pack so much into a small space. For solid-state drives and memory sticks, it points to
                burning or melting. For older magnetic drives, it points to a very strong magnet called a degausser. That&apos;s
                stricter than Publication 4557, which lists shredding as an option. Erase first, and ask the company which method it
                uses. <Cite s={[S.nist, S.nistQuestions]} />
              </P>
            </>
          ),
        },
        {
          title: "The IRS sample plan allows reformatting. An FTC guide shows why that isn't enough",
          body: (
            <>
              <P>
                If you started from the sample in Publication 5708, look at Attachment A. It says electronic records will be destroyed
                by “deleting and overwriting the file directory or by reformatting the drive,” or by destroying the drive. Earlier in
                the sample, the “PII Collection and Retention Policy” allows reformatting too, so check both places. <Cite s={G.irsTemplate} />
              </P>
              <P>
                The file directory is like a table of contents. The FTC&apos;s copier guide explains the problem with clearing only that:
                “Deleting data or reformatting the hard drive doesn&apos;t actually alter or remove the data.” It says the data
                “may be recovered” with utility software. <Cite s={S.copier} />
              </P>
              <P>
                We suggest replacing the wording in both places. Use the wording below only once it&apos;s true of your office, and
                change whatever doesn&apos;t match.
              </P>
              <CopyText title="Disposal wording for your plan" text={PLAN_TEXT} />
            </>
          ),
        },
        {
          title: "Backup drives, memory sticks and phones",
          body: (
            <Named
              items={[
                {
                  name: "Backup drives",
                  body: (
                    <>
                      Have them destroyed when you retire them. First make sure a newer backup works. On a Mac, Disk Utility can write over some older kinds of
                      drives, but it doesn&apos;t offer that for solid-state drives. <Cite s={S.macDisk} />
                    </>
                  ),
                },
                {
                  name: "Memory sticks",
                  body: (
                    <>
                      Destroy them. NIST says this kind of storage keeps spare areas you can&apos;t reach, so writing over it can
                      miss old data. <Cite s={S.nist} /> Send them out with your old drives.
                    </>
                  ),
                },
                {
                  name: "iPhones and iPads",
                  body: (
                    <>
                      Don&apos;t start by deleting files one at a time. While you&apos;re signed in to iCloud, Apple says that also removes
                      them from iCloud and your other connected devices. Back up what you need and sign out. Then open Settings,
                      General, Transfer or Reset, and tap “Erase All Content and Settings.” <Cite s={S.iphone} />{" "}
                      If you use the phone to sign in to office accounts,{" "}
                      <TextLink href="/blog/client-texted-photo-of-w2">move your sign-in app first</TextLink>.
                    </>
                  ),
                },
                {
                  name: "Android phones and tablets",
                  body: (
                    <>
                      Back up what you need, then do a factory reset from the Settings app. The menu differs by maker. Google says a factory reset
                      “erases all your data from your phone.” <Cite s={S.android} /> Take out any memory card and have it destroyed
                      with your memory sticks.
                    </>
                  ),
                },
                {
                  name: "After a phone or tablet is erased",
                  body: (
                    <>
                      Publication 4557 lists phones and tablets among the things to physically destroy. <Cite s={G.irs4557} />{" "}
                      Don&apos;t crush, shred or burn one yourself, because the battery can catch fire. Use a destruction
                      company or electronics recycler that accepts devices with batteries, and ask for a record.
                    </>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Leased copier: the email to send before it goes back",
          body: (
            <>
              <P>
                An office copier may have a hard drive that stores what it copies, prints, scans, faxes or emails. The FTC says to
                check that your lease either lets you keep the drives at the end or has the copier company overwrite them.{" "}
                <Cite s={S.copier} />
              </P>
              <P>
                Don&apos;t pull the drive out yourself. The FTC warns that the machine may stop working without it, and that some copiers have
                more than one. Send this a month or so before the lease ends, so there&apos;s time to arrange the work.
              </P>
              <CopyText title="Email to the copier company" text={COPIER_EMAIL} />
              <H>The three answers you need</H>
              <List
                items={[
                  "Whether there is storage inside, and how many drives. “It should be fine” isn't an answer.",
                  "What will be done to each drive, by whom and where. “Deleted” or “reformatted” isn't enough. You want it overwritten, destroyed or handed to you.",
                  "That you'll get a dated record with serial numbers. Keep it with your log.",
                ]}
              />
              <P>
                If you own the copier, ask the maker or your service company the same questions before you sell it or throw it out.
                Ask about small office printers too. Publication 4557 includes printers in its list of things to clear.{" "}
                <Cite s={G.irs4557} />
              </P>
            </>
          ),
        },
        {
          title: "A filled-in disposal log",
          body: (
            <>
              <P>
                The FTC rule doesn&apos;t ask for a log by name. We suggest one because it lets you show what happened to a box
                or a drive years later. This office, its dates and its serial numbers are made up.
              </P>
              <Table
                caption="Disposal log for a made-up two-person tax office"
                head={["Date", "What", "What was done", "Checked by, and proof"]}
                body={[
                  [
                    "January 14, 2026",
                    "3 boxes of closed client files, tax year 2020",
                    "Checked against our list of how long we keep files. Shredded at our office by the shredding company, then pulped.",
                    "Dana watched the shredding. Invoice and company record are in the Disposal folder.",
                  ],
                  [
                    "May 20, 2026",
                    "Front desk computer, serial number ending 4417, with one drive ending 09C2",
                    "Opened 5 moved files on the new computer. Reset with “Remove everything” and “Clean data” on. Drive taken out, then shredded and melted by the destruction company.",
                    "Dana saw the setup screen after the reset. Company record shows the drive's serial number.",
                  ],
                  [
                    "June 8, 2026",
                    "2 memory sticks and 1 old backup drive ending 77A1",
                    "Opened 3 files from the newer backup first. All three shredded and melted by the destruction company.",
                    "Lee handed them over. Company record lists all three.",
                  ],
                  [
                    "September 3, 2026",
                    "Leased copier, serial number ending 2260, with one drive",
                    "Copier company's technician overwrote the drive at our office before pickup.",
                    "Lee was there. Dated letter from the copier company.",
                  ],
                  [
                    "December 11, 2026",
                    "Dana's old work phone, serial number ending K83",
                    "Backed up, signed out and erased. Waiting in the locked cabinet for the recycler.",
                    "Still open. Dana will add the recycler's record.",
                  ],
                ]}
              />
              <P>
                Leave client names and Social Security numbers out of the log. A box number and tax years are enough. For daily
                shredding, one line a month will do, such as “Shredded the locked bin every Friday, 1 mm x 5 mm machine.”
              </P>
              <CopyText title="Blank disposal log" text={BLANK_LOG} />
            </>
          ),
        },
        {
          title: "What we don't know about the shred size",
          body: (
            <>
              <P>
                We don&apos;t know how the IRS checks shred size, or whether it does. Publication 1345 says violating any of its provisions may
                lead to sanctions for an e-file provider. It doesn&apos;t say what would happen over larger pieces.{" "}
                <Cite s={G.irs1345} />
              </P>
              <P>
                It also doesn&apos;t say whether larger pieces that are later pulped meet the instruction. It lists pulping
                as a way to destroy records, then gives the size for shredders. The plainest way to follow it is a machine that
                makes the stated size. If your shredding company can&apos;t do that, get its full process in writing, and ask an
                attorney if you need a firm answer.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

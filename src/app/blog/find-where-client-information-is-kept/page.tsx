import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "find-where-client-information-is-kept";
export const metadata = guideMetadata(SLUG);

const S = {
  ftcWhy: {
    label: "the FTC's 2021 explanation of the rule",
    href: "https://www.govinfo.gov/content/pkg/FR-2021-12-09/html/2021-25736.htm",
  },
  ftcStock: {
    label: "the FTC's guide to protecting personal information",
    href: "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business",
  },
  nistPrinters: { label: "NIST on copiers and printers", href: "https://csrc.nist.gov/pubs/ir/8023/final" },
  windowsSearch: {
    label: "Microsoft on finding files",
    href: "https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/find-your-files-and-apps-in-windows",
  },
  macSearch: {
    label: "Apple on searching a Mac",
    href: "https://support.apple.com/guide/mac-help/narrow-search-results-in-finder-mh15155/mac",
  },
  edgeDownloads: {
    label: "Microsoft on where Edge saves downloads",
    href: "https://support.microsoft.com/en-us/edge/find-where-your-browser-is-saving-downloads",
  },
  chromeDownloads: {
    label: "Google on Chrome downloads",
    href: "https://support.google.com/chrome/answer/95759?hl=en",
  },
  outlookSearch: {
    label: "Microsoft on searching Outlook",
    href: "https://support.microsoft.com/en-us/outlook/getstarted/how-to-search-in-outlook",
  },
  gmailSearch: { label: "Google's list of Gmail searches", href: "https://support.google.com/mail/answer/7190?hl=en" },
  oneDriveFolders: {
    label: "Microsoft on OneDrive folder backup",
    href: "https://support.microsoft.com/en-us/onedrive/back-up-your-folders-with-onedrive",
  },
  googleDrive: {
    label: "Google on Drive for desktop",
    href: "https://support.google.com/drive/answer/13401938?hl=en",
  },
  icloudFolders: { label: "Apple on Desktop and Documents in iCloud", href: "https://support.apple.com/en-us/109344" },
} as const satisfies Record<string, Source>;

const BLANK_ITEM = `WHERE CLIENT INFORMATION IS KEPT

Office: [name]
List made by: [name]     Date: [date]

Copy this block for each computer, phone, printer, drive, cabinet, box and online account.

Item: [what it is, make and model]
Where it is: [room, person who carries it, or company that runs it]
In use since: [date]     Taken out of use: [date]
Client information it holds: [returns, W-2s, IDs, emails, none that we know of, not sure]
Tax years: [years]
Who can open it: [names]
What protects it: [lock, own login, second step, encryption, not sure]
Is this where it belongs? [yes, extra copy, not sure]
Next step: [what, who, by when]

Last checked: [date]     By: [name]`;

const BLANK_SEARCH = `SEARCH RECORD

Date: [date]     Done by: [name]
Computer and mailbox searched: [which]

1. Downloads: [found / nothing found / not checked]
2. Desktop and Documents: [ ]
3. Scan folder and printer: [ ]
4. Sent mail: [ ]
5. Inbox and shared mailboxes: [ ]
6. Phone texts and photos: [ ]
7. Sync folders: [ ]
8. USB sticks, old drives and old computers: [ ]
9. Paper: [ ]
10. Online accounts: [ ]

Not checked yet, and when we will: [ ]
Next search: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Pick one W-2 from last season and write down every place it went, from the email it came in to the shredder. Then
          search ten places for more like it: Downloads, the desktop, scans, sent mail, inboxes, phones, sync folders, old
          drives, paper and online accounts. Put each one on a list with what it holds, who can open it and what to do next.
        </>
      }
      lead={
        <>
          For small tax offices writing a security plan, or checking an old one. The search takes about 45 minutes for one
          person with one computer. That&apos;s our estimate. It doesn&apos;t include tracing the W-2 or cleaning up what you find.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.ftcParts, G.safeguardsWho, G.ftcExempt, S.ftcWhy, S.ftcStock, G.irsTemplate, G.irs4557, S.nistPrinters,
        S.windowsSearch, S.macSearch, S.edgeDownloads, S.chromeDownloads, S.outlookSearch, S.gmailSearch,
        S.oneDriveFolders, S.googleDrive, S.icloudFolders,
      ]}
      related={[
        "tax-office-risk-assessment-example",
        "encrypt-tax-office-computer",
        "scan-to-email-tax-office",
        "shred-client-files-and-wipe-computers",
      ]}
      next={{ title: "You have the list. See what else your plan needs" }}
      sections={[
        {
          title: "Does the rule ask for this list?",
          body: (
            <>
              <P>
                Yes, in broad words. The FTC Safeguards Rule covers tax preparation businesses.{" "}
                <Cite s={G.safeguardsWho}>314.2(h)(2)(viii)</Cite>{" "}
                It says to “identify and manage the data,
                personnel, devices, systems, and facilities” your business runs on. <Cite s={G.ftcParts}>314.4(c)(2)</Cite>{" "}
                Offices with information on fewer than 5,000 people can skip four parts of the rule. This isn&apos;t one of them.{" "}
                <Cite s={G.ftcExempt} />
              </P>
              <P>
                The FTC explained that this part of the rule helps an office “to identify where customer information is kept and
                how it can be accessed.” <Cite s={S.ftcWhy} />{" "}
                The rule&apos;s meaning of customer information includes paper. <Cite s={G.safeguardsWho}>314.2(d)</Cite>
              </P>
              <P>
                The rule doesn&apos;t give you a form or say how to search. The method below is our suggestion. The list it makes
                goes in your <TextLink href="/blog/what-is-a-wisp">written security plan, or WISP</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Where does one W-2 end up?",
          body: (
            <>
              <P>
                Start with one real client from last season and trace one form. It shows you how your office makes copies, so you
                know where to look for the rest.
              </P>
              <Example title="Example: one W-2 at a made-up office">
                <P>
                  This office is made up. Pat prepares the returns and Lee runs the front desk. In February 2026 a client emailed a
                  W-2 as a PDF. In December, Pat and Lee traced it.
                </P>
              </Example>
              <Table
                caption="Every copy of one emailed W-2 at a made-up two-person tax office, from arrival to shredding"
                head={["What happened", "Where that left a copy", "Does the office still need it there?"]}
                body={[
                  ["1. The client emailed the W-2", "The office inbox", "No. It's saved in the client's folder."],
                  ["2. Lee downloaded it", "The Downloads folder on the front desk computer", "No"],
                  ["3. Lee saved it to the desktop to find it faster", "The desktop of the front desk computer", "No"],
                  [
                    "4. OneDrive was backing up that desktop",
                    "The office's OneDrive account online",
                    "No. Nobody knew it was there.",
                  ],
                  [
                    "5. Pat's laptop uses the same OneDrive account",
                    "The desktop of the laptop Pat takes home",
                    "No. Nobody knew this either.",
                  ],
                  ["6. Lee filed it", "The client's folder on Pat's office computer", "Yes. This is the copy to keep."],
                  ["7. The nightly backup ran", "The backup drive", "Yes, as the backup"],
                  [
                    "8. Lee printed it for Pat",
                    "The printer, if it stores jobs",
                    "No. They need to ask the maker whether it does.",
                  ],
                  ["9. The printed page went in a folder", "The file cabinet", "No. The PDF is the kept copy."],
                  ["10. Pat typed in the numbers", "The tax software", "Yes, as part of the return"],
                  ["11. Pat emailed it back with a question", "Sent mail, and the client's inbox", "No"],
                  [
                    "12. Pat shared the finished return with the W-2 behind it",
                    "The client portal",
                    "Yes, until the date in their plan",
                  ],
                  [
                    "13. Lee shredded the printed page",
                    "Nowhere new. The paper copy is gone.",
                    "The PDF stays until its date on the office's keep list.",
                  ],
                ]}
              />
              <P>
                One form went to 12 places inside the office and its accounts, counting the printer. The office needed four of
                them: the client&apos;s folder, the backup, the tax software and the portal.
              </P>
              <P>
                To trace yours, ask five questions. How did it arrive? Who opened it? Where was it saved? Was it printed or sent
                again? What copies itself without anyone asking, such as a backup or a sync app? Ask the person who does the work,
                because the way it&apos;s really done may differ from the way you&apos;d describe it.
              </P>
            </>
          ),
        },
        {
          title: "The 45-minute search: ten places to look",
          body: (
            <>
              <P>
                Set a timer and take notes. Don&apos;t delete anything yet. Write down the place, roughly how much is there and the
                oldest tax year you see. Leave client names and Social Security numbers out of your notes.
              </P>
              <Table
                caption="Ten places to search a tax office for client information, with our estimate of the minutes for each"
                head={["Place and time", "Exactly where to look", "What you may find"]}
                body={[
                  [
                    "1. Downloads, 5 minutes",
                    <>
                      Open the Downloads folder and sort by type, then by date. If it looks empty, check the browser&apos;s
                      settings for where it saves files. <Cite s={[S.edgeDownloads, S.chromeDownloads]} />
                    </>,
                    "W-2s, bank statements and returns opened once from email or the portal",
                  ],
                  [
                    "2. Desktop and Documents, 4 minutes",
                    "Look through both, and any folder called “temp,” “to do,” “old” or “new folder.” Look in the Recycle Bin or Trash too.",
                    "Working copies, spreadsheets of clients, exports from old software",
                  ],
                  [
                    "3. Scans and the printer, 5 minutes",
                    "Find the folder the scanner saves to. On the printer's screen, look for stored jobs, a fax list and saved email addresses. Check the output tray.",
                    "Scanned IDs and W-2s nobody moved, and faxes waiting to print",
                  ],
                  [
                    "4. Sent mail, 5 minutes",
                    <>
                      In Gmail, search <strong className="text-white">from:me has:attachment</strong>. In Outlook, open Sent Items
                      and search <strong className="text-white">hasattachment:yes</strong>.{" "}
                      <Cite s={[S.gmailSearch, S.outlookSearch]} />
                    </>,
                    "Returns and forms you emailed out, or sent to yourself",
                  ],
                  [
                    "5. Inboxes, 4 minutes",
                    <>
                      Search each mailbox for messages with attachments, then for <strong className="text-white">W-2</strong>.
                      Include shared mailboxes, the one your scanner sends to, and Deleted Items or Trash.
                    </>,
                    "Years of client papers. This may be your biggest pile.",
                  ],
                  [
                    "6. Phones, 5 minutes",
                    <>
                      Look at client text threads, the photo library, recently deleted photos and downloaded files. Our guide to{" "}
                      <TextLink href="/blog/client-texted-photo-of-w2">texted W-2 photos</TextLink>{" "}
                      shows where texts and photos get copied on iPhone and Android.
                    </>,
                    "Photos of W-2s and licenses, email attachments",
                  ],
                  [
                    "7. Sync folders, 4 minutes",
                    "Look for OneDrive, Google Drive, Dropbox and iCloud on the computer. Open each app's settings. Write down the account and which folders it copies. See the notes below.",
                    "A copy of the desktop online, or on someone's home computer",
                  ],
                  [
                    "8. Old drives and computers, 5 minutes",
                    "Check drawers, closets, the bag you take home and the shelf by the router. Count USB sticks, backup drives, old laptops and old phones. Don't start them up.",
                    "A whole client list from years ago",
                  ],
                  [
                    "9. Paper, 4 minutes",
                    "Walk through the office. Check desks, cabinets, the shred bin, the mail tray, storage boxes, your car and anything kept at home or in a storage unit.",
                    "Signed forms, ID copies, organizers, sticky notes",
                  ],
                  [
                    "10. Online accounts, 4 minutes",
                    "List each site that holds client files: tax software, portal, e-signature, bookkeeping, payroll, online forms and fax. Look at saved logins and last year's software bills for ones you forgot.",
                    <>
                      An old portal or form tool that still has client files, or{" "}
                      <TextLink href="/blog/app-you-built-with-client-data">a tracker someone in the office built</TextLink>
                    </>,
                  ],
                ]}
              />
              <P>
                If your office has more computers, repeat places 1, 2 and 7 on each one. Repeat 4, 5 and 6 for each person&apos;s
                mailbox and phone, with that person there. Ask before you look through someone&apos;s own phone, or have them look
                and tell you.
              </P>
              <H>How to search a whole computer for client files</H>
              <P>
                On Windows, open File Explorer, choose This PC and type a word in the search box. Microsoft calls this “a slow but
                in-depth search.” <Cite s={S.windowsSearch} />{" "}
                On a Mac, search in Finder, then narrow the results by kind or date. <Cite s={S.macSearch} />{" "}
                Try W-2, 1040, 1099, 8879, license, passport and the last name of a client from last season. Start it when you begin
                the paper walk and read the results when you get back.
              </P>
              <P>
                An empty result doesn&apos;t prove there&apos;s nothing there. A scan saved as a picture with a name like
                “Scan_0042” may not come up when you search for words. That&apos;s why you also look through the folders yourself.
              </P>
              <H>How to tell if a folder is being copied online</H>
              <P>
                Only look for now. Switching off OneDrive&apos;s folder backup can leave files in OneDrive and take them out of the
                folder you&apos;re used to. <Cite s={S.oneDriveFolders} />
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">OneDrive on Windows.</strong>{" "}Click the cloud icon near the clock, open
                    Settings, go to Sync and backup, and select Manage backup. It shows whether folders such as Desktop and
                    Documents are included. If Desktop is, its files also appear on your other computers that run OneDrive with that account.{" "}
                    <Cite s={S.oneDriveFolders} />
                  </>,
                  <>
                    <strong className="text-white">Google Drive for desktop.</strong>{" "}Open the app&apos;s settings and look at
                    the folders listed. It can copy folders from your computer to Google, and keep Google Drive files on the computer.{" "}
                    <Cite s={S.googleDrive} />
                  </>,
                  <>
                    <strong className="text-white">iCloud on a Mac.</strong>{" "}In the iCloud Drive settings, see if Desktop &amp;
                    Documents Folders is on. If it is, both folders are stored in iCloud and open on your other devices.{" "}
                    <Cite s={S.icloudFolders} />
                  </>,
                ]}
              />
              <H>Two things to leave alone</H>
              <List
                items={[
                  <>
                    <strong className="text-white">A USB stick nobody recognizes.</strong>{" "}Don&apos;t plug it in to see
                    what&apos;s on it. It could carry harmful software. The IRS sample plan also says not to insert an unknown USB drive.{" "}
                    <Cite s={G.irsTemplate} />{" "}
                    Lock it up and ask the person who looks after your computers.
                  </>,
                  <>
                    <strong className="text-white">An old computer.</strong>{" "}Don&apos;t start it up or connect it to the internet
                    just for this. Write “assume client files” on the list, put it somewhere locked and plan how to deal with it.
                  </>,
                ]}
              />
              <P>
                Stop if you find a program for controlling the computer from outside, an email forwarding rule or a sync account
                that nobody can explain. Don&apos;t delete it. Someone may have gotten in. Follow{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the first-day steps for a strange login</TextLink>{" "}
                and get help.
              </P>
            </>
          ),
        },
        {
          title: "What should you do with what you find?",
          body: (
            <>
              <P>
                Finish the search first. Then take one place at a time, starting with anything that leaves the building or that
                people outside the office can open.
              </P>
              <P>
                Don&apos;t delete or shred anything connected to an open exam, a complaint, a lawsuit, an insurance claim or a
                possible break-in. Ask an attorney what you have to keep.
              </P>
              <Table
                caption="What to do with client information found in a tax office search"
                head={["What you found", "What to do"]}
                body={[
                  [
                    "The only copy of something you need",
                    "Copy it to the client's file. Open the new copy and check every page before you remove the first one.",
                  ],
                  [
                    "An extra copy",
                    "Open the kept copy and check it. Then delete the extra one and empty the Recycle Bin or Trash.",
                  ],
                  [
                    "Files in a folder that syncs",
                    "Check first that a good copy is saved somewhere else. Deleting a synced file can delete it online and on your other devices too.",
                  ],
                  [
                    "Old client files you may not need",
                    <>
                      Check{" "}
                      <TextLink href="/blog/how-long-tax-preparers-keep-client-files">how long to keep each kind of record</TextLink>{" "}
                      before you touch them.
                    </>,
                  ],
                  [
                    "An old computer, phone or drive",
                    <>
                      Deleting the files isn&apos;t enough. Save anything you must keep, then{" "}
                      <TextLink href="/blog/shred-client-files-and-wipe-computers">wipe or destroy it</TextLink>.
                    </>,
                  ],
                  [
                    "Client files on a personal phone or home computer",
                    "Copy them to the client's file and check them. Then have the owner delete the client files from the device and its online backup. Agree on how to keep client files off it.",
                  ],
                  [
                    "A place that should hold client files",
                    <>
                      Keep it on the list. Check who can open it, and{" "}
                      <TextLink href="/blog/encrypt-tax-office-computer">whether the drive is encrypted</TextLink>.
                    </>,
                  ],
                  ["You can't tell", "Lock it up, write “not sure” on the list, and give someone a date to find out."],
                ]}
              />
              <P>
                The rule also tells you to have steps for disposing of client information securely, no later than two years after
                you last used it to serve that client. There are exceptions, including a legitimate business need and records another
                law makes you keep. If you aren&apos;t sure an exception fits, ask an attorney.{" "}
                <Cite s={G.ftcParts}>314.4(c)(6)</Cite>
              </P>
              <P>
                Then fix the habit that made the copies. In the example, Lee could save each email attachment straight to the
                client&apos;s folder. Pat could ask questions through the portal. Those two changes would have prevented the copies in
                Downloads, on both desktops, in OneDrive and in sent mail.
              </P>
            </>
          ),
        },
        {
          title: "What does a finished list look like?",
          body: (
            <>
              <P>
                The IRS sample plan has a page for this, called the Firm Hardware Inventory. The IRS says to give the “description
                and physical location of each item” and “types of information stored or processed by each item.” It tells you to
                include paper, cloud storage and USB sticks. <Cite s={G.irsTemplate}>Publication 5708, Inventory Hardware and Attachment E</Cite>
              </P>
              <P>
                The table below puts that on one page with who can open each item and what happens next. Those last parts are our
                addition. The IRS page also has columns for the date each item went into use and the date it was last checked. We left
                those out of the example to keep it readable, but they&apos;re in the blank form below.
              </P>
              <Table
                caption="Finished list of where client information is kept at a made-up two-person tax office, December 15, 2026"
                head={["Item and where it is", "Client information it holds", "Who can open it, and what protects it", "Next step"]}
                body={[
                  [
                    "Pat's office computer, back office",
                    "All client folders, 2019 to 2025. Tax software.",
                    "Pat and Lee, each with their own login. Encrypted.",
                    "None. This is the main place.",
                  ],
                  [
                    "Front desk computer",
                    "64 files in Downloads and 11 on the desktop. Scan folder.",
                    "Lee. Own login. Encrypted.",
                    "Lee clears the extras by December 18, then every Friday.",
                  ],
                  [
                    "Pat's laptop, goes home with Pat",
                    "Copies of the front desk's desktop files, through OneDrive",
                    "Pat. Own login. Encrypted.",
                    "Pat checks the client folders, then turns off desktop copying on both computers by December 18.",
                  ],
                  [
                    "Pat's phone, with Pat",
                    "Office email. 9 photos of client papers.",
                    "Pat. Passcode. Photos copy to Pat's own online account.",
                    "Pat files the photos, then clears the phone and the online copies by December 18.",
                  ],
                  [
                    "Printer and scanner, front office",
                    "Not sure whether it stores jobs",
                    "Anyone in the office. No code.",
                    "Lee asks the maker by January 8, 2027.",
                  ],
                  [
                    "Router, back office shelf",
                    "No files. Office internet traffic goes through it.",
                    "Pat has the settings password.",
                    "None",
                  ],
                  [
                    "Backup drive, locked cabinet",
                    "A nightly copy of Pat's office computer",
                    "Pat. Encrypted.",
                    "Pat opens a few files from it by January 8, 2027.",
                  ],
                  [
                    "Old laptop, was on the closet shelf",
                    "Assume returns from before 2023. Not turned on.",
                    "Not sure who knows the password, or whether it's encrypted.",
                    "Locked up December 15. Pat has it checked, wiped and destroyed by January 15, 2027.",
                  ],
                  [
                    "USB stick, Lee's drawer",
                    "14 client returns, copied in 2024",
                    "Anyone who picks it up. Not encrypted.",
                    "Locked up December 15. Pat checks the files are in the client's folder, then has it destroyed by January 15, 2027.",
                  ],
                  [
                    "File cabinet, back office",
                    "Signed forms, ID copies and printed W-2s",
                    "Pat and Lee. Locked at night.",
                    "Lee checks printed W-2s against the saved copies and shreds the extras by January 8, 2027.",
                  ],
                  [
                    "6 boxes, storage unit across town",
                    "Paper files, 2016 to 2019",
                    "Pat has the only key.",
                    "Pat checks each box against the keep list by January 29, 2027.",
                  ],
                  [
                    "Office email, online",
                    "Client papers in the inbox and sent mail back to 2018",
                    "Pat and Lee, each with a second step at login",
                    "Pat and Lee check the keep list, file what's needed, then clear one year at a time by January 29, 2027.",
                  ],
                  [
                    "OneDrive, online",
                    "The 11 files from the front desk's desktop",
                    "Pat and Lee share one login.",
                    "Pat gives each person a login, and clears the 11 files, by December 18.",
                  ],
                  [
                    "Tax software company, online copy",
                    "Returns sent for e-filing",
                    "Pat and Lee, each with a second step at login",
                    "None",
                  ],
                  [
                    "Client portal, online",
                    "Finished returns, 2021 to 2025",
                    "Pat, Lee and each client for their own files. Second step for staff.",
                    "Pat decides how long returns stay there by January 8, 2027.",
                  ],
                ]}
              />
              <P>
                The router is there because the IRS asks for every device that comes in contact with taxpayer data, and gives a
                router as an example. <Cite s={G.irsTemplate} />{" "}
                The printer is there because some copiers and printers have a drive inside. NIST, the federal office that writes
                security standards, warned in 2015 that anything such a machine ever handled could stay on it. <Cite s={S.nistPrinters} />
              </P>
              <P>
                “Not sure” is an honest answer in December if someone has a date to find out. The FTC tells businesses: “No inventory
                is complete until you check everywhere sensitive data might be stored.” <Cite s={S.ftcStock} />
              </P>
              <P>
                Your next job is to ask what could go wrong at each item on the list.{" "}
                <TextLink href="/blog/tax-office-risk-assessment-example">Our filled-in risk assessment</TextLink>{" "}shows how.
              </P>
            </>
          ),
        },
        {
          title: "A blank list to copy",
          body: (
            <>
              <P>
                Paste the first form into a document and copy its block for each item. If you prefer a spreadsheet, use the words
                before each colon as column headings. The second form records what you searched.
              </P>
              <CopyText title="Where client information is kept" text={BLANK_ITEM} />
              <CopyText title="Record of the search" text={BLANK_SEARCH} />
              <P>
                Keep both with your security plan, where only the people who need them can open them. The list tells a thief where
                to look, so don&apos;t put passwords or client names in it.
              </P>
            </>
          ),
        },
        {
          title: "How do you keep the list up to date?",
          body: (
            <>
              <P>
                The rule doesn&apos;t say how often to redo the list. It does say to adjust your security program when your business changes in a
                way that matters. <Cite s={G.ftcParts}>314.4(g)</Cite>{" "}
                We suggest this:
              </P>
              <Named
                items={[
                  {
                    name: "The same day",
                    body: "Add a new computer, phone, drive, printer or online account before client files go on it. When one leaves, write the date and what happened to it.",
                  },
                  {
                    name: "Each week in tax season",
                    body: "Clear Downloads and the scan folder. File first, then delete.",
                  },
                  {
                    name: "When someone leaves",
                    body: "Look up their name on the list. It shows which logins to turn off, and which devices and keys to get back.",
                  },
                  {
                    name: "Once a year, in late April or May",
                    body: "Trace one new W-2 and run the 45-minute search again. The season's extra copies are still fresh in everyone's mind.",
                  },
                ]}
              />
              <P>
                The IRS also tells tax professionals to list the software that handles tax data, including browsers, tax software and
                websites. <Src s={G.irs4557}>Publication 4557</Src>{" "}
                puts that beside the device list, so do both while you&apos;re there.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

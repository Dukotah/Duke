import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "old-quickbooks-desktop-or-office-version";
export const metadata = guideMetadata(SLUG);

const QB = "https://quickbooks.intuit.com/learn-support/en-us/help-article";

const S = {
  qbEnd: {
    label: "Intuit on QuickBooks Desktop 2023",
    href: `${QB}/feature-preferences/quickbooks-desktop-service-discontinuation-policy/L17cXxlie_US_en_US`,
  },
  qb2022: {
    label: "Intuit's QuickBooks Desktop 2022 license page",
    href: `${QB}/license-information/license-agreement-changes-quickbooks-desktop-plan/L7i3NLV1U_US_en_US`,
  },
  qbStopSell: {
    label: "Intuit on QuickBooks Desktop sales",
    href: `${QB}/new-subscriptions/us-quickbooks-desktop-sold-july-2024/L5lkQNq7L_US_en_US`,
  },
  qbRelease: {
    label: "Intuit on QuickBooks Desktop releases",
    href: `${QB}/update-products/understand-quickbooks-desktop-release-process/L2tnnGnFE_US_en_US`,
  },
  qb2024: {
    label: "Intuit on QuickBooks Desktop 2024",
    href: `${QB}/inventory-management/whats-new-quickbooks-desktop-2024/L381Krc4A_US_en_US`,
  },
  qbVersion: {
    label: "Intuit on finding your version",
    href: `${QB}/update-products/update-quickbooks-desktop-latest-release/L7qUzlW1k_US_en_US`,
  },
  qbNeeds: {
    label: "Intuit's QuickBooks Desktop 2024 requirements",
    href: `${QB}/product-system-requirements/system-requirements-quickbooks-desktop-2024/L3PMFJBjS_US_en_US`,
  },
  qbConvert: {
    label: "Intuit on updating a company file",
    href: `${QB}/product-delivery/upgrade-company-files-switch-new-version-desktop/L8KvjTj97_US_en_US`,
  },
  qbEnterprise: {
    label: "Intuit on moving to Enterprise",
    href: `${QB}/install-products/upgrade-quickbooks-enterprise-desktop-pro-premier/L3etBHGkP_US_en_US`,
  },
  qbWorkstations: {
    label: "Intuit on updating Enterprise",
    href: `${QB}/install-products/update-quickbooks-desktop-enterprise-latest/L7HvXPpR2_US_en_US`,
  },
  qbBackup: {
    label: "Intuit on backing up a company file",
    href: `${QB}/back-data/back-quickbooks-desktop-company-file/L9qYBI54v_US_en_US`,
  },
  qbVerify: {
    label: "Intuit on verifying data",
    href: `${QB}/damaged-data/verify-rebuild-data-quickbooks-desktop/L30pINADU_US_en_US`,
  },
  qbPayroll: {
    label: "Intuit on payroll in old versions",
    href: `${QB}/payroll-setup/quickbooks-desktop-discontinuation-faq-payroll/L9ibWi1s1_US_en_US`,
  },
  office2021: {
    label: "Microsoft on Office 2021",
    href: "https://support.microsoft.com/en-us/office/system-requirements/end-of-support-for-office-2021",
  },
  office2019: {
    label: "Microsoft on Office 2016 and 2019",
    href: "https://support.microsoft.com/en-us/office/system-requirements/end-of-support-for-office-2016-and-office-2019",
  },
  office2024: {
    label: "Microsoft's Office 2024 dates",
    href: "https://learn.microsoft.com/en-us/lifecycle/products/office-2024",
  },
  officeVersion: {
    label: "Microsoft on finding your Office version",
    href: "https://support.microsoft.com/en-us/office/lifecycle/lc-account/about-office-what-version-of-office-am-i-using",
  },
  acrobat2020: {
    label: "Adobe on Acrobat 2020",
    href: "https://helpx.adobe.com/acrobat/kb/end-of-support-acrobat-2020.html",
  },
  adobeDates: {
    label: "Adobe's table of support dates",
    href: "https://helpx.adobe.com/support/programs/eol-matrix.html",
  },
  irsPayroll: {
    label: "the IRS page on employment tax records",
    href: "https://www.irs.gov/businesses/small-businesses-self-employed/employment-tax-recordkeeping",
  },
} as const satisfies Record<string, Source>;

const FILLED = `PROGRAMS THAT NO LONGER GET SECURITY UPDATES
(Made-up office)

Program and version: QuickBooks Desktop Premier Accountant Edition Plus 2023
Computer: the back-room desktop, number 4 on our device list
Last day of security updates: May 31, 2026, from Intuit's website, read December 28, 2026
Why we still have it: three former clients' company files. Two we have to keep. We decide on the third by January 8.

What could go wrong: someone could use a flaw that won't be fixed to reach client names, Social Security numbers and bank details.

Until it's gone:
- The computer is off the internet and the office network. Wi-Fi is off.
- Its drive is encrypted. It stays in the locked back room.
- Only Dana signs in. She notes each use in our log.
- No email, web browsing or new client work on it.

What replaces it: QuickBooks Desktop 2024 on the front desk computer
Who does the work: Dana
End date: January 15, 2027
On the end date: we check that the files open in the new version, take the old program off, and update our device list.
If we miss the date: Dana writes down why and sets a new date. She doesn't put the computer back online.

Approved by: Dana, owner, December 28, 2026
Finished on: [date]`;

const BLANK = `PROGRAMS THAT NO LONGER GET SECURITY UPDATES

Program and version: [name, year or version number]
Computer: [name or number on our device list]
Last day of security updates: [date], from [the maker's web page], read [date]
Why we still have it: [reason]

What could go wrong: [what client information the program or computer can reach]

Until it's gone:
- [Offline, or what else limits the risk]
- [How the drive is encrypted and where the computer is kept]
- Only [names] sign in. Each use is noted in [log].
- No email, web browsing or new client work on it.

What replaces it: [new version, another program, or saved reports]
Who does the work: [name]
End date: [date]
On the end date: [checks, removal, device list]
If we miss the date: [name] writes down why and sets a new date.

Approved by: [name and date]
Finished on: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          It may still open, but plan to stop using it for client work. QuickBooks Desktop 2023 stopped getting security updates
          after May 31, 2026, and Office 2021 after October 13, 2026. Until you replace an old program, keep it on a computer
          that&apos;s off the internet, and write an end date in your security plan.
        </>
      }
      lead={
        <>
          For small tax and bookkeeping offices that keep an old program because it still works, or because old client files need
          it.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.qbEnd, S.qb2022, S.qbStopSell, S.qbRelease, S.qb2024, S.qbVersion, S.qbNeeds, S.qbConvert, S.qbEnterprise, S.qbWorkstations,
        S.qbBackup, S.qbVerify, S.qbPayroll, S.office2021, S.office2019, S.office2024, S.officeVersion, S.acrobat2020,
        S.adobeDates, S.irsPayroll, G.ftcParts, G.irs4557, G.irsTemplate,
      ]}
      related={[
        "windows-10-tax-office",
        "how-long-tax-preparers-keep-client-files",
        "old-returns-after-you-stop-paying-tax-software",
        "call-from-tax-software-support",
      ]}
      next={{ title: "See what else in your office needs an end date" }}
      sections={[
        {
          title: "Which versions have stopped getting security updates",
          body: (
            <>
              <P>These are the dates the makers showed on December 28, 2026.</P>
              <Table
                caption="When QuickBooks Desktop, Microsoft Office and Adobe Acrobat versions stop getting security updates, in the makers' words"
                head={["Program", "Last day", "What the maker says"]}
                body={[
                  [
                    "QuickBooks Desktop 2023: Pro Plus, Premier Plus, Accountant, Mac Plus and Enterprise 23.0",
                    "May 31, 2026",
                    <>
                      “Discontinued versions won&apos;t receive critical security updates.” <Cite s={S.qbEnd} />
                    </>,
                  ],
                  [
                    "QuickBooks Desktop 2022",
                    "May 31, 2025",
                    <>
                      Intuit said it would support this version “until May 31, 2025.” <Cite s={S.qb2022} />
                    </>,
                  ],
                  [
                    "QuickBooks Desktop 2024: Pro Plus, Premier Plus and Enterprise 24.0",
                    "No end date set",
                    <>
                      Intuit says these “won&apos;t be discontinued in May 2027” and “there&apos;s no sunset deadline for this
                      release.” <Cite s={S.qb2024} />{" "}
                      It calls them “our final annual platform releases.” <Cite s={S.qbRelease} />
                    </>,
                  ],
                  [
                    "Office 2021",
                    "October 13, 2026",
                    <>
                      Microsoft says there is “no extension and no extended security updates.” Your apps “may continue to function,” but
                      “you could expose yourself to serious and potentially harmful security risks.” <Cite s={S.office2021} />
                    </>,
                  ],
                  [
                    "Office 2016 and Office 2019",
                    "October 14, 2025",
                    <>
                      Microsoft “may no longer provide technical support, bug fixes, or security fixes.”{" "}
                      <Cite s={S.office2019} />
                    </>,
                  ],
                  [
                    "Office 2024",
                    "October 9, 2029",
                    <>
                      Microsoft lists this as the retirement date. <Cite s={S.office2024} />
                    </>,
                  ],
                  [
                    "Acrobat 2020 and Acrobat Reader 2020",
                    "November 30, 2025",
                    <>
                      Adobe “will no longer provide technical support, including product security updates.”{" "}
                      <Cite s={S.acrobat2020} />
                    </>,
                  ],
                  [
                    "Acrobat Pro 2024",
                    "July 15, 2029",
                    <>
                      Adobe lists this as the end of support. <Cite s={S.adobeDates} />
                    </>,
                  ],
                ]}
              />
              <H>How to see which version you have</H>
              <List
                items={[
                  <>
                    <strong className="text-white">QuickBooks Desktop.</strong>{" "}Press F2, or Command and 1 on a Mac. The window
                    that opens shows the version and release. <Cite s={S.qbVersion} />
                  </>,
                  <>
                    <strong className="text-white">Office on Windows.</strong>{" "}Open Word, choose File, then Account. Look under
                    Product Information. <Cite s={S.officeVersion} />
                  </>,
                  <>
                    <strong className="text-white">Office on a Mac.</strong>{" "}Open Word, then choose About Word from the Word
                    menu. <Cite s={S.officeVersion} />
                  </>,
                ]}
              />
              <P>
                For any other program, look on the maker&apos;s own website for “end of support” and your version. Type the
                maker&apos;s address yourself. Don&apos;t call a support number you found in an ad, a pop-up or a forum. Here&apos;s{" "}
                <TextLink href="/blog/call-from-tax-software-support">how to tell a real support call from a fake one</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Do the security rules ban old programs?",
          body: (
            <>
              <P>
                The FTC Safeguards Rule, which covers tax preparers, doesn&apos;t mention programs that have stopped getting updates.
                It does tell you to manage your systems, and to have “procedures for evaluating, assessing, or testing the security of
                externally developed applications” you use for customer information. That means programs someone else made, such as
                QuickBooks and Office. <Cite s={G.ftcParts}>314.4(c)(2) and (4)</Cite>
              </P>
              <P>
                IRS advice is more direct. It tells tax offices to “check with software vendors regularly to get and install patches
                that resolve software vulnerabilities.” A patch is a fix for a security flaw. <Cite s={G.irs4557} />{" "}
                The IRS sample plan says “all software products shall be up to date” on any computer that handles clients&apos;
                personal information. <Cite s={G.irsTemplate} />
              </P>
              <P>
                If you copied that sentence into your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>, an old program means the plan no longer matches
                your office. The entry further down explains the gap until you close it.
              </P>
              <P>
                If you keep books and don&apos;t prepare returns, first see{" "}
                <TextLink href="/blog/do-bookkeepers-need-a-wisp">whether the rule covers you</TextLink>. The risk to your
                clients&apos; files is the same either way.
              </P>
            </>
          ),
        },
        {
          title: "Update it, replace it, or keep one offline computer",
          body: (
            <>
              <Table
                caption="Three ways to deal with a program that no longer gets security updates"
                head={["Choice", "When it fits", "Check first"]}
                body={[
                  [
                    "Update to a supported version",
                    "You use the program every week.",
                    <>
                      Can the computer run it? For QuickBooks Desktop 2024 on an everyday Windows computer, Intuit lists only Windows
                      11.{" "}
                      <Cite s={S.qbNeeds} />
                    </>,
                  ],
                  [
                    "Replace it with something else",
                    "You no longer need that program, or you can't buy a newer version.",
                    "Does everything you need come across? Compare reports before you let go of the old one.",
                  ],
                  [
                    "Keep it on one offline computer",
                    "You only look things up in old files, and nothing newer opens them.",
                    "Does it open with the internet off? Try it before you depend on it.",
                  ],
                ]}
              />
              <H>QuickBooks Desktop</H>
              <P>
                Intuit says existing Desktop Plus and Enterprise subscribers get version 2024 at no extra cost.{" "}
                <Cite s={S.qbEnd} />{" "}
                It stopped selling new Pro Plus, Premier Plus and Mac Plus subscriptions after September 30, 2024. Existing
                subscribers can renew, and Enterprise is still sold. <Cite s={S.qbStopSell} />
              </P>
              <P>
                Don&apos;t cancel a subscription until your old files are sorted. For the 2022 plan, Intuit says that when a
                subscription ends, “you will lose your license to use the QuickBooks Desktop Software.” The company file stays on your
                computer. <Cite s={S.qb2022} />{" "}
                We didn&apos;t find an Intuit help article that says how long you can still view files after canceling a newer plan. Ask
                Intuit, and get the answer in writing.
              </P>
              <H>Office</H>
              <P>
                Replace old Office early. Word, Excel and Outlook open files that other people send you, so an unfixed flaw there is
                easier to reach. Until then, don&apos;t open email attachments with the old version. After the change, open your most
                important spreadsheets and check the totals. Then uninstall the old version.
              </P>
              <H>If you keep one offline computer</H>
              <P>These steps are our suggestions. They lower the risk, but they don&apos;t fix the program.</P>
              <List
                items={[
                  "Move current client work to a supported computer first.",
                  "Back up the files you need, and test that they open.",
                  "Unplug the network cable and turn off Wi-Fi. Check that the old program still opens a day or two later.",
                  <>
                    Make sure the drive is encrypted. Here&apos;s{" "}
                    <TextLink href="/blog/encrypt-tax-office-computer">how to check</TextLink>.
                  </>,
                  "Lock the computer up, and limit who can sign in.",
                  "Move files with one encrypted USB drive used for nothing else. Scan it for viruses on your supported computer each time.",
                ]}
              />
              <P>
                If other computers open files stored on the old one, get technical help before you unplug it. If Windows itself no
                longer gets updates, start with{" "}
                <TextLink href="/blog/windows-10-tax-office">our Windows 10 guide</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "How to sort old QuickBooks company files into three piles",
          body: (
            <>
              <P>
                Old client files are often the only reason the old program is still there. List every company file and backup you can
                find. QuickBooks for Windows uses names ending in .qbw for working files and .qbb for backups. Look on each computer,
                shared folders, USB drives and cloud storage. Then put each client in one pile.
              </P>
              <Table
                caption="Three piles for old QuickBooks company files, and what to do with each"
                head={["Pile", "What goes in it", "What to do"]}
                body={[
                  [
                    "1. Active clients",
                    "You still do work for them that uses this file.",
                    "Move the file to a supported version, using the steps below. Do these first.",
                  ],
                  [
                    "2. Must keep",
                    "The work is over, but a law, a contract, an open tax notice or a real business need says to keep the records.",
                    "Write the reason and a destroy date beside each file. Save the reports you need as PDFs. Keep the company file too if the PDFs aren't enough.",
                  ],
                  [
                    "3. Not needed",
                    "No reason to keep it, or an extra copy of a file in pile 1 or 2.",
                    "Offer the client their copy if they may not have one. Then securely erase every copy, including backups, and note it in your log.",
                  ],
                ]}
              />
              <P>
                If you can&apos;t decide, use pile 2 and set a day to decide. Don&apos;t erase anything tied to a dispute, audit or
                lawsuit. Ask an attorney first.
              </P>
              <P>
                The FTC rule sets an outer limit for customer information: two years after you last used it to serve that customer. It
                has exceptions, including records you need for business or that a law says to keep.{" "}
                <Cite s={G.ftcParts}>314.4(c)(6)</Cite>{" "}
                Our{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">guide to keeping client files</TextLink>{" "}
                has the dates for tax records. See also{" "}
                <TextLink href="/blog/shred-client-files-and-wipe-computers">how to erase files and drives</TextLink>.
              </P>
              <Example title="Example: a made-up office sorts six files">
                <P>Dana&apos;s office is made up. She found six company files on the back-room computer.</P>
                <Table
                  caption="Made-up example: six old company files sorted into three piles"
                  head={["File", "Pile", "What Dana wrote down"]}
                  body={[
                    ["Bakery, monthly books", "1", "Update to 2024 this week. The owner uses 2024 too."],
                    ["Landscaper, yearly cleanup", "1", "The owner still uses 2023. We both update this week."],
                    ["Closed café, with payroll", "2", "Keep for payroll records. Destroy date set from the last payroll year."],
                    ["Former client, tax notice open", "2", "Keep everything until the notice is closed. Look again in June."],
                    ["Former client, left in 2022", "2 for now", "Is there a reason to keep it? Decide by January 8."],
                    ["Bakery, copy from 2021", "3", "Extra copy. The current file has the same history. Erase and log."],
                  ]}
                />
              </Example>
            </>
          ),
        },
        {
          title: "How to move a company file without losing anything",
          body: (
            <>
              <P>
                The move can&apos;t simply be undone. Once a file goes to Enterprise, for example, Intuit says “you can&apos;t open it
                in QuickBooks Pro or Premier.” <Cite s={S.qbEnterprise} />{" "}
                Before you start, ask whether your client opens the same file, and in which version.
              </P>
              <Numbered
                items={[
                  {
                    title: "Check the file in the old version",
                    body: (
                      <p>
                        Choose File, Utilities, Verify Data. If it says your data “has lost integrity,” stop. Make a copy and get help
                        before you repair or move it. <Cite s={S.qbVerify} />
                      </p>
                    ),
                  },
                  {
                    title: "Save the numbers you'll compare",
                    body: (
                      <p>
                        Save a balance sheet and a profit and loss report as PDFs. Add a payroll summary if the file has payroll. Write
                        down the dates you used.
                      </p>
                    ),
                  },
                  {
                    title: "Make a backup and leave it alone",
                    body: (
                      <p>
                        Switch to single-user mode. Choose File, Back up Company, Create Local Backup, and pick “Complete
                        verification.” <Cite s={S.qbBackup} />{" "}
                        Keep this backup somewhere other than that computer.
                      </p>
                    ),
                  },
                  {
                    title: "Copy the payroll forms separately",
                    body: (
                      <p>
                        Intuit says the backup “doesn&apos;t back up your payroll forms.” They&apos;re in a folder with your company
                        name and the words “Tax Forms.” Copy the whole folder. <Cite s={S.qbBackup} />
                      </p>
                    ),
                  },
                  {
                    title: "Open the file in the new version",
                    body: (
                      <p>
                        Everyone signs out first. You&apos;ll need the admin password. QuickBooks makes its own backup, then you
                        choose Update Now. In the 2024 version, you then give every other user a temporary password.{" "}
                        <Cite s={S.qbConvert} />{" "}
                        If several computers share an Enterprise file, update them all, because an older version won&apos;t open it.{" "}
                        <Cite s={S.qbWorkstations} />
                      </p>
                    ),
                  },
                  {
                    title: "Compare the reports",
                    body: (
                      <p>
                        Run the same reports for the same dates. If the numbers don&apos;t match, stop using the new copy and call Intuit or your
                        QuickBooks adviser. Keep the old copy until they do.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Payroll and backups: what people forget",
          body: (
            <Named
              items={[
                {
                  name: "New paychecks can be wrong",
                  body: (
                    <>
                      In a discontinued version, Intuit says “taxes won&apos;t calculate and the amounts will be wrong,” even though
                      you can still create paychecks. If you&apos;ve run payroll in the 2023 version since May 31, 2026, check those
                      paychecks and payroll returns now. <Cite s={S.qbPayroll} />
                    </>
                  ),
                },
                {
                  name: "Payroll files hold employees' details",
                  body: "A company file with payroll can hold Social Security numbers, home addresses and bank details for every employee, including people who left years ago. Protect it like a tax return.",
                },
                {
                  name: "Payroll records have their own period",
                  body: (
                    <>
                      The IRS tells employers to keep employment tax records “for at least four years after filing the 4th quarter for
                      the year.” Some records tied to pandemic-era credits need at least six.{" "}
                      <Cite s={S.irsPayroll} />{" "}
                      Before you erase a client&apos;s payroll file, make sure they have their own copy.
                    </>
                  ),
                },
                {
                  name: "A backup needs a program that can open it",
                  body: "A .qbb file is no use if nobody can restore it. Test one on a supported version. Keep the admin password for each file in your password manager.",
                },
                {
                  name: "Old backups are client files too",
                  body: "When you erase a company file, look for its backups on USB drives, in cloud folders and in your office's regular backup.",
                },
              ]}
            />
          ),
        },
        {
          title: "What to write in your security plan, with an end date",
          body: (
            <>
              <P>
                Fill in one entry for each old program. Pick a date you can meet, before the busy season if possible. The first entry
                is for a made-up office. The second is blank for you to copy.
              </P>
              <CopyText title="Filled-in example (made-up office)" text={FILLED} />
              <CopyText title="Blank entry for your plan" text={BLANK} />
              <P>
                Then set a yearly reminder to look up the end dates for your main programs. Fall works well, because it leaves time to
                change before tax season.
              </P>
            </>
          ),
        },
        {
          title: "Dates you may see that are out of date or unclear",
          body: (
            <List
              items={[
                <>
                  <strong className="text-white">QuickBooks Desktop 2024.</strong>{" "}Older answers online say it ends in May 2027. Intuit
                  now says Pro Plus, Premier Plus and Enterprise won&apos;t. <Cite s={S.qb2024} />{" "}
                  That page doesn&apos;t name Mac Plus 2024, so ask Intuit about it. Plans can change, so check again each year.
                </>,
                <>
                  <strong className="text-white">Office 2016 and 2019.</strong>{" "}Microsoft&apos;s page says it “may” no longer
                  provide security fixes. For Office 2021 it says it “will” no longer provide them. Don&apos;t count on a fix for any
                  of the three. <Cite s={[S.office2019, S.office2021]} />
                </>,
                <>
                  <strong className="text-white">Acrobat 2020.</strong>{" "}Older pages may say June 1, 2025. Adobe&apos;s table shows
                  that date was extended to November 30, 2025. Both have passed. <Cite s={S.adobeDates} />
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}

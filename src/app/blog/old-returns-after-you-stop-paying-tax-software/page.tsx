import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "old-returns-after-you-stop-paying-tax-software";
export const metadata = guideMetadata(SLUG);

const intuit = (path: string) => `https://accountants.intuit.com/support/en-us/help-article/${path}`;

const S = {
  lacerte: {
    label: "Intuit on Lacerte Fast Path",
    href: intuit("account-status/understanding-lacerte-fast-path/L5je5Sne2_US_en_US"),
  },
  proseries: {
    label: "Intuit on ProSeries Fast Path",
    href: intuit("intuit-subscriptions/understanding-proseries-fast-path/L23Mdmqtg_US_en_US"),
  },
  hosting: { label: "Intuit on hosted Lacerte and ProSeries", href: "https://accountants.intuit.com/desktop-hosting/faqs/" },
  proconnect: { label: "Intuit's ProConnect questions", href: "https://accountants.intuit.com/tax-software/tax-online/faqs/" },
  proconnectYears: {
    label: "Intuit on ProConnect years",
    href: intuit("accountant-access/years-proconnect-tax-support/L98Aux69A_US_en_US"),
  },
  proconnectPdf: {
    label: "Intuit on ProConnect PDFs",
    href: intuit("print-file/print-return-proconnect-tax/L2XKsTdoI_US_en_US"),
  },
  link: {
    label: "Intuit on archiving in Intuit Link",
    href: intuit("archived-forms/archiving-older-data-intuit-link/L5nCogeA4_US_en_US"),
  },
  lacertePdf: {
    label: "Intuit on Lacerte PDFs",
    href: intuit("print-file/print-save-tax-return-pdf-lacerte/L1FXF2vIo_US_en_US"),
  },
  proseriesPdf: {
    label: "Intuit on ProSeries PDFs",
    href: intuit("print-file/creating-pdf-files-tax-returns-proseries/L497YFun8_US_en_US"),
  },
  drakeLicense: {
    label: "Drake's 2026 license",
    href: "https://www.drakesoftware.com/sharedassets/policy/drakesoftwarelicenseagreement.pdf",
  },
  drakeInstall: { label: "Drake on installing past years", href: "https://kb.drakesoftware.com/kb/Drake-Tax/10983.htm" },
  drakeRenew: { label: "Drake on renewing Drake Tax Online", href: "https://kb.drakesoftware.com/kb/Drake-Tax-Online/18880.htm" },
  drakeYears: { label: "Drake on Drake Tax Online years", href: "https://kb.drakesoftware.com/kb/Drake-Tax-Online/18938.htm" },
  drakeBackup: { label: "Drake on backups", href: "https://kb.drakesoftware.com/kb/Drake-Tax/12504.htm" },
  drakePortals: { label: "Drake on Drake Portals", href: "https://kb.drakesoftware.com/kb/Drake-Portals/16379.htm" },
  drakeBatch: { label: "Drake on batch downloads", href: "https://kb.drakesoftware.com/kb/Drake-Portals/10563.htm" },
  drakeSigned: { label: "Drake on signed documents", href: "https://kb.drakesoftware.com/kb/Drake-Portals/17702.htm" },
  ultratax: {
    label: "Thomson Reuters on past UltraTax versions",
    href: "https://www.thomsonreuters.com/en-us/help/ultratax-cs/get-started/install-and-update/download-previous-ultratax",
  },
  ultrataxLicense: {
    label: "Thomson Reuters on UltraTax licenses",
    href: "https://www.thomsonreuters.com/en-us/help/ultratax-cs/get-started/install-and-update/license-expiration-and-renewal",
  },
  ultrataxPdf: {
    label: "Thomson Reuters on UltraTax PDFs",
    href: "https://www.thomsonreuters.com/en-us/help/ultratax-cs/printing/send-tax-returns-to-a-pdf-file",
  },
  onvio: {
    label: "Thomson Reuters on canceling Onvio",
    href: "https://www.thomsonreuters.com/en-us/help/onvio/troubleshooting/canceling-your-onvio-subscription",
  },
  taxact: {
    label: "TaxAct on previous years",
    href: "https://www.taxact.com/support/435/2024/taxact-software-for-previous-years",
  },
  sharefileBilling: {
    label: "ShareFile on billing",
    href: "https://docs.sharefile.com/en-us/sharefile/configure/account-settings/billing.html",
  },
  sharefileRetention: {
    label: "ShareFile on file retention",
    href: "https://docs.sharefile.com/en-us/sharefile/learn-more/file-retention-policy",
  },
  returnCopies: { label: "26 CFR 1.6107-1", href: "https://www.ecfr.gov/current/title-26/section-1.6107-1" },
  irsCopies: { label: "IRS Topic 156", href: "https://www.irs.gov/taxtopics/tc156" },
} as const satisfies Record<string, Source>;

const ASK = `Subject: What happens to our files if we don't renew?

Account number: [number]
Product: [product name]

We're deciding whether to renew. Please answer each question in writing:

1. After our paid term ends on [date], can we still open returns we prepared in past years? For how long?
2. Can we print them or save them as PDFs without paying again? Does that include pay-per-return clients?
3. On what date will you delete our returns, client uploads, signed forms and backups?
4. Is there a way to export everything at once, and who can run it?
5. If we have to install the program on a new computer later, can we still download the past years we paid for?
6. Will our clients still be able to sign in to the portal after we cancel?

Thank you,
[name, office, phone]`;

const DELETE = `Subject: Please delete our client files and confirm it

Account number: [number]
Product: [product name]
Service ended: [date]

We have saved the records we need. Please delete our client information from this account, including returns, uploads, signed forms and any copies used for support or testing.

Please reply in writing with:

1. The date each kind of file was, or will be, deleted.
2. When it will be gone from your backups.
3. Anything you must keep, why, and for how long.
4. Confirmation that our users and our clients can no longer sign in.

Thank you,
[name, office, phone]`;

const RECORD = `EXPORT RECORD

Product and account: [product, account number]
Paid through: [date]
Date we stop: [date]
Tax years in the account: [first] to [last]

Tax year [year]: [number] clients in the program, [number] clients with a PDF saved, [number] signed 8879s saved. Acknowledgments saved: [yes/no]. Data files backed up: [yes/no].
Tax year [year]: [number] clients in the program, [number] clients with a PDF saved, [number] signed 8879s saved. Acknowledgments saved: [yes/no]. Data files backed up: [yes/no].
Tax year [year]: [number] clients in the program, [number] clients with a PDF saved, [number] signed 8879s saved. Acknowledgments saved: [yes/no]. Data files backed up: [yes/no].

Portal files saved: [yes/no]
Portal signing records saved: [yes/no]
First copy is kept: [encrypted place]
Second copy is kept: [encrypted place, somewhere else]
Who can open them: [names]

Samples opened without the old program:
[year, client initials, opened by, date]
[year, client initials, opened by, date]
[year, client initials, opened by, date]

Company asked to delete our files: [date]
Written reply received: [date]
Destroy these copies after: [date from our keep list]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Often yes, if the program is installed on your own computer, though e-filing and support stop. With an online program or
          portal, expect to lose access, and don&apos;t count on the files being kept. Save a PDF of every return, the signed
          forms and the client uploads before your paid term ends.
        </>
      }
      lead={
        <>
          For tax offices that are switching software, closing, or deciding whether to pay the renewal bill. The tables show what
          each maker&apos;s own pages said on December 28, 2026.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.lacerte, S.proseries, S.hosting, S.proconnect, S.proconnectYears, S.proconnectPdf, S.link, S.lacertePdf,
        S.proseriesPdf, S.drakeLicense, S.drakeInstall, S.drakeRenew, S.drakeYears, S.drakeBackup, S.drakePortals,
        S.drakeBatch, S.drakeSigned, S.ultratax, S.ultrataxLicense, S.ultrataxPdf, S.onvio, S.taxact, S.sharefileBilling,
        S.sharefileRetention, S.returnCopies, S.irsCopies, G.irs1345, G.ftcParts,
      ]}
      related={[
        "how-long-tax-preparers-keep-client-files",
        "how-to-back-up-your-small-business-data",
        "does-tax-software-cover-your-wisp",
        "encrypt-tax-office-computer",
      ]}
      next={{ title: "Changing software? See what else your plan should cover" }}
      sections={[
        {
          title: "Can you open old returns after you stop paying? By tax program",
          body: (
            <>
              <P>
                “Ask in writing” means we didn&apos;t find an answer on the maker&apos;s pages we read. There&apos;s an email to
                send further down.
              </P>
              <Table
                caption="What happens to old returns in each tax program after you stop paying, as of December 28, 2026"
                head={["Program", "Open old returns?", "Print them?", "Deleted when?", "Do first"]}
                body={[
                  [
                    "Lacerte, on your computer",
                    <>Yes. It “will continue to work on your desktop.” <Cite s={S.lacerte} /></>,
                    "In unlimited modules you bought and authorized, Intuit says you can still prepare and file paper returns. For pay-per-return clients, ask in writing.",
                    "The page gives no date. The program and its files are on your computer or server.",
                    "Download the past years you paid for. Software downloads stop when you don't renew.",
                  ],
                  [
                    "ProSeries, on your computer",
                    <>Yes. It “will continue to work on your desktop.” <Cite s={S.proseries} /></>,
                    "Yes, if you use the unlimited modules. For pay-per-return clients, ask in writing.",
                    "The page gives no date. The program and its files are on your computer or server.",
                    "Download the past years you paid for. Software downloads stop when you don't renew.",
                  ],
                  [
                    "Drake Tax, on your computer",
                    <>
                      Not stated outright. The 2026 license lasts as long as you have access to the program and use it. Drake may limit
                      features after October 31, 2027. <Cite s={S.drakeLicense} />
                    </>,
                    "Not stated. Ask in writing.",
                    "No date for files on your own computer. Read the license for each year you own.",
                    <>
                      Save the installers. Drake&apos;s download center has only the most current seven years.{" "}
                      <Cite s={S.drakeInstall} />
                    </>,
                  ],
                  [
                    "UltraTax CS, on your computer",
                    <>Not stated outright. Its licenses “don&apos;t have an expiration date.” <Cite s={S.ultrataxLicense} /></>,
                    "Not stated. Ask in writing.",
                    "No date for files on your own computer.",
                    <>
                      Download the past versions you were licensed for. The last 8 are offered even if you didn&apos;t renew.{" "}
                      <Cite s={S.ultratax} />
                    </>,
                  ],
                  [
                    "TaxAct Professional",
                    "Not stated. Ask in writing.",
                    "Not stated. Ask in writing.",
                    <>No date. TaxAct says it doesn&apos;t provide archived copies of these returns. <Cite s={S.taxact} /></>,
                    "Find your saved return files and back them up.",
                  ],
                  [
                    "ProConnect Tax, online",
                    <>
                      Closing the account “removes access.” For an open account without paid User Access, ask in writing.{" "}
                      <Cite s={S.proconnect} />
                    </>,
                    "No. Printing needs paid User Access, which is sold by the calendar year. Access bought for 2026 ends December 31, 2026.",
                    "No date after you leave. Intuit doesn't promise to store files for good.",
                    "Save every return as a PDF before December 31.",
                  ],
                  [
                    "Drake Tax Online",
                    <>
                      No. If you bought tax year 2025 and don&apos;t renew, you&apos;re shut out after January 31, 2027.{" "}
                      <Cite s={S.drakeRenew} />
                    </>,
                    "No, because you can't get in.",
                    <>
                      No date. Drake&apos;s 2026 license says it has no duty to store your files if you don&apos;t renew. <Cite s={S.drakeLicense} />
                    </>,
                    "Download everything before your access ends.",
                  ],
                ]}
              />
              <P>
                If your Lacerte or ProSeries is hosted, it runs on another company&apos;s server, along with your files.{" "}
                <Cite s={S.hosting} />{" "}
                Don&apos;t count on the “on your computer” rows. Copy your files down before the hosting ends.
              </P>
              <P>
                An installed program also needs a computer that can run it. When that computer dies, you need the installer, your
                backup and sometimes a working login. PDFs avoid all three.
              </P>
            </>
          ),
        },
        {
          title: "What happens to portal files after you cancel",
          body: (
            <>
              <Table
                caption="What happens to client files and signed forms in each portal after you cancel, as of December 28, 2026"
                head={["Portal", "Can you still get in?", "Deleted when?", "Do first"]}
                body={[
                  [
                    "Drake Portals",
                    <>
                      Yes, until the billing period ends. For 30 days after that you can sign in to renew.{" "}
                      <Cite s={S.drakePortals} />
                    </>,
                    "After another 30 days without payment, the account is deleted.",
                    <>
                      Download each client&apos;s folders with the Batch button. <Cite s={S.drakeBatch} />{" "}
                      Turn off the guest exchange so clients stop sending files there.
                    </>,
                  ],
                  [
                    "Onvio",
                    "Not stated. Ask in writing.",
                    <>
                      Thomson Reuters asks you to state on the cancellation form that it may delete your data 90 days after the
                      cancellation date.{" "}
                      <Cite s={S.onvio} />
                    </>,
                    "Finish your export before you send the form. You're also asked to state that your data is backed up.",
                  ],
                  [
                    "Intuit Link",
                    <>
                      Intuit lists it as part of Fast Path and of ProConnect User Access, so expect to lose it when those end.{" "}
                      <Cite s={[S.lacerte, S.proseries, S.proconnect]} />
                    </>,
                    "No date after you stop paying. Ask in writing.",
                    "Save client uploads and answers while you're still paid up.",
                  ],
                  [
                    "ShareFile",
                    <>
                      Not stated for a canceled account. If an account is suspended for not paying, nobody can sign in.{" "}
                      <Cite s={S.sharefileBilling} />
                    </>,
                    "Not stated. Ask in writing.",
                    "Download everything, then cancel. Don't just let the card fail.",
                  ],
                ]}
              />
              <P>
                <strong className="text-white">Products we couldn&apos;t confirm.</strong>{" "}SmartVault, TaxDome and TaxSlayer Pro
                have help pages that we weren&apos;t able to open. For CCH Axcess Tax, ATX, TaxWise and Canopy, we didn&apos;t find
                a current help page that answers this. Ask the maker, and export first.
              </P>
            </>
          ),
        },
        {
          title: "Which old years disappear while you're still paying",
          body: (
            <>
              <P>Renewing doesn&apos;t keep every year. These limits apply to paying customers too.</P>
              <Table
                caption="Old tax years and files that are removed or stop being offered while you are still a paying customer, as of December 28, 2026"
                head={["Product", "What goes away", "When", "Save now"]}
                body={[
                  [
                    "ProConnect Tax",
                    <>
                      Returns older than the current tax year and the six before it are removed. <Cite s={S.proconnectYears} />
                    </>,
                    "Each time the current tax year moves up. With 2025 as the current year, 2019 is the oldest. By the same count, 2019 goes when 2026 becomes the current year. The page gives no day.",
                    "PDFs of 2019 and 2020",
                  ],
                  [
                    "Intuit Link",
                    <>
                      Records last changed in 2018 or earlier are being archived, whatever tax year the folder says. Intuit names
                      Lacerte, ProSeries and ProFile users. <Cite s={S.link} />
                    </>,
                    "Intuit says to save them before April 27, 2027.",
                    "Old client uploads, checklists and questionnaires",
                  ],
                  [
                    "Drake Tax Online",
                    <>
                      It offers the current tax year and the four before it, if you bought them. <Cite s={S.drakeYears} />
                    </>,
                    "In the 2026 filing season, 2022 is the oldest year in the list.",
                    "PDFs of the oldest year you can still see",
                  ],
                  [
                    "Drake Tax installers",
                    <>
                      The download center has the most current seven years. <Cite s={S.drakeInstall} />
                    </>,
                    "Your installed copies aren't removed. You just can't download older ones again.",
                    "The installer for each year you own",
                  ],
                  [
                    "UltraTax CS installers",
                    <>
                      The previous 8 versions you were licensed for can be downloaded. <Cite s={S.ultratax} />
                    </>,
                    "The oldest one drops off as new ones come out.",
                    "The installer for each year you own",
                  ],
                  [
                    "Drake Portals",
                    <>
                      Files expire if your office set an expiration period, from 7 days to 6 months. <Cite s={S.drakePortals} />
                    </>,
                    <>
                      The clock on a signed form starts when the last signature is in and it moves to Documents from Preparer.{" "}
                      <Cite s={S.drakeSigned} />
                    </>,
                    "Signed 8879s, then check the expiration setting",
                  ],
                  [
                    "ShareFile",
                    <>
                      Files in a folder with a retention policy are deleted after the number of days your office chose.{" "}
                      <Cite s={S.sharefileRetention} />
                    </>,
                    "A red banner at the top of the folder shows the number of days. Deleted files can be recovered from the Recycle Bin for up to 45 days.",
                    "Anything in a folder with that banner",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "How to export everything before you cancel",
          body: (
            <>
              <P>
                Our estimate is one evening for a small office whose program can save many returns at once. If you have to save them
                one at a time, count the returns first. At one minute each, 300 returns take five hours. ProConnect Tax has no bulk
                printing. <Cite s={S.proconnectPdf} />
              </P>
              <Numbered
                items={[
                  {
                    title: "Count what you have",
                    body: (
                      <p>
                        For each tax year, write down how many clients are in the program. Later, the number of
                        clients with a saved PDF has to match it. Use the export record below.
                      </p>
                    ),
                  },
                  {
                    title: "Get the encrypted drive ready",
                    body: (
                      <p>
                        You&apos;re about to make a full copy of your clients&apos; private information. The FTC Safeguards Rule
                        says to encrypt it. <Cite s={G.ftcParts}>314.4(c)(3)</Cite>{" "}
                        Here&apos;s <TextLink href="/blog/encrypt-tax-office-computer">how to encrypt a computer or drive</TextLink>.
                        Keep the recovery key somewhere other than on the drive.
                      </p>
                    ),
                  },
                  {
                    title: "Save every return as a PDF",
                    body: (
                      <>
                        <p>
                          Make a folder for each year. Choose the copy with the worksheets, not only the client copy. You&apos;ll want
                          depreciation, basis and carryover amounts later. Include amended and state returns.
                        </p>
                        <List
                          items={[
                            <>
                              <strong className="text-white">Lacerte:</strong>{" "}on the Clients tab, select the clients, then Print,
                              Tax Returns. Check File (PDF). <Cite s={S.lacertePdf} />
                            </>,
                            <>
                              <strong className="text-white">ProSeries Professional:</strong>{" "}in HomeBase, select the returns with
                              Shift or Ctrl, then File, Create PDF File. <Cite s={S.proseriesPdf} />
                            </>,
                            <>
                              <strong className="text-white">UltraTax CS:</strong>{" "}go to File, Print Returns, choose PDF to File, and
                              use the Clients button to pick more than one. The PDF holds what&apos;s in your client copy, so check
                              that your worksheets are included. <Cite s={S.ultrataxPdf} />
                            </>,
                            <>
                              <strong className="text-white">ProConnect Tax:</strong>{" "}open each return, then File Return, Print,
                              View/Print Return PDF. A return you never paid for may use up one of your returns.{" "}
                              <Cite s={S.proconnectPdf} />
                            </>,
                            <>
                              <strong className="text-white">Drake Tax:</strong>{" "}view the return, select the forms, and print to the
                              Drake PDF Printer. <Cite s={S.drakeBackup} />
                            </>,
                          ]}
                        />
                      </>
                    ),
                  },
                  {
                    title: "Save the signed forms",
                    body: (
                      <p>
                        Get each signed Form 8879 and state signature form. Look in the tax program, the portal and any separate
                        signing service. If the service offers a signing record that shows who signed and when, save that too.
                      </p>
                    ),
                  },
                  {
                    title: "Save the acknowledgments",
                    body: (
                      <p>
                        These show the IRS and the state accepted the return. If the Submission ID isn&apos;t on the Form 8879
                        itself, the acknowledgment that shows it has to be kept as long as the 8879. <Cite s={G.irs1345} />
                      </p>
                    ),
                  },
                  {
                    title: "Save the client files from the portal",
                    body: (
                      <p>
                        Take the folders clients uploaded to and the ones you sent from. Include closed and archived clients, plus
                        messages and organizer answers you relied on.
                      </p>
                    ),
                  },
                  {
                    title: "Back up the data files, and keep the installers",
                    body: (
                      <p>
                        The data files are what the program itself opens. You need them to amend a return or move it to new software.
                        Run the program&apos;s own full backup for each year. Your PDFs may need copying separately. Drake, for
                        example, has no backup for PDFs only. <Cite s={S.drakeBackup} />
                      </p>
                    ),
                  },
                  {
                    title: "Make a second copy and store it elsewhere",
                    body: (
                      <p>
                        One drive can fail or go missing. Our{" "}
                        <TextLink href="/blog/how-to-back-up-your-small-business-data">backup guide</TextLink>{" "}
                        covers where to keep the second one.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                Having your new program import last year&apos;s clients doesn&apos;t replace this. An import carries some figures forward. It
                isn&apos;t a copy of the return you filed.
              </P>
              <CopyText title="Export record to fill in and keep" text={RECORD} />
            </>
          ),
        },
        {
          title: "How to test the copies before you cancel",
          body: (
            <>
              <P>
                Use another encrypted office computer that doesn&apos;t have the old program on it. If you have only one computer,
                close the program first. Open the saved copies from the drive, not from the program or portal.
              </P>
              <Checklist
                items={[
                  { item: "For each year, the number of clients with a saved PDF matches the number you counted" },
                  { item: "One return from the oldest year opens, and you can read every page" },
                  { item: "One return from a middle year opens, with its state return and worksheets" },
                  { item: "One return from the latest year opens, with its signed 8879 and acknowledgment" },
                  { item: "At least one sample is a business return, if you prepare them, with its K-1s and depreciation" },
                  { item: "If the PDFs ask for a password, you have it written down somewhere safe" },
                  { item: "The second copy opens too" },
                ]}
              />
              <Example title="Example: a made-up office finds a gap">
                <P>
                  Ruiz Tax is made up. It has two people, about 220 clients a year, and an online program it plans to leave. The
                  count for 2022 is 214 clients, but the folder has PDFs for only 209.
                </P>
                <P>
                  The five missing returns are clients marked inactive, which the list was hiding. The owner shows inactive clients,
                  saves the five, and counts again.
                </P>
                <P>
                  Next she opens three samples on the office laptop. The 2024 one has no depreciation schedule, because she saved the client
                  copy. She saves the business returns again with the worksheets. Then she cancels.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "What to email the software company",
          body: (
            <>
              <P>Send the first email a month or more before your renewal date, if you can. Save the reply with your export record.</P>
              <CopyText title="Before you cancel: what happens to our files?" text={ASK} />
              <P>
                Send the second one only after your test passes and you&apos;ve stopped using the service. Deleted files may not come
                back.
              </P>
              <CopyText title="After you've left: please delete our files" text={DELETE} />
              <P>
                The FTC rule calls for secure disposal of client information within two years after you last use it to serve that
                client, with exceptions, such as records you need for the business or that the law makes you keep. It also has you
                choose and check the companies that hold client information for you. <Cite s={G.ftcParts}>314.4(c)(6) and (f)</Cite>{" "}
                It doesn&apos;t say you need a deletion letter. We suggest asking for one because it gives you a dated answer to
                keep with your <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>. If the company refuses or
                your contract says something different, ask an attorney.
              </P>
            </>
          ),
        },
        {
          title: "How long you need to be able to open old returns",
          body: (
            <>
              <P>
                Federal rules tell a signing preparer to keep a copy of each return, or a list of the returns prepared, for three
                years after the return period closes. <Cite s={S.returnCopies} />{" "}
                Signed Forms 8879 for individual returns also have a three-year rule. It runs from the return&apos;s due date or the date the IRS received
                it, whichever is later. <Cite s={G.irs1345} />{" "}
                These duties don&apos;t depend on which software you pay for.
              </P>
              <P>
                States and some forms differ. Our guide to{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">how long to keep client files</TextLink>{" "}
                has the full table. Put a destroy date on the export, so the drive doesn&apos;t sit in a drawer for good.
              </P>
            </>
          ),
        },
        {
          title: "If you've already lost access",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Don't close the account or uninstall anything",
                    body: <p>Leave the old computer as it is. Some companies let you back in for a short time.</p>,
                  },
                  {
                    title: "Contact the company today, in writing",
                    body: (
                      <p>
                        Ask for time to download your files and for the date they&apos;ll be deleted. Drake&apos;s license, for
                        example, says it may allow more time for Drake Tax Online if you ask in writing. Fees may apply.{" "}
                        <Cite s={S.drakeLicense} />{" "}
                        Use a phone number or address from your bill or the company&apos;s own site.
                      </p>
                    ),
                  },
                  {
                    title: "Look for copies you already have",
                    body: (
                      <p>
                        Check your backups, the scanned files on your server, your document program, your portal and your paper
                        files.
                      </p>
                    ),
                  },
                  {
                    title: "Compare the cost of one more term",
                    body: <p>If nothing else works, renewing long enough to export may be the simplest way out. Get the terms in writing first.</p>,
                  },
                  {
                    title: "Ask the client for their copy",
                    body: (
                      <p>
                        A client who lost theirs can get a free IRS transcript, or use Form 4506 to ask for a full copy for a fee.{" "}
                        <Cite s={S.irsCopies} />{" "}
                        Your own worksheets won&apos;t be in either one.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If records you had to keep are gone for good, write down what&apos;s missing and what you tried, and ask an attorney
                what to do next.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

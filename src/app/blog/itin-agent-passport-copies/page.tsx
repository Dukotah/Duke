import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "itin-agent-passport-copies";
export const metadata = guideMetadata(SLUG);

const S = {
  agentGuide: { label: "IRS Publication 4520", href: "https://www.irs.gov/pub/irs-pdf/p4520.pdf" },
  accuracyForm: { label: "Form W-7-COA", href: "https://www.irs.gov/pub/irs-pdf/fw7coa.pdf" },
  itinBooklet: { label: "IRS Publication 1915", href: "https://www.irs.gov/pub/irs-pdf/p1915.pdf" },
  agentPage: {
    label: "the IRS page comparing the two kinds of agent",
    href: "https://www.irs.gov/tin/itin/itin-acceptance-agents",
  },
  programPage: {
    label: "the IRS acceptance agent program page",
    href: "https://www.irs.gov/individuals/itin-acceptance-agent-program",
  },
  agreementRules: { label: "Revenue Procedure 2006-10", href: "https://www.irs.gov/pub/irs-drop/rp-06-10.pdf" },
} as const satisfies Record<string, Source>;

const FILLED = `ITIN application records
(Made-up office with two people. The owner, Ana, is a Certifying Acceptance Agent.)

What we hold. For each ITIN application we keep copies of the signed Form W-7, the Certificate of Accuracy, the tax return or exception papers, the passport or other documents we relied on, our interview notes, and IRS notices.

Why and how long. IRS Publication 4520 tells us to keep these for 3 calendar years after the year we mail the application. We keep each file through December 31 of the third year after the year of mailing. If we mail an application again, we count from the last mailing. If another rule needs a record for longer, we keep that record until the later date.

Where. Scans are kept only in the "ITIN" folder of our encrypted cloud storage, sorted by the year mailed. Paper copies are scanned, checked and shredded the same day. We do not keep passport copies in email, on phones, on the scanner or on computer desktops.

Who. Only Ana and Ben can open the folder. Each has their own login with a second step. Seasonal staff do not have access. Ana checks the access list every January and whenever someone leaves.

Original documents. Ana or Ben gives the client a signed receipt. Ana reviews the originals while the client waits and hands them back before the client leaves. If that is not possible, they stay in the locked cabinet in Ana's office, and only Ana and Ben have a key.

Destroying files. Each January, Ana lists the files whose date has passed and checks for a reason to hold any of them. She deletes the rest from the folder and its trash, and shreds any paper. Older backup copies are erased within 90 days. She writes down the date, the year of the files, how many there were and how they were destroyed.

Person in charge: Ana. Last reviewed: December 14, 2026.`;

const BLANK = `ITIN application records

What we hold. For each ITIN application we keep copies of [the signed Form W-7, the Certificate of Accuracy, the tax return or exception papers, the documents we relied on, interview notes, IRS notices].

Why and how long. [IRS Publication 4520 / our agreement with the IRS] tells us to keep these for [period]. We keep each file through [December 31 of the third year after the year of mailing]. If we mail an application again, we count from the last mailing. If another rule needs a record for longer, we keep that record until the later date.

Where. Scans are kept only in [encrypted folder or system], sorted by the year mailed. Paper is [scanned, checked and shredded / kept in a locked cabinet in (room)]. We do not keep passport copies in email, on phones, on the scanner or on computer desktops.

Who. Only [names] can open them. Each has their own login with a second step. [Name] checks the access list every [month] and whenever someone leaves.

Original documents. [Names] may accept them and give a signed receipt. We hand them back [when]. If they must stay, they are locked in [place], and only [names] have a key.

Destroying files. Each [month], [name] lists the files whose date has passed and checks for a reason to hold any of them. The rest are destroyed by [method for scans] and [method for paper]. Backup copies are erased [when]. We write down what was destroyed and when, without client names.

Person in charge: [name]. Last reviewed: [date].`;

const RECEIPT = `RECEIPT FOR ORIGINAL DOCUMENTS

Office: [name and phone]
Received from: [client name]
Date and time: [date, time]

Documents received
[Passport, country, last 4 characters of the number]
[Birth certificate, name on it]
[Other]

Why we have them: [review for Form W-7 / to mail to the IRS with Form W-7]
Received by: [name and signature]
Client signature: [signature]

WHAT HAPPENED TO THEM (keep one)
Handed back to the client on [date, time]. Client signature: [signature]
Sent back to the client on [date] by [carrier], tracking number [number]
Mailed to the IRS on [date] by [carrier], tracking number [number]. The IRS will return them to this address: [address on Form W-7]`;

const LOG = `ITIN FILES DESTROYED

Applications mailed in: [year]
Keep-through date: December 31, [year plus 3]
Date destroyed: [date, after the keep-through date]
Number of files destroyed: [number]
Files held back, and why: [number and reason, or none]
Scans deleted from: [folder, trash, any other copies]
Paper destroyed by: [our shredder / company name, with its receipt attached]
Backup copies gone by: [date]
Done by: [name and signature]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          If you&apos;re a Certifying Acceptance Agent, the IRS tells you to keep the copies for 3 calendar years after the
          year you mail the application. Keep them in one encrypted folder or locked cabinet that only the people who do ITIN
          work can open, and destroy them after that date unless you have a reason to hold them.
        </>
      }
      lead={
        <>
          For small tax offices that are IRS acceptance agents. You&apos;ll find dates worked out for real calendar years, a
          receipt for original passports, and a section for your security plan. If you&apos;re an Acceptance Agent but not a
          certifying one, the three-year period isn&apos;t written for you, and we cover that too.
        </>
      }
      sources={[
        S.agentGuide,
        S.accuracyForm,
        S.itinBooklet,
        S.agentPage,
        S.programPage,
        S.agreementRules,
        G.ftcParts,
        G.safeguardsWho,
        G.irs4557,
        G.irsTemplate,
      ]}
      read="December 27, 2026"
      related={[
        "how-long-tax-preparers-keep-client-files",
        "keep-copies-of-client-id",
        "paper-tax-files-security",
        "shred-client-files-and-wipe-computers",
      ]}
      next={{ title: "See how your office protects the rest of its client files" }}
      sections={[
        {
          title: "What the IRS says to keep",
          body: (
            <>
              <P>
                IRS Publication 4520 is the guide for acceptance agents. It says Certifying Acceptance Agents, or CAAs, “are
                required to retain copies of relevant documents for a period of 3 calendar years following the year in which the
                application is mailed to the IRS. Records can be hard copies or electronic copies.”{" "}
                <Cite s={S.agentGuide}>Publication 4520, page 24</Cite>
              </P>
              <P>The client file should have copies of:</P>
              <List
                items={[
                  "The tax return, unless the client met an exception to filing one",
                  "The Certificate of Accuracy, Form W-7-COA",
                  "The supporting documents, such as the passport",
                  "Any papers that prove an exception",
                  "Your intake sheet or interview notes",
                  "IRS notices about the application",
                  <>
                    The signed Form W-7. This one comes from the Certificate of Accuracy itself, which says to keep “signed
                    copies of the Forms W-7.” <Cite s={S.accuracyForm} />
                  </>,
                ]}
              />
              <P>
                If the client needed a visa for the application, the passport copy must include the U.S. visa pages. Publication 4520,
                page 24 also tells CAAs to keep their written procedures, staff training records and forensic training
                record. <Cite s={S.agentGuide} />
              </P>
              <H>If you aren&apos;t a CAA</H>
              <P>
                A plain Acceptance Agent sends the client&apos;s original documents to the IRS, or official copies from the
                agency that issued them. The three-year sentence names only CAAs. We found no period in Publication 4520 for
                other agents. It does say that an office moved down from CAA after an IRS review must keep copies of all
                applicant documents to be made a CAA again.{" "}
                <Cite s={S.agentGuide}>Publication 4520, page 25</Cite>
              </P>
              <P>
                Your signed agreement with the IRS may set its own period, so read it. If you only help clients fill in Form W-7
                and have no agreement, this IRS period isn&apos;t written for you. Start with{" "}
                <TextLink href="/blog/keep-copies-of-client-id">whether to keep copies of client ID at all</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Work out the date",
          body: (
            <>
              <P>
                Find the year you mailed the application and add three. Keep the file through December 31 of that year. The day
                you copied the passport doesn&apos;t matter, and neither does the passport&apos;s expiration date.
              </P>
              <Example title="One made-up application">
                <P>
                  A CAA copies Luis&apos;s passport on March 6, 2026 and mails his Form W-7 on March 10, 2026. The three calendar
                  years after 2026 are 2027, 2028 and 2029. The office keeps his file through December 31, 2029. The first day
                  it can destroy it under this rule is January 1, 2030.
                </P>
                <P>Counting three years from March 10, 2026 would give March 2029. That&apos;s more than nine months too early.</P>
              </Example>
              <Table
                caption="Keep-through dates by the day the application was mailed"
                head={["Mailed to the IRS", "Keep through", "First day it can go"]}
                body={[
                  ["Any day in 2023", "December 31, 2026", "January 1, 2027"],
                  ["Any day in 2024", "December 31, 2027", "January 1, 2028"],
                  ["Any day in 2025", "December 31, 2028", "January 1, 2029"],
                  ["Any day in 2026", "December 31, 2029", "January 1, 2030"],
                  ["Copied December 30, 2026 and mailed January 4, 2027", "December 31, 2030", "January 1, 2031"],
                  ["Mailed in 2026, rejected, and mailed again in 2027", "December 31, 2030", "January 1, 2031"],
                ]}
              />
              <P>
                The IRS doesn&apos;t explain how to count an application you mail twice. The last row is our reading, and it uses
                the later year to be safe.
              </P>
              <H>Some papers in the file may need longer</H>
              <P>
                The tax return in the file has its own rules, and a return filed late or on extension can have a later date. State
                rules can be longer too. If two dates apply to one record, use the later one.{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">
                  How long to keep each kind of tax record
                </TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Does the FTC's two-year limit cut this short?",
          body: (
            <>
              <P>
                We don&apos;t think so. The FTC Safeguards Rule covers offices that prepare tax returns. It says to dispose of
                client information within two years after you last used it to serve that client. It makes an exception for information that is
                “necessary for business operations or for other legitimate business purposes,” or “otherwise required to be
                retained by law or regulation.” <Cite s={[G.ftcParts, G.safeguardsWho]} />
              </P>
              <P>
                The rule doesn&apos;t say whether an IRS publication or agreement counts as “law or regulation.” Keeping the
                records your IRS agreement calls for still looks to us like a clear business reason. Write that reason in your plan. Once
                the IRS period ends, it no longer supports keeping the copy.
              </P>
              <P>
                If your office handles ITIN applications but never prepares returns, the rule doesn&apos;t say directly whether
                it covers you. Ask an attorney. The storage steps below are sensible either way.
              </P>
            </>
          ),
        },
        {
          title: "Where the copies should live",
          body: (
            <>
              <P>
                A folder of passport scans, Forms W-7 and tax returns has enough in it for a thief to pose as your clients.
                The Safeguards Rule tells you to encrypt client information, use a second step at login, and let people open only
                what they need for their work. It allows a substitute for the first two in some cases, if the person in charge of
                your plan approves it. <Cite s={G.ftcParts}>314.4(c)(1), (3) and (5)</Cite>
              </P>
              <P>Here&apos;s a setup we suggest for a small office:</P>
              <Numbered
                items={[
                  {
                    title: "Make one ITIN folder, sorted by year mailed",
                    body: (
                      <p>
                        Put it in the encrypted storage you already use for client files. (
                        <TextLink href="/blog/client-tax-files-in-google-drive-or-dropbox">What to check if that&apos;s online</TextLink>.) Inside, make a folder for each year,
                        such as “Mailed 2026, keep through Dec 31 2029.” When the date passes, you clear one folder. You
                        don&apos;t have to search every client file for old passports.
                      </p>
                    ),
                  },
                  {
                    title: "Limit it to the people who do ITIN work",
                    body: (
                      <p>
                        Share it by name, with each person using their own login. Someone who only answers phones doesn&apos;t need
                        it. Check the list once a year and on the day anyone leaves.
                      </p>
                    ),
                  },
                  {
                    title: "Scan straight into that folder",
                    body: (
                      <p>
                        Don&apos;t use a personal phone, and don&apos;t have the scanner email the file. If a client also sent
                        a copy by email or text, delete that message and empty the trash once your own scan of the original is saved.
                      </p>
                    ),
                  },
                  {
                    title: "Open the scan before you let go of the paper",
                    body: (
                      <p>
                        Check that the photo, name, number and dates are easy to read, and that the visa pages are there if needed.
                        Then shred any paper copy you don&apos;t need.
                      </p>
                    ),
                  },
                  {
                    title: "Lock up any paper you keep",
                    body: (
                      <p>
                        The IRS security guide says: “Store records in a room or cabinet that is locked when unattended.”{" "}
                        <Cite s={G.irs4557} />{" "}
                        Sort paper by year mailed too, and keep a short list of who has a key.{" "}
                        <TextLink href="/blog/paper-tax-files-security">More on paper files</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Include the folder in your backup",
                    body: (
                      <p>
                        The IRS can ask for these files, and a CAA must make them available. <Cite s={S.agentGuide} />{" "}
                        A second copy means a crashed computer won&apos;t leave you without them. Encrypt the backup too.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "When you have the original passport",
          body: (
            <>
              <P>
                The IRS says a CAA must have the original documents, or official copies from the agency that issued them, in hand
                during the interview. That&apos;s true even if the interview is by video. <Cite s={S.programPage} />{" "}
                So a client far away may have to send you a passport.
              </P>
              <P>
                The IRS tells applicants that the CAA “will return the documentation immediately after reviewing its
                authenticity.” <Cite s={S.itinBooklet} />{" "}
                It gives no number of hours. We suggest this routine:
              </P>
              <List
                items={[
                  "Look at the originals while the client waits, make the copy, and hand them back before the client leaves.",
                  "Give a signed receipt any time a document leaves the client's sight.",
                  "If you can't finish while they wait, lock the documents up and return them the same day if you can.",
                  "If they came by mail, log them the day they arrive. Send them back with tracking as soon as the review is done.",
                  "Never leave one on a desk, in the scanner or in an open mail tray.",
                ]}
              />
              <H>When originals go to the IRS</H>
              <P>
                A plain Acceptance Agent mails originals or official copies to the IRS for every applicant. A CAA must do that
                too for some papers: a dependent&apos;s documents other than a passport or birth certificate, such as school or
                medical records. CAAs also can&apos;t approve foreign military ID cards.{" "}
                <Cite s={[S.agentPage, S.programPage]} />
              </P>
              <P>
                Tell the client before you mail anything. The IRS says originals are generally returned within 60 days of the
                day you submit them. They go to the mailing address on Form W-7, so check that address together. <Cite s={S.agentGuide} />
              </P>
              <CopyText title="Receipt for original documents" text={RECEIPT} />
              <P>Give the client a copy and keep yours with the ITIN file. The bottom part shows where each document went.</P>
            </>
          ),
        },
        {
          title: "The section for your security plan",
          body: (
            <>
              <P>
                We suggest describing these files in your written security plan, often called a WISP, because they have their own
                keep-through date. <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>.{" "}
                Here is the section filled in for a made-up office, then a blank one. Keep only what&apos;s true for you.
              </P>
              <CopyText title="ITIN records, filled in for a made-up office" text={FILLED} />
              <CopyText title="ITIN records, blank" text={BLANK} />
              <H>Check one number elsewhere in the plan</H>
              <P>
                The IRS sample plan has a line that says records with personal details won&apos;t be “kept longer than ____ Years.”
                If you wrote 3 there, it conflicts with this section. An application mailed in January 2026 is kept for almost four
                years. Raise the number, or list ITIN files as an exception. <Cite s={G.irsTemplate}>Publication 5708, page 19</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Destroying a year of files",
          body: (
            <>
              <P>
                We suggest doing this every January. In January 2027, the files to look at are the ones for applications mailed in 2023
                or earlier.
              </P>
              <Numbered
                items={[
                  {
                    title: "Pull out anything that has to wait",
                    body: (
                      <p>
                        Hold a file if the application was mailed again in a later year, another rule needs a record for longer, or an
                        IRS review or question is open. If there&apos;s a complaint, lawsuit or insurance claim, ask an attorney
                        before you destroy anything connected to it.
                      </p>
                    ),
                  },
                  {
                    title: "Delete the scans",
                    body: (
                      <p>
                        Delete the year&apos;s folder and empty the trash. Then look for strays in email, downloads, the scanner,
                        your client portal and your tax software&apos;s attached documents.
                      </p>
                    ),
                  },
                  {
                    title: "Shred the paper",
                    body: (
                      <p>
                        The IRS says to burn, pulverize or shred papers so they “cannot be read or reconstructed.”{" "}
                        <Cite s={G.irs4557} />{" "}
                        <TextLink href="/blog/shred-client-files-and-wipe-computers">
                          Which shredder to use, and how to wipe a drive
                        </TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Find out when the backups clear",
                    body: (
                      <p>
                        Deleted files can stay in a backup for weeks or months. Look up how long yours keeps them, and write
                        that date in the log.
                      </p>
                    ),
                  },
                  {
                    title: "Write down what you did",
                    body: <p>Use the log below. Leave out client names and passport numbers.</p>,
                  },
                ]}
              />
              <CopyText title="Destruction log" text={LOG} />
            </>
          ),
        },
        {
          title: "Check your own agreement",
          body: (
            <>
              <P>
                IRS rules for CAAs say the documents are kept “for a reasonable period, as prescribed in the agreement.”{" "}
                <Cite s={S.agreementRules}>Revenue Procedure 2006-10, section 5.03</Cite>{" "}
                So read your signed agreement next to Publication 4520. If it gives a longer period, use that one. If the two
                conflict in some other way, ask the IRS ITIN Policy Section. Its email address is on page 25 of the publication.
              </P>
              <P>
                Check the edition too. The IRS program page mentions a December 2025 revision of Publication 4520. On December
                27, 2026, the link on that page still gave us the January 2025 edition, so that&apos;s the one quoted here.{" "}
                <Src s={S.programPage}>See the IRS program page</Src>.
              </P>
              <P>
                We found nothing in Publication 4520 on what happens to the period if you leave the program. We suggest keeping each file to
                its original date, and asking the IRS before you destroy anything sooner.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

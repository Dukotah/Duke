import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "how-long-tax-preparers-keep-client-files";
export const metadata = guideMetadata(SLUG);

const S = {
  form8879: { label: "Form 8879", href: "https://www.irs.gov/pub/irs-pdf/f8879.pdf" },
  signatureFaq: {
    label: "the IRS questions and answers on e-signatures",
    href: "https://www.irs.gov/tax-professionals/e-file-providers-partners/frequently-asked-questions-for-irs-efile-signature-authorization",
  },
  form8879Corp: { label: "Form 8879-CORP", href: "https://www.irs.gov/pub/irs-pdf/f8879crp.pdf" },
  form8879Pe: { label: "Form 8879-PE", href: "https://www.irs.gov/pub/irs-pdf/f8879pe.pdf" },
  form8879Emp: { label: "Form 8879-EMP", href: "https://www.irs.gov/pub/irs-pdf/f8879emp.pdf" },
  returnCopies: { label: "26 CFR 1.6107-1", href: "https://www.ecfr.gov/current/title-26/section-1.6107-1" },
  returnPeriod: { label: "26 CFR 1.6060-1", href: "https://www.ecfr.gov/current/title-26/section-1.6060-1" },
  dueDiligence: { label: "26 CFR 1.6695-2", href: "https://www.ecfr.gov/current/title-26/section-1.6695-2" },
  form8867Help: { label: "the Form 8867 instructions", href: "https://www.irs.gov/pub/irs-pdf/i8867.pdf" },
  scanRules: { label: "Revenue Procedure 97-22", href: "https://www.irs.gov/pub/irs-irbs/irb97-13.pdf" },
  ftb: { label: "FTB Publication 1345 for 2026", href: "https://www.ftb.ca.gov/forms/2026/2026-1345.pdf" },
  newYork: { label: "New York Form TR-579-IT", href: "https://www.tax.ny.gov/pdf/mef/pit/2025/tr579it-current.pdf" },
} as const satisfies Record<string, Source>;

const FILLED = `Attachment A: Record retention
(Made-up California office. Individual returns only.)

I. In no case shall paper or electronic retained records containing PII be kept longer than 5 Years, counted from the day we filed the return, except as listed under "Exceptions" below.

What we keep, and until when
Return, signed federal and state e-file forms, acknowledgment, W-2 and 1099-R copies, Form 8867 papers and ID copies: December 31 of the fourth year after the year we filed.
Reason: this one date covers the IRS and California periods. We also use the whole folder to answer tax notices and correct returns.

Our list of preparers for each July to June period: December 31 of the third year after the period ends.
Reason: a federal rule asks for three years, and we clear once a year.

Everything else, such as drafts, extra uploads and papers we didn't rely on: cleared at the first January cleanup after the return is accepted, unless we still need it. Never more than two years after we last used it for that client, unless we write down a reason.

Exceptions
A tax notice, complaint, lawsuit or insurance claim is open: keep everything connected to it until our attorney says it can go.
A client still needs an older page, such as the cost of a house: keep that page and write down why.

Cleanup: first week of January, every year. We check the tax software, portal, email, cloud folders, computers, backups and paper.
Person in charge: the owner.
Last reviewed: December 14, 2026.`;

const BLANK = `Attachment A: Record retention

I. In no case shall paper or electronic retained records containing PII be kept longer than [number] Years, counted from [the day we filed the return], except as listed under "Exceptions" below.

What we keep, and until when
Copy of each return, or our list of returns: [date rule]. Reason: [reason]
Who signed each return, and our yearly list of preparers: [date rule]. Reason: [reason]
Signed Forms 8879 and 8878, with the Submission ID: [date rule]. Reason: [reason]
State e-file signature forms: [date rule]. Reason: [state rule]
W-2, W-2G and 1099-R copies, and acknowledgment files: [date rule]. Reason: [reason]
Form 8867, worksheets, notes and the papers we relied on: [date rule]. Reason: [reason]
Copies of client ID: [date rule, or "we don't keep them"]. Reason: [reason]
Payroll return signature forms: [date rule, or "we don't file these"]. Reason: [reason]
Everything else: [date rule]. Never more than two years after we last used it for that client, unless we write down a reason.

Exceptions
A tax notice, complaint, lawsuit or insurance claim is open: keep everything connected to it until [attorney] says it can go.
A client still needs an older page: keep that page and write down why.
Files we can't reasonably pick out and delete, such as [old backup sets]: [when they are erased]

Longer periods we checked: [state tax agency], [professional license], [insurance policy], [refund transfer agreement], [other contracts]

Cleanup: [month], every year. We check [tax software, portal, email, cloud folders, computers, backups, paper].
How we destroy paper: [method]
How we destroy electronic files and drives: [method]
Person in charge: [name]
Last reviewed: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Keep a signed Form 8879 for three years from the return&apos;s due date or the date the IRS received it, whichever is
          later. W-2 copies can have a shorter period, and your record of the return usually has a longer one. The FTC&apos;s two-year
          limit doesn&apos;t make you destroy papers that a law says to keep or that you still need for business.
        </>
      }
      lead={
        <>
          For small tax offices that e-file and want one schedule they can follow. It has a table by record, dates worked out for
          a client who left, and a filled-in and a blank page for your security plan.
        </>
      }
      sources={[
        G.irs1345,
        S.form8879,
        S.signatureFaq,
        S.form8879Corp,
        S.form8879Pe,
        S.form8879Emp,
        S.returnCopies,
        S.returnPeriod,
        S.dueDiligence,
        S.form8867Help,
        G.ftcParts,
        G.ftcExempt,
        G.ftcRulemaking,
        S.scanRules,
        S.ftb,
        S.newYork,
        G.irsTemplate,
      ]}
      read="December 27 and 28, 2026"
      related={[
        "shred-client-files-and-wipe-computers",
        "keep-copies-of-client-id",
        "paper-tax-files-security",
        "how-to-fill-in-the-irs-security-plan-template",
      ]}
      next={{ title: "See what else your security plan needs" }}
      sections={[
        {
          title: "How long to keep each record",
          body: (
            <>
              <P>
                These are federal minimums for an office that prepares and e-files individual returns. The IRS calls that office
                an ERO, short for electronic return originator.
              </P>
              <Table
                caption="Federal minimum time to keep each record"
                head={["Record", "Keep it at least", "Where that comes from"]}
                body={[
                  [
                    "Signed Forms 8879 and 8878",
                    "Three years from the return's due date or the date the IRS received it, whichever is later.",
                    <Cite key="c" s={[G.irs1345, S.form8879]} />,
                  ],
                  [
                    "The Submission ID for each signed form",
                    "As long as the form. Write the number on the form, or keep the acknowledgment that shows it for the same three years.",
                    <Cite key="c" s={G.irs1345} />,
                  ],
                  [
                    "Copies of Forms W-2, W-2G and 1099-R",
                    "Until the end of the calendar year. Longer if you relied on them for a credit or head of household status, as shown below.",
                    <Cite key="c" s={G.irs1345} />,
                  ],
                  [
                    "Acknowledgment files, Form 8453 and its papers, signed e-file consent to disclosure forms, and the electronic return itself",
                    "Until the end of the calendar year. The electronic copy must be one you could turn back into a file the IRS can process.",
                    <Cite key="c" s={G.irs1345} />,
                  ],
                  [
                    "A copy of each return, or a list with the client's name, taxpayer number, tax year and type of return",
                    "Three years after the June 30 that ends the “return period.” See the next section.",
                    <Cite key="c" s={S.returnCopies} />,
                  ],
                  [
                    "A record of which preparer had to sign each return",
                    "The same three years as the return copy or list.",
                    <Cite key="c" s={S.returnCopies} />,
                  ],
                  [
                    "Your list of preparers, with their taxpayer numbers and main place of work. A solo owner lists themselves",
                    "Three years after the June 30 that ends the period it covers.",
                    <Cite key="c" s={S.returnPeriod} />,
                  ],
                  [
                    "Form 8867, its worksheets, your notes, and the client papers you relied on",
                    "Three years from the due date without extensions or the date you e-filed, whichever is later. If you didn't e-file, use the date you gave the client the return to sign in place of the e-file date.",
                    <Cite key="c" s={[S.dueDiligence, S.form8867Help]} />,
                  ],
                ]}
              />
              <P>
                The IRS list for W-2 copies says “until the end of the calendar year” and doesn&apos;t say which year. Its rule
                for companies that transmit returns says the year “in which the electronic return was filed.” We read both the
                same way. <Cite s={G.irs1345} />
              </P>
              <P>
                These periods keep running if you change software.{" "}
                <TextLink href="/blog/old-returns-after-you-stop-paying-tax-software">What happens to old returns when you stop paying</TextLink>.
              </P>
              <P>
                If the client signed Form 8879 electronically, keep the signing record as long as the form.{" "}
                <Cite s={S.signatureFaq} />{" "}
                <TextLink href="/blog/client-fails-identity-questions-form-8879">What to save for each way of signing</TextLink>.
              </P>
              <P>
                If you&apos;re a Certifying Acceptance Agent, copies of passports for ITIN applications have their own three-year
                count.{" "}
                <TextLink href="/blog/itin-agent-passport-copies">How to work out that date</TextLink>.
              </P>
              <H>Business and payroll returns</H>
              <P>
                Form 8879-CORP and Form 8879-PE use the same three years as Form 8879. Form 8879-EMP, for payroll returns, says
                four years. If you use another version, look for “retain” in its instructions.{" "}
                <Cite s={[S.form8879Corp, S.form8879Pe, S.form8879Emp]} />
              </P>
            </>
          ),
        },
        {
          title: "Two dates that are easy to get wrong",
          body: (
            <>
              <H>A W-2 behind a credit is kept longer</H>
              <P>
                Form 8867 covers the earned income credit, the child tax credit and related credits, the American opportunity
                credit, and head of household status. If you relied on a client&apos;s W-2 to work out one of these, the W-2
                belongs with your Form 8867 papers. Keep it for three years, even though the e-file list lets other W-2 copies
                go sooner. <Cite s={S.form8867Help} />
              </P>
              <H>The return copy doesn&apos;t run from the filing date</H>
              <P>
                A return period runs from July 1 to June 30. Find the period in which you gave the client the return to sign, then
                count three years from the June 30 that ends it. If the return came due in a later period, counting any extension,
                use that later June 30. <Cite s={[S.returnCopies, S.returnPeriod]} />
              </P>
              <P>
                So a 2025 return signed in March 2026 is kept through June 30, 2029. If the client had an extension to October
                2026, it&apos;s June 30, 2030, even if they signed in June 2026.
              </P>
            </>
          ),
        },
        {
          title: "Where the FTC's two-year limit fits",
          body: (
            <>
              <P>
                The IRS periods above are minimums. The FTC Safeguards Rule pushes the other way. It requires procedures to
                securely dispose of customer information:
              </P>
              <P>
                “no later than two years after the last date the information is used in connection with the provision of a product
                or service to the customer to which it relates, unless such information is necessary for business operations or for
                other legitimate business purposes, is otherwise required to be retained by law or regulation, or where targeted
                disposal is not reasonably feasible due to the manner in which the information is maintained”{" "}
                <Cite s={G.ftcParts}>314.4(c)(6)(i)</Cite>
              </P>
              <P>
                The FTC&apos;s exemption for offices with information on fewer than 5,000 people doesn&apos;t remove this
                requirement. <Cite s={G.ftcExempt} />
              </P>
              <P>For a tax office, that comes down to four points:</P>
              <List
                items={[
                  "The two years start when you last used the information to serve that client. They don't start on the filing date.",
                  "A record that the tax rules make you keep stays until its own date.",
                  "You can keep something longer for a real business reason. We suggest writing the reason down.",
                  "If you can't reasonably pick one client's data out of something, such as an old backup set, the rule allows for that. We suggest planning when the whole set gets erased.",
                ]}
              />
              <P>
                The rule doesn&apos;t list which business reasons count. The FTC said offices “need some flexibility.” It also said
                that keeping older data would, in some cases, “not be consistent with any legitimate business purpose.” We think
                answering tax notices and correcting returns are sound reasons for a few years. “We might need it someday” is a
                weak one. If you want to keep whole files much longer, ask an attorney.{" "}
                <Cite s={G.ftcRulemaking} />
              </P>
              <P>
                You also have to review your schedule from time to time, with the aim of keeping less.{" "}
                <Cite s={G.ftcParts}>314.4(c)(6)(ii)</Cite>{" "}
                The schedule belongs in your written security plan.{" "}
                <TextLink href="/blog/what-is-a-wisp">What that plan is, and who needs one</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Worked example: a client who left",
          body: (
            <Example title="Rosa, a made-up client of a made-up California office">
              <P>
                The office gave Rosa her 2025 return to sign on March 20, 2026. She signed, and the IRS and California received it
                on March 24. It was due April 15, 2026, with no extension. She claimed the child tax credit, and the office
                relied on her W-2. On November 5, 2026 the office sent a copy of the return to her new preparer. It has done
                nothing for her since.
              </P>
              <P>
                We count November 5, 2026 as the last use. The FTC&apos;s two years end on November 5, 2028.
              </P>
              <Table
                caption="Dates for each record in Rosa's file"
                head={["In her file", "Keep at least through", "Does it have to go by November 5, 2028?"]}
                body={[
                  ["Copy of the return", "June 30, 2029", "No. A federal regulation says to keep a copy or a list."],
                  ["Signed Form 8879, with its Submission ID", "April 15, 2029", "No. The office needs it to follow the IRS e-file rules."],
                  ["Form 8867, the notes and the W-2", "April 15, 2029", "No. A federal regulation says to keep them."],
                  ["Signed California Form FTB 8879", "April 15, 2030", "No. The office needs it to follow the state e-file rules."],
                  ["A 1099-R that wasn't used for a credit", "December 31, 2026", "Yes, unless the office has written down a business reason to keep it."],
                  ["Draft returns, duplicate uploads and a bank statement nobody used", "No IRS period that we found", "Yes, and they can go now."],
                ]}
              />
              <P>
                The office could track each date. It chose one date for the return folder instead: December 31, 2030, the end of the fourth year after
                the year it filed. Its written reason for holding the 1099-R that long is that it uses the whole folder to answer
                tax notices. The drafts and extras go at the next January cleanup.
              </P>
              <P>
                If Rosa&apos;s 2023 and 2024 returns are still there, each has its own date. Her leaving doesn&apos;t restart
                them.
              </P>
            </Example>
          ),
        },
        {
          title: "State rules can be longer",
          body: (
            <>
              <List
                items={[
                  <>
                    <strong className="text-white">California: four years.</strong>{" "}
                    Keep Form FTB 8879 for four years from the due date or the filing date, whichever is later. The state&apos;s
                    e-file handbook uses the same four years for the ID copies it says to keep for new clients. It suggests keeping copies of
                    Forms W-2, W-2G and 1099-R in case the state asks for them, but gives no time for those.{" "}
                    <Cite s={S.ftb} />{" "}
                    <TextLink href="/blog/keep-copies-of-client-id">More on keeping ID copies</TextLink>.
                  </>,
                  <>
                    <strong className="text-white">New York: three years.</strong>{" "}
                    That&apos;s the period printed on its signature form for 2025 individual returns. The form doesn&apos;t say when
                    the three years start. <Cite s={S.newYork} />
                  </>,
                ]}
              />
              <P>
                For any other state, open its e-file signature form or preparer handbook and search for “retain” or “keep.” Do it for
                each state you file in. Then check your professional license, your insurance policy and your contracts, which may
                ask for more time.
              </P>
              <H>If you offer refund transfers or other bank products</H>
              <P>
                Read your agreement with the bank or refund company before you delete anything. We read two. One, from 2023, asks
                the office to keep each customer&apos;s signed application, tax returns and W-2s for seven years, and ID copies where
                feasible. The other asks for records to be kept at least five years. Yours may differ, so go by the one you signed.
                If it asks for more time than the table above, write that down as your reason. Ask an attorney how it fits with the
                FTC&apos;s two-year limit, which doesn&apos;t mention agreements like these.
              </P>
              <P>
                Stop all deleting for a client if there&apos;s an open exam, complaint, lawsuit or insurance claim. Ask an attorney
                before you destroy anything connected to it.
              </P>
            </>
          ),
        },
        {
          title: "Can you scan the paper and shred it?",
          body: (
            <>
              <P>
                Yes, if the scans are good enough. The IRS lets you store all the paper records you must keep for e-file as images,
                including Forms 8879 and 8878 and W-2 copies. The scan must be a complete and accurate copy. It must be easy to read on
                screen and when printed, “including the taxpayers&apos; signatures.” <Cite s={G.irs1345} />
              </P>
              <P>
                The IRS rules for scanned records allow you to destroy the paper after you have tested that your system meets those
                rules and set up steps to keep it that way. They also call for an index, so files can be found, and regular
                checks. <Cite s={S.scanRules}>Revenue Procedure 97-22, sections 4 and 7</Cite>
              </P>
              <P>For a small office, we suggest:</P>
              <Numbered
                items={[
                  { title: "Scan and name the file", body: <p>Use the same pattern every time, such as client number, tax year and form.</p> },
                  { title: "Open every scan before the paper goes", body: <p>Check that all pages are there and that you can read the signature and every number. Print a few as a test.</p> },
                  { title: "Make sure the scan is backed up", body: <p>Once the paper is gone, the scan is your only record. <TextLink href="/blog/how-to-back-up-your-small-business-data">How to back up your files and test it</TextLink>.</p> },
                  { title: "Shred the paper", body: <p>The IRS gives a particle size. <TextLink href="/blog/shred-client-files-and-wipe-computers">What size shredder to use, and how to wipe a computer</TextLink>.</p> },
                ]}
              />
            </>
          ),
        },
        {
          title: "Fill in the blank in the IRS sample plan",
          body: (
            <>
              <P>
                The IRS sample security plan has a page called Attachment A, for record retention. Its first line reads: “In no
                case shall paper or electronic retained records containing PII be kept longer than ____ Years.” PII means personal
                details such as names and Social Security numbers. The IRS leaves the number to you.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 19</Cite>
              </P>
              <P>
                That number is a ceiling, so it can&apos;t be shorter than your longest minimum. Three is too low, even for federal
                records alone. A return with an extension can need about four years, because of the June 30 rule.
              </P>
              <P>
                For individual returns filed in the year they&apos;re due, December 31 of the fourth year after filing covers the federal and California
                periods on this page. A return filed in January can then be almost five years old before it goes, so the
                made-up office below wrote 5. If you file late returns, payroll returns or business returns with other due
                dates, check those dates too.
              </P>
              <CopyText title="Attachment A, filled in for a made-up office" text={FILLED} />
              <P>
                The sample also says the firm will “retain no PII records longer than required by current regulations, practices, or
                standards.” If you keep some records longer for a business reason, change that sentence to match. The rest of the
                plan is covered in{" "}
                <TextLink href="/blog/how-to-fill-in-the-irs-security-plan-template">how to fill in the IRS template</TextLink>.
              </P>
              <CopyText title="Blank retention schedule" text={BLANK} />
              <P>
                After each cleanup, write down the date, the tax years or boxes you cleared, and how. Leave client names out of
                that note. Our shredding guide has{" "}
                <TextLink href="/blog/shred-client-files-and-wipe-computers">a disposal log you can copy</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

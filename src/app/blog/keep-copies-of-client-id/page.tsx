import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "keep-copies-of-client-id";
export const metadata = guideMetadata(SLUG);

const S = {
  dueDiligence: { label: "26 CFR 1.6695-2", href: "https://www.ecfr.gov/current/title-26/section-1.6695-2" },
  irsDueDiligence: {
    label: "the IRS due diligence page",
    href: "https://www.irs.gov/tax-professionals/eitc-central/tax-preparer-due-diligence-rules",
  },
  form8867: { label: "Form 8867", href: "https://www.irs.gov/pub/irs-pdf/f8867.pdf" },
  form8867Help: { label: "the Form 8867 instructions", href: "https://www.irs.gov/pub/irs-pdf/i8867.pdf" },
  caEfile2026: { label: "FTB Publication 1345 (2026)", href: "https://www.ftb.ca.gov/forms/2026/2026-1345.pdf" },
  caLicenseScan: {
    label: "California Civil Code 1798.90.1",
    href: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.90.1.",
  },
  nyLicense: { label: "New York's driver license page", href: "https://www.tax.ny.gov/tp/driverlicense.htm" },
  nyEfile: { label: "New York Publication 93", href: "https://www.tax.ny.gov/pdf/mef/pit/pub-93-current.pdf" },
  federalBadges: { label: "18 U.S.C. 701", href: "https://www.govinfo.gov/link/uscode/18/701" },
} as const satisfies Record<string, Source>;

const INTAKE = `ID CHECK (one for each taxpayer and spouse)

Client: [name]
Tax year: [year]
Checked by: [name] on [date], [in person / other: how]

Photo ID seen: [type, and state or country that issued it]
Photo matches the person: [yes / no]
Second document seen: [type]
Name and address match what the client gave us: [yes / no, and what we did]
Social Security number or ITIN checked against: [card / letter / other]
Name, SSN or ITIN, address and date of birth are in our tax software: [yes / no]

Copy kept: [none / which document]
Reason for the copy: [California new client / relied on for Form 8867 / other]
Copy is stored in: [place]
Delete the copy after: [date]`;

const REPLY = `We need to see your photo ID and Social Security card to confirm who you are and get your numbers right. Please bring them to your appointment, and don't email or text a photo.
We'll write down what we checked and hand them back. If we need to keep a copy, we'll tell you why and when we'll delete it.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      answer={
        <>
          Usually, no. Look at the ID, write down what you checked, and hand it back. Keep a copy if you relied on the
          document for certain credits or head of household status. California&apos;s e-file handbook also says to keep
          copies for new clients.
        </>
      }
      lead={
        <>
          For small tax offices that photocopy every license out of habit, or have never been sure if they should.
          There&apos;s a table of when a copy is needed, and an ID record to use when it isn&apos;t.
        </>
      }
      sources={[
        G.irs1345,
        S.dueDiligence,
        S.irsDueDiligence,
        S.form8867,
        S.form8867Help,
        S.caEfile2026,
        S.caLicenseScan,
        S.nyLicense,
        S.nyEfile,
        G.ftcParts,
        G.caBreachLaw,
        S.federalBadges,
      ]}
      related={[
        "how-long-tax-preparers-keep-client-files",
        "client-fails-identity-questions-form-8879",
        "itin-agent-passport-copies",
        "shred-client-files-and-wipe-computers",
      ]}
      next={{ title: "See how your office handles the rest of its client files" }}
      sections={[
        {
          title: "When to look, write it down or keep a copy",
          body: (
            <>
              <P>
                More than one row can apply to the same client. If any row calls for a copy, keep that copy, and use the
                longest time that applies. The sources for each row are in the sections below.
              </P>
              <Table
                caption="What to do with client ID in each situation, and when to delete a copy"
                head={["Situation", "What to do", "Keep a copy?", "Storage and delete date"]}
                body={[
                  [
                    "New client, any state",
                    "The IRS says you should ask for two forms of ID, and that seeing Social Security cards helps avoid wrong numbers.",
                    "IRS Publication 1345 doesn't ask for one.",
                    "Keep your ID record with the signed Form 8879. That's our suggestion.",
                  ],
                  [
                    "Client signs Form 8879 electronically in front of you",
                    "Inspect a government photo ID, compare the photo, and record four details.",
                    "IRS Publication 1345 doesn't ask for one.",
                    "Keep the record with Form 8879, for at least as long as you must keep that form.",
                  ],
                  [
                    "Client signs Form 8879 electronically from somewhere else",
                    "Record the same four details. They must be checked against outside records, which signing software often does with identity questions.",
                    "Publication 1345 doesn't ask for one. It doesn't list a photo of a license as a replacement for that check.",
                    "Keep the signing record with Form 8879.",
                  ],
                  [
                    "Return claims certain credits or head of household",
                    "Ask your questions and write down the answers for Form 8867.",
                    "Yes, of any document the client gave you that you relied on.",
                    "Encrypted client folder. Keep for three years from the latest date that applies, then delete.",
                  ],
                  [
                    "New client with a California return you e-file",
                    "Review two pieces of ID: one with a photo, and one with the Social Security number.",
                    "Yes. The state's handbook says to.",
                    "Encrypted client folder. Keep for four years from the due date or filing date, whichever is later, then delete.",
                  ],
                  [
                    "New York personal income tax return",
                    "Enter details from the license or non-driver ID each year, for both spouses.",
                    "New York's page doesn't ask for one. If the client refuses, keep proof that you asked.",
                    "New York's page gives no time limit for that proof. We suggest keeping it as long as the return.",
                  ],
                  [
                    "Returning client",
                    "If you filed for them before and checked their ID then, the IRS doesn't make you check again when they sign electronically in person.",
                    "No new copy, unless a row above calls for one.",
                    "Delete old copies when their date passes.",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "What the IRS tells you to record",
          body: (
            <>
              <P>
                IRS Publication 1345 is the rulebook for offices that e-file individual returns. For someone you don&apos;t
                know, it says you “should ask” for “two forms of identification (photo IDs are preferable)” that show the
                person&apos;s name and current or recent address. <Cite s={G.irs1345} />
              </P>
              <P>
                It&apos;s firmer when a client signs Form 8879 electronically with you in the room. You “must inspect a valid
                government photo identification; compare photo to the taxpayer and record the name, social security number,
                address and date of birth.” It says inspect and record. It doesn&apos;t say copy.{" "}
                <Cite s={G.irs1345} />
              </P>
              <P>
                Your signing software must also record that the photo ID was checked. You can skip the in-person check only
                if you filed a return for this client in an earlier year and checked their ID that way.{" "}
                <Cite s={G.irs1345} />
              </P>
              <P>
                For a client signing electronically from somewhere else, you record the same four details, and they&apos;re
                compared with outside records such as a credit bureau&apos;s. If that check goes wrong, see{" "}
                <TextLink href="/blog/client-fails-identity-questions-form-8879">
                  what to do when a client fails the identity questions
                </TextLink>.
              </P>
              <P>
                You must keep Form 8879 for three years from the return&apos;s due date or the date the IRS received it, whichever
                is later. Publication 1345 doesn&apos;t give a separate time for your ID notes, so we suggest keeping them
                together. <Cite s={G.irs1345} />
              </P>
            </>
          ),
        },
        {
          title: "When a credit means you keep a copy",
          body: (
            <>
              <P>
                This applies to returns that claim head of household, the earned income credit, the child tax credit, the
                additional child tax credit, the credit for other dependents or the American opportunity credit. You fill in
                Form 8867 for those, and you must keep “a copy of any document that was provided by the taxpayer and on which
                the tax return preparer relied” to complete the form or its worksheets.{" "}
                <Cite s={S.dueDiligence}>26 CFR 1.6695-2(b)(4)</Cite> Form 8867 says the same on line 5.{" "}
                <Cite s={S.form8867} />
              </P>
              <P>
                That doesn&apos;t mean collecting a card for every child. The IRS says: “We don&apos;t require you to review a
                birth certificate or Social Security card to verify a child&apos;s age unless there&apos;s reason to doubt the
                information. If you use either of these to establish eligibility, keep a copy with your records.”{" "}
                <Cite s={S.irsDueDiligence} />
              </P>
              <P>
                Line 5 also asks you to list the documents you relied on. That gives you an easy test. If a document is on
                line 5, a copy belongs in the file.
              </P>
              <P>
                The sources don&apos;t draw a clear line for a card you only used to type a number correctly. If the card
                helped you decide that the person qualifies, list it and keep the copy. If you aren&apos;t sure, keep it and
                set a delete date.
              </P>
              <P>
                The three years run from the latest date that applies. For a return you sign and e-file, that&apos;s the due
                date without extensions or the day it was filed, whichever is later. <Cite s={S.form8867Help} />
              </P>
            </>
          ),
        },
        {
          title: "California and New York",
          body: (
            <>
              <H>California: keep a copy for a new client</H>
              <P>
                The Franchise Tax Board (FTB) runs California&apos;s e-file program. Its 2026 handbook says to review two
                pieces of ID for each new client. One has a photo, name and current address, such as a license or passport.
                The other has the same name and the Social Security number, such as the card or a pay stub. Then it says:
                “Retain a copy of this information in your files for four years from the due date of the tax return or four
                years from the date the tax return is filed, whichever is later.” <Cite s={S.caEfile2026}>Section 5.1</Cite>
              </P>
              <P>
                That line is in a list of ways you “can help prevent and detect fraud.” But the handbook also says you must
                comply with the publications that govern the program, and it names itself as one of them. It doesn&apos;t
                say whether written notes would count as “a copy of this information.” We suggest keeping the copy. If you want to do
                something else, ask the FTB or an attorney first. <Cite s={S.caEfile2026}>Sections 4.1 and 5.1</Cite>
              </P>
              <P>
                California also limits why a business may “scan or swipe” a California license or state ID in an electronic
                device, and what it may do with the information. The allowed reasons include a legal requirement to record
                or keep the information, and preventing fraud. Don&apos;t use those details for anything else, such as a
                mailing list. The law doesn&apos;t say whether a plain picture from an office scanner counts, or whether the
                FTB handbook is a legal requirement for this purpose. Ask an attorney if you scan licenses.{" "}
                <Cite s={S.caLicenseScan} />
              </P>
              <H>New York: enter the details, no copy asked for</H>
              <P>
                If you use software to prepare a New York personal income tax return, you must include details from the
                client&apos;s license or non-driver ID, and the spouse&apos;s. A license from any state works, even an expired
                one. You enter: <Cite s={S.nyLicense} />
              </P>
              <List
                items={[
                  "The ID number",
                  "The state that issued it",
                  "The issue date and the expiration date",
                  "The first three characters of the document number, for New York IDs only",
                ]}
              />
              <P>
                New York doesn&apos;t let tax software carry these details over, so you enter them again every year. New York&apos;s own advice to preparers is to “retain only what is essential,
                and protect what you retain.” We suggest asking to see the ID again. <Cite s={S.nyEfile} />
              </P>
              <P>
                If a client has no license or non-driver ID, you can say so in the software. If a client refuses, you may check the same
                box, but you “must keep documentation to prove you used due diligence to obtain the information and your client
                refused.” A dated note of when you asked and what they said is a simple way to do that.{" "}
                <Cite s={S.nyLicense} />
              </P>
              <H>Other states</H>
              <P>
                We read only these two states&apos; instructions for this guide. For any other state you file in, check the e-file
                handbook on its tax agency&apos;s site. Search it for “identification” and “license.”
              </P>
            </>
          ),
        },
        {
          title: "An ID record that replaces the photo",
          body: (
            <>
              <P>
                Fill this in while the client is in front of you. It leaves out the license number on purpose. If a state
                return needs that number, type it straight into the tax software. The full Social Security number isn&apos;t
                on it either, because it&apos;s already in the software. The IRS says to record the four details, but not where.
              </P>
              <CopyText title="ID check record" text={INTAKE} />
              <Example title="A made-up client, filled in">
                <P>
                  Client: Dana Example. Tax year: 2026. Checked by: Lee, on February 9, 2027, in person. Photo ID seen:
                  Oregon driver&apos;s license. Photo matches: yes. Second document: pay stub. Name and address match: no, the
                  license has an old address. The pay stub shows the current one. Social Security number checked against: the
                  card. Name, number, address and date of birth are in our tax software: yes. Copy kept: none. Reason: not
                  needed.
                </P>
                <P>
                  Dana files a federal and an Oregon return and claims none of the credits above. The office had already read Oregon&apos;s
                  instructions. This client and office are invented.
                </P>
              </Example>
              <H>What to tell clients who ask why</H>
              <P>
                Clients are right to ask. Change the last sentence if you already know you need a copy, such as for a new
                California client.
              </P>
              <CopyText title="Reply to clients" text={REPLY} />
              <P>
                If a client can&apos;t come in and you do need a copy, have them upload it to your secure portal.
                Here&apos;s <TextLink href="/blog/can-clients-email-tax-documents">why email isn&apos;t a good way to send it</TextLink>.
                If they text you a photo anyway,{" "}
                <TextLink href="/blog/client-texted-photo-of-w2">clear the extra copies from your phone</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "How to store the copies you keep",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers these copies like any other client record. It requires you to let only the
                people who need them open them, and to dispose of them securely. It also requires encryption. If that
                isn&apos;t feasible, your Qualified Individual (the person who runs your security plan) must review and
                approve another protection that works.{" "}
                <Cite s={G.ftcParts}>314.4(c)(1), (3) and (6)</Cite>
              </P>
              <List
                items={[
                  "Save each copy in one place: that client's encrypted folder. Don't leave another in email, on a phone or in the scanner's own folder.",
                  "Copy only the document you need. If you relied on one child's card, you don't need the whole family's.",
                  "Put the delete date in the file name, such as “ID copy, delete after 2031-04-15.”",
                  "Lock up paper copies, or scan them to the client folder and shred the paper.",
                ]}
              />
              <P>
                Fewer copies also means less to deal with after a break-in. California&apos;s breach notice law lists a name
                together with an unencrypted Social Security, driver&apos;s license or passport number as personal information.{" "}
                <Cite s={G.caBreachLaw} />
              </P>
              <H>Be careful with military and federal employee IDs</H>
              <P>
                A federal law restricts photographing or printing a likeness of ID cards that federal agencies issue to their
                officers and employees, unless regulations allow it. It doesn&apos;t mention tax offices or name military
                IDs, and California&apos;s handbook lists a military ID as one you can review. If you need a copy
                for your file, the simple way around the question is to ask for a state license or passport instead.{" "}
                <Cite s={S.federalBadges} />
              </P>
              <P>
                Passports sent with an ITIN application have their own steps. See{" "}
                <TextLink href="/blog/itin-agent-passport-copies">how ITIN agents store passport copies</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What to do with the scans you already have",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Find them",
                    body: (
                      <p>
                        Look in client folders, your tax software&apos;s document storage, the portal, email attachments, the
                        scanner&apos;s save folder, phones and paper files.
                      </p>
                    ),
                  },
                  {
                    title: "Ask why you have each one",
                    body: (
                      <p>
                        Did you rely on it for Form 8867? Is it for a client who was new to you and had a California return? Does another
                        state or a written policy of yours call for it? If so, keep it and work out its date.
                      </p>
                    ),
                  },
                  {
                    title: "Set aside anything tied to a dispute",
                    body: (
                      <p>
                        If a client&apos;s return is being examined, or there&apos;s a complaint or lawsuit, don&apos;t delete
                        their files until an attorney says you can.
                      </p>
                    ),
                  },
                  {
                    title: "Delete the ones with no reason",
                    body: (
                      <p>
                        Before you delete a scan, fill in an ID record from it if you don&apos;t have one. Write the date you&apos;re
                        doing it, say it came from a scan, and leave the photo match line blank. The FTC rule&apos;s outer limit is two years after you last used the
                        information to serve the client, unless the law or a legitimate business need calls for keeping it. We
                        suggest not waiting when there&apos;s no reason at all.{" "}
                        <Cite s={G.ftcParts}>314.4(c)(6)</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Pick a day each year to do it again",
                    body: (
                      <p>
                        We suggest early May. Delete every copy whose date has passed, empty the recycle bin, and note
                        the day you did it. Copies in backups go when the old backups are replaced. For paper and old drives, see{" "}
                        <TextLink href="/blog/shred-client-files-and-wipe-computers">how to shred files and wipe computers</TextLink>.
                      </p>
                    ),
                  },
                ]}
              />
              <H>Working out the date</H>
              <P>
                These are made-up returns for tax year 2026, signed and e-filed by the preparer. The normal due date is April
                15, 2027.
              </P>
              <Table
                caption="Example delete dates for copies tied to a 2026 return"
                head={["Return filed on", "Copy relied on for a federal credit", "ID copy for a new California client"]}
                body={[
                  ["March 10, 2027", "Keep through April 15, 2030", "Keep through April 15, 2031"],
                  ["October 1, 2027, on extension", "Keep through October 1, 2030", "Keep through October 1, 2031"],
                ]}
              />
              <P>
                If one copy serves both purposes, use the later date. The rest of the file has its own dates, covered in{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">how long to keep client files</TextLink>.
              </P>
              <P>
                Then write your choice into your security plan: when you copy an ID, where the copy goes, and who deletes it.
                If you don&apos;t have a plan yet, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is, and who needs one</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

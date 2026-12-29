import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "hide-efin-ptin-on-client-copy";
export const metadata = guideMetadata(SLUG);

const S = {
  returnCopies: { label: "26 CFR 1.6107-1", href: "https://www.ecfr.gov/current/title-26/section-1.6107-1" },
  filedNumber: { label: "26 CFR 1.6109-2", href: "https://www.ecfr.gov/current/title-26/section-1.6109-2" },
  penaltyManual: { label: "the IRS manual, 20.1.6.5.3", href: "https://www.irs.gov/irm/part20/irm_20-001-006" },
  form8879: { label: "Form 8879 and its instructions", href: "https://www.irs.gov/pub/irs-pdf/f8879.pdf" },
  irs4163: { label: "IRS Publication 4163", href: "https://www.irs.gov/pub/irs-pdf/p4163.pdf" },
  form1040: { label: "Form 1040", href: "https://www.irs.gov/pub/irs-pdf/f1040.pdf" },
  monitor: {
    label: "the IRS page on monitoring your EFIN",
    href: "https://www.irs.gov/tax-professionals/how-to-maintain-monitor-and-protect-your-efin",
  },
  ca8879: { label: "California Form FTB 8879", href: "https://www.ftb.ca.gov/forms/2025/2025-8879.pdf" },
  drake: { label: "Drake's help page", href: "https://kb.drakesoftware.com/KB/Drake-Tax/14034.htm" },
  ultratax: {
    label: "Thomson Reuters' help page",
    href: "https://www.thomsonreuters.com/en-us/help/ultratax-cs/miscellaneous/mask-confidential-information-tax-returns.html",
  },
  proseries: {
    label: "Intuit's ProSeries help page",
    href: "https://accountants.intuit.com/support/en-us/help-article/data-privacy/masking-unmasking-sensitive-data-proseries/L8gAJCOqo_US_en_US",
  },
  lacerte: {
    label: "Intuit's Lacerte help page",
    href: "https://accountants.intuit.com/support/en-us/help-article/data-privacy/masking-client-social-security-number-lacerte/L8TKfq5vC_US_en_US",
  },
  proconnect: {
    label: "Intuit's ProConnect Tax help page",
    href: "https://accountants.intuit.com/support/en-us/help-article/print-file/print-return-proconnect-tax/L2XKsTdoI_US_en_US",
  },
  taxslayerPtin: {
    label: "TaxSlayer Pro's page on the PTIN",
    href: "https://support.taxslayerpro.com/hc/en-us/articles/8520777646362-Can-I-mask-the-PTIN-on-a-tax-return",
  },
  taxslayerMask: {
    label: "its page on masked printing",
    href: "https://support.taxslayerpro.com/hc/en-us/articles/5367014920858-Desktop-Hiding-the-SSN-With-the-Masked-Print-Option",
  },
} as const satisfies Record<string, Source>;

const OFFICE_NOTE = `HOW WE HANDLE OUR EFIN AND PTIN ON CLIENT COPIES

What we keep: the completed, signed Form 8879, with nothing covered.
What we file: the return with every number showing, on paper or by e-file.

Client's copy of the return, given to them by the time they sign: PTIN hidden with [software setting, or our own steps].
Client's copy of Form 8879, when they ask for it: EFIN and PIN in Part III hidden, and the Submission ID at the top hidden. We do this on a copy.

Never hidden: any page the client has to sign, mail or pay with.

Before a hidden copy goes out, [name] checks every page for our EFIN and PTIN.
Every week in filing season, [name] compares the IRS's EFIN count with our own.

Written by: [name]
Date: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          You can leave your PTIN off the client&apos;s copy of the return. A federal rule says so. No IRS page we read says
          whether you can hide your EFIN on the client&apos;s copy of Form 8879. Whatever you hand out, keep the signed form
          and file the return with every number showing.
        </>
      }
      lead={
        <>
          For preparers who don&apos;t want their IRS numbers sitting in every client&apos;s email. Below is what six tax
          programs can hide, and how to do it by hand if yours can&apos;t.
        </>
      }
      sources={[
        S.returnCopies,
        S.filedNumber,
        S.penaltyManual,
        S.form8879,
        S.form1040,
        G.irs1345,
        S.irs4163,
        G.irs3112,
        G.irs4557,
        S.monitor,
        S.ca8879,
        S.drake,
        S.ultratax,
        S.proseries,
        S.lacerte,
        S.proconnect,
        S.taxslayerPtin,
        S.taxslayerMask,
      ]}
      read="December 27, 2026"
      related={[
        "efin-shows-too-many-returns",
        "email-asking-for-efin-letter",
        "password-protect-tax-return-pdf",
        "how-long-tax-preparers-keep-client-files",
      ]}
      next={{ title: "See what else protects your office's numbers" }}
      sections={[
        {
          title: "Which paper shows which number",
          body: (
            <>
              <P>
                Your PTIN identifies you as a preparer. Your EFIN is the six-digit number your firm uses to e-file. They
                appear on different papers, and each paper has its own answer.
              </P>
              <Table
                caption="Your numbers on each paper, and whether you can hide them"
                head={["Paper", "Your numbers on it", "Can you hide them?"]}
                body={[
                  [
                    "The return you file",
                    <>
                      Your PTIN, and your firm&apos;s EIN if you work for or with a firm. <Cite s={S.filedNumber} />
                    </>,
                    "No. The filed return must include them.",
                  ],
                  [
                    "The client's copy of the return",
                    <>
                      The same two, in the Paid Preparer box. Form 1040 has no box for an EFIN. <Cite s={S.form1040} />
                    </>,
                    "Yes for your PTIN. See the next section for the firm's EIN.",
                  ],
                  [
                    "The signed Form 8879 you keep",
                    <>
                      Your EFIN and your five-digit PIN, in Part III. Part III is only used with the Practitioner PIN
                      method. Your EFIN may also be inside the number at the top. <Cite s={S.form8879} />
                    </>,
                    "No. Keep the completed form whole.",
                  ],
                  [
                    "The client's copy of Form 8879",
                    "The same as the one you keep.",
                    "The IRS pages we read don't say. We suggest hiding them on a copy, never on the original.",
                  ],
                ]}
              />
              <P>
                State forms can show the EFIN too. California&apos;s version of Form 8879 asks for the same EFIN and PIN.{" "}
                <Cite s={S.ca8879} />
              </P>
            </>
          ),
        },
        {
          title: "What the rules say",
          body: (
            <>
              <H>Your PTIN on the client&apos;s return</H>
              <P>
                You must give the client a complete copy of the return, no later than when you ask them to sign it. The same rule then makes an exception: “The copy,
                however, need not contain the identification number of the paid tax return preparer.”{" "}
                <Cite s={S.returnCopies}>26 CFR 1.6107-1(a)</Cite>
              </P>
              <P>
                The IRS&apos;s own manual on preparer penalties agrees: “A tax return preparer is not required to affix an
                identification number to the taxpayer&apos;s copy of the return.” <Cite s={S.penaltyManual} />
              </P>
              <H>Your firm&apos;s EIN</H>
              <P>
                That exception doesn&apos;t name the firm&apos;s EIN. An IRS handbook on e-filing business returns does. Its part
                on corporate returns says paid preparers “do not have to disclose their SSN or EIN on the copies they supply to
                taxpayers.” Its part on Form 8879 says much the same about the firm that e-files. <Cite s={S.irs4163} />
              </P>
              <P>
                We didn&apos;t find that for individual returns. We suggest leaving the EIN showing on those, or asking an attorney
                first.
              </P>
              <H>Your EFIN on Form 8879</H>
              <P>
                The IRS tells you to “provide the taxpayer with a copy of the signed Form 8879 for his or her records upon
                request.” It doesn&apos;t say the copy must show your EFIN, and it doesn&apos;t say you may cover it.{" "}
                <Cite s={S.form8879} />
              </P>
              <P>
                The IRS also says you “must protect” your EFIN “from unauthorized use and never share” it. That passage is
                about renting out an EFIN, selling it or letting others use it. It doesn&apos;t mention client copies. <Cite s={G.irs3112} />
              </P>
              <P>
                So hiding the EFIN on a copy is our suggestion, not an IRS rule. If a client or their lawyer insists on an
                uncovered copy, ask an attorney before you refuse.
              </P>
            </>
          ),
        },
        {
          title: "The second place your EFIN shows",
          body: (
            <>
              <P>
                Form 8879 has a box at the top for the Submission ID. This is the 20-digit tracking number for the e-filed
                return, and it starts with an EFIN. Compare the first six digits with yours. The IRS gives the format as “EFIN + ccyyddd + 7-digit alphanumeric
                sequence number.” The middle part is the year and the day of the year.{" "}
                <Cite s={G.irs1345}>Publication 1345, glossary</Cite>
              </P>
              <Example title="A made-up number">
                <P>
                  An invented office has the EFIN 123456. It e-files a return on February 14, 2027, the 45th day of the year.
                  The Submission ID could be 12345620270450a1b2c3.
                </P>
                <P>
                  The office covers its EFIN in Part III and sends the copy. The first six digits at the top of the page still
                  give it away.
                </P>
              </Example>
              <P>
                The box may be empty on your forms. You can keep the IRS&apos;s acknowledgment with the form instead of writing
                the number on it. Look for the number on filing confirmations too, including Form 9325. The IRS says you
                aren&apos;t required to give clients the Submission ID. If they ask, you must tell them the date the IRS accepted
                the return. <Cite s={G.irs1345} />
              </P>
            </>
          ),
        },
        {
          title: "What each tax program can hide",
          body: (
            <>
              <P>
                This table repeats what each maker&apos;s own help page said on December 27, 2026. We didn&apos;t test the
                programs. “Not mentioned” means the page is silent, so ask the maker.
              </P>
              <Table
                caption="What six tax programs can hide on client copies, from their makers' help pages"
                head={["Program", "PTIN", "EFIN", "What else to know"]}
                body={[
                  [
                    "Drake Tax",
                    "Yes",
                    "Yes",
                    <>
                      Go to Setup, Options, then the Calculation &amp; View/Print tab. Tick “Mask SSN, EFIN, PTIN on Client and
                      Preparer Sets.” It works when you print at least two forms from one of those sets. EINs aren&apos;t
                      hidden. <Cite s={S.drake} />
                    </>,
                  ],
                  [
                    "UltraTax CS",
                    "Yes, on by default",
                    "Not mentioned",
                    <>
                      Go to Setup, Office Configuration, then the Print Options tab. There&apos;s one checkbox for “SSNs/PTINs”
                      and another for EINs. When you print, check that “Client copy with field masking” is chosen.
                      Hidden Social Security numbers and EINs still show the last four digits. The page doesn&apos;t say how a
                      hidden PTIN looks.{" "}
                      <Cite s={S.ultratax} />
                    </>,
                  ],
                  [
                    "ProSeries Professional",
                    "Not mentioned",
                    "Not mentioned",
                    <>
                      The Mask Sensitive Data box covers Social Security numbers, EINs, birth dates and bank details. It adds a
                      “DO NOT MAIL - Data Masked” watermark you can&apos;t remove. ProSeries Basic can&apos;t hide anything on
                      printed returns. <Cite s={S.proseries} />
                    </>,
                  ],
                  [
                    "Lacerte",
                    "Not mentioned",
                    "Not mentioned",
                    <>
                      The page covers Social Security numbers only. Hidden copies get a “DO NOT MAIL” watermark by default.{" "}
                      <Cite s={S.lacerte} />
                    </>,
                  ],
                  [
                    "ProConnect Tax",
                    "Not mentioned",
                    "Not mentioned",
                    <>
                      The print option covers Social Security numbers only, and adds a “Do not file” watermark.{" "}
                      <Cite s={S.proconnect} />
                    </>,
                  ],
                  [
                    "TaxSlayer Pro",
                    "No",
                    "Not mentioned",
                    <>
                      The maker says the PTIN can&apos;t be masked on the printed return because the IRS requires it there. The
                      masked print option covers Social Security numbers and EINs, and replaces the first five digits with Xs.{" "}
                      <Cite s={[S.taxslayerPtin, S.taxslayerMask]} />
                    </>,
                  ],
                ]}
              />
              <P>
                We couldn&apos;t open CCH&apos;s help pages, so CCH isn&apos;t in the table. In a short search we didn&apos;t find a
                maker&apos;s page on hiding these numbers in ATX, TaxWise or TaxAct.
              </P>
              <P>
                These settings can also hide the client&apos;s own numbers. The rule says the client&apos;s copy must include
                everything sent to the IRS, and its exception names only the preparer&apos;s number. It doesn&apos;t say whether a
                copy with the client&apos;s numbers hidden is enough. We suggest you also offer a copy that shows them.{" "}
                <Cite s={S.returnCopies}>26 CFR 1.6107-1(a)(2)</Cite>
              </P>
              <P>
                Whatever you use, print one client copy and look at it before you rely on the setting. Check Form 8879, the
                state forms and the filing confirmation as well as the return.
              </P>
            </>
          ),
        },
        {
          title: "If your program can't hide it",
          body: (
            <Numbered
              items={[
                {
                  title: "Keep the signed form whole",
                  body: (
                    <p>
                      Put the completed, signed Form 8879 in the client&apos;s file and leave it alone. The IRS wants it kept for
                      three years from the return&apos;s due date or the date the IRS received it, whichever is later. An
                      electronically signed form has to be locked against changes.{" "}
                      <Cite s={[S.form8879, G.irs1345]} />
                    </p>
                  ),
                },
                {
                  title: "Make a separate copy for the client",
                  body: (
                    <p>
                      Give it a different file name, such as “Client copy, numbers hidden,” so nobody files it by mistake. Make the
                      copy of the return before you ask the client to sign, because it&apos;s due to them by then.
                    </p>
                  ),
                },
                {
                  title: "Hide the numbers on that copy",
                  body: (
                    <>
                      <p>
                        On the return, hide the PTIN in the Paid Preparer box. On Form 8879, hide the EFIN and PIN in Part III and
                        the Submission ID at the top. Do the same on state forms.
                      </p>
                      <p>
                        In a PDF program, use a tool made for redaction, which means removing the text for good. A drawing or
                        highlighting tool may only lay a black box on top.
                      </p>
                      <p>
                        Without a redaction tool, print the page, tape blank paper over the numbers, and scan or photocopy it. The new
                        copy never had the numbers in it.
                      </p>
                    </>
                  ),
                },
                {
                  title: "Check it, then send it",
                  body: (
                    <p>
                      Use the check below. Then send it the safe way you send any return. A copy with your numbers hidden may still
                      show the client&apos;s Social Security number.{" "}
                      <TextLink href="/blog/password-protect-tax-return-pdf">Is a password on the PDF enough?</TextLink>
                    </p>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Check that the number is really gone",
          body: (
            <>
              <P>
                A black box in a PDF can sit on top of text that is still there. This check takes about two minutes, by our
                estimate. Do it on the exact file you plan to send.
              </P>
              <List
                items={[
                  "Close the file and open it again. Search for your EFIN, then your PTIN. Press Ctrl and F on Windows, or Command and F on a Mac. Finding nothing isn't proof, because a form can store the digits with spaces between them.",
                  "Drag your mouse across the black box and copy. Paste into a blank note. If the number appears, it's still in the file.",
                  "Click on the box. If you can move it or delete it, so can the client.",
                  "Look at the top of Form 8879 for the Submission ID, and at the last pages for a filing confirmation.",
                ]}
              />
              <P>
                Search can&apos;t read a scanned picture, so look at every page of a scan yourself. If you used a marker on paper,
                hold it up to the light. Then give the client a photocopy, not the marked page.
              </P>
            </>
          ),
        },
        {
          title: "Pages you should leave alone",
          body: (
            <>
              <List
                items={[
                  <>
                    <strong className="text-white">A return the client will mail.</strong> The filed return needs your PTIN. If
                    you give the client a paper return to send in, give them two sets: one to file, with everything showing, and one to keep.
                  </>,
                  <>
                    <strong className="text-white">Payment vouchers and extension forms.</strong> Drake says certain ones can&apos;t be
                    printed with hiding turned on, because a payment or form without the client&apos;s Social Security number
                    wouldn&apos;t be processed. <Cite s={S.drake} />
                  </>,
                  <>
                    <strong className="text-white">The Form 8879 you send for signature.</strong> This is the form you have to keep
                    complete. The instructions don&apos;t say whether Part III can stay blank until the client has signed. Ask your
                    software company what your program does, and what its e-signature service sends the client afterward.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "What protects you either way",
          body: (
            <>
              <P>
                Hiding the numbers from now on doesn&apos;t change the copies you&apos;ve already given out. The IRS says to check
                the number of returns filed under your EFIN and PTIN every week. That will help you notice if someone uses them.{" "}
                <Cite s={G.irs4557}>Publication 4557, pages 4, 8 and 9</Cite>{" "}
                Here&apos;s{" "}
                <TextLink href="/blog/efin-shows-too-many-returns">how to compare the counts, and when to call the IRS</TextLink>.
              </P>
              <P>
                Thieves also ask for the numbers directly. The IRS describes criminals who steal EFINs and e-Services passwords
                by posing as the IRS. <Src s={S.monitor}>Read the IRS warning</Src>, and see{" "}
                <TextLink href="/blog/email-asking-for-efin-letter">how to check an email that asks for your EFIN letter</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "A note to keep with your security plan",
          body: (
            <>
              <P>
                No rule we read asks for this note. It helps everyone in the office do the same thing. You can keep it with your
                written security plan. <TextLink href="/blog/what-is-a-wisp">What that plan is, and who needs one</TextLink>.
              </P>
              <CopyText title="Office note on client copies" text={OFFICE_NOTE} />
            </>
          ),
        },
      ]}
    />
  );
}

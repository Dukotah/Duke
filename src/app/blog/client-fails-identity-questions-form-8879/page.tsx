import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "client-fails-identity-questions-form-8879";
export const metadata = guideMetadata(SLUG);

const S = {
  form8879: { label: "Form 8879", href: "https://www.irs.gov/pub/irs-pdf/f8879.pdf" },
  signatureFaq: {
    label: "the IRS questions and answers on e-signatures",
    href: "https://www.irs.gov/tax-professionals/e-file-providers-partners/frequently-asked-questions-for-irs-efile-signature-authorization",
  },
  caEfile2026: { label: "FTB Publication 1345 for 2026", href: "https://www.ftb.ca.gov/forms/2026/2026-1345.pdf" },
} as const satisfies Record<string, Source>;

const MESSAGE = `Subject: We need a pen signature from you

Hi [client first name],

The identity questions didn't go through, so the IRS rules don't let us use your electronic signature this time. We need your signature in pen instead.

1. Sign in to your [portal name] account the way you usually do. Open the form and the copy of your tax return.
2. Read the return and compare its amounts with the form. Call us if anything looks wrong.
3. Print the form. Check one of the two boxes about your PIN, then sign and date it in pen. Please don't type your name or add a picture of your signature.
4. Scan the whole signed page and upload it to [portal name]. You can also bring it in or mail it to [office address].

If you're filing a joint return, each of you needs to check a PIN box, sign and date the form.

No printer? Call us and we'll mail you a copy, or you can come in and sign here.

We can't send your return to the IRS until we have the signed form.

If you have any doubt that this message is from us, call the office number you already have.

[Your name]`;

const NOTE = `FORM 8879 SIGNING RECORD

Client: [name or client number]
Tax year: [year]
Person signing: [taxpayer or spouse. Use one record for each]

How they signed (keep one)
[ ] Electronically, away from the office
[ ] Electronically, in the office with us
[ ] In pen

If the identity questions failed
Date: [date]
What the software showed: [for example, locked after three attempts]

How we confirmed who they are: [what you checked]
Checked by: [name]    Date: [date]

Signed form received: [date], by [portal, mail, fax, email or in person]
Return sent to the IRS: [date and time, after the form came in]
Submission ID on the form, or acknowledgment filed with it: [yes or no]
Signed form saved in: [folder]
Signing record saved in: [folder, or "none, pen signature"]
Keep until: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          After three failed attempts, get the client&apos;s signature in pen on Form 8879. They can hand it to you, mail it,
          fax it, email it or upload it. Don&apos;t send the return to the IRS until you have the signed form.
        </>
      }
      lead={
        <>
          For tax preparers with a client locked out of electronic signing on an individual return. There&apos;s a message to
          send the client, and a chart of what to save for each way of signing.
        </>
      }
      sources={[G.irs1345, S.form8879, S.signatureFaq, G.ftcParts, S.caEfile2026]}
      read="December 27, 2026"
      related={[
        "keep-copies-of-client-id",
        "how-long-tax-preparers-keep-client-files",
        "can-clients-email-tax-documents",
        "password-protect-tax-return-pdf",
      ]}
      next={{ title: "Check how your office handles client files" }}
      sections={[
        {
          title: "What to do now",
          body: (
            <>
              <P>
                The IRS handbook for e-file offices, Publication 1345, says: “If the taxpayer fails the knowledge-based
                authentication questions after three attempts, then the ERO must obtain a handwritten signature on Form 8878 or
                8879.” The ERO is the office that e-files the return. Form 8878 is the similar form for some extensions.{" "}
                <Cite s={G.irs1345}>Publication 1345, “Identity Verification Failure”</Cite>
              </P>
              <Numbered
                items={[
                  {
                    title: "Stop the electronic request",
                    body: (
                      <p>
                        Signing software has to shut off the check after three attempts. The IRS also says taxpayers who can&apos;t
                        complete it “cannot use e-signature.” It doesn&apos;t mention starting over with a new request, so we
                        wouldn&apos;t send one to get three more tries. <Cite s={[G.irs1345, S.signatureFaq]} />
                      </p>
                    ),
                  },
                  {
                    title: "Make sure you're dealing with your client",
                    body: (
                      <p>
                        The questions can come from a credit report, and a real client can miss them. Someone pretending to be
                        your client can miss them too. Call the client on a number you already had. If you don&apos;t know the
                        person, the IRS says you should ask for two forms of ID, preferably with photos. Form 8879 also tells
                        you to confirm who the taxpayer is. <Cite s={[G.irs1345, S.form8879]} />
                      </p>
                    ),
                  },
                  {
                    title: "Send the form for a pen signature",
                    body: (
                      <p>
                        Fill in the names, amounts and your office name first, and give the client the return to read. The client
                        has to compare the amounts, check a PIN box, then sign and date the form. <Cite s={[G.irs1345, S.form8879]} />
                      </p>
                    ),
                  },
                  {
                    title: "Check it when it comes back",
                    body: (
                      <p>
                        Look for a signature, a date and a checked PIN box for each person. Make sure you can read the whole page.
                        If you file with the Practitioner PIN method, complete Part III, the section for your office.{" "}
                        <Cite s={S.form8879} />
                      </p>
                    ),
                  },
                  {
                    title: "E-file the return, then finish the record",
                    body: (
                      <p>
                        After you file, write the Submission ID on the form, or keep the IRS acknowledgment that shows it with
                        the form. <Cite s={G.irs1345} />
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "A message to send the client",
          body: (
            <>
              <P>
                Send this after you&apos;ve talked to the client and know it&apos;s them. Put the form and a copy of the return in your
                client portal, and send the message separately. The form shows a Social Security number and
                income, so don&apos;t attach it to ordinary email.
              </P>
              <CopyText title="Message asking for a pen signature" text={MESSAGE} />
            </>
          ),
        },
        {
          title: "Can the client send the signed form back by email?",
          body: (
            <>
              <P>
                The IRS allows it. It lists hand delivery, U.S. mail, private delivery, fax, email and an Internet website. A
                form signed in pen and sent back in one of those ways doesn&apos;t count as a remote electronic signature, so the
                identity questions don&apos;t apply. <Cite s={G.irs1345} />
              </P>
              <P>
                The FTC&apos;s security rule for tax offices still applies to what you send and what you keep. It says to encrypt
                client information in both cases, which means scrambling it so others can&apos;t read it. <Cite s={G.ftcParts}>314.4(c)(3)</Cite>{" "}
                For the signed form, we suggest a portal upload or paper.{" "}
                <TextLink href="/blog/can-clients-email-tax-documents">More on clients and email</TextLink>.
              </P>
              <P>What the client does before sending it makes the difference:</P>
              <Table
                caption="Which signatures count as pen and which count as electronic"
                head={["What the client did", "What it is", "Can you use it after a failed check?"]}
                body={[
                  ["Printed the form, signed in pen, then scanned it", "A handwritten signature", "Yes"],
                  ["Typed their name on the PDF", "An electronic signature", "No"],
                  ["Added a saved picture of their signature to the PDF", "An electronic signature", "No"],
                  ["Signed on a screen or signature pad with a stylus", "An electronic signature", "No"],
                ]}
              />
              <P>
                The last three are on the IRS list of electronic signature methods. <Cite s={G.irs1345} />{" "}
                The IRS doesn&apos;t say whether a phone photo of the signed page is good enough. We suggest asking for a scan, or
                the paper itself if any part is hard to read.
              </P>
            </>
          ),
        },
        {
          title: "Three ways to sign, and what to save for each",
          body: (
            <>
              <Table
                caption="Signing Form 8879 remotely, in person and in pen, with the records to keep"
                head={["", "Electronic, client is elsewhere", "Electronic, client is with you", "Pen on paper"]}
                body={[
                  [
                    "Identity check",
                    "Record name, Social Security number, address and date of birth. They're checked against outside records, often with identity questions.",
                    "Look at a valid government photo ID, compare the photo, and record the same four details. The outside records check is optional.",
                    "No identity questions. Confirm who the client is. For someone you don't know, the IRS says you should ask for two forms of ID.",
                  ],
                  [
                    "Returning client",
                    "Check again every time they sign.",
                    "You can skip the check if you filed for them in an earlier year and checked their identity this way.",
                    "The IRS sets no separate rule.",
                  ],
                  [
                    "Signed form",
                    "Digital image of the signed form",
                    "Digital image of the signed form",
                    "The paper, or a complete and readable scan",
                  ],
                  [
                    "Date",
                    "Date and time of signing, from the software",
                    "Date and time of signing, from the software",
                    "The date the client wrote. We suggest noting the day you got it.",
                  ],
                  [
                    "Proof of the identity check",
                    "The passed result",
                    "Confirmation that you checked the photo ID. For a returning client, we suggest noting the year you checked it.",
                    "None listed. We suggest a short note of what you checked.",
                  ],
                  [
                    "Computer details",
                    "The client's IP address (the number that identifies an internet connection) and the username they signed in with",
                    "Not required",
                    "Not required",
                  ],
                  [
                    "How they signed",
                    "The method, such as a typed name, or a log of the signing",
                    "The method, such as a signature pad, or a log of the signing",
                    "The ink signature shows it",
                  ],
                  [
                    "Where to store it",
                    "A locked file that can't be changed, in storage with limited access and a way to search",
                    "The same",
                    "A locked cabinet for paper. Limited-access, encrypted storage for a scan.",
                  ],
                ]}
              />
              <P>
                The IRS items are in Publication 1345, and in its questions and answers on e-signatures. The locked cabinet is our
                suggestion. Encrypting stored scans comes from the FTC rule.{" "}
                <Cite s={[G.irs1345, S.signatureFaq, G.ftcParts]} />
              </P>
              <P>
                In every column, also keep the Submission ID or the acknowledgment that shows it. You need the signed form before
                you send the return. <Cite s={G.irs1345} />
              </P>
            </>
          ),
        },
        {
          title: "Common sticking points",
          body: (
            <Named
              items={[
                {
                  name: "The client offers to come in and sign on your tablet",
                  body: (
                    <>
                      Have them sign paper while they&apos;re there. Signing on a tablet counts as an electronic signature, and
                      the IRS gives no exception for a client who fails the questions and then comes in. It doesn&apos;t discuss this
                      case directly, so this is our reading. <Cite s={[G.irs1345, S.signatureFaq]} />
                    </>
                  ),
                },
                {
                  name: "You've known the client for 10 years",
                  body: (
                    <>
                      That only helps when they sign electronically with you present. You must also have filed for them in an
                      earlier year and checked their identity that way. A returning client who signs from home gets checked each
                      time. <Cite s={[G.irs1345, S.signatureFaq]} />
                    </>
                  ),
                },
                {
                  name: "One spouse passed and the other failed",
                  body: (
                    <>
                      The software must check each spouse separately. The one who failed needs to sign in pen. The IRS doesn&apos;t
                      say whether you can pair that with the other spouse&apos;s electronic signature. Having both sign one paper
                      form avoids the question. <Cite s={G.irs1345} />
                    </>
                  ),
                },
                {
                  name: "The client wants to enter their own PIN",
                  body: (
                    <>
                      Form 8879 isn&apos;t needed when the client enters their own PIN in the return and you aren&apos;t using the
                      Practitioner PIN method. They&apos;ll need last year&apos;s adjusted gross income or PIN, and your software
                      has to allow it. The IRS doesn&apos;t say whether you can switch to this after a failed check. Pen is the
                      route it names. <Cite s={[S.form8879, G.irs1345]} />
                    </>
                  ),
                },
                {
                  name: "There's a California return too",
                  body: (
                    <>
                      California has its own form, FTB 8879, and says the federal and state forms are “NOT interchangeable.” If you
                      use FTB 8879 for this client, we suggest sending both for a pen signature at the same time. <Cite s={S.caEfile2026} />
                    </>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Can you use DocuSign or a similar tool?",
          body: (
            <>
              <P>
                “No specific technology is required,” the IRS handbook says. It doesn&apos;t name approved brands. It lists what
                the software must do. A plain signature request that only proves someone opened an email doesn&apos;t cover that list.{" "}
                <Cite s={G.irs1345} />
              </P>
              <P>Ask the company these questions about the exact plan you pay for, and save the answers:</P>
              <List
                items={[
                  "Does it check each signer's identity against outside records for Form 8879, and is that turned on for our account?",
                  "Does it stop after three failed attempts?",
                  "Does it check each spouse separately?",
                  "Does our record show the date and time, IP address, username, passed identity result and signing method?",
                  "If a client signs in our office, can it record that we checked a photo ID?",
                  "Is the form locked after signing?",
                  "Can we download and print the form and its signing record, and can we still get them if we cancel?",
                ]}
              />
              <P>
                If your tax software has signing built in, ask its support line the same questions. Then do one test and open the
                record it saves.
              </P>
            </>
          ),
        },
        {
          title: "How long to keep the form, and where",
          body: (
            <>
              <P>
                Keep Form 8879 for three years from the return&apos;s due date or the date the IRS received it, whichever is later.
                Don&apos;t send it to the IRS unless asked. The IRS sets the same period for the electronic signing record, and you must hand
                it over if asked. California&apos;s form has a longer period, four years from the due date or filing date, whichever is
                later. <Cite s={[G.irs1345, S.signatureFaq, S.caEfile2026]} />{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How long to keep other client files</TextLink>.
              </P>
              <P>
                Save the signed form and the signing record in the same client folder, one folder for each tax year. Don&apos;t
                leave the only copy in the signing tool or your inbox. Name the folder in your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>, and list who can open it.
              </P>
              <P>
                The IRS doesn&apos;t list a failed result among the records to keep. We suggest a short note anyway, so the file
                explains why this client signed on paper.
              </P>
              <CopyText title="Form 8879 signing record" text={NOTE} />
              <Example title="A filled-in record for a made-up client">
                <P>This client and office are invented.</P>
                <List
                  items={[
                    "Client: number 0142, tax year 2026. Person signing: taxpayer.",
                    "How they signed: in pen.",
                    "Identity questions failed: March 3, 2027. The software locked after three attempts.",
                    "How we confirmed who they are: called the number in last year's file. The client confirmed the request and came in with a driver's license. Checked by Dana, March 4, 2027.",
                    "Signed form received: March 4, 2027, in person.",
                    "Return sent to the IRS: March 4, 2027, 3:40 p.m. Acknowledgment filed with the form: yes.",
                    "Signed form saved in: Clients, 0142, 2026, Signatures. Signing record: none, pen signature.",
                    "Keep until: April 15, 2030, for the federal form. That's three years from the April 15, 2027 due date, which is later than the day the IRS received the return.",
                  ]}
                />
              </Example>
            </>
          ),
        },
      ]}
    />
  );
}

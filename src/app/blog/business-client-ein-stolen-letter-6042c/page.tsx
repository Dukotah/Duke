import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";

const SLUG = "business-client-ein-stolen-letter-6042c";
export const metadata = guideMetadata(SLUG);

const S = {
  letters: {
    label: "the IRS on Letters 5263C, 6042C and 6217C",
    href: "https://www.irs.gov/individuals/understanding-your-letter-5263c-6042c-or-6217c",
  },
  report: {
    label: "the IRS on reporting business identity theft",
    href: "https://www.irs.gov/newsroom/report-identity-theft-for-a-business",
  },
  businesses: {
    label: "the IRS identity theft page for businesses",
    href: "https://www.irs.gov/identity-theft-central/identity-theft-information-for-businesses",
  },
  notMine: {
    label: "the IRS on an EIN you didn't request",
    href: "https://www.irs.gov/identity-theft-fraud-scams/if-you-received-an-ein-you-didnt-request",
  },
  form14039b: { label: "Form 14039-B", href: "https://www.irs.gov/pub/irs-pdf/f14039b.pdf" },
  form8822b: { label: "Form 8822-B", href: "https://www.irs.gov/pub/irs-pdf/f8822b.pdf" },
  responsible: {
    label: "the IRS on responsible parties",
    href: "https://www.irs.gov/businesses/small-businesses-self-employed/responsible-parties-and-nominees",
  },
  addressNotice: {
    label: "the IRS on notice CP148A",
    href: "https://www.irs.gov/individuals/understanding-your-cp148a-notice",
  },
  transcript: {
    label: "the IRS on business transcripts",
    href: "https://www.irs.gov/businesses/get-a-business-tax-transcript",
  },
  einNotice: {
    label: "the IRS on notice CP575",
    href: "https://www.irs.gov/individuals/understanding-your-cp575-notice",
  },
  poaHelp: { label: "the Form 2848 instructions", href: "https://www.irs.gov/pub/irs-pdf/i2848.pdf" },
  pub4163: { label: "IRS Publication 4163", href: "https://www.irs.gov/pub/irs-pdf/p4163.pdf" },
  manualTheft: {
    label: "the IRS manual on business identity theft, 25.23.9",
    href: "https://www.irs.gov/irm/part25/irm_25-023-009r",
  },
  manualPhones: {
    label: "the IRS manual on business identity theft, 25.23.11",
    href: "https://www.irs.gov/irm/part25/irm_25-023-011r",
  },
  notices: {
    label: "the IRS on notices and letters",
    href: "https://www.irs.gov/individuals/understanding-your-irs-notice-or-letter",
  },
  closeEin: {
    label: "the IRS on an EIN you no longer need",
    href: "https://www.irs.gov/businesses/small-businesses-self-employed/if-you-no-longer-need-your-ein",
  },
} as const satisfies Record<string, Source>;

const MESSAGE = `Hi [first name],

The IRS sent Letter [number], dated [date], about [business name]. It asks questions about the business, and the reply is due by [date, 30 days after the letter's date].

You need to answer the questions, because they're about who owns and runs the business. Please don't guess. If you don't know something, tell me and we'll look it up.

I'm putting these in your portal to help:
- The IRS notice that gave the business its number, if we have it
- Your formation papers
- A list of the returns we filed for you, with dates

Please check that list. Tell me if you see a return you don't recognize, or if someone else files anything for you, such as a payroll company.

When it's ready, fax the reply to the number printed on the letter and keep the confirmation page. If you fax it, don't mail it too.

If you want to be sure this message is from us, call the office number you already have.

[Your name]`;

const SECTION_D = `We tried to e-file our 2026 Form 1120-S on March 9, 2027. It was rejected that day because a 2026 return had already been filed with our EIN.

We have not filed a 2026 Form 1120-S. On March 10 we asked both owners, our former accountant and our payroll company. None of them filed one. On March 11 we called the IRS e-Help Desk, and the reject could not be cleared.

We are mailing our own 2026 return on March 12, 2027. A copy of the reject notice is attached.`;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Start with the letter number. Letters 6042C and 5263C are answered by replying to the letter itself within 30 days of its
          date. Form 14039-B is for other signs of a stolen EIN, such as a business return rejected because one was already filed,
          or a notice about a return, W-2s or a bill that isn&apos;t the client&apos;s.
        </>
      }
      lead={
        <>
          For tax preparers helping a corporation, partnership, LLC, nonprofit, estate or trust. An EIN is the nine-digit tax number
          the IRS gives a business. If a personal return was rejected over a Social Security number, use{" "}
          <TextLink href="/blog/client-return-rejected-already-filed">our guide to rejected personal returns</TextLink>.
        </>
      }
      read="December 28, 2026"
      sources={Object.values(S)}
      related={[
        "client-return-rejected-already-filed",
        "did-client-identity-theft-come-from-my-office",
        "irs-identity-letter-client-5071c-4883c",
        "w2-email-scam-payroll-clients",
      ]}
      next={{ title: "When the reply is sent, check your own office" }}
      sections={[
        {
          title: "What to do first when the letter arrives",
          body: (
            <Numbered
              items={[
                {
                  title: "Get the whole letter and write down two things",
                  body: (
                    <p>
                      You need the letter number, usually in the right corner, and its date. The 30 days for a 6042C or 5263C run
                      from the date on the letter, even if it arrived late. <Cite s={S.letters} />
                    </p>
                  ),
                },
                {
                  title: "Check that it's real",
                  body: (
                    <p>
                      Type irs.gov into the browser yourself and search for the letter number. If it isn&apos;t there or looks
                      odd, call the IRS at 800-829-1040. <Cite s={S.notices} />
                    </p>
                  ),
                },
                {
                  title: "Ask who else files for the business",
                  body: (
                    <p>
                      It could be a co-owner, a former accountant or a payroll company. The IRS tells its own staff to ask about a
                      change of payroll company, because the old one may still file a return or W-2s. Ask too whether the business
                      has a second EIN. <Cite s={S.manualTheft}>IRM 25.23.9.4</Cite>
                    </p>
                  ),
                },
                {
                  title: "Find the matching row below",
                  body: <p>Send what that row calls for. Then set a reminder a week before the deadline.</p>,
                },
              ]}
            />
          ),
        },
        {
          title: "Which IRS form goes with which letter",
          body: (
            <>
              <P>
                Words in quotation marks are the IRS&apos;s own. The last column is our suggestion.
              </P>
              <Table
                caption="IRS letters and other signs of a stolen EIN: what to send, who must answer, and what a tax office can supply"
                head={["What the client got", "What to send", "Who answers", "What you can supply"]}
                body={[
                  [
                    "Letter 6042C",
                    <>
                      The letter&apos;s answers, “within 30 days from the date of the letter.” <Cite s={S.letters} />{" "}
                      The IRS sends it when it needs “information to validate the return.” <Cite s={S.businesses} />
                    </>,
                    <>
                      Someone who was or is “affiliated with the entity.” A person who isn&apos;t affiliated, or isn&apos;t the
                      responsible party (the person in charge of the business and its money), marks the statement “indicating no
                      affiliation,” gives their name and returns it. <Cite s={S.letters} />
                    </>,
                    "The return you filed, the date the IRS accepted it, and the EIN notice.",
                  ],
                  [
                    "Letter 5263C",
                    <>
                      The same: answers within 30 days. <Cite s={S.letters} />{" "}
                      This one is sent when the IRS needs “information to validate the entity,” meaning the business itself.{" "}
                      <Cite s={S.businesses} />
                    </>,
                    <>
                      The same as 6042C. <Cite s={S.letters} />
                    </>,
                    "Formation papers, the EIN notice, and the original EIN application if you have it.",
                  ],
                  [
                    "Letter 6217C",
                    <>
                      What it asks for, “in the timeframe provided on the letter.” If it says the information on file is wrong,
                      send Form 8822-B. <Cite s={S.letters} />
                    </>,
                    <>
                      For Form 8822-B, an owner, officer, general partner, LLC member manager or fiduciary, or a representative
                      who attaches a power of attorney. <Cite s={S.form8822b} />
                    </>,
                    "The current address and a filled-in Form 8822-B to sign.",
                  ],
                  [
                    "A reject saying a return for this EIN and period is already on file",
                    <>
                      Form 14039-B. <Cite s={S.report} />{" "}
                      The real return still has to be filed.
                    </>,
                    <>
                      A person with “legal authority to act for the entity.” <Cite s={S.form14039b} />
                    </>,
                    "The reject notice, the paper return, and your e-file record showing you sent it only once.",
                  ],
                  [
                    "A notice about a return, W-2s or a balance due that isn't theirs",
                    <>
                      Form 14039-B, attached to the back of the notice. <Cite s={[S.report, S.form14039b]} />
                    </>,
                    "The same as for a reject.",
                    "A list of what the business really filed and paid for that period.",
                  ],
                  [
                    "A notice for a business that doesn't exist, in your client's name",
                    <>
                      Form 14039-B with box 1 checked, after ruling out an innocent reason for the EIN.{" "}
                      <Cite s={[S.notMine, S.form14039b]} />{" "}
                      If what came is a 6042C or 5263C, answer that first: mark the statement “indicating no affiliation” and return
                      it within 30 days. <Cite s={S.letters} />
                    </>,
                    "The person named on the notice.",
                    "Whether any return you prepared for them used that EIN.",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "When to use Form 14039-B, and when not to",
          body: (
            <>
              <P>
                Form 14039-B is the Business Identity Theft Affidavit. Form 14039, without the B, is for a person&apos;s Social
                Security number.
              </P>
              <H>Don&apos;t send Form 14039-B if</H>
              <List
                items={[
                  <>
                    <strong className="text-white">The only thing they got is a 6042C.</strong>{" "}The IRS manual, the instruction
                    book for its staff, says that while a return is held for this review the taxpayer “does NOT need to file” either
                    form. <Cite s={S.manualTheft}>IRM 25.23.9.4.1</Cite>{" "}
                    The public page for 6042C and 5263C doesn&apos;t ask for one either. If the client&apos;s letter does, follow
                    the letter.
                  </>,
                  <>
                    <strong className="text-white">There was a data breach but no false tax filing.</strong>{" "}The IRS says not to
                    send it when there&apos;s “no tax-related impact to your business.” <Cite s={S.report} />
                  </>,
                  <>
                    <strong className="text-white">There&apos;s an ordinary explanation.</strong>{" "}Look for a typo in the EIN, a
                    second copy your office sent, a payment posted to the wrong period, or a return filed by the payroll company.
                  </>,
                ]}
              />
              <H>If the EIN is for a business your client never heard of</H>
              <P>
                First ask whether a spouse, accountant, business partner, bank or community group got the number for a real reason.
                Paying for home care is one the IRS lists. <Cite s={S.notMine} />{" "}
                If not, check box 1 in Section A and fill in Sections C, D and F. <Cite s={S.form14039b} />
              </P>
              <H>What to attach and where to send it</H>
              <P>
                A corporation, partnership, LLC, nonprofit, estate or trust sends at least one of these: articles of incorporation,
                articles of organization, the trust or estate document, or a statement on letterhead that the signer can bind the
                company. A different officer or director must sign that statement. A sole proprietor sends a government ID with a
                signature, plus a utility bill, invoice or similar proof of the business. <Cite s={S.form14039b} />
              </P>
              <P>
                If there&apos;s an IRS notice, use the fax number or address on it. If there isn&apos;t, fax the form to
                855-807-5720 or mail it to Internal Revenue Service, Ogden, UT 84201. <Cite s={S.form14039b} />{" "}
                The IRS also has an online version that needs a Login.gov or ID.me account. <Cite s={S.notMine} />{" "}
                Pick one way, so the IRS doesn&apos;t get two copies.
              </P>
              <Example title="Example: Section D for a made-up bakery">
                <P>
                  Section D asks for “a brief explanation with relevant dates.” This one is for a made-up LLC that files Form 1120-S.
                  Use it for the shape only. The signer swears that the facts are true, so write your client&apos;s own.
                </P>
                <CopyText title="Section D, reason for filing" text={SECTION_D} />
              </Example>
            </>
          ),
        },
        {
          title: "What the owner must do, and what you can sign",
          body: (
            <>
              <P>
                For a 6042C or 5263C, have the owner, officer, trustee or executor answer the questions. The IRS page doesn&apos;t say
                whether a representative can answer in their place. It does say the client can authorize someone to represent them.{" "}
                <Cite s={S.letters} />{" "}
                If you hold a power of attorney and want to reply yourself, call the number on the letter first.
              </P>
              <P>
                Don&apos;t count on the IRS to help with the answers. For a 5263C, its staff are told not to give the caller
                anything that would answer the letter&apos;s questions. <Cite s={S.manualTheft}>IRM 25.23.9.8.2</Cite>{" "}
                If the owner doesn&apos;t know an answer, say so in the reply. A guess that doesn&apos;t match IRS records won&apos;t
                help.
              </P>
              <Table
                caption="What a tax preparer can sign for a business client with a stolen EIN, by form"
                head={["Form", "Can you sign it?"]}
                body={[
                  [
                    "Form 14039-B",
                    <>
                      The IRS manual accepts a signature from someone with a valid power of attorney, such as Form 2848.{" "}
                      <Cite s={S.manualTheft}>IRM 25.23.9.7</Cite>{" "}
                      The form is signed under penalties of perjury, so we&apos;d have the owner sign.
                    </>,
                  ],
                  [
                    "Form 8822-B",
                    <>
                      Yes, as an authorized representative, with a copy of the power of attorney attached.{" "}
                      <Cite s={S.form8822b} />
                    </>,
                  ],
                  [
                    "Either form, if you aren't a CPA, enrolled agent or attorney",
                    <>
                      Plan on the owner signing. The Form 2848 instructions say an unenrolled preparer can&apos;t “sign any document
                      on behalf of a taxpayer.” <Cite s={S.poaHelp} />
                    </>,
                  ],
                ]}
              />
              <P>
                If the owners disagree about who runs the business or who filed the return, suggest an attorney before anyone
                replies.
              </P>
            </>
          ),
        },
        {
          title: "What you can supply, and how to send it",
          body: (
            <>
              <P>We can&apos;t see the questions on your client&apos;s letter, so read it first. These papers usually help:</P>
              <List
                items={[
                  "The IRS notice that assigned the EIN, called CP 575, or a copy of the application, Form SS-4",
                  "Articles of incorporation or organization, or the partnership agreement",
                  "The first and signature pages of the returns you filed, with the dates the IRS accepted them",
                  "Earlier business names and addresses, and the date the business opened or closed",
                  "The name of the payroll company, and which returns it files",
                ]}
              />
              <P>
                If the EIN notice is lost, an owner with an IRS business tax account can download a new one there.{" "}
                <Cite s={S.einNotice} />
              </P>
              <P>
                Give the papers to the client by hand or through your portal. Before you send anything, call the owner at the number
                in your file. Someone who stole the EIN would want the same papers.{" "}
                <TextLink href="/blog/is-this-caller-really-your-client">How to check a caller</TextLink>.
              </P>
              <P>
                The IRS says to fax the reply to the number in the letter for faster processing. If you fax it, don&apos;t mail it as well.{" "}
                <Cite s={S.letters} />{" "}
                For 6042C, the manual also allows the IRS Document Upload Tool. For 5263C it lists only fax and mail.{" "}
                <Cite s={S.manualPhones}>IRM 25.23.11.6.3.2 and 25.23.11.7.5.1</Cite>{" "}
                Keep the letter, the reply and the confirmation page in the client&apos;s file.
              </P>
              <CopyText title="A message to the client about a 6042C or 5263C" text={MESSAGE} />
            </>
          ),
        },
        {
          title: "If the business return was rejected: how to file it on time",
          body: (
            <>
              <P>
                Form 14039-B reports the theft. It doesn&apos;t file the return. These steps come from{" "}
                <TextLink href={S.pub4163.href}>IRS Publication 4163</TextLink>, section 3.23, the e-file rules for business returns.
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Call the IRS e-Help Desk at 866-255-0654.</strong>{" "}Do this before going to paper.
                    Say the return can&apos;t be accepted because one is already on file and the client didn&apos;t file it.
                  </>,
                  <>
                    <strong className="text-white">Know the paper deadline.</strong>{" "}Postmark it by the due date, including
                    extensions, or 10 calendar days after the last reject notice, whichever is later. That works only if you first
                    sent it by the due date, and your last try was within 10 days of the first.
                  </>,
                  <>
                    <strong className="text-white">Mark the return.</strong>{" "}Write “REJECTED ELECTRONIC RETURN” and the date of the
                    first reject in red at the top of page one.
                  </>,
                  <>
                    <strong className="text-white">Attach the proof.</strong>{" "}Include the reject notice, a short history of what you
                    tried, and why the return is late if it&apos;s past the due date.
                  </>,
                  <>
                    <strong className="text-white">Get a new signature.</strong>{" "}The client signs the paper return. The e-file PIN
                    doesn&apos;t count.
                  </>,
                ]}
              />
              <P>
                For a return due March 15, 2027, a reject on March 3 leaves until March 15. A reject on March 15 leaves until
                March 25.
              </P>
              <P>
                If it was an extension request that was rejected, the deadline to send it again, or file it on paper, is the due date
                or 5 calendar days after the reject notice, whichever is later. When you can&apos;t fix the reject, you have to take
                reasonable steps to tell the client within 24 hours of getting it. Tax-exempt groups can&apos;t get a waiver to file
                Form 990 returns on paper, so ask the e-Help Desk what to do.
              </P>
            </>
          ),
        },
        {
          title: "How to check who the IRS has on file for the business",
          body: (
            <>
              <P>
                The “responsible party” is the person the IRS has on record as controlling the business and its money. If that person
                left, or the address is old, IRS letters go to the wrong place. Changes must be reported on Form 8822-B within 60
                days. <Cite s={S.responsible} />
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Check the address.</strong>{" "}Get an entity transcript, which shows the name,
                    address and filing requirements on file. An eligible owner can use the IRS business tax account or call 800-829-4933. You can
                    ask through the Practitioner Priority Service with a Form 2848 or 8821 that lists “Entity information” on line 3.{" "}
                    <Cite s={S.transcript} />
                  </>,
                  <>
                    <strong className="text-white">Ask about the responsible party by phone.</strong>{" "}The IRS list of what the
                    transcript shows doesn&apos;t mention that name. Have the owner ask on the same business line. We couldn&apos;t
                    confirm how much the IRS will say.
                  </>,
                  <>
                    <strong className="text-white">Look for your own name.</strong>{" "}Someone at your office may have been listed when
                    the EIN was set up. A person with little or no control over the business shouldn&apos;t be there, and Form 8822-B
                    fixes it. <Cite s={S.responsible} />
                  </>,
                  <>
                    <strong className="text-white">Watch for notice CP148A or CP148B.</strong>{" "}The IRS sends them to the new and old
                    addresses when an employer&apos;s address changes. If the client didn&apos;t change it, return the notice with a
                    completed Form 8822-B. <Cite s={S.addressNotice} />
                  </>,
                ]}
              />
              <P>
                Form 8822-B generally takes 4 to 6 weeks. <Cite s={S.form8822b} />{" "}
                If the responsible party changed and the client also has a 6042C or 5263C, send Form 8822-B and still answer the
                letter. <Cite s={S.letters} />{" "}
                After a theft the IRS may lock the name, address and
                responsible party, and then changes have to be made in writing. That is one reason a client gets Letter 6217C.{" "}
                <Cite s={S.manualPhones}>IRM 25.23.11.6.2.1</Cite>
              </P>
            </>
          ),
        },
        {
          title: "What changes for an estate or trust",
          body: (
            <>
              <Table
                caption="What to send the IRS when an estate or trust gets Letter 5263C or 6042C, and who the responsible party usually is"
                head={["Client", "Send with the reply", "Usual responsible party"]}
                body={[
                  [
                    "Estate",
                    <>
                      A copy of the death certificate. <Cite s={S.letters} />
                    </>,
                    <>
                      The executor, administrator, personal representative or other fiduciary. <Cite s={S.responsible} />
                    </>,
                  ],
                  [
                    "Trust",
                    <>
                      A copy of the Certificate of Trust, or the title page and completed signature pages of the trust.{" "}
                      <Cite s={S.letters} />
                    </>,
                    <>
                      The grantor, owner or trustor. <Cite s={S.responsible} />
                    </>,
                  ],
                ]}
              />
              <P>
                The trustee may not be the person on file. If the grantor has died or a trustee has changed, check that before
                replying. If it isn&apos;t clear who may act, ask the attorney handling the estate or trust.
              </P>
              <P>
                If a Form 1041 was rejected and you can&apos;t e-file it on time, Form 8948 tells the IRS why it&apos;s on paper.{" "}
                <Cite s={S.pub4163}>Publication 4163, section 3.23</Cite>
              </P>
            </>
          ),
        },
        {
          title: "What happens after you reply",
          body: (
            <>
              <P>
                These points come from the IRS manual, so they describe what staff are told to do. Your client&apos;s case may go
                differently.
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">After a 6042C reply,</strong>{" "}cases are generally resolved within 120 days, though
                    the IRS says its backlog has made that longer. If it decides the return was identity theft, it doesn&apos;t send
                    a letter saying so. Call if nothing has changed after 120 days. If the IRS wrongly
                    decided that your client&apos;s real return was fake, ask on that call where to fax more proof.{" "}
                    <Cite s={S.manualPhones}>IRM 25.23.11.6.3.2</Cite>
                  </>,
                  <>
                    <strong className="text-white">If nobody replies to a 6042C,</strong>{" "}a held return can sit for up to three years
                    and is then deleted. If you missed the 30 days, reply anyway.{" "}
                    <Cite s={S.manualTheft}>IRM 25.23.9.4.1</Cite>
                  </>,
                  <>
                    <strong className="text-white">After Form 14039-B,</strong>{" "}the IRS should send a letter within 30 days of
                    getting it. <Cite s={S.manualTheft}>IRM 25.23.9.7</Cite>{" "}
                    The manual gives 120 days as the time to settle the case.{" "}
                    <Cite s={S.manualPhones}>IRM 25.23.11.6.2.2</Cite>
                  </>,
                  <>
                    <strong className="text-white">If the letter never came,</strong>{" "}call the business line at 800-829-4933. Staff can
                    ask for a 6042C to be sent again. <Cite s={S.manualPhones}>IRM 25.23.11.6.3.2</Cite>
                  </>,
                ]}
              />
              <H>Does the client need a new EIN?</H>
              <P>
                Usually that isn&apos;t the first step. The manual says the IRS considers a new number only when the theft affected
                federal tax filings, such as false returns or W-2s. <Cite s={S.manualTheft}>IRM 25.23.9.9.7</Cite>{" "}
                The IRS can deactivate an old EIN but can&apos;t cancel it. <Cite s={S.closeEin} />
              </P>
              <H>Check whether it came from your office</H>
              <P>
                An EIN is on every W-2 and 1099 a business sends, so one case doesn&apos;t point to you. If a second client has the same
                trouble,{" "}
                <TextLink href="/blog/did-client-identity-theft-come-from-my-office">run the one-hour office check</TextLink>.
                Keep a note of what you found with your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

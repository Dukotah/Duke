import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "who-can-open-irs-accounts-in-your-office";
export const metadata = guideMetadata(SLUG);

const S = {
  taxPro: { label: "the IRS Tax Pro Account page", href: "https://www.irs.gov/tax-professionals/tax-pro-account" },
  february: {
    label: "IRS news release IR-2026-22",
    href: "https://content.govdelivery.com/accounts/USIRS/bulletins/4090230",
  },
  november: {
    label: "IRS news release IR-2026-134",
    href: "https://content.govdelivery.com/accounts/USIRS/bulletins/431f6da",
  },
  account: { label: "the IRS page on sign-in accounts", href: "https://www.irs.gov/help/creating-an-account-for-irsgov" },
  manualServices: { label: "IRS manual 3.42.8", href: "https://www.irs.gov/irm/part3/irm_03-042-008" },
  manualIris: { label: "IRS manual 3.42.9", href: "https://www.irs.gov/irm/part3/irm_03-042-009r" },
  irisApply: { label: "IRS Publication 5903", href: "https://www.irs.gov/pub/irs-pdf/p5903.pdf" },
  irisGuide: { label: "IRS Publication 5717", href: "https://www.irs.gov/pub/irs-pdf/p5717.pdf" },
  irisPage: { label: "the IRS page on IRIS", href: "https://www.irs.gov/filing/e-file-information-returns-with-iris" },
  irisJanuary: {
    label: "IRS answers on IRIS, January 2025",
    href: "https://www.irs.gov/pub/irs-efile/iris-working-group-qa-january%202025.pdf",
  },
  irisJuly: {
    label: "IRS answers on IRIS, July 2025",
    href: "https://www.irs.gov/pub/irs-efile/july-9-2025-iris-working-group-meeting-qas.pdf",
  },
  fire: {
    label: "the IRS page on FIRE",
    href: "https://www.irs.gov/e-file-providers/filing-information-returns-electronically-fire",
  },
  form2848: { label: "the Form 2848 instructions", href: "https://www.irs.gov/instructions/i2848" },
  form8821: { label: "the Form 8821 instructions", href: "https://www.irs.gov/pub/irs-pdf/i8821.pdf" },
  businessAccount: {
    label: "the IRS page on Business Tax Account access",
    href: "https://www.irs.gov/businesses/manage-access-in-business-tax-account",
  },
} as const satisfies Record<string, Source>;

const SHEET = `WHO CAN GET INTO OUR IRS ACCOUNTS

Office: [name]. Checked by [name] on [date]. Next check: [date].
Each person uses their own ID.me or Login.gov sign-in. Never write passwords or codes on this sheet.

1. IRS E-FILE APPLICATION
Principals: [names]
Responsible Officials: [names]
Principal Consents: [names or none]
Delegated Users, and what each can do: [names and authorities]
Contacts: [names]
Who can remove people: [name], or [backup name]

2. E-SERVICES TRANSCRIPTS
Who can order them: [names]

3. TAX PRO ACCOUNT, FIRM SIDE
Does the firm have its own CAF number? [yes / no]
Linked to our EIN by: [name], on [date]
People allowed to act under it: [names]
Who can change that list: [name]

4. CAF NUMBERS THAT BELONG TO A PERSON
[Name]: list of clients with a Form 2848 or 8821 under their number is kept [place]
[Name]: list is kept [place]

5. IRIS, FOR 1099s
Responsible Officials: [names]
Authorized Delegates: [names or none]
Contacts: [names]
Who can remove people: [name], or [backup name]

WHEN SOMEONE LEAVES
Name: [name]. Last day: [date].
E-file application: removed [date], signed and submitted again [date]
Transcripts: needed ones saved to client files [date]
Firm CAF list: removed [date], list checked by [name]
Their own CAF number: clients staying with us [number], new forms sent [date], old authorizations ended [date]
IRIS: removed [date], signed again by [names], status read Completed on [date]
Not finished, and who has it: [item, name, date]`;

const WITHDRAW = `Hi [first name],

[Number] clients are staying with the firm, but the IRS may still list you for them under your own CAF number. I'll go over the list with you by phone on [date and time], so please don't email client names or Social Security numbers.

Please withdraw from each one in your Tax Pro Account by [date], and reply when it's done. If you don't use Tax Pro Account, the Form 2848 instructions explain how to withdraw from that form on paper. For a Form 8821, tell me, and we'll ask the client about revoking it. If you think a client on the list is staying with you, tell me before you withdraw.

Thank you,
[name]`;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Only the people your firm has listed, each with their own sign-in. A Principal or Responsible Official removes someone from
          the e-file application, a Responsible Official removes them from the 1099 system (IRIS), and the firm&apos;s
          designated representative controls who acts under a business CAF number. Client authorizations under a person&apos;s own CAF number stay
          with that person until they or the client ends them.
        </>
      }
      lead={
        <>
          For tax offices where more than one person deals with the IRS. A CAF number is the number the IRS uses to track who may see
          or discuss a client&apos;s tax records. Someone leaving today? Go to{" "}
          <TextLink href="#what-to-do-on-someone-s-last-day">the last-day steps</TextLink>.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.irs3112, S.taxPro, S.february, S.november, S.account, S.manualServices, S.manualIris, S.irisApply, S.irisGuide,
        S.irisPage, S.irisJanuary, S.irisJuly, S.fire, S.form2848, S.form8821, S.businessAccount, G.irs4557, G.irsBreach,
        G.ftcParts,
      ]}
      related={[
        "admin-login-left-with-former-employee",
        "seasonal-staff-logins-tax-season",
        "efin-when-your-firm-moves-or-changes",
        "idme-or-logingov-tax-preparer",
        "caf-number-under-review",
      ]}
      next={{ title: "Check who can get into the rest of your office's accounts" }}
      sections={[
        {
          title: "Who can get into each IRS system, and who can remove them?",
          body: (
            <>
              <Table
                caption="Five IRS systems a tax office uses, who can get in, who can remove a person, and the removal step the IRS gives"
                head={["IRS system", "Who can get in", "Who can remove a person", "The step the IRS gives"]}
                body={[
                  [
                    "E-file application, the record behind your EFIN",
                    "Principals, Responsible Officials, Principal Consents, and Delegated Users you gave that authority.",
                    "Any of those people, if they have the authority to update the application and to sign and submit it. Those are two separate authorities.",
                    <>
                      Delete the person, then submit the application again. Updates are due within 30 days of a change.{" "}
                      <Cite s={G.irs3112}>Pub. 3112, pages 7 and 12</Cite>
                    </>,
                  ],
                  [
                    "E-Services transcripts",
                    <>
                      Principals, Responsible Officials and Principal Consents get it automatically. Delegated Users get it only if
                      you add it. <Cite s={S.manualServices} />
                    </>,
                    "The same people as above.",
                    <>
                      Take the transcript authority, or the whole person, off the e-file application and submit it again.{" "}
                      <Cite s={G.irs3112} />
                    </>,
                  ],
                  [
                    "Tax Pro Account, for a firm's own CAF number",
                    <>
                      The person who linked the number to the firm&apos;s EIN, and employees the firm has named.{" "}
                      <Cite s={[S.taxPro, S.february]} />
                    </>,
                    "Whoever represents the firm in Tax Pro Account. The IRS calls them “designated business representatives.”",
                    <>
                      The IRS page gives no step. It says only that these people can manage access and specify which employees may act.{" "}
                      <Cite s={S.february} />
                    </>,
                  ],
                  [
                    "CAF number that belongs to one person",
                    "That person. The IRS assigned the number to them, and the firm can't link it for them.",
                    "The firm can't. The person can withdraw from a client, or the client can revoke.",
                    <>
                      The person withdraws in Tax Pro Account. <Cite s={S.taxPro} />{" "}
                      On paper, they can withdraw from a <Src s={S.form2848}>Form 2848</Src>, and the client can revoke that or a{" "}
                      <Src s={S.form8821}>Form 8821</Src>.
                    </>,
                  ],
                  [
                    "IRIS, for filing 1099s",
                    <>
                      Responsible Officials, Authorized Delegates and Contacts. All three can send forms. <Cite s={S.manualIris} />
                    </>,
                    "A Responsible Official. An Authorized Delegate can remove a Contact, but not a Responsible Official.",
                    <>
                      Open the IRIS application, go to the Authorized Users tab, remove the person, and submit it again.{" "}
                      <Cite s={S.irisJuly} />
                    </>,
                  ],
                ]}
              />
              <P>
                The word “Contact” means different things in two of these. On the e-file application, a Contact answers IRS questions
                and doesn&apos;t get private information. In IRIS, a Contact can sign in and file.{" "}
                <Cite s={[G.irs3112, S.manualIris]} />
              </P>
              <H>Can two people share one IRS login?</H>
              <P>
                No. The IRS says, “Never share your credentials to sign in to your account.” <Cite s={S.account} />{" "}
                Asked about a 1099 login tied to a former worker&apos;s phone, it answered, “Sharing accounts is a security
                compromise.” <Cite s={S.irisJanuary} />{" "}
                The ID.me or Login.gov sign-in belongs to the person. The firm controls what that sign-in can open.
              </P>
            </>
          ),
        },
        {
          title: "What changed for firms with a business CAF number in 2026?",
          body: (
            <>
              <P>
                In February 2026 the IRS opened Tax Pro Account to firms that have a CAF number of their own. A firm&apos;s designated
                representative can now: <Cite s={S.february} />
              </P>
              <List
                items={[
                  "Link the firm's CAF number to its EIN.",
                  "Specify which employees may act under that number.",
                  "See client tax information, within what each client authorized.",
                  "See and withdraw from the firm's active authorizations.",
                ]}
              />
              <P>
                In November the IRS added payments for business clients, including federal tax deposits, when the client&apos;s
                authorization covers it. <Cite s={S.november} />{" "}
                That&apos;s one more reason to keep the list of people short.
              </P>
              <P>
                The person who links the number must be a Designated Official or sole proprietor. Decide who that will be before you
                start, because a linked number can&apos;t be unlinked. <Cite s={S.taxPro} />
              </P>
              <P>
                No CAF number for the firm? The February change doesn&apos;t affect you. Check whose name and number are on each
                client&apos;s Form 2848 or 8821. Form 2848 can name only individuals. Form 8821 can name a firm.{" "}
                <Cite s={[S.form2848, S.form8821]} />
              </P>
            </>
          ),
        },
        {
          title: "Who needs an IRIS login now that FIRE is closed?",
          body: (
            <>
              <P>
                Anyone who sends 1099s to the IRS for your office through its free website, the IRIS Taxpayer Portal. The older system,
                FIRE, no longer accepts forms. From January 1, 2027, 1099s sent to the IRS electronically go through IRIS, including
                corrections to forms you sent through FIRE. <Cite s={S.fire} />
              </P>
              <P>
                If you use outside software or a filing service, ask the company whether it sends the forms under its own IRS code or
                needs yours.
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Your FIRE code won&apos;t work.</strong>{" "}Apply for an IRIS Transmitter Control
                    Code. <Cite s={S.fire} />{" "}
                    The IRS says to allow up to 45 days, so apply now if you haven&apos;t. <Cite s={S.irisGuide} />
                  </>,
                  <>
                    <strong className="text-white">Have a backup.</strong>{" "}Most firms must list at least two Responsible Officials and
                    two Contacts. A sole proprietor, S corporation or single-member LLC needs one of each.{" "}
                    <Cite s={S.irisApply} />{" "}
                    The IRS manual says those three can list only one Responsible Official, so their backup is an Authorized
                    Delegate. <Cite s={S.manualIris} />
                  </>,
                  <>
                    <strong className="text-white">One code can cover all your clients.</strong>{" "}A firm that files for others applies as a
                    “transmitter” and uses its own code for every client. <Cite s={S.irisGuide} />
                  </>,
                  <>
                    <strong className="text-white">Each person signs in as themselves.</strong>{" "}They need their own account before you
                    add them. <Cite s={S.irisGuide} />
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "What to do on someone's last day",
          body: (
            <>
              <P>
                IRS Publication 4557 says to shut off a former worker&apos;s passwords and user names immediately.{" "}
                <Cite s={G.irs4557}>Page 15</Cite>{" "}
                The IRS gives you up to 30 days to update the e-file application and IRIS. <Cite s={[G.irs3112, S.manualIris]} />{" "}
                We suggest doing steps 2 to 4 the same day. The client forms in step 5 take longer. If you&apos;re parting on bad terms, do
                steps 2 to 4 before you talk.
              </P>
              <Numbered
                items={[
                  {
                    title: "Save what only they can open",
                    body: (
                      <p>
                        Transcripts ordered through e-Services can arrive in a person&apos;s own secure mailbox.{" "}
                        <Cite s={S.manualServices} />{" "}
                        The same manual says a transcript is deleted from there 3 business days after
                        it&apos;s read, or after 30 business days if it isn&apos;t. While they still work for you, have them save any your clients need to the client&apos;s file. Don&apos;t
                        sign in as them.
                      </p>
                    ),
                  },
                  {
                    title: "Take them off the e-file application",
                    body: (
                      <p>
                        Look under every role, not only Delegated User. Submit the application again, or the change isn&apos;t finished.{" "}
                        <Cite s={G.irs3112}>Pub. 3112, page 12</Cite>{" "}
                        This also ends the transcript access you gave them. Need help? The e-help Desk is at 866-255-0654. If
                        they&apos;re a Principal or Responsible Official, read{" "}
                        <TextLink href="/blog/efin-when-your-firm-moves-or-changes#when-a-person-leaves">
                          what else changes when that person leaves
                        </TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Take them off the firm's CAF number",
                    body: (
                      <p>
                        If your firm has one, the person who manages it signs in to Tax Pro Account and looks for the list of people
                        allowed to act under the business CAF. Remove the person, then open the list again to check. Menu names may
                        differ, because the IRS page doesn&apos;t show these screens.
                      </p>
                    ),
                  },
                  {
                    title: "Take them off IRIS",
                    body: (
                      <p>
                        A Responsible Official removes them on the Authorized Users tab and submits the application again. Some changes
                        need every Responsible Official or every Authorized Delegate to sign. <Cite s={S.irisGuide} />{" "}
                        Don&apos;t leave it half done. The IRS manual says an application waiting to be resubmitted is deleted after 90
                        days. <Cite s={S.manualIris} />{" "}
                        It also says to allow 45 business days for processing, including when you resubmit. In the middle of filing
                        1099s? Call the IRIS help desk at 866-937-4130 the same day. <Cite s={S.irisPage} />{" "}
                        Ask whether you can keep filing while the change is processed. We couldn&apos;t confirm that.
                      </p>
                    ),
                  },
                  {
                    title: "Sort out the clients under their own CAF number",
                    body: (
                      <>
                        <p>
                          List every client whose Form 2848 or 8821 names them. For clients staying with you, get a new form signed
                          for whoever takes over and wait until it&apos;s on file. Then ask the person who left to withdraw. A
                          withdrawal in Tax Pro Account takes effect right away. <Cite s={S.taxPro} />
                        </p>
                        <p>
                          A new Form 2848 on file generally cancels an earlier one for the same matter, but it doesn&apos;t cancel a
                          Form 8821. <Cite s={S.form2848} />{" "}
                          A new Form 8821 generally cancels all of the client&apos;s earlier ones, including any you want to keep,
                          unless the client marks the form to keep them and attaches copies. <Cite s={S.form8821} />{" "}
                          If the person who left won&apos;t withdraw, the client can revoke by following the form&apos;s instructions.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Check your firm's own tax account",
                    body: (
                      <p>
                        If the firm uses the IRS Business Tax Account for its own taxes, look there too. A Designated Official can remove
                        another Designated Official and manage the people under them. <Cite s={S.businessAccount} />
                      </p>
                    ),
                  },
                  { title: "Write down the date of each step", body: <p>Use the sheet below. Then do your tax software, email and other office logins.</p> },
                ]}
              />
              <CopyText title="Message asking someone to withdraw" text={WITHDRAW} />
              <P>
                Clients decide who represents them. If you and the person leaving disagree about which clients go where, ask an attorney
                before you contact clients or press for withdrawals.
              </P>
              <H>What if the person who left was the only one in charge?</H>
              <P>
                Don&apos;t use their login. If IRIS lists a second Responsible Official, that person can remove the first and add a new one.{" "}
                <Cite s={S.irisJanuary} />{" "}
                If nobody is left who can make the change, an owner, officer or partner should call the IRS and be ready to prove
                who they are: 866-255-0654 for the e-file application, 866-937-4130 for IRIS. Our guide to{" "}
                <TextLink href="/blog/admin-login-left-with-former-employee">a main login that left with someone</TextLink>{" "}
                covers other accounts.
              </P>
            </>
          ),
        },
        {
          title: "What can a former employee still see?",
          body: (
            <>
              <P>Taking someone off your firm&apos;s accounts doesn&apos;t reach everything.</P>
              <Table
                caption="What a former employee may still see in IRS systems after the firm removes them, and what ends it"
                head={["What they may still have", "Why", "What ends it"]}
                body={[
                  [
                    "Your clients' IRS information, through their own CAF number",
                    <>
                      Once they link their number, Tax Pro Account shows them the clients with an active authorization under it.{" "}
                      <Cite s={S.taxPro} />
                    </>,
                    "They withdraw, or the client revokes, client by client.",
                  ],
                  [
                    "Their own IRS sign-in, PTIN and CAF number",
                    "These belong to them and go with them to the next job.",
                    "Nothing you need to end. Remove what the sign-in opens at your firm.",
                  ],
                  [
                    "Transcripts and forms they already saved",
                    "Removing access doesn't delete copies on a phone, home computer or personal email.",
                    "Ask them in writing to return or delete the copies, and to confirm it.",
                  ],
                  [
                    "Transcripts already in their secure mailbox",
                    "We couldn't confirm whether they can still open the mailbox after you remove them.",
                    <>
                      The IRS deletes them 3 business days after they&apos;re read, or after 30 business days if they aren&apos;t.{" "}
                      <Cite s={S.manualServices} />{" "}
                      To ask about access, call the e-help Desk at 866-255-0654.
                    </>,
                  ],
                ]}
              />
              <P>
                If you see transcripts nobody ordered, or think a former employee used client information without permission, treat it
                as a possible breach. The IRS says to contact your Stakeholder Liaison immediately. <Cite s={G.irsBreach} />{" "}
                Our page on <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>{" "}
                has the other calls.
              </P>
            </>
          ),
        },
        {
          title: "An IRS access sheet, filled in and blank",
          body: (
            <>
              <P>
                The FTC Safeguards Rule tells tax offices to review who has access from time to time, and to limit people to the client
                information they need. <Cite s={G.ftcParts}>16 CFR 314.4(c)(1)</Cite>{" "}
                It doesn&apos;t ask for this sheet or set a schedule. We suggest checking it before tax season, after it, and whenever
                someone leaves. Keep it with your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>.
              </P>
              <Example title="A made-up office with three people">
                <P>
                  This office and its people are invented. Rosa owns the firm, an S corporation. Mina runs the front office. Theo, an
                  enrolled agent, left on August 14, 2026.
                </P>
                <Table
                  caption="A made-up tax office's IRS access sheet across five systems, with the removal of one employee"
                  head={["IRS system", "Who has access", "Who can remove", "Theo's last day"]}
                  body={[
                    [
                      "E-file application",
                      "Rosa: Principal and Responsible Official. Mina: Delegated User, can update, sign and submit the application. Theo: Delegated User, transcripts only.",
                      "Rosa. Backup: Mina.",
                      "Removed August 14 at 3:10 p.m. Rosa signed and submitted it again at 3:20.",
                    ],
                    [
                      "E-Services transcripts",
                      "Rosa and Theo. Mina doesn't need it.",
                      "Rosa. Backup: Mina.",
                      "Theo saved two transcripts to client files that morning. His access ended with the step above.",
                    ],
                    [
                      "Tax Pro Account, firm's CAF number",
                      "Rosa linked it. Theo was allowed to act under it.",
                      "Rosa only.",
                      "Removed August 14. The IRS page gives no step, so Rosa reopened the list to check he was gone.",
                    ],
                    [
                      "Theo's own CAF number",
                      "Theo. 14 clients had a Form 2848 naming him.",
                      "Theo, or each client.",
                      "3 clients chose to stay with Theo. The other 11 signed new forms naming Rosa. Theo withdrew from those by September 4.",
                    ],
                    [
                      "IRIS, for 1099s",
                      "Rosa: Responsible Official and Contact. Mina and Theo: Contacts.",
                      "Rosa only.",
                      "Removed August 14, and Rosa signed again. She checked until the status read Completed.",
                    ],
                  ]}
                />
                <P>
                  Filling this in showed Rosa that nobody else could change the IRIS application or the firm&apos;s CAF list. She
                  decided to add Mina to IRIS as an Authorized Delegate, and to ask the IRS about a backup for the CAF list.
                </P>
              </Example>
              <CopyText title="Blank IRS access sheet" text={SHEET} />
            </>
          ),
        },
        {
          title: "What the IRS pages don't say",
          body: (
            <>
              <P>
                We read the public pages and manuals. We haven&apos;t seen the screens behind a firm&apos;s sign-in. We
                couldn&apos;t find:
              </P>
              <List
                items={[
                  "Steps for adding or removing an employee under a business CAF number, or how fast a removal takes effect.",
                  "Who counts as a Designated Official in Tax Pro Account. The IRS defines that title for Business Tax Account, which is a separate service.",
                  "Whether you can file in IRIS while a change to your list of people is being processed.",
                ]}
              />
              <P>
                If your screen differs from this page, go by the screen and write what you did on your sheet.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

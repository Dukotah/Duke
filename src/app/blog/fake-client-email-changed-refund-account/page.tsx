import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "fake-client-email-changed-refund-account";
export const metadata = guideMetadata(SLUG);

const S = {
  irsWrongAccount: {
    label: "IRS answer on wrong account numbers",
    href: "https://www.irs.gov/faqs/irs-procedures/refund-inquiries/refund-inquiries-18",
  },
  irsRefundAnswers: { label: "IRS refund answers", href: "https://www.irs.gov/faqs/irs-procedures/refund-inquiries" },
  irsStaffManual: {
    label: "IRS staff manual, 21.4.1.5.7",
    href: "https://www.irs.gov/irm/part21/irm_21-004-001r",
  },
  irsTraceManual: { label: "IRS staff manual, 21.4.2", href: "https://www.irs.gov/irm/part21/irm_21-004-002r" },
  irsNewAccount: {
    label: "IRS page on notice CP53E",
    href: "https://www.irs.gov/individuals/understanding-your-cp53e-notice",
  },
  form3911: { label: "IRS page on Form 3911", href: "https://www.irs.gov/forms-pubs/about-form-3911" },
  form3911Pdf: { label: "Form 3911", href: "https://www.irs.gov/pub/irs-pdf/f3911.pdf" },
  form1040Help: { label: "Form 1040 instructions", href: "https://www.irs.gov/pub/irs-pdf/i1040gi.pdf" },
  irsProLine: {
    label: "IRS page on the Practitioner Priority Service",
    href: "https://www.irs.gov/tax-professionals/practitioner-priority-service-r",
  },
  irsAddress: {
    label: "IRS answer on address changes",
    href: "https://www.irs.gov/faqs/irs-procedures/address-changes/address-changes",
  },
  irsTracker: { label: "IRS page on Where's My Refund", href: "https://www.irs.gov/refunds/about-wheres-my-refund" },
  irsVerbal: {
    label: "IRS news release IR-2018-17",
    href: "https://www.irs.gov/newsroom/tax-pros-urged-to-step-up-security-as-filing-scheme-emerges-reminded-to-report-data-thefts",
  },
  ic3Email: { label: "the FBI's page on business email scams", href: "https://www.ic3.gov/CrimeInfo/BEC" },
  googlePersonal: {
    label: "Google's steps for a hacked account",
    href: "https://support.google.com/accounts/answer/6294825?hl=en",
  },
  microsoftPersonal: {
    label: "Microsoft's steps for a hacked account",
    href: "https://support.microsoft.com/en-us/accounts-billing/manage/how-to-recover-a-hacked-or-compromised-microsoft-account",
  },
  ftbRefund: { label: "California FTB refund help", href: "https://www.ftb.ca.gov/refund/help-refund.html" },
} as const satisfies Record<string, Source>;

const TO_CLIENT = `Hi [first name], this is [your name] at [office]. I'm calling the number we already had for you.

We got a message on [date] asking us to change the bank account for your refund. Did you send it?

[If no] Then someone was pretending to be you, and your return has their account on it. We need to call the IRS together now. Please have your Social Security number and your copy of the return ready.

Please don't email me about this. Someone may be reading your email or ours. Call me at [office phone number].`;

const TO_IRS = `My e-filed return was accepted on [date]. The refund account on it isn't mine. Someone pretending to be me gave it to my preparer.

1. Has the return posted? Has the refund been issued?
2. If it hasn't been issued, please stop the direct deposit.
3. What mailing address do you have for me? [Correct it now if it's wrong.]
4. If the refund has been issued, what date was it sent, and to which bank and account?
5. When can I start a refund trace, and can you start it on this call?`;

const TO_BANK = `I need your fraud department, or the department that handles ACH deposits.

A federal tax refund in the name of [client] was sent to an account at your bank by fraud. The routing number is [number], the account number is [number from the return], and the amount is [amount]. It was sent on [date], or is due soon.

The money belongs to [client], who has no connection to that account. Can you hold it and return it to the IRS? What do you need from us in writing, and what is the case number?`;

const CARD = `CALL BEFORE YOU CHANGE A BANK ACCOUNT

Use this for every new or changed refund, payment or payroll account. It applies however the request came: email, text, portal, fax or phone.

1. Stop. Don't reply to the message, and don't use a phone number in it.
2. Find the client's number in our file. It must have been there before the request came. If someone changed it lately, use the older one.
3. Call. If the client called us, hang up and call back.
4. Ask: "Did you ask us to change your bank account?" Don't say the new number yourself.
5. Ask for the code word we set with them earlier. No code word? Have them come in with photo ID. If they can't, [name] decides how else to check.
6. Have the client read the routing and account numbers to you from a check or their bank's records. Compare every digit with the request.
7. Ask whose name is on the account. A refund goes only to an account in the client's own name, their spouse's name, or both.
8. Nobody answers? Leave a message asking for a call, with no details. The old account stays until you've spoken. If it was never right, the return waits.
9. Write the log line. Before the client signs, have them check the account on the return.

If the client says they didn't ask, tell [name] at once.

LOG LINE
Date and time of call: [ ]
Client: [ ]
How the request came: [ ]
Number called, and where we got it: [ ]
Who we spoke to: [ ]
Code word or photo ID checked: [ ]
New account, last four only: [ ]
Result, changed or refused: [ ]
Called by: [ ]`;

const pubLink = <Src s={G.irs1345} />;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Phone your client at a number you already had, then have them call the IRS at 800-829-1040 today. Until the IRS issues
          the refund, it may still be able to stop the direct deposit. Once the money is sent, call the bank that received it, and
          ask the IRS for a refund trace if it isn&apos;t back in 5 calendar days.
        </>
      }
      lead={
        <>
          For tax preparers who put a thief&apos;s bank account on a client&apos;s individual federal return. Start with the row
          in the table that matches where the return is now.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.irsWrongAccount, S.irsRefundAnswers, G.irs1345, S.irsStaffManual, S.irsTraceManual, S.irsNewAccount, S.form3911,
        S.form3911Pdf, S.form1040Help, S.irsProLine, S.irsAddress, S.irsTracker, S.irsVerbal, G.irsBreach, G.irsDataTheft, G.irsLiaison,
        G.fbi, S.ic3Email, G.microsoftHacked, S.googlePersonal, S.microsoftPersonal, S.ftbRefund,
      ]}
      related={[
        "is-this-caller-really-your-client",
        "first-day-lost-laptop-suspicious-login",
        "tax-office-data-breach-who-to-tell",
        "client-ip-pins-tax-preparer",
      ]}
      next={{ title: "When this is settled, see what else your plan should cover" }}
      sections={[
        {
          title: "What to do now, by where the return is",
          body: (
            <>
              <P>
                Don&apos;t answer the email, and don&apos;t delete it. Look up the return&apos;s status in your tax software. For
                an accepted return, the client can check Where&apos;s My Refund on IRS.gov. It shows three stages: Return Received,
                Refund Approved and Refund Sent. <Cite s={S.irsTracker} />
              </P>
              <Table
                caption="A thief's bank account is on a client's federal return: what can still change, and who calls whom"
                head={["Where the return is", "Can the account still change?", "Who calls whom today"]}
                body={[
                  [
                    "Not sent yet",
                    <>
                      Yes, but if the client has already signed, don&apos;t just swap the number. The IRS bars that.{" "}
                      <Cite s={G.irs1345} />{" "}
                      It doesn&apos;t say how to fix a wrong account, so the careful way is to correct the return and have them
                      sign again.
                    </>,
                    "You call the client, at the number already in your file.",
                  ],
                  [
                    "Sent, no answer from the IRS yet",
                    <>
                      We found no IRS way to pull back a return that has been sent. It may still be waiting at your software
                      company.
                    </>,
                    <>
                      You call your software company and ask if it has gone to the IRS. You call the client. If the return is
                      rejected, fix the account and have the client sign again before you resend.
                    </>,
                  ],
                  [
                    "Accepted, refund not issued",
                    <>
                      You can&apos;t change it. The IRS may be able to stop the direct deposit and mail a check.{" "}
                      <Cite s={[S.irsWrongAccount, S.irsStaffManual]} />
                    </>,
                    <>
                      The client calls the IRS at 800-829-1040, with you on the line if possible. The client also calls the bank
                      on the return, in case the stop is too late.
                    </>,
                  ],
                  [
                    "Refund sent to the thief's account",
                    <>
                      No. The money has to come back through that bank. <Cite s={S.irsWrongAccount} />
                    </>,
                    <>
                      The client calls that bank&apos;s fraud or ACH department first, then the IRS at 800-829-1040. After 5
                      calendar days with no money, ask the IRS for a trace.
                    </>,
                  ],
                  [
                    "The bank sent the refund back",
                    <>
                      Usually, once. The IRS sends notice CP53E, and the client has 30 days to add an account in their own name, or
                      a joint one, through their IRS online account. <Cite s={S.irsNewAccount} />
                    </>,
                    <>
                      The client signs in at IRS.gov. IRS staff can&apos;t enter a new account by phone. With no answer to the
                      notice, the IRS mails a check after 6 weeks.
                    </>,
                  ],
                  [
                    "The refund was going to pay your fee or an advance",
                    <>
                      Ask the company that handles the money. The IRS sends clients there for refunds paid this way.{" "}
                      <Cite s={S.irsWrongAccount} />
                    </>,
                    "You or the client calls the refund transfer or advance company named in your software. Ask it to hold the payout. The IRS says not to use its refund trace for these.",
                  ],
                ]}
              />
              <P>
                Accepted and posted mean different things here. Accepted means the IRS took the file. Posted means the return is
                on the client&apos;s account at the IRS. Your software shows the first. The IRS can tell the client about the
                second, so call even if the return was accepted days ago.
              </P>
              <P>
                Check the state return too. It may carry the same account. Call the state tax agency and ask the same questions.
                California&apos;s is the Franchise Tax Board. <Cite s={S.ftbRefund} />
              </P>
            </>
          ),
        },
        {
          title: "What to say to the client, the IRS and the bank",
          body: (
            <>
              <P>
                Write down the time, the name and what was said for each call. The client needs the first Social Security number
                on the return, the filing status and the exact refund in whole dollars. <Cite s={G.irs1345} />{" "}
                You need the date the return was accepted and the routing
                and account numbers on it.
              </P>
              <CopyText title="Call 1: you to your client" text={TO_CLIENT} />
              <CopyText title="Call 2: the client to the IRS, 800-829-1040" text={TO_IRS} />
              <P>
                The IRS lists that line as open Monday to Friday, 7 a.m. to 7 p.m. <Cite s={S.irsWrongAccount} />{" "}
                If you&apos;re the third party designee on the return, you can ask about the refund&apos;s status yourself.{" "}
                <Cite s={S.form1040Help} />{" "}
                The IRS staff manual also lets a designee report a wrong account number. <Cite s={S.irsStaffManual} />{" "}
                With a Form 2848 or 8821 on file, you can also use the Practitioner Priority Service at 866-860-4259.{" "}
                <Cite s={S.irsProLine} />{" "}
                If you have none of these, the client has to make the call.
              </P>
              <H>Ask about the mailing address</H>
              <P>
                When the IRS stops a deposit, its staff manual says the check goes to the newest address on the client&apos;s
                account. <Cite s={S.irsStaffManual} />{" "}
                The IRS takes that address from the first page of the return. <Cite s={G.irs1345} />{" "}
                If the thief also gave you a &quot;new address,&quot; the check could go there. The client can correct an address
                by phone after the IRS checks who they are. A change can take four to six weeks to go through, so ask whether it will
                be in time. <Cite s={S.irsAddress} />
              </P>
              <CopyText title="Call 3: the client to the bank that got the money" text={TO_BANK} />
              <P>
                The routing number on the return shows which bank it is. Your own bank can help you look it up. Get that
                bank&apos;s phone number from its own website, never from the email. The bank may not tell you who owns the
                account. Don&apos;t try to contact that person yourself.
              </P>
              <P>
                The client should then report it to <Src s={G.fbi} />, with the bank details. The FBI says reports have, in some
                cases, let it freeze stolen funds.
              </P>
            </>
          ),
        },
        {
          title: "Can the bank account be changed after the IRS accepts the return?",
          body: (
            <>
              <P>Not by you. {pubLink}, the rulebook for offices that e-file, says two things about it:</P>
              <List
                items={[
                  <>
                    After signing: &quot;Providers must not alter the Direct Deposit information in the electronic record after
                    taxpayers have signed the tax return.&quot;
                  </>,
                  <>
                    After acceptance: taxpayers &quot;can&apos;t cancel a Direct Deposit election or make changes to routing
                    transit numbers of financial institutions or to their account numbers after the IRS has accepted the
                    return.&quot;
                  </>,
                ]}
              />
              <P>
                That second line sounds final, but a separate IRS answer leaves some room: &quot;If the return
                hasn&apos;t already posted to our system, you can ask us to stop the direct deposit.&quot;{" "}
                <Cite s={S.irsWrongAccount} />
              </P>
              <P>
                The IRS staff manual goes a little further. It lets staff ask for a paper check until the refund itself has been
                issued. It also tells them to warn the caller that the request may be too late.{" "}
                <Cite s={S.irsStaffManual} />{" "}
                So call the same day, and call the bank as well.
              </P>
              <P>
                Don&apos;t send a second return just to change the account. The IRS says that once the return has posted, the
                account can&apos;t be changed unless it has issued a CP53E notice. <Cite s={S.irsRefundAnswers} />
              </P>
            </>
          ),
        },
        {
          title: "How a refund trace works, and what it can't do",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Call the bank and note the date",
                    body: (
                      <p>
                        The IRS wants the client to contact the bank first. If 5 calendar days pass with no money, the client can
                        ask for a trace. <Cite s={S.irsWrongAccount} />
                      </p>
                    ),
                  },
                  {
                    title: "Send Form 3911, and ask about a trace by phone",
                    body: (
                      <p>
                        Fill in <Src s={S.form3911Pdf} />. On a joint return, both spouses must sign it. Send it to the address or
                        fax number for the client&apos;s state. <Cite s={S.form3911} />{" "}
                        The client can also ask at 800-829-1040. The staff manual lets the IRS start some traces by phone, but its
                        steps are for a bank that has no record of the deposit. This bank may have one, so don&apos;t wait on the
                        call. Skip the online trace. The manual says it doesn&apos;t work for direct deposits or joint
                        returns. <Cite s={S.irsTraceManual} />
                      </p>
                    ),
                  },
                  {
                    title: "Put the follow-up dates on your calendar",
                    body: (
                      <p>
                        The bank has up to 90 days to answer the IRS. The IRS says the whole thing can take up to 120 days.{" "}
                        <Cite s={S.irsWrongAccount} />
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                A trace may not bring the money back. If the money is gone or the bank refuses, &quot;the IRS cannot compel the
                bank to do so,&quot; and the case &quot;may then become a civil matter.&quot; <Cite s={S.irsWrongAccount} />{" "}
                Tell the client this early.
              </P>
              <P>
                The IRS also says it isn&apos;t responsible for a deposit that goes wrong because of an error or negligence by the
                taxpayer or the preparer. <Cite s={G.irs1345} />{" "}
                It doesn&apos;t say who bears the loss between you and your client. Call your insurance company and an attorney
                before you promise to pay or say who was at fault.
              </P>
            </>
          ),
        },
        {
          title: "Whose mailbox was broken into, theirs or yours?",
          body: (
            <>
              <P>
                Open the original message and look at the full sender address. Then compare your email with the client&apos;s while
                you&apos;re on the phone. Until you know, treat both mailboxes as unsafe.
              </P>
              <Table
                caption="Clues to whose email was broken into when a fake message changed a client's refund account"
                head={["What you find", "What it suggests", "What to do"]}
                body={[
                  [
                    "The address is a near copy, with a letter or ending changed",
                    "The thief may have no mailbox at all. If they knew about the refund or your last message, they probably read one.",
                    "Save the message, then block the address. Check both mailboxes.",
                  ],
                  [
                    "It came from the client's real address, and the client didn't write it",
                    "Someone is probably in the client's mailbox. A sender address can also be faked.",
                    <>
                      The client uses a clean device to change the password, sign out other devices, turn on a second step and
                      remove any forwarding. See <Src s={S.googlePersonal}>Google&apos;s steps</Src> or{" "}
                      <Src s={S.microsoftPersonal}>Microsoft&apos;s steps</Src>.
                    </>,
                  ],
                  [
                    "The client wrote to you and you never saw it, or got replies you didn't send",
                    "Someone may be in your mailbox.",
                    <>
                      Look for forwarding and inbox rules you didn&apos;t make. Microsoft lists both as signs of a break-in.{" "}
                      <Cite s={G.microsoftHacked} />{" "}
                      Then follow{" "}
                      <TextLink href="/blog/first-day-lost-laptop-suspicious-login">our first-day steps</TextLink>.
                    </>,
                  ],
                  [
                    "It came through your client portal",
                    "Someone probably has the client's portal login, or one of yours.",
                    "Turn off that login. Ask the portal company for the sign-in history.",
                  ],
                ]}
              />
              <P>
                If none of these fits, or you can&apos;t read the message&apos;s hidden routing details, ask an IT person to look
                before anyone cleans up. Give them the original message, because a forwarded copy leaves details out.
              </P>
              <P>
                Search your tax software for the same account number on other returns. Then look back for other recent requests to
                change an account, and phone each of those clients.
              </P>
            </>
          ),
        },
        {
          title: "What the thief may already have, and who else to tell",
          body: (
            <>
              <P>
                List every message and attachment that went to the fake address, and everything in the mailbox that was open. Look
                for W-2s, IDs, and the finished return. If you emailed the thief a copy of the return, assume they have the
                Social Security numbers of everyone on it.
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">The IRS, from you.</strong>{" "}Offices that e-file individual returns must
                    report a security incident &quot;as soon as possible but not later than the next business day after
                    confirmation of the incident.&quot; That covers an event that can lead to unauthorized disclosure, misuse or modification of
                    taxpayer information.{" "}
                    <Cite s={G.irs1345} />{" "}
                    It doesn&apos;t say whether a faked bank change alone counts. We&apos;d call{" "}
                    <Src s={G.irsLiaison}>your IRS Stakeholder Liaison</Src>{" "}
                    and ask. This contact is for you, so don&apos;t send clients there. <Cite s={G.irsBreach} />
                  </>,
                  <>
                    <strong className="text-white">The FTC, your state and other clients.</strong>{" "}If client information got
                    out of your office, use{" "}
                    <TextLink href="/blog/tax-office-data-breach-who-to-tell">our list of who to tell, and by when</TextLink>. An
                    attorney can say which state laws apply.
                  </>,
                  <>
                    <strong className="text-white">The client&apos;s own protection.</strong>{" "}If their Social Security number
                    was exposed, the IRS advice is to get an{" "}
                    <TextLink href="/blog/client-ip-pins-tax-preparer">Identity Protection PIN</TextLink>, which helps stop
                    someone else from filing a return in their name. <Cite s={G.irsBreach} />{" "}
                    They can also ask the three credit bureaus for a freeze. If their real bank details were in the email, they
                    should tell their bank.
                  </>,
                  <>
                    <strong className="text-white">Form 14039 can usually wait.</strong>{" "}The IRS says clients should send this
                    identity theft form only if they get an IRS notice or their e-filed return is rejected as a duplicate.{" "}
                    <Cite s={G.irsDataTheft} />
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "A call-back card for the next bank change",
          body: (
            <>
              <P>
                One phone call to a number you already had can catch this kind of request. The FBI says to check account changes
                through a second channel. <Cite s={S.ic3Email} />{" "}
                The IRS suggested the same in 2018:
                &quot;Consider a verbal confirmation by phone&quot; when a client asks for &quot;last-minute changes to their
                refund destination.&quot; <Cite s={S.irsVerbal} />
              </P>
              <P>
                A call can still fail if a thief has taken over the client&apos;s phone number. So the card also asks for a code word
                or an office visit, which is our suggestion.{" "}
                <TextLink href="/blog/is-this-caller-really-your-client#how-to-set-up-a-code-word-with-each-client">
                  How to set up a code word
                </TextLink>.
              </P>
              <P>Print this and keep it by each phone. Our estimate is five minutes per change made by phone.</P>
              <CopyText title="Call-back card and log line" text={CARD} />
              <Example title="Example: two log lines from a made-up office">
                <P>
                  <strong className="text-white">Refused.</strong>{" "}Feb. 9, 10:15 a.m. Client: R. Sample. Request came by email.
                  Called the cell number from last year&apos;s intake sheet. Spoke to R. Sample, who didn&apos;t send it. New
                  account ends 0000. Not changed. Told the owner. Called by Dana.
                </P>
                <P>
                  <strong className="text-white">Changed.</strong>{" "}Feb. 11, 2:40 p.m. Client: T. Example. Request came through
                  the portal. Called the home number on file since 2023. Spoke to T. Example, who gave the code word
                  and read the numbers from a check. All digits matched. New account ends 1111, in the client&apos;s name. Called by Dana.
                </P>
              </Example>
              <P>
                Keep the log with your security records, and add the call-back rule to{" "}
                <TextLink href="/blog/what-is-a-wisp">your written security plan</TextLink>. If you&apos;re not sure the voice on
                the phone is your client, see{" "}
                <TextLink href="/blog/is-this-caller-really-your-client">how to check a caller</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "client-return-rejected-already-filed";
export const metadata = guideMetadata(SLUG);

const S = {
  form14039: { label: "Form 14039", href: "https://www.irs.gov/pub/irs-pdf/f14039.pdf" },
  form8948: { label: "Form 8948", href: "https://www.irs.gov/pub/irs-pdf/f8948.pdf" },
  whenToFile: {
    label: "the IRS on when to file Form 14039",
    href: "https://www.irs.gov/newsroom/when-to-file-an-identity-theft-affidavit",
  },
  victimHelp: {
    label: "the IRS on how it helps identity theft victims",
    href: "https://www.irs.gov/individuals/how-irs-id-theft-victim-assistance-works",
  },
  individuals: {
    label: "the IRS identity theft guide for individuals",
    href: "https://www.irs.gov/identity-theft-central/identity-theft-guide-for-individuals",
  },
  professionals: {
    label: "the IRS identity theft page for tax professionals",
    href: "https://www.irs.gov/identity-theft-central/identity-theft-information-for-tax-professionals",
  },
  staffManual: {
    label: "the IRS manual on identity theft, 25.23.2",
    href: "https://www.irs.gov/irm/part25/irm_25-023-002r",
  },
  dependents: {
    label: "the IRS on dependents already claimed",
    href: "https://www.irs.gov/identity-theft-fraud-scams/identity-theft-dependents",
  },
  pinQuestions: {
    label: "IRS questions and answers on IP PINs",
    href: "https://www.irs.gov/identity-theft-fraud-scams/frequently-asked-questions-about-the-identity-protection-personal-identification-number-ip-pin",
  },
  getPin: {
    label: "the IRS page for getting an IP PIN",
    href: "https://www.irs.gov/identity-theft-fraud-scams/get-an-identity-protection-pin",
  },
  efileRule: {
    label: "IRS questions and answers on the e-file requirement",
    href: "https://www.irs.gov/e-file-providers/frequently-asked-questions-e-file-requirements-for-specified-tax-return-preparers-sometimes-referred-to-as-the-e-file-mandate",
  },
  amend: { label: "IRS Topic 308 on amended returns", href: "https://www.irs.gov/taxtopics/tc308" },
  instructions: { label: "the Form 1040 instructions", href: "https://www.irs.gov/pub/irs-pdf/i1040gi.pdf" },
  whereToFile: {
    label: "IRS mailing addresses for paper returns",
    href: "https://www.irs.gov/filing/where-to-file-paper-tax-returns-with-or-without-a-payment",
  },
  fraudCopy: {
    label: "the IRS on getting a copy of a fraudulent return",
    href: "https://www.irs.gov/individuals/instructions-for-requesting-copy-of-fraudulent-returns",
  },
  drakeAccepted: {
    label: "Drake on returns already accepted",
    href: "https://kb.drakesoftware.com/kb/Drake-Tax/10599.htm",
  },
  drakeDependents: {
    label: "Drake on duplicate dependents",
    href: "https://kb.drakesoftware.com/kb/Drake-Tax/18623.htm",
  },
  drakeCodes: { label: "Drake's list of common rejects", href: "https://kb.drakesoftware.com/kb/Drake-Tax/13833.htm" },
  intuitCode: {
    label: "Intuit on reject R0000-902-01",
    href: "https://accountants.intuit.com/support/en-us/help-article/printers-printing/e-file-reject-code-r0000-902-01-taxpayer-tin-must/L1NmpkvAS_US_en_US",
  },
} as const satisfies Record<string, Source>;

const MESSAGE = `Hi [first name],

The IRS rejected your [year] tax return when we e-filed it on [date]. Your return has not been filed yet.

The reject code is [code]. It means the IRS already accepted a return for [year] with [your / your spouse's] Social Security number on it. We checked the number we sent against your card, and it's right. You told us that you didn't file a return and don't know of anyone who filed one for you.

Someone may have used your number. Please do these things:

1. Today, call the IRS at 800-908-4490. Say that your e-filed return was rejected because your Social Security number was already used, and that you didn't file the other return. Ask if they can stop the refund on it.
2. Come in by [date] to sign, in ink, a paper return and Form 14039, the IRS identity theft form. [Your spouse needs to sign the return too.]
3. Send us a copy of any IRS letter you get, and don't throw any away.
4. Please don't send in another return or another Form 14039 on your own. A second form slows the case down.

[You owe (amount). Please pay it by (due date) at IRS.gov/payments. / Your refund may take much longer than usual.]

If you want to be sure this message is from us, call the office number you already have.

[Your name]`;

const NOTE = `REJECTED RETURN: NUMBER ALREADY USED

Client: D. Ortiz (made up). Tax year 2026, Form 1040, single
Sent: Feb 3, 2027, 1:55 pm
Rejected: Feb 3, 2027, 2:10 pm
Code and wording: R0000-902-01, number already used on an accepted return for this year
Whose number: the client's

What we checked
Number compared with Social Security card: matches, 2:20 pm, by R. Lee
Our e-file list: no accepted return for this client. We sent it once
Client asked by phone, 2:45 pm: didn't file, didn't use another preparer or app. Not married. Parents don't claim the client
IP PIN: client has never had one
Letter from the IRS about this: none

What we told the client
By phone Feb 3, 2:45 pm, and by portal message at 3:15 pm: not filed, the code, what it means, next steps
Client called the IRS at 800-908-4490: yes, Feb 3. Client says the agent will try to stop the refund

Paper return
Last day to file on paper: April 15, 2027 (later than Feb 13, which is 10 days after the reject)
Form 14039: signed by the client Feb 5, attached to the back of the return. Not also sent online or by fax
Form 8948: box 4, code R0000-902-01, 0 attempts to resolve
Return signed in ink by client and preparer: Feb 5
Mailed: Feb 5, by the client, to the address on the IRS list. Copy of the mailing receipt in the file
State return: rejected with the federal one. State's paper instructions checked Feb 5, mailed the same day

Our office
Other clients with this reject this season: none
EFIN and PTIN counts checked Feb 3: both match our records
Next check: ask the client about IRS letters on March 5
Note written by: R. Lee`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Check the Social Security number against the card, then ask whether the client, a spouse or another preparer already
          filed. If the number is right and nobody they know filed, tell the client within 24 hours and have them call the IRS at
          800-908-4490 that day. Then file the return on paper with Form 14039.
        </>
      }
      lead={
        <>
          For tax preparers who e-file Form 1040 and just got a reject such as R0000-902-01. If the number that was used belongs
          to a dependent, you can often still e-file. <a href="#if-a-dependent-s-number-was-used" className="text-copper-bright underline underline-offset-4">Go to that part</a>.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.irs1345, S.form14039, S.whenToFile, S.victimHelp, S.individuals, S.staffManual, S.dependents, S.pinQuestions, S.getPin,
        S.form8948, S.efileRule, S.instructions, S.whereToFile, S.amend, S.fraudCopy, S.professionals,
        S.drakeAccepted, S.drakeDependents, S.drakeCodes, S.intuitCode,
      ]}
      related={[
        "did-client-identity-theft-come-from-my-office",
        "client-ip-pins-tax-preparer",
        "irs-identity-letter-client-5071c-4883c",
        "efin-shows-too-many-returns",
      ]}
      next={{ title: "When this return is in the mail, check your own office" }}
      sections={[
        {
          title: "What to do today, in order",
          body: (
            <Numbered
              items={[
                {
                  title: "Read whose number was used",
                  body: (
                    <p>
                      The reject wording says whether it was the taxpayer, the spouse or a dependent. Write down the code, the
                      date and the time. The date matters for the paper deadline.
                    </p>
                  ),
                },
                {
                  title: "Check the number against the Social Security card",
                  body: (
                    <p>
                      Look at the card itself, or your copy of it. Last year&apos;s return could have the same mistake. If you
                      find a typo, fix it and send the return again.
                    </p>
                  ),
                },
                {
                  title: "Look for a return you already sent",
                  body: <p>Search your e-file list for this client. If one copy was accepted, the second one gets rejected.</p>,
                },
                {
                  title: "Call the client",
                  body: (
                    <>
                      <p>
                        Use the phone number in your file. Ask: Did you file this year, even with a free app? Did another
                        preparer? Could your spouse, or a former spouse, have filed and put your number on the return? Could a parent
                        have claimed you?
                      </p>
                      <p>
                        If you can&apos;t fix the reject, IRS rules for e-file offices say you must take “reasonable steps to
                        inform the taxpayer of the rejection within 24 hours.” You must also give them the reject code with an
                        explanation. <Cite s={G.irs1345} />
                      </p>
                    </>
                  ),
                },
                {
                  title: "If nobody they know filed, have the client call the IRS the same day",
                  body: (
                    <>
                      <p>
                        The number is 800-908-4490. <Cite s={S.individuals} />{" "}
                        The IRS manual for its own staff says that when a taxpayer calls about this reject, the employee “can
                        attempt to stop the refund” on the other return. It also says they “only have two or three days” to do
                        it. <Cite s={S.staffManual}>IRM 25.23.2.4.4.1</Cite>
                      </p>
                      <p>
                        It may not work, so don&apos;t wait until the paper return is ready. The IRS lists that line&apos;s hours as
                        Monday to Friday, 7 a.m. to 7 p.m. local time. <Cite s={S.pinQuestions} />
                      </p>
                    </>
                  ),
                },
                {
                  title: "Get the paper return signed and mailed",
                  body: (
                    <p>
                      A rejected return counts as not filed. <Cite s={G.irs1345} />{" "}
                      The sections below cover the forms and the last day to mail it.
                    </p>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Is it a mistake or identity theft?",
          body: (
            <>
              <P>Work down the list and stop at the first row that fits.</P>
              <Table
                caption="Why a client's return is rejected because the Social Security number was already used, and what to do for each cause"
                head={["What you find", "What to do"]}
                body={[
                  [
                    "The number was typed wrong",
                    <>
                      Correct it and e-file again. You don&apos;t need a new signature if total income and adjusted gross income change by no more
                      than $50, and tax, withholding, refund and amount owed by no more than $14. Give the client a copy of the
                      new return. <Cite s={G.irs1345} />
                    </>,
                  ],
                  [
                    "Your office sent it twice",
                    <>
                      Find the accepted copy in your e-file records. If it&apos;s there, the return is filed and you can ignore
                      the second reject. <Cite s={S.drakeAccepted} />{" "}
                      If the accepted copy has a mistake, amend it.
                    </>,
                  ],
                  [
                    "The client or another preparer already filed",
                    <>
                      Get a copy of that return. Don&apos;t mail a second original. If the filing status, income, deductions,
                      credits or tax need to change, use Form 1040-X. <Cite s={S.amend} />
                    </>,
                  ],
                  [
                    "A spouse or former spouse filed a joint return with your client on it",
                    <>
                      Ask whether your client agreed to a joint return and signed it. If they did, it&apos;s their return. If
                      they didn&apos;t, or they disagree about it, suggest an attorney before anyone files. We didn&apos;t find
                      an IRS page that settles this for a preparer.
                    </>,
                  ],
                  [
                    "A parent or someone else claimed your client as a dependent",
                    <>
                      Work out who is right first. If your client can be claimed, their own return has to say so. If they
                      can&apos;t be, Drake says the return can be e-filed again with your client&apos;s IP PIN, for tax year 2024
                      and later. <Cite s={S.drakeDependents} />{" "}
                      The part on dependents below says how to get one.
                    </>,
                  ],
                  [
                    "Your client's child or other dependent was already claimed, or filed their own return",
                    "Don't go straight to paper or Form 14039. See the part on dependents below.",
                  ],
                  [
                    "The number is right, and nobody they know filed",
                    <>
                      Treat it as possible identity theft. Have the client call the IRS today, then file on paper with Form 14039.
                      The IRS lists this reject as a sign of it, once you&apos;ve ruled out an error in the number.{" "}
                      <Cite s={S.whenToFile} />
                    </>,
                  ],
                ]}
              />
              <H>What the reject codes say</H>
              <P>
                These are common ones, as two software makers describe them. Codes change, so go by the wording on your own
                screen.
              </P>
              <Table
                caption="IRS e-file reject codes for a Social Security number that was already used, and whose number each one is about"
                head={["Code", "What it's about"]}
                body={[
                  [
                    "R0000-902 or IND-452",
                    <>
                      The main taxpayer&apos;s number is on a return already accepted for the same year.{" "}
                      <Cite s={[S.intuitCode, S.drakeCodes]} />
                    </>,
                  ],
                  [
                    "IND-508, IND-510 or IND-511",
                    <>
                      The main taxpayer is listed as the spouse on another return, or the spouse is the main taxpayer on
                      another one. Ask how each spouse filed. <Cite s={S.drakeCodes} />
                    </>,
                  ],
                  [
                    "IND-507",
                    <>
                      A dependent on this return was already claimed on another one. <Cite s={S.drakeCodes} />
                    </>,
                  ],
                  [
                    "IND-517",
                    <>
                      A dependent filed their own return and didn&apos;t say someone else can claim them.{" "}
                      <Cite s={S.drakeCodes} />
                    </>,
                  ],
                  [
                    "IND-180 to IND-183",
                    <>
                      A different problem. An IP PIN is missing or wrong. Get the right one from the client and e-file again.{" "}
                      <Cite s={[S.drakeCodes, S.pinQuestions]} />
                    </>,
                  ],
                ]}
              />
              <P>
                An IP PIN is a six-digit number the IRS gives a taxpayer to protect their return.{" "}
                <TextLink href="/blog/client-ip-pins-tax-preparer">How to collect and store clients&apos; IP PINs</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "How long you have after a reject",
          body: (
            <>
              <P>
                These limits come from <TextLink href={G.irs1345.href}>IRS Publication 1345</TextLink>, the rules for offices that
                e-file individual returns. The last two apply when you first sent the return on or before its due date.
              </P>
              <Table
                caption="Time limits in IRS Publication 1345 after an individual return is rejected"
                head={["What has to happen", "Time limit", "If the due date is April 15, 2027"]}
                body={[
                  [
                    "Tell the client about a reject you can't fix",
                    "Within 24 hours",
                    "Rejected Tuesday at 4 pm: tell them by Wednesday at 4 pm.",
                  ],
                  [
                    "Fix the return and e-file it again",
                    "By the fifth calendar day after the due date",
                    "April 20, 2027.",
                  ],
                  [
                    "File on paper instead",
                    "By the due date, or 10 calendar days after the IRS gives notice of the reject, whichever is later",
                    "Rejected February 3: April 15. Rejected April 14: April 24.",
                  ],
                ]}
              />
              <P>
                April 24, 2027 is a Saturday. The publication doesn&apos;t say what happens when the tenth day falls on a weekend,
                so mail it by that Friday. If the paper return goes in after the due date, include a note saying why.
                We suggest putting the reject code and date in it. Keep proof of the reject in your own file.
              </P>
              <P>
                If the client owes, have them pay by the original due date at IRS.gov/payments. More time to file isn&apos;t
                more time to pay. <Cite s={G.irs1345} />{" "}
                Don&apos;t count on a bank payment you set up inside the rejected return.
              </P>
            </>
          ),
        },
        {
          title: "What goes in the envelope",
          body: (
            <>
              <List
                items={[
                  <>
                    <strong className="text-white">The full paper return, signed.</strong>{" "}The client signs and dates it. On a
                    joint return, both spouses sign. A paid preparer signs too. The client has to sign by
                    hand. An electronic or typed signature isn&apos;t valid on a paper Form 1040, so the Form 8879 they signed
                    for e-file won&apos;t do. <Cite s={S.instructions} />
                  </>,
                  <>
                    <strong className="text-white">The client&apos;s IP PIN, if they have one.</strong>{" "}It goes in the signature
                    area. <Cite s={S.pinQuestions} />{" "}
                    IRS staff are told that a client whose number was already used must file on paper even if they used
                    their IP PIN. <Cite s={S.staffManual}>IRM 25.23.2.9.5</Cite>
                  </>,
                  <>
                    <strong className="text-white">Form 14039, at the back.</strong>{" "}Only if you think it&apos;s identity theft,
                    and only if they haven&apos;t already sent one. <Cite s={S.form14039} />
                  </>,
                  <>
                    <strong className="text-white">Form 8948.</strong>{" "}This tells the IRS why a preparer didn&apos;t e-file. It
                    applies if your firm expects to file 11 or more individual, trust and estate income tax returns in the year.
                    Check box 4, then enter the reject code and how many times you tried to fix it. <Cite s={S.form8948} />{" "}
                    If the number was right and there was nothing to fix, enter zero. The IRS gives that answer for a similar
                    reject. <Cite s={S.efileRule} />
                  </>,
                ]}
              />
              <P>
                Mail it to the address where the client would normally file a paper return.{" "}
                <Cite s={S.whereToFile} />{" "}
                The Fresno address and the fax number on Form 14039 are not for tax returns. Mail it at the post office
                counter, ask for a dated receipt and tracking, and keep the receipt. Only some
                UPS, FedEx and DHL services count for the IRS mailing deadline, and they can&apos;t deliver to a P.O. box.{" "}
                <Cite s={S.instructions} />
              </P>
              <P>
                Check the state return as well. If you sent it linked to the federal return, it was turned away too, and the state
                doesn&apos;t know. <Cite s={G.irs1345} />{" "}
                Look up the state&apos;s own steps for a paper return and for identity theft.
              </P>
            </>
          ),
        },
        {
          title: "Who signs Form 14039, and when not to send it",
          body: (
            <>
              <P>
                The person whose number was used signs it, under penalty of perjury. You can help fill it in. The form lets
                someone with a Form 2848 power of attorney sign when the taxpayer is “unable to complete this form.”{" "}
                <Cite s={S.form14039} />{" "}
                The form doesn&apos;t say what counts as unable, so we suggest having the client sign. If they can&apos;t, ask an
                attorney before you sign for them.
              </P>
              <P>
                If the client is reporting their own number, check box 1 in Section A and box 1 in Section B. On a
                joint return, the form is for the spouse whose number was used. If both were used,
                the form has a box to say so, but the IRS manual says to file one for each. <Cite s={S.staffManual}>IRM 25.23.2.3</Cite>
              </P>
              <P>
                Send it one way only. The IRS prefers its online form. If the client can&apos;t e-file because the number was used, the
                form&apos;s mailing instructions say to attach it to the back of the paper return. If they already sent it online,
                leave it out of the envelope. <Cite s={S.form14039} />
              </P>
              <H>Don&apos;t send Form 14039 if</H>
              <List
                items={[
                  <>
                    The client got Letter 5071C, 4883C or 5747C. They follow the letter instead. <Cite s={S.whenToFile} />{" "}
                    <TextLink href="/blog/irs-identity-letter-client-5071c-4883c">What you can do about those letters</TextLink>.
                  </>,
                  <>
                    They already sent one for this, including through IdentityTheft.gov. <Cite s={S.individuals} />
                  </>,
                  <>
                    A parent or guardian used a dependent&apos;s number on a tax return. The form says “this is not identity theft.”{" "}
                    <Cite s={S.form14039} />
                  </>,
                  <>
                    The number that was used is a business&apos;s EIN. That has its own form, 14039-B. <Cite s={S.individuals} />{" "}
                    <TextLink href="/blog/business-client-ein-stolen-letter-6042c">Help with a stolen EIN</TextLink>.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "If a dependent's number was used",
          body: (
            <>
              <P>
                You can often still e-file. For tax year 2024 and later, the IRS accepts the second return if the main taxpayer on
                it has a current IP PIN and you enter it. The dependent doesn&apos;t need one, unless the IRS already gave them
                one. <Cite s={S.pinQuestions} />
              </P>
              <Numbered
                items={[
                  { title: "Check the dependent's number and name", body: <p>Use the card, as you did above.</p> },
                  {
                    title: "Ask who else could have claimed them",
                    body: (
                      <p>
                        It could be the other parent, a grandparent, or a student who filed their own return. Then check the
                        rules on who can claim the dependent. The IRS won&apos;t say who claimed them. <Cite s={S.dependents} />
                      </p>
                    ),
                  },
                  {
                    title: "If your client has the right to claim them, get your client's IP PIN",
                    body: (
                      <p>
                        The fastest way is the client&apos;s own IRS online account. The IRS says its online
                        IP PIN system is offline until mid-January 2027. <Cite s={S.getPin} />{" "}
                        <TextLink href="/blog/client-ip-pins-tax-preparer">What to do while it&apos;s down</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "E-file again with the IP PIN, or file on paper",
                    body: (
                      <p>
                        Returns for years before 2024 have to go on paper. Either way, the IRS may write to both people later and
                        ask for proof. <Cite s={S.dependents} />
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                Another IRS page, for preparers, still says a return with this reject must be filed on paper. <Cite s={S.efileRule} />{" "}
                The IP PIN answer was updated October 30, 2026, so we&apos;d follow that one.
              </P>
              <P>
                If nobody the client knows could have claimed the dependent, it may be identity theft. Form 14039 has a box for
                that, and the parent or guardian can sign.
              </P>
            </>
          ),
        },
        {
          title: "What to tell the client",
          body: (
            <>
              <P>
                Call first. Then send this through your portal, so they have the code and the steps in writing. Leave out the Social
                Security number. It&apos;s written for the case where you&apos;ve ruled out the ordinary causes.
              </P>
              <CopyText title="Message to the client" text={MESSAGE} />
              <P>
                Be honest about the wait. The IRS page we read says these cases take 550 days on average, and that calling for a
                status or sending a second form causes delays. <Cite s={S.victimHelp} />{" "}
                If the client gets an IRS letter, they should answer it right away.
              </P>
              <P>
                Once the IRS confirms the identity theft, it gives the client a new IP PIN every year. <Cite s={S.victimHelp} />{" "}
                They&apos;ll need to give it to you each season. After the case is resolved, they can also get a partly
                blacked-out transcript of the false return. <Cite s={S.fraudCopy} />
              </P>
            </>
          ),
        },
        {
          title: "A filled-in note for the client's file",
          body: (
            <>
              <P>
                Write this the same day. It shows when you told the client and how you worked out the paper deadline. The
                client, office and dates here are made up. Replace them with yours.
              </P>
              <CopyText title="File note, filled in for a made-up office" text={NOTE} />
            </>
          ),
        },
        {
          title: "Could the number have come from your office?",
          body: (
            <>
              <P>
                One reject doesn&apos;t tell you where the thief got the number. The IRS does list this reject among the signs that
                a tax office&apos;s data was stolen. <Cite s={S.professionals} />{" "}
                So do two quick checks today:
              </P>
              <List
                items={[
                  "Count how many clients have had this reject this season, or an IRS identity letter they didn't expect.",
                  <>
                    Compare the IRS&apos;s count of returns under your EFIN with your own.{" "}
                    <TextLink href="/blog/efin-shows-too-many-returns">How to check, and what to do if it&apos;s too high</TextLink>.
                  </>,
                ]}
              />
              <P>
                If there&apos;s a second or third client, or your count is off, go to{" "}
                <TextLink href="/blog/did-client-identity-theft-come-from-my-office">how to tell if it came from your office</TextLink>{" "}
                now. If you already know someone got into your files or email, start with{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
              </P>
              <P>
                Your <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>{" "}should name the person who keeps
                this count.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

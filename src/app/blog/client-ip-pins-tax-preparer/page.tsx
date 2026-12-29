import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "client-ip-pins-tax-preparer";
export const metadata = guideMetadata(SLUG);

const S = {
  get: {
    label: "the IRS page on getting an IP PIN",
    href: "https://www.irs.gov/identity-theft-fraud-scams/get-an-identity-protection-pin",
  },
  lost: {
    label: "the IRS page on lost IP PINs",
    href: "https://www.irs.gov/identity-theft-fraud-scams/didnt-receive-or-lost-your-identity-protection-pin-ip-pin",
  },
  faq: {
    label: "the IRS IP PIN questions",
    href: "https://www.irs.gov/identity-theft-fraud-scams/frequently-asked-questions-about-the-identity-protection-personal-identification-number-ip-pin",
  },
  letter: {
    label: "the IRS page on the CP01A letter",
    href: "https://www.irs.gov/individuals/understanding-your-cp01a-notice",
  },
  store: {
    label: "IRS news release IR-2024-200",
    href: "https://www.irs.gov/newsroom/security-summit-identity-protection-pins-irs-online-account-protect-against-tax-related-identity-theft",
  },
  release2025: {
    label: "IRS news release IR-2025-83",
    href: "https://www.irs.gov/newsroom/security-summit-protect-against-tax-identity-theft-with-multi-factor-ids-identity-protection-pins-irs-online-accounts",
  },
  form1040: { label: "the Form 1040 instructions", href: "https://www.irs.gov/pub/irs-pdf/i1040gi.pdf" },
  form15227: { label: "Form 15227", href: "https://www.irs.gov/pub/irs-pdf/f15227.pdf" },
  form8948: { label: "Form 8948", href: "https://www.irs.gov/pub/irs-pdf/f8948.pdf" },
} as const satisfies Record<string, Source>;

const INTAKE = `IRS IDENTITY PROTECTION PIN (IP PIN)

Has the IRS given a six-digit IP PIN to you, your spouse or anyone you claim?
[ ] No   [ ] Not sure   [ ] Yes, for: [names only]

Please don't write the number here, and don't email or text it. The number changes every year. Have this year's number ready when you sign your return, and we'll ask for it then.`;

const REQUEST = `Hi [first name], your return is ready to sign. The IRS needs this year's IP PIN for [name] before we can e-file. It's on the CP01A letter from the IRS, or on the Profile page of your IRS online account. [For a child under 18: it's only on the letter.] [If the IRS tool is down, say so here.]

Please don't reply with the number. Call us at the office number you already have, or bring the letter when you come in to sign. We can't get the number from the IRS for you.`;

const PLAN = `CLIENT IP PINS

Our intake form asks who has an IP PIN. It does not ask for the number.

We ask for the number when the return is ready to sign. We take it in person, or by phone when the client calls our office number. If we call first, we tell the client they can hang up and call us back at the number they already have. If neither works, the client may use [portal name].

The person preparing the return types the number straight into [tax software]. We don't keep it in email, texts, notes, spreadsheets, calendars or call recordings, and we don't scan the CP01A letter into the client's file. If a client sends the number another way, we enter it and delete the message the same day, including from the trash.

The filed return in [tax software] may still hold the number. Only [names or roles] can open filed returns. Copies and backups are kept in [places] and protected by [how].

[Name] checks [monthly] that no list of IP PINs has been started.

Approved by [name] on [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Ask at intake who has an IP PIN, but collect the number only when the return is ready to sign. Type it straight into
          the return and don&apos;t keep it anywhere else. If a client has lost it, they must get it from the IRS. You
          can&apos;t get it for them.
        </>
      }
      lead={
        <>
          For tax offices that e-file individual returns. An IP PIN is a six-digit number from the IRS that helps stop someone
          else from filing with a person&apos;s Social Security number or ITIN.
        </>
      }
      read="December 28, 2026"
      sources={[S.get, S.lost, S.faq, S.letter, S.store, S.release2025, S.form1040, S.form15227, S.form8948, G.irs1345, G.ftcParts]}
      related={[
        "client-return-rejected-already-filed",
        "is-this-caller-really-your-client",
        "collect-ssn-with-online-form",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "See how your office handles client numbers" }}
      sections={[
        {
          title: "What to do when an IP PIN is lost, missing or rejected",
          body: (
            <>
              <P>
                The IRS online tool is down for maintenance from November 16, 2026 until mid-January 2027.{" "}
                <Src s={S.get}>Check whether it&apos;s back</Src> before you send a client there. The steps below that use the
                online account, or ask for a lost number by mail, have to wait until then.
              </P>
              <Table
                caption="Client IP PIN problems, who has to act, and what to do"
                head={["What happened", "Who acts", "What to do"]}
                body={[
                  [
                    "An adult lost their IP PIN",
                    "The person it belongs to",
                    <>
                      Look in the IRS app or their IRS online account, on the Profile page. If they can&apos;t get in, call the
                      IRS at 800-908-4490. After checking who they are, the IRS mails the number within 21 days to the address it
                      has on file. It won&apos;t mail one to someone who joined for the first time this calendar year.{" "}
                      <Cite s={S.lost} />
                    </>,
                  ],
                  [
                    "No letter came",
                    "The person it belongs to",
                    <>
                      They may not be due one. The IRS doesn&apos;t mail the letter, called a CP01A, to people who joined online
                      after 2019, have no valid address on file, or haven&apos;t filed in the last three years. They look online
                      or call, as above. <Cite s={S.lost} />
                    </>,
                  ],
                  [
                    "A child under 18 has an IP PIN and it's lost",
                    "The parent or guardian",
                    <>
                      Call 800-908-4490 and ask for it to be mailed again. A child&apos;s number can&apos;t be looked up online. A
                      paper return doesn&apos;t need a dependent&apos;s number.{" "}
                      <Cite s={[S.lost, S.faq]} />
                    </>,
                  ],
                  [
                    "A child under 18 wants an IP PIN for the first time",
                    "The parent or guardian",
                    <>
                      Send <Src s={S.form15227} />, which has income limits, or book a visit to an IRS Taxpayer Assistance Center.
                      Don&apos;t use the form for a lost number. <Cite s={S.faq} />
                    </>,
                  ],
                  [
                    "E-file rejected because someone already claimed the dependent",
                    "The first taxpayer listed on your client's return",
                    <>
                      Check that your client has the right to claim them. That taxpayer then needs an IP PIN. You add it and send
                      the return again. The dependent needs one only if the
                      IRS already gave them one. This works for 2024 and later returns. <Cite s={S.faq} />
                    </>,
                  ],
                  [
                    "The online tool is down",
                    "Your client, with you",
                    <>
                      Look for a mailed CP01A letter. If there isn&apos;t one, wait for the tool or file on paper. The IRS
                      can&apos;t mail a lost number again during the yearly shutdown. <Cite s={S.lost} />
                    </>,
                  ],
                ]}
              />
              <P>
                The IRS says tax professionals “cannot obtain an IP PIN on behalf of clients.” <Cite s={S.store} />{" "}
                Don&apos;t sign in as the client to look it up, either. Here&apos;s{" "}
                <TextLink href="/blog/use-client-login-irs-bank-quickbooks">what to do when a client offers their login</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Whose IP PIN goes on the return, and on which forms",
          body: (
            <>
              <P>
                On an e-filed return, enter the IP PIN of every person who has one: taxpayer, spouse and dependents. If one is
                wrong or missing, the IRS rejects the return. <Cite s={S.faq} />
              </P>
              <Table
                caption="Where each person's IP PIN goes on e-filed and paper federal returns"
                head={["Whose IP PIN", "E-filed return", "Paper return"]}
                body={[
                  ["Taxpayer or spouse", "With that person's Social Security number, where your software asks", "In the Identity Protection PIN box beside that person's signature"],
                  ["Dependent", "On Form 1040, and on Form 2441 and Schedule EIC if the return has them", "Not needed"],
                ]}
              />
              <P>
                The IRS explains both in <Src s={S.faq} /> and on <Src s={S.letter} />.
              </P>
              <Example title="A made-up family of four">
                <P>
                  Ana and Luis file jointly. Ana has an IP PIN and Luis doesn&apos;t. Their son Leo has one, and their daughter Mia
                  doesn&apos;t. The return includes Form 2441 and Schedule EIC, with Leo on both.
                </P>
                <P>
                  To e-file, the office enters Ana&apos;s number with her Social Security number. It enters Leo&apos;s on Form 1040,
                  Form 2441 and Schedule EIC. The IP PIN boxes for Luis and Mia stay empty.
                </P>
              </Example>
              <P>Three mix-ups to avoid:</P>
              <List
                items={[
                  <>
                    <strong>Last year&apos;s number.</strong> Each number works for one calendar year. A 2025 return filed in 2027
                    needs the 2027 number. <Cite s={S.get} />
                  </>,
                  <>
                    <strong>The e-file signature PIN.</strong> That one has five digits. The IP PIN has six, and it comes from the
                    IRS. <Cite s={S.form1040} />
                  </>,
                  <>
                    <strong>State returns and extensions.</strong> Don&apos;t put the IRS number on a state return or Form 4868. An
                    amended return, Form 1040-X, does need it. <Cite s={S.faq} />
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "What to do after an IP PIN rejection",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Find out whose number is the problem",
                    body: (
                      <p>
                        The reject code shows whether it&apos;s the taxpayer, the spouse or a dependent. A person can have an IP PIN
                        without knowing, because the IRS enrolls some identity theft victims itself. <Cite s={S.faq} />
                      </p>
                    ),
                  },
                  {
                    title: "Tell the client within 24 hours",
                    body: (
                      <p>
                        If you can&apos;t fix the rejection, the IRS e-file rules say you must take reasonable steps to tell the
                        client within 24 hours. Give them the reject rule and explain what it means. <Cite s={G.irs1345} />
                      </p>
                    ),
                  },
                  {
                    title: "Add the right number and send it again",
                    body: (
                      <p>
                        If the dollar amounts don&apos;t change, the client doesn&apos;t have to sign again. If they do change,
                        check the small limits in <Src s={G.irs1345} />. Either way, give the client a copy of the corrected return.
                      </p>
                    ),
                  },
                  {
                    title: "Watch the due date",
                    body: (
                      <p>
                        A return first sent on time still counts as on time if you fix it and resend it by the fifth calendar day
                        after the due date. If it has to go on paper, the client has until the due date or ten calendar days after
                        the rejection, whichever is later. Include a note saying why it&apos;s late. <Cite s={G.irs1345} />
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If the code says a return was already filed under the client&apos;s own number, that&apos;s a different problem. Use{" "}
                <TextLink href="/blog/client-return-rejected-already-filed">the steps for a return that was already filed</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "When a dependent was already claimed: who needs the IP PIN",
          body: (
            <>
              <P>
                The IRS looks for a valid IP PIN from the primary taxpayer, the first person listed on the return. With it, the IRS
                won&apos;t reject the return for a duplicate dependent. Getting a new number for the child isn&apos;t what fixes it.
              </P>
              <P>
                If the child already has an IP PIN, you still have to enter it, along with the primary taxpayer&apos;s.{" "}
                <Cite s={S.faq} />
              </P>
              <P>
                An accepted return doesn&apos;t settle who may claim the child. Go over that with your client before you send it
                again.
              </P>
            </>
          ),
        },
        {
          title: "What to do while the IRS tool is down",
          body: (
            <>
              <P>
                The IRS shuts the tool every year, usually from November to mid-January. CP01A letters go out from mid-December
                through early January, so a client who gets one by mail may have the new number before the tool is back.{" "}
                <Cite s={[S.lost, S.faq]} />
              </P>
              <P>
                A client who can&apos;t get the number online or by mail can file a paper return without it. The IRS will check that
                they filed it, which may delay the refund. If the tool is due back soon, waiting to e-file may be easier. Look at
                the due date first. <Cite s={S.lost} />
              </P>
              <P>
                If your office is required to e-file, <Src s={S.form8948} /> goes with the paper return to say why it wasn&apos;t
                e-filed. Line 4 is for a rejection that couldn&apos;t be fixed. It asks for the reject code and how many times you
                tried.
              </P>
              <P>
                The IRS page doesn&apos;t say whether Form 15227 can be sent online during the shutdown. The form itself
                gives a mailing address and a fax number.
              </P>
            </>
          ),
        },
        {
          title: "How to receive a client's IP PIN safely",
          body: (
            <>
              <P>
                The IRS tells clients to share the number with their tax professional only when they&apos;re “ready to sign and submit”
                the return. <Cite s={S.get} />{" "}
                So ask who has one at intake, and ask for the number at signing. These are our suggestions, safest first:
              </P>
              <Named
                items={[
                  {
                    name: "In person",
                    body: "The client shows you the letter or their IRS app. You type the number into the return and hand the letter back without scanning it.",
                  },
                  {
                    name: "By phone, when the client calls you",
                    body: (
                      <>
                        Ask them to call the office number they already have. The IRS warns people about calls asking for their IP
                        PIN, so if you call first, tell them they can hang up and call you back. Type the digits in as they read
                        them, then have them read the number again. Don&apos;t say it aloud in a shared room. Turn off call recording and note-taking tools,
                        and don&apos;t ask for it by voicemail.
                      </>
                    ),
                  },
                  {
                    name: "Through your client portal",
                    body: "Use this if the first two won't work. Enter the number, then delete the message or file. Ask the portal's maker how long deleted items are kept.",
                  },
                ]}
              />
              <P>
                Don&apos;t write the number in email, texts, client notes, a spreadsheet, a calendar or on a sticky note. Leave it
                off your intake form and organizer. If a client emails it anyway, enter it, then delete the message from your inbox
                and trash.
              </P>
              <P>
                The IRS won&apos;t call, email or text you or your client to ask for an IP PIN. If someone claiming to be the IRS
                does, it&apos;s a scam.{" "}
                <Cite s={S.store} />{" "}
                If someone who says they&apos;re a client asks you to read theirs out, send them to the IRS account or their letter.
              </P>
            </>
          ),
        },
        {
          title: "Can you store IP PINs in your tax software?",
          body: (
            <>
              <P>
                The IRS advice is short: “Tax professionals should never store clients&apos; IP PINs on computer systems.” The reason
                it gives is to lower the risk to clients if a thief gets into your system. It comes from a July 2024 news release,
                so it&apos;s advice and not a regulation. <Cite s={S.store} />{" "}
                The IRS&apos;s <Src s={S.release2025}>August 2025 release on IP PINs</Src> doesn&apos;t repeat that line. We found
                nothing that takes it back.
              </P>
              <P>
                There&apos;s a catch. You have to type the number into the return to e-file it, so your saved copy of that return may
                still hold it. The IRS also requires e-file offices to keep a complete copy of the electronic part of each return until
                the end of the calendar year. <Cite s={G.irs1345} />
              </P>
              <P>
                We found nothing from the IRS that explains how those two fit together. Our reading is to keep the filed return as it
                is and keep no other copy. Don&apos;t change a filed return just to remove the number. Then do this:
              </P>
              <List
                items={[
                  <>
                    <strong>Ask your software&apos;s maker</strong> whether the number stays in the filed return, prints on the
                    client&apos;s copy, goes into backups, or carries into next year&apos;s file. We couldn&apos;t confirm this for
                    each program.
                  </>,
                  <>
                    <strong>Limit who can open filed returns.</strong> The FTC Safeguards Rule already requires you to control who can
                    open client information and to encrypt it. If encryption isn&apos;t feasible, the person in charge of your
                    security plan can approve another protection. <Cite s={G.ftcParts} />
                  </>,
                  <>
                    <strong>Check the PDF before you send it.</strong> If the number shows, treat that copy with the same care as a
                    Social Security number.
                  </>,
                  <>
                    <strong>Clear out old lists.</strong> If you have a spreadsheet of IP PINs, delete it, and empty the trash.
                  </>,
                ]}
              />
              <P>
                An old number won&apos;t work for filing after its calendar year ends. If someone may have broken in while you held
                current ones, start with{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell about a data breach</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Wording for your intake form, your clients and your plan",
          body: (
            <>
              <P>The intake question asks who has a number and leaves no space to write it.</P>
              <CopyText title="Intake form question" text={INTAKE} />
              <CopyText title="Message when the return is ready" text={REQUEST} />
              <P>
                This part goes in your{" "}
                <TextLink href="/blog/what-is-a-wisp">written information security plan</TextLink>. Change anything that isn&apos;t
                true in your office.
              </P>
              <CopyText title="Client IP PINs" text={PLAN} />
            </>
          ),
        },
      ]}
    />
  );
}

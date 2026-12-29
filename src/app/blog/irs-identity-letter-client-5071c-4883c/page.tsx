import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "irs-identity-letter-client-5071c-4883c";
export const metadata = guideMetadata(SLUG);

const S = {
  letter5071: {
    label: "the IRS on the CP5071 series",
    href: "https://www.irs.gov/individuals/understanding-your-cp5071-series-notice",
  },
  letter4883: {
    label: "the IRS on Letter 4883C",
    href: "https://www.irs.gov/individuals/understanding-your-letter-4883c",
  },
  letter5747: {
    label: "the IRS on Letter 5747C",
    href: "https://www.irs.gov/individuals/understanding-your-letter-5747c",
  },
  letter5447: {
    label: "the IRS on the CP5447 series",
    href: "https://www.irs.gov/individuals/understanding-your-cp5447-series-notice",
  },
  letter4464: {
    label: "the IRS on Letter 4464C",
    href: "https://www.irs.gov/individuals/understanding-your-letter-4464c",
  },
  verify: {
    label: "the IRS online verification page",
    href: "https://www.irs.gov/identity-theft-fraud-scams/verify-your-return",
  },
  manualLetters: {
    label: "the IRS manual on these letters, 25.25.6",
    href: "https://www.irs.gov/irm/part25/irm_25-025-006r",
  },
  manualTheft: {
    label: "the IRS manual on identity theft, 25.23.2",
    href: "https://www.irs.gov/irm/part25/irm_25-023-002r",
  },
  poaHelp: { label: "the Form 2848 instructions", href: "https://www.irs.gov/pub/irs-pdf/i2848.pdf" },
  poaSend: {
    label: "the IRS on sending Form 2848",
    href: "https://www.irs.gov/tax-professionals/submit-forms-2848-and-8821-online",
  },
  notices: {
    label: "the IRS notice and letter search",
    href: "https://www.irs.gov/individuals/understanding-your-irs-notice-or-letter",
  },
  reallyIrs: {
    label: "the IRS on how it contacts people",
    href: "https://www.irs.gov/help/how-to-know-if-its-really-the-irs",
  },
  professionals: {
    label: "the IRS identity theft page for tax professionals",
    href: "https://www.irs.gov/identity-theft-central/identity-theft-information-for-tax-professionals",
  },
} as const satisfies Record<string, Source>;

const MESSAGE = `Hi [first name], the IRS holds some returns until the person named on them proves who they are. Your letter is number [letter number], for tax year [year].

Please don't throw it away, and please don't text or email a picture of it. Call me at [office phone number], or bring it in.

I'll have your returns and forms ready for you. You'll need to [verify online / be on the phone call / go to the IRS office in person]. Until that's done, the IRS won't finish your return or send a refund.

If you did not file a return for [year], call me today.`;

const PACKING = `WHAT TO HAVE FOR YOUR IRS IDENTITY CHECK

Client: [name]     Letter number: [number]     Tax year on the letter: [year]
How to answer: [online / phone number printed on the letter / in-person appointment on (date, time, place)]

PAPERS, FOR ONLINE, PHONE OR IN PERSON
[ ] The IRS letter, every page
[ ] Your full [year] tax return, the one the letter asks about
[ ] Your full tax return for an earlier year: [year]
[ ] The papers behind both returns: W-2s, 1099s, Schedule C or F if you have one

ANSWERS TO FIND ON THE RETURN BEFORE YOU START
[ ] The address printed on the return
[ ] The overpaid amount in the Refund section of the return. Use this one, not the smaller amount left after fees
[ ] How the refund was to be paid: check, bank deposit, or applied to next year
[ ] The bank routing and account numbers printed on the return
[ ] If you owed: the balance due, and any estimated payments you made

FOR AN IN-PERSON VISIT, ALSO BRING THE REAL ITEMS, NOT COPIES OR PHONE PICTURES
[ ] A current driver's license, state ID or passport
[ ] One more item, such as a Social Security card, birth certificate, voter registration card, car title, a lease with your current address, or a utility bill that matches your ID

AFTERWARD
[ ] Write down the date, and what the IRS said would happen next
[ ] Tell us: [office name and phone number]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Only partly. With Letter 5747C, a client who filed must prove who they are in person, even if you have a power of
          attorney. With 5071C or 4883C, a CPA, enrolled agent or attorney with a Form 2848 for the right years can
          call for the client. Other preparers should plan on the client being on the call, and can help them find the answers.
        </>
      }
      lead={
        <>
          For tax preparers whose client got Letter 5071C, 4883C, 5747C or a similar one. If nobody filed the return it asks
          about, the client should tell the IRS today.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.letter5071, S.letter4883, S.letter5747, S.letter5447, S.letter4464, S.verify, S.manualLetters, S.manualTheft,
        S.poaHelp, S.poaSend, S.notices, S.reallyIrs, S.professionals, G.irsBreach,
      ]}
      related={[
        "client-return-rejected-already-filed",
        "did-client-identity-theft-come-from-my-office",
        "is-this-caller-really-your-client",
        "client-ip-pins-tax-preparer",
      ]}
      next={{ title: "When this is settled, see what else your plan should cover" }}
      sections={[
        {
          title: "First: did anyone file the return in the letter?",
          body: (
            <>
              <P>
                The letter means the IRS has a tax return with your client&apos;s number on it and has stopped to ask whether
                it&apos;s really theirs. Look at the tax year on the letter. Then check your e-file acknowledgments for that
                client and year, and ask the client whether they filed it themselves or with someone else.
              </P>
              <Table
                caption="What to do with an IRS identity letter, depending on who filed the return"
                head={["What you find", "What it means", "What the client does"]}
                body={[
                  [
                    "You filed it, and the IRS accepted it",
                    "The letter is probably about your return. The IRS still has to check that nobody changed it.",
                    "Verifies, using the return you filed. Give them the papers listed below.",
                  ],
                  [
                    "The client filed it another way",
                    "The letter may be about that return, and you may not have a copy.",
                    "Gets a copy from the software or the other preparer, then verifies.",
                  ],
                  [
                    "Nobody filed it",
                    "Someone may have used the client's identity.",
                    "Tells the IRS today. Follow the steps below.",
                  ],
                  [
                    "Your software shows a return you don't remember sending",
                    "Someone may have used your office's login.",
                    <>
                      Waits while you check with everyone in your office. If nobody sent it, the client tells the IRS it
                      isn&apos;t theirs, and you{" "}
                      <TextLink href="/blog/efin-shows-too-many-returns">check your EFIN today</TextLink>.
                    </>,
                  ],
                ]}
              />
              <H>If nobody filed it</H>
              <Numbered
                items={[
                  {
                    title: "Have the client tell the IRS",
                    body: (
                      <p>
                        For 5071C, they can use the online service or the phone number in the letter. For 4883C or 5747C, they call the number on
                        the letter. A client with a 5747C who didn&apos;t file starts with that call, not an office visit.{" "}
                        <Cite s={[S.verify, S.letter4883, S.letter5747]} />
                      </p>
                    ),
                  },
                  {
                    title: "Don't add Form 14039 on your own",
                    body: (
                      <p>
                        That&apos;s the identity theft affidavit. The IRS says not to file it for a 4883C or 5747C, and to follow the
                        letter. For a 5071C, it says people who verify don&apos;t need the form unless the IRS tells them.{" "}
                        <Cite s={[S.letter4883, S.letter5747, S.letter5071]} />{" "}
                        If the IRS employee on the call asks for the form, the client sends it the way they say.
                      </p>
                    ),
                  },
                  {
                    title: "File the real return, if one is due",
                    body: (
                      <p>
                        If the client will be filing a return for that year, the IRS manual has staff tell them to mail it on paper. It also
                        says not to attach the identity letter, because that slows the return down.{" "}
                        <Cite s={S.manualLetters}>IRM 25.25.6.5.4</Cite>{" "}
                        In some cases it says to put Form 14039 in with that return, so have the client ask on the call.{" "}
                        <TextLink href="/blog/client-return-rejected-already-filed">Our guide to rejected returns</TextLink>{" "}
                        covers the mailing and the due dates.
                      </p>
                    ),
                  },
                  {
                    title: "Suggest an IP PIN",
                    body: (
                      <p>
                        This is a number from the IRS that helps stop anyone else filing with the client&apos;s Social Security
                        number. The IRS suggests it to people who get these letters. <Cite s={S.letter5071} />{" "}
                        <TextLink href="/blog/client-ip-pins-tax-preparer">How to handle clients&apos; IP PINs</TextLink>.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Who can answer each letter, and how",
          body: (
            <>
              <P>
                The letter number is usually in a corner of the page. This table is for a client who did file the return. “Your
                Form 2848” means a power of attorney that covers the years the IRS asks about. The next section says who can use
                one.
              </P>
              <Table
                caption="IRS identity letters: how the client answers, whether a preparer can answer, and what papers are needed"
                head={["Letter", "How to answer", "Can you answer for the client?", "Papers"]}
                body={[
                  [
                    "5071C, CP5071 or CP5071F",
                    <>
                      Online if the letter offers it, or by the phone number on the letter. <Cite s={S.letter5071} />
                    </>,
                    <>
                      By phone, with your Form 2848. <Cite s={S.manualTheft}>IRM 25.23.2.7.2.1</Cite>{" "}
                      The client does the online version, with their own ID.me sign-in.{" "}
                      <Cite s={S.manualLetters}>IRM 25.25.6.3.5</Cite>
                    </>,
                    "The letter, the return it asks about, an earlier year's return if there is one, and the W-2s, 1099s and schedules for each.",
                  ],
                  [
                    "4883C",
                    <>
                      By phone, at the number on the letter. If that fails, in person. <Cite s={S.letter4883} />{" "}
                      It can&apos;t be done online. <Cite s={S.verify} />
                    </>,
                    <>
                      By phone, with your Form 2848. The IRS encourages the client to be available too.{" "}
                      <Cite s={S.letter4883} />
                    </>,
                    "The same papers as 5071C.",
                  ],
                  [
                    "5747C",
                    <>
                      In person at an IRS office. Call the number on the letter to book. <Cite s={S.letter5747} />
                    </>,
                    <>
                      No. You can go along with a Form 2848, but the client must be there. <Cite s={S.letter5747} />
                    </>,
                    "The same papers, plus two forms of ID. One must be a government photo ID.",
                  ],
                  [
                    "5447C, CP5447 or CP5447F",
                    <>
                      Online first. If that doesn&apos;t work, by phone, by mail, or with the IRS upload tool, as the letter says.{" "}
                      <Cite s={S.letter5447} />{" "}
                      The 5447C goes to people whose return has an address outside the United States.{" "}
                      <Cite s={S.manualLetters}>IRM 25.25.6.1.7</Cite>
                    </>,
                    <>
                      By phone, with your Form 2848. <Cite s={S.manualTheft}>IRM 25.23.2.7.2.1</Cite>
                    </>,
                    "What the letter lists. Have the same papers as 5071C ready.",
                  ],
                  [
                    "6331C and 6330C",
                    <>
                      These are trial versions. IRS staff treat 6331C like 5071C, and 6330C like 4883C.{" "}
                      <Cite s={S.manualLetters}>IRM 25.25.6.1.7</Cite>
                    </>,
                    "The same as the letter it matches.",
                    "The same as the letter it matches.",
                  ],
                  [
                    "4464C, which looks similar",
                    <>
                      This one is about income and withholding. If the client filed, they do nothing for now, and call only if 60 days have
                      passed since the date on the letter with no refund or word from the IRS. <Cite s={S.letter4464} />
                    </>,
                    "There's nothing to answer yet. Review the return for errors.",
                    <>
                      None yet. If the client didn&apos;t file, this letter does call for Form 14039.{" "}
                      <Cite s={S.letter4464} />
                    </>,
                  ],
                ]}
              />
              <P>
                A phone call can still end in a visit. If the caller misses too many questions, or the account is marked for an
                in-person check, IRS staff send the caller to an office, whatever the letter says.{" "}
                <Cite s={S.manualLetters}>IRM 25.25.6.3</Cite>{" "}
                If the account is marked, the client must be there, even if you have a power of attorney.{" "}
                <Cite s={S.manualTheft}>IRM 25.23.2.7.2.1</Cite>
              </P>
            </>
          ),
        },
        {
          title: "What a power of attorney lets you do",
          body: (
            <>
              <P>
                The IRS manual is the instruction book for IRS staff. For a call about one of these letters, it treats helpers this
                way. <Cite s={S.manualLetters}>IRM 25.25.6.3.1</Cite>
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Form 2848, power of attorney.</strong>{" "}You can answer as if you were the
                    client, except for 5747C. The form must cover every year they ask about, and they may ask about an earlier
                    year. If yours isn&apos;t in the IRS system yet, you can fax it during the call. One call can cover up to
                    five clients. Have the whole return in front of you. Staff also ask a representative for one more detail, such
                    as the income on it or a dependent&apos;s birth date.{" "}
                    <Cite s={S.manualLetters}>IRM 25.25.6.5.1</Cite>
                  </>,
                  <>
                    <strong className="text-white">Form 8821, or being named on the return as the person the IRS may talk to.</strong>{" "}
                    You can&apos;t prove identity for the client. They must answer the questions and stay on the line. You can
                    tell them which line of the return a number is on.
                  </>,
                  <>
                    <strong className="text-white">No form at all.</strong>{" "}The IRS won&apos;t discuss it with you unless the client is
                    on the call.
                  </>,
                ]}
              />
              <P>
                A Form 2848 that you fax needs a pen signature. The IRS takes electronic signatures only on forms sent through its
                website. <Cite s={S.poaSend} />
              </P>
              <H>If you aren&apos;t a CPA, enrolled agent or attorney</H>
              <P>
                Plan on the client making the call with you beside them. The Form 2848 instructions let other paid preparers
                represent a client only “during an examination of the tax period covered by the tax return they prepared and
                signed,” and only if they have the Annual Filing Season Program record for the years involved.{" "}
                <Cite s={S.poaHelp} />{" "}
                An examination is an audit. We found nothing from the IRS saying that an identity letter counts as one.
              </P>
              <H>Calling together</H>
              <P>
                We suggest one phone on speaker in a private room. The manual lets IRS staff hang up on a three-way call when
                they aren&apos;t sure who is speaking. <Cite s={S.manualLetters}>IRM 25.25.6.3</Cite>
              </P>
              <P>
                Never phone the IRS as if you were the client, and don&apos;t sign in to the online service as them.{" "}
                <TextLink href="/blog/use-client-login-irs-bank-quickbooks">Why not to use a client&apos;s login</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What to give the client: a packing list",
          body: (
            <>
              <P>
                A W-2 or 1099 doesn&apos;t count as a tax return,
                so print the full return. <Cite s={S.letter4883} />
              </P>
              <P>
                Circle the overpaid amount in the Refund section of the return. IRS staff are told not to accept the figure from a
                preparer&apos;s summary page, because fees may have been taken out of it. They may also ask for the bank numbers on the
                return. If your fee came out of the refund, those may belong to the bank that handled it, so point that out.{" "}
                <Cite s={S.manualLetters}>IRM 25.25.6.5.1</Cite>
              </P>
              <CopyText title="Packing list for the client" text={PACKING} />
              <P>
                The photo ID has to be the real thing. The manual says photocopies and digital IDs aren&apos;t accepted, and a client who
                changed their name but hasn&apos;t updated it with Social Security needs proof, such as a marriage certificate.{" "}
                <Cite s={S.manualTheft}>IRM 25.23.2.7.2.1</Cite>{" "}
                The IRS page has the full list of second IDs. <Cite s={S.letter5747} />
              </P>
              <H>How to send the papers safely</H>
              <P>
                Hand them over on paper or put them in your client portal. Don&apos;t email or text them. If the request for copies
                came by email or phone, first{" "}
                <TextLink href="/blog/is-this-caller-really-your-client">make sure it&apos;s really your client</TextLink>. A thief
                who filed the false return would want the same papers.
              </P>
              <CopyText title="A message to send the client" text={MESSAGE} />
            </>
          ),
        },
        {
          title: "How to check that the letter is real",
          body: (
            <>
              <List
                items={[
                  <>
                    Type irs.gov into the browser yourself and search for the letter number. If it isn&apos;t there, or the letter
                    looks odd, call the IRS at 800-829-1040. <Cite s={S.notices} />
                  </>,
                  <>
                    Check the phone number. The IRS manual gives 800-830-5084 as the line for these letters.{" "}
                    <Cite s={S.manualLetters}>IRM 25.25.6.6.1</Cite>{" "}
                    A real letter may show another number, such as the one for booking a visit. If it does, ask at 800-829-1040
                    before you use it.
                  </>,
                  <>
                    To verify online, type irs.gov/verifyreturn yourself. Don&apos;t scan a code or follow a link from a letter you
                    doubt.
                  </>,
                  <>
                    Be wary if it came by email, text or social media. The IRS normally makes first contact by U.S. mail, and
                    emails or texts only people who signed up for that. <Cite s={S.reallyIrs} />
                  </>,
                  <>
                    Don&apos;t reject a letter because the Social Security number is missing. The manual says these letters go out
                    without it. <Cite s={S.manualLetters}>IRM 25.25.6.6.2</Cite>
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "How long it takes, and what if the letter is lost",
          body: (
            <>
              <P>
                The IRS won&apos;t process the return or send a refund until the client answers. After they verify, it can take
                up to 9 weeks. <Cite s={S.letter4883} />{" "}
                Someone who verified online can start checking the refund after two to three weeks. <Cite s={S.verify} />{" "}
                Don&apos;t file the return a second time while you wait.
              </P>
              <P>
                Answer soon. If the IRS hears nothing by the end of its waiting period, it treats the return as identity theft.{" "}
                <Cite s={S.manualLetters}>IRM 25.25.6.5.4</Cite>{" "}
                The IRS pages we read don&apos;t say how long that is, so go by any date in the letter.
              </P>
              <P>
                If the letter is lost, the client can call and ask for another. The manual allows it to be sent up to two times, and
                only to the name and address on the return. It can&apos;t be sent to you, even with a power of attorney. A client who
                has moved since filing, or who lost a 5747C, is sent to an IRS office instead. <Cite s={S.manualLetters}>IRM 25.25.6.6.2</Cite>
              </P>
              <P>
                The IRS letter pages don&apos;t say whether both spouses on a joint return have to come to a 5747C appointment.
                Have the client ask when they book, and plan on both going unless they&apos;re told otherwise.
              </P>
            </>
          ),
        },
        {
          title: "When several clients get one: check your office",
          body: (
            <>
              <P>
                A letter about a return you filed isn&apos;t a sign of trouble at your office. The IRS warning sign is different:
                clients who <strong className="text-white">haven&apos;t filed</strong>{" "}get a 5071C, 6331C, 4883C or 5747C.{" "}
                <Cite s={G.irsBreach} />
              </P>
              <P>
                One such client could have lost their information anywhere. If a second one turns up, treat it as a possible theft
                from your office. That&apos;s our suggestion, since the IRS gives no number. Do these the same day:
              </P>
              <Numbered
                items={[
                  {
                    title: "List the clients",
                    body: <p>Write down each name, letter number, tax year, and whether you or anyone else filed.</p>,
                  },
                  {
                    title: "Compare your counts",
                    body: (
                      <p>
                        Look at the returns filed under your EFIN and PTIN, and at your e-file acknowledgments. More than you sent is
                        another warning sign. <Cite s={S.professionals} />{" "}
                        Here&apos;s how to check <TextLink href="/blog/efin-shows-too-many-returns">an EFIN count</TextLink>{" "}
                        and <TextLink href="/blog/ptin-shows-returns-you-did-not-prepare">a PTIN count</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Look for signs of a break-in",
                    body: (
                      <p>
                        The IRS lists a cursor that moves by itself, being locked out, and clients answering emails you didn&apos;t
                        send. <Cite s={S.professionals} />{" "}
                        If you see one, disconnect that computer from the internet, leave it on, and call a security professional
                        before you clean anything up.{" "}
                        <TextLink href="/blog/did-client-identity-theft-come-from-my-office">
                          How to tell if it came from your office
                        </TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Call your IRS stakeholder liaison",
                    body: (
                      <p>
                        If you think client information was stolen, the IRS says to contact your liaison immediately so it can block
                        false returns. Don&apos;t send clients to the liaison. <Cite s={G.irsBreach} />{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who else to tell, and by when</TextLink>.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                Keep the list with your security records. Your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>{" "}
                should name who makes these calls.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "caf-number-under-review";
export const metadata = guideMetadata(SLUG);

const S = {
  alert2025: {
    label: "IRS alert 2025-14",
    href: "https://www.irs.gov/pub/opr-taxpros/508-2025-14-caf-numbers-in-pending-review-status.pdf",
  },
  alert2024: {
    label: "IRS alert 2024-05",
    href: "https://www.irs.gov/pub/opr-taxpros/2024-05-caf-numbers-in-pending-review-status.pdf",
  },
  cafPage: {
    label: "the IRS page on CAF numbers",
    href: "https://www.irs.gov/businesses/small-businesses-self-employed/what-is-a-caf-number",
  },
  privacy: {
    label: "the IRS privacy review of this process",
    href: "https://www.irs.gov/pub/irs-pia/ci-caf-compromise-pia.pdf",
  },
  manual: { label: "IRS manual 21.3.7", href: "https://www.irs.gov/irm/part21/irm_21-003-007r" },
  consent: { label: "IRS manual 11.3.3", href: "https://www.irs.gov/irm/part11/irm_11-003-003" },
  advocate: {
    label: "the Taxpayer Advocate's report to Congress",
    href: "https://www.irs.gov/pub/irs-access/p2104_accessible.pdf",
  },
  advocateHelp: {
    label: "the IRS page on the Taxpayer Advocate",
    href: "https://www.irs.gov/advocate/the-taxpayer-advocate-service-is-your-voice-at-the-irs",
  },
  letters: {
    label: "the IRS page on letters",
    href: "https://www.irs.gov/individuals/understanding-your-irs-notice-or-letter",
  },
  fakes: {
    label: "the IRS page on fake messages",
    href: "https://www.irs.gov/help/report-fraud/report-fake-irs-treasury-or-tax-related-emails-and-messages",
  },
  phishing: {
    label: "IRS alert 2025-16",
    href: "https://www.irs.gov/pub/opr-taxpros/2025-16-the-irs-never-goes-phishing.pdf",
  },
  cleanup: {
    label: "IRS alert 2025-15",
    href: "https://www.irs.gov/pub/opr-taxpros/2025-15-de-cafinating-your-client-authorizations-practice-good-records-h.pdf",
  },
  proAccount: { label: "the Tax Pro Account page", href: "https://www.irs.gov/tax-professionals/tax-pro-account" },
  listing: {
    label: "the IRS guidelines for records requests",
    href: "https://www.irs.gov/privacy-disclosure/freedom-of-information-act-foia-guidelines",
  },
  form2848: { label: "the Form 2848 instructions", href: "https://www.irs.gov/pub/irs-pdf/i2848.pdf" },
  clientAccount: {
    label: "the IRS page on online accounts",
    href: "https://www.irs.gov/payments/online-account-for-individuals",
  },
  cp547: { label: "the CP547 page", href: "https://www.irs.gov/individuals/understanding-your-cp547-notice" },
  cp310: { label: "the CP310 page", href: "https://www.irs.gov/individuals/understanding-your-cp310-notice" },
} as const satisfies Record<string, Source>;

const CLIENT_NOTE = `Subject: A delay in our calls with the IRS about you

Hi [first name],

The IRS is reviewing the number it uses to check that I'm allowed to speak for clients. Until it finishes, the IRS won't discuss your account with me or send me your records. The IRS says these reviews can happen because of something outside the tax office. I don't know the cause yet.

Your next IRS date is [date] for [what is due]. Here is how we'll handle it: [you call the IRS with me there to help / you send the reply I prepare / another preparer you approve steps in].

Please open any mail from the IRS right away and call me the same day. You can also see your balance and some IRS notices in your own account at IRS.gov.

If anyone calls, texts or emails you about this, don't reply or click anything. Call me at the number you already have.

[Your name]`;

const LOG = `CAF NUMBER REVIEW LOG

Person or firm whose number it is: [name]
Last four digits of the CAF number: [0000]
First sign of trouble: [date, what happened]
Date printed on the letter: [date]
30 days from that date: [date]
How we checked the letter: [who we called, number, date, what they said]
What we sent: [list]
Where and how we sent it: [address from the letter, method, receipt]
Clients with an IRS date in the next 60 days: [initials, date, plan for each]
Clients told: [date]
Our own accounts checked: [date, by whom, what we found]
IRS answer: [date, number cleared or new number issued]
Client list checked against ours: [date, differences]
Old number replaced in: [tax software, blank forms, staff notes]

EVERY CALL AND LETTER
[Date] [Who] [What was said or sent] [Next step and date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Check that the IRS letter is real, then send the notarized identity document it asks for within 30 days of the date
          printed on it. Until the review ends, the IRS won&apos;t talk to you about clients or process your authorization forms and
          transcript requests. It may have nothing to do with anything you did.
        </>
      }
      lead={
        <>
          For anyone who uses Form 2848 or Form 8821 to deal with the IRS for clients. Your CAF number is the nine-digit number
          the IRS uses to look up which clients gave you permission. CAF stands for Centralized Authorization File.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.alert2025, S.alert2024, S.cafPage, S.privacy, S.manual, S.consent, S.advocate, S.advocateHelp, S.letters, S.fakes, S.phishing,
        S.cleanup, S.proAccount, S.listing, S.form2848, S.clientAccount, S.cp547, S.cp310, G.irsBreach, G.irsLiaison, G.irs4557,
      ]}
      related={[
        "ptin-shows-returns-you-did-not-prepare",
        "who-can-open-irs-accounts-in-your-office",
        "efin-shows-too-many-returns",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "When this is settled, see what else your office should check" }}
      sections={[
        {
          title: "What to do first, in order",
          body: (
            <Numbered
              items={[
                {
                  title: "Write down what happened",
                  body: (
                    <p>
                      Note the date, the IRS number you called and what the person said. If you have a letter, keep the envelope too.
                      There&apos;s a log to copy at the end of this page.
                    </p>
                  ),
                },
                {
                  title: "Look for the letter",
                  body: (
                    <p>
                      A refused call may come before the letter. Check every address where you get mail, including an old office. If
                      nothing has come, call the IRS Practitioner Priority Service at 866-860-4259, ask whether your CAF number is
                      under review, and confirm the address on file. <Cite s={S.cafPage} />{" "}
                      The person may not be allowed to tell you more. <Cite s={S.alert2025} />
                    </p>
                  ),
                },
                {
                  title: "Check that it's real before you send anything",
                  body: <p>The letter asks for identity papers, which a thief would like too. Use the checks in the next section.</p>,
                },
                {
                  title: "Mark the 30th day, and book a notary",
                  body: (
                    <p>
                      Count from the date printed on the letter, even if it reached you late. A notary usually has
                      to watch you sign, so don&apos;t sign ahead of time.
                    </p>
                  ),
                },
                {
                  title: "List the clients who can't wait",
                  body: (
                    <p>
                      Find every client with an IRS reply, payment, hearing or court date coming up. Plan each one now.
                      We found nothing from the IRS that says a review of your number moves a client&apos;s deadline.
                    </p>
                  ),
                },
                {
                  title: "Check your own accounts the same day",
                  body: (
                    <p>
                      The review may be a false alarm, but it can also be the first sign that someone got into your office. The{" "}
                      <TextLink href="#a-short-check-of-your-own-accounts">short check below</TextLink>{" "}
                      covers where to look.
                    </p>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Is the letter really from the IRS?",
          body: (
            <>
              <P>
                The IRS says the letter comes by mail, “generally from IRS Criminal Investigation (CI).” <Cite s={S.alert2025} />{" "}
                That name is alarming, but it&apos;s the usual sender for this review. It doesn&apos;t by itself mean you&apos;re
                accused of something. If the letter or a caller says that you are, speak to an attorney before you answer.
              </P>
              <Table
                caption="How to check a letter or message about a CAF number review"
                head={["What to check", "Fits a real review", "Stop and check by phone"]}
                body={[
                  ["How it came", "Paper mail.", "An email, text or call was the first you heard of it."],
                  [
                    "What you've seen yourself",
                    "The IRS turned you away on a call you made, or a transcript request failed.",
                    "Your calls and requests still work as usual.",
                  ],
                  [
                    "What it asks for",
                    "A notarized document that shows who you are.",
                    "A payment, a password, a sign-in code, or permission to connect to your computer. Nothing we read describes these as part of the review.",
                  ],
                  [
                    "Where it says to reply",
                    "A mailing address, or an email address that ends in @irs.gov or @ci.irs.gov. CI is Criminal Investigation.",
                    "Any other ending, such as a free email account, or an address with more after irs.gov.",
                  ],
                  [
                    "How it sounds",
                    "It gives you 30 days from its date.",
                    "It threatens arrest or wants an answer today.",
                  ],
                ]}
              />
              <P>
                In May 2024 the IRS published an address for people under review: CICAF@ci.irs.gov. <Cite s={S.alert2024} />{" "}
                The October 2025 alert doesn&apos;t name one, so the address may have changed. A match is a good sign, but a scammer can
                copy a real address into a fake letter.
              </P>
              <P>
                That&apos;s why you should call too. For a letter that looks suspicious, the IRS says to call 800-829-1040.{" "}
                <Cite s={S.letters} />{" "}
                You can also try the preparer line, 866-860-4259. Don&apos;t use a number that appears only in the letter. Read out the
                letter&apos;s date, any letter number and the reply address, and ask if they match IRS records. Write down the answer.
              </P>
              <P>
                We found no IRS page that says which line can confirm this letter, so you may need more than one call. Hold your
                papers until someone at the IRS confirms the reply address. If day 30 is getting close, we suggest asking your{" "}
                <Src s={G.irsLiaison}>IRS Stakeholder Liaison</Src>{" "}
                who can. Liaisons work with tax preparers and pass problems along, but they don&apos;t answer questions about accounts.
              </P>
              <H>If it came by email</H>
              <P>
                IRS pages don&apos;t agree here. The IRS tells the public, “We never email without your permission.”{" "}
                <Cite s={S.fakes} />{" "}
                Yet an October 2025 IRS privacy review of this process describes staff emailing the letter to people whose numbers may
                be misused, with a spreadsheet attached. <Cite s={S.privacy} />{" "}
                So you can&apos;t settle it by looking at the email.
              </P>
              <P>
                Don&apos;t reply, click a link or open the attachment. Write down the date it came, then call the numbers above. If the IRS
                can&apos;t confirm it, report the message to phishing@irs.gov, as{" "}
                <Src s={S.phishing}>the IRS asks</Src>. Then ask the IRS, by phone, to mail you the letter.
              </P>
            </>
          ),
        },
        {
          title: "What happens, from the refused call to a new number",
          body: (
            <>
              <P>
                The IRS gives one time limit: 30 days to send your document. It doesn&apos;t say how long the other stages take.
              </P>
              <Table
                caption="Timeline of a CAF number review, from the first refused call to the end"
                head={["Stage", "What the IRS says", "What you do"]}
                body={[
                  [
                    "1. The number is put on hold",
                    <>IRS staff can refer a form that looks suspicious. The number is then marked “P” for pending. <Cite s={S.alert2025} /></>,
                    "Nothing yet. You probably won't know.",
                  ],
                  [
                    "2. A call or request is refused",
                    <>Staff can&apos;t confirm you act for the client, and may not be able to say why. <Cite s={S.alert2025} /></>,
                    "Start the log. Ask about your number and your mailing address.",
                  ],
                  [
                    "3. The letter comes",
                    <>It says your number is under review and asks you to prove who you are. <Cite s={S.alert2025} /></>,
                    "Check that it's real. Count 30 days from its date.",
                  ],
                  [
                    "4. You send the notarized document",
                    <>How long the review takes depends on how long it takes to get your response. <Cite s={S.cafPage} /></>,
                    "Send it early. Keep a copy and proof that it arrived.",
                  ],
                  [
                    "5. The client list is checked",
                    <>The IRS goes over the list of clients tied to your number. In 2024 it said this may be done by phone. <Cite s={[S.alert2025, S.alert2024]} /></>,
                    "Have your own list of signed forms ready. Point out any name you don't know.",
                  ],
                  [
                    "6a. Your number is cleared",
                    <>The IRS says some reviews are “false positives.” <Cite s={S.alert2025} /></>,
                    "Make a test call about one client. Then catch up on what you missed.",
                  ],
                  [
                    "6b. Misuse is confirmed",
                    <>The old number is marked “C” for cancelled. The IRS gives you a new one and works with you to move your clients to it. <Cite s={S.alert2025} /></>,
                    "Check that every client moved. Stop using the old number.",
                  ],
                ]}
              />
              <P>
                The Taxpayer Advocate, an independent office inside the IRS, told Congress a review “can take weeks or
                months.” <Cite s={S.advocate} />{" "}
                Plan for that, even if yours is quicker.
              </P>
              <H>Why it happens to careful offices</H>
              <P>
                The IRS says the hold “may have absolutely nothing to do with anything the practitioner has done.” One example it
                gives is a client who has a copy of your Form 2848 and then has their own break-in. A thief can use the number on that
                form to send the IRS a fake one. Something unusual but proper in your practice can also set off a review.{" "}
                <Cite s={S.alert2025} />
              </P>
            </>
          ),
        },
        {
          title: "What to send, and what the 30 days means",
          body: (
            <>
              <P>
                Follow your own letter. The IRS has described this step differently over time, and older instructions are still
                online.
              </P>
              <Table
                caption="Three IRS descriptions of the notarized document for a CAF number review"
                head={["IRS document", "What to send", "Where to send it"]}
                body={[
                  [
                    <Src key="a" s={S.alert2024}>Alert from May 2024</Src>,
                    "A notarized document that includes pictures of your photo ID.",
                    "The “mailbox provided in the letter,” within 30 days of the letter's date.",
                  ],
                  [
                    <Src key="b" s={S.alert2025}>Alert from October 2025</Src>,
                    "A notarized document “with certain informational items included.” It doesn't list them.",
                    "The “email box designated in the letter,” within 30 days of the letter's date.",
                  ],
                  [
                    <Src key="c" s={S.privacy}>Privacy review from October 2025</Src>,
                    "Notarized identification. It mentions a driver's license, phone number and email.",
                    "By mail or email.",
                  ],
                ]}
              />
              <P>Before you send it, we suggest you:</P>
              <Checklist
                items={[
                  { item: "Match your papers to the letter's list, line by line" },
                  { item: "Take the letter to the notary, with your unexpired photo ID" },
                  { item: "Send a copy of your ID, never the ID itself. If you mail the notarized page, copy it first" },
                  { item: "Leave out client names and Social Security numbers unless the letter asks for them" },
                  { item: "Ask the IRS how to protect the file if the letter says to use email. Ordinary email can be read if either mailbox is broken into" },
                  { item: "Type the address from the letter yourself, and have someone else read it back" },
                  { item: "Save the full packet, the date and the delivery receipt or sent message" },
                ]}
              />
              <P>
                If you can&apos;t get a notary in time, reply before the 30th day, say when the document will come, and keep proof that
                you wrote. We didn&apos;t find an IRS page that promises extra time.
              </P>
            </>
          ),
        },
        {
          title: "What stops working, and what still works",
          body: (
            <>
              <Table
                caption="What a preparer can and can't do while a CAF number is under review"
                head={["Task", "During the review"]}
                body={[
                  ["Talking to the IRS about a client", <>Stops. Staff on the preparer line and other lines can&apos;t discuss the client with you. <Cite s={S.alert2025} /></>],
                  ["New Forms 2848 and 8821, and transcripts", <>Stop. The IRS says it “will not process any forms or requests, including transcript.” <Cite s={S.cafPage} /></>],
                  ["A colleague with their own CAF number", <>Can still act if the client authorizes them. When a form lists several people, IRS staff are told to process the ones whose numbers are in good standing, unless the form itself looks suspicious. <Cite s={S.manual} /></>],
                  ["Your client dealing with the IRS", "The hold is on your number, not on your client. Nothing we read stops them from calling the IRS, answering letters or using their own online account."],
                  ["Preparing and e-filing returns", "Nothing we read says a review stops this. Your PTIN and EFIN are separate numbers."],
                  ["Your right to practice", <>Not decided by this review. Only the IRS Office of Professional Responsibility can suspend it. <Cite s={S.alert2025} /></>],
                  ["Your Tax Pro Account", "We couldn't confirm what works during a review. Ask when you call."],
                ]}
              />
              <P>
                Don&apos;t send new forms with the CAF line left blank to get around the hold. Leaving it off can get you a second
                number by accident, and the IRS asks you to put your number on every form. <Cite s={S.alert2025} />
              </P>
            </>
          ),
        },
        {
          title: "How to keep clients' cases moving, and what to tell them",
          body: (
            <>
              <P>
                IRS notices and collection steps can keep coming while your number is on hold. <Cite s={S.advocate} />{" "}
                Start with clients who have a date coming up. These are the ways forward:
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">The client answers in their own name.</strong>{" "}You can prepare the reply for them to
                    sign and send.
                  </>,
                  <>
                    <strong className="text-white">The client calls the IRS with you there.</strong>{" "}IRS staff may talk to someone who
                    is helping a taxpayer once the taxpayer agrees on the call. That doesn&apos;t let you act as their representative.{" "}
                    <Cite s={S.consent} />{" "}
                    We found nothing on whether staff will do this while the helper&apos;s number is on hold, so the client should be ready
                    to do the talking.
                  </>,
                  <>
                    <strong className="text-white">The client looks online.</strong>{" "}An individual&apos;s IRS account can show
                    balances, tax records and digital notices. <Cite s={S.clientAccount} />{" "}
                    They should sign in themselves and not give you the password.
                  </>,
                  <>
                    <strong className="text-white">A colleague steps in.</strong>{" "}The client signs a Form 2848 naming them. A new Form 2848
                    generally cancels an earlier one for the same matter, so read line 6 of{" "}
                    <Src s={S.form2848} />{" "}
                    before anyone signs.
                  </>,
                  <>
                    <strong className="text-white">The client asks the Taxpayer Advocate for help.</strong>{" "}It&apos;s free, and it&apos;s
                    for people with financial difficulty or a problem normal IRS channels haven&apos;t fixed. Call 877-777-4778.{" "}
                    <Cite s={S.advocateHelp} />
                  </>,
                ]}
              />
              <P>
                If a client has a Tax Court date, an appeal or a deadline you can&apos;t meet, get an attorney involved now. The IRS
                pages don&apos;t say whether you must tell clients about a review. Your attorney or licensing board can answer that. We
                suggest telling anyone whose case will be delayed.
              </P>
              <CopyText title="Message to a client whose case is affected" text={CLIENT_NOTE} />
              <P>
                Change it to fit what you know, and use your client portal if it names a tax debt or notice. Don&apos;t write that no
                information was taken unless you&apos;ve checked and can say how you know. When the review ends, tell the same clients, and
                say whether they need to sign a new form.
              </P>
            </>
          ),
        },
        {
          title: "A short check of your own accounts",
          body: (
            <>
              <P>
                An IRS notice that your CAF number has been compromised is on the agency&apos;s list of{" "}
                <Src s={G.irsBreach}>possible signs of a data breach</Src>. These checks take about an hour, by our estimate. Use a computer
                you trust.
              </P>
              <Checklist
                items={[
                  { item: "Your IRS secure mailbox: any transcripts you didn't order?", cite: "IRS sign", href: G.irsBreach.href },
                  { item: "Your mail: any IRS letter about a person you don't represent?", cite: "IRS sign", href: G.irsBreach.href },
                  { item: "Your mail: a CP547 giving you a CAF number you didn't expect?", cite: "CP547", href: S.cp547.href },
                  { item: "Your mail: a CP310 with a PIN you didn't ask for? Someone may be trying to link your number to an online account", cite: "CP310", href: S.cp310.href },
                  { item: "Your e-file reports: more returns accepted than you sent?", cite: "IRS sign", href: G.irsBreach.href },
                  { item: "Your email: sign-ins you don't recognize, or a rule that forwards or hides mail?" },
                  { item: "Your tax software and portal: users who left, or logins at odd hours?" },
                  { item: "Your folder of signed Forms 2848 and 8821: who has been able to open it?" },
                  { item: "Your IRS logins: does anyone share yours?" },
                ]}
              />
              <P>
                Our guides cover{" "}
                <TextLink href="/blog/efin-shows-too-many-returns">an EFIN with too many returns</TextLink>,{" "}
                <TextLink href="/blog/ptin-shows-returns-you-did-not-prepare">a PTIN with returns you didn&apos;t prepare</TextLink>{" "}
                and <TextLink href="/blog/who-can-open-irs-accounts-in-your-office">who can get into your IRS accounts</TextLink>.
              </P>
              <H>If you find something wrong</H>
              <P>
                Stop using that computer and take it off the internet, but don&apos;t wipe it. Change passwords from a different one.
                Report it to your Stakeholder Liaison right away. The IRS will turn off your EFIN after a reported breach, so ask
                about returns waiting to go out. <Cite s={G.irsBreach} />{" "}
                Our page on <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>{" "}
                has the rest of the calls. If you find nothing, write that in your log with the date.
              </P>
            </>
          ),
        },
        {
          title: "After the review: your new number and your old authorizations",
          body: (
            <>
              <P>
                If your number was cancelled, using the old one to get client information won&apos;t work. The IRS says it will work
                with you to move your clients to the new one. <Cite s={S.alert2025} />{" "}
                It doesn&apos;t promise that each client moves without a gap, so check:
              </P>
              <List
                items={[
                  "Compare the IRS client list with your own signed forms. Mark who is missing and who you don't recognize.",
                  "Report names you don't recognize to the IRS contact handling your review. Don't look up those people's records.",
                  "Ask that contact whether a missing client has to sign a new form.",
                  "Put the new number in your tax software, your blank Forms 2848 and 8821, and your staff notes. Remove the old one.",
                  <>Link the new number in your Tax Pro Account. You can link more than one, and a linked number can&apos;t be unlinked. <Cite s={S.proAccount} /></>,
                ]}
              />
              <H>Remove clients you no longer work for</H>
              <P>
                The IRS tells preparers to remove authorizations for people who are no longer clients. <Cite s={G.irs4557} />{" "}
                An open one gives a thief a way in. We suggest waiting until the IRS has finished checking your client list, so
                the list doesn&apos;t change while it&apos;s being checked. There are two ways:
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Online:</strong>{" "}once your CAF number is linked, Tax Pro Account shows all your active
                    authorizations, including ones sent on paper. A withdrawal there takes effect right away. <Cite s={S.proAccount} />
                  </>,
                  <>
                    <strong className="text-white">On paper:</strong>{" "}write “WITHDRAW” across the top of page one of the form, sign and
                    date below it, and send it to the CAF unit where it was filed. <Cite s={S.cleanup} />
                  </>,
                ]}
              />
              <P>
                No list of your own? You can ask the IRS for one, called a CAF77 or client listing. <Cite s={S.cleanup} />{" "}
                The request needs your handwritten
                signature and a copy of a signed photo ID. The IRS has{" "}
                <Src s={S.listing}>sample wording and a way to ask online</Src>.
              </P>
              <P>
                Then keep it from building up again. Withdraw when a client leaves, and cover your CAF number on copies of forms that go to
                anyone who doesn&apos;t need it. Add both to your written security plan. If you don&apos;t have one, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "A log to keep during the review",
          body: (
            <>
              <P>One page is enough. It shows when you answered, and it saves you from telling the story again on each call.</P>
              <Example title="Example: the first two weeks at a made-up office">
                <P>Rosa and her office are made up. She works alone and has 40 clients with open authorizations.</P>
                <Table
                  caption="Made-up example of a CAF number review log"
                  head={["Date", "What happened", "Next step"]}
                  body={[
                    ["February 26", "IRS preparer line wouldn't discuss client J.M. Couldn't say why.", "Confirmed mailing address. Watch the mail."],
                    ["March 9", "Letter came. It's dated March 3, so day 30 is April 2.", "Call to check it."],
                    ["March 10", "Called 800-829-1040. Read out the letter's date and reply address. The person found the letter and confirmed both.", "Notary on March 11."],
                    ["March 10", "Checked mailbox, email sign-ins, e-file count and PTIN count. Nothing odd.", "Look again each Monday."],
                    ["March 11", "Document notarized and sent to the address in the letter. Copy and receipt saved.", "Ask for an update March 25."],
                    ["March 12", "Three clients have IRS dates before May. Called each one, then sent the message.", "J.M. signs and mails her own reply by March 16."],
                  ]}
                />
              </Example>
              <CopyText title="Blank CAF review log" text={LOG} />
              <P>Keep full client names, Social Security numbers and your full CAF number out of the log.</P>
            </>
          ),
        },
        {
          title: "What the IRS doesn't say",
          body: (
            <>
              <P>As of December 28, 2026, we couldn&apos;t find an IRS answer to these:</P>
              <List
                items={[
                  <>
                    <strong className="text-white">What happens if you miss the 30 days.</strong>{" "}If you&apos;re late, we suggest you
                    call, and send the document anyway once you know the letter is real. The IRS says the length of the review depends on when it gets your response. <Cite s={S.cafPage} />
                  </>,
                  <>
                    <strong className="text-white">How to appeal or speed it up.</strong>{" "}The Taxpayer Advocate reports there is no formal
                    appeal or faster track. <Cite s={S.advocate} />{" "}
                    If the hold is costing you clients or cases, ask a tax attorney what else you can do.
                  </>,
                  <>
                    <strong className="text-white">Why your number was picked.</strong>{" "}You may never be told.
                  </>,
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}

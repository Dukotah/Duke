import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "efin-dropped-or-inactive";
export const metadata = guideMetadata(SLUG);

const S = {
  manual: { label: "IRS manual 3.42.10", href: "https://www.irs.gov/irm/part3/irm_03-042-010r" },
  callManual: { label: "IRS manual 3.42.7", href: "https://www.irs.gov/irm/part3/irm_03-042-007" },
  maintain: {
    label: "the IRS page on maintaining your EFIN",
    href: "https://www.irs.gov/tax-professionals/how-to-maintain-monitor-and-protect-your-efin",
  },
  faq: {
    label: "the IRS EFIN questions page",
    href: "https://www.irs.gov/e-file-providers/faqs-about-electronic-filing-identification-numbers-efin",
  },
  eServices: {
    label: "the IRS e-Services page",
    href: "https://www.irs.gov/tax-professionals/e-services-online-tools-for-tax-professionals",
  },
  volunteers: { label: "IRS Publication 5683", href: "https://www.irs.gov/pub/irs-pdf/p5683.pdf" },
  rejects: { label: "IRS Publication 4164", href: "https://www.irs.gov/pub/irs-pdf/p4164.pdf" },
  form8948: { label: "Form 8948", href: "https://www.irs.gov/pub/irs-pdf/f8948.pdf" },
} as const satisfies Record<string, Source>;

const CALL_SHEET = `CALL SHEET: EFIN NOT WORKING
IRS e-help Desk, 866-255-0654, 6:30 a.m. to 6 p.m. Central time

Have ready
Caller's name and role on the e-file application: [name], [principal / responsible official / delegated user]
EFIN: [number]
Firm's EIN, or the owner's SSN if that is what the application uses: [have it at hand, don't write it here]
Legal or "doing business as" name, exactly as on the application: [name]
Business and mailing addresses on the application: [addresses]
Correct addresses and phone today: [addresses, phone]
EFIN status on the screen: [Active / Inactive / Dropped]
EFIN dropped date, if shown: [date]
Provider status on the screen: [exact words]
Application status on the screen: [exact words]
Reject code and message: [exact words], first seen [date]
IRS letters about e-file: [letter number and date of each, or none found]
Last tax season we e-filed under this EFIN: [year]
Anyone on the application who has died or left: [name, role, date, or none]

Ask
1. Is the EFIN inactive or dropped, and since what date?
2. What was the reason? Was any mail returned to you?
3. Can you make it active today? If not, what is missing?
4. Is there a date after which it will be dropped?
5. Is anything else open: a letter we didn't answer, a tax or background check, or an application waiting to be resubmitted?
6. Was this EFIN used by someone else?
7. If we have to reapply, can we use the existing application? Do we need fingerprints or proof of a professional credential?
8. How will we know when we can e-file again?

What they said
Date and time: [date, time]
Person and case number: [name or ID, number]
Reason given: [reason]
What we must do, and by when: [step, date]`;

const PLAN_LINE = `Keeping our EFIN active

[Name] signs in to IRS e-Services every week during filing season and on the first working day of [months] the rest of the year. Each time, [name] checks:
- that the EFIN status is Active and our provider status is Accepted
- that the number of returns shown matches our own records
- that the mailing address, phone number and people on the application are right

We update the application within 30 days of any change, including a move, a new phone number, or someone leaving or dying. After adding or removing a person, we resubmit the application and check that it went through.

[Second person] is also a responsible official and can sign in if [name] can't. Any IRS letter about e-file goes to [name] the day it arrives.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          If your EFIN status is Inactive, call the IRS e-help Desk at 866-255-0654 now. The IRS may be able to turn the same
          number back on. If the EFIN status is Dropped, that number is gone for you. You have to reapply and get a new EFIN.
        </>
      }
      lead={
        <>
          For small tax offices whose returns are rejecting, or whose IRS screen shows a status they don&apos;t recognize.
          There&apos;s a call sheet below to fill in before you phone.
        </>
      }
      sources={[
        S.manual,
        G.irs3112,
        G.irs1345,
        S.maintain,
        S.faq,
        S.rejects,
        S.volunteers,
        S.callManual,
        S.eServices,
        S.form8948,
      ]}
      read="December 27, 2026"
      related={[
        "efin-shows-too-many-returns",
        "efin-when-your-firm-moves-or-changes",
        "email-asking-for-efin-letter",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "See what else your office should be checking" }}
      sections={[
        {
          title: "Find the exact words on your screen",
          body: (
            <>
              <P>
                Type IRS.gov into your browser and sign in to e-Services from there. Don&apos;t use a link in an email that says
                your EFIN has a problem. It could be fake.{" "}
                <TextLink href="/blog/email-asking-for-efin-letter">How to tell</TextLink>.
              </P>
              <P>
                Select your organization, then the View/Edit icon, then EFIN Status at the top of the Application Summary
                screen. <Cite s={S.maintain} />
              </P>
              <P>
                Write down two things: the EFIN status and the provider status. They are separate, and either one can say
                Dropped. The EFIN status is the one that tells you whether the number is gone. The IRS manual for its own
                staff says an Active EFIN can be used to e-file if the provider status is also Accepted.{" "}
                <Cite s={S.manual}>IRS manual 3.42.10.4.7</Cite>
              </P>
              <Table
                caption="What each EFIN status or reject means, and what to do"
                head={["What you see", "What the IRS says", "What to do"]}
                body={[
                  [
                    "EFIN status: Inactive",
                    <>
                      It stays that way until an IRS employee changes it to Active. After more than 60 days it “may be
                      dropped.” <Cite s={S.manual}>3.42.10.4.7</Cite>
                    </>,
                    "Call now. Fix the cause and ask them to make it active.",
                  ],
                  [
                    "EFIN status: Dropped",
                    <>
                      The number “is no longer valid due to inactivity or other administrative action.”{" "}
                      <Cite s={G.irs1345}>Publication 1345, glossary</Cite>{" "}
                      It “can&apos;t be updated, reactivated or used again by the provider.” <Cite s={S.manual}>3.42.10.4.7</Cite>
                    </>,
                    "Reapply for a new EFIN.",
                  ],
                  [
                    "Provider status: anything but Accepted",
                    <>
                      The IRS changes it when a check of the firm or its people fails, or after some{" "}
                      <TextLink href="/blog/irs-visit-tax-office-security-plan">IRS office visits</TextLink>.{" "}
                      <Cite s={S.manual}>3.42.10.4.6</Cite>{" "}
                      The May cleanup described below also drops it, while the EFIN itself is only Inactive.{" "}
                      <Cite s={S.manual}>3.42.10.26</Cite>
                    </>,
                    "Look for an IRS letter, then call. The letter may give a deadline to appeal.",
                  ],
                  [
                    "Application status: Resubmission Required",
                    <>
                      Someone added a person or a service and the application wasn&apos;t submitted again. Left alone, this can
                      lead the IRS to inactivate the EFIN. <Cite s={S.manual}>3.42.10.5.3</Cite>
                    </>,
                    "Have a person with authority finish it, sign and submit.",
                  ],
                  [
                    "A reject with 905 in the code, such as R0000-905-01",
                    <>
                      The EFIN on the return “must be listed in the MeF database and in accepted status.” MeF is the IRS e-file
                      system. <Cite s={S.rejects} />
                    </>,
                    "Check the number typed in your software first. If it's right, check your status in e-Services.",
                  ],
                ]}
              />
              <P>
                The reject alone doesn&apos;t tell you why. A wrong digit, an inactive EFIN and a dropped one can all fail that
                test.
              </P>
            </>
          ),
        },
        {
          title: "Why the IRS turns an EFIN off",
          body: (
            <>
              <P>
                An EFIN has no yearly renewal. You don&apos;t reapply each year if you keep e-filing and keep meeting the IRS
                requirements. <Cite s={G.irs3112}>Publication 3112, page 8</Cite>{" "}
                These are the causes we found in IRS documents.
              </P>
              <Named
                items={[
                  {
                    name: "You haven't e-filed for two seasons",
                    body: (
                      <>
                        Each May the IRS looks for firms that e-filed nothing in “both the current and prior processing
                        year.” It makes those EFINs inactive and sends a letter. Those still inactive after more than 60 days
                        are dropped. <Cite s={S.manual}>3.42.10.26 and 3.42.10.26.1</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Your mail came back, or they couldn't reach you",
                    body: (
                      <>
                        The IRS “inactivates EFINs of Providers when it receives undeliverable mail or is unable to contact a
                        Provider.” <Cite s={G.irs3112}>Publication 3112, page 12</Cite>{" "}
                        A change of address on your tax records doesn&apos;t change the one on your e-file application.
                      </>
                    ),
                  },
                  {
                    name: "Someone listed on the application has died",
                    body: (
                      <>
                        The IRS “will inactivate EFINs with a Principal or Responsible Official that is deceased if the firm does
                        not remove the individual within 30 days of the date of death.”{" "}
                        <Cite s={G.irs3112}>Publication 3112, page 12</Cite>{" "}
                        If that person was the only principal, the manual tells staff to inactivate the EFIN when they learn of the death.{" "}
                        <Cite s={S.manual}>3.42.10.14.7.11</Cite>
                      </>
                    ),
                  },
                  {
                    name: "The application is out of date",
                    body: (
                      <>
                        You have 30 days to report changes such as people, addresses or phone numbers. Missing that “may result
                        in the inactivation of your EFIN.” <Cite s={S.maintain} />
                      </>
                    ),
                  },
                  {
                    name: "Someone else used your EFIN",
                    body: (
                      <>
                        The IRS inactivates a stolen EFIN. After a principal or responsible official calls and proves who they
                        are, it issues a new one. <Cite s={S.faq} /> Your client files may be exposed too, so read{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell about a data breach</TextLink>.
                      </>
                    ),
                  },
                  {
                    name: "A failed check, or a letter nobody answered",
                    body: (
                      <>
                        The IRS keeps checking firms and the people on their applications, including whether their own taxes are
                        filed and paid. <Cite s={G.irs3112}>Publication 3112, pages 9 and 19</Cite>{" "}
                        Not answering its letters can end in a suspension. <Cite s={S.manual}>3.42.10.14.10.1.1</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Your advertising broke the e-file rules",
                    body: (
                      <>
                        The IRS may temporarily turn off e-file until wording or logos are fixed.{" "}
                        <Cite s={G.irs3112}>Publication 3112, page 19</Cite>
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "If it says Inactive",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Find the IRS letter",
                    body: (
                      <p>
                        Check your office mail, your old address and any mailbox service. The date on the letter matters if this
                        is the May cleanup.
                      </p>
                    ),
                  },
                  {
                    title: "Correct the application if you can still sign in",
                    body: (
                      <p>
                        Fix the address and phone number. Remove anyone who has died or left. Adding or removing a person means
                        the application must be resubmitted. <Cite s={G.irs3112}>Publication 3112, page 12</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Call the e-help Desk",
                    body: (
                      <p>
                        Correcting the application may not be enough, because an IRS employee has to change the status. If
                        returned mail was the cause, the manual tells the person on the phone to update your address and set the
                        EFIN to Active. <Cite s={S.manual}>3.42.10.14.11</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Look at the screen again before you file",
                    body: (
                      <p>
                        You want an EFIN status of Active and a provider status of Accepted. If returns still reject, call your
                        software company. Those companies have to check each EFIN with the IRS too.{" "}
                        <Cite s={G.irs1345}>Publication 1345, page 31</Cite>
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If the cause is two seasons without e-filing, the IRS “may reactivate a Provider if the Provider replies within
                sixty days and requests reactivation.” <Cite s={G.irs3112}>Publication 3112, page 8</Cite> The manual counts
                the 60 days from the date on the letter. <Cite s={S.manual}>3.42.10.26</Cite> An IRS handbook for volunteer tax sites says 30 days.{" "}
                <Cite s={S.volunteers} /> Go by your own letter, and call the day you find it.
              </P>
              <Example title="A made-up office that skipped two seasons">
                <P>
                  This office is invented. Its owner took two years off and e-filed nothing. The IRS letter is dated June 8. Sixty
                  days from that date is August 7. She finds the letter on July 20 and calls that day, so she can still ask for
                  the same EFIN back. If she finds it in November, the EFIN has probably been dropped and she must reapply.
                </P>
              </Example>
              <P>
                If you got a letter suspending or expelling you, a phone call may not fix it. You have 30 calendar days from the
                date of a denial or sanction letter to ask for a review in writing. Miss that and you lose the right to one.{" "}
                <Cite s={G.irs3112}>Publication 3112, page 21</Cite> Consider an attorney before you answer.
              </P>
            </>
          ),
        },
        {
          title: "If it says Dropped",
          body: (
            <>
              <P>
                Don&apos;t spend the call asking for the old number. The manual says “a new EFIN must be issued,” and the old
                one may later go to another firm. <Cite s={S.manual}>3.42.10.26.1</Cite>
              </P>
              <List
                items={[
                  <>
                    If your business hasn&apos;t changed, the manual says you may reapply through your existing application.{" "}
                    <Cite s={S.manual}>3.42.10.5</Cite>
                  </>,
                  <>
                    If your business now has a different tax ID number, start a new application. See{" "}
                    <TextLink href="/blog/efin-when-your-firm-moves-or-changes">
                      what happens to an EFIN when your firm changes
                    </TextLink>
                    .
                  </>,
                  <>
                    Principals and responsible officials may have to give fingerprints or proof of a professional credential.{" "}
                    <Cite s={G.irs3112}>Publication 3112, page 10</Cite>
                  </>,
                  <>
                    Start early. A reapplication is handled like a new one, and the manual says checks on new applications
                    normally finish within 45 days if the IRS has everything it needs. It can take another 30.{" "}
                    <Cite s={S.manual}>3.42.10.5.5 and 3.42.10.14</Cite>
                  </>,
                  "When the new number arrives, give it to your tax software company and replace it everywhere the old one was saved.",
                ]}
              />
            </>
          ),
        },
        {
          title: "Who in your office can fix it",
          body: (
            <>
              <Table
                caption="Who can change the e-file application"
                head={["Role on the application", "Can they fix it?"]}
                body={[
                  [
                    "Principal",
                    "Yes. In a sole proprietorship, this is the owner. In a corporation, it is the president, vice president, secretary or treasurer. In an LLC, it is someone allowed to act for the firm in legal or tax matters.",
                  ],
                  ["Responsible official", "Yes, if they have the right authority on the application. This person is the first contact for the IRS."],
                  ["Principal consent", "Yes. The firm has given this person the same authority as a principal."],
                  ["Delegated user", "Only for the tasks the firm gave them."],
                  ["Contact only", "No. They can ask about the EFIN status by phone, but they can't make changes."],
                  ["Anyone not listed", "No. That includes an office manager or IT person who isn't on the application."],
                ]}
              />
              <P>
                These roles come from <Src s={G.irs3112} />, pages 6, 7 and 12, and from the manual the e-help Desk uses. The desk
                checks the caller&apos;s name and role too. <Cite s={S.callManual}>IRS manual 3.42.7.15.3</Cite>
              </P>
              <P>
                If the only person listed has died, call anyway. For a corporation or similar firm that isn&apos;t changing its
                structure, the manual has staff accept a letter on company letterhead naming who to remove and who to add. An
                officer, or someone else allowed to act for the firm, must sign it.{" "}
                <Cite s={S.manual}>3.42.10.11</Cite> It has to include the new person&apos;s Social Security number, so ask how to
                send it safely.
              </P>
              <P>
                If you&apos;re the spouse or child of the person who died, and the firm has no other EFIN, ask about temporary
                use. The manual lets staff turn the EFIN back on for 45 days while the family member applies for a new one.{" "}
                <Cite s={S.manual}>3.42.10.14.7.11</Cite> Don&apos;t file under it until the IRS says you can.
              </P>
            </>
          ),
        },
        {
          title: "A call sheet to fill in first",
          body: (
            <>
              <P>
                The number is 866-255-0654, from 6:30 a.m. to 6 p.m. Central time. <Cite s={S.eServices} />{" "}
                You&apos;ll be asked for your name, your firm&apos;s name, and your EFIN or tax ID number. The firm&apos;s name has to match the
                application. <Cite s={S.callManual}>3.42.7.15.3</Cite>
              </P>
              <CopyText title="e-help Desk call sheet" text={CALL_SHEET} />
            </>
          ),
        },
        {
          title: "If returns are due now",
          body: (
            <>
              <P>
                A rejected return is not filed. If you can&apos;t fix the cause on an individual return, you must take reasonable steps to tell the
                client within 24 hours, with the reject code and what it means.{" "}
                <Cite s={G.irs1345}>Publication 1345, page 21</Cite>
              </P>
              <P>
                For an individual return first sent on or before its due date, that publication (pages 21 and 22) gives two ways
                to stay on time:
              </P>
              <List
                items={[
                  "Correct and resend it electronically by the fifth calendar day after the due date.",
                  "File on paper by the due date, or within 10 calendar days after the IRS says it rejected the return, whichever is later. Include a note explaining why it's late.",
                ]}
              />
              <P>
                If your firm expects to file 11 or more individual, estate or trust returns in the year, you may need to attach{" "}
                <Src s={S.form8948} />{" "}
                to a paper one. Box 4 is for a return that was rejected when “the reject condition could not be resolved.” It asks for the reject code and how many times you tried. The form doesn&apos;t mention a dropped
                EFIN, so ask the e-help Desk if you never tried to e-file.
              </P>
              <P>
                Another authorized firm can e-file a return you prepared, “as long as the firm gets the return directly from the
                taxpayer.” <Cite s={S.faq} /> So give the client their finished return and let them take it there.
              </P>
              <P>
                Don&apos;t put another firm&apos;s EFIN in your software, even with permission. The IRS{" "}
                <TextLink href="/blog/efin-when-your-firm-moves-or-changes#never-share-rent-or-borrow-one">bars sharing one</TextLink>.
              </P>
              <P>
                Don&apos;t collect returns to e-file while you wait for a new EFIN, either. The IRS calls that stockpiling, and it
                can deny an application for it. <Cite s={G.irs3112}>Publication 3112, page 9</Cite>{" "}
                Current-year returns held before the IRS opens e-filing for the season don&apos;t count.{" "}
                <Cite s={G.irs1345}>Publication 1345, page 18</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Stop it happening again",
          body: (
            <>
              <P>
                Put one person in charge of the EFIN and the address the IRS has for you. The IRS updates the return counts
                weekly and asks you to check them during filing season. <Cite s={S.maintain} /> If yours look wrong, read{" "}
                <TextLink href="/blog/efin-shows-too-many-returns">what to do when your EFIN shows too many returns</TextLink>.
              </P>
              <P>
                You can paste this into your written security plan. If you don&apos;t have one yet, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is</TextLink>. The second responsible official and the
                off-season checks are our suggestions, not IRS rules.
              </P>
              <CopyText title="EFIN wording for your plan" text={PLAN_LINE} />
              <P>
                The IRS manual is written for IRS staff. It shows how they&apos;re told to handle a case, but it isn&apos;t a
                promise about yours, and it changes. If the person on the phone tells you something different, write it down and
                follow what they say.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "w2-email-scam-payroll-clients";
export const metadata = guideMetadata(SLUG);

const S = {
  irsW2: {
    label: "the IRS page on W-2 data theft",
    href: "https://www.irs.gov/newsroom/form-w-2-ssn-data-theft-information-for-businesses-and-payroll-service-providers",
  },
  irsVideo: {
    label: "the IRS W-2 scam video script",
    href: "https://www.irs.gov/newsroom/w-2-scam-youtube-video-text-script",
  },
  irsPeople: {
    label: "the IRS identity theft guide for individuals",
    href: "https://www.irs.gov/identity-theft-central/identity-theft-guide-for-individuals",
  },
  irs5027: { label: "IRS Publication 5027", href: "https://www.irs.gov/pub/irs-pdf/p5027.pdf" },
  irsPin: {
    label: "the IRS page on identity protection PINs",
    href: "https://www.irs.gov/identity-theft-fraud-scams/get-an-identity-protection-pin",
  },
  irsW2Form: { label: "the IRS instructions for Forms W-2 and W-3", href: "https://www.irs.gov/pub/irs-pdf/iw2w3.pdf" },
  nyW2: { label: "New York's page for employers", href: "https://www.tax.ny.gov/bus/wt/w2-fraud-employer-info.htm" },
  fbiEmail: { label: "the FBI's page on business email scams", href: "https://www.ic3.gov/CrimeInfo/BEC" },
} as const satisfies Record<string, Source>;

const REPORT = `To: dataloss@irs.gov
Subject: W2 Data Loss

Business name: [the employer whose W-2s were sent]
Business EIN: [the employer's EIN]
Contact name: [person the IRS should call]
Contact phone: [direct number]
Number of employees affected: [number]

What happened: On [date], our [payroll office / payroll department] got an email that looked like it came from [job title, such as the owner]. It asked for employees' Forms W-2. On [date and time], we sent Forms W-2 for tax year [year]. On [date and time], we learned the request was fake.

[If you are the outside payroll preparer: We prepare payroll for this employer. Our firm is (name). The employer (knows about this report / has not been reached yet).]`;

const EMPLOYEE_NOTE = `Subject: Your W-2 information was sent to a scammer

On [date], someone pretending to be [job title] asked for our employees' W-2 forms by email. [Our office / The outside firm that prepares our payroll] sent them. We found out on [date].

Your [year] Form W-2 was included. It shows your name, address, Social Security number, pay and tax withheld. [Change this list to match what was really in the file.]

We have reported this to [the IRS, the state tax agency, the FBI's Internet Crime Complaint Center]. [Only list reports already made.]

What you can do now:

1. Ask the IRS for an Identity Protection PIN. It is a six-digit number that helps stop someone else from filing a tax return with your Social Security number. Go to IRS.gov and search for "IP PIN." [Check the page the day you send this. If the online tool is down, say so here.]

2. Place a free fraud alert with one of the three credit bureaus: Equifax (www.equifax.com), Experian (www.experian.com) or TransUnion (www.transunion.com). You can also consider a credit freeze, which gives more protection.

3. If you see signs that someone is using your information, go to IdentityTheft.gov.

4. File your tax return as soon as you have everything you need. If it is rejected because one was already filed, or the IRS sends you a letter, act on it right away.

The IRS will not first contact you by email, text or social media to ask for personal information. We will not ask for your Social Security number about this either.

Questions: call [name] at [number], [days and hours].`;

const RULE = `REQUESTS FOR W-2S AND EMPLOYEE LISTS

This covers any request for Forms W-2, a payroll report, or a list with employees' Social Security numbers, birth dates, addresses or pay. It applies no matter who asks or how urgent it is.

1. For each payroll client, we keep the names of the people who may ask for these records, and a phone number for each. We got the numbers from [the signed agreement / a meeting], not from an email.

2. When a request comes in, we call that person at the number on our list. We never use a number from the request, and a reply to the email does not count.

3. We ask: Did you ask for this? What do you need it for? Would a report without Social Security numbers do?

4. A second person here reads the request and agrees before anything is sent. [If you work alone: I wait until I have spoken to the person, even if that means tomorrow.]

5. We send the file only through [portal name], to the login already set up for that person. We never attach it to an email.

6. If we can't reach the person, we don't send it.

7. We write down the date, who we called, the number we used, what they said, and what we sent.

The same call is required before we change a phone number or email on the list, an employee's bank account for pay, or where payroll reports go.

Approved by [name] on [date]. List last checked with each client on [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Call the real boss at a number you already had. Then email dataloss@irs.gov today, with “W2 Data Loss” as the subject line.
          Don&apos;t attach the W-2s or include any Social Security numbers. Agree with the employer who tells the employees, and if your office e-files
          tax returns, call your IRS Stakeholder Liaison too.
        </>
      }
      lead={
        <>
          For bookkeepers and tax offices that prepare W-2s for other businesses. It applies whether your office sent the forms or your
          client&apos;s staff did.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.irsW2, S.irsVideo, G.irs1345, G.irsBreach, G.irsLiaison, G.irsDataTheft, S.irsPeople, S.irs5027, S.irsPin, S.irsW2Form,
        S.nyW2, G.caAttorneyGeneral, G.fbi, S.fbiEmail, G.ftcParts, G.safeguardsWho,
      ]}
      related={[
        "tax-office-data-breach-who-to-tell",
        "is-this-caller-really-your-client",
        "client-ip-pins-tax-preparer",
        "business-client-ein-stolen-letter-6042c",
      ]}
      next={{
        title: "After the reports are in, look at the rest of your office",
        body: "If this happened today, make the calls and send the IRS email first. The free check can wait.",
      }}
      sections={[
        {
          title: "What to do in the first hour",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Call the real boss",
                    body: (
                      <p>
                        Use a phone number you already had, not one from the email. Ask whether they sent the request, and whether anyone
                        else could be in their mailbox. Don&apos;t reply to the email.
                      </p>
                    ),
                  },
                  {
                    title: "Shut off the file if you can",
                    body: (
                      <p>
                        If you sent a link or used a portal, turn off the link or remove the file now. Check whether it was opened. If
                        you attached the W-2s to an email, treat them as taken.
                      </p>
                    ),
                  },
                  {
                    title: "Keep the evidence",
                    body: (
                      <p>
                        Don&apos;t delete the scam email or your reply. Don&apos;t click anything in it. Write down when it came, when the
                        W-2s went out, and when someone first realized.
                      </p>
                    ),
                  },
                  {
                    title: "Work out whose W-2s were sent",
                    body: (
                      <p>
                        Look at the file you attached to your sent message, or the same file in your records. Don&apos;t open anything the
                        scammer sent. Note each employer, the tax year, and the number of
                        employees, including people who have left.
                      </p>
                    ),
                  },
                  {
                    title: "Email the IRS",
                    body: <p>The address, the subject line and wording to copy are in the next section.</p>,
                  },
                  {
                    title: "Hold other requests",
                    body: (
                      <p>
                        Look for more messages from the same sender, to anyone in your office. Hold any recent request to send money or change
                        a bank account until you&apos;ve checked it by phone. If money was sent, call the bank it was sent from right away.{" "}
                        <Cite s={S.fbiEmail} />
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If the email came from the boss&apos;s real mailbox, or anyone typed a password after clicking a link, someone may still be
                inside an account. Get IT help for that office, use the phone instead of email, and follow{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login">our first-day steps for a strange login</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "How to report stolen W-2s to the IRS, and what to leave out",
          body: (
            <>
              <P>
                The IRS has an email address just for this. Its page is written for both businesses and payroll service providers. It
                says: “If notified quickly after the loss, the IRS may be able to take steps that help protect your employees from
                tax-related identity theft.” <Cite s={S.irsW2} />
              </P>
              <List
                items={[
                  <><strong className="text-white">Address:</strong>{" "}dataloss@irs.gov</>,
                  <><strong className="text-white">Subject line:</strong>{" "}W2 Data Loss</>,
                  <>
                    <strong className="text-white">Put in:</strong>{" "}the business name and its EIN, a contact name and phone number, a
                    summary of how it happened, and how many employees are affected.
                  </>,
                  <>
                    <strong className="text-white">Leave out:</strong>{" "}the W-2s, the list of employees, and every Social Security number.
                    The IRS says not to attach any employee&apos;s personal information.
                  </>,
                ]}
              />
              <P>
                The IRS wants the EIN tied to the loss, so use the employer&apos;s, not yours. If W-2s for several employers were sent, we
                suggest one email for each.
              </P>
              <CopyText title="Email to the IRS" text={REPORT} />
              <P>
                The IRS asks for your phone number so it can call you. If someone calls and you aren&apos;t sure it&apos;s the IRS, don&apos;t
                read out any W-2 information. Hang up and call your{" "}
                <Src s={G.irsLiaison}>IRS Stakeholder Liaison</Src>, the IRS contact for tax professionals, at 202-317-4015.
              </P>
            </>
          ),
        },
        {
          title: "Who tells whom: you, the employer or the employees",
          body: (
            <>
              <P>
                The IRS page doesn&apos;t say whether the employer or the outside payroll preparer should send the report. This is the split
                we suggest. Settle it on the first phone call and write it down, so that nobody assumes the other one did it.
              </P>
              <Table
                caption="Who reports a W-2 email scam when an outside office runs the payroll"
                head={["Who has to hear", "Who we suggest tells them", "How"]}
                body={[
                  [
                    "The employer",
                    "You, if your office sent the W-2s or noticed first",
                    "By phone today, at a number you already had. Follow up in writing, but not to a mailbox that may be broken into.",
                  ],
                  [
                    "The IRS, about the W-2s",
                    "Whoever sent them. If the employer can't be reached today, you send it",
                    <>
                      Email dataloss@irs.gov. Send the other one a copy. <Cite s={S.irsW2} />
                    </>,
                  ],
                  [
                    "The IRS, about your office",
                    "You, if you e-file tax returns and your office sent the W-2s",
                    <>
                      Call your Stakeholder Liaison at 202-317-4015. The deadline is explained below. <Cite s={G.irsLiaison} />
                    </>,
                  ],
                  [
                    "State tax agencies",
                    "The same person who emailed the IRS",
                    <>
                      Email the Federation of Tax Administrators at statealert@taxadmin.org. Ask how to report to each state where wages
                      were reported. Don&apos;t attach W-2s. <Cite s={S.irsW2} />
                    </>,
                  ],
                  [
                    "The FBI",
                    "Whoever got the scam email",
                    <>
                      File a complaint at www.ic3.gov. The IRS says businesses and payroll providers should, and that local police may
                      be asked for a report too.{" "}
                      <Cite s={[S.irsW2, G.fbi]} />
                    </>,
                  ],
                  [
                    "The employees, including former ones",
                    "The employer, because employees know that name",
                    "Use the note below, after an attorney has looked at it. You supply the list of who was in the file.",
                  ],
                  [
                    "Insurers and attorneys",
                    "You call yours, and the employer calls theirs",
                    "Do it today. Ask the insurer what it covers before you hire anyone.",
                  ],
                  [
                    "The credit bureaus, for each person",
                    "Each employee",
                    "Only they can decide on a fraud alert or freeze. The note tells them how.",
                  ],
                ]}
              />
              <P>
                New York asks employers to call its Wage Reporting Unit at 518-457-7105. Have the business name, EIN, address, tax year and
                number of employees ready. <Cite s={S.nyW2} />{" "}
                That page was last updated in 2021, and it spells the taxadmin.org address a little differently. We used the one on the IRS
                page, which was reviewed in December 2026.
              </P>
              <Example title="Example: a made-up payroll client">
                <P>
                  This office and this client are made up. Lena does payroll and tax returns for small businesses. On a Tuesday
                  morning she gets an email that seems to come from the owner of a bakery, and she sends back 14 W-2s. At 2:00 she mentions
                  it on the phone, and the owner says he never asked.
                </P>
                <P>
                  They split the work on that call. Lena emails the IRS at 2:40 with the bakery&apos;s EIN and copies the owner at an
                  address he confirms is safe. She emails the state tax agencies&apos; group, files the FBI complaint, and calls her liaison,
                  insurer and attorney. The owner calls his insurer and his attorney, and will send the employees the note.
                </P>
                <P>
                  Lena also checks the list and finds that two of the 14 people quit last summer. She tells the
                  owner, so they get the note too.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "If you e-file tax returns, your own IRS deadline may be the next business day",
          body: (
            <>
              <P>
                IRS e-file rules have a separate reporting duty. Firms approved to e-file individual returns must report security incidents
                “as soon as possible but not later than the next business day after confirmation of the incident.” That includes an
                event that can lead to “unauthorized disclosure” of taxpayer information. <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
              </P>
              <P>
                The publication doesn&apos;t say whether W-2s you hold only for a payroll client count as taxpayer information. We&apos;d call
                the liaison by the next business day anyway. The email to dataloss@irs.gov is a different report, so don&apos;t count on it
                to meet this one.
              </P>
              <P>
                If the client&apos;s own staff sent the W-2s and nothing of yours was involved, ask the liaison whether you need to report
                anything.
              </P>
              <P>
                Ask the liaison about your EFIN, the number you e-file with. The IRS says its data breach team deactivates it after a tax
                office reports a breach, and you then ask for a new one. Its page doesn&apos;t say whether that happens when only a payroll
                client&apos;s W-2s were taken. Don&apos;t put off the call because of it. <Cite s={G.irsBreach} />
              </P>
              <P>
                The FTC has a separate rule for firms it covers, and tax preparers are among them. If unencrypted customer information about
                500 or more consumers was taken, they must tell the FTC as soon as possible, and no later than 30 days after discovery.{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(j)</Cite>{" "}
                The rule doesn&apos;t say whether your payroll client&apos;s employees count.{" "}
                <Cite s={G.safeguardsWho} />{" "}
                Ask an attorney this week if the number is that high.{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">Our guide to breach deadlines</TextLink>{" "}
                puts them on one timeline. If you don&apos;t prepare returns, see{" "}
                <TextLink href="/blog/do-bookkeepers-need-a-wisp">whether the FTC rule covers bookkeepers</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What to tell the employees whose W-2s were sent",
          body: (
            <>
              <P>
                Tell them soon. The IRS warns that criminals “may immediately attempt to file fraudulent tax returns claiming a
                refund.” <Cite s={S.irsW2} />{" "}
                This note is for the employer to send. Before it goes out, have an attorney check it, because state law may set what it
                must say. If the police or FBI are involved, ask them about timing.
              </P>
              <CopyText title="Note from the employer to employees" text={EMPLOYEE_NOTE} />
              <P>
                The steps in the note come from <Src s={S.irsW2}>the IRS W-2 page</Src>, <Src s={S.irs5027} /> and{" "}
                <Src s={S.irsPin} />. Filing soon is our suggestion. Two points need care this winter:
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">The online PIN tool is down.</strong>{" "}The IRS says it&apos;s offline for maintenance
                    from November 16, 2026 until mid-January 2027. Its page lists other ways to apply, which take longer. Check the page before the note goes out.{" "}
                    <Cite s={S.irsPin} />
                  </>,
                  <>
                    <strong className="text-white">Form 14039 usually comes later.</strong>{" "}That&apos;s the IRS identity theft affidavit.
                    Publication 5027 and the IRS page for tax professionals say to file it only after the IRS contacts the person or
                    their e-filed return is rejected as a duplicate. The IRS guide for individuals is looser. It says to consider filing
                    if a data breach leaked your information. We left the form out of the note for that reason.{" "}
                    <Cite s={[S.irs5027, G.irsDataTheft, S.irsPeople]} />
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "What if those employees are also your tax clients?",
          body: (
            <>
              <P>Their returns are the ones a thief may try to file first. For each one:</P>
              <List
                items={[
                  "Put a note on the client's file, so whoever prepares the return knows.",
                  <>
                    Ask whether they have an IP PIN. A return filed without the right one is rejected or delayed.{" "}
                    <Cite s={S.irsPin} />{" "}
                    <TextLink href="/blog/client-ip-pins-tax-preparer">How to collect and store clients&apos; IP PINs</TextLink>.
                  </>,
                  "Prepare the return as soon as their documents are in. Don't rush out a return that's missing something.",
                  <>
                    If it&apos;s rejected as a duplicate, follow{" "}
                    <TextLink href="/blog/client-return-rejected-already-filed">the steps for a return that was already filed</TextLink>.
                  </>,
                  <>
                    Call them before you act on any emailed change to their refund account.{" "}
                    <TextLink href="/blog/fake-client-email-changed-refund-account">A call-back card for bank changes</TextLink>.
                  </>,
                ]}
              />
              <P>
                You learned about the theft through one client, and you&apos;d be telling another. It&apos;s simplest if the employer&apos;s note
                goes out first. If the employer is slow or refuses, ask an attorney what your contract and the tax privacy rules let you
                say.
              </P>
            </>
          ),
        },
        {
          title: "Does state law require a notice to the employees?",
          body: (
            <>
              <P>
                It may, and the answer depends on where each employee lives. The IRS puts it this way: “State data breach laws vary, so
                check the requirements that apply to your business.” <Cite s={G.irsBreach} />
              </P>
              <P>
                In California, a business must notify any resident whose unencrypted personal information, as the law defines it, was taken by
                someone without permission, or is reasonably believed to have been. If more than 500 residents must be told, the Attorney General gets a sample of the notice.{" "}
                <Cite s={G.caAttorneyGeneral} />
              </P>
              <P>
                California also has a separate duty for a business that holds data belonging to another business.{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell#california-residents-first-then-the-attorney-general">
                  Our breach guide covers that duty and the deadlines
                </TextLink>.
              </P>
              <P>Take these questions to an attorney today:</P>
              <List
                items={[
                  "Which states' laws apply, given where the employees live?",
                  "Is the legal duty to notify on the employer, on us, or on both?",
                  "What is the deadline, and what must the notice say?",
                  "Do we have to offer credit monitoring, and who pays for it?",
                  "What does our payroll agreement say about a loss like this?",
                ]}
              />
            </>
          ),
        },
        {
          title: "A call-back rule that stops the next fake request",
          body: (
            <>
              <P>
                The IRS suggests having two people review any request for W-2s, and calling or meeting the person who asked.{" "}
                <Cite s={S.irsVideo} />{" "}
                Here is that advice as a rule for an office that runs payroll for others. Change it to match what you&apos;ll really do.
              </P>
              <CopyText title="Call-back rule for W-2 requests" text={RULE} />
              <P>
                Go over it with each payroll client before W-2s go out in January. Tell them you&apos;ll always call, even when the boss is in a
                hurry. If you prepare tax returns, put the rule in your written security plan too.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a written security plan is, and who needs one</TextLink>.
              </P>
              <H>Send fewer Social Security numbers</H>
              <P>
                Employers may show only the last four digits on the employees&apos; copies of the W-2. The copy that goes to the Social Security
                Administration must have the full number. Check state rules for state copies. <Cite s={S.irsW2Form} />{" "}
                Ask your payroll software&apos;s maker whether it has a setting for this.
              </P>
            </>
          ),
        },
        {
          title: "What if you got the email but didn't send anything?",
          body: (
            <>
              <P>
                Then you don&apos;t need the data loss report. The IRS still wants to see the scam email. <Cite s={S.irsW2} />{" "}
                If anyone clicked a link or typed a password, start with{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the steps for a strange login</TextLink>.
              </P>
              <Numbered
                items={[
                  {
                    title: "Save the email as a file",
                    body: <p>Don&apos;t print it, scan it or just forward it. The IRS needs the hidden sender details.</p>,
                  },
                  {
                    title: "Attach that file to a new email",
                    body: <p>Send it to phishing@irs.gov with “W2 Scam” as the subject line. Don&apos;t include any W-2s or Social Security numbers.</p>,
                  },
                  {
                    title: "Report it to the FBI",
                    body: <p>File a complaint at <Src s={G.fbi}>www.ic3.gov</Src>.</p>,
                  },
                  {
                    title: "Call the client whose name was used",
                    body: <p>The same scammer may have written to their staff too.</p>,
                  },
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}

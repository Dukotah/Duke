import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "ptin-shows-returns-you-did-not-prepare";
export const metadata = guideMetadata(SLUG);

const S = {
  count: { label: "the IRS page on returns per PTIN", href: "https://www.irs.gov/tax-professionals/returns-per-ptin" },
  professionals: {
    label: "the IRS identity theft page for tax professionals",
    href: "https://www.irs.gov/identity-theft-central/identity-theft-information-for-tax-professionals",
  },
  form: { label: "IRS Form 14157", href: "https://www.irs.gov/pub/irs-pdf/f14157.pdf" },
  proReport: {
    label: "the IRS reporting page for tax professionals",
    href: "https://www.irs.gov/help/report-fraud/help-for-tax-professionals",
  },
  ptinFaq: {
    label: "the IRS PTIN questions page",
    href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-ptin-application-renewal-assistance",
  },
  ptinContact: {
    label: "IRS contacts for PTIN questions",
    href: "https://www.irs.gov/tax-professionals/contact-the-return-preparer-program",
  },
  efinMonitor: {
    label: "the IRS page on monitoring your EFIN",
    href: "https://www.irs.gov/tax-professionals/how-to-maintain-monitor-and-protect-your-efin",
  },
  efinFaq: {
    label: "IRS questions and answers on EFINs",
    href: "https://www.irs.gov/e-file-providers/faqs-about-electronic-filing-identification-numbers-efin",
  },
  numberOnReturn: { label: "26 CFR 1.6109-2", href: "https://www.ecfr.gov/current/title-26/section-1.6109-2" },
  signer: { label: "26 CFR 301.7701-15", href: "https://www.ecfr.gov/current/title-26/section-301.7701-15" },
} as const satisfies Record<string, Source>;

const ASK_FIRM = `Hi [name], my PTIN account shows [number] Form 1040 returns processed this year through [date on the IRS page]. I count [number] that I signed. I need your help today to find out why.

Please run a report of every federal 1040 return sent since January 1 with my PTIN on it. Include prior-year and amended returns, every office and computer, and any second tax program. I need the date sent, who prepared it, and which user sent it. Please don't email client names. Totals are enough for a first answer.

Please also check:
1. Is my PTIN set as the default preparer, or saved under anyone else's name?
2. Does the firm's EFIN count match the firm's own records?
3. Have any clients had a return rejected because one was already filed?

Please keep the reports, and don't delete or change anything yet. If we can't explain the difference, I'll report it to the IRS and tell you when I have.`;

const LOG = `PTIN COUNT

Date checked: [date]
IRS count, and the date it runs through: [number, date]
Returns I signed, same dates, every firm: [number]
Difference: [number]
Reason, and how I checked it: [reason]
Reported to the IRS: [no, or date and any confirmation number]
Next check: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Compare the IRS count with every Form 1040 return you signed that was processed this calendar year, including older tax
          years. Ask each firm you work for to look for returns carrying your PTIN by mistake. If you still can&apos;t explain
          the extra returns, report it online at IRS.gov/SubmitATip as a tax professional. The form for this is Form 14157, Return
          Preparer Complaint.
        </>
      }
      lead={
        <>
          For preparers who sign returns with their own PTIN but file through someone else&apos;s firm. If the EFIN is yours, also
          read <TextLink href="/blog/efin-shows-too-many-returns">what to do when an EFIN count is too high</TextLink>.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.count, S.professionals, S.form, S.proReport, S.ptinFaq, S.ptinContact, S.efinMonitor, S.efinFaq, S.numberOnReturn, S.signer,
        G.irs4557, G.irs3112, G.irs1345, G.irsBreach, G.irsLiaison,
      ]}
      related={[
        "efin-shows-too-many-returns",
        "did-client-identity-theft-come-from-my-office",
        "hide-efin-ptin-on-client-copy",
        "caf-number-under-review",
      ]}
      next={{ title: "See what else protects your number and your clients" }}
      sections={[
        {
          title: "What to do today, in order",
          body: (
            <Numbered
              items={[
                {
                  title: "Save the IRS count",
                  body: (
                    <p>
                      Type IRS.gov into your browser and sign in to your PTIN account from there. Don&apos;t use a link in an
                      email. Print or save the page that shows the count, with today&apos;s date.
                    </p>
                  ),
                },
                {
                  title: "Count the returns you signed",
                  body: (
                    <p>
                      Count federal Form 1040 returns sent since January 1, on paper or by e-file, for every firm you worked for. The{" "}
                      <TextLink href="#why-the-count-can-look-wrong">list of ordinary reasons</TextLink>{" "}
                      below shows what people miss.
                    </p>
                  ),
                },
                {
                  title: "Ask the firm the same day",
                  body: (
                    <p>
                      The firm can search its tax software for your PTIN. You may not be able to. There&apos;s a{" "}
                      <TextLink href="#what-to-tell-the-firm-whose-efin-you-use">message to copy</TextLink>{" "}
                      below.
                    </p>
                  ),
                },
                {
                  title: "Report what you can't explain",
                  body: (
                    <p>
                      Start at <Src s={S.proReport} />. It covers compromised PTINs and return count discrepancies. If the firm
                      is slow to answer, we suggest you don&apos;t wait more than a day.
                    </p>
                  ),
                },
                {
                  title: "Look for signs that client information was stolen",
                  body: (
                    <>
                      <p>
                        A thief can have your PTIN without getting into your computer, because it goes on every return you
                        sign. <Cite s={S.numberOnReturn} />{" "}
                        Still, the IRS lists a high count as a sign of data theft. Other signs are clients&apos; returns
                        rejected because one was already filed, and IRS identity letters to clients who haven&apos;t
                        filed. <Cite s={[G.irs4557, G.irsBreach]} />
                      </p>
                      <p>
                        If you see any of those, tell the firm&apos;s owner now. If you think client information was stolen,
                        contact the <Src s={G.irsLiaison}>IRS Stakeholder Liaison</Src>{" "}
                        for your state right away. See{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">who else to tell, and by when</TextLink>.
                      </p>
                    </>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Where the PTIN count is, and what it includes",
          body: (
            <>
              <P>
                In your PTIN account, choose “Returns per PTIN” from the main menu. The IRS says the chart is updated weekly and
                “includes only Form 1040 series returns processed through the date specified.” <Cite s={S.count} />
              </P>
              <List
                items={[
                  "It covers returns processed in the calendar year. A 2023 return processed this year belongs in this year's count.",
                  "Business returns, such as Forms 1120-S and 1065, aren't in it.",
                  "The IRS page doesn't say how it treats amended returns, rejected returns or extensions. We couldn't confirm any of the three.",
                ]}
              />
              <P>
                IRS sources disagree about who can see the count. Publication 4557, from June 2024, limits it to attorneys, CPAs,
                enrolled agents and Annual Filing Season Program participants who file 50 or more
                returns. <Cite s={G.irs4557}>Publication 4557, page 8</Cite>{" "}
                An IRS identity theft page still gives a similar limit. <Cite s={S.professionals} />{" "}
                But the IRS page about the count itself, updated October 15, 2026, says: “Data is available for all PTIN holders that have federal tax
                returns processed under their PTIN in the calendar year.” <Cite s={S.count} />{" "}
                Go by that page and look. If you don&apos;t see the count, call the PTIN line at 877-613-7846.
              </P>
            </>
          ),
        },
        {
          title: "Why the count can look wrong",
          body: (
            <>
              <P>
                The IRS gives one common reason for a low count. The other reasons here are our suggestions of what to check.
              </P>
              <Table
                caption="Reasons a PTIN count differs from your own records"
                head={["What happened", "IRS count looks", "What to check"]}
                body={[
                  [
                    "You left out older tax years or amended returns",
                    "Too high",
                    "Run your report by the date sent, not by tax year. Then see if amended returns, Form 1040-X, make up the difference.",
                  ],
                  [
                    "You mailed some returns on paper",
                    "Too high",
                    "An e-file report may leave them out. One mailed late last year may also have been processed this year.",
                  ],
                  [
                    "You worked for two firms this year",
                    "Too high",
                    "Add the returns you signed at each one.",
                  ],
                  [
                    "You signed returns a coworker drafted",
                    "Too high",
                    <>
                      Count them as yours. The signing preparer is the one with primary responsibility for the return being
                      right. <Cite s={S.signer} />
                    </>,
                  ],
                  [
                    "The firm's software puts your PTIN on other people's returns",
                    "Too high",
                    "Look at the default preparer and each user's setup. This is a mistake to fix, even though nobody stole anything.",
                  ],
                  [
                    "A firm you left still has your PTIN in its software",
                    "Too high",
                    "Ask it to search for returns sent after your last day, and to remove your number.",
                  ],
                  [
                    "Your own PTIN was typed wrong in the software",
                    "Too low",
                    <>
                      Compare it with your PTIN account, digit by digit. The IRS calls this the most common cause of a low
                      count. <Cite s={S.count} />
                    </>,
                  ],
                  [
                    "You counted business returns, or returns someone else signed",
                    "Too low",
                    "Take them out of your number.",
                  ],
                  [
                    "You sent returns after the date on the IRS chart",
                    "Too low",
                    "Count only up to that date, then look again next week.",
                  ],
                ]}
              />
              <P>
                If returns went out with the wrong preparer&apos;s number, keep a list of them. The IRS pages we read don&apos;t say how to correct
                returns already filed that way. Ask the PTIN line, or a tax attorney if there are many.
              </P>
              <P>
                The IRS doesn&apos;t give a number for how big a gap matters. Its web page says “substantially higher”, and the
                form says “significantly different”. <Cite s={[S.count, S.form]} />{" "}
                We suggest reporting any extra returns you can&apos;t explain after these checks.
              </P>
            </>
          ),
        },
        {
          title: "PTIN and EFIN side by side: who sees each count, and who to call",
          body: (
            <>
              <Table
                caption="PTIN and EFIN compared"
                head={["", "PTIN", "EFIN"]}
                body={[
                  [
                    "Whose number it is",
                    <>Yours. It identifies the person who signs the return. <Cite s={S.numberOnReturn} /></>,
                    <>The firm&apos;s. It identifies the business that e-files. <Cite s={S.efinFaq} /></>,
                  ],
                  [
                    "Who can see the count",
                    "You, in your own PTIN account. We found no IRS page that offers the firm a view of it.",
                    <>
                      People the firm has given access to its e-file application.{" "}
                      <Cite s={G.irs3112}>Publication 3112, page 7</Cite>{" "}
                      If that isn&apos;t you, ask the owner to look.
                    </>,
                  ],
                  [
                    "Where it is",
                    "PTIN account, “Returns per PTIN”",
                    <>e-Services, in the e-file application, “EFIN Status” <Cite s={S.efinMonitor} /></>,
                  ],
                  [
                    "What it covers",
                    "Form 1040 series returns with your PTIN, from any firm",
                    "Returns e-filed under the firm's number, by every preparer there",
                  ],
                  ["How often it's updated", "Weekly", "Weekly"],
                  [
                    "Where to report a count that's too high",
                    <>The <Src s={S.proReport}>IRS reporting page for tax professionals</Src>, with Form 14157</>,
                    <>The IRS e-help Desk, 866-255-0654, 6:30 a.m. to 6 p.m. Central <Cite s={S.efinFaq} /></>,
                  ],
                  [
                    "Who can answer account questions",
                    <>
                      The PTIN line, 877-613-7846, Monday to Friday, 8 a.m. to 5 p.m. Central, or its web
                      chat <Cite s={S.ptinContact} />
                    </>,
                    "The same e-help Desk",
                  ],
                  [
                    "What happens to a misused number",
                    "We found no IRS page that says a misused PTIN is replaced. Ask the PTIN line.",
                    <>
                      The IRS turns it off. A principal or responsible official of the firm calls and proves who they are to get
                      a new one. <Cite s={S.efinFaq} />
                    </>,
                  ],
                ]}
              />
              <P>
                The two counts can point to different problems. If your PTIN count is high and the firm&apos;s EFIN count matches
                its records, the extra returns probably didn&apos;t go out under that EFIN. If both are high, the firm may have the
                bigger problem, and its owner should call the e-help Desk that day.
              </P>
            </>
          ),
        },
        {
          title: "How to report it, with a filled-in Form 14157",
          body: (
            <>
              <P>
                Form 14157 is called “Return Preparer Complaint”, so it can look like the wrong form when you&apos;re the one
                harmed. The August 2026 version has a box for you: “Return Preparer self reported event (Compromised PTIN, data
                breach/security incident, return count discrepancy, someone used your identity to obtain a PTIN)”. <Cite s={S.form} />
              </P>
              <P>
                Its instructions say to submit the report online at IRS.gov/SubmitATip. On that page, pick “Report as tax pro”.
                The IRS asks for a written account of what happened, supporting documents, and contact details for you and your
                firm, including PTINs. <Cite s={[S.form, S.proReport]} />{" "}
                We couldn&apos;t open the online form itself, so its questions may come in a different order. The PDF gives no
                address to mail it to.
              </P>
              <Example title="A made-up preparer who files through someone else's firm">
                <P>
                  Rosa, the firm and all the numbers are invented. Rosa is paid to prepare returns at Hill Street Tax and
                  doesn&apos;t have her own EFIN. On March 17 the IRS chart shows 212 returns through March 13. She signed 131. The
                  firm found no others.
                </P>
              </Example>
              <Table
                caption="Form 14157 filled in for a made-up preparer whose PTIN was misused"
                head={["Part of the form", "What Rosa puts", "Why"]}
                body={[
                  [
                    "1. Professional status",
                    "Other/Unknown",
                    "She isn't an attorney, CPA, enrolled agent or payroll provider.",
                  ],
                  [
                    "2 to 6. Preparer's name, business and contact details",
                    "Her own name and contact details, and Hill Street Tax as the business",
                    "The form doesn't say whose details go here in a self-report. We read it as yours. Say so in 11b.",
                  ],
                  [
                    "7. EFIN",
                    "Hill Street Tax's EFIN, after asking the owner",
                    "It's the firm's number, not hers.",
                  ],
                  ["8. PTIN", "Her PTIN", "This is the number being misused."],
                  ["9. EIN", "Blank", "She doesn't have one. The form asks for “all known information”."],
                  [
                    "10a. Tax periods impacted",
                    "“Not known. Returns processed January 1 to March 13.”",
                    "The chart doesn't tell her which tax years the extra returns are for.",
                  ],
                  ["10b. Fee paid to preparer", "No", "She is reporting about herself, so she paid no one."],
                  [
                    "11a. Complaints",
                    "“Return Preparer self reported event”",
                    "If she knew who used her number, the report would be about that person, and “PTIN Issues” would fit.",
                  ],
                  ["11b. Facts", "The statement below", "This is the part that explains the rest."],
                  [
                    "Section C. Are you the taxpayer?",
                    "No. In box 12: “Not known. See 11b.” The rest is blank.",
                    "She doesn't know whose returns they are. The form doesn't cover this case, so this is our suggestion.",
                  ],
                  ["Section D. Your information", "Her name, address, phone, email and the date", "So the IRS can reach her."],
                  [
                    "23. Relationship to preparer",
                    "“Return preparer self reported event”",
                    "It matches the box in 11a.",
                  ],
                ]}
              />
              <Example title="Rosa's statement for box 11b (made up)">
                <P>
                  “I am the PTIN holder named in Section A, and I am reporting misuse of my own PTIN. On March 17 my PTIN account
                  showed 212 Form 1040 series returns processed through March 13. I signed 131 in that period. I did not prepare,
                  sign or approve the other 81.
                </P>
                <P>
                  “I have worked only for Hill Street Tax this year. On March 17 the owner searched the firm&apos;s tax software for my
                  PTIN and found the same 131, including 6 prior-year returns. The firm&apos;s EFIN count matches its
                  records. My PTIN is entered correctly and is not saved under another user.
                </P>
                <P>
                  “I do not know who filed the 81 returns, or under what EFIN. I worked at another firm until last October and have
                  asked it to check. I have no sign so far that client files were taken. Attached: my PTIN count page and the
                  firm&apos;s report totals, with no client names. Please tell me how to stop the misuse and whether I need a new
                  PTIN.”
                </P>
              </Example>
              <List
                items={[
                  <>
                    <strong className="text-white">Write only what you know.</strong>{" "}
                    The IRS asks you to include anything you have about who may be using your number. <Cite s={S.ptinFaq} />{" "}
                    Say which parts are a guess. The form warns that false information may bring
                    penalties. <Cite s={S.form} />
                  </>,
                  <>
                    <strong className="text-white">Leave client names out unless you have consent.</strong>{" "}
                    The form says: “Please obtain your client&apos;s consent before sharing any protected tax information, even
                    with the IRS.” <Cite s={S.form} />{" "}
                    If the report needs client details, ask an attorney first. The form also calls information about another
                    professional confidential, so ask the firm&apos;s owner before you include its EFIN or records.
                  </>,
                  <>
                    <strong className="text-white">Save a copy</strong> of the report, the date and any confirmation number.
                  </>,
                  <>
                    <strong className="text-white">Don&apos;t turn off your PTIN to stop the thief.</strong>{" "}
                    Your account has an “Inactivate my PTIN” choice. The IRS says you can&apos;t prepare federal returns for pay
                    while it&apos;s inactive. <Cite s={S.ptinFaq} />{" "}
                    Talk to the PTIN line before you change anything.
                  </>,
                ]}
              />
              <P>
                We found no IRS page that says how long a report takes or what you&apos;ll hear back. Keep checking the count each
                week. If it keeps climbing, call the PTIN line and ask what more you can send.
              </P>
            </>
          ),
        },
        {
          title: "What to tell the firm whose EFIN you use",
          body: (
            <>
              <P>
                Tell the owner the same day, even if you think the firm isn&apos;t involved. Firms that e-file individual returns
                must report a security incident to the IRS no later than the next business day after confirming
                it. <Cite s={G.irs1345}>Publication 1345, page 6</Cite>{" "}
                A high PTIN count may be the first sign the firm gets.
              </P>
              <CopyText title="Message to the firm" text={ASK_FIRM} />
              <P>
                If you think someone at the firm, or a firm you left, used your number on purpose, talk to an attorney before you
                accuse anyone. You can still report the count to the IRS. Keep your own count pages and notes, but don&apos;t copy
                client files to prove your point.
              </P>
            </>
          ),
        },
        {
          title: "A line for your log, each time you check",
          body: (
            <>
              <P>
                The IRS advises checking PTIN counts weekly. <Cite s={G.irs4557}>Publication 4557, page 4</Cite>{" "}
                We suggest weekly in tax season and at least monthly the rest of the year. It should take about 5 minutes once you
                have your own number, by our estimate.
              </P>
              <Table
                caption="Three PTIN checks in a made-up preparer's log"
                head={["Date checked", "IRS count", "Returns I signed", "What I found and did"]}
                body={[
                  ["February 10", "38, through February 6", "38", "Match."],
                  [
                    "March 3",
                    "97, through February 27",
                    "93",
                    "IRS 4 higher. I had left out 4 prior-year returns. Now it matches.",
                  ],
                  [
                    "March 17",
                    "212, through March 13",
                    "131",
                    "IRS 81 higher. Firm searched the same day and found no reason. Reported to the IRS at 4:15. Check again March 24.",
                  ],
                ]}
              />
              <CopyText title="PTIN count log" text={LOG} />
              <P>
                If you run your own practice, put this check in your written security plan and name who does it. Here&apos;s{" "}
                <TextLink href="/blog/what-is-a-wisp">what that plan is and who needs one</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

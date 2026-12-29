import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "tax-office-data-breach-who-to-tell";
export const metadata = guideMetadata(SLUG);

const S = {
  ftcForm: {
    label: "the FTC's reporting form",
    href: "https://www.ftc.gov/business-guidance/privacy-security/gramm-leach-bliley-act/safeguards-rule-form",
  },
  ftcExplains: { label: "the FTC's 2023 explanation", href: "https://www.federalregister.gov/d/2023-24412" },
  ftcNotice: { label: "the FTC's December 2026 notice", href: "https://www.federalregister.gov/d/2026-25842" },
  irsManyRoles: {
    label: "the IRS steps for firms with several e-file roles",
    href: "https://www.irs.gov/e-file-providers/instructions-for-reporting-web-site-security-incidents-updated-10-02-08",
  },
  irsPin: {
    label: "the IRS page on identity protection PINs",
    href: "https://www.irs.gov/identity-theft-fraud-scams/get-an-identity-protection-pin",
  },
  caForm: {
    label: "the California Attorney General's form",
    href: "https://oag.ca.gov/privacy/databreach/report-a-breach",
  },
} as const satisfies Record<string, Source>;

const CONTACT_SHEET = `IF CLIENT INFORMATION GETS OUT: WHO WE CALL
Office: [name]     Filled in on: [date]
Who makes the calls: [name, cell]     Backup person: [name, cell]

START HERE
Day and time anyone first noticed: ____________
Who noticed, and what they saw: ____________
Day and time we confirmed it: ____________

CALL TODAY
Insurance company, claims line: [number]     Policy number: [number]
Attorney: [name, number]
IT person or company: [name, number, after-hours number]
IRS Stakeholder Liaison: 202-317-4015
   California email: cl.sl.area.5@irs.gov
   Deadline: next business day after we confirm it
   If we have more than one IRS e-file role: follow "Instructions for reporting security incidents" on IRS.gov instead
Local police, non-emergency line: [number]     Report number: ____________
Tax software company, security or support line: [number]     Account number: [number]

THIS WEEK
State tax agency for each state we file in: [agency, number]
FBI Internet Crime Complaint Center: www.ic3.gov
IRS e-help Desk, to ask for a new EFIN: 866-255-0654
Bank, if account numbers were taken: [name, number]

WITHIN 30 DAYS OF THE DAY ANYONE FIRST KNEW
FTC, if 500 or more people: on ftc.gov, search for "Safeguards Rule Security Event Reporting Form"
California residents: letter mailed by ____________
Clients in other states: [state, deadline from our attorney]

WITHIN 15 DAYS OF TELLING CALIFORNIA RESIDENTS
California Attorney General, if more than 500 were told: oag.ca.gov/privacy/databreach/report-a-breach

CALL LOG
Date and time / who we spoke to / what they said / case number
____________
____________
____________

Paper copies are kept: [place in the office] and [place outside the office]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Call your insurer and an attorney today. If you e-file individual returns, you must also tell the IRS no later than the
          next business day after you confirm it. If unencrypted client information was taken, affected California residents must hear from you within 30 days, with limited exceptions. So must the FTC if 500 or more people are involved.
        </>
      }
      lead={
        <>
          This is for a small tax office with a hacked mailbox, a stolen laptop or files sent to the wrong place. It covers who to
          tell, and by when.
          {linkIsUp("/blog/first-day-lost-laptop-suspicious-login") && (
            <>
              {" "}For what to do with the device or the account itself, start with{" "}
              <TextLink href="/blog/first-day-lost-laptop-suspicious-login">our first-day guide</TextLink>.
            </>
          )}
        </>
      }
      read="December 27, 2026"
      sources={[
        G.irs1345, G.irsBreach, G.irsDataTheft, G.irsLiaison, S.irsManyRoles, S.irsPin, G.irs4557, G.irs3112, G.ftcParts, G.ftcExempt,
        G.safeguardsWho, S.ftcForm, S.ftcExplains, S.ftcNotice, G.ftcBreachGuide, G.caBreachLaw, G.caAttorneyGeneral, S.caForm,
        G.fbi,
      ]}
      related={["first-day-lost-laptop-suspicious-login", "ransomware-protection-small-business", "under-5000-clients-ftc-safeguards", "what-is-a-wisp"]}
      next={{
        title: "Get ready before you need this page",
        body: "If something is happening right now, call your insurer, your attorney and the IRS liaison first. If you're filling in the breach page of your plan, the free check shows what else to look at.",
      }}
      sections={[
        {
          title: "Make these calls first",
          body: (
            <>
              <P>
                Stop it from getting worse first. Take an affected computer off the network, but leave it on and don&apos;t delete or
                wipe anything. If it&apos;s an account, change the password from a clean device and sign out every other device.
              </P>
              <P>
                Then use a phone. Don&apos;t send anything from an account that might be broken into. Write down the day and time someone
                noticed before the first call, because deadlines can run from that day.
              </P>
              <Numbered
                items={[
                  {
                    title: "Your insurer",
                    body: (
                      <p>
                        Ask whether your policy covers this, and whether you have to use their attorney or computer experts. Ask
                        before you hire anyone.
                      </p>
                    ),
                  },
                  {
                    title: "An attorney who handles data breaches",
                    body: (
                      <p>
                        Ask which notices apply to you, and which states&apos; laws. If you don&apos;t have an attorney, ask the
                        insurer for a name.
                      </p>
                    ),
                  },
                  {
                    title: "Your IRS Stakeholder Liaison",
                    body: (
                      <p>
                        This is the IRS contact for tax professionals. The number is 202-317-4015 for every state on{" "}
                        <Src s={G.irsLiaison}>the IRS contact list</Src>. In California you can also write to cl.sl.area.5@irs.gov.
                        Don&apos;t let the first two calls push this one past the IRS deadline.
                      </p>
                    ),
                  },
                  {
                    title: "The police",
                    body: (
                      <p>
                        File a report and write down its number. Ask if they need you to hold off on telling clients.
                      </p>
                    ),
                  },
                  {
                    title: "Your tax software company",
                    body: <p>Ask them to look for returns you didn&apos;t send, and to help you lock the account.</p>,
                  },
                ]}
              />
              <P>
                If your computers are locked and someone wants money,{" "}
                <TextLink href="/blog/ransomware-protection-small-business">read the ransomware guide</TextLink>{" "}too. The IRS asks
                ransomware victims to contact the FBI and CISA, the federal cybersecurity agency, as well as the IRS.{" "}
                <Cite s={G.irs4557}>Publication 4557, page 11</Cite>
              </P>
              <P>
                If you have no written security plan, make these calls first. Then read{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is, and who needs one</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Every deadline on one timeline",
          body: (
            <>
              <P>These are the last days allowed. Both the IRS and the FTC say as soon as possible.</P>
              <Table
                caption="Breach notice deadlines for a California tax office, in order"
                head={["By when", "Who to tell", "When it applies"]}
                body={[
                  [
                    "Today",
                    "Insurer, attorney, police and tax software company",
                    "Any time client information may be out. This is the order we suggest. Check your policy for its own deadline.",
                  ],
                  [
                    "Next business day after you confirm it",
                    "IRS Stakeholder Liaison",
                    <>
                      You e-file individual returns. The rule gives no minimum number of clients.{" "}
                      <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
                    </>,
                  ],
                  [
                    "30 days after discovery",
                    "The FTC, on its online form",
                    <>
                      Unencrypted information about 500 or more consumers was taken.{" "}
                      <Cite s={G.ftcParts}>16 CFR 314.4(j)</Cite>
                    </>,
                  ],
                  [
                    "30 calendar days after discovery",
                    "Each affected California resident",
                    <>
                      Unencrypted personal information on a computer was taken, or you reasonably believe it was. One person is
                      enough. <Cite s={G.caBreachLaw}>Civil Code 1798.82(a)</Cite>
                    </>,
                  ],
                  [
                    "15 calendar days after you tell those residents",
                    "California Attorney General",
                    <>
                      You had to notify more than 500 California residents.{" "}
                      <Cite s={G.caBreachLaw}>Civil Code 1798.82(f)</Cite>
                    </>,
                  ],
                  [
                    "Ask your attorney",
                    "People and agencies in other states",
                    "An affected client lives in another state. Each state has its own law.",
                  ],
                ]}
              />
              <Example title="A made-up office, day by day">
                <P>
                  This office is invented to show how the dates work. Three people prepare returns in Petaluma. A thief gets into
                  one mailbox that holds returns for 640 people. Of those, 620 live in California.
                </P>
                <List
                  items={[
                    <><strong>Monday, March 1, 2027.</strong>{" "}The receptionist sees sent messages nobody wrote. She writes down the time and tells the owner. The owner locks the account, then calls the insurer and an attorney.</>,
                    <><strong>Wednesday, March 3.</strong>{" "}Their IT company confirms that someone opened client returns in the mailbox.</>,
                    <><strong>Thursday, March 4.</strong>{" "}The last day to tell the IRS. The owner had already called on Tuesday, because she believed returns were exposed.</>,
                    <><strong>Monday, March 22.</strong>{" "}The office mails letters to all 640 people, after the attorney checks the rules for the 20 who live elsewhere.</>,
                    <><strong>Wednesday, March 31.</strong>{" "}The last day for the FTC form and the California letters, counting 30 days from March 1. The office counts from the day the receptionist noticed, not the day the IT company confirmed it.</>,
                    <><strong>Tuesday, April 6.</strong>{" "}The last day to send the Attorney General a sample letter, 15 days after mailing.</>,
                  ]}
                />
              </Example>
            </>
          ),
        },
        {
          title: "The IRS: who has to report, and what counts",
          body: (
            <>
              <P>
                The deadline is in the IRS rules for e-file providers. It says providers of individual returns “must report security
                incidents to the IRS as soon as possible but not later than the next business day after confirmation of the
                incident.” Individual returns means the 1040 family. <Cite s={G.irs1345}>Publication 1345, pages 4 and 6</Cite>
              </P>
              <P>
                What counts is broad: “an event that can result in an unauthorized disclosure, misuse, modification, or destruction
                of taxpayer information.” It says “can result,” so don&apos;t wait to see whether anyone uses the information.
              </P>
              <Table
                caption="How each kind of office reports to the IRS"
                head={["Your office", "What to do"]}
                body={[
                  [
                    "You e-file clients' 1040s with an office EFIN, through tax software",
                    <>
                      You must report. The IRS calls this kind of office an electronic return originator, or ERO. If that&apos;s your
                      only e-file role, contact your Stakeholder Liaison. <Src s={G.irsLiaison}>Contact list by state</Src>
                    </>,
                  ],
                  [
                    "You have more than one e-file role with the IRS",
                    <>
                      You must report, by encrypted file and email instead. <Src s={S.irsManyRoles}>Follow the IRS steps</Src>. Your
                      IRS e-file application shows your roles.
                    </>,
                  ],
                  [
                    "You prepare returns under another firm's EFIN",
                    "Tell that firm today, so it can report on time. Ask your attorney whether you should report too.",
                  ],
                  [
                    "You prepare returns and don't e-file",
                    <>
                      That deadline is written for e-file providers. The IRS still says any preparer with a breach should report it,
                      and should contact the liaison immediately. <Cite s={G.irsBreach} />
                    </>,
                  ],
                ]}
              />
              <P>
                The regular IRS phone lines can&apos;t take this report. The liaison passes it to IRS Criminal Investigation and the
                IRS data breach team. Don&apos;t give clients the liaison&apos;s number, because the IRS asks you not to.{" "}
                <Cite s={[G.irsDataTheft, G.irsBreach]} />
              </P>
              <P>
                Reporting fast helps your clients. The IRS says it can then take steps to block fake returns filed in their names. <Cite s={G.irsDataTheft} />
              </P>
            </>
          ),
        },
        {
          title: "What to have in hand before you call",
          body: (
            <>
              <P>
                Don&apos;t miss a deadline because this list isn&apos;t finished. Call with what you have and send the rest later.
              </P>
              <H>For the IRS</H>
              <P>
                This is the list on <Src s={G.irsBreach}>the IRS data breach page</Src>, in plainer words.
              </P>
              <Checklist
                items={[
                  { item: "Your name and phone number" },
                  { item: "The date it happened, if you know it" },
                  { item: "How you found out" },
                  { item: "Whether your logins use a second step, such as a code or an app, and which ones do" },
                  { item: "Your firm's name and its employer identification number (EIN)" },
                  { item: "Everyone who worked for you this year and last year, with their PTIN, EFIN and CAF number if they have one. A CAF number is what the IRS gives you when you file a power of attorney" },
                  { item: "The Social Security numbers or ITINs of affected individual clients, as a bare list. Leave off names and addresses, and leave out business clients' EINs" },
                  { item: "Which of your own EFINs, PTINs or CAF numbers were exposed" },
                ]}
              />
              <P>
                Our suggestion: ask the liaison how to send the list of numbers safely. Don&apos;t put it in an ordinary email, and
                don&apos;t send it from the account that was broken into.
              </P>
              <H>For the insurer, the attorney and everyone after them</H>
              <Checklist
                items={[
                  { item: "Your policy number" },
                  { item: "The day anyone in the office first noticed, and the day you confirmed it" },
                  { item: "What was taken or opened: which mailbox, laptop, folder or cabinet" },
                  { item: "What kinds of information were in it, such as Social Security numbers, bank accounts or driver's licenses" },
                  { item: "Whether it was encrypted, and whether the thief could also have the password or key" },
                  { item: "How many people, counted by the state they live in. Include spouses, dependents and former clients" },
                  { item: "What you've already done, with times" },
                  { item: "The police report number" },
                ]}
              />
            </>
          ),
        },
        {
          title: "Expect your EFIN to be turned off",
          body: (
            <>
              <P>
                Your EFIN is the number that lets your office e-file. The IRS says its data breach team will deactivate it “to
                prevent criminals from filing tax returns using your information.” To get a new one, call the IRS e-help Desk at
                866-255-0654. <Cite s={G.irsBreach} />
              </P>
              <P>
                The page doesn&apos;t say how fast it&apos;s turned off or how long a new one takes. In filing season, ask the
                liaison these questions on the first call:
              </P>
              <List
                items={[
                  "When will our EFIN stop working?",
                  "What should we do with returns that are ready to send, or sent and not yet accepted?",
                  "What do you need from us before a new EFIN can be issued?",
                  "Do we need a new CAF number as well?",
                ]}
              />
              <P>
                Also check how many returns the IRS shows for your EFIN this year.{" "}
                <TextLink href="/blog/efin-shows-too-many-returns">More than you sent</TextLink>{" "}can mean someone else is filing with
                it.
                {linkIsUp("/blog/efin-dropped-or-inactive") && (
                  <>
                    {" "}If your software or IRS screen already says dropped or inactive,{" "}
                    <TextLink href="/blog/efin-dropped-or-inactive">see what each word means</TextLink>.
                  </>
                )}
              </P>
              <P>
                The IRS tells offices to work out how the thief got in, and fix it, before they go back to preparing returns and get
                a new EFIN. Keep the repair notes from your IT person. <Cite s={G.irs4557}>Publication 4557, page 12</Cite>
              </P>
              <P>
                Then list the clients with a due date coming up. Don&apos;t borrow another office&apos;s EFIN. The IRS bars sharing them.{" "}
                <Cite s={G.irs3112}>Publication 3112, page 9</Cite>
                {linkIsUp("/blog/efin-dropped-or-inactive") && (
                  <>
                    {" "}
                    <TextLink href="/blog/efin-dropped-or-inactive#if-returns-are-due-now">How to get those returns filed on
                    time</TextLink>
                  </>
                )}
              </P>
            </>
          ),
        },
        {
          title: "The FTC: 500 or more people",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers businesses that prepare income tax returns, at any size. <Cite s={G.safeguardsWho} />{" "}It&apos;s
                the same rule that requires a written security plan. If a breach involves at least 500 consumers,
                you must tell the FTC “as soon as possible, and no later than 30 days after discovery.”{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(j)</Cite>
              </P>
              <Named
                items={[
                  {
                    name: "When the 30 days start",
                    body: (
                      <>
                        On the first day the breach is known to any employee, officer or agent of yours, other than the person who
                        did it. If your receptionist knows on Monday, you know on Monday.{" "}
                        <Cite s={G.ftcParts}>314.4(j)(2)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "What sets it off",
                    body: (
                      <>
                        Someone got unencrypted customer information without the customer&apos;s permission. If they got into it, the rule presumes they took it, unless you have reliable evidence that they didn&apos;t or couldn&apos;t.
                        Paper files are customer information too. <Cite s={G.safeguardsWho}>314.2(d) and (m)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Why encryption matters",
                    body: (
                      <>
                        Encryption scrambles files so they can&apos;t be read without a password or key. If the laptop was encrypted
                        and nobody unauthorized got the key, this notice isn&apos;t set off. If the key was exposed too, the
                        information counts as unencrypted. <Cite s={G.safeguardsWho}>314.2(m)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "A lost laptop that wasn't encrypted",
                    body: (
                      <>
                        Losing it in public is enough to presume the information was taken. The FTC gives an example of evidence that
                        can answer that: the laptop came back, and an expert&apos;s analysis showed the files were never opened, changed or transferred. <Cite s={S.ftcExplains}>88 FR 77503, footnote 48</Cite>
                      </>
                    ),
                  },
                  {
                    name: "If you aren't sure it's 500",
                    body: (
                      <>
                        The FTC said in December 2026 that you don&apos;t need “an extensive forensic investigation” to meet the
                        reporting rule. It also said the rule “does not penalize” reporting a breach that might involve fewer than
                        500. <Cite s={S.ftcNotice} />
                      </>
                    ),
                  },
                ]}
              />
              <H>What to gather before you open the form</H>
              <P>
                <Src s={S.ftcForm}>The form is online</Src>. The FTC estimates about 5 hours to read the instructions, gather the
                information and fill it in. None of the boxes asks for a client&apos;s name or Social Security number. The
                made-up answers are for the Petaluma office above.
              </P>
              <Table
                caption="The boxes on the FTC form, and what to have ready for each"
                head={["Box on the form", "What to have ready", "Made-up answer"]}
                body={[
                  [
                    "Name of Affected Financial Institution",
                    "Your firm's legal name. The rule treats a tax preparation business as a financial institution.",
                    "The firm's name, as on its EIN letter",
                  ],
                  [
                    "Contact person: name, email, phone",
                    "Someone who will answer for the next few months. Don't give an email account that was broken into.",
                    "The owner, with a new email address and her cell",
                  ],
                  [
                    "This is an update to an existing report",
                    "Leave it empty the first time. Check it if you file again to correct the numbers.",
                    "Not checked",
                  ],
                  [
                    "Submitter Contact Information",
                    "Only if someone else files for you, such as your attorney: firm, name, email and phone.",
                    "Blank, because the owner files",
                  ],
                  [
                    "Start Date and End Date",
                    <>
                      When the break-in began and ended, which may not be the day you noticed. The rule asks for dates only if you can
                      work them out. <Cite s={G.ftcParts}>314.4(j)(1)(iii)</Cite>
                    </>,
                    "February 24 to March 1, 2027, from the sign-in history",
                  ],
                  [
                    "Number of Consumers Affected or Potentially Affected",
                    "Your count of people, including those you aren't sure about.",
                    "640",
                  ],
                  [
                    "Types of information involved",
                    "The kinds of details, not the details themselves.",
                    "Names, addresses, birth dates, Social Security numbers, bank account numbers, wages",
                  ],
                  [
                    "Summary of Notification Event",
                    "Three or four plain sentences: what happened, how you found out, and what you did.",
                    "“Someone signed in to one employee's mailbox without permission. The mailbox held client tax returns. We found it on March 1, 2027, locked the account and hired an outside company to investigate.”",
                  ],
                  [
                    "Request Secure File Transfer Link",
                    "For sending more documents safely. The form suggests it for someone filing one report for several businesses. Instructions should come by email within two business days.",
                    "Not checked",
                  ],
                  [
                    "Law Enforcement Delay Requested",
                    <>
                      Check it only if law enforcement asked for a delay in making the report public. Have the official&apos;s
                      written statement and contact details. <Cite s={G.ftcParts}>314.4(j)(1)(vi)</Cite>
                    </>,
                    "Not checked",
                  ],
                ]}
              />
              <P>
                Save a picture or a printout of what you send, with the date and time. The page doesn&apos;t say whether you&apos;ll
                get a copy.
              </P>
              <P>
                The form may show an old expiration date at the top, or look different when you open it. The 30-day limit is in the
                rule itself, so don&apos;t wait for a new version.
              </P>
              <P>
                The FTC may make your report public. Don&apos;t put client names or the details of a weak spot in the summary. If police say in writing that going public would hurt their investigation, the form has a box to ask for a delay in publishing. Your own deadline stays the same.{" "}
                <Cite s={S.ftcExplains} />
              </P>
              <P>
                Holding files on{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">fewer than 5,000 people</TextLink>{" "}gets you out of a few parts of the FTC rule. This isn&apos;t one of them. <Cite s={G.ftcExempt} />
              </P>
            </>
          ),
        },
        {
          title: "California: residents first, then the Attorney General",
          body: (
            <>
              <P>
                If you do business in California, you must tell each California resident whose unencrypted personal information was
                taken, or is reasonably believed to have been taken. The limit is 30 calendar days from when you discover the breach
                or are notified of it. Encrypted information counts too if the thief may also have the key or password that opens it.{" "}
                <Cite s={G.caBreachLaw}>Civil Code 1798.82(a)</Cite>
              </P>
              <Named
                items={[
                  {
                    name: "What counts as personal information",
                    body: (
                      <>
                        A first name or initial and a last name, together with something like a Social Security number, taxpayer ID
                        number, driver&apos;s license number, or a bank account number with any code needed to get into the account. An
                        email address with its password also counts, and the law lists more. Nearly every tax return has a name and a
                        Social Security number together. <Cite s={G.caBreachLaw}>1798.82(h)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "When you may take longer",
                    body: (
                      <>
                        There are two reasons: a law enforcement agency says a notice would get in the way of its investigation, or
                        you need the time to learn how far the breach went and get your systems working safely. The law sets no length for either. Once the agency says a notice won&apos;t harm its investigation, you must send it promptly. Write down the reason for any delay, and ask your attorney before you rely on it.{" "}
                        <Cite s={G.caBreachLaw}>1798.82(a) and (c)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Paper files",
                    body: (
                      <>
                        This law is about computerized data. A stolen filing cabinet may not set it off, but it can still count under
                        the IRS and FTC rules. Ask your attorney.
                      </>
                    ),
                  },
                  {
                    name: "Information you hold for someone else",
                    body: (
                      <>
                        If you keep data that belongs to another business, you must tell that business immediately after you discover
                        the breach. <Cite s={G.caBreachLaw}>1798.82(b)</Cite>{" "}Payroll you run for an employer may fall here. Ask your
                        attorney who then tells the workers.
                        {linkIsUp("/blog/w2-email-scam-payroll-clients") && (
                          <>
                            {" "}If W-2s went to a scammer,{" "}
                            <TextLink href="/blog/w2-email-scam-payroll-clients">start with these steps</TextLink>.
                          </>
                        )}
                      </>
                    ),
                  },
                  {
                    name: "The Attorney General",
                    body: (
                      <>
                        If you had to notify more than 500 California residents, upload one sample of the letter, with no
                        client&apos;s details in it, within 15 calendar days of telling them. The office posts it online.{" "}
                        <Src s={S.caForm}>Submit it here</Src>. <Cite s={[G.caBreachLaw, G.caAttorneyGeneral]} />
                      </>
                    ),
                  },
                ]}
              />
              <P>
                The two 500s are slightly different. The FTC&apos;s starts at 500 people, wherever they live. California&apos;s starts
                at 501 California residents.
              </P>
            </>
          ),
        },
        {
          title: "The letter to clients",
          body: (
            <>
              <P>
                Have your attorney write or approve it. California sets the title, “Notice of Data Breach,” the headings, and the
                smallest type size, which is 10 point. It has to be in plain language. The law prints a blank form with these headings.
                Other states may want something different. <Cite s={G.caBreachLaw}>Civil Code 1798.82(d)</Cite>
              </P>
              <Table
                caption="The headings California requires, and what to gather for your attorney"
                head={["Heading", "What to gather"]}
                body={[
                  ["At the top", "Your office's name and contact information, and the date of the letter."],
                  ["What Happened?", "A general description of the breach. The date it happened, an estimate or a range, if you can work it out. Whether law enforcement asked you to wait."],
                  ["What Information Was Involved?", "A list of the types of personal information, such as names, Social Security numbers and bank account numbers."],
                  ["What We Are Doing", "What you've done since, and any identity theft help you're offering, with everything a person needs to sign up."],
                  ["What You Can Do", "The credit bureaus' toll-free numbers and addresses, if Social Security or driver's license numbers were exposed. The law lets you add advice, such as how to get an IRS Identity Protection PIN."],
                  ["For More Information", "A phone number or a website, and who will answer."],
                ]}
              />
              <List
                items={[
                  <>
                    <strong>Identity theft help.</strong>{" "}If your office was the source of the breach and Social Security, taxpayer
                    ID or driver&apos;s license numbers were exposed, the law calls for an offer of identity theft prevention
                    services “if any,” free for at least 12 months. Ask your attorney what “if any” means for you, and ask your
                    insurer if the policy pays for it.
                  </>,
                  <>
                    <strong>Credit bureau numbers.</strong>{" "}Check each bureau&apos;s own site before you print. Lists on other sites
                    can be out of date.
                  </>,
                  <>
                    <strong>The IRS PIN.</strong>{" "}The online tool for getting an IP PIN is down for maintenance until mid-January
                    2027. If you write to clients before then, tell them so. <Src s={S.irsPin}>Check whether it&apos;s back</Src>.
                  </>,
                  <>
                    <strong>Form 14039.</strong>{" "}Clients don&apos;t all need to send the IRS this identity theft form. The IRS says
                    to use it only if they get an IRS notice, or their e-filed return is rejected because the Social Security
                    number was already used. <Cite s={G.irsDataTheft} />
                  </>,
                  <>
                    <strong>Mail it.</strong>{" "}The IRS says to send each person an individual letter. In most cases California allows electronic notice only if it meets the federal rules on electronic records, so paper is simpler.{" "}
                    <Cite s={[G.irsDataTheft, G.caBreachLaw]} />
                  </>,
                ]}
              />
              <P>
                The FTC&apos;s advice is not to make misleading statements about the breach, and not to hold back details that would
                help people protect themselves. Don&apos;t write “nothing was taken” unless you can show it.{" "}
                <Cite s={G.ftcBreachGuide} />
              </P>
            </>
          ),
        },
        {
          title: "Other states and everyone else",
          body: (
            <Table
              caption="Other people and agencies to consider telling"
              head={["Who", "Why, and how"]}
              body={[
                [
                  "States where affected clients live",
                  <>
                    Every state has a breach notice law, and the IRS says most also want their attorney general told. Give your
                    attorney a count of affected clients for each state. <Cite s={[G.ftcBreachGuide, G.irsDataTheft]} />
                  </>,
                ],
                [
                  "State tax agencies",
                  <>
                    The IRS says to contact each state where you prepare returns, because a breach can affect your clients&apos; state tax accounts too.{" "}
                    <Src s={G.irsDataTheft}>The IRS page</Src>{" "}links to a list of state contacts. Many of them are the state&apos;s
                    contact for reporting identity theft, and some pages are written for victims. Say you&apos;re a tax office
                    reporting a data breach, and ask who takes that report.
                  </>,
                ],
                [
                  "FBI",
                  <>
                    File online with <Src s={G.fbi} />. The center says it won&apos;t contact you itself, so don&apos;t wait for a reply. An agency that gets your report might.
                  </>,
                ],
                [
                  "Secret Service",
                  <>The IRS lists it only for offices that have been directed to call. <Cite s={G.irsBreach} /></>,
                ],
                [
                  "Banks",
                  <>
                    If bank or card numbers were taken from you, the FTC says to notify the institution that holds the accounts, so
                    it can watch them. <Cite s={G.ftcBreachGuide} />
                  </>,
                ],
                [
                  "Credit bureaus",
                  <>
                    The FTC suggests contacting them if Social Security numbers were stolen, and warning them if you&apos;ll be
                    telling a large group to ask for freezes. <Cite s={G.ftcBreachGuide} />
                  </>,
                ],
                [
                  "The company where it happened",
                  "If the breach was at a software, storage or IT company, ask in writing what was taken, whose information it was and when they found out. Don't assume they'll tell your clients or the IRS for you. Ask your attorney who has to.",
                ],
              ]}
            />
          ),
        },
        {
          title: "If it was only a few clients",
          body: (
            <>
              <P>A small number takes away two of the notices. The others can apply to a single person.</P>
              <Table
                caption="Which notices have a minimum number of people"
                head={["Notice", "Smallest number"]}
                body={[
                  ["IRS, for offices that e-file individual returns", "None given"],
                  ["Affected California residents", "One"],
                  ["FTC", "500 consumers"],
                  ["California Attorney General", "More than 500 California residents notified"],
                  ["Other states", "Depends on the state"],
                ]}
              />
              <P>
                Sending one return to the wrong person belongs here too. Ask them to delete it and confirm in writing, then ask the
                attorney and the liaison whether to report it. The IRS definition makes no exception for one client.
              </P>
              <P>
                If you and your attorney decide a notice isn&apos;t needed, write down why and the date. Keep the evidence with it.
              </P>
            </>
          ),
        },
        {
          title: "A contact sheet to fill in and print",
          body: (
            <>
              <P>
                Fill in the brackets now, while nothing is wrong. Our estimate is half an hour. Keep one copy by the phone and one
                away from the office, because you may not be able to open your files that day. It can go in your security plan as the
                breach page.
              </P>
              <CopyText title="Breach contact sheet" text={CONTACT_SHEET} />
              <P>
                The email address on the sheet is for California, Hawaii, Idaho, Montana, Nevada and Wyoming.{" "}
                <Src s={G.irsLiaison}>Look up yours</Src>{" "}if you&apos;re elsewhere. Check every number once a year, before filing
                season.
              </P>
            </>
          ),
        },
        {
          title: "What isn't settled",
          body: (
            <Named
              items={[
                {
                  name: "When an incident is “confirmed”",
                  body: (
                    <>
                      The IRS passage starts its deadline at “confirmation” and doesn&apos;t define the word. It could mean when you
                      see that someone got in, or when an expert says so. Our suggestion is to call the liaison as soon as you believe
                      client information was exposed. The IRS contact page also says to get in touch immediately if you believe
                      you&apos;re a victim of a breach. <Cite s={[G.irs1345, G.irsLiaison]} />
                    </>
                  ),
                },
                {
                  name: "When a suspicion becomes “discovery”",
                  body: "The FTC rule counts from the first day the breach is known. It doesn't say how sure you have to be. Our suggestion is to count from the day someone first noticed something wrong.",
                },
                {
                  name: "An encrypted laptop and the IRS",
                  body: "The FTC and California notices are about unencrypted information. The IRS passage doesn't mention encryption at all. If an encrypted laptop goes missing, ask the liaison whether to report it.",
                },
                {
                  name: "Spouses and dependents in the FTC's 500",
                  body: "The rule counts consumers and doesn't say how to count the family members on a return. Our suggestion is to count every person whose details were exposed. If that puts you near 500, ask an attorney.",
                },
              ]}
            />
          ),
        },
      ]}
    />
  );
}

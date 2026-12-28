import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "email-asking-for-efin-letter";
export const metadata = guideMetadata(SLUG);

const S = {
  scamTip: { label: "IRS Tax Tip 2025-57", href: "https://www.irs.gov/newsroom/tax-pros-efin-scams-dont-sleep" },
  protectEfin: {
    label: "the IRS page on protecting your EFIN",
    href: "https://www.irs.gov/tax-professionals/how-to-maintain-monitor-and-protect-your-efin",
  },
  efinQuestions: {
    label: "IRS questions and answers on EFINs",
    href: "https://www.irs.gov/e-file-providers/faqs-about-electronic-filing-identification-numbers-efin",
  },
  scam2024: { label: "IRS news release IR-2024-36", href: "https://content.govdelivery.com/accounts/USIRS/bulletins/389811a" },
  scam2021: { label: "IRS news release IR-2021-34", href: "https://content.govdelivery.com/accounts/USIRS/bulletins/2c0877e" },
  scam2025: { label: "IRS e-News 2025-40", href: "https://content.govdelivery.com/accounts/USIRS/bulletins/3f59ef4" },
  reportFake: {
    label: "the IRS page on reporting fake messages",
    href: "https://www.irs.gov/help/report-fraud/report-fake-irs-treasury-or-tax-related-emails-and-messages",
  },
  drakeAlert: {
    label: "Drake's alert",
    href: "https://blog.drakesoftware.com/technology-security/drake-alert-beware-of-phishing-emails-asking-for-efin",
  },
  drakeRegister: { label: "Drake's EFIN registration page", href: "https://kb.drakesoftware.com/kb/Drake-Tax/11426.htm" },
  drakeSummary: { label: "Drake's page on the summary", href: "https://kb.drakesoftware.com/kb/Drake-Tax/17449.htm" },
  intuitRegister: {
    label: "Intuit's EFIN registration page",
    href: "https://accountants.intuit.com/support/en-us/help-article/business-address/register-efin-intuit-e-filing/L3GaFnuWy_US_en_US",
  },
  intuitSubmit: {
    label: "Intuit's page on what to submit",
    href: "https://accountants.intuit.com/support/en-us/help-article/electronic-filing-identification-number/submit-efin-registration/L1HoaIyXQ_US_en_US",
  },
  intuitProConnect: {
    label: "Intuit's ProConnect Tax page",
    href: "https://accountants.intuit.com/support/en-us/help-article/account-management/register-efin-proconnect-tax/L9UQWErbz_US_en_US",
  },
  thomsonReuters: {
    label: "Thomson Reuters' page on the summary",
    href: "https://www.thomsonreuters.com/en-us/help/onesource-income-tax/e-file/apply-to-e-file/efile-application-summary-and-requirements",
  },
} as const satisfies Record<string, Source>;

const LOG = `EFIN DOCUMENT SENT TO THE WRONG PLACE

Date and time we sent it: [date, time]
Date and time we noticed: [date, time]
Who sent it: [name]
How it was sent: [email, fax or web page]
Where it went: [address, fax number or web address]
What was sent: [EFIN summary, EFIN letter, driver's license, password, other]
Did anyone click a link, open a file or install anything? [yes or no, and what]
Did anyone type in a password? [yes or no, and for which account]
Was any client information in it? [yes or no, and whose]

IRS e-help Desk, 866-255-0654
Called: [date, time]   Spoke to: [name or ID]
What they said about our EFIN: [notes]

Tax software company
Called: [date, time]   Spoke to: [name]
What they changed or checked: [notes]

IRS Stakeholder Liaison
Called: [date, time]   Spoke to: [name]
Do we need to report more? [notes]

EFIN count in e-Services
Date: [date]   IRS count: [number]   Our count: [number]
Next weekly checks: [dates]

Scam email saved and sent to phishing@irs.gov: [date]
Who decided what to do next, and why: [notes]`;

const STAFF_LINE = `If any email, fax, text or call asks for our EFIN, our EFIN letter or our EFIN summary, don't answer it and don't click anything in it. Tell [name]. Only [name] sends that document. [Name] goes to the software company's website from our own bookmark, signs in and uploads it there. We don't send it by email or fax because a message told us to. If you already sent it, tell [name] right away. You won't be in trouble for speaking up.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          It could be real or fake, and you can&apos;t tell from the email. Don&apos;t reply, click or fax anything. Go to
          your tax software company&apos;s website yourself, sign in, and see if it needs the document. If it does, upload it
          there.
        </>
      }
      lead={
        <>
          For tax offices that got a message saying their EFIN has to be verified. If you already sent the document,{" "}
          <TextLink href="#if-you-already-sent-it">go to the same-day list</TextLink>.
        </>
      }
      sources={[
        S.scamTip,
        S.protectEfin,
        S.efinQuestions,
        S.scam2025,
        S.scam2024,
        S.scam2021,
        S.reportFake,
        G.irs3112,
        G.irs1345,
        G.irs4557,
        G.irsLiaison,
        G.ftcParts,
        S.drakeAlert,
        S.drakeRegister,
        S.drakeSummary,
        S.intuitRegister,
        S.intuitSubmit,
        S.intuitProConnect,
        S.thomsonReuters,
      ]}
      read="December 27, 2026"
      related={[
        "efin-shows-too-many-returns",
        "efin-dropped-or-inactive",
        "new-client-email-scam-tax-preparer",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "See what else your security plan should cover" }}
      sections={[
        {
          title: "Why the request can be real",
          body: (
            <>
              <P>
                Your EFIN is the number that lets your office e-file. The IRS tells software companies they “must complete EFIN
                validation to verify the ownership and status of each individual EFIN.” So your software company may need proof
                that the number is yours. <Cite s={G.irs1345}>Publication 1345, page 28</Cite>
              </P>
              <P>
                The IRS wants that check done every year. It doesn&apos;t say you have to send the paper every year. Drake calls it a
                one-time step unless your EFIN changes. Intuit says you don&apos;t need to do it again if you already sent the
                summary, you can e-file, and your firm name and address are current.{" "}
                <Cite s={[G.irs1345, S.drakeRegister, S.intuitRegister]} />
              </P>
              <P>
                Thieves use the same story. The IRS says they pose as a software company, ask for the EFIN papers, and use them “to
                steal client data and file fraudulent tax returns for refunds.” <Cite s={S.scamTip} />
              </P>
              <P>
                The IRS says a request should go through the software company&apos;s portal “after the request has been verified.”
                It also says never to send EFIN papers by email or fax “unless independently verified with the known contact
                information of the requesting party.” We read that as a number or website you already had or looked up yourself, not one from the message.{" "}
                <Cite s={[S.scamTip, S.scam2025]} />
              </P>
            </>
          ),
        },
        {
          title: "A real request and a fake one, side by side",
          body: (
            <>
              <P>
                Most of the real column comes from Drake&apos;s and Intuit&apos;s own help pages. The rows with no link are our advice. The fake column comes from scam emails that
                the IRS and Drake have described.
              </P>
              <Table
                caption="How real and fake requests for EFIN documents compare"
                head={["What to look at", "Real request", "Fake request"]}
                body={[
                  [
                    "What it asks for",
                    <>
                      Your EFIN Application Summary. Intuit also takes the IRS acceptance letter if your EFIN is less than 12
                      months old. <Cite s={S.intuitSubmit} />
                    </>,
                    <>
                      The same papers. One fake also wanted the front and back of a driver&apos;s license.{" "}
                      <Cite s={S.scam2021} />
                    </>,
                  ],
                  [
                    "How you send it",
                    <>
                      You sign in to your account and upload it. <Cite s={[S.drakeRegister, S.intuitRegister]} />
                    </>,
                    <>
                      By fax to a number in the email, or by email. <Cite s={[S.scam2024, S.scam2021]} />
                    </>,
                  ],
                  [
                    "What happens if you don't",
                    <>
                      You may not be able to e-file until it&apos;s done. <Cite s={[S.drakeSummary, S.intuitRegister]} />
                    </>,
                    <>
                      The same warning: “Until your EFIN is verified, you will be unable to transmit returns.”{" "}
                      <Cite s={S.scam2024} />
                    </>,
                  ],
                  [
                    "Why now",
                    <>
                      You&apos;re new to the software or your EFIN changed. With Intuit, a new firm name or address counts too.{" "}
                      <Cite s={[S.drakeRegister, S.intuitRegister]} />
                    </>,
                    <>
                      It says “our records show that we do not have a document” for your EFIN.{" "}
                      <Cite s={S.scam2024} />
                    </>,
                  ],
                  [
                    "Who it's from",
                    "Your own software company.",
                    <>
                      It may name your software company or the IRS. Drake says some fakes look like they came from your own address.{" "}
                      <Cite s={[S.scam2021, S.drakeAlert]} />
                    </>,
                  ],
                  [
                    "Phone numbers",
                    "They should match the ones on the company's website.",
                    <>
                      One can be real. A 2024 fake gave the true IRS help number, 866-255-0654, a few lines below the
                      thief&apos;s fax number. <Cite s={S.scam2024} />
                    </>,
                  ],
                  [
                    "Anything to install",
                    "Drake's and Intuit's steps only have you upload a file.",
                    <>
                      A 2025 fake said returns filed under your EFIN needed review. It told people to install an “IRS Transcript Summary of Data (SOD) Viewer.” It was harmful
                      software. <Cite s={S.scam2025} />
                    </>,
                  ],
                ]}
              />
              <P>
                Three of these rows can look the same on both sides: the document, the warning and the sender&apos;s name. Good
                spelling and a familiar logo don&apos;t settle it either.
              </P>
              <P>
                Companies differ on email. Drake says it “will never request your EFIN or PTIN documentation via unsolicited
                email.” Intuit lists “You&apos;re notified by email” as one reason to register your EFIN. Signing in yourself works
                for both. <Cite s={[S.drakeAlert, S.intuitRegister]} />
              </P>
              <H>If it says it&apos;s from the IRS</H>
              <P>
                Do the same thing. The IRS says that if an email asks you to update your account, “do not click any links. Go
                directly to IRS.gov and log in to your e-Services account.” <Cite s={S.protectEfin} />
              </P>
            </>
          ),
        },
        {
          title: "The safe way to check and send it",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Leave the email alone",
                    body: <p>Don&apos;t reply, click, open an attachment or call a number in it. Don&apos;t delete it yet.</p>,
                  },
                  {
                    title: "Open your software company's website yourself",
                    body: (
                      <p>
                        Use your own bookmark, or type the address from a bill or from the software. Sign in and look for the page
                        that shows your EFIN&apos;s status. If you can&apos;t find it, call the support number on that website and
                        ask, “Do you need an EFIN document from us?”
                      </p>
                    ),
                  },
                  {
                    title: "If nothing is needed, report the email",
                    body: (
                      <p>
                        Send it as an attachment to phishing@irs.gov with the subject “Spearphishing.” That&apos;s the subject
                        line the IRS asks for. An ordinary forward strips out details
                        that help trace the sender. Tell the software company whose name was used, and the Treasury Inspector General
                        for Tax Administration. <Src s={S.reportFake}>The IRS page has the links</Src>. Then delete it.
                      </p>
                    ),
                  },
                  {
                    title: "If it is needed, get a fresh summary from the IRS",
                    body: <p>The steps are in the next section. Don&apos;t use a link in the email to get there.</p>,
                  },
                  {
                    title: "Upload it while you're signed in",
                    body: (
                      <p>
                        Then check the status on the same page a day or two later. Keep your copy in a folder that only the people
                        who need it can open.
                      </p>
                    ),
                  },
                ]}
              />
              <H>Where each company says to upload it</H>
              <Table
                caption="Where software companies say to upload the EFIN summary"
                head={["Software", "Where", "How long they say it takes"]}
                body={[
                  [
                    "Drake Tax",
                    <>
                      Drake Support website, Account, then Manage EFINs. <Cite s={S.drakeRegister} />
                    </>,
                    "Up to a full business day",
                  ],
                  [
                    "Lacerte and ProSeries",
                    <>
                      Intuit My Account, on the Manage EFIN page. <Cite s={S.intuitRegister} />
                    </>,
                    "Usually within 2 business days",
                  ],
                  [
                    "ProConnect Tax",
                    <>
                      Sign in to ProConnect Tax and find EFIN Registration/Update. <Cite s={S.intuitProConnect} />
                    </>,
                    "Usually within 2 business days",
                  ],
                  [
                    "GoSystem Tax",
                    <>
                      Admin, then EFIN Validation. <Cite s={S.thomsonReuters} />
                    </>,
                    "The page doesn't say",
                  ],
                ]}
              />
              <P>
                For other software, sign in and search its help pages for “EFIN verification.” If the company really does want it by
                email or fax, call the number on its website first and have them read you the address or fax number.
              </P>
            </>
          ),
        },
        {
          title: "Where to get your EFIN letter or summary",
          body: (
            <>
              <P>These are two different papers.</P>
              <Named
                items={[
                  {
                    name: "The acceptance letter",
                    body: (
                      <>
                        The IRS sends it when it approves your office to e-file. It shows your EFIN.{" "}
                        <Cite s={S.efinQuestions} />
                      </>
                    ),
                  },
                  {
                    name: "The EFIN Application Summary",
                    body: "You print this yourself from your IRS e-Services account, whenever you need it. It's the one software companies usually want.",
                  },
                ]}
              />
              <P>
                If you lost the letter, you probably don&apos;t need it. Print the summary. The IRS pages we read don&apos;t say how to
                get a second copy of the letter, so ask the e-help Desk at 866-255-0654 if someone insists on it.
              </P>
              <P>
                Your EFIN is also on Form 8879.{" "}
                <TextLink href="/blog/hide-efin-ptin-on-client-copy">Whether you can hide it on the client&apos;s copy</TextLink>.
              </P>
              <H>To print the summary</H>
              <List
                items={[
                  "Type irs.gov into your browser. Search for “e-file provider services” and open that page.",
                  "Choose to access the e-file application and sign in. You need your own login with access to your office's application.",
                  "Choose your organization and submit. Accept the terms if the page asks.",
                  "Under View/Edit, open your application.",
                  "Check that the application status is Complete, the EFIN is Active and the ERO status is Accepted. ERO is the IRS name for an office that e-files returns for clients.",
                  "Choose Print near the top right, and save it as a PDF. Include every page.",
                ]}
              />
              <P>
                These steps come from <Src s={S.drakeSummary} />, <Src s={S.intuitSubmit} /> and{" "}
                <Src s={S.intuitRegister} />. The IRS can change its screens.
                Print a new one each time, because Intuit turns down papers printed more than 12 months ago.
              </P>
              <P>
                If your EFIN doesn&apos;t say Active, stop and read{" "}
                <TextLink href="/blog/efin-dropped-or-inactive">what to do about a dropped or inactive EFIN</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "If you already sent it",
          body: (
            <>
              <P>
                Do these today, in this order. If you also clicked a link, opened a file or typed in a password, do the first step
                before anything else.
              </P>
              <Numbered
                items={[
                  {
                    title: "If you clicked, opened or typed anything, protect the computer and logins",
                    body: (
                      <p>
                        Disconnect that computer from the internet and call your IT person. From a different computer, change any
                        password you typed, starting with e-Services, email and tax software. If you only faxed or emailed the
                        document, go to step 2.
                      </p>
                    ),
                  },
                  {
                    title: "Call the IRS e-help Desk: 866-255-0654",
                    body: (
                      <>
                        <p>
                          The IRS lists 6:30 a.m. to 6 p.m. Central time. The caller should be someone your e-file application
                          lists as a principal or responsible official. Say, “We sent our EFIN summary to a scammer. Is our EFIN being misused, and do we
                          need a new one?” <Cite s={S.efinQuestions} />
                        </p>
                        <p>
                          If the IRS decides the EFIN is compromised, it turns it off and issues a new one after that person proves
                          who they are. <Cite s={S.efinQuestions} />{" "}Ask what to do with returns that are waiting to go out.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Call your tax software company",
                    body: (
                      <p>
                        Use the number on its website. Ask if anyone has used your EFIN on another account, tried to change yours, or
                        sent returns you don&apos;t recognize. If you get a new EFIN, ask how to register it and where to change it in
                        the software.
                      </p>
                    ),
                  },
                  {
                    title: "Check your EFIN count",
                    body: (
                      <>
                        <p>
                          Compare the number of returns the IRS shows under your EFIN with your software.{" "}
                          <TextLink href="/blog/efin-shows-too-many-returns">Where to find the count, and what to do if it&apos;s too high</TextLink>.
                        </p>
                        <p>
                          The IRS updates it weekly, so a normal number today doesn&apos;t prove nothing happened. The IRS says to
                          check weekly. Keep doing it for the rest of the filing season.{" "}
                          <Cite s={[S.protectEfin, G.irs4557]} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Call your IRS Stakeholder Liaison",
                    body: (
                      <>
                        <p>
                          This is the IRS contact for tax professionals who may have had data stolen.{" "}
                          <Src s={G.irsLiaison}>Find yours by state</Src>. The IRS says to report “as soon as possible if data theft may
                          have occurred.” <Cite s={S.scamTip} />
                        </p>
                        <p>
                          If client information may have been exposed, there are deadlines. If you e-file individual returns, the IRS one is
                          no later than the next business day after you confirm it. <Cite s={G.irs1345}>Publication 1345, page 6</Cite>{" "}Go to{" "}
                          <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell after a breach</TextLink>.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Save the email and write down what happened",
                    body: (
                      <p>
                        Keep the message, the fax receipt and a copy of what you sent. Report the email to phishing@irs.gov. Then fill in the
                        log below.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If you sent a driver&apos;s license too, the thief has one person&apos;s identity papers. Tell that person today, and
                tell the liaison it was included.
              </P>
              <H>What isn&apos;t settled</H>
              <P>
                The IRS deadline covers events that can expose “taxpayer information.” The rule doesn&apos;t say whether sending only
                your own EFIN paper counts. We&apos;d call the liaison the same day anyway and write down the answer. If you&apos;re
                unsure whether you have to report, ask an attorney. <Cite s={G.irs1345} />
              </P>
            </>
          ),
        },
        {
          title: "A log to copy, and one filled in",
          body: (
            <>
              <CopyText title="EFIN incident log" text={LOG} />
              <Example title="A made-up office: the fax on a busy Tuesday">
                <P>
                  This office is invented. At 9:10 a.m. the front desk faxed the EFIN summary to a number in an email. At 11:30 the
                  owner saw the fax receipt and asked about it.
                </P>
                <List
                  items={[
                    "What was sent: EFIN summary only. No client information, no license. Nobody clicked a link or typed a password.",
                    "11:40: owner called the IRS e-help Desk. Wrote down the name of the person who answered and what they said about the EFIN.",
                    "12:15: called the software company from the number on its website. It had not asked for the document. Asked it to watch for the EFIN on any other account.",
                    "12:40: EFIN count in e-Services was 212. The office's records showed 219 returns sent, 7 of them in the past few days. The IRS updates its count weekly, so a slightly lower IRS number made sense. Next checks set for every Tuesday until the season ends.",
                    "1:00: left a message for the Stakeholder Liaison asking if anything more is needed. Called again at 3:30 and reached someone.",
                    "3:50: sent the email as an attachment to phishing@irs.gov. Read the staff rule below to everyone before closing.",
                  ]}
                />
              </Example>
            </>
          ),
        },
        {
          title: "One rule for your staff",
          body: (
            <>
              <P>
                The FTC Safeguards Rule requires security training for staff. This is a good item for it, because the person who opens
                the mail may not know what an EFIN is. Read it out loud before each season and add it to your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>. <Cite s={G.ftcParts}>16 CFR 314.4(e)</Cite>
              </P>
              <CopyText title="Staff rule on EFIN requests" text={STAFF_LINE} />
              <P>
                Another tax office you e-file with may also ask for your summary. The IRS allows that, and says providers can print it
                and give it to each other “as needed.” Call the office on a number you already have before you send it. Giving proof
                isn&apos;t the same as{" "}
                <TextLink href="/blog/efin-when-your-firm-moves-or-changes#never-share-rent-or-borrow-one">letting someone file under your EFIN</TextLink>,
                which the IRS bars.{" "}
                <Cite s={G.irs3112}>Publication 3112, pages 9 and 10</Cite>
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

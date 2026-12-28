import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "collect-ssn-with-online-form";
export const metadata = guideMetadata(SLUG);

const S = {
  irsWebsites: {
    label: "the IRS website questions page",
    href: "https://www.irs.gov/e-file-providers/faqs-for-authorized-e-file-providers-with-websites",
  },
  googlePolicy: { label: "Google's program policies", href: "https://support.google.com/docs/answer/148505" },
  googleView: { label: "Google on managing form responses", href: "https://support.google.com/docs/answer/139706" },
  googleSave: { label: "Google on where responses are saved", href: "https://support.google.com/docs/answer/2917686" },
  microsoftResults: {
    label: "Microsoft on form results",
    href: "https://support.microsoft.com/en-us/forms/check-and-share-your-form-results",
  },
  microsoftNotify: {
    label: "Microsoft on form notifications",
    href: "https://support.microsoft.com/en-us/forms/send-form-invitations-and-manage-notifications",
  },
  microsoftShare: {
    label: "Microsoft on sharing a form",
    href: "https://support.microsoft.com/en-us/forms/share-a-form-or-quiz-to-collaborate",
  },
  microsoftPrivacy: {
    label: "Microsoft's privacy questions about Forms",
    href: "https://support.microsoft.com/en-us/forms/faq/privacy-and-compliance",
  },
  microsoftBlocked: {
    label: "Microsoft on blocked forms",
    href: "https://learn.microsoft.com/en-us/microsoft-forms/review-unblock-forms-users-detected-blocked-potential-phishing",
  },
  jotformTerms: { label: "Jotform's terms", href: "https://www.jotform.com/terms/" },
  jotformAlerts: {
    label: "Jotform on email notifications",
    href: "https://www.jotform.com/help/25-setting-up-email-notifications/",
  },
  jotformEmail: {
    label: "Jotform on editing form emails",
    href: "https://www.jotform.com/help/430-how-to-edit-the-email-template-for-notifications-and-autoresponders/",
  },
  jotformEncryption: {
    label: "Jotform on form encryption",
    href: "https://www.jotform.com/help/344-encrypted-forms-and-how-to-use-them/",
  },
  jotformDelete: {
    label: "Jotform on deleting submissions",
    href: "https://www.jotform.com/help/377-how-to-delete-form-submission-data/",
  },
} as const satisfies Record<string, Source>;

const INTAKE_FORM = `NEW CLIENT INTAKE FORM

Please don't type a Social Security number, ITIN, IRS PIN, bank account number or password anywhere on this form, including the last box. We'll get those from you another way.

ABOUT YOU
1. First and last name
2. Phone number
3. Email address
4. Best way to reach you: call / text / email
5. City and state where you live now
6. Did you live or work in another state during the tax year? Yes, which ones / No

WHO IS ON THE RETURN
7. On December 31 of the tax year, were you: single / married / separated / divorced / widowed
8. If married, do you expect to file together? Yes / No / Not sure
9. How many children or other people do you support? (A number only. We'll go over names and birth dates with you.)
10. Does everyone on the return have a Social Security number or ITIN? Yes / No / Not sure (Please don't type the numbers.)
11. Has the IRS given anyone on the return an Identity Protection PIN? Yes / No / Not sure (Please don't type the PIN.)

WHAT HAPPENED THIS TAX YEAR (check all that apply)
12. Income: job / self-employment or gig work / retirement or Social Security / unemployment / interest or dividends / sold stocks or crypto / rental property / sold a home / other
13. Changes: married or divorced / new child / moved / bought a home / started or closed a business / paid for college / paid for child care / health insurance through a government marketplace / none
14. Money or accounts outside the United States? Yes / No / Not sure

YOUR LAST RETURN
15. Did you file a return last year? Yes / No
16. Do you have a copy of it? Yes / No (Please don't attach it here.)
17. Have you had a letter from the IRS or a state tax office in the past year? Yes / No

NEXT STEP
18. How would you like to give us your documents? Upload to our portal / bring them in / not sure, please call me
19. Anything else we should know? (No Social Security, account or PIN numbers, please.)

What happens next: we'll call you from [office phone number] within [number] business days. If you aren't sure a call is really from us, hang up and call that number.`;

const PLAN_LINES = `Online forms

Our intake form is made with [product and plan], at [web address]. It asks for contact details and general tax questions. It does not ask for Social Security numbers, ITINs, IRS PINs, bank account numbers or uploaded files.

We collect those numbers [in person / by phone / through (portal name)] and type them straight into [tax software].

Alert emails say only that a form has arrived. Answers are kept in [the form account] and are not sent to [a spreadsheet or other app].

[Names] can open the answers. Each has their own login with a second step.

If a client types a number in anyway, we move it to [tax software] the same day and delete that response and every copy we can reach.

[Name] deletes answers [number] days after we've copied what we need. [Name] sends a test form every [month] to check where copies go.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          The FTC rule doesn&apos;t ban it, but your form tool might. Google&apos;s policy for Forms says not to collect Social
          Security numbers, and Jotform wants a reason it accepts. It&apos;s easier to leave the number off the form and collect
          it by portal, by phone or in person.
        </>
      }
      lead={
        <>
          For small tax offices that use, or want, an online intake form. Below is the path one number takes after a client
          presses submit, and a form you can copy that leaves the number out.
        </>
      }
      read="December 27, 2026"
      sources={[G.ftcParts, G.safeguardsWho, G.irs4557, ...Object.values(S)]}
      related={[
        "can-clients-email-tax-documents",
        "register-tax-website-with-irs",
        "keep-copies-of-client-id",
        "client-tax-files-in-google-drive-or-dropbox",
        "app-you-built-with-client-data",
      ]}
      next={{ title: "See what else your office should check" }}
      sections={[
        {
          title: "What the form makers say",
          body: (
            <>
              <P>
                Read your tool&apos;s own terms first, because they can settle the question. This is what three common ones said on
                December 27, 2026. We don&apos;t sell or recommend any of them.
              </P>
              <Named
                items={[
                  {
                    name: "Google Forms",
                    body: (
                      <>
                        The policy that covers Forms says “Do not collect personal or confidential information.” Its first example
                        of that is “US Social Security numbers.” Google says it may restrict the content or end a user&apos;s access.
                        The page lists no exception for tax offices. It also covers Drive and Sheets, and doesn&apos;t say how
                        this applies to a business that keeps its own clients&apos; files there. <Cite s={S.googlePolicy} />{" "}
                        <TextLink href="/blog/client-tax-files-in-google-drive-or-dropbox">Keeping client files in Drive</TextLink>.
                      </>
                    ),
                  },
                  {
                    name: "Microsoft Forms",
                    body: (
                      <>
                        To keep a form from being flagged as a scam, Microsoft says “Don&apos;t ask for sensitive personal
                        information such as passwords.” That page doesn&apos;t name Social Security numbers.{" "}
                        <Cite s={S.microsoftPrivacy} />{" "}
                        Automated reviews can block a form that looks like it collects sensitive data for bad purposes. In a work
                        account, an administrator can review it and unblock it. Microsoft also blocks people who repeatedly try to
                        collect personal or sensitive information from sharing forms. <Cite s={S.microsoftBlocked} />
                      </>
                    ),
                  },
                  {
                    name: "Jotform",
                    body: (
                      <>
                        The terms don&apos;t allow collecting Social Security numbers “without what we deem to be a valid reason for
                        doing so.” Jotform can disable the form, ask you for proof and make you change it. The terms don&apos;t say
                        whether tax preparation is a good enough reason, so ask before you publish. <Cite s={S.jotformTerms} />
                      </>
                    ),
                  },
                ]}
              />
              <P>
                For any other form, e-signature or website tool, search its terms for “Social Security” and “sensitive.” If you
                find nothing, ask the company in writing and keep the answer.
              </P>
            </>
          ),
        },
        {
          title: "Where the number goes after submit",
          body: (
            <>
              <P>
                The padlock in the browser means the answers are scrambled on their way to the form company. It tells you nothing
                about the copies made afterward.
              </P>
              <Example title="One number, followed through a made-up office">
                <P>
                  This office is invented. It has an owner and one assistant. Its form asks for a Social Security number, and the
                  owner has switched on every handy feature. A new client fills it in on Monday evening.
                </P>
              </Example>
              <Table
                caption="Where one Social Security number ends up after a client submits an online form"
                head={["Where it lands", "How it got there", "What to do about it"]}
                body={[
                  [
                    "1. The form account",
                    "The form tool saves the answers. The owner and the assistant share one login, so nobody can tell which of them opened it.",
                    "Give each person their own login with a second step.",
                  ],
                  [
                    "2. The office inbox",
                    <>
                      An alert arrives with the answers in it. Jotform&apos;s standard alert has a table that “fills in
                      automatically with their responses.” <Cite s={S.jotformEmail} />
                    </>,
                    "Cut the alert down to “a new form has arrived,” or turn it off.",
                  ],
                  [
                    "3. The owner's phone",
                    "The phone gets the same mailbox. The number may show in a preview on the locked screen.",
                    "Fixing the alert fixes this too.",
                  ],
                  [
                    "4. A PDF attached to the alert",
                    <>
                      Some tools can attach the whole form as a PDF. Jotform has a switch for it.{" "}
                      <Cite s={S.jotformAlerts} />
                    </>,
                    "Switch it off.",
                  ],
                  [
                    "5. The client's own inbox",
                    <>
                      The client gets a receipt with their answers. Google Forms can send one when asked, or always.{" "}
                      <Cite s={S.googleView} />
                    </>,
                    "Send a plain thank-you instead.",
                  ],
                  [
                    "6. A linked spreadsheet",
                    <>
                      Every client&apos;s number is now in one column. In Google Forms, anyone who helps edit the form gets access
                      to a new response sheet automatically. <Cite s={S.googleSave} />
                    </>,
                    "Unlink it. Then check who can open the sheet you already have.",
                  ],
                  [
                    "7. The assistant's Downloads folder",
                    "She downloads the list on Tuesday to work through it, and the file stays there.",
                    "Open answers inside the form tool. Delete old downloads.",
                  ],
                  [
                    "8. The backup",
                    "That night the office backup copies the Downloads folder.",
                    "Keep the number off the computer in the first place. Find out when old backups are cleared.",
                  ],
                  [
                    "9. The tax software",
                    "The assistant types the number into the return.",
                    <strong key="keep" className="text-white">This is the copy the office needs.</strong>,
                  ],
                ]}
              />
              <P>
                That&apos;s nine places for one number. If the office deletes the form entry, the tool&apos;s trash may be a tenth.
                Jotform keeps deleted entries there for 30 days. <Cite s={S.jotformDelete} />
              </P>
              <P>
                Your list may be shorter. Google&apos;s and Microsoft&apos;s help pages offer emails about new responses but
                don&apos;t say whether the answers are in them. <Cite s={[S.googleView, S.microsoftNotify]} />{" "}
                Send a test to find out.
              </P>
              <H>Trace your own form</H>
              <Numbered
                items={[
                  {
                    title: "Send in a pretend client",
                    body: (
                      <p>
                        Fill in your own form with the name Test Pineapple. If it insists on a Social Security number, use
                        000-00-0000. Use an email address you can check, and never a real client&apos;s details.
                      </p>
                    ),
                  },
                  {
                    title: "Look for the pineapple",
                    body: (
                      <p>
                        Search the office mailbox, the phone, the email address you typed in, your cloud storage, and the
                        Downloads folder. Open any spreadsheet or app the form is connected to.
                      </p>
                    ),
                  },
                  {
                    title: "Write down every place you found it",
                    body: (
                      <p>
                        That list shows what to switch off, and where to clean up. The test should take about 20 minutes. That&apos;s
                        our estimate.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "If you still want the number on a form",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers businesses that prepare tax returns. <Cite s={G.safeguardsWho} />{" "}
                It doesn&apos;t mention online forms, but its general duties cover the answers you collect. Check these five things
                before the form goes live.
              </P>
              <Numbered
                items={[
                  {
                    title: "The company allows it",
                    body: (
                      <p>
                        Save its terms, or its written answer, with the date. A company that holds client information for you is a
                        service provider. You must choose it with care, have its duty to protect the information in the contract,
                        and check on it from time to time. <Cite s={G.ftcParts}>314.4(f)</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "The answers are encrypted where they're stored",
                    body: (
                      <p>
                        Encrypted means scrambled so only someone with the key can read it. The rule asks for it when client
                        information is sent over the internet and while it&apos;s stored. Look for both in the company&apos;s own
                        words. <Cite s={G.ftcParts}>314.4(c)(3)</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Emails carry no answers",
                    body: <p>Check the alert to you, the receipt to the client, and any attached PDF. Then send a test.</p>,
                  },
                  {
                    title: "Nothing is copied to another app",
                    body: (
                      <p>
                        Disconnect spreadsheets, cloud folders and automatic links to other services. If you keep one, that
                        company holds client information too, so all five checks apply to it.
                      </p>
                    ),
                  },
                  {
                    title: "Only the right people can sign in, and old answers get deleted",
                    body: (
                      <p>
                        People should reach only the client information they need, and sign in with a second step.{" "}
                        <Cite s={G.ftcParts}>314.4(c)(1) and (5)</Cite>{" "}
                        The IRS adds, “do not share password among employees.” <Cite s={G.irs4557}>Publication 4557, page 6</Cite>{" "}
                        Pick a day each month to delete answers you&apos;ve already moved.
                      </p>
                    ),
                  },
                ]}
              />
              <H>Settings to look for</H>
              <Table
                caption="Settings to check in Google Forms, Microsoft Forms and Jotform"
                head={["Tool", "Emails", "Copies and access", "Worth knowing"]}
                body={[
                  [
                    "Google Forms",
                    <>
                      Responses, then the three-dot menu, then “Get email notifications for new responses.” Receipts are under
                      Settings, beside Responses. <Cite s={S.googleView} />
                    </>,
                    <>
                      Responses, then Summary, then the three-dot menu, then “Unlink form.” The old spreadsheet keeps what it has. Its sharing is separate from
                      the form&apos;s. <Cite s={S.googleSave} />
                    </>,
                    "Its policy says not to collect these numbers. The settings don't change that.",
                  ],
                  [
                    "Microsoft Forms",
                    <>
                      More form settings, then Settings, then Response receipts. <Cite s={S.microsoftNotify} />
                    </>,
                    <>
                      “Open results in Excel” makes a workbook in OneDrive that keeps filling with new answers.{" "}
                      <Cite s={S.microsoftResults} />{" "}
                      People you add as co-authors can see and edit the answers. <Cite s={S.microsoftShare} />
                    </>,
                    <>
                      A summary link opens for anyone who has it. Remove any you&apos;ve made. <Cite s={S.microsoftResults} />
                    </>,
                  ],
                  [
                    "Jotform",
                    <>
                      A new form gets an alert email automatically. Edit what it says under Settings, then Emails.{" "}
                      <Cite s={[S.jotformAlerts, S.jotformEmail]} />
                    </>,
                    <>
                      The terms say connecting other apps may share clients&apos; data with those companies. They also say you may
                      not share your login. <Cite s={S.jotformTerms} />
                    </>,
                    <>
                      Form Encryption is a setting you turn on for each form. It shuts off client receipts and most connected
                      apps. If you forget the access code, the answers are lost. <Cite s={S.jotformEncryption} />
                    </>,
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "An intake form that leaves the number out",
          body: (
            <>
              <P>
                You don&apos;t need a Social Security number to decide whether to take a client, set a price or book a meeting. This
                form collects what you need for that first call. Paste it into your form tool and change what doesn&apos;t fit.
              </P>
              <CopyText title="Intake form without Social Security numbers" text={INTAKE_FORM} />
              <P>We left these out on purpose:</P>
              <Table
                caption="What the intake form leaves out and when to collect it"
                head={["Left out", "Why", "When to get it"]}
                body={[
                  [
                    "Social Security numbers and ITINs",
                    <>
                      Thieves use stolen client information to file false returns. <Cite s={G.irs4557} />
                    </>,
                    "After the client hires you, by one of the ways in the next section.",
                  ],
                  [
                    "Names and birth dates of children",
                    "A head count is enough to plan the work.",
                    "In the meeting, straight into the tax software.",
                  ],
                  [
                    "Bank account for the refund",
                    "It can change before you file, so you'd have to ask again.",
                    "When you go over the finished return.",
                  ],
                  [
                    "File uploads",
                    "A W-2 or last year's return often has the number printed on it.",
                    "Through your portal, or on paper.",
                  ],
                ]}
              />
              <P>
                The two open boxes matter. Some clients will type a number into any space they find, which is why the warning
                appears at the top and again at question 19. If your tool can reject an answer with nine digits in a row, turn that
                on for the open box.
              </P>
              <P>
                These answers are still private. If they&apos;re from clients, the same rules on logins, encryption and deleting
                apply. A leak would do less harm.
              </P>
              <H>Does the IRS want the form&apos;s address registered?</H>
              <P>
                If you e-file for clients and they fill in this form on your own website, we read the IRS page as yes. Leaving out
                the Social Security number doesn&apos;t change that, because the IRS also counts names, addresses and other details
                used to prepare a return. The page isn&apos;t clear about a form that sits at the form company&apos;s address.{" "}
                <Cite s={S.irsWebsites} />{" "}
                <TextLink href="/blog/register-tax-website-with-irs">Which websites to register, and how</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Where to collect the number instead",
          body: (
            <>
              <P>The aim is one stop between the client and your tax software. In the order we&apos;d try them:</P>
              <List
                items={[
                  <>
                    <strong className="text-white">You already have it.</strong>{" "}
                    For a returning client, use last year&apos;s return in your tax software. Don&apos;t ask again.
                  </>,
                  <>
                    <strong className="text-white">In the meeting.</strong>{" "}
                    Read it from the card and type it into the return while the client is there. You can check it without{" "}
                    <TextLink href="/blog/keep-copies-of-client-id">keeping a copy of the card</TextLink>.
                  </>,
                  <>
                    <strong className="text-white">Through your client portal.</strong>{" "}
                    The client signs in and uploads the W-2 or last year&apos;s return, which often show the number. Make sure the
                    portal&apos;s own alert email doesn&apos;t attach the file. If your tax software has a client questionnaire, put
                    it through the same five checks.
                  </>,
                  <>
                    <strong className="text-white">By phone.</strong>{" "}
                    You call the client at the number you have on file. Type as they talk, have them say it twice, and don&apos;t write it
                    on paper. Don&apos;t take it by voicemail.
                  </>,
                ]}
              />
              <P>
                Email and text make the same extra copies a form does.{" "}
                <TextLink href="/blog/can-clients-email-tax-documents">What to do when clients email documents</TextLink>, or{" "}
                <TextLink href="/blog/client-texted-photo-of-w2">when they text a photo</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Clean up the answers you already have",
          body: (
            <>
              <P>
                If a stranger may have opened the answers, stop here and read{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell about a data breach</TextLink>{" "}
                before you delete anything. A shared login that a former helper still knows is worth a careful look.
              </P>
              <Numbered
                items={[
                  {
                    title: "Stop new numbers coming in",
                    body: (
                      <p>
                        Close the form so nobody can send it in. Leave the question itself alone until you&apos;ve saved what you
                        need in step 2, in case removing it also hides the old answers.
                      </p>
                    ),
                  },
                  {
                    title: "Save what you have to keep",
                    body: (
                      <p>
                        Check that each client&apos;s number is in your tax software. Move anything else you need to the
                        client&apos;s file. <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How long to keep client files</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Delete the answers in the form tool",
                    body: (
                      <>
                        <p>
                          In Google Forms this can&apos;t be undone, and files clients attached stay behind until you delete them
                          too. <Cite s={[S.googleSave, S.googleView]} />
                        </p>
                        <p>
                          In Microsoft Forms, look under “More options for responses.” <Cite s={S.microsoftResults} />
                        </p>
                        <p>
                          In Jotform, also open Trashed Entries and choose Delete Forever. <Cite s={S.jotformDelete} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Delete the spreadsheets separately",
                    body: (
                      <p>
                        A linked Google Sheet is its own file, so deleting the form leaves it behind.{" "}
                        <Cite s={S.googleSave} />{" "}
                        Treat an Excel workbook the same way, and look for downloaded copies. Then empty the trash or recycle bin in
                        each place.
                      </p>
                    ),
                  },
                  {
                    title: "Clear the emails",
                    body: (
                      <p>
                        Search every office mailbox for the alert&apos;s subject line. Delete the messages, then empty the trash.
                        Check anyone the alerts were forwarded to.
                      </p>
                    ),
                  },
                  {
                    title: "Write down what you did",
                    body: <p>Note the date, the places you cleared and who did it. Leave client names out.</p>,
                  },
                ]}
              />
              <P>
                The rule says to securely dispose of client information no later than two years after you last used it for that
                client, with exceptions such as records another law makes you keep. <Cite s={G.ftcParts}>314.4(c)(6)</Cite>{" "}
                It doesn&apos;t set a time for extra copies. We&apos;d clear those as soon as the number is in your tax software.
              </P>
              <H>Words for your security plan</H>
              <P>
                Your form belongs in your written security plan, often called a WISP.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>. Change anything here that
                isn&apos;t true of your office.
              </P>
              <CopyText title="Online forms section for your plan" text={PLAN_LINES} />
            </>
          ),
        },
      ]}
    />
  );
}

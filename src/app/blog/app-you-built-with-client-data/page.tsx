import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "app-you-built-with-client-data";
export const metadata = guideMetadata(SLUG);

const S = {
  ftcExplains: {
    label: "the FTC's 2021 explanation of the rule",
    href: "https://www.govinfo.gov/content/pkg/FR-2021-12-09/html/2021-25736.htm",
  },
  nistAi: { label: "NIST SP 800-218A", href: "https://csrc.nist.gov/pubs/sp/800/218/a/final" },
  cisaAccess: {
    label: "CISA on web apps that show the wrong records",
    href: "https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-208a",
  },
  cisaBad: {
    label: "CISA's list of bad practices for software makers",
    href: "https://www.cisa.gov/resources-tools/resources/product-security-bad-practices",
  },
  excel: {
    label: "Microsoft on protecting an Excel file",
    href: "https://support.microsoft.com/en-us/excel/get-started/protect-an-excel-file",
  },
} as const satisfies Record<string, Source>;

const BLANK = `ONE-PAGE CHECK FOR A TOOL WE BUILT

Tool name and what it's for: [ ]
Who built it, and with what: [ ]
Client information it holds: [ ]
What must never go in it: [ ]
Who can open it, each with their own login: [ ]
Second step at sign-in: [yes, and how / no, so don't use it yet]
Where it runs, and whose name the account is in: [ ]
Encrypted when stored and when sent: [yes, and where the company says so / no, so don't use it yet]
Where copies go (backups, exports, emails, connected apps): [ ]
Tested with made-up clients on: [date, who, what failed, what was fixed]
Someone who knows software security looked at it: [name, date / not done, and why]
Record of who signed in and what they changed: [where it is, who looks, how often]
Who updates it, and how often: [ ]
Who fixes it if the builder can't: [name, phone]
How we work without it: [ ]
When old records are deleted: [ ]
How we shut it down: [ ]

Decision: [use it / use it, but leave out (what) / don't use it yet]
Decided by [name] on [date]. Look again on [date], and after any change.`;

const PLAN = `Tools we built ourselves

We built [tool name] to [purpose]. It holds [kinds of client information]. It does not hold Social Security numbers, bank account numbers, passwords or tax documents.

Before a new tool, or a change to one, is used with real clients, we test it with made-up clients. [Name] fills in our one-page check and approves it.

We do not give client information to an AI tool while building or fixing it.

Each person has their own login with a second step. [Name] removes a login the day someone leaves.

[Name] installs updates every [month] and looks at the sign-in record every [month].

If the tool shows client information to the wrong person, we block access to it, keep the records, and follow our steps for a security problem.

When we stop using it, we save what we must keep, then delete the rest, including backups, and write down the date.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          The FTC rule says to use “secure development practices” for software you build in-house that handles client
          information. It doesn&apos;t list them, and small offices aren&apos;t excused. We suggest you keep Social Security
          numbers out of the tool, test it with made-up clients, give each person a login with a second step, and write down
          what you checked.
        </>
      }
      lead={
        <>
          For small tax offices that made their own client list, status tracker, form or portal, or are about to. Below is a
          one-page check, filled in for a made-up office, and a blank one to copy. If strangers may already be able to open
          yours, <TextLink href="#what-if-strangers-can-already-open-it">start here</TextLink>.
        </>
      }
      read="December 28, 2026"
      sources={[G.ftcParts, G.safeguardsWho, G.ftcExempt, G.taxConsent, ...Object.values(S)]}
      related={[
        "collect-ssn-with-online-form",
        "ai-for-professional-services-sonoma-county",
        "find-where-client-information-is-kept",
        "penetration-test-small-tax-office",
      ]}
      next={{ title: "See what else your office should check" }}
      sections={[
        {
          title: "Should you build it at all?",
          body: (
            <>
              <P>
                That depends on what goes in it and who can reach it. This is our suggestion. The rule doesn&apos;t sort tools
                this way.
              </P>
              <Table
                caption="Whether a small tax office should build its own tool, by what the tool does"
                head={["What the tool does", "Our suggestion"]}
                body={[
                  [
                    "Holds no client information, such as a deadline calendar or a fee calculator",
                    "Go ahead. Keep client names out of it.",
                  ],
                  [
                    "Tracks names, phone numbers and return status, for your staff only",
                    "Reasonable if you do the one-page check first. See whether your tax software already does the job.",
                  ],
                  [
                    "Stores Social Security numbers, bank accounts, IRS PINs or tax documents",
                    "Don't build it. Keep those in your tax software or a portal you've checked.",
                  ],
                  [
                    "Lets clients sign in, upload files or see their own records",
                    "Use an existing portal. If you still want your own, pay someone who knows software security to test it before a client uses it.",
                  ],
                ]}
              />
              <P>
                Leaving out Social Security numbers lowers the harm if something goes wrong. It doesn&apos;t take the tool outside
                the rule. The rule protects even “the fact that an individual is or has been one of your customers.”{" "}
                <Cite s={G.safeguardsWho}>16 CFR 314.2(o)(2)(i)(C)</Cite>{" "}
                So a plain list of your tax clients should be protected too.
              </P>
            </>
          ),
        },
        {
          title: "What the FTC rule says about software you build",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers businesses that prepare income tax returns.{" "}
                <Cite s={G.safeguardsWho}>16 CFR 314.2(h)(2)(viii)</Cite>{" "}
                One line in it is about software. It says to:
              </P>
              <P>
                “Adopt secure development practices for in-house developed applications utilized by you for transmitting,
                accessing, or storing customer information and procedures for evaluating, assessing, or testing the security of
                externally developed applications you utilize to transmit, access, or store customer information.”{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(c)(4)</Cite>
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Small offices have to do this.</strong>{" "}
                    Offices with information on fewer than 5,000 people can skip four parts of the rule. This isn&apos;t one of
                    them. <Cite s={G.ftcExempt} />
                  </>,
                  <>
                    <strong className="text-white">The rule doesn&apos;t say what the practices are.</strong>{" "}
                    The checks on this page are our reading of what fits a small office.
                  </>,
                  <>
                    <strong className="text-white">Both halves may apply to one tool.</strong>{" "}
                    If you built a tracker on another company&apos;s service, look at what you built and at the service under it.
                    This is our reading. We found no FTC statement on it. The company may also be your service provider. The rule
                    says to choose those with care, require security in the contract, and check on them from time to time.{" "}
                    <Cite s={G.ftcParts}>314.4(f)</Cite>
                  </>,
                  <>
                    <strong className="text-white">How closely to look depends on what&apos;s in it.</strong>{" "}
                    For software you get from others, the FTC said the check depends on the size of the business and “the amount
                    and sensitivity of customer information.” It said software that hasn&apos;t been widely used and tested needs
                    a closer look. <Cite s={S.ftcExplains} />{" "}
                    We&apos;d hold a tool you built yourself to the same idea.
                  </>,
                ]}
              />
              <H>Does it matter that AI wrote it?</H>
              <P>
                The rule doesn&apos;t mention AI-written software. NIST, the federal standards agency, has a guide for companies
                that build AI models. It makes no distinction between code written by a person and code written by AI, because
                “all source code should be evaluated for vulnerabilities and other issues before use.”{" "}
                <Cite s={S.nistAi}>NIST SP 800-218A, printed page 2 (open the PDF from this link)</Cite>{" "}
                That guide isn&apos;t a rule for tax offices, but the idea fits. Asking the same AI whether its work is safe can turn up problems. We wouldn&apos;t count it as the only check.
              </P>
              <H>Does a spreadsheet count as an app?</H>
              <P>
                The rule doesn&apos;t say. We found nothing from the FTC that settles whether a spreadsheet, or one with formulas
                and buttons you added, is an “in-house developed application.” The rest of the rule covers the client information
                in it either way, including limits on who can open it, encryption, and deleting it when it&apos;s no longer needed.
                The one-page check works for a spreadsheet too.
              </P>
              <P>
                In Excel, protecting a sheet is different from putting a password on the whole file. For the file, choose File,
                Info, Protect Workbook, then Encrypt with Password. Microsoft can&apos;t recover a forgotten password, so save
                it in your password manager. It also warns that a password doesn&apos;t necessarily protect the file from
                someone who means harm, so limit who can reach the file too. <Cite s={S.excel} />
              </P>
            </>
          ),
        },
        {
          title: "The one-page check, filled in",
          body: (
            <>
              <Example title="A made-up office: Dana, Lee and the return tracker">
                <P>
                  This office is invented. Dana owns it, Lee is the assistant, and they have 340 clients. Dana used an AI tool to
                  build a small web page that shows where each return stands. She filled this in before putting any real client in it.
                </P>
              </Example>
              <Table
                caption="One-page security check for a made-up tax office's return tracker, with the part of the FTC rule each line relates to"
                head={["Question", "What Dana wrote", "Part of the rule"]}
                body={[
                  ["What is it for?", "Shows which returns are waiting on papers, in progress, or done.", "314.4(c)(2), know your systems"],
                  [
                    "What does it hold?",
                    "Client name, phone, type of return, status, and which papers are missing.",
                    "314.4(c)(2)",
                  ],
                  [
                    "What must never go in it?",
                    "Social Security numbers, birth dates, bank accounts, PINs, passwords, files. I removed the open notes box, because someone would type a number there.",
                    "Our suggestion",
                  ],
                  [
                    "Who can open it?",
                    "Dana and Lee, each with their own login. Only Dana can export the list or add a user.",
                    "314.4(c)(1), limit access",
                  ],
                  [
                    "Is there a second step?",
                    "Yes. We sign in with our office email accounts, which ask for a code from an app. There's no other way in.",
                    "314.4(c)(5), multi-factor sign-in",
                  ],
                  [
                    "Where does it run?",
                    "On a paid hosting service. The account is in the office's name. I saved the contract and its security page in our vendor folder.",
                    "314.4(f), service providers",
                  ],
                  [
                    "Is it encrypted?",
                    "Yes when sent. The hosting company's page says the stored data and backups are too. I saved a copy of that page.",
                    "314.4(c)(3), encryption",
                  ],
                  [
                    "Where do copies go?",
                    "One nightly backup, kept 30 days. No emails with client names. No connected apps. The AI tool has no access to the live list.",
                    "314.4(c)(2)",
                  ],
                  [
                    "What did testing find?",
                    "I used ten made-up clients. The list opened in a private window without signing in. Fixed, tested again, and it now asks for a login. The other tests passed.",
                    "314.4(c)(4) and (d)(1), testing",
                  ],
                  [
                    "Did someone else look?",
                    "Yes. A software developer I hired checked the sign-in, the database settings and the code. He found a password written in the code. It's been changed and moved out.",
                    "314.4(c)(4). Hiring someone is our suggestion",
                  ],
                  [
                    "Can we see who did what?",
                    "It records sign-ins, changes and exports. I look on the first Monday of each month.",
                    "314.4(c)(8), activity records",
                  ],
                  [
                    "Who keeps it updated?",
                    "Dana, monthly. A change gets tested on the copy with made-up clients first, then written in our log.",
                    "314.4(c)(7), managing changes",
                  ],
                  [
                    "Who fixes it if Dana can't?",
                    "The same developer. His number and a copy of the code are in the office's shared folder. Lee knows how to block access.",
                    "Our suggestion",
                  ],
                  [
                    "What if it's down?",
                    "We use the status screen in our tax software. No return depends on the tracker.",
                    "Our suggestion",
                  ],
                  [
                    "When are records deleted?",
                    "Each December, I delete clients whose returns are finished. The real file is in the tax software.",
                    "314.4(c)(6), disposal",
                  ],
                  [
                    "Decision",
                    "Use it for names and status only. Look again next December, or sooner if we change what it holds.",
                    "314.4(g), keep the plan current",
                  ],
                ]}
              />
              <P>
                The paragraph numbers are all in one section of the rule. <Cite s={G.ftcParts} />{" "}
                The rule doesn&apos;t ask for this form. Filling it in should take about an hour, plus time for testing and
                fixes. That&apos;s our estimate.
              </P>
              <CopyText title="Blank one-page check" text={BLANK} />
              <P>
                If you can&apos;t fill in the lines on sign-in, the second step, encryption or where it runs, don&apos;t put real
                clients in the tool yet.
              </P>
            </>
          ),
        },
        {
          title: "How to test it with made-up clients",
          body: (
            <>
              <P>
                Do this on a copy that has never held a real client. Make up ten, with names like Test Pineapple and phone numbers
                that aren&apos;t anyone&apos;s. Only test a tool you own. Tell your hosting company first if its terms ask you to.
              </P>
              <Numbered
                items={[
                  {
                    title: "Open it without signing in",
                    body: (
                      <p>
                        Copy the web address of a page that shows a client. Paste it into a private browser window. You should get
                        a sign-in page and see no client information.
                      </p>
                    ),
                  },
                  {
                    title: "Try to see someone else's record",
                    body: (
                      <p>
                        If people should see different things, make two test logins. Sign in as the first and copy the address of
                        one of its records. Sign in as the second and paste it. It should refuse. CISA, the federal
                        cybersecurity agency, says apps should check that a person is allowed in on every request for sensitive data. <Cite s={S.cisaAccess} />
                      </p>
                    ),
                  },
                  {
                    title: "Remove a login",
                    body: (
                      <p>
                        Leave a test user signed in on another browser, then remove that user. Refresh the page. If the user can
                        still get in, find out how long that lasts and how to sign everyone out.
                      </p>
                    ),
                  },
                  {
                    title: "Look for the pineapple",
                    body: (
                      <p>
                        Search your email, Downloads folder, cloud storage and any connected app for your made-up name. Each place
                        you find it is a copy you&apos;d have to protect.
                      </p>
                    ),
                  },
                  {
                    title: "Restore a backup",
                    body: <p>Delete one made-up client, then bring the record back from the backup.</p>,
                  },
                ]}
              />
              <P>
                These tests catch simple mistakes. Passing them doesn&apos;t show the tool is safe. If it&apos;s on the internet and will hold
                real clients, have someone who knows software security check it too. Ask them these three things:
              </P>
              <List
                items={[
                  "Can anyone reach the database directly, without going through the sign-in page?",
                  <>
                    Are any passwords or access keys written in the code? CISA calls that a bad
                    practice in software that critical services depend on. It&apos;s a bad idea in yours too.{" "}
                    <Cite s={S.cisaBad} />
                  </>,
                  "Do any of the ready-made parts it's built from have known security problems, and how will we hear about new ones?",
                ]}
              />
              <H>Keep client information away from the AI tool</H>
              <P>
                Don&apos;t paste a real client list into the AI tool to get started, and don&apos;t paste an error message or
                screenshot that shows a client. Don&apos;t connect it to the live data. Federal tax privacy rules can apply when
                you share client information with another company. <Cite s={G.taxConsent} />{" "}
                <TextLink href="/blog/ai-for-professional-services-sonoma-county">What to know before using AI with client documents</TextLink>
              </P>
            </>
          ),
        },
        {
          title: "What if strangers can already open it?",
          body: (
            <>
              <P>
                If real client information was open to people who shouldn&apos;t see it, stop testing and do these in order.
              </P>
              <Numbered
                items={[
                  {
                    title: "Block access, and delete nothing",
                    body: (
                      <p>
                        Take the page offline or turn off sharing. Keep the data, the code and the sign-in records. You&apos;ll need
                        them to work out who saw what.
                      </p>
                    ),
                  },
                  {
                    title: "Save the records",
                    body: (
                      <p>
                        Ask the hosting company to keep its access records, because they may be erased on a schedule. Write
                        down when you found the problem and how long the page was open.
                      </p>
                    ),
                  },
                  {
                    title: "Get help before you fix it",
                    body: (
                      <p>
                        Call your insurer if you have cyber coverage, a security professional, and an attorney. Under the FTC rule,
                        a stranger getting into unencrypted client information is presumed to have taken it, unless you have reliable
                        evidence otherwise. <Cite s={G.safeguardsWho}>314.2(m)</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Work out who has to be told",
                    body: (
                      <p>
                        Some notices have short deadlines, so read this the same day.{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who to tell about a data breach, and by when</TextLink>
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Who fixes it when you can't?",
          body: (
            <>
              <P>With your own tool, updates and repairs are your job. Settle these before you rely on it:</P>
              <List
                items={[
                  <>
                    Put the hosting account, web address and code in the office&apos;s name, so they don&apos;t leave with the person who
                    built it. If they already have, here&apos;s{" "}
                    <TextLink href="/blog/admin-login-left-with-former-employee">how to take an account back</TextLink>.
                  </>,
                  "Name a second person who can block access, and someone outside who can make repairs.",
                  "Pick a day each month to install updates. If nobody will do that, don't keep the tool on the internet.",
                  "Test every change on the copy with made-up clients. A small change made with AI can alter something you didn't ask about, including the sign-in.",
                  "Fill in the one-page check again when the tool starts holding something new or someone new can open it.",
                ]}
              />
              <P>
                If clients will type tax information into it, also check{" "}
                <TextLink href="/blog/register-tax-website-with-irs">whether you have to register the website with the IRS</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "How to shut it down",
          body: (
            <>
              <P>
                An old tool nobody looks at still holds client information. The rule says to securely dispose of that information
                no later than two years after you last used it to serve the client, with exceptions such as records another law
                makes you keep. <Cite s={G.ftcParts}>314.4(c)(6)</Cite>
              </P>
              <Numbered
                items={[
                  {
                    title: "Save what you have to keep",
                    body: (
                      <p>
                        Move it into each client&apos;s file and check that it opens.{" "}
                        <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How long to keep client files</TextLink>
                      </p>
                    ),
                  },
                  {
                    title: "Cut the connections",
                    body: <p>Turn off connected apps, forms and automatic emails. Cancel the access keys the tool used.</p>,
                  },
                  { title: "Remove every login but yours", body: <p>Include test users and anyone who helped build it. You still need a way in to delete the data.</p> },
                  {
                    title: "Delete the data",
                    body: (
                      <p>
                        Delete the live records, test copies, exports and files in Downloads. Ask the hosting company when its
                        backups will be gone, and save the answer.
                      </p>
                    ),
                  },
                  {
                    title: "Close the account last",
                    body: <p>Once it&apos;s closed, you may not be able to get in to delete anything. Write the date and what you deleted in your log.</p>,
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "What to write in your security plan",
          body: (
            <>
              <P>
                Your tool belongs in your written security plan, often called a WISP.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>.{" "}
                Change anything here that isn&apos;t true of your office, and keep the one-page check with the plan.
              </P>
              <CopyText title="Words for your plan" text={PLAN} />
            </>
          ),
        },
      ]}
    />
  );
}

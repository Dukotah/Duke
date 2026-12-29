import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Named, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "soc-2-report-for-tax-software";
export const metadata = guideMetadata(SLUG);

const S = {
  soc3: {
    label: "the AICPA on SOC 3 reports",
    href: "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-3",
  },
  socReview: {
    label: "the AICPA's SOC 2 review checklist",
    href: "https://www.aicpa-cima.com/resources/video/key-elements-of-a-soc-2-report-resources-for-management",
  },
  microsoftSoc: {
    label: "Microsoft on its SOC 2 reports",
    href: "https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2",
  },
  intuitSoc: { label: "Intuit's compliance page", href: "https://www.intuit.com/compliance/" },
  intuitHosting: { label: "Intuit's hosting questions", href: "https://accountants.intuit.com/desktop-hosting/faqs/" },
  drakeOnline: { label: "Drake Tax Online", href: "https://www.drakesoftware.com/products/drake-tax-online/" },
  reutersTrust: { label: "the Thomson Reuters trust center", href: "https://www.thomsonreuters.com/en/trust-center" },
} as const satisfies Record<string, Source>;

const EMAIL = `Hello,

I use [product, version, desktop or online] in my tax office. I'm updating the vendor records in my written security plan.

1. Do you have a current SOC 2 or SOC 3 report that covers this product? Which company, services and dates does it cover?
2. How do I get a copy? If I have to sign a confidentiality agreement, please send it. May I keep a copy, and may I show it to a regulator who asks?
3. If there is no report for this product, what can you send me about how you protect client information?
4. Does another company host or store my clients' information for you? If so, which one, and does your report cover its work?
5. Which section of my contract or your terms says you will protect client information?

Please reply in writing.

[Name]
[Office]`;

const PUBLIC_NOTE = `MADE-UP EXAMPLE. Replace every line with your own facts.

Vendor and product: Fernhill Tax Online (made up)
Client information it holds: All of our returns and the documents clients upload

1. Can it protect the information?
Read its public SOC 3 report on December 14, 2026. The report names Fernhill Tax Online and covers October 1, 2025 to September 30, 2026. The auditor's opinion has no "except for." This is the short public version, so it doesn't show us the tests.
Also searched the news for the company's name with "data breach." Found nothing.

2. Is protection in the contract?
Yes. Section 8 of the terms dated November 2, 2026.

3. When do we look again?
December 2027, when the next report should be out. Sooner if the terms change or there is a breach.

What we still have to do ourselves: Turn on the second login step for each user and remove people who leave. Checked both on December 14, 2026.
Saved in the Vendors folder: The report, the terms and this note.
Decision: Keep using it.
Checked by: Rosa, the person in charge of our plan`;

const PRIVATE_NOTE = `MADE-UP EXAMPLE. Replace every line with your own facts.

Vendor and product: Stonebrook Hosting (made up). It runs our desktop tax program on its servers.
Client information it holds: All of our returns, and the nightly backups

1. Can it protect the information?
Signed Stonebrook's confidentiality agreement on December 9, 2026. Read its SOC 2 Type 2 report on December 15, 2026. It covers the hosting service we use, from July 1, 2025 to June 30, 2026.
The auditor listed one exception, about removing old staff logins late. Stonebrook's written response says it changed the process. We asked by email on December 15 whether the fix is finished. Waiting for an answer.
The report ends June 30. Asked for a letter covering the months since then.

2. Is protection in the contract?
Yes. Section 5 of our hosting agreement, signed March 3, 2025.

3. When do we look again?
January 15, 2027 for the two answers. Then October 2027 for the next report.

What we still have to do ourselves: The report says customers must remove their own users and set who can open which folder. Checked both on December 15, 2026.
Where the report is: On Stonebrook's site, under our login. The agreement lets us write our own notes but not save or share a copy, so this note is our record.
Decision: Keep using it while we wait for the answers.
Checked by: Rosa, the person in charge of our plan`;

const NONE_NOTE = `MADE-UP EXAMPLE. Replace every line with your own facts.

Vendor and product: Pinecrest Tax Desktop (made up)
Client information it holds: Returns we e-file pass through its servers. Our files and backups stay in our office.

1. Can it protect the information?
Asked support for a SOC 2 or SOC 3 report on December 10, 2026. It answered on December 14 that it has none for this product.
What we used instead: Its security page, saved December 14, says returns are encrypted when they are sent and while they are on its servers. Support confirmed this by email. Searched the news for the company's name with "data breach." Found nothing.

2. Is protection in the contract?
Yes. Section 11 of the 2026 license.

3. When do we look again?
January 15, 2027 for the open question below. Then October 2027, before we renew, when we will ask for a report again. Sooner if we start storing files on its servers.

What we still have to do ourselves: Encrypt the office computer, run backups, install updates and manage logins. Checked December 14, 2026.
Not answered yet: How long e-filed returns stay on its servers. Asked again December 14, 2026.
Saved in the Vendors folder: Both emails, the security page and the license.
Decision: Keep for now. It answered the encryption question in writing, and the license has the promise. We will decide again once we know how long it keeps returns.
Checked by: Rosa, the person in charge of our plan`;

const BLANK_NOTE = `Vendor and product: [company, product, desktop or online]
Client information it holds: [what, and where]

1. Can it protect the information?
[Report read: type, product named, dates covered, date you read it. Or: asked on (date), answer was (answer).]
[Exceptions in the report, and what the company said about them]
[Other things you checked: security page, emails, news search]

2. Is protection in the contract?
[Document, section and date. Or: not found, asked on (date).]

3. When do we look again?
[Month and year, and what would make you look sooner]

What we still have to do ourselves: [list, and the date you checked each one]
Not answered yet: [question, date asked, what you do until then]
Where the papers are: [folder, or the company's site]
Decision: [keep, keep for now, or replace, and why]
Checked by: [name]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      answer={
        <>
          No. The FTC Safeguards Rule doesn&apos;t mention SOC 2. It tells you to choose companies that can protect client
          information, require that protection by contract, and check on them periodically. A SOC 2 report is good evidence for
          the first and third, but you can do all three without one.
        </>
      }
      lead={
        <>
          For small tax offices filling in the vendor part of a written security plan. Below are an email to send, a made-up
          example note for each answer you might get, and a blank note to fill in.
        </>
      }
      sources={[
        G.ftcParts,
        G.safeguardsWho,
        G.ftcRulemaking,
        G.irsTemplate,
        S.soc3,
        S.socReview,
        S.microsoftSoc,
        S.intuitSoc,
        S.intuitHosting,
        S.drakeOnline,
        S.reutersTrust,
      ]}
      related={[
        "does-tax-software-cover-your-wisp",
        "who-can-ask-to-see-your-wisp",
        "client-tax-files-in-google-drive-or-dropbox",
        "is-my-wisp-good-enough",
      ]}
      next={{ title: "See what else your security plan needs" }}
      sections={[
        {
          title: "What a SOC 2 report is",
          body: (
            <>
              <P>
                It&apos;s a report by an independent CPA firm on how a company protects the information it handles for its
                customers. <Cite s={S.microsoftSoc} />
              </P>
              <P>You may be offered one of these:</P>
              <Named
                items={[
                  {
                    name: "SOC 2 Type 1",
                    body: "Looks at whether the protections were set up properly on one date.",
                  },
                  {
                    name: "SOC 2 Type 2",
                    body: (
                      <>
                        Also tests whether they worked over a period of time, so it tells you more.{" "}
                        <Cite s={S.microsoftSoc} />
                      </>
                    ),
                  },
                  {
                    name: "SOC 3",
                    body: (
                      <>
                        Covers the same subjects with less detail. It&apos;s written for anyone to read and “can be freely
                        distributed.” <Cite s={S.soc3} />
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "What the FTC rule asks for",
          body: (
            <>
              <P>
                The rule calls outside companies that handle your client information “service providers.” It gives you three
                jobs. <Cite s={G.ftcParts}>314.4(f)</Cite>
              </P>
              <Table
                caption="What the rule asks for, and whether a SOC 2 report helps"
                head={["The rule's words", "Does a SOC 2 report help?"]}
                body={[
                  [
                    "“Taking reasonable steps to select and retain service providers that are capable of maintaining appropriate safeguards for the customer information at issue”",
                    "Yes, as part of your check, if it covers the product you use.",
                  ],
                  [
                    "“Requiring your service providers by contract to implement and maintain such safeguards”",
                    "No. This has to be in your contract, license or terms.",
                  ],
                  [
                    "“Periodically assessing your service providers based on the risk they present and the continued adequacy of their safeguards”",
                    "Yes, if you read a new one from time to time.",
                  ],
                ]}
              />
              <P>
                When the FTC updated the rule in 2021, a commenter asked it to let a security credential from an outside group
                settle the third job. The FTC said no. It did say a credential like that may be “a significant part” of
                your check. A SOC 2 report is similar evidence, so we read that as applying to it too.
              </P>
              <P>
                The FTC also said the check “need not include extensive investigation of a service provider&apos;s systems.”
                For a large company, it may be enough to read public reports about it. How much you do depends on your size and on
                what the company does for you. <Cite s={G.ftcRulemaking} />
              </P>
              <P>
                So a missing report doesn&apos;t mean you have broken the rule. It means you need other
                evidence. These notes are one part of your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan, or WISP</TextLink>.
              </P>
              <P>
                If your plan came from the free IRS sample, it may say tax software companies are an exception.{" "}
                <Cite s={G.irsTemplate}>page 10</Cite> The FTC rule has no such exception.{" "}
                <TextLink href="/blog/does-tax-software-cover-your-wisp">Our guide to tax software and your WISP</TextLink>{" "}
                has wording to replace that line, and steps for checking a large company from your desk.
              </P>
            </>
          ),
        },
        {
          title: "On your computer, or on theirs",
          body: (
            <>
              <P>Work this out before you ask for a report. It decides which report would help.</P>
              <Table
                caption="How the setup changes what to ask for"
                head={["Your setup", "What the company holds", "What to ask for"]}
                body={[
                  [
                    "Online program",
                    "Your clients' returns and documents",
                    "A report that names the online product. Ask who runs the servers, too.",
                  ],
                  [
                    "Desktop program run for you by a hosting company",
                    "The hosting company holds the files. The software company may receive e-filed returns.",
                    "The hosting company's report first, then the software company's.",
                  ],
                  [
                    "Desktop program on your own computers",
                    "Often only what you send, such as e-filed returns, online backups or files for support",
                    "A report on the servers that receive those. It won't tell you whether your own computer is safe.",
                  ],
                ]}
              />
              <P>
                A service provider is a company that “receives, maintains, processes, or otherwise is permitted access to” your
                client information while working for you. <Cite s={G.safeguardsWho}>314.2(r)</Cite> If a desktop program never
                sends its maker any, the maker doesn&apos;t seem to fit that, but the rule doesn&apos;t address desktop software
                directly. Either way, you need a way to check the security of outside programs you use for client files.{" "}
                <Cite s={G.ftcParts}>314.4(c)(4)</Cite> The same note can cover it.
              </P>
              <H>What some makers say in public</H>
              <P>
                We read these pages on December 27, 2026. If a page doesn&apos;t mention a report, there may still be one, so ask.
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Intuit (ProSeries, Lacerte, ProConnect).</strong>{" "}
                    <Src s={S.intuitSoc} />{" "}describes SOC reports in general. It doesn&apos;t say which tax products have
                    one. If you use Intuit&apos;s hosting for Lacerte or ProSeries, it&apos;s provided with a company called
                    Rightworks, so ask whose report covers it. <Cite s={S.intuitHosting} />
                  </>,
                  <>
                    <strong className="text-white">Drake.</strong>{" "}The <Src s={S.drakeOnline} />{" "}page uses the term SOC 2 to
                    describe the servers that hold the data. Ask whether there&apos;s a report on Drake&apos;s own work as well, and
                    what covers the desktop program.
                  </>,
                  <>
                    <strong className="text-white">Thomson Reuters.</strong>{" "}<Src s={S.reutersTrust} />{" "}lists SOC reports among
                    the papers it keeps for its products. You need an account to download them. Check that your product is
                    listed.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "The email to send to support",
          body: (
            <>
              <P>
                Send this first. The answer tells you which of the three notes below to use. If you want to ask about more than
                the report, <TextLink href="/tools/vendor-security-letter">write a longer letter here</TextLink>.
              </P>
              <CopyText title="Email asking for a SOC 2 report" text={EMAIL} />
              <P>
                If you hear nothing after two weeks, send it again and keep both emails. The two weeks is our suggestion. The
                rule gives no number.
              </P>
            </>
          ),
        },
        {
          title: "If the report is public",
          body: (
            <>
              <P>
                A report anyone can download is usually a SOC 3. Save it as a PDF with today&apos;s date in the file name. Then
                check that it names your product, read the auditor&apos;s opinion, and find the security promise in your
                contract.
              </P>
              <P>
                A badge or a sentence on a sales page isn&apos;t a report. If that&apos;s all you can find, ask for the report
                behind it.
              </P>
              <P>
                This note and the next two are separate examples, each with a different setup. Rosa, her office, the
                companies, the dates and the section numbers are all made up.
              </P>
              <CopyText title="Finished note: public report (made up)" text={PUBLIC_NOTE} />
            </>
          ),
        },
        {
          title: "If you have to sign for it",
          body: (
            <>
              <P>
                A company may share its SOC 2 report only with customers, or ask you to sign a confidentiality agreement,
                often called an NDA. Being asked to sign isn&apos;t a bad sign. Microsoft, for example, lets
                only people with a subscription or trial account download its SOC 2 reports. <Cite s={S.microsoftSoc} />
              </P>
              <P>Before you sign, look for three things:</P>
              <List
                items={[
                  "Whether you may save a copy, or only read it on the company's site.",
                  "Whether you may show it to a regulator, your insurer or your IT person.",
                  "Whether you may write your own notes about it. If that isn't clear, ask the company in writing.",
                ]}
              />
              <P>If you don&apos;t understand what you&apos;re agreeing to, ask an attorney before you sign.</P>
              <P>
                Don&apos;t paste pages from the report into your plan. Other people may{" "}
                <TextLink href="/blog/who-can-ask-to-see-your-wisp">ask to see your plan</TextLink>, and the agreement may
                not let you share those pages. Write what you read, when, and what you decided. If the agreement doesn&apos;t
                allow even that, ask the company in writing what you may keep.
              </P>
              <CopyText title="Finished note: report under an agreement (made up)" text={PRIVATE_NOTE} />
            </>
          ),
        },
        {
          title: "If there is no report",
          body: (
            <>
              <P>
                Write down that you asked and what they said. Then collect other evidence: the security page, written answers
                from support, the promise in the contract, and a news search for the company&apos;s name with “data breach.”
              </P>
              <P>
                How much is enough depends on what the company holds. If it stores every return you have, and it won&apos;t give
                you a report or answer in writing how it protects them, that&apos;s a good reason to look at other products. If
                it only passes along your e-filed returns, written answers may be enough. That&apos;s our view. The rule gives
                no test for it.
              </P>
              <CopyText title="Finished note: no report (made up)" text={NONE_NOTE} />
            </>
          ),
        },
        {
          title: "How to read a SOC 2 report in ten minutes",
          body: (
            <>
              <P>
                You don&apos;t have to read every page. Use the search box in your PDF reader for these six checks. Ten minutes
                is our estimate.
              </P>
              <Table
                caption="Six things to check in a SOC 2 report"
                head={["Look for", "What you want to know"]}
                body={[
                  ["The name", "Is it your software company and your product? A report on the company that runs the servers covers that company's work."],
                  [
                    "The type and dates",
                    "Is it Type 1 or Type 2, and when does the period end? If it ended months ago, ask for a “bridge letter” covering the time since. That letter is the company's own statement. The auditor didn't check it.",
                  ],
                  ["The auditor's opinion", "It's a letter from the CPA firm. If it says “except for,” read what comes next and ask the company about it."],
                  [
                    "Exceptions",
                    "These are tests that didn't go as they should. Search for “exception” and “management response.” Microsoft says most examinations have some observations, so finding one is normal. Look for ones about logins, encryption, backups or client files, and whether they were fixed.",
                  ],
                  [
                    "Your jobs",
                    "Search for “user entity.” That means you, the customer. This part lists what the company expects you to do, such as removing old logins. Copy the jobs into your own list if the agreement allows it.",
                  ],
                  ["Other companies", "Search for “subservice.” That means a company your vendor uses. If one of them holds your files, ask what covers its work."],
                ]}
              />
              <P>
                <Src s={S.microsoftSoc}>Microsoft&apos;s page</Src>{" "}explains bridge letters, exceptions and customer jobs for
                its own reports. The AICPA, the CPA group behind SOC reports, has short videos and{" "}
                <Src s={S.socReview}>a review checklist</Src>{" "}if you want to go further.
              </P>
            </>
          ),
        },
        {
          title: "A blank note, and when to look again",
          body: (
            <>
              <CopyText title="Blank vendor note" text={BLANK_NOTE} />
              <P>
                If you already filled in the longer vendor entry from our tax software guide, add the report&apos;s details to it.
                You don&apos;t need both.
              </P>
              <P>
                The rule says “periodically” and gives no number. We suggest once a year, in the fall, before you renew the
                software. Look sooner if the company has a breach, changes its terms or starts holding more of your files.
              </P>
              <P>
                The rule requires the security promise in the contract. It doesn&apos;t say what to do when a company
                won&apos;t give one, and a SOC 2 report doesn&apos;t fill that gap. Keep a record of what you asked for, and ask
                an attorney about that company.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "do-you-need-a-wisp-to-renew-your-ptin";
export const metadata = guideMetadata(SLUG);

const S = {
  renewalHelp: {
    label: "IRS PTIN renewal questions",
    href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-ptin-application-renewal-assistance",
  },
  whoNeedsPtin: {
    label: "IRS page on who needs a PTIN",
    href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-do-i-need-a-ptin",
  },
  ptinPage: {
    label: "IRS PTIN requirements",
    href: "https://www.irs.gov/tax-professionals/ptin-requirements-for-tax-return-preparers",
  },
  form2023: { label: "Form W-12, October 2023", href: "https://www.irs.gov/pub/irs-prior/fw12--2023.pdf" },
  form2024: { label: "Form W-12, October 2024", href: "https://www.irs.gov/pub/irs-prior/fw12--2024.pdf" },
} satisfies Record<string, Source>;

const firstPage = `Written information security plan for [firm name]
Started on [date]. This is the first page. The rest is being written.

Person in charge of the plan (the Qualified Individual): [name]

Places we keep client information:
[tax software]
[email]
[client portal or cloud storage]
[each computer and phone]
[backup drive]
[paper files, and where they are]

People who can open it: [names, including part-time help and outside IT]

Not in place yet:
1. [What is missing]. Who will do it: [name]. Finish by: [date].
2. [What is missing]. Who will do it: [name]. Finish by: [date].
3. [What is missing]. Who will do it: [name]. Finish by: [date].

Target date for the full plan: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      lead={
        <>
          For paid preparers, CPAs and enrolled agents who are partway through renewal, or who just finished and are wondering
          what they agreed to.
        </>
      }
      answer={
        <>
          No, going by the paper form. Form W-12 asks if you&apos;re aware that the law requires a written security plan. It
          doesn&apos;t ask if you have one, or ask you to send it. If you&apos;re in the business of preparing tax returns, a
          separate FTC rule requires the plan whether or not you&apos;re renewing.
        </>
      }
      sources={[
        G.formW12, G.formW12Help, S.form2023, S.form2024, S.renewalHelp, S.ptinPage, S.whoNeedsPtin,
        G.safeguardsWho, G.ftcWritten, G.ftcParts, G.ftcExempt, G.irsTemplate, G.irs3112,
      ]}
      related={[
        "wisp-example-one-person-tax-office",
        "what-is-a-wisp",
        "under-5000-clients-ftc-safeguards",
        "how-to-fill-in-the-irs-security-plan-template",
      ]}
      next={{ title: "Renewed without a plan? See what's missing" }}
      sections={[
        {
          title: "What line 11 says",
          body: (
            <>
              <P>
                The question is on page 2 of <Src s={G.formW12} />, October 2026 version, under &ldquo;Data Security
                Responsibilities.&rdquo; This is all of it:
              </P>
              <blockquote className="max-w-[65ch] space-y-3 border-l-4 border-copper bg-ink-1 px-5 py-5 text-[1.0625rem] leading-relaxed text-white sm:px-7">
                <p>
                  &ldquo;I am aware that paid tax return preparers are required by law to create and maintain a written
                  information security plan that provides data and system security protections for all taxpayer
                  information.&rdquo;
                </p>
                <p>&ldquo;You must check a box&rdquo; [Yes] [No]</p>
                <p>&ldquo;See IRS Publication 5708 and 4557 for more information about your responsibilities.&rdquo;</p>
              </blockquote>
              <P>
                The IRS instructions describe line 11 the same way. They say to check the box &ldquo;to acknowledge
                awareness.&rdquo; <Cite s={G.formW12Help}>Form W-12 instructions, page 3</Cite>
              </P>
              <P>
                That plan is often called a WISP, short for Written Information Security Plan.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>{" "}
                covers the basics.
              </P>
              <H>If you remember a different question</H>
              <P>
                The wording has changed. These are three versions of the paper form. We couldn&apos;t open the October 2025
                version on the IRS site, so it isn&apos;t in the table.
              </P>
              <Table
                caption="How line 11 has changed on the paper form"
                head={["Form", "What it said", "How you answered"]}
                body={[
                  [
                    <Src key="2023" s={S.form2023}>October 2023</Src>,
                    <>Paid preparers &ldquo;must have a data security plan&rdquo;</>,
                    "One box",
                  ],
                  [
                    <Src key="2024" s={S.form2024}>October 2024</Src>,
                    <>Paid preparers &ldquo;are required by law to create and maintain a written information security plan&rdquo;</>,
                    "One box",
                  ],
                  [
                    <Src key="2026" s={G.formW12}>October 2026</Src>,
                    "The same words as October 2024",
                    <>Yes or No, with &ldquo;You must check a box&rdquo;</>,
                  ],
                ]}
              />
              <P>All three versions begin with &ldquo;I am aware.&rdquo;</P>
            </>
          ),
        },
        {
          title: "Four claims about line 11, checked against the form",
          body: (
            <>
              <Table
                caption="Four claims about line 11, beside the words on the form"
                head={["The claim", "What the form says", "What that means"]}
                body={[
                  [
                    "You need a WISP to renew your PTIN.",
                    <>&ldquo;I am aware that paid tax return preparers are required by law&rdquo; to have one.</>,
                    "The form asks what you know. The duty to have a plan comes from the FTC rule.",
                  ],
                  [
                    "You have to send the IRS your plan.",
                    <>&ldquo;You must check a box.&rdquo;</>,
                    "Line 11 has two boxes. It has no space to describe a plan, and it doesn't tell you to attach one.",
                  ],
                  [
                    "Checking Yes means you swear your plan is finished.",
                    <>&ldquo;I am aware&rdquo;</>,
                    "Yes says you know about the requirement. The line doesn't ask if your plan exists, or when you wrote it.",
                  ],
                  [
                    "If you check No, the IRS rejects your form.",
                    "Nothing about what happens after a No.",
                    "We found no answer in the form or its instructions. There is more on this below.",
                  ],
                ]}
              />
              <P>
                The quotes in the middle column are from <Src s={G.formW12} />, page 2.
              </P>
            </>
          ),
        },
        {
          title: "Where the duty to have a plan comes from",
          body: (
            <>
              <P>
                It comes from the FTC Safeguards Rule. The rule counts as a financial institution any &ldquo;accountant or other tax
                preparation service that is in the business of completing income tax returns.&rdquo;{" "}
                <Cite s={G.safeguardsWho}>16 CFR 314.2(h)(2)(viii)</Cite>
              </P>
              <P>
                Those businesses must have a security program that is &ldquo;written in one or more readily accessible
                parts&rdquo; and fits their &ldquo;size and complexity.&rdquo;{" "}
                <Cite s={G.ftcWritten}>16 CFR 314.3(a)</Cite>
              </P>
              <P>
                Line 11 says &ldquo;required by law&rdquo; without naming the law. The form&apos;s instructions list the FTC
                rule, 16 CFR Part 314, under line 11 as a resource. <Cite s={G.formW12Help}>Form W-12 instructions, page 3</Cite>
              </P>
              <P>
                So renewing doesn&apos;t take care of the plan, and writing the plan doesn&apos;t renew your PTIN. They&apos;re two
                separate jobs.
              </P>
              <H>CPAs and enrolled agents</H>
              <P>
                Line 11 is the same for everyone, and it has no exception for a license. The FTC wording above names
                accountants. An enrolled agent who prepares returns as a business fits it too.
              </P>
              <P>
                Enrolled agents need a PTIN even if they prepare no returns. <Cite s={S.whoNeedsPtin} />{" "}If you only represent
                clients before the IRS, the FTC&apos;s tax preparation example doesn&apos;t clearly describe you. Ask an attorney
                whether another part of the rule does.
              </P>
              <H>If you work for someone else</H>
              <P>
                Each preparer has their own PTIN and answers line 11 for themselves. The FTC rule puts the
                duty to have a plan on the business. If you also prepare returns for your own paying clients on the side, we
                read the rule as treating that as your own business, with its own plan. The rule doesn&apos;t give this
                example, so ask an attorney if you&apos;re unsure.
              </P>
              <Example title="Sample Street Tax, a made-up office">
                <P>Three people work here. The office needs one plan that covers all three.</P>
                <List
                  items={[
                    "The owner prepares and signs returns. She renews her own PTIN, answers line 11, and is responsible for the office having a plan.",
                    "An employee is paid to prepare simple returns that the owner reviews and signs. He needs his own PTIN and answers line 11 himself. He works under the office's plan.",
                    "The office assistant types in what clients tell him. He doesn't prepare returns, so he doesn't need a PTIN. He can open client files, so the plan has to cover his login and his training.",
                  ]}
                />
                <P>
                  The PTIN answers follow the IRS&apos;s own examples. <Cite s={S.whoNeedsPtin}>PTIN scenarios 3, 4 and 13</Cite>
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "If you haven't answered line 11 yet",
          body: (
            <>
              <P>
                Read the sentence and answer it truthfully. It asks what you know today. If you&apos;ve read the FTC wording in
                the section above, you know about the requirement.
              </P>
              <Named
                items={[
                  {
                    name: "Checking Yes",
                    body: "You're saying you know the law requires paid preparers to have a written plan. If you don't have one, start it this week.",
                  },
                  {
                    name: "Checking No",
                    body: (
                      <>
                        The form and instructions don&apos;t say what the IRS does with a No. Line 11 doesn&apos;t ask you to
                        explain it, either. Lines 7 and 10 do ask for an explanation of one of their answers. A No
                        wouldn&apos;t change what the FTC rule asks of your office.
                      </>
                    ),
                  },
                  {
                    name: "Leaving it blank",
                    body: (
                      <>
                        The form says you must check a box. If an application is incomplete, the IRS says it will ask for what&apos;s
                        missing, and it can&apos;t process the application without it.{" "}
                        <Cite s={G.formW12Help}>Form W-12 instructions, page 1</Cite>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                If you&apos;re stuck on the form itself, the IRS PTIN line is 877-613-7846, Monday to Friday, 8 a.m. to 5 p.m.
                Central time. <Cite s={S.renewalHelp} />
              </P>
            </>
          ),
        },
        {
          title: "If you checked Yes and have no plan",
          body: (
            <>
              <P>
                You said you were aware of the requirement. If that was true, your answer matches the sentence on the form.
                Nothing we read from the IRS says a Yes means your plan is finished.
              </P>
              <P>
                You do sign the whole form under penalties of perjury, and the signature block warns about false or misleading
                information. It doesn&apos;t mention a missing plan. If you think an answer you gave was untrue, talk to an
                attorney about how to correct it. The IRS says you can update most PTIN information in your online
                account, under &ldquo;Edit Account Information.&rdquo; It doesn&apos;t say if that includes line 11.{" "}
                <Cite s={S.renewalHelp} />
              </P>
              <P>
                The plan itself is still missing, and that part you can fix. Start with one page today. Our estimate is 30
                minutes.
              </P>
              <CopyText title="First page of your plan" text={firstPage} />
              <P>
                This page is a start. It doesn&apos;t have everything the FTC rule asks for. Don&apos;t put passwords or client
                names on it.
              </P>
            </>
          ),
        },
        {
          title: "What to do this week",
          body: (
            <>
              <P>
                Our{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">filled-in plan for a one-person office</TextLink>{" "}
                has wording to copy and a seven-day order of work. It comes to about 10 hours for one person, which is our
                estimate. An office with staff will need longer. If you filled in the first page above, you&apos;ve started day 1.
              </P>
              <P>
                If you only have an hour today, turn on a second login step for email and tax software.{" "}
                <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Which logins need one</TextLink>{" "}
                covers the rest.
              </P>
              <P>
                You can also start from the free IRS sample, <Src s={G.irsTemplate} />. Change either one to match what your office
                really does, and check the finished plan against the full list in <Src s={G.ftcParts} />. The rule doesn&apos;t
                give you a week, and it doesn&apos;t treat a list of unfinished work as an extension.
              </P>
              <P>
                If you hold information on fewer than 5,000 consumers, four parts of the rule don&apos;t apply. You still need the written plan.{" "}
                <Cite s={G.ftcExempt} />{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count, and what you can skip</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Is there a deadline?",
          body: (
            <>
              <P>There is one for the PTIN. The plan is already due if the rule covers you.</P>
              <Table
                caption="PTIN dates compared with the duty to have a plan"
                head={["", "Your PTIN", "Your written plan"]}
                body={[
                  ["When", "It expires December 31 every year. Renewal opens in mid-October.", "The duty is in force now, all year. It isn't tied to December 31."],
                  ["Who asks for it", "The IRS", "The FTC Safeguards Rule"],
                  ["What you send", "The renewal and an $18.75 fee for 2027", "Nothing in the renewal form or the rule tells you to file your plan with the IRS or FTC"],
                  ["How often", "Renew it every year", "Keep it up to date. The IRS sample suggests a review at least once a year"],
                ]}
              />
              <P>
                PTIN dates and the fee are from the <Src s={S.renewalHelp} />.
              </P>
              <P>
                You need a valid 2027 PTIN before you prepare returns for pay in 2027. The IRS says renewing online takes about
                15 minutes, and a paper form takes 6 weeks to process. <Cite s={S.ptinPage} />{" "}If your plan
                isn&apos;t finished, line 11 gives you no reason to put off renewing.
              </P>
            </>
          ),
        },
        {
          title: "What we couldn't confirm",
          body: (
            <List
              items={[
                <>
                  <strong className="font-semibold text-white">What a No leads to.</strong>{" "}We looked in the form, its
                  instructions and the IRS PTIN pages listed below. None of them says.
                </>,
                <>
                  <strong className="font-semibold text-white">What the online renewal shows.</strong>{" "}Those screens are behind a
                  sign-in, so we read the paper form. The online wording may be different. Go by what&apos;s on your screen, and
                  save a copy of it.
                </>,
                <>
                  <strong className="font-semibold text-white">Whether anyone will ask to see your plan later.</strong>{" "}Line 11
                  doesn&apos;t mention anyone reviewing it. Separately, the IRS can visit offices that e-file. Its list of what
                  that monitoring may include has &ldquo;Review records&rdquo; and &ldquo;Observing office and security
                  procedures.&rdquo;{" "}
                  <Cite s={G.irs3112}>Publication 3112, page 19</Cite>{" "}It doesn&apos;t say there whether that includes reading
                  your plan.
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, P, Src, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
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
  visitManual: { label: "Internal Revenue Manual 4.21.1", href: "https://www.irs.gov/irm/part4/irm_04-021-001r" },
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
      read="December 28, 2026"
      lead={
        <>
          For paid preparers, CPAs and enrolled agents who are partway through renewal, or just finished. If you haven&apos;t
          renewed, your PTIN runs out on December 31. Don&apos;t hold up the renewal because your plan isn&apos;t done.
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
        G.safeguardsWho, G.ftcWritten, G.ftcParts, G.ftcExempt, G.irsTemplate, G.safeguardsRule, S.visitManual,
      ]}
      related={[
        "wisp-example-one-person-tax-office",
        "is-there-a-wisp-deadline",
        "what-is-a-wisp",
        "irs-visit-tax-office-security-plan",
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
                That plan is often called a WISP, short for Written Information Security Plan. If you&apos;ve heard about a “PTIN
                data security plan,” it&apos;s the same document. The PTIN form has no plan of its own.{" "}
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
                    "Checking Yes says your plan is finished.",
                    <>&ldquo;I am aware&rdquo;</>,
                    "The line is about knowing the requirement. It doesn't ask if your plan exists, or when you wrote it.",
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
                accountants, and it has no exception for enrolled agents who prepare returns as a business.
              </P>
              <P>
                Enrolled agents need a PTIN even if they prepare no returns. <Cite s={S.whoNeedsPtin} />{" "}If you only represent
                clients before the IRS, the FTC&apos;s tax preparation example doesn&apos;t clearly describe you. Ask an attorney
                whether another part of the rule does.
              </P>
              <H>If you work for someone else</H>
              <P>
                Each preparer has their own PTIN and answers line 11 for themselves. The FTC rule puts the
                duty to have a plan on the business. If you also prepare returns for your own paying clients on the side, we&apos;d
                write a plan for that work too. The rule doesn&apos;t give this example, so ask an attorney if you&apos;re unsure.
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
                The sentence on the form is about being aware of the requirement. You sign the whole form under penalties of perjury,
                though, so if you&apos;re worried about an answer you gave, ask an attorney whether to correct it and how.
              </P>
              <P>
                The missing plan is something you can start on today, with one page. Our estimate is 30 minutes.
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
          title: "Can you file returns while your WISP isn't finished?",
          body: (
            <>
              <P>
                That&apos;s a question for an attorney. The FTC rule applies now, and it gives no extra time to finish. It doesn&apos;t
                say what an office without a plan should do about work already on its desk, and neither does the PTIN form.{" "}
                <Cite s={[G.safeguardsRule, G.formW12]} />{" "}
                You do need a valid 2027 PTIN before you prepare returns for pay in 2027. <Cite s={S.ptinPage} />
              </P>
              <P>Either way, start this evening. These four steps take one person about an hour and a half, by our estimate.</P>
              <Table
                caption="A first evening of work on a security plan, with our time estimates"
                head={["Do this", "What you have at the end", "Our estimate"]}
                body={[
                  [
                    "Fill in the first page above",
                    "A name, a list of places and the start of your “not in place yet” list",
                    "30 minutes",
                  ],
                  [
                    <>
                      Turn on a second login step for email and tax software.{" "}
                      <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Which other logins need one</TextLink>
                    </>,
                    "Two logins that a stolen password alone won't open",
                    "40 minutes",
                  ],
                  [
                    <>
                      Look at whether your computer is encrypted. In Windows, search the Start menu for “encryption.” On a Mac, look
                      for FileVault in System Settings.
                      {linkIsUp("/blog/encrypt-tax-office-computer") && (
                        <>
                          {" "}
                          <TextLink href="/blog/encrypt-tax-office-computer">Where to look</TextLink>
                        </>
                      )}
                    </>,
                    "A yes with today's date, or one more item on the list",
                    "10 minutes",
                  ],
                  [
                    "Put the rest of the work on your calendar",
                    "A day for each open item, starting this week",
                    "10 minutes",
                  ],
                ]}
              />
              <P>
                For the rest, our{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">filled-in plan for a one-person office</TextLink>{" "}
                has wording to copy and a seven-day order of work. It comes to about 10 hours for one person, which is our
                estimate. An office with staff will need longer.
              </P>
              <P>
                You can also start from the free IRS sample, <Src s={G.irsTemplate} />.
                {linkIsUp("/blog/how-to-fill-in-the-irs-security-plan-template") && (
                  <>
                    {" "}
                    <TextLink href="/blog/how-to-fill-in-the-irs-security-plan-template">Our guide to filling it in</TextLink>{" "}
                    shows which lines to change.
                  </>
                )}{" "}
                Check the finished plan against the full list in <Src s={G.ftcParts} />. If you hold
                information on fewer than 5,000 consumers, <TextLink href="/blog/under-5000-clients-ftc-safeguards">four parts
                of that list don&apos;t apply</TextLink>. <Cite s={G.ftcExempt} />
              </P>
            </>
          ),
        },
        {
          title: "Is there a deadline?",
          body: (
            <>
              <P>
                Your PTIN has one. It expires on December 31 every year, and renewal opens in mid-October. The fee for 2027 is
                $18.75. <Cite s={S.renewalHelp} />{" "}
                The IRS says renewing online takes about 15 minutes, and a paper form takes 6 weeks to process.{" "}
                <Cite s={S.ptinPage} />{" "}
                An unfinished plan is no reason to put off renewing.
              </P>
              <P>
                The plan isn&apos;t tied to December 31. If the FTC rule covers you, it&apos;s already due.
                {linkIsUp("/blog/is-there-a-wisp-deadline") && (
                  <>
                    {" "}
                    <TextLink href="/blog/is-there-a-wisp-deadline">Is there a WISP deadline?</TextLink>{" "}
                    explains that, and lists the dates that do matter to a tax office.
                  </>
                )}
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
                  <strong className="font-semibold text-white">Whether your answer leads anyone to ask for your plan.</strong>{" "}Line 11
                  doesn&apos;t mention anyone reviewing it. An IRS e-file visit is a separate matter. The IRS manual for those
                  visits has the question &ldquo;Is there a security plan? If yes, review the security plan.&rdquo;{" "}
                  <Cite s={S.visitManual}>Section 4.21.1.20</Cite>
                  {linkIsUp("/blog/irs-visit-tax-office-security-plan") && (
                    <>
                      {" "}
                      <TextLink href="/blog/irs-visit-tax-office-security-plan">What happens on a visit</TextLink>
                    </>
                  )}
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}

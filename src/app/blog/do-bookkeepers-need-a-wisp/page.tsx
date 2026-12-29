import { TextLink } from "@/components/compliance";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Named, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "do-bookkeepers-need-a-wisp";
export const metadata = guideMetadata(SLUG);

const S = {
  fedList: { label: "12 CFR 225.28", href: "https://www.ecfr.gov/current/title-12/section-225.28" },
  ptinQuestions: {
    label: "the IRS questions on who needs a PTIN",
    href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-do-i-need-a-ptin",
  },
  privacyGuide: {
    label: "the FTC's 2002 guide to its Privacy Rule",
    href: "https://www.ftc.gov/business-guidance/resources/how-comply-privacy-consumer-financial-information-rule-gramm-leach-bliley-act",
  },
  taxPrivacy: { label: "26 CFR 301.7216-1", href: "https://www.ecfr.gov/current/title-26/section-301.7216-1" },
  caSecurity: {
    label: "Civil Code 1798.81.5",
    href: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.81.5",
  },
};

const CONTRACT = `Protecting client information

1. What this covers. "Client Information" means any information about [Tax Office]'s clients, on paper or on a computer, that [Bookkeeper] receives, sees or stores while working for [Tax Office].

2. Use. [Bookkeeper] will use Client Information only to do the work described in this agreement, and will share it only with people who need it for that work.

3. Safeguards. [Bookkeeper] will put in place and keep up safeguards that fit the Client Information it handles. At a minimum:
(a) each person has their own login, and logins are not shared;
(b) every login that reaches Client Information uses a second step, such as an app or a security key;
(c) Client Information is encrypted on computers, phones and backup drives, and whenever it is sent;
(d) computers and software are kept up to date;
(e) paper files are locked up when not in use; and
(f) anyone working for [Bookkeeper] is trained before handling Client Information.

4. Outside help. [Bookkeeper] will not give Client Information to a subcontractor, or let it be opened or stored outside the United States, without [Tax Office]'s written approval. That approval does not replace any client consent the tax privacy rules require. An approved subcontractor must agree in writing to the same safeguards.

5. If something goes wrong. [Bookkeeper] will call [name and phone number] immediately, and no later than [24 hours], after learning that Client Information was or may have been lost, stolen, or seen by someone who should not have seen it. [Bookkeeper] will say what happened, when, and whose information may be involved, and will help [Tax Office] find out more. [Bookkeeper] will not wait for all the facts before calling.

6. Checking. Once a year, and after any incident, [Bookkeeper] will answer [Tax Office]'s reasonable questions about these safeguards and show that they are in place.

7. When the work ends. Within [30] days, [Bookkeeper] will return or securely destroy Client Information, except what the law requires it to keep, and will confirm this in writing. It will keep protecting anything it keeps. [Tax Office] will turn off [Bookkeeper]'s logins on the last day of work.`;

const WORK_LIST = `What work this plan covers

[Business name] does [bookkeeping, payroll, income tax returns, notary work]. This one plan covers all of it, because the same people, computers, email and file cabinets are used for all of it.

Income tax returns, since [date]. The FTC Safeguards Rule, 16 CFR Part 314, applies to this work and to the client information that comes with it.

Payroll, bookkeeping and notary work. We protect these records the same way: [second login step, encryption, locked paper, limited access].

Where each kind of record is kept: [payroll software], [bookkeeping software], [tax software], [notary journal, in a locked drawer].

Who can open each kind: [names].`;

const SHORT_PLAN = `Information security plan for [business name]
Date: [date]. Next review: [date one year from now].

Who is in charge: [name].

What I hold: [for example, bank statements, payroll records with Social Security numbers, contractor W-9 forms, saved client passwords].

Where it is: [bookkeeping software, email, cloud storage, laptop, phone, backup drive, file cabinet].

Who can open it: [names, and what each person can open]. When someone stops working here, their logins are removed: [how soon, and by whom].

What could go wrong: [a stolen laptop, a fake email that gets a password, a file sent to the wrong client, a subcontractor's account being broken into].

What is in place:
- A second login step on: [list each account].
- Encryption turned on for: [list each computer, phone and drive].
- Files are sent and received by: [portal or encrypted sharing].
- Updates install automatically on: [list devices].
- Backups go to: [place]. Last test restore: [date].

Not in place yet: [item], to be done by [date].

Companies that hold client information for me: [name each one, and where its contract or terms are saved].

Getting rid of records: I keep [type of record] for [number] years because [reason]. Paper is destroyed by: [shredder or shredding company]. Old computers and drives are wiped by: [who, and how].

If something goes wrong: I will tell the affected client or tax office right away. Numbers to call: [clients and tax offices], [attorney], [insurer], [IT help].

Signed: [name and date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      answer={
        <>
          Yes, if you&apos;re in the business of preparing income tax returns. If you handle client files for a tax office, that
          office has to require safeguards from you by contract. If you only keep books, the federal rule doesn&apos;t clearly
          say.
        </>
      }
      lead={
        <>
          For bookkeepers who&apos;ve been told they need a written security plan, and for tax offices deciding what to ask of
          their bookkeeper. Find your kind of work in the table first. Many bookkeepers fit more than one row.
        </>
      }
      sources={[
        G.safeguardsWho, G.ftcWritten, G.ftcParts, G.ftcExempt, G.safeguardsRule, G.ftcGuide, G.ftcRulemaking, S.privacyGuide, S.fedList,
        G.irsTemplate, S.ptinQuestions, S.taxPrivacy, G.taxExceptions, S.caSecurity, G.caBreachLaw,
      ]}
      related={["starting-a-tax-practice-security", "wisp-example-one-person-tax-office", "under-5000-clients-ftc-safeguards", "who-can-ask-to-see-your-wisp"]}
      next={{ title: "See which protections you already have" }}
      sections={[
        {
          title: "Find your case",
          body: (
            <>
              <P>
                A WISP is a written information security plan. For tax preparers, the duty to have one comes from the FTC
                Safeguards Rule, <Src s={G.safeguardsRule} />.{" "}
                <TextLink href="/blog/what-is-a-wisp">What goes in a WISP</TextLink>.
              </P>
              <Table
                caption="Whether a bookkeeper needs a written security plan, by kind of work"
                head={["Your work", "Does the FTC rule require your own plan?", "What to do"]}
                body={[
                  [
                    "1. You also prepare income tax returns as a business",
                    <>Yes, at any size. <Cite s={G.safeguardsWho}>314.2(h)(2)(viii)</Cite></>,
                    "Write the plan and carry it out, like any other tax office.",
                  ],
                  [
                    "2. You handle client files for a tax office, as an outside business or contractor",
                    <>
                      It doesn&apos;t say you need your own. It says the tax office must require safeguards from you by
                      contract. <Cite s={G.ftcParts}>314.4(f)</Cite>
                    </>,
                    "Agree on the safeguards in writing. A short plan of your own makes the office's questions easy to answer.",
                  ],
                  [
                    "3. You only keep books, or work as a fractional CFO (a part-time finance chief for several businesses)",
                    "Not settled. The rule doesn't name either one.",
                    "Ask an attorney if you need a firm answer. We suggest a short plan either way.",
                  ],
                ]}
              />
              <P>
                If you&apos;re an employee of a tax office, you don&apos;t need a plan of your own for that job. You follow the
                office&apos;s plan, and the office has to train you. <Cite s={G.ftcParts}>314.4(e)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Case 1: you also prepare returns",
          body: (
            <>
              <P>
                The rule gives this example of a covered business: “An accountant or other tax preparation service that is in
                the business of completing income tax returns.” What you call yourself doesn&apos;t change that. The FTC says
                what matters is “the types of activities your business undertakes, not how you or others categorize your
                company.” <Cite s={[G.safeguardsWho, G.ftcGuide]} />
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Working alone doesn&apos;t exempt you.</strong>{" "}The FTC was asked to leave
                    out sole proprietors and didn&apos;t. <Cite s={G.ftcRulemaking}>86 FR 70276</Cite>
                  </>,
                  <>
                    <strong className="text-white">Being small shortens the list.</strong>{" "}If you hold information on fewer
                    than 5,000 consumers, four parts of the rule drop away. The written plan stays.{" "}
                    <Cite s={G.ftcExempt} />{" "}
                    <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count, and what you can skip</TextLink>.
                  </>,
                  <>
                    <strong className="text-white">A few returns on the side is less clear.</strong>{" "}The rule leaves out
                    businesses that are “not significantly engaged” in financial activities. It gives no number of returns, and
                    its examples are all about stores. We&apos;d plan as if you&apos;re covered.{" "}
                    <Cite s={G.safeguardsWho}>314.2(h)(3) and (4)</Cite>
                  </>,
                  <>
                    <strong className="text-white">Only business returns is also less clear.</strong>{" "}Preparing them fits the
                    example above. But the rule protects information about people who come to you for personal, family or
                    household purposes, and it doesn&apos;t say how much of a business file that includes. Ask an attorney
                    before you rely on that. <Cite s={G.safeguardsWho}>314.2(b) to (e)</Cite>
                  </>,
                  <>
                    <strong className="text-white">Files from another tax office count too.</strong>{" "}Once the rule covers
                    you, it also covers customer information that another covered business gave you.{" "}
                    <Cite s={G.safeguardsRule}>314.1(b)</Cite>
                  </>,
                ]}
              />
              <P>
                If this is you, start from our{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">filled-in plan for a one-person tax office</TextLink>{" "}
                and add your bookkeeping software and payroll files to it. The{" "}
                <TextLink href="/tax-security">full list of what the rule asks for</TextLink>{" "}is on our tax page.
              </P>
            </>
          ),
        },
        {
          title: "Case 2: you handle client files for a tax office",
          body: (
            <>
              <P>
                The rule calls you a service provider. That&apos;s anyone who “receives, maintains, processes, or otherwise is
                permitted access to customer information” by providing services directly to a covered business.{" "}
                <Cite s={G.safeguardsWho}>314.2(r)</Cite>
              </P>
              <P>The tax office then has three jobs, whatever its size:</P>
              <List
                items={[
                  "Take reasonable steps to choose providers that can protect the information.",
                  "Require those protections in the contract.",
                  "Check on its providers from time to time, based on the risk they present.",
                ]}
              />
              <P>
                So a tax office that sends you questions is doing what the rule asks of it.{" "}
                <Cite s={G.ftcParts}>314.4(f)</Cite>{" "}The rule doesn&apos;t say how often to check, or what proof to ask for.
              </P>
              <H>Are you working for the tax office, or for the client?</H>
              <P>
                Look at who hired you. If a tax office hired you to clean up its clients&apos; books, you&apos;re its service
                provider. If a shop owner hired you and you send the year-end books to the shop&apos;s tax preparer, you&apos;re
                working for the shop. That&apos;s case 3 for you, unless you also do work for the preparer.
              </P>
              <H>What a tax office should ask its bookkeeper</H>
              <P>
                The rule leaves the questions to the office. This is our list. Bookkeepers can work through it before anyone
                asks. A yes should come with something to show, such as a screenshot of the setting. Never send passwords,
                codes or recovery keys as proof.
              </P>
              <Checklist
                items={[
                  { item: "Who, by name, will open our clients' files?" },
                  { item: "Does each person have their own login?" },
                  { item: "Is a second login step on for email, bookkeeping software, cloud storage and anything of ours you sign in to?" },
                  { item: "Are your computers, phones and backup drives encrypted?" },
                  { item: "How will we send files to each other? Plain email attachments shouldn't be the answer." },
                  { item: "Do you use subcontractors or AI tools? Would our clients' information reach them, or leave the United States?" },
                  { item: "How soon would you call us if something went wrong, and who would you call?" },
                  { item: "What happens to our files when the work ends?" },
                  { item: "Do you have a written security plan, and when did you last review it?" },
                ]}
              />
              <P>
                <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Which logins need a second step</TextLink>{" "}has a
                worksheet either side can use.
              </P>
              <H>The tax privacy rules can reach you too</H>
              <P>
                These are separate from the security rule. They limit how “tax return information” is used and shared, and they
                carry their own penalties. Here “tax return preparer” includes anyone in the business of “preparing or
                assisting in preparing tax returns,” or of providing “auxiliary services” connected with them. Someone who does work that only incidentally relates to preparing returns,
                or who passes information to a preparer at the taxpayer&apos;s request, isn&apos;t a preparer merely for doing
                that. <Cite s={S.taxPrivacy}>26 CFR 301.7216-1(b)(2)</Cite>
              </P>
              <P>
                There&apos;s an exception that lets a tax office share return information, without asking the taxpayer first, with
                another preparer in the United States who helps with the return but makes no decisions about the tax. Sharing for
                other reasons, or outside the country, may need the taxpayer&apos;s written consent. Have an attorney confirm
                that your arrangement fits. <Cite s={G.taxExceptions}>26 CFR 301.7216-2(d)(1)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "A contract paragraph to start from",
          body: (
            <>
              <P>
                This is for a tax office and an outside bookkeeper. The rule says the contract must require safeguards. It
                doesn&apos;t supply wording, so this is ours. It isn&apos;t legal advice. Have an attorney look at it before
                either side signs.
              </P>
              <CopyText title="Client information clause" text={CONTRACT} />
              <P>
                Bookkeepers: read section 3 as a list of promises. If one isn&apos;t true yet, fix it or change the line before
                you sign.
              </P>
              <P>
                The deadline in section 5 is short for a reason. If someone gets unencrypted information about at least 500
                consumers without permission, the tax office has to tell the FTC as soon as possible, and no later than 30 days
                after discovery. The rule counts the office as knowing once an “employee,
                officer, or other agent” knows. It doesn&apos;t say whether an outside bookkeeper is an agent, so the clock may
                start on the day you find out. <Cite s={G.ftcParts}>314.4(j)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Case 3: you only keep books",
          body: (
            <>
              <P>
                The rule covers businesses whose work is a financial activity under a federal banking law and lists kept by the
                Federal Reserve. We found no FTC statement that puts bookkeeping alone, or work as a fractional CFO, on one side or the other. The text gives each side
                something.
              </P>
              <Table
                caption="What points each way for a bookkeeper or fractional CFO who doesn't prepare returns"
                head={["What we read", "Which way it points"]}
                body={[
                  [
                    "The rule's examples name tax preparation. None names bookkeeping.",
                    <>
                      Toward not covered, but weakly. They&apos;re examples, not a full list.{" "}
                      <Cite s={G.safeguardsWho}>314.2(h)(2)</Cite>
                    </>,
                  ],
                  [
                    "The Federal Reserve's list includes processing data that is “financial, banking or economic.”",
                    <>
                      Toward covered. Some bookkeeping could fit those words. Nothing we read says it does.{" "}
                      <Cite s={S.fedList}>225.28(b)(14)</Cite>
                    </>,
                  ],
                  [
                    "The same list includes consulting advice to other companies on “any financial, economic, accounting, or audit matter.”",
                    <>
                      Toward covered, if you advise other companies, as a fractional CFO may. But the list is written for bank
                      companies, and a note there leaves out doing the work for the client day to day. <Cite s={S.fedList}>225.28(b)(9)</Cite>
                    </>,
                  ],
                  [
                    "An FTC guide to a related rule, on privacy notices, counts services offered by “tax preparers, accountants, and investment advisors” as financial activities.",
                    <>
                      Toward covered, if your work looks like an accountant&apos;s. The guide is from 2002 and doesn&apos;t
                      mention bookkeeping. <Cite s={S.privacyGuide} />
                    </>,
                  ],
                  [
                    "The FTC wrote that the rule “applies only to transactions ‘for personal, family, or household purposes.’”",
                    <>
                      Toward not covered, if all your clients are businesses. The FTC was writing about another kind of
                      company, called a finder. <Cite s={G.ftcRulemaking}>86 FR 70276</Cite>
                    </>,
                  ],
                  [
                    "You pay bills or keep books for a household.",
                    <>
                      Toward covered, more than business books. Your client is a person using the service for household
                      purposes. It still has to count as a financial service.{" "}
                      <Cite s={G.safeguardsWho}>314.2(b) and (g)</Cite>
                    </>,
                  ],
                ]}
              />
              <P>
                Payroll and sales tax returns don&apos;t settle it either. The example in the rule is about income tax returns.
                The Federal Reserve&apos;s list says “tax-preparation services to any person” and doesn&apos;t say which taxes.{" "}
                <Cite s={S.fedList}>225.28(b)(6)(vi)</Cite>{" "}If you need a firm answer, take the table and a list of your services to an attorney.
              </P>
              <H>California asks for reasonable security anyway</H>
              <P>
                California has its own law, and you don&apos;t have to be a financial business for it to apply. A business that “owns,
                licenses, or maintains personal information about a California resident” must keep up “reasonable security
                procedures and practices appropriate to the nature of the information.” There are exceptions. One is for
                financial institutions under California&apos;s own financial privacy law. Another is for businesses under a state
                or federal law that protects the information more. <Cite s={S.caSecurity} />
              </P>
              <P>
                Personal information here includes a name together with a Social Security number, a driver&apos;s license number,
                or a bank account number with the password that opens it, when either part is unencrypted. It also includes an
                email address or username with the password to an online account. If you run payroll or collect W-9 forms from
                contractors, you probably hold some. The section doesn&apos;t mention a written plan. Writing down what you do is
                a practical way to show it.
              </P>
            </>
          ),
        },
        {
          title: "Adding tax returns, payroll or notary work",
          body: (
            <>
              <P>Many bookkeepers take on new work one client at a time. Here&apos;s what each kind changes.</P>
              <Table
                caption="What changes when a bookkeeper adds tax returns, payroll or notary work"
                head={["New work", "Security plan", "What else to know"]}
                body={[
                  [
                    "Your first paid income tax returns",
                    <>
                      Once you&apos;re in the business of preparing these returns, the FTC rule requires a written plan. We&apos;d have it
                      ready before the first client&apos;s papers arrive. <Cite s={[G.safeguardsWho, G.ftcWritten]} />
                    </>,
                    <>
                      You need a PTIN before you prepare a federal return for pay. <Cite s={S.ptinQuestions} />
                    </>,
                  ],
                  [
                    "Payroll, beside tax returns",
                    "Put it in the same plan. You already need one for the returns, and payroll files hold Social Security numbers and bank details.",
                    <>
                      The IRS says someone paid to prepare payroll returns, such as Form 941, needs a PTIN if they also give clients
                      tax advice. Someone who uses no judgment and gives no tax advice doesn&apos;t.{" "}
                      <Cite s={S.ptinQuestions} />
                    </>,
                  ],
                  [
                    "Payroll alone",
                    "Not settled. The rule doesn't name payroll companies.",
                    "Ask an attorney if you need a firm answer. State security and breach laws can still apply.",
                  ],
                  [
                    "Notary work, beside tax returns",
                    "Put the journal and any ID copies in the same plan. The rule doesn't mention notaries, so we can't say whether it reaches those records.",
                    "Your state may have its own rules on keeping a notary journal. Check with the office that issued your commission.",
                  ],
                ]}
              />
              <P>
                One plan is enough. The rule says it can be “written in one or more readily accessible parts,” so you can keep a page
                for each kind of work. <Cite s={G.ftcWritten} />
              </P>
              <CopyText title="A paragraph for a plan that covers several kinds of work" text={WORK_LIST} />
              <P>
                If your first tax season is coming, go to{" "}
                <TextLink href="/blog/starting-a-tax-practice-security">starting a tax practice</TextLink>. It has the work in order for
                the first week, and a section on what changes for a bookkeeper.
              </P>
            </>
          ),
        },
        {
          title: "Why people say every bookkeeper is covered",
          body: (
            <Named
              items={[
                {
                  name: "“The IRS says accounting professionals are covered”",
                  body: (
                    <>
                      The IRS sample plan does say “tax and accounting professionals are considered financial institutions,
                      regardless of size.” That&apos;s an IRS summary of an FTC rule, in a booklet for tax and accounting
                      practices. The rule&apos;s own example is narrower: a business that completes income tax returns. The same
                      sample lists “a bookkeeping service” among the outside companies a tax firm may share client information
                      with. <Cite s={G.irsTemplate} />
                    </>
                  ),
                },
                {
                  name: "“You handle financial data, so you're a financial institution”",
                  body: (
                    <>
                      The test is whether your business is a financial activity on the federal lists. Holding bank statements
                      isn&apos;t the test in the text. <Cite s={G.safeguardsWho}>314.2(h)(1)</Cite>
                    </>
                  ),
                },
                {
                  name: "“You don't need a PTIN, so you're exempt”",
                  body: (
                    <>
                      This one goes too far the other way. The IRS says a firm&apos;s bookkeeper who gathers and records client
                      information, while the preparer makes the tax decisions, doesn&apos;t need a PTIN. That answers a question
                      about PTINs. It says nothing about the security rule. <Cite s={S.ptinQuestions} />
                    </>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "When one bookkeeper fits all three",
          body: (
            <>
              <Example title="Made-up example: Dana's Books">
                <P>Dana isn&apos;t a real person. She works alone in California and has three kinds of work.</P>
                <List
                  items={[
                    <>
                      <strong className="text-white">She prepares 40 personal tax returns each spring.</strong>{" "}Case 1. She
                      needs a written plan.
                    </>,
                    <>
                      <strong className="text-white">She cleans up books for a local tax office&apos;s clients.</strong>{" "}Case
                      2. The office must have a contract with her that requires safeguards, and her own plan has to cover these files.
                    </>,
                    <>
                      <strong className="text-white">She keeps books and runs payroll for 12 shops.</strong>{" "}Case 3. The
                      federal rule doesn&apos;t clearly reach this work. California&apos;s security law does cover the
                      employees&apos; Social Security numbers, unless one of its exceptions applies.
                    </>,
                  ]}
                />
                <P>
                  Dana uses one laptop, one email account and one cloud drive for everything. She writes one plan that covers all
                  three. Keeping separate rules for the shop files would be more work, and a stolen laptop would expose
                  everything on it anyway.
                </P>
              </Example>
              <P>
                Putting the shop files in the same plan is our suggestion. The tax office&apos;s files are different. Dana is
                covered because of her own returns, so the rule also reaches customer information the tax office gives her.{" "}
                <Cite s={G.safeguardsRule}>314.1(b)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "A short plan for bookkeepers who aren't sure",
          body: (
            <>
              <P>
                We&apos;d write this in case 2 or case 3, even with the legal question open. It helps you answer a tax
                office&apos;s questions, and it gives you a list to work from if a laptop goes missing. Our estimate is two to
                three hours to fill in, not counting the time to fix what you find.
              </P>
              <CopyText title="Short security plan for a bookkeeper" text={SHORT_PLAN} />
              <P>
                Write down only what&apos;s true today, and put the rest under “not in place yet” with a date. Don&apos;t write
                client names or passwords in it. If you&apos;re in case 1, this is too short. Use the{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">tax office example</TextLink>{" "}instead.
              </P>
              <P>
                If you only do three things this week, turn on a second login step for email and bookkeeping software, turn on
                encryption on your laptop, and stop sharing logins with clients. Ask each client to add you as your own user.{" "}
                <TextLink href="/blog/use-client-login-irs-bank-quickbooks">What to ask for with each kind of account</TextLink>.
              </P>
              <P>
                Once a year,{" "}
                <TextLink href="/blog/quickbooks-access-former-clients-and-staff">check whose QuickBooks you can still open</TextLink>.
                If you run payroll, read{" "}
                <TextLink href="/blog/w2-email-scam-payroll-clients">what to do if W-2s go to a fake boss</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "If client information gets out: who you tell",
          body: (
            <>
              <P>
                California has a rule for a business that keeps computer records with personal information it doesn&apos;t own.
                It must tell the owner “immediately following discovery” if the information was, or is reasonably believed to
                have been, taken by someone without permission. <Cite s={G.caBreachLaw}>Civil Code 1798.82(b)</Cite>
              </P>
              <Table
                caption="Who a bookkeeper tells about a breach"
                head={["Your work", "Who you tell first"]}
                body={[
                  [
                    "1. Your own tax clients",
                    <>
                      You&apos;re the tax office, so the notices are yours to make.{" "}
                      <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who to tell, and by when</TextLink>.
                    </>,
                  ],
                  ["2. A tax office's clients", "The tax office, right away, by phone. It works out who else must be told. Follow your contract too."],
                  ["3. Books for a business or household", "The client whose records they are, right away. They may have to notify their own employees or customers."],
                ]}
              />
              <P>
                Who “owns” a record isn&apos;t always obvious, and you may have to notify people yourself. Other states have
                their own laws. Call an attorney and your insurer the same day.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

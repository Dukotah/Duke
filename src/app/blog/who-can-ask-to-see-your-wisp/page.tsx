import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, List, Named, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "who-can-ask-to-see-your-wisp";
export const metadata = guideMetadata(SLUG);

const S = {
  visitManual: { label: "Internal Revenue Manual 4.21.1", href: "https://www.irs.gov/irm/part4/irm_04-021-001r" },
  ftcDemand: { label: "16 CFR 2.7", href: "https://www.ecfr.gov/current/title-16/section-2.7" },
  massNotice: {
    label: "Massachusetts General Laws, chapter 93H, section 3",
    href: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter93H/Section3",
  },
  taxInfo: { label: "26 CFR 301.7216-1", href: "https://www.ecfr.gov/current/title-26/section-301.7216-1" },
  volunteerSites: { label: "IRS Publication 4299", href: "https://www.irs.gov/pub/irs-pdf/p4299.pdf" },
  soc2: {
    label: "the AICPA's page on its SOC 2 guide",
    href: "https://www.aicpa-cima.com/cpe-learning/publication/soc-2-reporting-on-an-examination-of-controls-at-a-service-organization-relevant-to-security-availability-processing-integrity-confidentiality-or-privacy",
  },
} as const satisfies Record<string, Source>;

const SUMMARY = `How we protect client information
[Sample Solo Tax]
[December 18, 2026]

[Sample Solo Tax] is a one-person office that prepares tax returns. We have a written information security plan. It was last updated on [December 14, 2026], and we will review it at least once a year.

Who is in charge: [Dana Sample, the owner].

Who can see client information: [In our office, only the owner. Clients can see their own papers in the portal. The companies that run our tax software, portal and email hold some of it for us.]

Logins: [Every login that reaches client information needs a password and a second step.]

Encryption: [The laptop we work on and our backup drive are encrypted.]

Sending papers: [We exchange tax papers through a client portal, by mail or in person. We don't send tax papers by ordinary email or text.]

Backups: [We back up client files every week to a drive that is unplugged afterward.]

Outside companies: [We checked the companies that hold client information in December 2026, and will check them again every year.]

Training: [The owner last did security training on December 13, 2026.]

Old files: [We keep files for a set time, then shred the paper and wipe or destroy the drives.]

If something goes wrong: [We have a written call list and will send the notices the law requires.]

Still being finished: [Retiring one older device that we haven't confirmed is encrypted, testing a backup, and getting a written security promise from one company. All are due by January 29, 2027.]

This page describes our office on the date above. We keep the full plan private because its details could help someone break in.

Questions: [Dana Sample, office phone number]`;

const COVER_LINE = `This plan is available to everyone who works here. Clients and others may ask for our one-page summary. [Dana Sample] decides whether anyone outside the office may see more, and writes down what was shared, with whom and when.`;

const SOC_REPLY = `Hello [name],

Thank you for checking how we protect your information.

We don't have a SOC 2 report. [We are a one-person tax office, and we haven't hired a CPA firm to do that examination.]

Here is what I can send you now:
A one-page summary of our written security plan, attached.
Written answers to your security questions. Please send me your form.
The date our plan was last reviewed, and the name of the person in charge of it.

If you need to see more, I can go through parts of the plan with you on a call. I don't email the full plan, because it lists our equipment and the items we are still working on.

If your policy requires a SOC 2 report from every company, could you ask whether there is an exception or another form for small offices? If there isn't, please tell me by [date] so we can both plan.

[Your name]
[Office name and phone number]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Anyone can ask, but few can insist. For a client, bank or business customer, a one-page summary and honest answers
          are usually a better first step than the whole plan. If an IRS e-file monitor visits, have the full plan ready to show.
        </>
      }
      lead={
        <>
          For small tax offices that have been asked for their written security plan, a security questionnaire or a SOC 2
          report. There&apos;s a finished summary to copy, ten sample answers and a reply for when you have no SOC 2 report.
        </>
      }
      sources={[
        G.safeguardsRule,
        G.safeguardsWho,
        G.ftcParts,
        G.ftcExempt,
        G.irsTemplate,
        S.visitManual,
        G.irs3112,
        G.formW12,
        S.ftcDemand,
        S.massNotice,
        S.taxInfo,
        G.taxConsent,
        S.volunteerSites,
        S.soc2,
      ]}
      read="December 27, 2026"
      related={[
        "irs-visit-tax-office-security-plan",
        "wisp-example-one-person-tax-office",
        "soc-2-report-for-tax-software",
        "is-my-wisp-good-enough",
      ]}
      next={{ title: "Know your honest answers before someone asks" }}
      sections={[
        {
          title: "Who asks, and what to give them",
          body: (
            <>
              <P>
                The FTC Safeguards Rule is the federal rule that makes tax preparers have{" "}
                <TextLink href="/blog/what-is-a-wisp">a written security plan, or WISP</TextLink>. Nothing in it gives clients,
                banks or insurers a right to see yours. <Cite s={G.safeguardsRule} /> A contract, an insurance policy or a
                state law might, so read what you signed. The last column is our suggestion.
              </P>
              <Table
                caption="Who may ask for your security plan and what to give them"
                head={["Who asks", "What stands behind it", "What to give"]}
                body={[
                  [
                    "A client who files a personal return",
                    <>
                      No right in the FTC rule. But if you used the IRS sample plan, check its cover. It may promise clients
                      a look. <TextLink href="#check-the-cover-of-your-own-plan">See below</TextLink>.
                    </>,
                    "The one-page summary, and a call if they have questions.",
                  ],
                  [
                    "A business customer",
                    "Its own policy, or your contract with it.",
                    "The summary and a filled-in questionnaire. Go through more on a call if the contract calls for it.",
                  ],
                  [
                    "Another tax or accounting firm you do work for",
                    <>
                      If the FTC rule covers that firm and you handle its clients&apos; information, the firm has to choose you with
                      care, put security in your contract and check on you from time to time. <Cite s={[G.ftcParts, G.safeguardsWho]}>314.4(f)</Cite>
                    </>,
                    "The summary, the questionnaire and proof of the main items. Expect to be asked again.",
                  ],
                  [
                    "A bank or lender",
                    "Its own policy, or the agreement for your account or loan.",
                    "Ask which document requires it. Then send the summary and answer its form.",
                  ],
                  [
                    "Your insurer or broker",
                    "The application, and the policy you signed.",
                    "Exact answers to the form. If a question isn't clear, ask the broker in writing what it means before you sign.",
                  ],
                  [
                    "An IRS e-file monitor at your office",
                    <>
                      The IRS can observe “office and security procedures” at a visit. The visit manual says, “Is there a security plan? If
                      yes, review the security plan.” <Cite s={[G.irs3112, S.visitManual]} />
                    </>,
                    <>
                      Check the person&apos;s ID, then show the full plan.{" "}
                      <TextLink href="/blog/irs-visit-tax-office-security-plan">How to get ready for a visit</TextLink>.
                    </>,
                  ],
                  [
                    "The FTC",
                    <>
                      In an investigation, it can use a subpoena or a “civil investigative demand” to make a business hand over
                      documents. <Cite s={S.ftcDemand} />
                    </>,
                    "Call an attorney the same day. Keep every version of the plan, and don't change or delete any records until you have their advice.",
                  ],
                  [
                    "A state, after a breach",
                    <>
                      It depends on the state. In Massachusetts, a breach notice to the state must say “whether the person or agency maintains
                      a written information security program.” <Cite s={S.massNotice} />
                    </>,
                    "What that state's law asks for. Have an attorney help with the notice.",
                  ],
                  [
                    "Your own staff",
                    <>
                      The IRS encourages “making your WISP available to employees for training purposes.”{" "}
                      <Cite s={G.irsTemplate}>Publication 5708, page 3</Cite>
                    </>,
                    "The plan itself. It shouldn't have passwords or client names in it.",
                  ],
                ]}
              />
              <P>
                Someone could also pretend to be one of these people to learn how your office works. If a request arrives by
                email or phone, call back on a number you already have or one from the organization&apos;s own website.
              </P>
            </>
          ),
        },
        {
          title: "Check the cover of your own plan",
          body: (
            <>
              <P>
                The IRS sample plan has two lines about sharing on its cover. One says the plan “is for general distribution and is
                available to all employees.” The other says, “This Document is available to Clients by request and with consent
                of the Firm&apos;s Data Security Coordinator.” That coordinator is the person in charge of the plan, which may be
                you. <Cite s={G.irsTemplate}>Publication 5708, page 5</Cite>
              </P>
              <P>
                If you kept those lines, your plan says clients may ask for it and you decide. The words “general distribution”
                could also be read to mean anyone may have it. If you&apos;d rather hand out a summary, you could replace both lines with this:
              </P>
              <CopyText title="Cover wording for your plan" text={COVER_LINE} />
            </>
          ),
        },
        {
          title: "A finished one-page summary",
          body: (
            <>
              <P>
                This is for a made-up one-person office, the same one as in{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">our filled-in plan</TextLink>. The owner, Dana
                Sample, is invented too. Change everything in brackets, and take out any line that isn&apos;t true of your office.
              </P>
              <CopyText title="Security summary" text={SUMMARY} />
              <P>
                The encryption line says “the laptop we work on,” because Dana doesn&apos;t know whether her old one is encrypted. She
                says so near the end of the page. If she wrote “all our devices are encrypted,” that could be false. Watch for “all,” “always” and “never” in your own
                version.
              </P>
              <P>
                Send it as a PDF with the date on it. Update it whenever the plan changes, and keep a note of who got which version.
              </P>
            </>
          ),
        },
        {
          title: "What to hold back",
          body: (
            <>
              <P>Leave these out of anything you send outside the office, unless an attorney tells you a demand requires it.</P>
              <List
                items={[
                  <>
                    <strong className="text-white">Your device list.</strong>{" "}
                    Models, serial numbers and where each one is kept. “Two encrypted laptops” is enough.
                  </>,
                  <>
                    <strong className="text-white">Anything about getting in.</strong>{" "}
                    Usernames, passwords, recovery keys, door and alarm codes, and where spare keys are. Passwords and keys
                    don&apos;t belong in the plan either.
                  </>,
                  <>
                    <strong className="text-white">Details of weak spots.</strong>{" "}
                    Your risk assessment, test results and full to-do list. You can say that something isn&apos;t finished and
                    when it will be. You don&apos;t need to say which cabinet the old laptop is in.
                  </>,
                  <>
                    <strong className="text-white">Names of the companies you use.</strong>{" "}
                    A scammer can use them to write a believable fake email. If a customer needs the list, find out why and who
                    will see it.
                  </>,
                  <>
                    <strong className="text-white">Client names.</strong>{" "}
                    Some forms ask for a list of clients as references. Under federal tax privacy rules, even the name a client
                    gave you for a tax return is protected. Unless an exception applies, you need the client&apos;s written consent before you share
                    it. <Cite s={[S.taxInfo, G.taxConsent]} />
                  </>,
                ]}
              />
              <P>
                If someone has a good reason to see more, show it on a video call or in your office, and don&apos;t send a copy. If
                a customer insists on a copy, ask an attorney about a confidentiality agreement first.
              </P>
            </>
          ),
        },
        {
          title: "Ten questionnaire answers, including “not yet”",
          body: (
            <>
              <P>
                These are common kinds of questions, in our words. The answers are for Dana&apos;s made-up office on December
                18, 2026. The last column is what she keeps in case someone asks for proof.
              </P>
              <Table
                caption="Ten sample security questionnaire answers for a made-up one-person tax office"
                head={["Question", "Dana's answer", "What she keeps"]}
                body={[
                  [
                    "1. Do you have a written security plan?",
                    "Yes. It was written on December 14, 2026, and will be reviewed at least once a year.",
                    "The signed plan",
                  ],
                  [
                    "2. Who is responsible for security?",
                    "Dana Sample, the owner. There are no other staff.",
                    "The page of the plan that names her",
                  ],
                  [
                    "3. Do you use multi-factor login?",
                    "Yes. Every login that reaches client information needs a password and a second step.",
                    "A dated list of the logins she checked",
                  ],
                  [
                    "4. Is client information encrypted?",
                    "Partly. The work laptop and backup drive are encrypted. One older device hasn't been confirmed. It is turned off and locked up, and will be wiped and destroyed by January 8, 2027.",
                    "A dated note of each check, and later the disposal record",
                  ],
                  [
                    "5. Do you back up your files and test the backups?",
                    "Partly. Files are backed up every week to an encrypted drive. A test has not been done yet. It is due by January 29, 2027.",
                    "The backup dates, and later the test result",
                  ],
                  [
                    "6. Do staff get security training?",
                    "There are no staff. The owner last did training on December 13, 2026. Anyone who helps later will be trained before getting a login.",
                    "The date and topics",
                  ],
                  [
                    "7. Do your vendors promise in writing to protect client information?",
                    "Not all of them yet. Three companies hold client information. Two promise it in their terms. I asked the third on December 14. If it won't, I will move to another company. Due by January 15, 2027.",
                    "The terms, the date she checked and her email to the third company",
                  ],
                  [
                    "8. Did an outside company do a penetration test in the past year?",
                    "No, and none is planned. We hold information on about 640 people. The FTC rule's penetration test paragraph doesn't apply to offices with fewer than 5,000. I will check our main protections every month, starting January 4, 2027.",
                    <>
                      Her count of clients, and the monthly check notes. <Cite s={[G.ftcParts, G.ftcExempt]}>314.4(d)(2) and 314.6</Cite>
                    </>,
                  ],
                  [
                    "9. Do you have a plan for a security incident?",
                    "Yes. A written page has the first steps, who to call and the legal deadlines. We will send affected people the notices the law requires.",
                    "The printed page",
                  ],
                  [
                    "10. Have you had a data breach in the past three years?",
                    "Not that I know of.",
                    "Any incident notes. If she'd had one, she would ask an attorney how to answer",
                  ],
                ]}
              />
              <P>
                A useful “not yet” has three parts: what&apos;s missing, what protects clients until then, and a date. Put the
                date on your calendar, because the customer may ask again.
              </P>
              <Named
                items={[
                  {
                    name: "The form only allows yes or no",
                    body: "If “yes” is only partly true, choose “no” and explain in the comment box or a separate note. Don't choose “yes” because you plan to do it soon.",
                  },
                  {
                    name: "The question doesn't fit your office",
                    body: "Write “doesn't apply” and give the reason. For example: “We have no server. Our files are on one laptop and in a client portal.”",
                  },
                  {
                    name: "You don't understand the question",
                    body: "Ask the sender what they mean, and keep the reply. A guess can turn into a promise you didn't mean to make.",
                  },
                  {
                    name: "The form ends with a promise",
                    body: "Look for lines about keeping these protections in place, reporting a breach within a set number of hours, or letting them inspect your office. Those may become contract terms. Ask an attorney before you sign.",
                  },
                ]}
              />
              <P>
                For question 8, <TextLink href="/blog/penetration-test-small-tax-office">our testing guide</TextLink>{" "}
                explains who has to have a penetration test. Save each form you send. Next time, start from your last answers and check that every one is still true.
              </P>
            </>
          ),
        },
        {
          title: "They want a SOC 2 report and you're one person",
          body: (
            <>
              <P>
                In a SOC 2 examination, a CPA examines and reports on how a company that does work for others protects its
                systems. Customers ask for the report to judge the risk of using that company. <Cite s={S.soc2} />
              </P>
              <P>
                The FTC rule doesn&apos;t mention SOC 2, so not having a report doesn&apos;t break that rule.{" "}
                <Cite s={G.safeguardsRule} /> A customer can still make it a condition of working with you. Ask
                whether they&apos;ll take something else. This is a reply you can use:
              </P>
              <CopyText title="Reply when you have no SOC 2 report" text={SOC_REPLY} />
              <P>
                Your tax software or portal company may have its own report. That report is about their systems. It doesn&apos;t cover
                your laptop, your logins or your office, so don&apos;t offer it as yours. Check its terms before you pass it on.
              </P>
              <P>
                If the customer won&apos;t accept anything else, ask a CPA firm that does these examinations for a quote. Then
                decide whether the work is worth it. To check on your own software company, see{" "}
                <TextLink href="/blog/soc-2-report-for-tax-software">our SOC 2 guide</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Do you have to file the plan with the IRS?",
          body: (
            <>
              <P>
                Nothing we read asks a paid tax office to send its plan to the IRS or the FTC as a routine step. The FTC rule has
                no step for filing it. <Cite s={G.safeguardsRule} /> The PTIN form has you confirm that you know a written plan is
                required, and it doesn&apos;t ask you to attach yours. <Cite s={G.formW12}>Form W-12, line 11</Cite>
              </P>
              <P>
                Free tax sites in the IRS&apos;s volunteer programs, VITA and TCE, are different. Every site must send the IRS
                a security plan each year, except some remote sites where people prepare their own returns. <Cite s={S.volunteerSites}>Publication 4299, pages 10 and 11</Cite>
              </P>
              <P>
                Be careful with any email that says you must upload your plan to keep your PTIN or EFIN. Don&apos;t use its link or
                its phone number. Go to irs.gov yourself, or call a number you find there.
              </P>
            </>
          ),
        },
        {
          title: "What isn't settled",
          body: (
            <List
              items={[
                <>
                  Whether an e-file monitor can take a copy away. The IRS manual says to “review” the plan and doesn&apos;t
                  mention a copy. <Cite s={S.visitManual}>Section 4.21.1.20</Cite>
                </>,
                <>
                  How much detail one firm must get from another before hiring it. The FTC rule says “reasonable steps” and
                  doesn&apos;t list any documents. <Cite s={G.ftcParts}>314.4(f)(1)</Cite>
                </>,
                <>
                  What your state, license or contract adds. We didn&apos;t check every state. Ask an attorney if a request cites
                  a law you don&apos;t know, or if it comes after a breach. <Src s={G.ftcParts}>The FTC&apos;s list of duties</Src>{" "}
                  is only the federal part.
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}

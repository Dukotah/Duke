import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Named, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "irs-visit-tax-office-security-plan";
export const metadata = guideMetadata(SLUG);

const S = {
  visitManual: { label: "Internal Revenue Manual 4.21.1", href: "https://www.irs.gov/irm/part4/irm_04-021-001r" },
  reallyIrs: {
    label: "the IRS page on checking who is at your door",
    href: "https://www.irs.gov/help/how-to-know-if-its-really-the-irs",
  },
} as const satisfies Record<string, Source>;

const WALK_THROUGH = `OFFICE SECURITY WALK-THROUGH
Our office's own worksheet, based on IRS e-file visit questions. Not an IRS form.
Don't write passwords, client names or full ID numbers on this sheet.

Office: [name]
Date: [date]
Walked by: [name]

STAND WHERE A CLIENT STANDS
1. Can I see or read any other client's papers or screen?  Yes / No
   Where: [desk, printer, counter, trash]
2. Is an EFIN or PTIN posted where people can see it?  Yes / No
   Where: [place]

WHO CAN GET IN
3. Who can sign in to each computer? [names]
4. Who can open client files, on paper and on screen? [names]
5. Who has an office key, door code or alarm code? [names]
6. Does anyone on these lists no longer work here, or not need it?  Yes / No
   Who: [names]

END OF THE DAY
7. Are all client records locked up at closing?  Yes / No
   Who checks: [name]

EFIN, WEBSITE AND STAFF
8. How many EFINs do we use? [number]   If more than one, why? [answer]
9. How do we protect our EFIN, PTINs and passwords? [method only]
10. Do clients send us information through a website or portal?  Yes / No
    Address: [address]   Listed on our IRS e-file application?  Yes / No
11. What training did staff get, and when? [topic and date]

THE PLAN
12. Do we have a written security plan?  Yes / No
    Where it is kept: [place]   Last updated: [date]
13. Does the plan match answers 1 to 11?  Yes / No
    What doesn't match: [list]

TO FIX
[What]  |  [Who]  |  [By when]  |  [Date done]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          It may. The IRS manual for e-file visits lists this question: “Is there a security plan? If yes, review the
          security plan.” Have a written plan that matches how your office works, and know where it is.
        </>
      }
      lead={
        <>
          For small tax offices that e-file. Below are the security questions from the IRS&apos;s own manual, and a one-page
          walk-through you can do before anyone visits.
        </>
      }
      sources={[
        S.visitManual,
        G.irs3112,
        G.irs1345,
        S.reallyIrs,
        G.ftcWritten,
        G.safeguardsWho,
        G.ftcParts,
        G.taxExceptions,
      ]}
      read="December 27, 2026"
      related={[
        "who-can-ask-to-see-your-wisp",
        "wisp-log-and-records-to-keep",
        "register-tax-website-with-irs",
        "paper-tax-files-security",
      ]}
      next={{ title: "Check your plan against how your office works" }}
      sections={[
        {
          title: "What the manual says about the plan",
          body: (
            <>
              <P>
                The IRS visits some of the offices that e-file returns, to check that they follow the e-file rules. It
                lists “Observing office and security procedures” as one part of that work. <Cite s={G.irs3112}>Publication 3112, page 19</Cite>
              </P>
              <P>
                The IRS employee who visits is called a monitor. The monitor&apos;s manual has a list of things to look at, and
                the security plan is the last question under “Security.” <Cite s={S.visitManual}>Section 4.21.1.20</Cite>
              </P>
              <P>
                That doesn&apos;t mean every visitor will ask. The manual says these techniques “may be used.” It also has a
                12-page check sheet for the interview, and the text of that sheet posted online has no question about a
                security plan. It does ask about files, computers, keys and locking up.{" "}
                <Cite s={S.visitManual}>Exhibit 4.21.1-8</Cite>
              </P>
              <P>
                You need the plan with or without a visit. The FTC Safeguards Rule requires a written one, and it covers
                businesses that prepare tax returns. <Cite s={[G.ftcWritten, G.safeguardsWho]} />{" "}
                <TextLink href="/blog/what-is-a-wisp">What the plan is, and what goes in it</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Who gets visited, and whether they call first",
          body: (
            <>
              <P>
                The manual describes four kinds of visit, in this order of priority.{" "}
                <Cite s={S.visitManual}>Sections 4.21.1.8 to 4.21.1.15</Cite>
              </P>
              <Table
                caption="The four kinds of IRS e-file visit"
                head={["Kind", "Why your office", "Appointment?"]}
                body={[
                  [
                    "Referral",
                    "Someone complained or passed on information. It can be a client, another preparer or another part of the IRS.",
                    "Probably not. The manual recommends arriving unannounced.",
                  ],
                  [
                    "Follow-up",
                    "An earlier visit found a problem, and the IRS wants to see that it was fixed.",
                    "Probably not. The manual recommends arriving unannounced.",
                  ],
                  [
                    "Targeted",
                    "The office met the IRS's risk criteria. The manual says to pick those with the highest reject rates. Part of the criteria is blacked out.",
                    "Should be by appointment.",
                  ],
                  [
                    "Random",
                    "The office came up in a sample of active e-file offices. These are chosen last, to meet the area's visit goal.",
                    "Should be by appointment.",
                  ],
                ]}
              />
              <P>
                For an appointment, the manual suggests a phone call and then a letter that confirms the time and lists the
                records to have ready. The manual says most of the time spent coordinating these visits falls between October
                and the end of filing season in April. <Cite s={S.visitManual}>Section 4.21.1.31</Cite>
              </P>
              <H>Check who is at the door</H>
              <P>
                Someone could pretend to be from the IRS to get at your files. Ask for ID before you show
                anything. The IRS says its revenue agents carry two: an IRS ID called a pocket commission, and a federal photo
                ID called an HSPD-12 card. You may ask to see both. If the person doesn&apos;t show them, or you aren&apos;t
                sure, the IRS says to call 1-800-829-1040. <Cite s={S.reallyIrs} />
              </P>
              <P>
                The IRS page says only four types of employees may visit a business, and revenue agents are one. The visit
                manual is written for some other IRS staff too. If your visitor says they have a different job, call that
                number before you go further.
              </P>
              <P>
                The manual also tells the monitor to ask for your photo ID, so have it with you.
              </P>
            </>
          ),
        },
        {
          title: "The IRS security questions, and what to check",
          body: (
            <>
              <P>
                The left column comes from the manual&apos;s security list and check sheet.{" "}
                <Cite s={S.visitManual}>Section 4.21.1.20 and check sheet questions 17, 20, 21, 27 and 40 to 45</Cite>{" "}
                The right column is our suggestion for a small office.
              </P>
              <Table
                caption="IRS security questions and what to check in your office"
                head={["What the IRS looks at or asks", "What to check in your office"]}
                body={[
                  [
                    "Tax returns “lying around where the returns might be in view of other taxpayers”",
                    "Sit in the client chair, then stand at the counter. Look at desks, the printer, the outgoing pile and every screen. Move or turn anything you can read.",
                  ],
                  [
                    "EFIN or PTIN numbers “posted in large numbers”",
                    "Look at walls, windows, desks and the edges of screens. Take down any sign or sticky note that shows one of these numbers.",
                  ],
                  [
                    "“Is more than one EFIN used by the preparer?”",
                    "Count your EFINs. If you use more than one, be ready to say why.",
                  ],
                  [
                    "“Who has access to the computer?”",
                    "List every person who can sign in. Give each person their own login, and turn off logins for people who left.",
                  ],
                  [
                    "“Who has access to the taxpayer files?”",
                    "Cover paper and electronic files. Include cleaners, the landlord and your IT person if they can reach them.",
                  ],
                  [
                    "“Are the taxpayer records locked and secured at the end of each day?”",
                    "Name one person who checks at closing. If the answer is no, the check sheet tells the monitor to recommend locking them “because of identity theft.”",
                  ],
                  [
                    "“Who has access to the office keys?”",
                    "Count the keys and list who has each one. Do the same for door and alarm codes.",
                  ],
                  [
                    "How you keep your EFIN, PTIN and passwords safe",
                    "Be ready to say where they are kept and who can see them.",
                  ],
                  [
                    "Whether you use a website for clients' personal information, and whether its address is on your e-file application",
                    <>
                      Sign in to IRS e-Services and look.{" "}
                      <TextLink href="/blog/register-tax-website-with-irs">Which websites and portals to list</TextLink>.
                    </>,
                  ],
                  [
                    "“What type and amount of training” you give employees",
                    "This is a general staff question, and it doesn't mention security. Your record of security training can be part of the answer.",
                  ],
                  [
                    "“Is there a security plan?”",
                    "Open it and read it. Check that the names, computers and software in it are the ones you use now.",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "A one-page walk-through to copy",
          body: (
            <>
              <P>
                Do this once at the end of a normal working day, before you tidy up. Our estimate is under an hour for a small
                office. This is our worksheet, built from the questions above. It isn&apos;t an IRS form.
              </P>
              <CopyText title="Office walk-through" text={WALK_THROUGH} />
              <P>
                Question 13 matters most to us. If the plan says files are locked each night and your answer to question 7 is
                no, either start locking them or correct the plan.
              </P>
              <Example title="A made-up office: two preparers and a front desk">
                <P>This office is invented. These are the answers that needed work.</P>
                <List
                  items={[
                    "Question 1: Yes. Finished returns wait in a tray on the front counter, with names showing. Fix: move the tray to a locked cabinet behind the desk. Owner, today.",
                    "Question 5: Four keys were cut, and three can be found. Last year's seasonal preparer never returned hers. Fix: change the lock and start a key list. Owner, by Friday.",
                    "Question 10: Yes, clients upload to a portal. Nobody knows if it's on the e-file application. Fix: sign in to e-Services and check. Owner, tomorrow.",
                    "Question 13: No. The plan still lists a computer the office got rid of in the summer. Fix: update the equipment list and the date on the plan. Office manager, by Friday.",
                  ]}
                />
                <P>
                  The office writes the date beside each fix when it&apos;s done, and keeps the sheet with its plan.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "What to have in one folder",
          body: (
            <>
              <P>
                Security is a small part of a visit. The monitor also looks at signature forms, a sample of returns, fees and
                advertising. This list covers the main things the manual says to ask for or check, plus your security papers. Keep the folder locked
                up, and don&apos;t copy client files into it. A note saying where they are is enough.
              </P>
              <Checklist
                items={[
                  { item: "Your written security plan, with the date it was last updated", cite: "4.21.1.20", href: S.visitManual.href },
                  { item: "Your finished walk-through sheet and staff training dates (our suggestion)" },
                  { item: "A printout of your IRS e-file application, checked against your current address, phone, owners and website", cite: "4.21.1.20", href: S.visitManual.href },
                  { item: "Names and PTINs of everyone who prepares returns", cite: "Exhibit 4.21.1-18", href: S.visitManual.href },
                  { item: "A note saying where signed Forms 8879 are kept, and how to pull one up", cite: "Publication 1345", href: G.irs1345.href },
                  { item: "Any Forms 8453, the cover sheet for papers sent to the IRS after e-filing, or a note saying where they are", cite: "Exhibit 4.21.1-18", href: S.visitManual.href },
                  { item: "How to print the acknowledgment list from your tax software, which shows the returns the IRS accepted and rejected", cite: "4.21.1.20", href: S.visitManual.href },
                  { item: "A note saying where copies of W-2, W-2G and 1099-R forms are kept", cite: "Publication 1345", href: G.irs1345.href },
                  { item: "Your earned income credit checklists, worksheets and client questionnaires, or where to find them", cite: "Exhibit 4.21.1-18", href: S.visitManual.href },
                  { item: "Your fee schedule", cite: "Exhibit 4.21.1-18", href: S.visitManual.href },
                  { item: "Copies of your ads and flyers, and your website address", cite: "Exhibit 4.21.1-18", href: S.visitManual.href },
                ]}
              />
              <P>
                If your e-file application is out of date, fix it now. The IRS requires updates within 30 days of a change, or three business days for a website you registered.{" "}
                <Cite s={G.irs3112}>Publication 3112, pages 12 and 14</Cite>
              </P>
              <P>
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How long to keep each of these records</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "On the day",
          body: (
            <>
              <Named
                items={[
                  {
                    name: "Who should talk to the monitor",
                    body: (
                      <>
                        Someone named on your e-file application, such as the owner. The manual says to interview only a
                        person listed there. <Cite s={S.visitManual}>Section 4.21.1.16</Cite> It also suggests asking employees who
                        owns the business, so they may get a question too.{" "}
                        <Cite s={S.visitManual}>Section 4.21.1.20</Cite> Tell your front desk now who to call
                        if a visitor comes while you&apos;re out.
                      </>
                    ),
                  },
                  {
                    name: "Whether you may show client files",
                    body: (
                      <>
                        The federal tax privacy rule allows a preparer to give tax return information to “an officer or
                        employee of the IRS” without the client&apos;s consent. Check the visitor&apos;s ID first.{" "}
                        <Cite s={G.taxExceptions}>26 CFR 301.7216-2(b)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "If you don't know an answer",
                    body: "Say so, and offer to look it up. Don't guess, and don't describe a safeguard you haven't set up.",
                  },
                  {
                    name: "If you'd rather not take part",
                    body: (
                      <>
                        E-file offices have to cooperate with IRS monitoring. The manual says a refusal “may result in
                        immediate suspension” from e-file. If you have a concern about a visit, call a tax attorney.{" "}
                        <Cite s={[S.visitManual, G.irs3112]} />
                      </>
                    ),
                  },
                  {
                    name: "Before the monitor leaves",
                    body: (
                      <>
                        You should get a copy of a “Summary of Findings,” even if nothing was wrong. The manual says it should
                        show each item reviewed, and that the monitor should explain what to fix.{" "}
                        <Cite s={S.visitManual}>Section 4.21.1.21</Cite>
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "What if the answer is no",
          body: (
            <>
              <P>
                The manual doesn&apos;t say what happens if you have no security plan. It says what to do on a yes, and nothing
                about a no.
              </P>
              <P>
                For broken e-file rules in general, it describes a written warning for minor problems, then a written reprimand,
                suspension or expulsion from e-file, depending on how serious the problem is. In the most serious cases the IRS can
                suspend an office right away. An office that gets a letter proposing one of these steps can ask for a review,
                in writing, within 30 calendar days of the date on the letter.{" "}
                <Cite s={S.visitManual}>Sections 4.21.1.23 to 4.21.1.27</Cite>{" "}
                If your e-filing is turned off after a visit, see{" "}
                <TextLink href="/blog/efin-dropped-or-inactive">what each EFIN status means</TextLink>.
              </P>
              <P>
                The written plan is an FTC requirement. The IRS&apos;s e-file handbook says failing to create one and put it
                in place “may result in a FTC investigation.” <Cite s={G.irs1345}>Publication 1345, page 3</Cite> We found
                nothing that says how often a missing plan at an IRS visit leads to that.
              </P>
              <P>
                The e-file rules also ask for security. They say e-file offices “must have security systems in place to prevent
                unauthorized access.” <Cite s={G.irs3112}>Publication 3112, page 14</Cite> The sources we read don&apos;t say
                whether a missing written plan, by itself, breaks an e-file rule. If the IRS raises it with you, ask a tax
                attorney.
              </P>
              <P>
                If you have no plan and a visit is booked, start one now and put the real date on it. Never backdate it. If the
                visitor asks, say what is done and what isn&apos;t.
              </P>
            </>
          ),
        },
        {
          title: "What we don't know",
          body: (
            <>
              <List
                items={[
                  "How many offices get a visit. The manual says the IRS sets a number for each area every year, but gives no figure. We found no current count from the IRS.",
                  "How often monitors ask about the plan, or how closely they read it.",
                  "Whether you must hand over a copy. The manual says to “review” the plan. It doesn't say to take it away.",
                ]}
              />
              <P>
                Parts of the manual are old. The current version is dated August 20, 2025, but the section with the security
                questions still carries the date August 12, 2011. The IRS described the 2025 changes as mostly new internal
                control sections, an updated office name and minor edits. The security list says nothing about a second login step
                or encryption, which the FTC rule covers. <Cite s={[S.visitManual, G.ftcParts]} />
              </P>
              <P>
                This page is only about e-file visits. An audit of a client&apos;s return, or a visit about tax your office owes,
                is a different matter with its own rules. Read the full visit manual at{" "}
                <Src s={S.visitManual} />.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

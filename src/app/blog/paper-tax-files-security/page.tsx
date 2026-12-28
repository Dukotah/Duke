import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "paper-tax-files-security";
export const metadata = guideMetadata(SLUG);

const S = {
  efileRule: { label: "26 CFR 301.6011-7", href: "https://www.ecfr.gov/current/title-26/section-301.6011-7" },
  form8948: { label: "Form 8948", href: "https://www.irs.gov/pub/irs-pdf/f8948.pdf" },
  form8944: { label: "Form 8944", href: "https://www.irs.gov/pub/irs-pdf/f8944.pdf" },
  waivers: { label: "Rev. Proc. 2011-25", href: "https://www.irs.gov/pub/irs-drop/rp-11-25.pdf" },
  visits: { label: "Internal Revenue Manual 4.21.1", href: "https://www.irs.gov/irm/part4/irm_04-021-001r" },
} as const satisfies Record<string, Source>;

const KEY_LIST = `KEY LIST

Office: [name]
Last checked: [date], by [name]

One line for each key, door code, alarm code or combination:
What it opens: [front door, file cabinet, storage unit]
Key number or label: [number. Don't write the code or combination here]
Who has it: [name]
Why they need it: [reason]
Given out: [date]
Returned, or code changed: [date]

Spare keys are kept: [locked place]
Keys held by people outside the office: [landlord, cleaner, or none]

END-OF-DAY CHECK

[ ] Desks, counter, and in and out trays are clear of client papers
[ ] Printer, copier, scanner and fax trays are empty
[ ] Today's mail is opened and filed, or locked up
[ ] Papers waiting to be shredded are locked up
[ ] Every file on the file-out sheet is back, or we know who has it
[ ] File cabinets are locked, and we pulled each drawer to check
[ ] Keys are put away, and none are left in a lock
[ ] Windows and doors are locked, and the alarm is on if we have one

Date: [date]   Done by: [initials]   Anything wrong: [note, or none]

FILE-OUT SHEET

Client number: [number, not a name]
Taken by: [name]
Out: [date and time]
Reason or place: [desk, scanning, client meeting]
Back: [date and time]`;

const PLAN_TEXT = `Paper records

We keep client information on paper as well as on [computers, phones, email, or "no computer"]. This plan covers both.

Where it is. Client papers are kept in [cabinets and rooms] and [storage unit or records company]. They pass through [front counter, desks, mail, copier]. [Name] updates this list when a place is added or emptied.

Who can get to it. Only [names or jobs] may open client files, and only for the work they are doing. The key list shows who holds each key and code. [Name] checks it every [three months] and on the day anyone leaves.

How it is protected. Client papers are locked up when nobody is using them. The person who closes the office does the end-of-day check. Visitors, cleaners and repair people are not left alone with unlocked files.

Encryption. Paper cannot be encrypted. [Name of Qualified Individual] has reviewed and approved these protections in its place: [locked cabinets, locked room, key list, end-of-day check]. Approved on [date].

Watching for misuse. We use [file-out sheet, door code record, alarm record or camera] to see who has used the files. [Name] looks at it every [month] and writes down anything unusual.

Mail and travel. Original papers go out by [method with tracking]. Papers leave the office only when needed. We take only the pages we need, never leave them unattended in a car, and return them the same day when we can.

Disposal. We keep client papers for the time in our records schedule. After that we destroy them by [a shredder that makes pieces of 1 mm x 5 mm or smaller, or a shredding company under a written agreement]. Until then they stay in a locked bin.

Testing. Every [three months], [name] tries each lock, checks the key list against the real keys, and picks five client files to see that they are where they should be.

If papers are lost or stolen. Tell [name] at once. [Name] writes down what is missing and whose information was in it, then follows our steps for a data breach.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Yes. The FTC Safeguards Rule covers client records on paper, and it has no exception for preparers who don&apos;t
          e-file. You still need a written security plan. If you aren&apos;t an IRS e-file provider, the IRS security rules for
          those providers drop away. Some computer rules in the FTC rule don&apos;t apply to paper.
        </>
      }
      lead={
        <>
          For preparers who mail returns, work by hand, or have full file cabinets beside a computer. You can copy the key
          list, end-of-day check and plan wording below.
        </>
      }
      sources={[
        G.safeguardsWho,
        G.ftcParts,
        G.ftcWritten,
        G.ftcExempt,
        G.ftcRulemaking,
        S.efileRule,
        S.form8948,
        S.form8944,
        S.waivers,
        G.irs1345,
        G.irs3112,
        G.irs4557,
        G.irsTemplate,
        G.formW12,
        S.visits,
      ]}
      read="December 27 and 28, 2026"
      related={[
        "shred-client-files-and-wipe-computers",
        "how-long-tax-preparers-keep-client-files",
        "home-based-tax-preparer-wisp",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "See what your plan needs besides locks" }}
      sections={[
        {
          title: "What the rule says about paper",
          body: (
            <>
              <P>
                The rule protects “customer information.” It defines that as any record with a customer&apos;s private details,
                “whether in paper, electronic, or other form, that is handled or maintained by or on behalf of you.”{" "}
                <Cite s={G.safeguardsWho}>16 CFR 314.2(d)</Cite>
              </P>
              <P>
                So a folder of W-2s counts, and so do handwritten notes, a mailed return and a box in storage. “On behalf of
                you” brings in files that another company stores for you.
              </P>
              <P>
                The same rule covers an accountant or tax service “in the business of completing income tax returns.” That
                describes preparing returns. It doesn&apos;t mention how they get to the IRS.{" "}
                <Cite s={G.safeguardsWho}>314.2(h)(2)(viii)</Cite>
              </P>
              <P>
                The IRS form for getting or renewing a PTIN makes no exception for paper either. It says paid preparers must
                have a written plan that protects “all taxpayer information.” <Cite s={G.formW12}>Form W-12, line 11</Cite>{" "}
                <TextLink href="/blog/what-is-a-wisp">What that plan is, and what goes in it</TextLink>.
              </P>
              <P>
                If you prepare only a few returns a year, one point is open. The rule leaves out businesses that are “not
                significantly engaged” in financial work, and it doesn&apos;t give a number of returns. Ask an attorney before
                you rely on that. <Cite s={G.safeguardsWho}>314.2(h)(3)(iv)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "What drops away if you don't e-file",
          body: (
            <>
              <P>
                First, check that you&apos;re allowed to file on paper. A preparer who expects to file 11 or more individual,
                estate or trust income tax returns in a year generally has to e-file them. Add up the
                returns for everyone in the firm. <Cite s={[S.efileRule, S.form8948]} />
              </P>
              <P>
                A return doesn&apos;t count as filed by you, or toward the 11, if the client chooses paper and mails it. By the
                day the return is filed, you need a statement hand-signed and dated by the client. It says that the client
                chooses paper, and that the client will send the return, not you. Keep it in your records. Don&apos;t attach it
                to the return. <Cite s={[S.efileRule, S.form8948]} />
              </P>
              <P>
                The IRS can also grant a hardship waiver, and it has a few other exceptions. It won&apos;t consider a waiver
                request based on having no EFIN, the number the IRS gives e-file providers. Having no computer isn&apos;t
                enough by itself either. If you must e-file and a return goes in on paper, Form 8948 usually goes with it to say why. Your state may have its own e-file rule. <Cite s={[S.form8944, S.waivers, S.form8948]} />
              </P>
              <Table
                caption="What changes for an office that is not an IRS e-file provider"
                head={["Duty", "If you're not an e-file provider"]}
                body={[
                  [
                    "Getting an EFIN and protecting it",
                    <>
                      Drops away. The IRS gives EFINs to the firms it accepts into e-file. <Cite s={G.irs3112} />
                    </>,
                  ],
                  [
                    "Telling the IRS about a security incident by the next business day after you confirm it",
                    <>
                      That deadline is written for e-file providers. But the IRS tells tax professionals to report “any data
                      theft or data loss” to its Stakeholder Liaison, the IRS contact for tax offices. We suggest calling right away.{" "}
                      <Cite s={[G.irs1345, G.irs4557]} />
                    </>,
                  ],
                  [
                    "The IRS shredder size, 1 mm by 5 mm",
                    <>
                      It&apos;s in the handbook for e-file providers. The FTC rule asks for secure disposal and gives no size.{" "}
                      <Cite s={[G.irs1345, G.ftcParts]} />
                    </>,
                  ],
                  [
                    "IRS e-file monitoring visits",
                    <>
                      These are visits to e-file providers. The questions are still a good test for paper, such as “Are the
                      taxpayer records locked and secured at the end of each day?” <Cite s={S.visits} />
                    </>,
                  ],
                  [
                    "A written security plan, and one person in charge of it",
                    <>
                      Stays. <Cite s={[G.ftcWritten, G.ftcParts]} />
                    </>,
                  ],
                  [
                    "Checking risks, limiting access, training staff, choosing outside companies with care, and secure disposal",
                    <>
                      Stays. <Cite s={G.ftcParts} />
                    </>,
                  ],
                  [
                    "Telling the FTC about a breach involving 500 or more consumers",
                    <>
                      Stays. <Cite s={G.ftcParts}>314.4(j)</Cite>
                    </>,
                  ],
                ]}
              />
              <P>
                If you have an EFIN and just don&apos;t use it much, don&apos;t treat the e-file duties as gone. They apply to
                e-file providers, and you may still be one.
              </P>
            </>
          ),
        },
        {
          title: "The rule's list, for paper",
          body: (
            <>
              <P>
                Some parts of the rule are only about an “information system,” which it defines as electronic. If you prepare
                on a computer and print, you have one, and the computer rules apply to it. The same goes for client details in
                email or on a phone. <Cite s={G.safeguardsWho}>314.2(j)</Cite>
              </P>
              <P>
                The left column names the part of the rule. The right column is how we read it for paper, and quotes are from
                the rule or the FTC.
              </P>
              <Table
                caption="How the main parts of the Safeguards Rule work for paper files"
                head={["Part of the rule", "For your paper"]}
                body={[
                  [
                    "Limit access, 314.4(c)(1)",
                    "Locks, and a list of who has keys. The rule names “physical controls.” People should reach only the files their job needs.",
                  ],
                  [
                    "Know what you have, 314.4(c)(2)",
                    "A list of every cabinet, room, box and storage unit that holds client papers.",
                  ],
                  [
                    "Encryption, 314.4(c)(3)",
                    "You can't encrypt paper, and the rule doesn't say what to do about that. It does allow other effective protections when encryption isn't feasible, if your Qualified Individual, the person in charge of the plan, reviews and approves them. We suggest writing down that approval for your locks.",
                  ],
                  [
                    "Second login step, 314.4(c)(5)",
                    "Not for a file cabinet. This part covers people getting into an information system.",
                  ],
                  [
                    "Disposal, 314.4(c)(6)",
                    "Applies to information “in any format.” The limit is two years after you last used it to serve that client, with exceptions for records you must keep and real business needs.",
                  ],
                  [
                    "Watch who uses the files, 314.4(c)(8)",
                    "Applies. See the sign-in sheet question below.",
                  ],
                  [
                    "Test your protections, 314.4(d)(1)",
                    "Applies. The FTC's own example is testing whether locks work.",
                  ],
                  [
                    "Penetration tests and scans, 314.4(d)(2)",
                    "Not for paper. The FTC said these are “not relevant to information in physical form.”",
                  ],
                  [
                    "Outside companies, 314.4(f)",
                    "Covers a shredding company or records company that handles your files. Choose with care, put protections in the contract, and check on them from time to time.",
                  ],
                ]}
              />
              <P>
                <Cite s={[G.ftcParts, G.ftcRulemaking]} />
              </P>
              <P>
                Paper also counts toward the 5,000 people that decide whether a few parts of the rule are optional.{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count, and what you can skip</TextLink>.{" "}
                <Cite s={[G.safeguardsWho, G.ftcExempt]} />
              </P>
            </>
          ),
        },
        {
          title: "Where paper gets lost, and what to do",
          body: (
            <>
              <P>
                Walk through your office with this list. The steps are our suggestions unless a source is linked.
              </P>
              <Table
                caption="Places client paper is kept, the risk in each, and what to do"
                head={["Place", "What goes wrong", "What to do"]}
                body={[
                  [
                    "File cabinet",
                    "It has a lock that nobody uses, or the key hangs beside it.",
                    <>
                      The IRS says to lock the room or cabinet when nobody is there, and to protect storage areas from fire and
                      floods. <Cite s={G.irs4557} />{" "}We&apos;d keep the key somewhere else, and boxes off the floor.{" "}
                      <TextLink href="/blog/tax-office-fire-evacuation-plan">A plan for a fire or evacuation</TextLink>.
                    </>,
                  ],
                  [
                    "Desk and front counter",
                    "The next client can read the last client's return.",
                    <>
                      Have one client&apos;s papers out at a time. The IRS sample plan says staff may not leave files open on a desk
                      when they step away. <Cite s={G.irsTemplate} />
                    </>,
                  ],
                  [
                    "Printer and copier",
                    "Pages are left in the tray, or an original is left on the glass.",
                    <>
                      Collect pages right away. Before a copier leaves, ask the company that supplied it whether it stores copies
                      and how to erase them.{" "}
                      <TextLink href="/blog/shred-client-files-and-wipe-computers">More on copiers and old computers</TextLink>.
                    </>,
                  ],
                  [
                    "Mail coming in",
                    "Client papers sit in an open box, or land on the floor under a door slot.",
                    "Use a locking mailbox or a post office box. Pick mail up daily. Ask clients to send copies and keep their originals.",
                  ],
                  [
                    "Mail going out",
                    "A return goes to an old address, or two clients' papers go in one envelope.",
                    "Check the name on every page against the envelope. Confirm the address. Use tracking, and hand it over at the post office counter.",
                  ],
                  [
                    "Storage unit",
                    "No one remembers what's in it, or a former employee still has a key.",
                    "Number the boxes and keep the list at the office. Put the year to destroy on each box, and leave client names off the outside. Use your own lock.",
                  ],
                  [
                    "Car and home",
                    "A bag of files is stolen from a parked car.",
                    <>
                      Take only what you need. The IRS sample plan says never to leave client papers unattended in an employee&apos;s car or home.{" "}
                      <Cite s={G.irsTemplate} />{" "}
                      If home is your office, see{" "}
                      <TextLink href="/blog/home-based-tax-preparer-wisp">what the plan must say</TextLink>.
                    </>,
                  ],
                  [
                    "Shredding",
                    "Papers wait in an open box, or go out with the trash.",
                    <>
                      Keep them in a locked bin until they&apos;re destroyed.{" "}
                      <TextLink href="/blog/shred-client-files-and-wipe-computers">Which shredder to use</TextLink>, and{" "}
                      <TextLink href="/blog/how-long-tax-preparers-keep-client-files">how long to keep each record first</TextLink>.
                    </>,
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "Do you need a sign-in sheet?",
          body: (
            <>
              <P>
                The rule doesn&apos;t ask for a sign-in sheet by name. It does ask you to “monitor and log the activity of
                authorized users” and to detect misuse of customer information.{" "}
                <Cite s={G.ftcParts}>314.4(c)(8)</Cite>
              </P>
              <P>
                When the FTC was updating the rule, one commenter said watching the use of paper files is impossible and should
                be left out. In 2021 the FTC answered that paper is “qualitatively different,” but it didn&apos;t leave paper
                out. It gave the example of a file room that only certain employees may enter. The office should have a way to
                make sure that limit is really being followed, “(<em>e.g.,</em> sign in with front desk, logging of key card
                access, security camera).” <Cite s={G.ftcRulemaking} />
              </P>
              <P>
                Those are examples, so you can choose what fits. The rule doesn&apos;t say how this works for one person with one
                cabinet. Here&apos;s what we suggest:
              </P>
              <List
                items={[
                  <><strong>You work alone.</strong>{" "}Keep a key list and do the end-of-day check. Write down anything you find open, moved or missing.</>,
                  <><strong>You have staff who share the files.</strong>{" "}Add a file-out sheet. Whoever takes a file writes the client number, their name and the time, and signs it back in.</>,
                  <><strong>You have a separate file room.</strong>{" "}Use a door code for each person, a camera on the door, or a sign-in sheet. Have someone look at the record each month.</>,
                ]}
              />
              <P>
                If you use a camera or a video doorbell, find out where its recordings are kept, how long they stay there, and who
                can watch them, including anyone who set it up on their own phone. Point it at the door, not at a desk or screen where
                it could film client papers.
              </P>
            </>
          ),
        },
        {
          title: "A key list and end-of-day check, filled in",
          body: (
            <>
              <Example title="A made-up office: Rosa and Ben">
                <P>
                  Rosa prepares returns. Ben runs the front desk from January to April. They have two
                  file cabinets and a storage unit. A cleaner comes on Fridays.
                </P>
              </Example>
              <Table
                caption="The made-up office's key list"
                head={["What it opens", "Who has it", "Why", "Last change"]}
                body={[
                  ["Front door, keys 1 and 2", "Rosa, Ben", "Both open and close the office", "Ben's given out January 4"],
                  ["Front door, key 3", "Cleaner", "Cleans on Fridays", "Given out June 1"],
                  ["Cabinet A, this year's files", "Rosa, Ben", "Ben files papers as they come in", "Ben's given out January 4"],
                  ["Cabinet B, earlier years", "Rosa", "Ben doesn't need old files", "Ben's key taken back January 11"],
                  ["Storage unit", "Rosa", "Boxes waiting for their destroy year", "New lock put on May 2"],
                  ["Spare keys", "Rosa", "In a locked box at Rosa's home", "Counted January 4"],
                ]}
              />
              <P>
                Making the list turned up one problem. Ben had a key to Cabinet B that his job didn&apos;t need, so Rosa took it
                back. When Ben finishes in April, his two keys come back that day.
              </P>
              <Table
                caption="Three days of the made-up office's end-of-day check"
                head={["Day", "Done by", "What they found", "What they did"]}
                body={[
                  ["Wednesday, February 10", "Ben", "Nothing", "Locked up"],
                  ["Thursday, February 11", "Ben", "One W-2 left on the copier glass", "Put it in the client's file and told Rosa"],
                  ["Friday, February 12", "Rosa", "Client 214's file not signed back in", "Found it on her desk, signed it in and locked it up before the cleaner came"],
                ]}
              />
              <P>
                The check takes about five minutes in an office this size, by our estimate. Here&apos;s a blank set. Keep the filled
                sheets with your plan, and lock up the key list.
              </P>
              <CopyText title="Key list, end-of-day check and file-out sheet" text={KEY_LIST} />
            </>
          ),
        },
        {
          title: "Paragraphs for your plan",
          body: (
            <>
              <P>
                This covers the paper part of a plan. Change anything that isn&apos;t true for your office, because the plan should
                describe what you really do. You still need the other parts, such as risks, training and outside companies.
              </P>
              <P>
                The shred size in it comes from the IRS handbook for e-file providers. If you aren&apos;t one, that size isn&apos;t
                a rule for you. It&apos;s still a good target, and you can write in the size your own machine makes.{" "}
                <Cite s={G.irs1345}>Publication 1345, page 23</Cite>
              </P>
              <CopyText title="Paper records section" text={PLAN_TEXT} />
            </>
          ),
        },
        {
          title: "If paper is lost or stolen",
          body: (
            <>
              <P>
                Losing paper can be a breach. The FTC notice covers “unencrypted customer information,” and paper has no
                encryption. If someone got papers about 500 or more consumers without permission, you must tell the FTC as soon as
                possible, and no later than 30 days after you find out. If a stranger had access to the papers, the rule
                presumes they got the information, unless you have reliable evidence that they didn&apos;t or couldn&apos;t
                have. <Cite s={[G.safeguardsWho, G.ftcParts]} />
              </P>
              <P>
                With fewer people, the IRS still asks you to report the loss. <Cite s={G.irs4557} />{" "}State breach laws differ,
                and some are written for computer data, so ask an attorney whether yours covers paper.
              </P>
              <P>
                Write down whose papers are missing while you still remember. Then follow{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

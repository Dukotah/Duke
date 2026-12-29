import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "efin-when-your-firm-moves-or-changes";
export const metadata = guideMetadata(SLUG);

const S = {
  efinFaq: {
    label: "the IRS EFIN questions page",
    href: "https://www.irs.gov/e-file-providers/faqs-about-electronic-filing-identification-numbers-efin",
  },
  manual: { label: "the IRS staff manual, 3.42.10", href: "https://www.irs.gov/irm/part3/irm_03-042-010r" },
  newEin: {
    label: "the IRS page on when to get a new EIN",
    href: "https://www.irs.gov/businesses/small-businesses-self-employed/when-to-get-a-new-ein",
  },
  form8822b: { label: "Form 8822-B", href: "https://www.irs.gov/pub/irs-pdf/f8822b.pdf" },
  ptinHelp: {
    label: "the IRS PTIN help page",
    href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-ptin-application-renewal-assistance",
  },
} as const satisfies Record<string, Source>;

const LETTER = `[Date]

To: [name of owner or manager]
[Firm name and address]

About: use of an EFIN after I left

I left [firm name] on [date].

(Keep one of the next two paragraphs. Delete the other, and these notes.)

(If the number is yours)
The EFIN ending in [last two digits] was issued on an e-file application in the name of [my name or my company]. You do not have permission to use it. Please stop using it today, remove it from your tax software, and send me a list of the dates and number of returns filed with it since [date I left]. Please leave out client names and Social Security numbers.

(If the number is the firm's)
I am still listed as a [Principal / Principal Consent / Responsible Official / Contact / Delegated User] on the firm's IRS e-file application. I no longer have that role. IRS Publication 3112 says updates are due within 30 days of a change. Please remove me and send me written confirmation of the date it was done.

Please reply in writing by [date].

[Name]
[Phone number]`;

const PLAN_NOTE = `Change to our security plan

Date of the change: [date]
What changed: [new address / new owner / new business form / person left / office closed]

Lines we updated
[ ] Firm name, address and phone
[ ] Person in charge of security: [name]
[ ] Who works here and what each person can open
[ ] List of computers, printers, routers and drives, and where each one is
[ ] Where paper files and backups are kept
[ ] Who has keys, alarm codes and door codes
[ ] Outside companies that can reach client information: [added / removed]
[ ] Who to call if something goes wrong
[ ] EFIN: [kept / new one applied for on (date) / closed on (date)]

New risks we found: [for example, shared hallway, new landlord has a key]
What we did about them: [note]

IRS e-file application updated on: [date], by [name]
e-help Desk call, if any: [date, what we asked, what they said]

Signed: [person in charge]
Date: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          If you only moved, keep your EFIN and update your IRS e-file application within 30 days. If you bought a practice, or
          your change calls for a new EIN, you need a new application and a new EFIN. An EFIN can&apos;t be sold,
          given away or lent, even with the business.
        </>
      }
      lead={
        <>
          For owners of small tax offices, and preparers who have left one. Find your change in the table, then use the
          checklists for moving week and for a person leaving.
        </>
      }
      sources={[
        G.irs3112,
        S.efinFaq,
        S.manual,
        S.newEin,
        S.form8822b,
        S.ptinHelp,
        G.irs1345,
        G.irs4557,
        G.irsTemplate,
        G.ftcParts,
        G.taxExceptions,
      ]}
      read="December 27, 2026"
      related={[
        "efin-dropped-or-inactive",
        "how-often-to-update-your-wisp",
        "starting-a-tax-practice-security",
        "register-tax-website-with-irs",
      ]}
      next={{ title: "See what else your move or change touches" }}
      sections={[
        {
          title: "Find your change",
          body: (
            <>
              <P>
                These rules come from the November 2026 edition of <Src s={G.irs3112} />, except where a row names another
                source. An EIN is the tax number the IRS gives a business.
              </P>
              <Table
                caption="What happens to your EFIN after each kind of change"
                head={["What changed", "Keep it or apply again", "Your clock"]}
                body={[
                  [
                    "You moved your only office",
                    "Keep it. Change the address on your e-file application.",
                    "Within 30 days of the change",
                  ],
                  [
                    "You opened a second office",
                    "The new office needs its own application and EFIN if it will e-file returns. If it only prepares or collects returns and sends them to your first office to e-file, it doesn't.",
                    "Before it e-files. The IRS may take up to 45 days to approve an application.",
                  ],
                  [
                    "You bought a practice, or were given one",
                    "Apply for a new EFIN. You can't use the seller's.",
                    "Apply from 45 days before to 30 days after the day you take over",
                  ],
                  [
                    "You sold your practice",
                    "Your EFIN doesn't go with it. Tell the IRS you sold.",
                    "Within 30 days",
                  ],
                  [
                    "Your business got a new EIN",
                    <>
                      Send a new application. One exception: if you&apos;re still a sole owner and only adding an EIN, the IRS
                      staff manual treats that as an update. <Cite s={S.manual}>3.42.10.5.2</Cite>
                    </>,
                    "The IRS may take up to 45 days to approve a new application. Publication 3112 gives no separate deadline for sending it. An update is due within 30 days.",
                  ],
                  [
                    "You became an LLC",
                    <>It depends on whether you need a new EIN. See <a href="#you-became-an-llc-or-a-corporation" className="text-copper-bright underline underline-offset-4">the next section</a>.</>,
                    "Ask within 30 days, the deadline for an update",
                  ],
                  [
                    "You changed only the business name",
                    <>A new name alone doesn&apos;t call for a new EIN, so update your application. <Cite s={S.newEin} /></>,
                    "Within 30 days",
                  ],
                  [
                    "A partner or officer joined or left",
                    "If the business and its EIN stay the same, keep the EFIN. Add or remove the person and submit the application again. A new Principal or Responsible Official may need fingerprints or proof of a license.",
                    "Within 30 days",
                  ],
                  [
                    "A Principal or Responsible Official died, but another Principal is listed and the firm goes on",
                    <>
                      Remove the person. If you don&apos;t, the IRS will inactivate the EFIN. If the death changed the form of
                      the business, you may need a new EIN and a new application.{" "}
                      <Cite s={S.manual}>3.42.10.14.7.11</Cite>
                    </>,
                    "Within 30 days of the date of death",
                  ],
                  [
                    "A sole owner died",
                    <>
                      The IRS inactivates the EFIN when the only Principal has died. An estate that runs the business needs a new
                      EIN, so it needs a new application. If the firm has no other EFIN, the spouse, a child or other immediate family can ask the IRS to keep the
                      old one working for 45 days while they apply.{" "}
                      <Cite s={S.manual}>3.42.10.14.7.11</Cite> <Cite s={S.newEin} />
                    </>,
                    "Call the e-help Desk before anyone files",
                  ],
                  [
                    "You closed",
                    "Use “Close Office” in the e-file application.",
                    "Within 30 days",
                  ],
                ]}
              />
              <P>
                The IRS e-help Desk is at 866-255-0654. A Principal is an owner, officer or other person who can act for the
                business. A Responsible Official runs its e-filing and is the first person the IRS contacts.
              </P>
            </>
          ),
        },
        {
          title: "You became an LLC or a corporation",
          body: (
            <>
              <P>
                Publication 3112 looks at your tax number: “Changes that require a firm to acquire a new Employer Identification
                Number (EIN) require a Provider to submit a new IRS e-file Application.” So first find out if you need a new EIN.{" "}
                <Cite s={G.irs3112} />
              </P>
              <Table
                caption="New EIN and EFIN steps when a business changes form"
                head={["Your change", "What the IRS says about the EIN", "What that means for the EFIN"]}
                body={[
                  [
                    "One owner, now an LLC, still using the owner's EIN. No employees, no excise tax, and not taxed as a corporation or S corporation",
                    "No new EIN needed.",
                    "Not settled. Ask the e-help Desk whether to update or apply again.",
                  ],
                  [
                    "One owner, now an LLC, with employees",
                    "Get a new EIN if the LLC has to file employment taxes.",
                    "New application",
                  ],
                  [
                    "One owner, now an LLC taxed as a corporation or S corporation",
                    "The exception that lets you keep the owner's EIN doesn't cover you.",
                    "Expect to send a new application",
                  ],
                  [
                    "An LLC with its own EIN that now chooses S corporation tax",
                    "No new EIN needed.",
                    "We found nothing that calls for a new application. Ask if yours needs any change.",
                  ],
                  ["A sole owner who incorporates or takes on a partner", "Get a new EIN.", "New application"],
                  [
                    "A partnership that becomes an LLC still taxed as a partnership",
                    "No new EIN needed.",
                    "Not settled. Ask, as in the first row.",
                  ],
                ]}
              />
              <P>
                The middle column is from <Src s={S.newEin} />. The last column is our reading of that page, Publication 3112
                and <Src s={S.manual} />.
              </P>
              <H>What the IRS leaves open</H>
              <P>
                The open question is a business that changes form but keeps the same EIN. Publication 3112 asks for a new
                application when the change means a new or different tax number. The manual IRS staff use goes further. It says
                one is required “if the company has a new EIN and/or the business structure has changed.” So don&apos;t assume an
                update is enough. <Cite s={S.manual}>3.42.10.11</Cite>
              </P>
              <P>
                If you applied with your Social Security number and the LLC will use an EIN, expect to apply again.
              </P>
              <P>
                When you call, ask: “My business was [old form] under [EIN or Social Security number]. It is now [new form]
                under [same number or new EIN]. Do I update my application or send a new one? May I e-file while I wait?” Write
                down the date, the name of the person and the answer. Don&apos;t put your full number in the note.
              </P>
            </>
          ),
        },
        {
          title: "Buying a practice: the dates around the sale",
          body: (
            <>
              <P>
                The buyer sends an e-file application and proof of the sale or gift “during the period beginning 45 days before
                and ending 30 days after the acquisition date.” The buyer “may not use the EFIN/ETIN of the previous Provider.”{" "}
                <Cite s={G.irs3112} />
              </P>
              <P>
                The IRS staff manual says the proof of sale must show the name, address, business name, business address and
                signature of both the seller and the buyer. Add the application&apos;s tracking number if you have it.{" "}
                <Cite s={S.manual}>3.42.10.5.1</Cite>
              </P>
              <Example title="A made-up sale on June 15, 2027">
                <P>
                  The buyer can apply from May 1 through July 15. The IRS may take up to 45 days to approve an application, so
                  one sent May 1 could take until June 15. One sent July 15 could take until August 29. The staff manual allows 30 more days when the IRS needs them. The
                  buyer can&apos;t fill that gap with the seller&apos;s number. <Cite s={S.manual}>3.42.10.14</Cite>
                </P>
              </Example>
              <List
                items={[
                  <>
                    Don&apos;t collect returns to e-file while you wait for a first approval. The IRS counts that as stockpiling,
                    which isn&apos;t allowed. Current-year returns held before the IRS opens e-filing for the season don&apos;t count,
                    but you must tell those clients you can&apos;t send them yet. <Cite s={G.irs1345} />
                  </>,
                  "If the sale falls during filing season, the IRS says to contact it before the sale.",
                  "If you already have an EFIN, ask about that too. Publication 3112 tells buyers to apply and makes no exception for someone who has one. It doesn't discuss a buyer who only moves the clients into an existing office.",
                  <>
                    Before the seller shows you the client list, sign a written agreement. The federal tax privacy rule says it
                    must keep the information confidential and ban any use except the purchase. Have an attorney write or read
                    it, and ask what else the seller may show you.{" "}
                    <Cite s={G.taxExceptions}>26 CFR 301.7216-2(n)</Cite>
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "You left, and the old firm still uses your EFIN",
          body: (
            <>
              <P>
                Look at whose name is on the e-file application. The IRS says the firm owns the EFIN. For a sole owner, the firm
                may have applied with the owner&apos;s Social Security number. <Cite s={S.efinFaq} />
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">The application is in the old firm&apos;s name.</strong>{" "}
                    The number stays there, even if you filled in the form. You can&apos;t take it with you. The firm must remove
                    you within 30 days.
                  </>,
                  <>
                    <strong className="text-white">The application is in your name, or your own company&apos;s.</strong>{" "}
                    The old firm can&apos;t use it. Tell them to stop in writing, and call the e-help Desk to report the use. The
                    IRS says it inactivates an EFIN used by someone unauthorized, then issues a new one after a Principal or
                    Responsible Official calls and proves who they are. <Cite s={S.efinFaq} />{" "}
                    Ask how that will affect your own filing.
                  </>,
                  <>
                    <strong className="text-white">You want to use the old firm&apos;s number at your new office.</strong>{" "}
                    You can&apos;t. The IRS lists “Using an EFIN owned by a previous employer” as invalid use.
                  </>,
                ]}
              />
              <P>
                If the number is yours, check whether it&apos;s still being used, and save a dated copy of the page.{" "}
                <TextLink href="/blog/efin-shows-too-many-returns">How to compare the IRS count with your records</TextLink>.
              </P>
              <CopyText title="Letter to a firm you left" text={LETTER} />
              <P>
                Keep a copy and proof of the day you sent it. If the firm says it owns the number, or you signed a contract about
                it, talk to an attorney.
              </P>
            </>
          ),
        },
        {
          title: "Never share, rent or borrow one",
          body: (
            <P>
              Providers must “never share” their EFINs, and that includes taking payment for the use of one. If a firm rents or
              buys another firm&apos;s EFIN, or lets someone who hasn&apos;t passed the IRS check use its own, Publication 3112
              says on page 9 that it “will be sanctioned” and on page 11 that it “may be subject to sanction.” That covers a
              seller who lets the buyer finish the season on the old number, and a friend who lends you one while you wait.{" "}
              <Cite s={G.irs3112} />
            </P>
          ),
        },
        {
          title: "The other records to update",
          body: (
            <>
              <P>
                Changing your e-file application doesn&apos;t change your address anywhere else at the IRS, and the reverse is
                also true. <Cite s={G.irs3112} />
              </P>
              <Table
                caption="Other records to update after a move or change"
                head={["Record", "What to do", "When"]}
                body={[
                  [
                    "Business tax records",
                    <>Send <Src s={S.form8822b} /> for a new business address or a new “responsible party,” the person the IRS lists as in charge of the business. If your home address changed too, that goes on Form 8822.</>,
                    "Within 60 days for a new responsible party. The form gives no deadline for an address.",
                  ],
                  [
                    "Website registered with the IRS",
                    <>
                      Update the web address, EFIN, or listed Principal or Responsible Official.{" "}
                      <TextLink href="/blog/register-tax-website-with-irs">Which websites to register</TextLink>.{" "}
                      <Cite s={G.irs3112} />
                    </>,
                    "Within three business days of the change",
                  ],
                  [
                    "Your PTIN account",
                    <>Choose Edit Account Information. <Cite s={S.ptinHelp} /></>,
                    "We suggest the same week",
                  ],
                  [
                    "Tax software company",
                    "Ask what it needs to match your new address, name or EFIN. Check the EFIN inside the software before you file.",
                    "Before your next e-filed return",
                  ],
                  [
                    "State tax agencies, your insurer and your bank",
                    "Ask each one what it needs. We haven't checked every state's rules.",
                    "Before the change, if you can",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "Moving week checklist",
          body: (
            <>
              <P>
                Items with a link are based on that source, sometimes with details we added. The rest are our suggestions.
              </P>
              <H>Before the move</H>
              <Checklist
                items={[
                  { item: "List every computer, drive, printer, router and box of client files. Number the boxes, and put no client names on the outside." },
                  { item: "Back up your files, and open one from the backup to test it." },
                  { item: "Shred or wipe what you no longer have to keep. Check how long to keep it first." },
                  { item: "Set up mail forwarding. The IRS inactivates an EFIN when its mail comes back undeliverable.", cite: "Pub. 3112", href: G.irs3112.href },
                  { item: "Ask the new landlord who else has keys, door codes or cameras." },
                ]}
              />
              <H>Moving day</H>
              <Checklist
                items={[
                  { item: "Carry laptops, backup drives and current client files yourself. Never leave them alone in a car or truck." },
                  { item: "Lock the file boxes, or stay with them. Count them out and count them in." },
                  { item: "Delete stored information from any printer or copier you're giving up.", cite: "Pub. 4557", href: G.irs4557.href },
                  { item: "If the copier is leased, ask the leasing company how to clear its memory, and get the answer in writing." },
                  { item: "Check drawers, the shred bin, the mailbox and the copier glass before you hand back the keys." },
                ]}
              />
              <H>The first week in the new office</H>
              <Checklist
                items={[
                  { item: "Change the router's default administrator password, turn on WPA3, and pick a network name that doesn't name your business.", cite: "Pub. 4557", href: G.irs4557.href },
                  { item: "Keep visitors' Wi-Fi on a separate network from the office's.", cite: "Pub. 5708", href: G.irsTemplate.href },
                  { item: "Change door locks and alarm codes, and write down who has each key." },
                  { item: "Turn screens and the printer away from the door, windows and waiting area." },
                  { item: "Make sure you can still get to signed Forms 8879 and other e-file records if the IRS asks.", cite: "Pub. 1345", href: G.irs1345.href },
                  { item: "Update the address on your e-file application. You have 30 days, but we suggest this week. Save the date you did it.", cite: "Pub. 3112", href: G.irs3112.href },
                  { item: "Visit or call the old office to check for client mail. Do it again a month later." },
                ]}
              />
              <P>
                If a box or a device goes missing, don&apos;t wait until you finish unpacking. Start with{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "When a person leaves",
          body: (
            <>
              <P>Do the first four on the person&apos;s last day. Links work the same way as in the list above.</P>
              <Checklist
                items={[
                  { item: "Turn off their logins to tax software, email, the client portal, cloud storage and remote access.", cite: "Pub. 5708", href: G.irsTemplate.href },
                  { item: "Collect keys, badges, laptops, drives and paper files.", cite: "Pub. 5708", href: G.irsTemplate.href },
                  { item: "Change door codes, the alarm code, the Wi-Fi password and any password they shared." },
                  { item: "Move their email, phone number and unfinished client work to someone still there." },
                  { item: "Remove them from the e-file application. Check every role: Principal, Principal Consent, Responsible Official, Contact and Delegated User. Then submit it again. You have 30 days, but we suggest the same day.", cite: "Pub. 3112", href: G.irs3112.href },
                  { item: "If they were the only person who could change the application, add their replacement before they go." },
                  { item: "If they were in charge of security, name a new person and write it in the plan.", cite: "314.4(a)", href: G.ftcParts.href },
                  { item: "Compare the EFIN return count with your records a week later, and again during filing season." },
                ]}
              />
            </>
          ),
        },
        {
          title: "Lines to change in your security plan",
          body: (
            <>
              <P>
                The FTC rule says to adjust your security program after “any material changes to your operations or business
                arrangements.” It gives no number of days. We suggest the same week.{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(g)</Cite>
              </P>
              <P>
                If you bought a practice, or your new business has no plan yet, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is and who needs one</TextLink>. If you have one, fill in this
                note and keep it with the plan.
              </P>
              <CopyText title="Plan change note" text={PLAN_NOTE} />
            </>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "publication-4557-5708-and-the-ftc-rule";
export const metadata = guideMetadata(SLUG);

const S = {
  irs5709: { label: "IRS Publication 5709", href: "https://www.irs.gov/pub/irs-pdf/p5709.pdf" },
  irs5293: { label: "IRS Publication 5293", href: "https://www.irs.gov/pub/irs-pdf/p5293.pdf" },
  irsList: {
    label: "the IRS list of publications",
    href: "https://www.irs.gov/forms-instructions-and-publications?find=4557",
  },
  nist7621: { label: "NIST's page for IR 7621", href: "https://csrc.nist.gov/pubs/ir/7621/r1/final" },
  nistSolo: {
    label: "NIST's page for CSWP 50",
    href: "https://csrc.nist.gov/pubs/cswp/50/small-business-cybersecurity-non-employer-firms/final",
  },
  nist18: { label: "NIST's page for SP 800-18, Revision 1", href: "https://csrc.nist.gov/pubs/sp/800/18/r1/final" },
  oldRule: {
    label: "the 2019 edition of 16 CFR Part 314",
    href: "https://www.govinfo.gov/content/pkg/CFR-2019-title16-vol1/pdf/CFR-2019-title16-vol1-part314.pdf",
  },
  ftcEffective: { label: "16 CFR 314.5", href: "https://www.ecfr.gov/current/title-16/section-314.5" },
} as const satisfies Record<string, Source>;

const SWAPS = `Person in charge
[Name] is our Qualified Individual. The IRS sample calls this person the Data Security Coordinator. [Name] oversees this plan and carries it out.

Logins
Everyone uses a second step to sign in to every system, in the office and away from it. The only exceptions are ones [name] has approved in writing, because another control is as strong or stronger. Exceptions: [list, or "none"].

Passwords
New passwords have at least 16 characters, or as many as the system allows if that is fewer. Each is used for one account only. We change a password the same day if someone else may have it.

Encryption
Client information is encrypted where we store it and when we send it. Where that can't be done, [name] has approved another control in writing. Exceptions: [list, or "none"].

Outside companies
We check every company that handles client information, including our tax software and e-file companies. We require each one by contract to protect it. We check them again on [date].

If client information gets out, or may have
We tell our IRS Stakeholder Liaison about any event that could let someone see, misuse, change or destroy client information without permission. We do it as soon as possible, and no later than the next business day after we confirm the event.
If someone got unencrypted information about 500 or more consumers without permission, or encrypted information and the key to it, we tell the FTC as soon as possible, and no later than 30 days after we discover it. We treat access as taking unless we have reliable evidence that nothing was taken.
We check the law in each state where affected clients live.

What this plan was checked against
16 CFR Part 314, read on [date]
IRS Publication 5708, edition dated [month and year on its cover]
IRS Publication 4557, edition dated [month and year on its last page]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          The FTC Safeguards Rule is the law. Publication 5708 is a sample plan you can edit, and Publication 4557 is a guide with
          a checklist. Both IRS booklets date from 2024, and some lines have aged. Each points to a small business guide that was
          withdrawn on November 2, 2026.
        </>
      }
      lead={
        <>
          For owners and office managers who are writing a security plan with the IRS booklets open and want to know which lines
          still hold. There&apos;s replacement wording to copy below.
        </>
      }
      sources={[
        G.safeguardsRule,
        G.safeguardsWho,
        G.ftcWritten,
        G.ftcParts,
        S.ftcEffective,
        G.ftcExempt,
        S.oldRule,
        G.irsTemplate,
        G.irs4557,
        G.irs1345,
        G.irs3112,
        S.irs5709,
        S.irs5293,
        S.irsList,
        S.nist7621,
        S.nistSolo,
        S.nist18,
        G.nistPasswords,
      ]}
      read="December 27, 2026"
      related={[
        "how-to-fill-in-the-irs-security-plan-template",
        "tax-office-password-rules",
        "under-5000-clients-ftc-safeguards",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "See how your plan compares with the rule" }}
      sections={[
        {
          title: "Which is which",
          body: (
            <>
              <Table
                caption="The FTC rule, Publication 5708 and Publication 4557 compared"
                head={["Document", "What it is", "Use it to"]}
                body={[
                  [
                    "FTC Safeguards Rule, 16 CFR Part 314",
                    <>
                      A federal regulation. It requires a written security program and lists what goes in it.{" "}
                      <Cite s={G.safeguardsRule} />
                    </>,
                    "Check that your plan covers what it has to",
                  ],
                  [
                    "IRS Publication 5708, revised August 2024",
                    <>
                      A sample plan with blanks and six attachments. It was written by the Security Summit, a group made up of the
                      IRS, state tax agencies, tax industry groups and tax professionals. <Cite s={G.irsTemplate} />
                    </>,
                    "Write your first draft",
                  ],
                  [
                    "IRS Publication 4557, revised June 2024",
                    <>
                      A guide to protecting client information, with a checklist on pages 14 to 17. <Cite s={G.irs4557} />
                    </>,
                    "Find protections you may have missed",
                  ],
                ]}
              />
              <P>
                The plan itself is often called a WISP.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Which one you have to follow",
          body: (
            <>
              <P>
                Follow the FTC rule. It names tax preparation services as businesses it covers. It never mentions either IRS booklet,
                so it doesn&apos;t require you to use the IRS sample. <Cite s={[G.safeguardsWho, G.safeguardsRule]} />
              </P>
              <P>
                Publication 5708 says it is “intended to provide sample information” and isn&apos;t a “substitute for developing your own
                plan.” Publication 4557 says not every item on its checklist will apply to a tax office.{" "}
                <Cite s={[G.irsTemplate, G.irs4557]} />
              </P>
              <P>
                If you e-file, two other IRS booklets do set rules for you: Publications 1345 and 3112. Publication 3112 says e-file
                providers “must adhere to all applicable IRS e-file rules and requirements regardless of where they are published.”{" "}
                <Cite s={G.irs3112} />
              </P>
              <P>
                When a booklet and the FTC rule differ, make sure your plan meets the rule. You can keep extra steps from the booklet
                if you&apos;ll really do them.
              </P>
            </>
          ),
        },
        {
          title: "Lines that have gone out of date",
          body: (
            <>
              <P>
                We read both booklets against the current rule and the papers they point to. Page numbers are the ones printed on
                the page. The last column is our suggestion.
              </P>
              <Table
                caption="Passages in the IRS booklets that have gone out of date"
                head={["What it says", "What changed", "What to write"]}
                body={[
                  [
                    "5708, pages 8 and 20, and 4557, page 4: use the NIST guide “Small Business Information Security: The Fundamentals,” also called NISTIR 7621",
                    <>
                      NIST withdrew it on November 2, 2026, and replaced it with a paper called CSWP 50. <Cite s={S.nist7621} />
                    </>,
                    "Take the old title out of your plan. You don't have to name a NIST paper at all.",
                  ],
                  [
                    "5708, page 8: review “NIST SP-800 18” when you write staff rules",
                    <>
                      The 2006 edition was a guide for federal systems. NIST withdrew it on June 30, 2026, and put out a second revision.{" "}
                      <Cite s={S.nist18} />
                    </>,
                    "Take it out. Attachment B in the same booklet already has sample staff rules.",
                  ],
                  [
                    "5708, page 21: “The NIST recommends passwords be at least 12 characters long.” Page 10 says “eight or more”",
                    <>
                      Twelve is the number on page 31 of the withdrawn guide. NIST&apos;s password guideline now says at least 15 if the password is the only step, or 8
                      with a second step. <Cite s={[S.nist7621, G.nistPasswords]} />
                    </>,
                    "At least 16 characters, or as many as the system allows if that is fewer. That's a little over NIST's number. Change both pages.",
                  ],
                  [
                    "5708, page 21: NIST recommends a “password reset every 365 days.” Page 10 has the same yearly change, and 4557, page 14, says “on a regular basis”",
                    <>
                      NIST&apos;s current guideline says systems “SHALL NOT require subscribers to change passwords periodically.” They must force a
                      change when there&apos;s evidence a password was exposed. <Cite s={G.nistPasswords} />
                    </>,
                    <>
                      Pick one approach and write only that.{" "}
                      <TextLink href="/blog/tax-office-password-rules">Password wording for either choice</TextLink>.
                    </>,
                  ],
                  [
                    "4557, page 14: strong passwords have “at least six characters,” with an IRS note that eight is “the NIST standard.” Pages 4 and 5 say eight too",
                    <>
                      Eight is now NIST&apos;s minimum only when there&apos;s a second step. <Cite s={G.nistPasswords} />
                    </>,
                    "Use the 16-character line above.",
                  ],
                  [
                    "4557, page 16: for sending data over the web, “Transport Layer Security 1.1 or 1.2 is newer and more secure”",
                    <>
                      This is the technology behind the “https” in a web address. Publication 1345 now makes online filing companies use
                      version 1.2 or later. That line isn&apos;t aimed at an ordinary tax office, but it shows 1.1 has aged.{" "}
                      <Cite s={G.irs1345}>Page 5</Cite>
                    </>,
                    "“Our portal company told us in writing on [date] that it uses TLS 1.2 or later.” Ask first.",
                  ],
                  [
                    "4557, page 17: “Consider notifying consumers, law enforcement, and/or businesses” after a breach. The booklet never mentions telling the FTC",
                    <>
                      Since May 13, 2024, the rule has required a notice to the FTC for certain breaches involving 500 or more
                      consumers. The booklet does tell you to check state law. <Cite s={[G.ftcParts, S.ftcEffective]} />
                    </>,
                    "Put the FTC's 30-day limit and your state's rule in the plan.",
                  ],
                  [
                    "4557, page 11: report data theft to the IRS “immediately.” 5708, pages 10 and 22: tell the IRS, with no time limit",
                    <>
                      Publication 1345, revised October 2026, sets an outer limit for e-file providers of individual returns: “not later
                      than the next business day after confirmation of the incident.” It covers any event that can expose, change or
                      destroy taxpayer information. <Cite s={G.irs1345}>Page 6</Cite>
                    </>,
                    "Write the next-business-day limit beside your IRS Stakeholder Liaison's name and number.",
                  ],
                  [
                    "5709, the one-page summary of 5708: “Designate one or more employees to coordinate” the program",
                    <>
                      That follows the FTC&apos;s old wording, “an employee or employees.” The rule now asks for one “qualified
                      individual,” who can work for you or for an outside company. <Cite s={[S.oldRule, G.ftcParts]} />
                    </>,
                    <>
                      Name one person. In a solo office it can be you.{" "}
                      <TextLink href="/blog/who-can-be-the-qualified-individual">Who can do this job</TextLink>.
                    </>,
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "Lines that don't match the FTC rule",
          body: (
            <>
              <P>
                Age isn&apos;t the trouble with these. The booklet asks for less than the rule does, says it loosely, or leaves
                something out. The last column is again our suggestion.
              </P>
              <Table
                caption="Passages in the IRS booklets that differ from the FTC rule"
                head={["What it says", "What the rule says", "What to write"]}
                body={[
                  [
                    "5708, page 11: a second login step “for remote login”",
                    <>
                      It covers “any individual accessing any information system,” unless your Qualified Individual approves something
                      equal or stronger in writing. Page 2 of the booklet gets this right, and the line just above this one says the firm will follow that part of the
                      rule. This line is narrower.{" "}
                      <Cite s={G.ftcParts}>314.4(c)(5)</Cite>
                    </>,
                    "Cover every login, in the office too.",
                  ],
                  [
                    "5708, page 9: files on the office network are “password-protected and/or encrypted”",
                    <>
                      Encrypt all customer information, stored or sent over outside networks. If that isn&apos;t feasible, your Qualified
                      Individual can approve another effective control. <Cite s={G.ftcParts}>314.4(c)(3)</Cite>
                    </>,
                    "Say “encrypted.” List any exception and who approved it.",
                  ],
                  [
                    "5708, page 10: tax software and e-file companies are exceptions to your vendor standards",
                    <>
                      The rule has no exception for them. Choose vendors with care, put safeguards in the contract and check them again
                      from time to time. <Cite s={G.ftcParts}>314.4(f)</Cite>
                    </>,
                    "Delete the exception and add those companies to your vendor list.",
                  ],
                  [
                    "5708, pages 2 and 22: report a “security event affecting 500 or more people” to the FTC",
                    <>
                      The trigger is unencrypted customer information taken without permission, for at least 500 consumers. If someone got
                      in, the rule presumes they took it unless you have reliable evidence they didn&apos;t.{" "}
                      <Cite s={[G.safeguardsWho, G.ftcParts]} />
                    </>,
                    "Use the rule's trigger. The wording is in the box below.",
                  ],
                  [
                    "5708, pages 8 and 19: destroy electronic records by “reformatting the drive,” among other choices",
                    <>
                      Disposal has to be secure. The rule doesn&apos;t name a method. <Cite s={G.ftcParts}>314.4(c)(6)</Cite>
                    </>,
                    <>
                      Name a method that really clears the drive.{" "}
                      <TextLink href="/blog/shred-client-files-and-wipe-computers">Why reformatting falls short</TextLink>.
                    </>,
                  ],
                  [
                    "Both booklets: nothing about the 5,000-consumer line",
                    <>
                      Four parts of the rule don&apos;t apply if you hold information on fewer than 5,000 consumers.{" "}
                      <Cite s={G.ftcExempt} />
                    </>,
                    <>
                      Write down your count and the date.{" "}
                      <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count</TextLink>.
                    </>,
                  ],
                ]}
              />
              <H>Wording to swap in</H>
              <P>
                Use a line only once it&apos;s true of your office. If it isn&apos;t true yet, write “not yet” and a date.
              </P>
              <CopyText title="Replacement lines for your plan" text={SWAPS} />
              <H>If your plan already quotes the old lines</H>
              <P>
                You don&apos;t need to start over. Fix the lines about logins, encryption, vendors and breaches first, because those
                differ from the rule. An old NIST title can wait for your next review. The rule does expect you to adjust the plan
                when things change. <Cite s={G.ftcParts}>314.4(g)</Cite>{" "}
                <TextLink href="/blog/how-often-to-update-your-wisp">How to handle updates</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "The new NIST paper for firms with no employees",
          body: (
            <>
              <P>
                NIST is a federal agency that writes security standards and advice. Its replacement for the old guide is CSWP 50, “Small Business
                Cybersecurity: Non-Employer Firms,” from November 2026. It&apos;s free. <Cite s={S.nistSolo} />
              </P>
              <List
                items={[
                  "It was written for businesses with no employees other than the owner. NIST says it may also help a business with very few employees.",
                  "It comes with a spreadsheet. The most useful sheets for a solo preparer are the list of equipment, accounts and risks (Appendix H), the page for a bad day (Appendix I) and the login list (Appendix J).",
                  "It's narrower than the guide it replaced. NIST says it moved from information security to cybersecurity, so don't count on it for paper files. The FTC rule covers paper.",
                  "It's general advice for any small business. It isn't a tax office plan, and using it doesn't replace the FTC rule's list.",
                ]}
              />
              <P>
                If you work alone, we&apos;d use Publication 5708 for the plan and the NIST spreadsheet for the lists that go with it. The
                IRS booklets we read don&apos;t mention the new paper yet.
              </P>
            </>
          ),
        },
        {
          title: "Publications 1345, 3112, 5709 and 5293",
          body: (
            <Named
              items={[
                {
                  name: "Publication 1345, revised October 2026",
                  body: (
                    <>
                      The rules for e-filing individual returns, including the next-business-day report to the IRS. The IRS says it
                      revises this one every year. <Cite s={G.irs1345} />
                    </>
                  ),
                },
                {
                  name: "Publication 3112, revised November 2026",
                  body: (
                    <>
                      How to apply for e-file and stay in it. It sends you to Publication 4557 for help protecting client
                      information. <Cite s={G.irs3112} />
                    </>
                  ),
                },
                {
                  name: "Publication 5709, revised May 2024",
                  body: (
                    <>
                      A one-page overview of 5708. Handy for explaining a WISP to someone, but too short to write a plan from.{" "}
                      <Cite s={S.irs5709} />
                    </>
                  ),
                },
                {
                  name: "Publication 5293, May 2018",
                  body: (
                    <>
                      A four-page resource list. It&apos;s the oldest of the group. It tells you to build your plan from 4557 and the
                      NIST guide that has since been withdrawn. We&apos;d skip it. <Cite s={S.irs5293} />
                    </>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Was Publication 4557 revised in 2026?",
          body: (
            <>
              <P>
                Not that we could find. On December 27, 2026, the copy on irs.gov said “Rev. 6-2024” on its last page. The{" "}
                <Src s={S.irsList}>IRS list of publications</Src>{" "}
                showed May 2024, posted July 1, 2024. If you read somewhere that there&apos;s a January 2026 edition, check the IRS copy
                before you rely on it.{" "}
                <TextLink href="/blog/is-there-a-wisp-deadline">What did change for tax offices in 2026</TextLink>.
              </P>
              <Numbered
                items={[
                  {
                    title: "Open the booklet from irs.gov",
                    body: (
                      <p>
                        Use <Src s={G.irs4557}>the IRS copy of 4557</Src>{" "}
                        and <Src s={G.irsTemplate}>the IRS copy of 5708</Src>. A copy saved on another website may be old.
                      </p>
                    ),
                  },
                  {
                    title: "Find the edition date",
                    body: <p>Look for “Rev.” and a month and year. In 4557 it&apos;s at the bottom of the last page. In 5708 it&apos;s on the cover.</p>,
                  },
                  {
                    title: "Write that date in your plan",
                    body: (
                      <p>
                        At your next review, compare it with the date on irs.gov. If the IRS has put out a newer edition, check the tables
                        above against it, because some of these lines may be fixed.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}

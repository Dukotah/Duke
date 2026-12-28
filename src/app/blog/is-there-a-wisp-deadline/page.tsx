import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "is-there-a-wisp-deadline";
export const metadata = guideMetadata(SLUG);

const S = {
  renewalHelp: {
    label: "IRS PTIN renewal questions",
    href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-ptin-application-renewal-assistance",
  },
  ptinPage: {
    label: "IRS PTIN requirements",
    href: "https://www.irs.gov/tax-professionals/ptin-requirements-for-tax-return-preparers",
  },
  form2024: { label: "Form W-12, October 2024", href: "https://www.irs.gov/pub/irs-prior/fw12--2024.pdf" },
  ftcDelay: { label: "the FTC's November 2022 notice", href: "https://www.federalregister.gov/d/2022-25201" },
  ftcNotice: { label: "the FTC's December 2026 notice", href: "https://www.federalregister.gov/d/2026-25842" },
  nistOld: { label: "NIST IR 7621", href: "https://csrc.nist.gov/pubs/ir/7621/r1/final" },
  nistNew: {
    label: "NIST CSWP 50",
    href: "https://csrc.nist.gov/pubs/cswp/50/small-business-cybersecurity-non-employer-firms/final",
  },
  prepBill: {
    label: "H.R. 11373",
    href: "https://www.govinfo.gov/content/pkg/BILLS-119hr11373enr/html/BILLS-119hr11373enr.htm",
  },
  prepBillStatus: {
    label: "the status record for H.R. 11373",
    href: "https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr11373.xml",
  },
  houseBill: {
    label: "H.R. 10334",
    href: "https://www.govinfo.gov/content/pkg/BILLS-119hr10334rh/html/BILLS-119hr10334rh.htm",
  },
  senateBill: {
    label: "S. 5111",
    href: "https://www.govinfo.gov/content/pkg/BILLS-119s5111is/html/BILLS-119s5111is.htm",
  },
} as const satisfies Record<string, Source>;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          We found no yearly due date for a WISP. If you&apos;re in the business of preparing tax returns, the FTC rule that
          requires a written plan already applies to you, so there is no later date to wait for. That rule&apos;s text
          didn&apos;t change in 2026.
        </>
      }
      lead={
        <>
          For small tax offices that saw a WISP deadline in an ad or email and want to know if it&apos;s real. This page covers
          2026. We read the sources on December 27, and checked the bills in Congress again on December 28.
        </>
      }
      sources={[
        G.safeguardsRule,
        G.safeguardsWho,
        G.ftcWritten,
        G.ftcParts,
        G.ftcExempt,
        S.ftcDelay,
        S.ftcNotice,
        G.formW12,
        G.formW12Help,
        S.form2024,
        S.renewalHelp,
        S.ptinPage,
        G.irs1345,
        G.irs3112,
        G.irs4557,
        G.irsTemplate,
        G.caBreachLaw,
        S.nistOld,
        S.nistNew,
        S.prepBill,
        S.prepBillStatus,
        S.houseBill,
        S.senateBill,
      ]}
      read="December 27, 2026"
      related={[
        "do-you-need-a-wisp-to-renew-your-ptin",
        "how-often-to-update-your-wisp",
        "publication-4557-5708-and-the-ftc-rule",
        "wisp-example-one-person-tax-office",
      ]}
      next={{ title: "No deadline to wait for. See what your office still needs" }}
      sections={[
        {
          title: "Why there is no due date",
          body: (
            <>
              <P>
                A WISP is a written information security plan.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>{" "}
                covers the basics. The duty comes from the FTC Safeguards Rule, which covers anyone in the business of completing
                income tax returns. <Cite s={G.safeguardsWho}>16 CFR 314.2(h)(2)(viii)</Cite>{" "}It says you must “develop,
                implement, and maintain” a written security program. <Cite s={G.ftcWritten}>16 CFR 314.3(a)</Cite>
              </P>
              <P>
                “Maintain” means the duty continues all year. The rule gives no yearly date for finishing the plan, and it
                doesn&apos;t tell you to send the plan to a government agency. It lists no grace period for a new office, either.{" "}
                <Cite s={G.safeguardsRule} />
              </P>
              <P>
                The IRS sample plan says to review and update it “at least annually.” That is advice in a sample, and you pick
                the date. <Cite s={G.irsTemplate}>Publication 5708, page 5</Cite>{" "}
                <TextLink href="/blog/how-often-to-update-your-wisp">When to update, and a review form to copy</TextLink>.
              </P>
              <P>
                Larger offices do have some yearly tasks. If you hold information on 5,000 or more people, the person in charge
                of security must report in writing at least once a year. The rule
                doesn&apos;t name a day for it. <Cite s={[G.ftcParts, G.ftcExempt]} />
              </P>
            </>
          ),
        },
        {
          title: "Dates that are real",
          body: (
            <>
              <P>These are the deadlines a small tax office is most likely to mix up with a WISP deadline.</P>
              <Table
                caption="Real deadlines for a small tax office"
                head={["What", "When", "Who it's for"]}
                body={[
                  [
                    "Renew your PTIN",
                    <>
                      It expires December 31 every year. You need a valid 2027 PTIN before you prepare returns for pay in 2027.{" "}
                      <Cite s={[S.renewalHelp, S.ptinPage]} />
                    </>,
                    "Every paid preparer, and every enrolled agent",
                  ],
                  [
                    "Tell the IRS about a security incident",
                    <>
                      As soon as possible, and no later than the next business day after you confirm it.{" "}
                      <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
                    </>,
                    "Offices authorized to e-file individual returns",
                  ],
                  [
                    "Tell the FTC about a breach",
                    <>
                      As soon as possible, and no later than 30 days after you discover it.{" "}
                      <Cite s={G.ftcParts}>314.4(j)</Cite>
                    </>,
                    "Offices under the FTC rule, when someone gets unencrypted information on 500 or more people without permission",
                  ],
                  [
                    "Tell California residents about a breach",
                    <>
                      Within 30 calendar days of discovering it or being told of it, with limited reasons for delay.{" "}
                      <Cite s={G.caBreachLaw} />
                    </>,
                    "Anyone who does business in California and has residents' personal information in computer files. It mainly covers information that wasn't encrypted. Other states have their own laws, which we didn't check for this page.",
                  ],
                  [
                    "Register a website that collects tax information",
                    <>
                      Before it goes online. Report changes within three business days.{" "}
                      <Cite s={G.irs3112}>Publication 3112, page 14</Cite>
                    </>,
                    <>
                      E-file offices whose site collects information for returns they e-file.{" "}
                      <TextLink href="/blog/register-tax-website-with-irs">Which sites count</TextLink>
                    </>,
                  ],
                ]}
              />
              <P>
                If something has already happened, go to{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell after a breach, and by when</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What changed in 2026",
          body: (
            <>
              <P>Newest first. The last column is our suggestion.</P>
              <Table
                caption="What changed for small tax offices in 2026"
                head={["Date", "What changed", "What to do"]}
                body={[
                  [
                    "December 22",
                    <>
                      Congress sent the President a tax bill, H.R. 11373, with new rules on EFINs and PTINs. It wasn&apos;t law
                      when we checked on December 28. <Cite s={S.prepBillStatus} />
                    </>,
                    <>
                      Nothing yet. See{" "}
                      <TextLink href="#the-efin-and-ptin-bills-in-congress">what it would do</TextLink>.
                    </>,
                  ],
                  [
                    "December 18",
                    <>
                      The FTC asked to renew its paperwork approval for the breach reports it collects. It is taking comments until
                      January 19, 2027. The notice doesn&apos;t change the rule. <Cite s={S.ftcNotice} />
                    </>,
                    "Nothing. January 19 is only for people who want to comment.",
                  ],
                  [
                    "November 2",
                    <>
                      NIST, the federal standards agency, withdrew its older small business security guide,{" "}
                      <Src s={S.nistOld} />. The replacement is <Src s={S.nistNew} />, written for businesses with no employees
                      besides the owner. NIST says it may also help businesses with very few employees.
                    </>,
                    <>
                      Search your plan for “7621.” The IRS sample plan still names it, so yours may too.{" "}
                      <Cite s={G.irsTemplate}>Publication 5708, pages 8 and 20</Cite>{" "}Take it out. The FTC rule doesn&apos;t
                      make you name a NIST paper.
                    </>,
                  ],
                  [
                    "November",
                    <>
                      The IRS updated Publication 3112, on applying for and taking part in e-file. It says the IRS is adding a way to
                      check in real time that an EFIN, your e-file number, is valid. The check is for software companies.{" "}
                      <Cite s={G.irs3112}>Pages 1 and 10</Cite>
                    </>,
                    "Make sure your e-file application is up to date. We found no new step for offices in this check.",
                  ],
                  [
                    "October",
                    <>
                      The IRS updated Publication 1345, the rules for e-filing individual returns. Its own list of changes includes
                      newer NIST guidelines and the same EFIN check. It doesn&apos;t list a WISP deadline.{" "}
                      <Cite s={G.irs1345}>Page 1</Cite>
                    </>,
                    "Replace any saved copy. If your plan gives page numbers from the old one, check them.",
                  ],
                  [
                    "October",
                    <>
                      The IRS put out a new Form W-12, the paper PTIN form. Its security plan line now has a Yes box and a No box.
                      The October 2024 form had one box. We couldn&apos;t open the 2025 form, so the second box may
                      have come then. <Cite s={[G.formW12, S.form2024]} />
                    </>,
                    <>
                      Read the line before you answer.{" "}
                      <TextLink href="/blog/do-you-need-a-wisp-to-renew-your-ptin">What the PTIN form asks</TextLink>
                    </>,
                  ],
                  [
                    "January 1",
                    <>
                      California&apos;s 30-day limit for telling residents about a breach took effect. If you have to tell more than 500
                      residents about one breach, a sample copy of the notice also goes to the state Attorney General within 15 calendar
                      days of telling them.{" "}
                      <Cite s={G.caBreachLaw} />
                    </>,
                    "If you have California clients, check that your breach steps use these numbers.",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "What didn't change",
          body: (
            <List
              items={[
                <>
                  <strong className="text-white">The FTC rule.</strong>{" "}Its last change took effect May 13, 2024, when breach
                  reports to the FTC began. We checked the government&apos;s online copy, which was current to December 22, 2026.{" "}
                  <Cite s={G.safeguardsRule} />
                </>,
                <>
                  <strong className="text-white">The 5,000 line.</strong>{" "}Offices with information on fewer than 5,000 people can
                  still skip four parts of the rule. They still need a written plan. <Cite s={G.ftcExempt} />{" "}
                  <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count</TextLink>
                </>,
                <>
                  <strong className="text-white">The IRS security guides.</strong>{" "}The current{" "}
                  <Src s={G.irs4557}>Publication 4557</Src>{" "}is still the June 2024 edition. The sample plan,{" "}
                  <Src s={G.irsTemplate}>Publication 5708</Src>, is still the August 2024 edition.{" "}
                  <TextLink href="/blog/publication-4557-5708-and-the-ftc-rule">Which of their lines are out of date</TextLink>
                </>,
                <>
                  <strong className="text-white">What the PTIN form asks about your plan.</strong>{" "}It still asks if you&apos;re
                  aware of the requirement. It doesn&apos;t ask for a copy of the plan. <Cite s={[G.formW12, G.formW12Help]} />
                </>,
                <>
                  <strong className="text-white">The PTIN fee.</strong>{" "}It&apos;s $18.75 for 2027, the same as for 2026.{" "}
                  <Cite s={S.renewalHelp} />
                </>,
              ]}
            />
          ),
        },
        {
          title: "The EFIN and PTIN bills in Congress",
          body: (
            <>
              <P>
                None of these three bills was law when we checked the government&apos;s bill status records on December 28, 2026. The
                first one could be signed at any time, so look up the bill number on Congress.gov for anything newer. All three would
                require an EFIN to be checked before it could be used to e-file. None sets a WISP deadline or mentions a
                tax office&apos;s written security plan.
              </P>
              <Named
                items={[
                  {
                    name: "H.R. 11373, which has a part on tax preparers",
                    body: (
                      <div className="space-y-3">
                        <p>
                          The House passed it on December 14, 2026 and the Senate on December 16. It went to the President on December
                          22. The record we read shows no signature. <Cite s={S.prepBillStatus} />{" "}
                          If it becomes law:
                        </p>
                        <List
                          items={[
                            <>
                              <strong className="text-white">EFINs.</strong>{" "}The IRS would have up to 24 months to set up an instant
                              check. After that, tax software couldn&apos;t e-file until the EFIN passed it. There would also be a
                              penalty for e-filing with an EFIN that isn&apos;t yours or isn&apos;t valid, unless you had reasonable
                              cause. That would apply to returns filed more than 18 months after the bill becomes law.{" "}
                              <Cite s={S.prepBill}>Section 2502</Cite>
                            </>,
                            <>
                              <strong className="text-white">PTINs.</strong>{" "}Preparers would need a background check and
                              classes, up to 18 hours a year, to get or renew a PTIN. There would be no separate exam, but
                              the classes would have to check that you understood them. CPAs, attorneys and enrolled agents in good standing could skip those steps. So could people with
                              a state license or registration that the IRS finds comparable. The IRS could suspend or revoke a
                              PTIN for the reasons the bill lists, after notice and a chance to answer. This part would start 180 days
                              after the bill becomes law. <Cite s={S.prepBill}>Section 2504</Cite>
                            </>,
                          ]}
                        />
                        <p>For now there&apos;s nothing to do. Renew your PTIN the usual way.</p>
                      </div>
                    ),
                  },
                  {
                    name: "EFIN Verification Act of 2026, H.R. 10334",
                    body: (
                      <>
                        A House committee sent an amended version to the full House on December 24, 2026. The records show no
                        House vote yet. If it became law, it would apply to returns for tax years that begin more than two years after
                        that day.{" "}
                        <Cite s={S.houseBill}>Text of H.R. 10334</Cite>
                      </>
                    ),
                  },
                  {
                    name: "SECURE Tax Filing Act, S. 5111",
                    body: (
                      <>
                        It was introduced in the Senate and sent to the Finance Committee on July 23, 2026. The records show
                        nothing after that. It would give the Treasury up to 24 months to set up the check.{" "}
                        <Cite s={S.senateBill}>Text of S. 5111</Cite>
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Seen a date in an ad? How to check it",
          body: (
            <>
              <P>First, see if it&apos;s one of these. Each is a real date that can be mistaken for a WISP deadline.</P>
              <Table
                caption="Real dates that can be mistaken for a WISP deadline"
                head={["The date", "What it really is"]}
                body={[
                  ["December 31", <>The day your PTIN expires. <Cite s={S.renewalHelp} /></>],
                  [
                    "December 9, 2022",
                    <>
                      The first start date for many of the FTC rule&apos;s newer parts. The FTC moved it to June 9, 2023.{" "}
                      <Cite s={S.ftcDelay} />
                    </>,
                  ],
                  [
                    "June 9, 2023",
                    <>
                      The day those parts took effect, including a named person in charge, a second step at login, and
                      encryption. Those parts apply now, except the four that offices with information on fewer than 5,000 people
                      can skip. <Cite s={[S.ftcDelay, G.ftcExempt]} />
                    </>,
                  ],
                  ["May 13, 2024", <>The day breach reports to the FTC began. <Cite s={G.safeguardsRule}>16 CFR 314.5</Cite></>],
                ]}
              />
              <P>
                The requirement for a written program is older than all of these. The FTC says the rule first took effect on May
                23, 2003. <Cite s={S.ftcNotice} />
              </P>
              <P>If the date isn&apos;t in the table:</P>
              <Numbered
                items={[
                  {
                    title: "Ask which rule sets it",
                    body: (
                      <p>
                        You can send this: “Which law, rule or IRS page sets this date? Please send me the section number and a link
                        to the government page.”
                      </p>
                    ),
                  },
                  {
                    title: "Find the date on the government page yourself",
                    body: (
                      <p>
                        Type the agency&apos;s address into your browser. Don&apos;t click the link in an email you weren&apos;t
                        expecting. For the FTC rule, look at section 314.5. Today it lists one date, May 13, 2024.
                      </p>
                    ),
                  },
                  {
                    title: "Check what the date is for",
                    body: (
                      <p>
                        It may be for renewing a PTIN, commenting on a proposal, or the end of a sale. A bill&apos;s date means
                        nothing for your office until the bill becomes law.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If the sender can&apos;t name a source, don&apos;t rush to buy because of the date. You may still need the plan, and{" "}
                <TextLink href="/blog/what-should-a-wisp-cost">our cost guide</TextLink>{" "}
                can help you judge the offer.
              </P>
            </>
          ),
        },
        {
          title: "If you don't have a plan yet",
          body: (
            <>
              <P>
                We suggest you start this week. Write down who is in charge of security, where client information is kept, and what isn&apos;t
                protected yet. Then put a finish date next to each gap. Those dates are your own, and the rule doesn&apos;t treat
                them as an extension.
              </P>
              <P>
                Our <TextLink href="/blog/wisp-example-one-person-tax-office">filled-in plan for a one-person office</TextLink>{" "}
                has wording you can change to fit yours. If you&apos;re worried about the time you went without a plan, ask an
                attorney.
              </P>
            </>
          ),
        },
        {
          title: "Changes to this page",
          body: (
            <List
              items={[
                <>
                  <strong className="text-white">December 28, 2026.</strong>{" "}Added H.R. 11373, which we had left out, and checked
                  the status of all three bills again.
                </>,
                <>
                  <strong className="text-white">December 27, 2026.</strong>{" "}First posted. It covers 2026.
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}

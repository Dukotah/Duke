import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "how-to-fill-in-the-irs-security-plan-template";
export const metadata = guideMetadata(SLUG);

const S = {
  nistOld: { label: "NIST's page for IR 7621", href: "https://csrc.nist.gov/pubs/ir/7621/r1/final" },
  massachusetts: { label: "201 CMR 17.00", href: "https://www.sec.state.ma.us/reg_pub/pdf/200/201017.pdf" },
} as const satisfies Record<string, Source>;

const LEAVING = `When someone leaves

By the end of the person's last day, [name]:
1. Shuts off their logins to the tax software, email, client portal, cloud storage, office computers and remote access.
2. Changes any password they knew that other people still use, such as the Wi-Fi.
3. Collects keys, badges and office devices, and changes the alarm code.
4. Checks our IRS e-file application. If the person is listed as a contact, a delegated user or in any other role, we remove them or change the entry. Updates are due within 30 days of the change.
5. Writes the end date in Attachment F.`;

const RISK_PAGE = `Our risks, as of [date]

Who went through them: [names]

What could go wrong: [for example, someone tricks us into giving up an email password]
What we do about it now: [what is really in place today]
Is that enough? [yes, no or not sure, and why]
What we'll change, who will do it, and by when: [action, name, date, or "nothing"]

[Repeat for each risk.]

We will go through this list again on [date], and sooner if something important changes.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Fill in your names, places and dates. Then read every line and change the ones your office doesn&apos;t do. Add a page
          about your own risks, a second login step for everyone, and any state rules. Sign it last, once it&apos;s all true.
        </>
      }
      lead={
        <>
          For owners and office managers with <Src s={G.irsTemplate} />{" "}
          open in front of them. It&apos;s a free sample security plan from the IRS and its partners. The table below shows what a
          made-up office wrote in place of the lines that didn&apos;t fit.
        </>
      }
      sources={[
        G.irsTemplate,
        G.safeguardsWho,
        G.ftcWritten,
        G.ftcParts,
        G.ftcExempt,
        G.safeguardsRule,
        G.irs1345,
        G.irs3112,
        G.irsLiaison,
        G.formW12,
        G.nistPasswords,
        S.nistOld,
        G.caBreachLaw,
        S.massachusetts,
      ]}
      read="December 27 and 28, 2026"
      related={[
        "publication-4557-5708-and-the-ftc-rule",
        "wisp-example-one-person-tax-office",
        "tax-office-risk-assessment-example",
        "is-my-wisp-good-enough",
      ]}
      next={{ title: "Find out what your plan is missing" }}
      sections={[
        {
          title: "Before you start",
          body: (
            <>
              <P>
                The FTC Safeguards Rule requires a written security plan from anyone in the business of preparing income tax
                returns. <Cite s={[G.safeguardsWho, G.ftcWritten]} />{" "}
                The plan is often called a WISP. <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>.
              </P>
              <P>
                The rule doesn&apos;t make you use the IRS sample. If you work alone, a{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">plan written for one person</TextLink>{" "}
                may be quicker, because the sample assumes you have employees. If you do have staff, you can compare yours with{" "}
                <TextLink href="/blog/wisp-example-office-with-employees">a finished plan for an office of three</TextLink>.
              </P>
              <P>Have these in front of you. They answer most of the blanks.</P>
              <List
                items={[
                  "Everyone who can open client files, including part-time help, your IT person and the cleaning crew",
                  "Every computer, phone, drive, printer and router the office uses for work",
                  "Every program and website that holds client information, such as tax software, email, the portal and cloud storage",
                  "Where the paper is: cabinets, storage boxes, anything off site",
                  "The phone numbers for your insurer, and for your attorney if you have one",
                ]}
              />
              <P>
                The page numbers in this guide are the ones printed at the bottom of the page. Your PDF reader may show a number one
                higher. The sample plan runs from page 5 to page 12. Pages 13 to 18 explain each part, and the six attachments
                are on pages 19 to 25.
              </P>
              <P>
                Our estimate is about three hours of writing for a small office with those lists ready. Fixing what
                you find takes longer.
              </P>
            </>
          ),
        },
        {
          title: "Fill it in, part by part",
          body: (
            <Numbered
              items={[
                {
                  title: "Objective, purpose and scope (parts I to III, page 6)",
                  body: (
                    <>
                      <p>
                        Put in your firm&apos;s name. Part I also lists the information the plan protects. The sample counts a name
                        together with something else, such as a Social Security number or income. Add anything you hold that the list misses.
                      </p>
                      <p>
                        The FTC rule is wider. It covers “any record containing nonpublic personal information about a customer.”{" "}
                        <Cite s={G.safeguardsWho}>314.2(d)</Cite>
                      </p>
                    </>
                  ),
                },
                {
                  title: "Who is responsible (part IV, page 7)",
                  body: (
                    <>
                      <p>
                        Name the Data Security Coordinator, the person who runs the plan. The FTC rule calls this the Qualified
                        Individual, so write both titles beside the name. In a solo office it can be you.{" "}
                        <TextLink href="/blog/who-can-be-the-qualified-individual">Who can do this job</TextLink>.
                      </p>
                      <p>
                        The sample also names a Public Information Officer, who speaks for the firm if something goes
                        wrong. The FTC rule doesn&apos;t ask for this one. Page 13 suggests two different people in most firms with
                        two or more practitioners. If you work alone, use your own name or take the paragraph out.
                      </p>
                    </>
                  ),
                },
                {
                  title: "Rules inside the office (part V, pages 7 to 10)",
                  body: (
                    <>
                      <p>
                        This covers what you collect, who may see it, how you share it and what happens when someone leaves.
                        Under collection and retention, item C is a general list of places client information might be. Replace it
                        with your own places, by name: “the gray cabinet in the back room,” “the front desk computer.”
                      </p>
                      <p>
                        Page 9 has the coordinator keep a master list of passwords. Page 11 says nobody
                        shares passwords, and that people can change theirs without giving the coordinator the new one. Those
                        don&apos;t fit together. Drop passwords from the master list, and keep it for keys and lock combinations.
                      </p>
                    </>
                  ),
                },
                {
                  title: "Computers and networks (part VI, pages 10 to 12)",
                  body: (
                    <p>
                      Read this part slowly. It covers updates, logins, email, Wi-Fi, remote access, new devices
                      and training. Nearly every sentence says what your firm does or will do. Use the table below as you go.
                    </p>
                  ),
                },
                {
                  title: "Sign and date it (part VII, page 12)",
                  body: (
                    <p>
                      Do this last. <TextLink href="#who-signs-it-and-do-you-send-it-anywhere">Who signs, and where it goes</TextLink>{" "}
                      is below.
                    </p>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Lines to change before you sign, with examples",
          body: (
            <>
              <P>
                These lines are in the current sample, revised in August 2024. <Cite s={G.irsTemplate} />{" "}
                The last column is from a made-up office with an owner, one preparer, one person at the front desk and no IT
                company. If a line isn&apos;t true of your office, make it true or rewrite it.
              </P>
              <Table
                caption="Lines in the IRS sample plan, what to check, and what a made-up office wrote"
                head={["The sample says", "What to check", "The made-up office wrote"]}
                body={[
                  [
                    "The firm will run background checks on new employees (page 8)",
                    "The FTC rule doesn't mention background checks. Keep the line only if you run them.",
                    "“The owner calls two references before anyone new gets a login.”",
                  ],
                  [
                    "Passwords have eight or more characters and change every 365 days (page 10)",
                    <>
                      Page 11 says to follow NIST, the federal standards agency. NIST now says not to require changes on a schedule, only when there&apos;s evidence
                      a password was exposed. <Cite s={G.nistPasswords} />{" "}
                      <TextLink href="/blog/tax-office-password-rules">Wording for either choice</TextLink>.
                    </>,
                    "“New passwords have at least 16 characters. We change one the same day if someone else may have it.”",
                  ],
                  [
                    "Systems are continually monitored, and logs are reviewed at least every 90 days (page 11)",
                    <>
                      The FTC rule does ask you to keep activity records and watch for misuse, so don&apos;t delete this. Name who looks and how often.{" "}
                      <Cite s={G.ftcParts}>314.4(c)(8)</Cite>{" "}
                      <TextLink href="/blog/wisp-log-and-records-to-keep">A log to copy</TextLink>.
                    </>,
                    "“On the first Monday of each month the owner looks at the sign-in history for email, the tax software and the portal, and writes down the date.”",
                  ],
                  [
                    "The firewall is maintained by the firm's IT service provider (page 11)",
                    "If you don't have one, name the person who updates the router.",
                    "“We have no IT company. The owner checks the router for updates at the monthly check.”",
                  ],
                  [
                    "A “top-down security review at least every 30 days” (page 11)",
                    "The FTC rule says to test or check your protections regularly. It doesn't say every 30 days.",
                    "“The owner does the monthly check and reads the whole plan every December.”",
                  ],
                  [
                    "Remote access is off unless the office is staffed (page 12)",
                    <>
                      If anyone works at night or from home, this isn&apos;t true. Say who connects and how it&apos;s protected.{" "}
                      <TextLink href="/blog/remote-access-to-tax-office-computers">Safe ways to connect, with wording to copy</TextLink>.
                    </>,
                    "“Nobody connects to the office computers from outside. That feature is turned off.”",
                  ],
                  [
                    "Antivirus is tested weekly (page 12)",
                    "Keep it only if someone will do it every week.",
                    "“Antivirus updates itself. The owner sees that it's on at the monthly check.”",
                  ],
                  [
                    "Old drives are cleared by “reformatting the drive” (pages 8 and 19)",
                    <>
                      Reformatting can leave files behind.{" "}
                      <TextLink href="/blog/shred-client-files-and-wipe-computers">How to wipe a computer</TextLink>.
                    </>,
                    "“We reset the computer with its maker's full erase, then have the drive destroyed. We write down the date.”",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "What to add or make stronger",
          body: (
            <>
              <Named
                items={[
                  {
                    name: "A page about your own risks",
                    body: (
                      <>
                        The outline on page 4 has a step called “Assess Risks,” but the sample plan has no place to write down what
                        you found. The FTC rule says to base the whole plan on it. <Cite s={G.ftcParts}>314.4(b)</Cite>{" "}
                        There&apos;s a short form to copy below, and{" "}
                        <TextLink href="/blog/tax-office-risk-assessment-example">a finished example for a small office</TextLink>.
                      </>
                    ),
                  },
                  {
                    name: "Logins, encryption and outside companies",
                    body: (
                      <>
                        On these three, some lines in the sample ask for less than the rule. The rule wants a second step at every login, including in the
                        office. It wants client information encrypted, where a password alone isn&apos;t enough. And it wants your tax software
                        company treated like any other outside company. The rule lets your Qualified Individual approve a different protection for the
                        first two in some cases. <Cite s={G.ftcParts}>314.4(c)(3), (c)(5) and (f)</Cite>{" "}
                        <TextLink href="/blog/publication-4557-5708-and-the-ftc-rule">Replacement wording, line by line</TextLink>.
                      </>
                    ),
                  },
                  {
                    name: "The deadline for telling the IRS",
                    body: (
                      <>
                        Pages 10 and 22 say to tell the IRS after a security incident, with no time limit. If you e-file
                        individual returns, the limit is “not later than the next business day after confirmation of the
                        incident.” <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
                      </>
                    ),
                  },
                  {
                    name: "The old NIST guide",
                    body: (
                      <>
                        Pages 8 and 20 point to a NIST guide called NISTIR 7621. NIST withdrew it on November 2, 2026.{" "}
                        <Cite s={S.nistOld} />{" "}
                        NIST&apos;s page lists CSWP 50 as the replacement. Take the old title out. The everyday rules in Attachment B
                        can stay, except the lines on page 21 about password length and changing passwords every 365 days.
                      </>
                    ),
                  },
                  {
                    name: "AI tools",
                    body: (
                      <>
                        The sample doesn&apos;t mention them. Add a short rule on what staff may type into them.{" "}
                        <TextLink href="/blog/ai-for-professional-services-sonoma-county">Our AI guide</TextLink>{" "}has wording
                        you can copy.
                      </>
                    ),
                  },
                ]}
              />
              <CopyText title="Risk page to add to the sample" text={RISK_PAGE} />
            </>
          ),
        },
        {
          title: "When someone leaves",
          body: (
            <>
              <P>
                Page 9 tells you to shut off a leaver&apos;s logins and collect their keys. It doesn&apos;t mention your IRS e-file
                application, where the person may be listed too.
              </P>
              <P>
                IRS e-file rules say a Principal or Responsible Official, the people in charge on that application, must remove or change someone&apos;s
                access there when the person is no longer with the firm. Updates are due within 30 days.{" "}
                <Cite s={G.irs3112}>Publication 3112, pages 6, 7 and 12</Cite>
              </P>
              <P>This wording can go in part V. Take out what doesn&apos;t fit.</P>
              <CopyText title="Leaving wording for part V" text={LEAVING} />
              <P>
                For people who come back each winter, see{" "}
                <TextLink href="/blog/seasonal-staff-logins-tax-season">seasonal staff logins</TextLink>. If the person who left had the
                only administrator login, see{" "}
                <TextLink href="/blog/admin-login-left-with-former-employee">how to take your accounts back</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "The six attachments",
          body: (
            <>
              <P>The entries in the last column belong to the same made-up office.</P>
              <Table
                caption="The six attachments in the IRS sample, with a made-up entry for each"
                head={["Attachment", "What to do with it", "A made-up entry"]}
                body={[
                  [
                    "A. Record retention (page 19)",
                    <>
                      Fill in one number of years, the longest you&apos;ll keep anything. Check the record-keeping rules first.{" "}
                      <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How to choose the number, with a filled-in page</TextLink>.
                    </>,
                    "“5 years from the day we filed the return.”",
                  ],
                  [
                    "B. Rules of behavior (pages 20 and 21)",
                    <>
                      Everyday rules for staff. Cut what doesn&apos;t apply, and give it to new and seasonal people.{" "}
                      <TextLink href="/blog/tax-office-computer-rules-for-staff">A one-page version, and which lines to keep</TextLink>.
                    </>,
                    "“Don't plug in a USB drive you didn't get from the owner.”",
                  ],
                  [
                    "C. Breach procedures (page 22)",
                    <>
                      Put a name and phone number beside each line, then print it. The IRS lists the same number for every
                      state&apos;s liaison. <Cite s={G.irsLiaison} />{" "}
                      <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who to tell, and by when</TextLink>.
                    </>,
                    "“IRS Stakeholder Liaison, 202-317-4015. The owner calls, by the next business day at the latest.”",
                  ],
                  [
                    "D. Staff acknowledgment (page 23)",
                    <>
                      One sheet for each person, signed after they&apos;ve been trained.{" "}
                      <TextLink href="/blog/wisp-training-small-tax-office">A 30-minute training talk</TextLink>.
                    </>,
                    "“Lee, front desk. Trained and signed November 16, 2026.”",
                  ],
                  [
                    "E. Hardware list (page 24)",
                    <>
                      Every device, where it is and who uses it. Page 17 says to include phones, backup drives and filing cabinets.{" "}
                      <TextLink href="/blog/find-where-client-information-is-kept">How to find them all</TextLink>.
                    </>,
                    "“Laptop 2. Preparer's desk. Sam. In use since March 2025. Last checked December 14, 2026.”",
                  ],
                  [
                    "F. Who has access (page 25)",
                    "Name, role, level, date given and date ended. Include outside people, such as IT and cleaners. Delete the “John Doe” line.",
                    "“Lee. Front desk. Scheduling and portal only. Given November 16, 2026. Ended: blank.”",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "State rules to add",
          body: (
            <>
              <P>
                Page 16 of the sample says to add state requirements if any apply. The sample doesn&apos;t list them. These are the two
                states we read for this page.
              </P>
              <Table
                caption="State rules to add to the IRS sample plan"
                head={["State", "What it adds", "Where to put it"]}
                body={[
                  [
                    "California",
                    <>
                      If residents&apos; information gets out, tell them within 30 calendar days of finding out, with limited reasons for
                      delay. It mainly covers computer files that weren&apos;t encrypted. <Cite s={G.caBreachLaw} />
                    </>,
                    "Attachment C",
                  ],
                  [
                    "Massachusetts",
                    <>
                      The state has its own written security plan rule. It applies to anyone who holds a resident&apos;s name together with, for
                      example, a Social Security number. It calls for a review at least once a year, and for encryption on
                      laptops and other portable devices where technically feasible.{" "}
                      <Cite s={S.massachusetts}>17.02 to 17.04</Cite>
                    </>,
                    "Parts I, V and VI",
                  ],
                ]}
              />
              <P>
                The Massachusetts text doesn&apos;t say your office has to be in the state, and we found no exception in it for
                a small number of clients. It doesn&apos;t say how the state would treat an office elsewhere. Other states have
                their own laws, which we didn&apos;t check for this page. List the states your clients live in, and ask an attorney what those
                states add.
              </P>
            </>
          ),
        },
        {
          title: "What you can take out under 5,000 people",
          body: (
            <P>
              If you hold information on fewer than 5,000 consumers, four parts of the FTC rule don&apos;t apply to you, and the sample
              doesn&apos;t say so. <Cite s={G.ftcExempt} />{" "}
              You still need the written plan, and you still have to think through your risks.{" "}
              <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count, and what you can skip</TextLink>.
              The main part of the sample this touches is Attachment C, the breach steps. We&apos;d keep it at any size. You&apos;ll
              want the phone numbers on a bad day, and the deadlines for reporting a breach still apply.
            </P>
          ),
        },
        {
          title: "Who signs it, and do you send it anywhere?",
          body: (
            <>
              <P>
                The sample has two signature lines on page 12, one for the owner or top officer and one for the Data Security Coordinator.
                If you&apos;re both, sign both. The FTC rule doesn&apos;t mention a signature. We&apos;d sign and date it anyway,
                because it shows which version is in force. <Cite s={G.safeguardsRule} />
              </P>
              <P>
                You don&apos;t file it. The FTC rule has no step for sending the plan to the FTC or the IRS, and the PTIN form
                doesn&apos;t ask for a copy. <Cite s={[G.safeguardsRule, G.formW12]} />{" "}
                Keep a copy outside the office, and one your staff can open.
              </P>
              <P>
                Check the cover on page 5 too. It says clients can have the plan by request, if the coordinator agrees. If you
                don&apos;t want to offer that, change the line.{" "}
                <TextLink href="/blog/who-can-ask-to-see-your-wisp">Who can ask to see it, and what to show them</TextLink>.
              </P>
              <H>If something isn&apos;t done yet</H>
              <P>
                Don&apos;t sign a line that isn&apos;t true. Move it to a page called “Not yet,” with a name and a finish date
                beside it, then work down that page. The page keeps the plan honest, but the rule doesn&apos;t treat it as extra time.
              </P>
              <P>
                Put the date of your next review on the calendar. The sample&apos;s cover says at least once a year.{" "}
                <TextLink href="/blog/how-often-to-update-your-wisp">When to update sooner, and a review form</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

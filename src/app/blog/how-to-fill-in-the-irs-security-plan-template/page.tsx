import { TextLink } from "@/components/compliance";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "how-to-fill-in-the-irs-security-plan-template";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead={
        <>
          The IRS publishes a sample security plan, <Src s={G.irsTemplate} />. It&apos;s free, and it was written with small
          practices in mind. The hard part isn&apos;t the blanks. It&apos;s changing the lines that promise things your office
          doesn&apos;t do.
        </>
      }
      sources={[G.irsTemplate, G.irs4557, G.safeguardsRule, G.ftcParts, G.ftcExempt, G.caBreachLaw, G.nistPasswords]}
      related={["wisp-example-one-person-tax-office", "tax-office-risk-assessment-example", "seasonal-staff-logins-tax-season"]}
      next={{ title: "Find out what your plan is missing" }}
      sections={[
        {
          title: "Before you start",
          body: (
            <>
              <P>
                If you&apos;re in the business of preparing tax returns, the FTC Safeguards Rule requires a written security plan that fits the
                size of your office. That&apos;s <Src s={G.ftcParts}>16 CFR 314.4</Src>{" "}and the section before it. The IRS
                calls the document a WISP, short for Written Information Security Plan.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>.
              </P>
              <P>Have these in front of you. They answer most of the blanks.</P>
              <List
                items={[
                  "Everyone who can open client files, including part-time help, your IT person and the cleaning crew",
                  "Every computer, phone, drive, printer and router the office uses for work",
                  "Every program and website that holds client information, such as tax software, email, the portal and cloud storage",
                  "Where the paper is: cabinets, storage boxes, anything off site",
                  "The number for your insurer, and for your attorney if you have one",
                ]}
              />
              <P>
                The sample plan starts on page 5 of the PDF. Pages 13 to 18 explain each part. The six attachments start on
                page 19.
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
                  title: "Objective, purpose and scope (parts I to III)",
                  body: (
                    <p>
                      Put in your firm&apos;s name. Then read the list of what counts as private information and check that it
                      covers what you hold. These three parts need the fewest changes.
                    </p>
                  ),
                },
                {
                  title: "Who is responsible (part IV)",
                  body: (
                    <>
                      <p>
                        Name the Data Security Coordinator, the person who runs the plan. The FTC rule calls this the
                        qualified individual. In a solo office it can be you.
                      </p>
                      <p>
                        The template also names a Public Information Officer, who speaks for the firm if something goes
                        wrong. It suggests two different people in most firms with two or more practitioners. If you work
                        alone, put your name in both.
                      </p>
                    </>
                  ),
                },
                {
                  title: "Rules inside the office (part V)",
                  body: (
                    <p>
                      This covers what you collect, who may see it, how you share it and what happens when someone leaves.
                      Under collection and retention, item C lists places client information might be kept. Replace that list
                      with your own places, by name.
                    </p>
                  ),
                },
                {
                  title: "Computers and networks (part VI)",
                  body: (
                    <p>
                      This is the part to read slowly. It covers updates, logins, email, Wi-Fi, remote access, new devices
                      and training. Every sentence says your firm already does something. Use the table below as you go.
                    </p>
                  ),
                },
                {
                  title: "Sign and date it (part VII)",
                  body: (
                    <p>
                      The owner signs, and so does the coordinator. Do this last, once the rest is true. Put the date of your
                      next review on the cover page. The template says to look at it at least once a year.
                    </p>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Lines to change before you sign",
          body: (
            <>
              <P>
                These are all in the current template, which was revised in August 2024. If a line isn&apos;t true of your office, make it true or rewrite it.
              </P>
              <Table
                caption="Lines in the IRS template to check"
                head={["The template says", "What to do"]}
                body={[
                  [
                    "The firm will run background checks on new employees",
                    "Say what you really do before someone gets access. If you don't run checks, take the line out.",
                  ],
                  [
                    "Systems are continually monitored, and logs are reviewed at least every 90 days",
                    "Name who looks at the logs and how often. Put the dates on a calendar.",
                  ],
                  [
                    "A full security review at least every 30 days, and antivirus tested weekly",
                    "Keep these only if someone will do them. Otherwise write a schedule you'll follow.",
                  ],
                  [
                    "The firewall is maintained by the firm's IT service provider",
                    "If you don't have one, name the person who updates the router.",
                  ],
                  [
                    "Remote access is off unless the office is staffed",
                    "If anyone works from home at night, write down how that's protected.",
                  ],
                  [
                    "All passwords change every 365 days",
                    <>
                      The template also says to follow NIST. NIST&apos;s current guideline is to change a password when there&apos;s a
                      sign it was stolen, not on a schedule (<Src s={G.nistPasswords} />). Pick one approach and write that.
                    </>,
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "Where the rule asks for more than the template",
          body: (
            <>
              <Named
                items={[
                  {
                    name: "A second login step everywhere, not only for remote access",
                    body: (
                      <>
                        The template&apos;s detail is about logging in from outside. The rule covers anyone getting into any
                        information system, unless the person in charge approves something equal or stronger in writing.{" "}
                        <Cite s={G.ftcParts}>314.4(c)(5)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Your tax software company counts as a vendor",
                    body: (
                      <>
                        The template makes an exception for tax software and e-file companies. The FTC&apos;s vendor rule has no
                        such exception, so put them on your vendor list. <Cite s={G.ftcParts}>314.4(f)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Getting rid of old files",
                    body: (
                      <>
                        Attachment A has a blank for the number of years. The rule&apos;s limit is two years after you last used
                        the information to serve that client, unless you need it for business, a law says to keep it, or it can&apos;t
                        reasonably be separated out. Check
                        your record-keeping rules before you fill in the blank. <Cite s={G.ftcParts}>314.4(c)(6)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "AI tools",
                    body: (
                      <>
                        The template doesn&apos;t mention them. Add half a page.{" "}
                        <TextLink href="/blog/ai-for-professional-services-sonoma-county">Our AI guide</TextLink>{" "}has wording
                        you can copy.
                      </>
                    ),
                  },
                  {
                    name: "California's breach law",
                    body: (
                      <>
                        The template leaves room for state rules. California has its own deadline for telling residents: 30
                        days, with limited exceptions. <Cite s={G.caBreachLaw} />
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Where it asks for less",
          body: (
            <>
              <P>
                If you hold information on fewer than 5,000 consumers, four parts of the FTC rule don&apos;t apply to you. You can
                skip the written version of the risk assessment, the heavier testing, the written incident plan and the yearly
                written report. The template doesn&apos;t mention this. <Cite s={G.ftcExempt} />{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count to 5,000</TextLink>.
              </P>
              <P>
                You still need the written plan, and you still have to think through your risks. Count current and past
                clients whose files you hold. We&apos;d keep the template&apos;s breach page anyway, because you&apos;ll want the phone
                numbers on a bad day.
              </P>
            </>
          ),
        },
        {
          title: "The six attachments",
          body: (
            <>
              <Named
                items={[
                  { name: "A. Record retention", body: "How long you keep each kind of record, and how you destroy it." },
                  { name: "B. Rules of behavior", body: "Everyday rules for staff. Good to hand to new and seasonal people." },
                  { name: "C. Breach procedures", body: "Who to call. Fill in real names and numbers, then print it." },
                  { name: "D. Staff acknowledgment", body: "One signed and dated sheet for each person." },
                  { name: "E. Hardware list", body: "Every device, where it is and who uses it. Add phones and backup drives." },
                  { name: "F. Who has access", body: "Name, role, level, date given and date ended. Delete the sample line." },
                ]}
              />
              <H>If something isn&apos;t done yet</H>
              <P>
                Write “not yet” beside it, with a date. An honest gap is more use to you than a line that isn&apos;t true. Then work
                down the list.
              </P>
              <P>
                Keep a copy somewhere other than the office, and give staff one they can read. Then put next year&apos;s review on
                the calendar.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

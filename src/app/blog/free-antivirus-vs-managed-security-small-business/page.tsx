import { TextLink } from "@/components/compliance";
import { FTC_OFFICES, HEALTH, TAX_ONLY } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, List, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "free-antivirus-vs-managed-security-small-business";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="The antivirus that comes with Windows is a real one, and for one or two well-kept computers it may be all the antivirus you need. What it can't do is look after your passwords, backups or old accounts. Paying for more antivirus won't fix those either."
      sources={[G.irs4557, G.ftcParts, ...(HEALTH ? [G.hipaaRisk] : []), G.microsoftPlans]}
      related={["small-business-cybersecurity-threats-sonoma-county", "what-is-managed-it-support", "how-to-back-up-your-small-business-data"]}
      sections={[
        {
          title: "What the built-in kind does well",
          body: (
            <>
              <P>
                Windows comes with Microsoft Defender, and Macs have their own protection. The IRS guide for tax offices points out
                that both systems come with security software, a firewall and encryption. <Cite s={G.irs4557} />
              </P>
              <List
                items={[
                  "It catches harmful programs it recognizes, and some it doesn't.",
                  "It updates itself along with the computer.",
                  "It costs nothing, and there's nothing extra to install.",
                ]}
              />
              <P>
                Check that it&apos;s on. In Windows, open Windows Security. If someone installed another antivirus and the subscription
                ran out, you may have less protection than you started with.
              </P>
            </>
          ),
        },
        {
          title: "What it won't do",
          body: (
            <List
              items={[
                "Stop someone who has your password from signing in to your email",
                "Tell you that a computer across the room found something",
                "Notice that your backup stopped in October",
                "Close the account of someone who left",
                "Keep every program on the computer up to date",
              ]}
            />
          ),
        },
        {
          title: "What paid security adds",
          body: (
            <>
              <P>
                Paid business products mostly add a single place to see every computer, and alerts that reach a person. Some
                companies also have staff who watch those alerts for you. Ask which one you&apos;re buying.
              </P>
              <Table
                caption="Which kind of protection fits"
                head={["Your office", "What we'd look at first"]}
                body={[
                  ["One or two computers, one person", "The built-in antivirus, automatic updates, encryption and a tested backup"],
                  ["Several people, no IT help", "The same, plus a business version that shows every computer in one list"],
                  [
                    `5,000 or more consumers on file${TAX_ONLY ? "" : `, for a ${FTC_OFFICES.replace(" and ", " or ")} office`}`,
                    <>
                      The FTC rule asks for continuous monitoring, or yearly and six-month testing.{" "}
                      <Cite s={G.ftcParts}>314.4(d)(2)</Cite>
                    </>,
                  ],
                  ["Someone has to respond at night and on weekends", "A company that watches around the clock. We don't offer that"],
                ]}
              />
              <P>
                You may already be paying for it. Microsoft 365 Business Premium includes a business version of Defender.{" "}
                <Cite s={G.microsoftPlans} />
              </P>
            </>
          ),
        },
        {
          title: HEALTH ? "Do the rules name a product?" : "Does the FTC rule name a product?",
          body: (
            <P>
              No.{" "}
              {HEALTH && (
                <>
                  HIPAA talks about guarding against harmful software, and marks it addressable.{" "}
                  <Cite s={G.hipaaRisk}>164.308(a)(5)</Cite>{" "}
                </>
              )}
              The FTC rule talks about watching for misuse and testing that your protections work. <Cite s={G.ftcParts}>314.4(c)(8) and (d)</Cite>{" "}
              If a seller tells you a rule calls for their brand, ask them to show you where.
            </P>
          ),
        },
        {
          title: "Before you spend money",
          body: (
            <>
              <P>
                <TextLink href="/blog/why-your-business-needs-mfa">Add a second step to your logins</TextLink>, test your backup and
                turn on automatic updates. Those mostly cost time. Then decide whether you still need more.
              </P>
              <P>Never buy antivirus from a pop-up, and don&apos;t call a number that one shows you.</P>
            </>
          ),
        },
      ]}
    />
  );
}

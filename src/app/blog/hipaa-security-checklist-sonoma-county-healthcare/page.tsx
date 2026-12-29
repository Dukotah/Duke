import { TextLink } from "@/components/compliance";
import { cfr } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, Checklist, H, List, P, Src, type Check } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "hipaa-security-checklist-sonoma-county-healthcare";
export const metadata = guideMetadata(SLUG);

const R = "Required";
const A = "Addressable";
/** "308(a)(2)" links to section 164.308. No mark means the rule states it as a standard. */
const c = (item: string, cite: string, mark?: string): Check => ({
  item,
  cite: `164.${cite}`,
  href: cfr(45, `164.${cite.slice(0, 3)}`),
  mark,
});

const paperwork = [
  c("We've written down where patient information is kept, what could go wrong, and how likely and serious each risk is", "308(a)(1)", R),
  c("We've acted on what we found, and can show it", "308(a)(1)", R),
  c("We have written security policies that staff can get to", "316"),
  c("One named person is in charge of security", "308(a)(2)"),
  c("Staff know what happens if they break the rules", "308(a)(1)", R),
  c("Someone regularly looks at login and activity records", "308(a)(1)", R),
];
const people = [
  c("Each person can open only what their job needs", "308(a)(4)(i)"),
  c("We've written down how someone gets access, and how it's changed", "308(a)(4)(ii)", A),
  c("Logins are shut off when someone leaves", "308(a)(3)", A),
  c("Everyone has had security training, the owner included", "308(a)(5)"),
  c("Staff know who to tell when something looks wrong, and we write it down", "308(a)(6)", R),
];
const vendors = [
  c("We have a signed agreement with each company that handles patient information for us", "308(b)(3)", R),
];
const badDay = [
  c("We have backups we can restore from", "308(a)(7)", R),
  c("We have a written plan to get lost records back", "308(a)(7)", R),
  c("We know how we'd keep records safe while working through an emergency", "308(a)(7)", R),
  c("We've tested those plans", "308(a)(7)", A),
];
const rooms = [
  c("Computers are placed and secured so visitors can't use or read them", "310(b), (c)"),
  c("Old drives, phones and copiers are wiped or destroyed", "310(d)", R),
  c("We track where devices go when they move or leave", "310(d)", A),
];
const computers = [
  c("Each person has their own login", "312(a)(2)(i)", R),
  c("We can still reach records in an emergency", "312(a)(2)(ii)", R),
  c("Screens sign out when nobody is there", "312(a)(2)(iii)", A),
  c("Stored patient information is encrypted", "312(a)(2)(iv)", A),
  c("Our systems keep a record of who did what", "312(b)"),
  c("We confirm people are who they say they are before they get in", "312(d)"),
  c("Patient information is protected when we send it", "312(e)(1)"),
  c("It's encrypted when we send it", "312(e)(2)(ii)", A),
];

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="This is the HIPAA Security Rule in plain words, for an office of ten or fewer. Check a box only if it's true today and you could show someone. The links go to the rule itself."
      sources={[G.hipaaWho, G.whoIsCovered, G.hipaaFlexible, G.hipaaRisk, G.hipaaPhysical, G.hipaaTechnical, G.hipaaWritten, G.hhsRisk, G.hhsCloud, G.hhsEmail, G.hipaaBreach, G.caBreachLaw, G.caClinics, G.caMedical, G.riskTool, G.hhsProposal, G.hhsPrivacyChange]}
      related={["ai-for-healthcare-practices-sonoma-county", "first-day-lost-laptop-suspicious-login", "how-to-back-up-your-small-business-data"]}
      next={{ title: "Want to go through it with someone?" }}
      sections={[
        {
          title: "Does HIPAA cover your office?",
          body: (
            <>
              <P>
                HIPAA covers health care providers who send health information electronically for things like claims to health
                plans or coverage checks, even when a billing service does it for them. <Cite s={G.hipaaWho} />
              </P>
              <P>
                If your office never does any of that, HIPAA may not cover you. California has its own medical privacy law. It
                covers licensed providers such as dentists, therapists and chiropractors, and it doesn&apos;t depend on how you bill.{" "}
                <Cite s={G.caMedical} />
              </P>
              <P>
                Not sure? <Src s={G.whoIsCovered}>This free question and answer tool</Src>{" "}from the Centers for Medicare and
                Medicaid Services helps you find out.
              </P>
            </>
          ),
        },
        {
          title: "Two words on this list",
          body: (
            <>
              <P>
                <strong className="font-semibold text-white">Required</strong>{" "}means do it.
              </P>
              <P>
                <strong className="font-semibold text-white">Addressable</strong>{" "}doesn&apos;t mean optional. You do it if it&apos;s
                reasonable for your office. If it isn&apos;t, you write down why, and use another safeguard where that&apos;s reasonable.{" "}
                <Cite s={G.hipaaFlexible}>164.306(d)</Cite>
              </P>
              <P>
                Lines with neither word are standards. You have to meet them, but the rule leaves you more room on how. An office
                can weigh its size and its costs. Being small doesn&apos;t excuse it.
              </P>
            </>
          ),
        },
        {
          title: "The checklist",
          body: (
            <>
              <H>Your risks and your policies</H>
              <Checklist items={paperwork} />
              <H>Your people</H>
              <Checklist items={people} />
              <H>Outside companies</H>
              <Checklist items={vendors} />
              <P>
                That can include practice software, email, cloud backup, billing and IT help. A storage company counts even if the
                files are encrypted and it can&apos;t read them. <Cite s={G.hhsCloud} />
              </P>
              <H>If something goes wrong</H>
              <Checklist items={badDay} />
              <H>Rooms and devices</H>
              <Checklist items={rooms} />
              <H>Computers and logins</H>
              <Checklist items={computers} />
              <P>
                This list leaves out some smaller parts of the rule, and it doesn&apos;t cover the Privacy Rule. Finishing it doesn&apos;t
                prove you&apos;ve met HIPAA.
              </P>
            </>
          ),
        },
        {
          title: "If you only have an hour",
          body: (
            <>
              <P>We&apos;d start here. This is our advice, not an order set by the rule.</P>
              <List
                items={[
                  <>
                    Add a second step to email and records logins. The Security Rule doesn&apos;t name it, but it&apos;s one of the most
                    useful things you can do. <TextLink href="/blog/why-your-business-needs-mfa">Here&apos;s how</TextLink>.
                  </>,
                  "End shared logins at the front desk.",
                  "Restore one file from your backup, to see that it works.",
                  "Look at your list of users, and shut off anyone who has left.",
                  <>
                    Download <Src s={G.riskTool} />. It walks a small or medium office through the risk part. Using it isn&apos;t
                    required, and it doesn&apos;t prove you&apos;ve met the rule.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "How often, and how long to keep it",
          body: (
            <>
              <P>
                The rule sets no yearly deadline for the risk analysis or for training. HHS says to keep the analysis going and
                look again when things change, such as new technology, new owners or an incident. <Cite s={G.hhsRisk} />{" "}We suggest
                once a year, and whenever something big changes.
              </P>
              <P>
                Keep each policy for six years after you write it or stop using it, whichever is later. That&apos;s for your policies
                and security records, not patient charts. <Cite s={G.hipaaWritten}>164.316(b)(2)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Your website and your email",
          body: (
            <>
              <P>
                Having a website or using email doesn&apos;t bring you under HIPAA by itself. But if HIPAA covers you, a form on your
                site that collects health details is part of the picture. The company that runs the form may need a signed
                agreement.
              </P>
              <P>
                The simplest fix is to ask for less. A name, a phone number and “call me about an appointment” is enough for most
                offices.
              </P>
              <P>
                HHS says the Security Rule doesn&apos;t forbid sending patient information by email. It has to be protected, and you
                have to write down how you decided. <Cite s={G.hhsEmail} />
              </P>
            </>
          ),
        },
        {
          title: "If patient information gets out",
          body: (
            <>
              <P>
                HIPAA says to tell the people affected without unreasonable delay, and no later than 60 days after you find out.{" "}
                <Cite s={G.hipaaBreach} />{" "}California has a separate law for computer records, with a 30-day limit.{" "}
                <Cite s={G.caBreachLaw} />{" "}Both can apply, so plan around the shorter one.
              </P>
              <P>
                Some state-licensed clinics must report within 15 business days. <Cite s={G.caClinics} />{" "}Ask your attorney
                whether that&apos;s you.
              </P>
            </>
          ),
        },
        {
          title: "What's changing",
          body: (
            <>
              <P>
                HHS proposed a stronger Security Rule in January 2025. As of December 23, 2026 it isn&apos;t final, and the current
                rule still applies. <Cite s={G.hhsProposal} />
              </P>
              <P>
                A separate Privacy Rule change was published in November 2026. Offices have until July 19, 2027 to follow it.
                Your privacy notice and your steps for records requests may need an update. <Cite s={G.hhsPrivacyChange} />
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

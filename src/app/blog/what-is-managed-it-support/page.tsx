import { TextLink } from "@/components/compliance";
import { HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, List, Named, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "what-is-managed-it-support";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="Managed IT means you pay a company a set fee each month to look after your computers, instead of calling someone when one breaks. A company that does this is often called an MSP, for managed service provider."
      sources={[G.ftcParts, ...(HEALTH ? [G.hipaaRisk] : [])]}
      related={["how-to-choose-an-it-company-sonoma-county", "free-antivirus-vs-managed-security-small-business", "cloud-vs-local-server-small-business"]}
      next={{ title: "Not sure which kind of help you need?" }}
      sections={[
        {
          title: "What the fee usually covers",
          body: (
            <>
              <P>There&apos;s no standard list, so two quotes with the same name can be very different. Many include:</P>
              <List
                items={[
                  "Help by phone or screen share when something goes wrong",
                  "Updates for Windows or Mac and common programs",
                  "Software on each computer that reports problems back to them",
                  "Antivirus, and sometimes email filtering",
                  "Backups, sometimes with testing",
                  "Adding and removing staff accounts",
                ]}
              />
              <P>New computers, big projects, visits and after-hours work are often extra.</P>
            </>
          ),
        },
        {
          title: "Managed, or call when it breaks?",
          body: (
            <Table
              caption="Managed IT and pay-as-you-go compared"
              head={["", "Managed", "Call when it breaks"]}
              body={[
                ["You pay", "The same amount each month", "By the hour or the job"],
                ["Good for", "Offices that stop working when the computers do", "One or two people with simple needs"],
                ["The catch", "You pay in quiet months too", "Nobody is checking updates or backups in between"],
                ["Ask about", "What's extra, and how to cancel", "How soon they can come, and what the hourly rate is"],
              ]}
            />
          ),
        },
        {
          title: "How it's priced",
          body: (
            <>
              <P>
                Most quotes are per person or per computer, each month, and some add a setup fee. We don&apos;t post a going rate here,
                because we don&apos;t have one we can back up. Get two or three quotes, and make sure they answer the same things:
              </P>
              <List
                items={[
                  "How many people and computers it covers, and what one more costs",
                  "Whether visits are included",
                  "The hours, and what a call outside them costs",
                  "How long you're signed up for, and the notice to leave",
                  "Who owns the software licenses if you go",
                ]}
              />
            </>
          ),
        },
        {
          title: "Does it take care of the security rules?",
          body: (
            <>
              <P>
                Not by itself. It can handle a lot of what a security plan calls for, like updates and backups. But the FTC rule
                asks for a written plan, a person in charge and staff training. <Cite s={G.ftcParts} />
                {HEALTH && <>{" "}HIPAA asks for a risk analysis and written policies. <Cite s={G.hipaaRisk} /></>}
              </P>
              <P>
                Ask the company if it does any of those. If it doesn&apos;t, someone in your office has to, or you can hire that part
                out. The duty stays with your office either way.
              </P>
            </>
          ),
        },
        {
          title: "When you may not need it",
          body: (
            <Named
              items={[
                { name: "It's just you", body: "With one or two computers, automatic updates and a tested backup, paying by the job can be enough." },
                { name: "Your software is all online", body: "There's less to look after. You still need someone to manage logins and devices." },
                { name: "You already have someone good", body: "Ask them to write down what they do each month. You may only be missing the paperwork." },
              ]}
            />
          ),
        },
        {
          title: "How our Upkeep is different",
          body: (
            <P>
              Upkeep isn&apos;t managed IT. Each month we check that the items in your security plan are still in place and keep your
              records current. We don&apos;t watch your systems around the clock or run a help desk. Plenty of offices could use both.{" "}
              <TextLink href="/services">See what we do</TextLink>.
            </P>
          ),
        },
      ]}
    />
  );
}

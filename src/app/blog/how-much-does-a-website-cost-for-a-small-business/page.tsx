import { TextLink } from "@/components/compliance";
import { EMAIL } from "@/content/compliance/contact";
import { FTC_OFFICES, HEALTH, TAX_OR_HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, List, Named, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "how-much-does-a-website-cost-for-a-small-business";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead={`If you build it yourself, a few hundred dollars a year. If you hire someone, it depends on how many pages you need, who writes them, and what the site has to do. Most small ${TAX_OR_HEALTH.replace(" or ", " and ")} offices need less website than they're quoted for.`}
      sources={[G.squarespacePrices, ...(HEALTH ? [G.hipaaWho, G.hipaaRisk] : []), G.ftcParts]}
      related={["how-to-choose-an-it-company-sonoma-county", "small-business-cybersecurity-threats-sonoma-county", "google-workspace-vs-microsoft-365-small-business"]}
      next={{
        title: "Already a client and need website help?",
        body: (
          <>
            Tell us what you want to change and we&apos;ll give you a price in writing. You can also email{" "}
            <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink>.
          </>
        ),
      }}
      sections={[
        {
          title: "Doing it yourself",
          body: (
            <>
              <P>
                Site builders charge by the month. As one example, Squarespace&apos;s plans ran from $19 to $99 a month, paid yearly, when
                we looked on December 23, 2026. <Cite s={G.squarespacePrices} />{" "}A simple office site doesn&apos;t need the plans made for
                online stores.
              </P>
              <P>
                The bigger cost is your time. Plan on writing the words, choosing photos and fixing things later. For a one-page
                site with your services, hours and phone number, that&apos;s a reasonable trade.
              </P>
            </>
          ),
        },
        {
          title: "Hiring someone",
          body: (
            <>
              <P>
                We don&apos;t quote a typical price here, because the range is wide and we don&apos;t have good numbers to back one up. Get two
                or three quotes for the same list of pages. These are what move the price.
              </P>
              <Table
                caption="What changes the price of a website"
                head={["Costs less", "Costs more"]}
                body={[
                  ["Three to five pages", "A page for every service and town"],
                  ["You write the words", "They interview you and write it"],
                  ["Your own photos", "A photographer"],
                  ["A layout they've used before", "A design made from scratch"],
                  ["A phone number and a short form", "Booking, payments or a client login"],
                ]}
              />
            </>
          ),
        },
        {
          title: "What you keep paying for",
          body: (
            <Named
              items={[
                { name: "The web address", body: "Paid yearly. Register it in your office's name, with a login you hold." },
                { name: "Hosting", body: "The service that keeps the site online. A site builder includes it." },
                { name: "Updates", body: "Some kinds of site need regular security updates. Ask who does them and what it costs." },
                { name: "Changes", body: "Ask what a small edit costs, or whether you can make it yourself." },
              ]}
            />
          ),
        },
        {
          title: "Keep private information off it",
          body: (
            <>
              <P>
                For a {TAX_OR_HEALTH}{" "}office, this matters more than the design. A form on your site can end up in an email inbox, with
                the form company, and with the company that hosts the site.
              </P>
              <List
                items={[
                  "Ask for a name, a phone number and a good time to call. That's all most offices need.",
                  `Don't ask for Social Security numbers${HEALTH ? ", tax papers, symptoms or insurance details" : " or tax papers"} on a regular contact form.`,
                  `Send people to your client ${HEALTH ? "or patient " : ""}portal for anything private.`,
                  HEALTH && <>
                    If HIPAA covers your office and a form does collect patient information, the form company may need a business
                    associate agreement. <Cite s={G.hipaaRisk}>164.308(b)</Cite>
                  </>,
                  <>
                    For {FTC_OFFICES}{" "}offices, a company that receives client information through your site is a vendor you have to
                    check. <Cite s={G.ftcParts}>314.4(f)</Cite>
                  </>,
                ].filter((i) => i !== false)}
              />
            </>
          ),
        },
        {
          title: "Questions for a designer",
          body: (
            <List
              items={[
                "Will we own the site, the words, the photos and the web address?",
                "Can we see sites you've built that are still running?",
                "What happens to the site if we stop paying you?",
                "Will it work on a phone, and for people who use a keyboard or a screen reader?",
                "Where do the messages from our form go, and who can read them?",
              ]}
            />
          ),
        },
        {
          title: "Do we build websites?",
          body: (
            <P>
              For people who are already clients, yes. Our main work is security plans and setup for small offices, so if a website is
              all you need, a web designer is the better call. <TextLink href="/web-design-sonoma-county">More on website help</TextLink>.
            </P>
          ),
        },
      ]}
    />
  );
}

import type { Metadata } from "next";
import {
  ButtonLink, CallToAction, CompliancePage, NamedList, PageHeader, PriceTable, Prose, Section, TextLink,
} from "@/components/compliance";
import { BOOKING_URL } from "@/content/compliance/contact";
import { HEALTH } from "@/content/compliance/open";
import { unlistedMetadata } from "@/content/compliance/pageMetadata";
import { newsletterPrices } from "@/content/compliance/prices";

// Reachable by its address only. Not in the menu or sitemap, and kept out of search.
export const metadata: Metadata = unlistedMetadata({
  path: "/services/email-marketing",
  title: "Email Newsletters for Your Customers | Copper Bay Tech",
  description: "We write and send a newsletter to people who asked to hear from you. Month to month, and the list stays yours.",
});

const included = [
  { name: "Writing", body: "You tell us what's new. We draft the email, and it goes out only after you approve it." },
  { name: "Design", body: "One plain template with your name and logo, used for every email." },
  { name: "Sender settings", body: "We set up the records that show mail providers the email is really from you." },
  { name: "Your list", body: "We bring in the people who asked to hear from you, and take off anyone who opts out." },
  { name: "A short report", body: "Once a month: how many went out, how many clicked, and what we'd try next." },
];

export default function NewsletterPage() {
  return (
    <CompliancePage>
      <PageHeader
        title="A newsletter for your customers"
        lead={
          <>
            We write it, you approve it, and we send it. This is separate from our main work, which is{" "}
            <TextLink href="/services">security plans and setup</TextLink>.
          </>
        }
        actions={<ButtonLink href={BOOKING_URL}>Ask about a newsletter</ButtonLink>}
      />
      <Section title="What's included">
        <NamedList items={included} />
      </Section>
      <Section tint title="Prices" lead="Month to month. You can stop at any time.">
        <PriceTable rows={newsletterPrices} caption="Newsletter prices" />
      </Section>
      <Section title="Who can be on the list">
        <Prose>
          <p>
            People who signed up, and your own customers. We don&apos;t send to bought or copied lists. Every email has a
            way to opt out and your mailing address, which{" "}
            <TextLink href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business">the CAN-SPAM Act</TextLink>{" "}
            asks for.
          </p>
          <p>
            The email account and the list are in your name. If you stop, you keep both. The email company bills you
            directly for its own fee.
          </p>
          <p>
            {HEALTH ? "Tax and health" : "Tax"}{" "}offices: don&apos;t build a list from client {HEALTH && "or patient "}records without checking your rules
            first.
          </p>
        </Prose>
      </Section>
      <CallToAction check="phone" title="Ask about a newsletter" body="Call, or book a time. We'll tell you if it's worth doing for your office." />
    </CompliancePage>
  );
}

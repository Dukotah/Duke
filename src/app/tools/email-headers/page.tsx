import EmailHeadersTool from "@/components/tools/EmailHeadersTool";
import { breadcrumbSchema } from "@/components/JsonLd";
import { CallToAction, CompliancePage, PageHeader, PlainList, Section } from "@/components/compliance";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SITE_URL } from "@/config/site";

export const metadata = pageMetadata({
  path: "/tools/email-headers",
  title: "Check a Suspicious Email's Headers | Copper Bay Tech",
  description: "Paste an email's headers to see where it came from and whether it passed SPF, DKIM and DMARC. It runs in your browser and sends us nothing.",
});

const find = [
  "Gmail: open the email, press the three dots beside Reply, then “Show original.”",
  "Outlook on the web: open the email, press the three dots, then “View” and “View message source.”",
  "Outlook for Windows, older version: open the email in its own window, then File, then Properties.",
];

export default function EmailHeadersPage() {
  return (
    <CompliancePage
      schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Free tools", url: `${SITE_URL}/tools` }, { name: "Email header reader" }])]}
    >
      <PageHeader
        title="See where an email really came from"
        lead="Every email carries hidden lines called headers. They show which servers sent it and whether it passed the usual checks. Paste them below to read them in plain words."
      />
      <Section title="Read the headers">
        <EmailHeadersTool />
      </Section>
      <Section title="Where to find them" lead="Open the email, but don't click anything inside it. Menus change, so yours may look a little different.">
        <PlainList items={find} />
      </Section>
      <CallToAction
        check="phone"
        title="Not sure about an email?"
        body="Call the person it claims to be from, using a number you already have. If your office needs a plan for this kind of thing, call us and we'll go through the free check with you."
      />
    </CompliancePage>
  );
}

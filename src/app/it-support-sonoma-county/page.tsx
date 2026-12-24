import type { Metadata } from "next";
import { breadcrumbSchema, serviceSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CompliancePage,
  NamedList,
  PageHeader,
  PlainList,
  Section,
  TextLink,
  styles,
} from "@/components/compliance";
import { EMAIL, HOURS, PHONE, PHONE_HREF, REPLY_TIME } from "@/content/compliance/contact";
import { OFFICE_KINDS } from "@/content/compliance/open";
import { SITE_URL } from "@/config/site";

const URL = `${SITE_URL}/it-support-sonoma-county`;
const TITLE = "IT Support for Current Clients | Copper Bay Tech";
const DESCRIPTION =
  "How Copper Bay Tech's current IT clients in Sonoma County get help: who to call, when, and what to have ready.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Copper Bay Tech",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const helpWith = [
  { name: "Computers and printers", body: "Setting up new ones, fixing slow or broken ones, and retiring old ones safely." },
  { name: "Wi-Fi and network", body: "Dropped connections, weak spots, and a separate network for guests." },
  { name: "Email and files", body: "Google Workspace, Microsoft 365, shared folders and backups." },
  { name: "People coming and going", body: "New logins when someone starts. Logins shut off the day someone leaves." },
];

const haveReady = [
  "What you were doing, and what you saw. The exact words of any message help",
  "When it started, and whether anything changed that day",
  "Which computer or person it affects",
  "Whether anyone is stuck and can't work",
];

export default function ItSupportPage() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({ name: "IT support for current clients", description: DESCRIPTION, url: URL, areaServed: "Sonoma County, California" }),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "IT support" }]),
      ]}
    >
      <PageHeader
        title="IT support for our current clients"
        lead={
          <>
            If something isn&apos;t working, call. You&apos;ll get Duke, or his voicemail. Leave a message and he&apos;ll
            get back to you {REPLY_TIME}.
          </>
        }
        actions={<ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>}
        note={<>{HOURS}. If it can wait, email <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink>.</>}
      />

      <Section title="What to have ready">
        <PlainList items={haveReady} />
        <p className={styles.BODY}>
          Please don&apos;t email a password, a login code, or a client or patient file. We won&apos;t ask for them.
        </p>
      </Section>

      <Section title="If it looks like a break-in">
        <p className={styles.BODY}>
          Take that computer off the internet and leave it on. Don&apos;t delete anything. Then call us from a different
          phone or computer. If we don&apos;t pick up, leave a message and{" "}
          <TextLink href="/cybersecurity-small-business#something-wrong">follow these steps</TextLink>. Don&apos;t wait
          for us.
        </p>
      </Section>

      <Section title="What we help with" lead="What's covered depends on your agreement with us. Nothing on this page changes it.">
        <NamedList items={helpWith} />
      </Section>

      <Section
        tint
        title="Not a client yet?"
        lead={
          <>
            Our main work now is <TextLink href="/services">security plans and setup</TextLink>{" "}for small{" "}
            {OFFICE_KINDS}{" "}offices. If you need general IT help, call and ask. We&apos;ll tell you if it&apos;s something we can
            take on.
          </>
        }
      />
    </CompliancePage>
  );
}

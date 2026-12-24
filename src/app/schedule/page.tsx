import { breadcrumbSchema } from "@/components/JsonLd";
import { CompliancePage, PageHeader, Section, Steps, TextLink } from "@/components/compliance";
import { HOURS, PHONE, PHONE_HREF, REPLY_TIME } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SITE_URL } from "@/config/site";
import ScheduleClient from "./ScheduleClient";

export const metadata = pageMetadata({
  path: "/schedule",
  title: "Book a Call | Copper Bay Tech",
  description: "Ask for a free call about your office's security plan. Pick a day and time, or leave it open, and Duke confirms by email.",
});

const next = [
  { title: "Duke confirms a time", body: `He writes back ${REPLY_TIME}. If your time is taken, he'll suggest another.` },
  { title: "You talk", body: "He asks what kind of office you have and what's already in place. You can go through the free check on the call if you like." },
  { title: "You decide", body: "If you want help, you get a price in writing before any work starts. If you don't, that's the end of it." },
];

export default function SchedulePage() {
  return (
    <CompliancePage schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Book a call" }])]}>
      <PageHeader
        title="Book a call"
        lead={
          <>
            The call is free, and you&apos;ll talk to Duke, who also does the work. If you&apos;d rather not fill in a form, call{" "}
            <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink>, {HOURS}.
          </>
        }
      />
      <Section title="Ask for a time">
        <ScheduleClient />
      </Section>
      <Section tint title="What happens next">
        <Steps items={next} />
      </Section>
    </CompliancePage>
  );
}

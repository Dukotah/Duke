import type { Metadata } from "next";
import { ButtonLink, CompliancePage, PageHeader, Section, Steps } from "@/components/compliance";
import { PHONE, PHONE_HREF, REPLY_TIME } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/thank-you",
    title: "Message Received | Copper Bay Tech",
    description: `We got your message. Duke will reply ${REPLY_TIME}.`,
  }),
  robots: { index: false, follow: false },
};

// Say nothing about the auto-reply. The server skips it for anyone who has opted out.
const next = [
  { title: `Duke replies ${REPLY_TIME}`, body: `He reads and answers every message himself. If you don't hear from him, call ${PHONE}.` },
  { title: "You decide what's next", body: "That could be the free check, a price in writing, or nothing at all." },
];

export default function ThankYou() {
  return (
    <CompliancePage>
      <PageHeader
        title="We got your message"
        lead="Thank you. If it can't wait, call. Please don't reply with passwords, or anything about a client or patient."
        actions={
          <>
            <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
            <ButtonLink href="/" look="second">Go to the home page</ButtonLink>
          </>
        }
      />
      <Section title="What happens next">
        <Steps items={next} />
      </Section>
    </CompliancePage>
  );
}

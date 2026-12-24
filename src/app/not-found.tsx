import type { Metadata } from "next";
import { ButtonLink, CompliancePage, PageHeader, TextLink } from "@/components/compliance";
import { PHONE, PHONE_HREF } from "@/content/compliance/contact";

export const metadata: Metadata = {
  title: "Page Not Found | Copper Bay Tech",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <CompliancePage>
      <PageHeader
        title="We can't find that page"
        lead={
          <>
            It may have moved, or it may be gone. The menu above has the main pages, or call{" "}
            <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink>.
          </>
        }
        actions={
          <>
            <ButtonLink href="/">Go to the home page</ButtonLink>
            <ButtonLink href="/services" look="second">See what we do</ButtonLink>
          </>
        }
      />
    </CompliancePage>
  );
}

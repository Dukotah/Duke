import { breadcrumbSchema, faqSchema } from "@/components/JsonLd";
import {
  ButtonLink, CallToAction, CompliancePage, PageHeader, QuestionList, ResponsibilityNote, Section, TextLink,
} from "@/components/compliance";
import { PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { ALL_SOURCES_READ } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";
import { allQuestions, groups } from "./content";

export const metadata = pageMetadata({
  path: "/faq",
  title: "Common Questions | Copper Bay Tech",
  description: "Plain answers about written security plans: who needs one, what a small office can skip, passwords, IT people, prices and what happens if something goes wrong.",
});

export default function FaqPage() {
  return (
    <CompliancePage
      schema={[faqSchema(allQuestions), breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Common questions" }])]}
    >
      <PageHeader
        title="Common questions"
        lead="What to know before you let someone into your office. If yours isn't here, call and ask."
        actions={<ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>}
      />
      {groups.map((g) => (
        <Section key={g.title} title={g.title}>
          <QuestionList items={g.items} />
          {g.title === "The rules" && (
            <>
              <ResponsibilityNote kind="all" />
              <p className="text-sm leading-relaxed text-zinc-400">We last read the linked rules on {ALL_SOURCES_READ}.</p>
            </>
          )}
          {g.title === "Prices" && (
            <p><TextLink href="/pricing">See the full price list</TextLink></p>
          )}
        </Section>
      ))}
      <CallToAction check="phone" />
    </CompliancePage>
  );
}

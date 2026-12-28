import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbSchema } from "@/components/JsonLd";
import { CallToAction, CompliancePage, JumpLinks, PageHeader, Section } from "@/components/compliance";
import { H3, LINK } from "@/components/compliance/styles";
import { HEALTH, TAX_ONLY, TAX_OR_HEALTH } from "@/content/compliance/open";
import { SITE_URL } from "@/config/site";
import GuideCards from "./_guides/GuideCards";
import GuideSearch from "./_guides/GuideSearch";
import { guides, openGroups, startWith } from "./_guides/library";

const URL = `${SITE_URL}/blog`;
const TITLE = `Security Guides for ${HEALTH ? "Tax and Health" : "Small Tax"} Offices | Copper Bay Tech`;
const DESCRIPTION =
  `Plain guides to security plans, logins, backups and bad days, written for small ${TAX_OR_HEALTH.replace(" or ", " and ")} offices. The rules are linked, so you can check us.`;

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

export default function GuidesPage() {
  return (
    <CompliancePage
      schema={[
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Guides",
          description: DESCRIPTION,
          url: URL,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: guides.map((g, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: g.title,
              url: `${URL}/${g.slug}`,
            })),
          },
        },
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Guides" }]),
      ]}
    >
      <PageHeader
        title="Security guides for small offices"
        lead="Written for the person who runs the office, not for a computer expert. Where a guide says what a rule asks for, it links to the rule. You can do everything in here without hiring us."
      />
      <JumpLinks items={openGroups.map((g) => ({ id: g.id, label: g.title }))} />
      <Section wide title="Find an answer">
        <GuideSearch guides={guides.map(({ slug, title, description }) => ({ slug, title, description }))} />
        <h3 className={H3}>Or start with one of these</h3>
        <GuideCards slugs={startWith} />
      </Section>
      {openGroups.map((group, i) => (
        <Section wide key={group.id} id={group.id} title={group.title} tint={i % 2 === 0}>
          <ul className="grid gap-x-14 border-b border-hairline md:grid-cols-2">
            {guides
              .filter((g) => g.group === group.id)
              .map((g) => (
                <li key={g.slug} className="border-t border-hairline py-5">
                  <h3 className={H3}>
                    <Link href={`/blog/${g.slug}`} className={LINK}>{g.title}</Link>
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-zinc-300">{g.description}</p>
                </li>
              ))}
          </ul>
        </Section>
      ))}
      <CallToAction check={TAX_ONLY ? "online" : "phone"} title="Not sure where to start?" />
    </CompliancePage>
  );
}

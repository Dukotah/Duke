import { Fragment } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPostingSchema, breadcrumbSchema } from "@/components/JsonLd";
import {
  CallToAction,
  CompliancePage,
  ResponsibilityNote,
  SourcesLine,
  TextLink,
} from "@/components/compliance";
import { H1, H2, LEAD, SMALL, WIDTH } from "@/components/compliance/styles";
import { BUILDER_URL } from "@/content/compliance/contact";
import type { Source } from "@/content/compliance/sources";
import { BUSINESS_NAME, SITE_URL } from "@/config/site";
import { guideBySlug, longDate } from "./library";
import { linkIsUp } from "./posting";
import { ALL_SOURCES_READ } from "@/content/compliance/sources";

const urlOf = (slug: string) => `${SITE_URL}/blog/${slug}`;

/** The metadata for one guide. Export it from the page as `metadata`. */
export function guideMetadata(slug: string): Metadata {
  const g = guideBySlug(slug);
  const title = `${g.tabTitle} | Copper Bay Tech`;
  return {
    title,
    description: g.description,
    alternates: { canonical: urlOf(slug) },
    openGraph: {
      title,
      description: g.description,
      url: urlOf(slug),
      siteName: "Copper Bay Tech",
      type: "article",
      publishedTime: g.posted,
      modifiedTime: g.updated,
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
  };
}

export type GuideSection = { title: string; body: React.ReactNode };

const idOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Contents({ sections }: { sections: GuideSection[] }) {
  return (
    <ul className="space-y-2.5 text-[0.9375rem] leading-snug">
      {sections.map((s) => (
        <li key={s.title}>
          <a href={`#${idOf(s.title)}`} className="text-zinc-300 underline-offset-4 hover:text-copper-bright hover:underline">
            {s.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * One guide, top to bottom. The short answer goes in `lead`. `next` is the one
 * thing we ask the reader to do; tax guides point at the online check, and the
 * rest at the phone.
 */
export default function GuidePage({
  slug,
  lead,
  answer,
  sections,
  sources,
  related,
  next,
  read = ALL_SOURCES_READ,
}: {
  slug: string;
  lead: React.ReactNode;
  /** The direct answer in one to three sentences, for a guide whose title is a question. */
  answer?: React.ReactNode;
  sections: GuideSection[];
  sources: readonly Source[];
  /** Slugs of guides to read after this one. */
  related: string[];
  next?: { title: string; body?: React.ReactNode };
  /** The day this guide's sources were last read, if not the usual one. */
  read?: string;
}) {
  if (!linkIsUp(`/blog/${slug}`)) notFound();
  const g = guideBySlug(slug);
  return (
    <CompliancePage
      schema={[
        {
          ...blogPostingSchema({
            title: g.title,
            description: g.description,
            url: urlOf(slug),
            datePublished: g.posted,
            dateModified: g.updated,
          }),
          author: { "@type": "Organization", name: BUSINESS_NAME, url: SITE_URL },
        },
        breadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/blog` },
          { name: g.title },
        ]),
      ]}
    >
      <article>
        <header className="border-b border-hairline">
          <div className={`${WIDTH} py-10 sm:py-14`}>
            <p className="text-[0.9375rem]">
              <TextLink href="/blog">All guides</TextLink>
            </p>
            <h1 className={`${H1} mt-6 max-w-3xl`}>{g.title}</h1>
            <p className={`${LEAD} mt-5`}>{lead}</p>
            <p className={`${SMALL} mt-5`}>
              {g.posted === g.updated ? (
                <>Posted <time dateTime={g.posted}>{longDate(g.posted)}</time></>
              ) : (
                <>
                  Updated <time dateTime={g.updated}>{longDate(g.updated)}</time>. First posted{" "}
                  <time dateTime={g.posted}>{longDate(g.posted)}</time>
                </>
              )}
            </p>
          </div>
        </header>

        {answer && (
          <div className="border-b border-hairline bg-ink-1">
            <div className={`${WIDTH} py-8 sm:py-10`}>
              <h2 className="text-lg font-semibold text-copper-bright">The short answer</h2>
              <div className="mt-2 max-w-[56ch] font-[family-name:var(--font-body)] text-xl leading-relaxed text-white sm:text-[1.375rem]">
                {answer}
              </div>
            </div>
          </div>
        )}

        <div className={`${WIDTH} grid gap-x-16 gap-y-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_15rem]`}>
          <nav aria-label="On this page" className="lg:order-last">
            <details className="rounded-md border border-hairline px-4 py-3 lg:hidden">
              <summary className="cursor-pointer font-semibold text-white">On this page</summary>
              <div className="mt-3 pb-1"><Contents sections={sections} /></div>
            </details>
            <div className="sticky top-24 hidden lg:block">
              <p className="mb-3 text-sm text-zinc-400">On this page</p>
              <Contents sections={sections} />
            </div>
          </nav>

          <div className="min-w-0 max-w-[44rem] space-y-12">
            {sections.map((s, i) => (
              <Fragment key={s.title}>
                <section id={idOf(s.title)} className="scroll-mt-6 space-y-5">
                  <h2 className={H2}>{s.title}</h2>
                  {s.body}
                </section>
                {/* Tax guides only: the builder is for tax offices. Once, partway down a long guide, and never to someone having a bad day. */}
                {g.kind === "tax" && g.group !== "bad" && sections.length > 3 && i === 1 && (
                  <p className="border-y border-hairline py-5 text-[1.0625rem] leading-relaxed text-zinc-300">
                    <TextLink href={BUILDER_URL} className="font-semibold">Write your own security plan</TextLink>{" "}
                    in three short screens. You get a draft as a Word file. It&apos;s free, and you don&apos;t give an email.
                  </p>
                )}
              </Fragment>
            ))}
            <ResponsibilityNote kind={g.kind} />
            <SourcesLine sources={sources} read={read} />
            <section className="border-t border-hairline pt-8">
              <h2 className="text-lg font-semibold text-white">Read next</h2>
              <ul className="mt-3 space-y-2.5 text-[1.0625rem]">
                {related.filter((r) => linkIsUp(`/blog/${r}`)).map((r) => (
                  <li key={r}><TextLink href={`/blog/${r}`}>{guideBySlug(r).title}</TextLink></li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
      <CallToAction check={g.kind === "tax" ? "online" : "phone"} {...next} />
    </CompliancePage>
  );
}

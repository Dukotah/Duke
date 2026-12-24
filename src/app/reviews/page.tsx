import type { Metadata } from "next";
import { breadcrumbSchema } from "@/components/JsonLd";
import {
  ButtonLink, CallToAction, CompliancePage, NamedList, PageHeader, Prose, Section, TextLink,
} from "@/components/compliance";
import { PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { GOOGLE_REVIEW_URL, SITE_URL } from "@/config/site";
import { REAL_REVIEWS, hasRealReviews, reviewsSchema } from "@/lib/reviews";

const live = hasRealReviews();

// Kept out of search until there is a real, approved review to show.
export const metadata: Metadata = {
  ...pageMetadata({
    path: "/reviews",
    title: "Reviews | Copper Bay Tech",
    description: "Reviews of Copper Bay Tech, and how to check us out before you hire us.",
  }),
  robots: { index: live, follow: live },
};

const checks = [
  { name: "Look us up", body: "Search for Copper Bay Tech yourself and call the number you find, not one from a message." },
  { name: "Start with the free check", body: "You'll see how we work before you spend anything, and you keep the list." },
  { name: "Ask to see the price first", body: "You get it in writing, with what we'd do, before any work starts." },
  { name: "Check our reading of the rules", body: "Our pages link to the rule itself, so you can read it and see if we have it right." },
];

export default function ReviewsPage() {
  const schema = reviewsSchema();
  return (
    <CompliancePage
      schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Reviews" }]), ...(schema ? [schema] : [])]}
    >
      <PageHeader
        title="Reviews"
        lead={
          live
            ? "Every review here is from a real client who said we could post it."
            : "We don't have any reviews posted here yet. When we do, each one will be from a real client who said yes to it, and it will say what kind of work we did."
        }
        actions={<ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>}
      />
      {live && (
        <Section title="What clients say">
          <ul className="divide-y divide-hairline border-y border-hairline">
            {REAL_REVIEWS.map((r) => (
              <li key={`${r.author} ${r.date}`} className="py-6">
                <figure>
                  <blockquote className="max-w-[62ch] text-lg leading-relaxed text-zinc-300">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="mt-3 text-[0.9375rem] text-zinc-400">
                    <span className="font-semibold text-white">{r.author}</span>, {r.business}, {r.city}. {r.rating} out of 5
                    {r.source ? `, ${r.source}` : ""}.
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section title={live ? "Other ways to check us" : "How to check us until then"}>
        <NamedList items={checks} />
      </Section>
      {GOOGLE_REVIEW_URL && (
        <Section title="Already a client?">
          <Prose>
            <p>
              You can <TextLink href={GOOGLE_REVIEW_URL}>leave a review on Google</TextLink>. Please say what kind of work
              we did for you. Leave out anything about your own clients, patients or security setup.
            </p>
          </Prose>
        </Section>
      )}
      <CallToAction check="phone" />
    </CompliancePage>
  );
}

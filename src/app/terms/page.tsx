import { breadcrumbSchema } from "@/components/JsonLd";
import { CompliancePage, PageHeader, PlainList, Prose, Section, TextLink } from "@/components/compliance";
import { EMAIL } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SITE_URL } from "@/config/site";

const UPDATED = "December 28, 2026";

export const metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Use | Copper Bay Tech",
  description: "The terms for using the Copper Bay Tech website and its free tools. Paid work has its own written agreement.",
});

export default function TermsPage() {
  return (
    <CompliancePage schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Terms of use" }])]}>
      <PageHeader
        title="Terms of use"
        lead="These terms cover this website and its free tools. If you hire us, the written agreement we both sign covers that work."
        note={`Last updated ${UPDATED}.`}
      />
      <Section title="Using this site">
        <Prose>
          <p>
            By using copperbaytech.com, you agree to these terms. If you don&apos;t agree, please don&apos;t use the site.
            &ldquo;We&rdquo; and &ldquo;us&rdquo; mean Copper Bay Tech.
          </p>
        </Prose>
      </Section>
      <Section title="Information, not advice">
        <Prose>
          <p>
            The pages, guides and tools here are general information. They aren&apos;t legal, tax or insurance advice, and
            using them doesn&apos;t make us your adviser. Rules change. Read the rule we link to, and ask an attorney how
            it applies to your office.
          </p>
          <p>
            Your office stays responsible for its own security and for following the rules that cover it. Copper Bay Tech
            is a private business. No government agency has reviewed or approved this site.
          </p>
        </Prose>
      </Section>
      <Section title="The free tools">
        <Prose>
          <p>
            A result shows what you told the tool, or what it could see. It can be wrong or incomplete, and it doesn&apos;t
            show that you&apos;ve met any rule.
          </p>
          <p>
            A plan, letter or form that a tool writes is a draft, built from your answers. We don&apos;t check it. Read it,
            correct it, and ask an attorney about anything you&apos;re unsure of before you sign it or rely on it. You may
            change it and use it for your own office.
          </p>
          <p>
            When you use a tool, please don&apos;t:
          </p>
        </Prose>
        <PlainList
          items={[
            "Enter someone else's password or private details",
            "Enter a website address that you don't own or have permission to check",
            "Use it to test or get into systems without permission",
            "Overload it, or try to get around its limits",
          ]}
        />
      </Section>
      <Section title="Prices on this site">
        <Prose>
          <p>
            Posted prices can change, and they aren&apos;t an offer you can accept online. The price that counts is the
            one we give you in writing before work starts.
          </p>
        </Prose>
      </Section>
      <Section title="Our content">
        <Prose>
          <p>
            We own the text, design and code on this site, apart from what belongs to others. You may print or share a
            page for use in your own office. Please ask before you republish it or sell it.
          </p>
        </Prose>
      </Section>
      <Section title="Other companies' services">
        <Prose>
          <p>
            Some parts of the site use other companies&apos; services, and some links lead to other sites. They have their
            own terms and privacy policies, and we aren&apos;t responsible for what they do. Our{" "}
            <TextLink href="/privacy">privacy policy</TextLink> lists the ones that may handle your information.
          </p>
        </Prose>
      </Section>
      <Section title="No warranty">
        <Prose>
          <p>
            The site and tools are provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties of any
            kind, express or implied. That includes implied warranties of merchantability, fitness for a particular
            purpose and non-infringement.
          </p>
        </Prose>
      </Section>
      <Section title="Limits on our liability">
        <Prose>
          <p>
            As far as the law allows, we aren&apos;t liable for indirect, incidental, special, consequential or punitive
            damages from your use of this website, its tools or our services, even if we were told they could happen. Our
            total liability for any claim under these terms is limited to the amount you paid us in the twelve months
            before the claim. If you hired us, what your signed agreement says about this comes first.
          </p>
          <p>Some limits don&apos;t apply everywhere, and nothing here takes away rights the law says you can&apos;t give up.</p>
        </Prose>
      </Section>
      <Section title="Which law applies">
        <Prose>
          <p>
            California law governs these terms. Any dispute about them goes to the courts in Sonoma County, California.
          </p>
        </Prose>
      </Section>
      <Section title="Changes and questions">
        <Prose>
          <p>
            If we change these terms, we&apos;ll post the new version here with a new date. Using the site after that means
            you accept it. Questions? Email <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink>.
          </p>
        </Prose>
      </Section>
    </CompliancePage>
  );
}

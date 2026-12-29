import { breadcrumbSchema } from "@/components/JsonLd";
import {
  ButtonLink, CompliancePage, NamedList, PageHeader, PlainList, Prose, Section, TextLink,
} from "@/components/compliance";
import { BOOKING_URL, EMAIL, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SITE_URL } from "@/config/site";

// Only things that can be checked in the code or in our written procedures. The
// website part is checked by trustPages.test.ts. Don't add a claim about Duke's
// own computers, insurance, contracts or backups until he has confirmed it.

export const metadata = pageMetadata({
  path: "/security",
  title: "How We Protect Your Information | Copper Bay Tech",
  description: "What Copper Bay Tech asks for, what it never asks for, where your details go, and how we handle what we learn about your office.",
});

const dontSend = [
  "Passwords, or the codes sent to your phone",
  "Client or patient names, files, tax returns or records",
  "Social Security numbers",
  "Photos or screenshots that show any of these",
];

const website = [
  { name: "The free online check", body: "Your answers stay in your browser. We can't see them. If you ask us to get in touch, we get your contact details and one number: how many items are open." },
  { name: "Forms and chat", body: "Your message goes to our email and into our customer records. The records are behind a login. Nothing is deleted automatically, so ask us if you want it gone." },
  { name: "The password check", body: "Your password stays in your browser. Only the first five characters of a scrambled code go to the lookup service." },
  { name: "The connection", body: "This site tells browsers to use an encrypted connection every time, so others on the network can't read what you send." },
  { name: "Ads and tracking", body: "There are no advertising or tracking cookies." },
];

const work = [
  { name: "You type the passwords", body: "When something needs a login, you or your staff sign in. We don't need to know the password." },
  { name: "Work is agreed first", body: "Before we work on your computers, we agree on it in writing." },
  { name: "Files stay closed", body: "Please close client and patient files before we sit down at a screen. We don't need to read them." },
  { name: "The proof stays with you", body: "Your office keeps the plan and the records. Our own notes say where each proof is kept, such as “in the office binder,” and not what it shows." },
  { name: "Weak spots stay out of email", body: "If something at your office needs fixing, we'll say there's one thing to go over by phone. We won't put the details in an email." },
  { name: "Answers from a phone check", body: "If we go through the questions by phone, your answers stay on Duke's screen, and he clears them when you're done." },
];

export default function SecurityPage() {
  return (
    <CompliancePage schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "How we protect your information" }])]}>
      <PageHeader
        title="How we protect the information you give us"
        lead="A list of what your office hasn't done yet is sensitive. So we ask for as little as we can, and we keep the details with you."
      />
      <Section title="What not to send us" lead="We'll never ask for these by phone, email or form. If you send one by mistake, tell us so we can delete it.">
        <PlainList items={dontSend} />
      </Section>
      <Section title="On this website">
        <NamedList items={website} />
        <Prose>
          <p>
            Our <TextLink href="/privacy">privacy policy</TextLink> names the companies that run the site, email and
            records for us.
          </p>
        </Prose>
      </Section>
      <Section title="When we work with your office">
        <NamedList items={work} />
      </Section>
      <Section tint title="Make sure it's really us">
        <Prose>
          <p>
            If a call or email says it&apos;s Copper Bay Tech and asks for a password, a code or a client&apos;s name,
            it isn&apos;t us. Don&apos;t answer it. Call{" "}
            <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink>, or look up our number yourself.
          </p>
        </Prose>
      </Section>
      <Section title="What this page doesn't promise">
        <Prose>
          <p>
            Nobody can promise that nothing will ever go wrong, and we don&apos;t. This is our own description of what we
            do. It isn&apos;t an outside review. If you need something in writing for your own records, such as a vendor
            agreement, ask us before any work starts.
          </p>
        </Prose>
      </Section>
      <Section title="Ask, or tell us about a problem">
        <Prose>
          <p>
            Want to know what we hold about you, or have it deleted? Found a security problem on this site? Email{" "}
            <TextLink href={`mailto:${EMAIL}`} className="break-words">{EMAIL}</TextLink>{" "}
            or call. Please don&apos;t put
            private details in the email.
          </p>
        </Prose>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
          <ButtonLink href={BOOKING_URL} look="second">Book a call</ButtonLink>
        </div>
      </Section>
    </CompliancePage>
  );
}

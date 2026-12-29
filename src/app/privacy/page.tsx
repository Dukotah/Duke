import { breadcrumbSchema } from "@/components/JsonLd";
import { CompliancePage, NamedList, PageHeader, PlainList, Prose, Section, SubSection, TextLink } from "@/components/compliance";
import { EMAIL, HOME_BASE } from "@/content/compliance/contact";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SITE_URL } from "@/config/site";

// Every statement here describes what the code does. If a form, a tool or a
// company we use changes, change this page in the same commit.

const UPDATED = "December 28, 2026";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy | Copper Bay Tech",
  description: "What Copper Bay Tech collects when you use this site or contact us, where it goes, how long we keep it, and how to have it deleted.",
});

const youSend = [
  "Your name, business name, email address and phone number",
  "Your message, and the day and time you'd like a call",
  "From the WISP Check, your number of open items, if you choose to send it. Your answers never leave your browser",
];

const builderNote = "The plan builder makes your plan on your own computer. We don't get your answers or the files you download. We only count that someone opened it or downloaded a Word file.";

const automatic = [
  { name: "How you found us", body: "The first page you opened here, and the site or ad link that sent you. We only get this if you send us a form or chat message." },
  { name: "Page visits", body: "Which pages are opened and which buttons are used, counted without cookies." },
  { name: "Your internet address", body: "Used for about ten minutes to stop one sender from flooding our forms. The company that hosts the site may also log it." },
  { name: "Saved in your browser", body: "Your light or dark choice, how you found us, and your answers on the WISP Check. The check has a button that clears your answers. The plan builder keeps a draft in your browser only if you turn that on, and it has a button that erases it. If you go from a small tool, such as the client counter, to the plan builder, what you entered waits in your browser until the builder asks if you want to use it." },
];

const companies = [
  { name: "Vercel", body: "Runs this website and counts page visits." },
  { name: "Cloudflare", body: "Passes email sent to our address on to our inbox. That includes what our forms send us." },
  { name: "Resend", body: "Delivers the emails our forms send." },
  { name: "Upstash", body: "Stores our customer records." },
  { name: "Anthropic", body: "An AI service our customer records system can use to help us draft emails and answer questions about our own list. When we use it, details you sent us may be included." },
  { name: "Google", body: "Our inbox is in Gmail, so it holds the messages you send us. If you use our older website report, Google also gets the web address you type in." },
  { name: "Have I Been Pwned", body: "If you use the password check, it gets the first five characters of a scrambled code, never the password." },
];

export default function PrivacyPolicy() {
  const email = <TextLink href={`mailto:${EMAIL}`} className="break-words">{EMAIL}</TextLink>;
  return (
    <CompliancePage schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Privacy policy" }])]}>
      <PageHeader
        title="Privacy policy"
        lead="What we collect when you use this site or contact us, where it goes, and how to have it deleted. We don't sell or rent it, and we don't share it for anyone else's marketing."
        note={`Last updated ${UPDATED}.`}
      />

      <Section title="Who we are">
        <Prose>
          <p>
            Copper Bay Tech is a one-person business in {HOME_BASE}. We write security plans with small offices and help
            set them up. Reach us at {email}.
          </p>
          <p>
            This policy covers this website and what you send us through it. If you hire us, our written agreement covers
            the work at your office. <TextLink href="/security">How we protect your information</TextLink> says more
            about both.
          </p>
        </Prose>
      </Section>

      <Section title="What you send us">
        <PlainList items={youSend} />
        <Prose>
          <p>{builderNote}</p>
          <p>
            Please don&apos;t send passwords, login codes, or anything about a client or patient. We don&apos;t need them,
            and our forms aren&apos;t the place for them.
          </p>
        </Prose>
      </Section>

      <Section title="What the site collects by itself">
        <NamedList items={automatic} />
        <Prose>
          <p>
            We don&apos;t use advertising or tracking cookies, and we don&apos;t follow you to other sites. Because of
            that, the site works the same whether or not your browser sends a Do Not Track signal.
          </p>
        </Prose>
      </Section>

      <Section title="What we use it for">
        <PlainList
          items={[
            "To answer you and do the work you ask for",
            "To follow up about your question or project",
            "To send the WISP Check reminder emails, if you ticked the box for them",
            "To see which pages help and fix the ones that don't",
          ]}
        />
      </Section>

      <Section title="Where it goes and how long we keep it">
        <Prose>
          <p>
            When you send us a form or chat message, your details go into our customer records, and most forms also email
            them to us.
          </p>
          <p>
            Nothing is deleted automatically. We keep it for as long as we need it for the purposes in this policy, or as
            the law requires. You can ask us to delete it sooner.
          </p>
        </Prose>
        <SubSection title="The reminder box on the WISP Check">
          <Prose>
            <p>
              The result page may offer a box for reminder emails. It starts unticked. If you tick it and press its
              button, we save these in our customer records:
            </p>
          </Prose>
          <div className="my-4">
            <PlainList
              items={[
                "Your name, office name and email, and your phone number if you give one",
                "Your number of open items",
                "The date and time, the page you were on, and the exact wording of the box",
              ]}
            />
          </div>
          <Prose>
            <p>
              We don&apos;t get your answers. To stop the reminders, use the stop link in any of them, or email {email}{" "}
              with the word &ldquo;unsubscribe.&rdquo; That ends our reminder and sales emails to you.
            </p>
          </Prose>
        </SubSection>
      </Section>

      <Section title="Companies that handle it for us" lead="We use other companies to run the site, deliver email and keep our records.">
        <NamedList items={companies} />
        <Prose>
          <p>We may also have to share information if the law requires it.</p>
        </Prose>
      </Section>

      <Section title="Your choices">
        <Prose>
          <p>
            Email {email}{" "}
            to see, correct or delete what we hold about you. We may ask a question or two to be sure
            it&apos;s you.
          </p>
          <p>
            Asking us to delete your details also ends any reminders. Backups may still hold a copy for a while. If you
            asked us to stop emailing you, we keep your email address on our do-not-email list so we don&apos;t email you
            again by mistake.
          </p>
        </Prose>
      </Section>

      <Section title="Children">
        <Prose>
          <p>This site is for businesses. We don&apos;t knowingly collect information from children under 13.</p>
        </Prose>
      </Section>

      <Section title="Changes">
        <Prose>
          <p>If we change this policy, we&apos;ll post the new version here with a new date at the top.</p>
        </Prose>
      </Section>
    </CompliancePage>
  );
}

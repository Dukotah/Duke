import PasswordTool from "@/components/tools/PasswordTool";
import { breadcrumbSchema } from "@/components/JsonLd";
import { CallToAction, CompliancePage, PageHeader, PlainList, Section, Steps, TextLink } from "@/components/compliance";
import { pageMetadata } from "@/content/compliance/pageMetadata";
import { SITE_URL } from "@/config/site";

export const metadata = pageMetadata({
  path: "/tools/password",
  title: "Password Strength and Leak Check | Copper Bay Tech",
  description: "See how strong a password is and whether it shows up in known leaks. The password stays in your browser.",
});

const how = [
  { title: "Your browser scrambles the password", body: "It turns it into a long code called a hash. The password itself goes nowhere." },
  { title: "It sends the first five characters of that code", body: "They go to Have I Been Pwned, a public service that collects leaked passwords. We aren't in the middle." },
  { title: "Your browser compares the list it gets back", body: "The service sends every leaked code that starts the same way. The matching happens on your computer." },
];

const habits = [
  "Use a different password for every account. A password manager can remember them for you.",
  "Four or more random words make a password that is long and still easy to type.",
  "Turn on a second step, like a code on your phone. It helps even when a password gets out.",
];

export default function PasswordPage() {
  return (
    <CompliancePage
      schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Free tools", url: `${SITE_URL}/tools` }, { name: "Password check" }])]}
    >
      <PageHeader
        title="Test a password"
        lead="See how strong a password is, and whether it has turned up in a known leak. If you'd rather not type a real one, try one like it to see the strength. The leak check only works on the exact password."
      />
      <Section title="Try one">
        <PasswordTool />
      </Section>
      <Section
        tint
        title="How the leak check works"
        lead={
          <>
            The lookup uses{" "}
            <TextLink href="https://haveibeenpwned.com/Passwords">Have I Been Pwned</TextLink>. It isn&apos;t ours.
          </>
        }
      >
        <Steps items={how} />
      </Section>
      <Section title="Three habits that help">
        <PlainList items={habits} />
      </Section>
      <CallToAction check="phone" />
    </CompliancePage>
  );
}

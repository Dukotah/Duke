import { TextLink } from "@/components/compliance";
import { HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, H, List, Numbered, P, Src } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "small-business-cybersecurity-threats-sonoma-county";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="A lot of attacks are automatic. They try every address they can find, and they don't check how big the office is. These are five ordinary weak spots, and each has a fix you can start this week."
      sources={[G.irs4557, G.irsBreach, G.nistPasswords, G.windows10]}
      related={["why-your-business-needs-mfa", "free-antivirus-vs-managed-security-small-business", "ransomware-protection-small-business"]}
      sections={[
        {
          title: "1. Fake emails, texts and calls",
          body: (
            <>
              <P>
                The message looks like it&apos;s from someone you deal with. The IRS warns tax offices about ones that pose as a tax
                software company, a storage service, the IRS or a new client. <Cite s={G.irs4557} />
                {HEALTH && " In a health office it might be an insurer, a lab or a supplier."}
              </P>
              <H>What to do</H>
              <List
                items={[
                  "If a message wants a login, a payment or a file, check it another way. Call a number you already have.",
                  "Never change where money is sent because of an email alone.",
                  "Be careful with attachments from new clients. The IRS suggests contacting them first, by phone for example.",
                  "Tell everyone in the office when one comes in. If you got it, others probably did.",
                ]}
              />
            </>
          ),
        },
        {
          title: "2. One password used in many places",
          body: (
            <>
              <P>
                When a shopping site leaks its passwords, people try the same ones on email and bank logins. If yours match, that&apos;s
                all it takes.
              </P>
              <H>What to do</H>
              <List
                items={[
                  "Use a password manager, so every account has its own.",
                  "Make the passwords you do have to remember long. A few unrelated words is easier than symbols. Current federal guidelines favor length over special characters.",
                  <>
                    <TextLink href="/blog/why-your-business-needs-mfa">Add a second step</TextLink>, starting with email.
                  </>,
                ]}
              />
              <P>
                The guidelines are <Src s={G.nistPasswords} />.
              </P>
            </>
          ),
        },
        {
          title: "3. Computers that stopped getting updates",
          body: (
            <>
              <P>
                Updates fix holes that people already know how to use. Windows 10 is the one to look for. Microsoft ended support
                on October 14, 2025, and it no longer gets security fixes unless it&apos;s signed up for Microsoft&apos;s extended updates.{" "}
                <Cite s={G.windows10} />
              </P>
              <H>What to do</H>
              <List
                items={[
                  `Walk around and write down what each computer runs. Don't forget the one attached to the scanner${HEALTH ? " or x-ray" : ""}.`,
                  "Turn on automatic updates for the system and the browser, and restart when they ask.",
                  "Update the router, or replace it if the maker has stopped supporting it.",
                  "Give visitors their own guest Wi-Fi, so their phones and laptops aren't on the office network.",
                  "If an old machine has to stay for one program, keep it off the internet.",
                ]}
              />
            </>
          ),
        },
        {
          title: "4. Lost laptops and phones",
          body: (
            <>
              <P>A laptop left in a car is a small problem if nobody can read it, and a big one if they can.</P>
              <H>What to do</H>
              <List
                items={[
                  "Turn on BitLocker on Windows or FileVault on a Mac. Save the recovery key somewhere else.",
                  "Set a lock screen that comes on by itself.",
                  "Set up tracking and remote lock now, because you can't do it after it's gone.",
                  <>
                    Read <TextLink href="/blog/first-day-lost-laptop-suspicious-login">what to do on the first day</TextLink>.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "5. Accounts nobody closed",
          body: (
            <>
              <P>
                Last year&apos;s helper, the old IT company, the bookkeeper who moved on. Each open login is a way in that nobody is
                watching.
              </P>
              <H>What to do</H>
              <List
                items={[
                  "Open the user list in email, your main software and cloud storage. Shut off anyone who has left.",
                  "Change any password they shared with others, including the Wi-Fi.",
                  "Put the next look on the calendar. We suggest every three months.",
                ]}
              />
            </>
          ),
        },
        {
          title: "If you can only do three things",
          body: (
            <Numbered
              items={[
                { title: "Add a second step to email", body: <p>Everyone in the office, not only the owner.</p> },
                { title: "Restore one file from your backup", body: <p>If you can&apos;t, fix that next.</p> },
                { title: "Shut off old accounts", body: <p>It costs nothing.</p> },
              ]}
            />
          ),
        },
      ]}
    />
  );
}

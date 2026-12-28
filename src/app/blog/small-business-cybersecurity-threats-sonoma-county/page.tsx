import { TextLink } from "@/components/compliance";
import { FTC_OFFICES, HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "small-business-cybersecurity-threats-sonoma-county";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Look for five things: fake messages, one password used in many places, computers that stopped getting updates, laptops
          and phones that aren&apos;t locked down, and logins nobody closed. If you can only do three things, add a second step to email,
          restore one file from your backup and shut off old accounts.
        </>
      }
      lead="For an owner or office manager who wants to know where to look first. Each part has a fix you can start this week."
      read="December 28, 2026"
      sources={[G.irs4557, G.ftcParts, G.nistPasswords, G.windows10]}
      related={["tax-office-risk-assessment-example", "tax-season-security-checklist", "why-your-business-needs-mfa", "ransomware-protection-small-business"]}
      sections={[
        {
          title: "1. Fake emails, texts and calls",
          body: (
            <>
              <P>
                The message looks like it&apos;s from someone you deal with. The IRS warns tax offices about ones that pose as your
                tax software company, your storage service, the IRS, your bank or a new client. It says they often have an urgent
                subject line, such as “Update Your Account Now.” <Cite s={G.irs4557}>Publication 4557, page 9</Cite>
                {HEALTH && " In a health office it might be an insurer, a lab or a supplier."}
              </P>
              <H>What to do</H>
              <List
                items={[
                  "If a message wants a login, a payment or a file, check it another way. Call a number you already have.",
                  "Never change where money is sent because of an email alone.",
                  <>
                    Don&apos;t open attachments from people you don&apos;t know, new clients included. The IRS says to “make contact
                    first by phone, for example.” <Cite s={G.irs4557}>Page 10</Cite>{" "}
                    <TextLink href="/blog/new-client-email-scam-tax-preparer">How to answer a new client email</TextLink>
                  </>,
                  <>
                    Slow down when an email asks for your EFIN papers. Call the company at a number you already have before you send
                    anything.
                    {linkIsUp("/blog/email-asking-for-efin-letter") && (
                      <>
                        {" "}
                        <TextLink href="/blog/email-asking-for-efin-letter">How to tell if the request is real</TextLink>
                      </>
                    )}
                  </>,
                  "Tell everyone in the office when one comes in. Others may have it too.",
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
                When a shopping site leaks its passwords, thieves try the same ones on email and bank logins. If yours match, they can
                get in without guessing.
              </P>
              <H>What to do</H>
              <List
                items={[
                  "Use a password manager, so every account has its own.",
                  <>
                    Make the passwords you have to remember long. Several unrelated words are easier than symbols. Current federal
                    guidelines call for at least 15 characters when a password is the only step. They&apos;re written for government
                    systems, but the advice works in a small office. <Cite s={G.nistPasswords} />
                  </>,
                  <>
                    <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Add a second step to your logins</TextLink>, starting
                    with email. An email account can often be used to reset the other passwords.
                  </>,
                ]}
              />
              {linkIsUp("/blog/tax-office-password-rules") && (
                <P>
                  Our guide to <TextLink href="/blog/tax-office-password-rules">password rules for a tax office</TextLink>{" "}
                  covers how often to change them and how to move from a notebook to a manager.
                </P>
              )}
            </>
          ),
        },
        {
          title: "3. Computers that stopped getting updates",
          body: (
            <>
              <P>
                Updates fix holes that people already know how to use. Windows 10 is the one to look for. Microsoft ended support
                on October 14, 2025. Since then a Windows 10 computer gets security fixes only if it&apos;s signed up for
                Microsoft&apos;s extended updates, and the personal version of that program ends October 12, 2027.{" "}
                <Cite s={G.windows10} />
                {linkIsUp("/blog/windows-10-tax-office") && (
                  <>
                    {" "}
                    <TextLink href="/blog/windows-10-tax-office">How to check yours</TextLink>
                  </>
                )}
              </P>
              <H>What to do</H>
              <List
                items={[
                  `Walk around and write down what each computer runs. Don't forget the one attached to the scanner${HEALTH ? " or x-ray" : ""}.`,
                  "Turn on automatic updates for the system and the browser, and restart when they ask.",
                  "Update the router, or replace it if the maker has stopped supporting it.",
                  "Give visitors their own guest Wi-Fi, so their phones and laptops aren't on the office network.",
                  "If an old machine has to stay for one program, keep it off the internet.",
                  <>
                    Check that <TextLink href="/blog/free-antivirus-vs-managed-security-small-business">the built-in antivirus</TextLink>{" "}
                    is on and updating.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "4. Lost laptops and phones",
          body: (
            <>
              <P>A laptop left in a car is a much smaller problem if nobody can read what&apos;s on it.</P>
              <H>What to do</H>
              <List
                items={[
                  <>
                    <TextLink href="/blog/encrypt-tax-office-computer">Turn on encryption</TextLink>{" "}
                    on every computer, and keep the recovery key somewhere other than that computer.
                  </>,
                  "Set a lock screen that comes on by itself, on phones too.",
                  "Set up tracking and remote lock now. You usually can't add them once the device is gone.",
                  linkIsUp("/blog/first-day-lost-laptop-suspicious-login") ? (
                    <>
                      Print <TextLink href="/blog/first-day-lost-laptop-suspicious-login">what to do on the first day</TextLink>{" "}
                      and keep it off the computer.
                    </>
                  ) : (
                    "Write down who to call if one goes missing. Keep that list on paper."
                  ),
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
                Last year&apos;s helper, the old IT company and the bookkeeper who moved on may all still have a login. If someone
                steals one of those passwords, there may be nobody using the account who would notice.
              </P>
              <H>What to do</H>
              <List
                items={[
                  `Open the user list in email, your ${HEALTH ? "main" : "tax"} software, client portal and cloud storage. Shut off anyone who has left.`,
                  "Change any password they shared with others, including the Wi-Fi.",
                  <>
                    Put the next look on the calendar. We suggest every three months, and on the last day of anyone who leaves.
                    {linkIsUp("/blog/seasonal-staff-logins-tax-season") && (
                      <>
                        {" "}
                        <TextLink href="/blog/seasonal-staff-logins-tax-season">How to handle seasonal logins</TextLink>
                      </>
                    )}
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "What a first look can turn up",
          body: (
            <>
              <P>
                Here are the notes from a made-up four-person tax office. It spent one morning looking for all five. Yours will differ, but
                the notes can be this short.
              </P>
              <Table
                caption="A made-up office's notes on the five problems"
                head={["Problem", "What they found", "What they did"]}
                body={[
                  ["Fake messages", "Two people had received the same “new client” email. Neither had told the other.", "Agreed to forward anything odd to Priya. Reminded everyone to call first."],
                  ["Shared passwords", "The owner used one password for email, the bank and a hotel account.", "Changed all three. Added a second step to email and the bank that day."],
                  ["Missed updates", "Three computers were current. The scanning computer ran Windows 10 and wasn't signed up for extended updates.", "Took it off the internet. Ordered a replacement for January 8."],
                  ["Lost devices", "Both laptops were encrypted. Nobody could find the recovery key for one.", "Saved a new copy of the key and put a printout in the locked file cabinet."],
                  ["Old accounts", "A helper who left in April could still open the client portal.", "Shut it off. Checked the portal's activity list back to April and found no sign-ins."],
                ]}
              />
              <P>
                Keep notes like these with your security plan. They can also be the start of{" "}
                <TextLink href="/blog/tax-office-risk-assessment-example">a risk assessment</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "If you can only do three things",
          body: (
            <>
              <Numbered
                items={[
                  { title: "Add a second step to email", body: <p>Everyone in the office, not only the owner.</p> },
                  {
                    title: "Restore one file from your backup",
                    body: (
                      <p>
                        If you can&apos;t, fix that next.{" "}
                        <TextLink href="/blog/how-to-back-up-your-small-business-data">How to run the test</TextLink>
                      </p>
                    ),
                  },
                  { title: "Shut off old accounts", body: <p>Start with email and the client portal.</p> },
                ]}
              />
              <P>
                This order is our suggestion. For {FTC_OFFICES}{" "}offices, the FTC rule also asks for a second step at login,
                encryption, and limits on who can open client information.{" "}
                <Cite s={G.ftcParts}>314.4(c)(1), (3) and (5)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Signs that someone may already be in",
          body: (
            <>
              <P>Publication 4557 lists warning signs for tax offices. These are some of them.</P>
              <List
                items={[
                  <>
                    The IRS shows more returns filed under your EFIN than you sent.
                    {linkIsUp("/blog/efin-shows-too-many-returns") && (
                      <>
                        {" "}
                        <TextLink href="/blog/efin-shows-too-many-returns">What to do about it</TextLink>
                      </>
                    )}
                  </>,
                  "Clients receive tax transcripts they didn't ask for.",
                  "People reply to emails you never sent.",
                  "The cursor moves or numbers change without anyone touching the keyboard.",
                  "Computers lock you out.",
                ]}
              />
              <P>
                The full list is on page 8 of <Src s={G.irs4557} />.
              </P>
              <P>
                If you see one of these, take that computer off the network, leave it on, and don&apos;t wipe anything. Change your email
                and tax software passwords from a different device. Then call your insurer and your IT person. Tax offices also have to
                report within set times, so read{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
                {linkIsUp("/blog/first-day-lost-laptop-suspicious-login") && (
                  <>
                    {" "}The rest is in <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the first-day steps</TextLink>.
                  </>
                )}
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

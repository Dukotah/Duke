import { TextLink } from "@/components/compliance";
import { FTC_OFFICES, HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, H, List, Named, Numbered, P } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "why-your-business-needs-mfa";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead={`A second step means a password alone won't open the account. You also need something you have, like your phone or a small key. Start with email, then do every program that holds client ${HEALTH ? "or patient " : ""}records.`}
      sources={[G.ftcParts, G.safeguardsWho, ...(HEALTH ? [G.hipaaTechnical] : []), G.cisaRansomware, G.irs4557, G.googleTwoStep, G.microsoftTwoStep]}
      related={["mfa-for-tax-preparers-which-logins", "small-business-cybersecurity-threats-sonoma-county", "first-day-lost-laptop-suspicious-login"]}
      next={{ title: "See which of your logins still need one" }}
      sections={[
        {
          title: "Is it required?",
          body: (
            <>
              <P>
                For {FTC_OFFICES}{" "}offices, yes. The FTC Safeguards Rule asks for it for anyone getting into any information
                system. The person in charge can approve something equal or stronger, in writing. <Cite s={G.ftcParts}>314.4(c)(5)</Cite>
              </P>
              {HEALTH && <P>
                For health offices, the HIPAA Security Rule doesn&apos;t name it. It says to confirm that people are who they claim to
                be, and leaves the method to you. <Cite s={G.hipaaTechnical}>164.312(d)</Cite>{" "}We recommend a second step.
              </P>}
              <P>
                You may see it called MFA, two-factor, 2FA or 2-Step Verification. Two passwords don&apos;t count. It has to be two
                different kinds of proof. <Cite s={G.safeguardsWho}>16 CFR 314.2(k)</Cite>
              </P>
              <P>
                Tax offices: <TextLink href="/blog/mfa-for-tax-preparers-which-logins">which of your logins need one</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Which accounts to do first",
          body: (
            <Numbered
              items={[
                { title: "Email", body: <p>Someone in your email can reset the password on almost everything else.</p> },
                { title: "The password manager, if you use one", body: <p>It opens every other door.</p> },
                { title: "Tax or practice software", body: <p>And the client {HEALTH && "or patient "}portal that goes with it.</p> },
                { title: "Cloud storage and backup", body: <p>Include the account that can delete the backups.</p> },
                { title: "Remote access", body: <p>Anything that lets you use an office computer from somewhere else.</p> },
                { title: "Bank, payroll and your web address", body: <p>Whoever controls your web address can take over its email.</p> },
              ]}
            />
          ),
        },
        {
          title: "Which kind to pick",
          body: (
            <>
              <P>Any second step beats none. If you have a choice, go from the top.</P>
              <Named
                items={[
                  {
                    name: "A passkey or security key",
                    body: (
                      <>
                        You touch a small key, or use your fingerprint or face. It won&apos;t work on a fake login page. CISA, the
                        federal cybersecurity agency, recommends this kind, above all for email. <Cite s={G.cisaRansomware} />
                      </>
                    ),
                  },
                  { name: "An app on your phone", body: "It shows a code or asks you to approve the login. It works without a phone signal if it shows codes." },
                  { name: "A text message", body: "The easiest to start with, and the weakest of the three, because phone numbers can be stolen. Use it if it's all a program offers." },
                ]}
              />
            </>
          ),
        },
        {
          title: "Where the setting is",
          body: (
            <>
              <H>Google Workspace</H>
              <P>
                In the Admin console, go to Security, then Authentication, then 2-step verification. Allow it first. Give people a
                date, help them set it up, and then turn enforcement on. <Cite s={G.googleTwoStep} />
              </P>
              <H>Microsoft 365</H>
              <P>
                In the Microsoft Entra admin center, go to Entra ID, then Overview, then Properties, and choose Manage security
                defaults. Security defaults ask everyone to register for a second step. Newer accounts may have it on already.{" "}
                <Cite s={G.microsoftTwoStep} />
              </P>
              <P>
                Tell people before you turn on either one. An old scanner or program that sends email may stop working, so check
                those the same day.
              </P>
              <H>Everything else</H>
              <P>
                Look under Settings, then Security or Account. If you can&apos;t find it, ask the company. If it has no second step at
                all, write that down and ask yourself whether the program should hold private information.
              </P>
            </>
          ),
        },
        {
          title: "Three habits to teach",
          body: (
            <List
              items={[
                "Never read a code to anyone who calls or texts, whoever they say they are.",
                "If your phone asks you to approve a login you didn't start, say no and change that password.",
                "Tell the office the same day if you lose your phone.",
              ]}
            />
          ),
        },
        {
          title: "If someone loses their phone",
          body: (
            <P>
              Most services give you backup codes when you set this up. Print them and lock them away. Have a second person who can
              manage the account too, so that one lost phone doesn&apos;t lock out the whole office. If a phone goes missing, follow{" "}
              <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the first-day steps</TextLink>.
            </P>
          ),
        },
        {
          title: "Save the proof",
          body: (
            <P>
              Keep a dated list of each program, who uses it and whether the second step is on. A screenshot of the setting is
              good. Never save a code, a password or a backup code with it.
            </P>
          ),
        },
      ]}
    />
  );
}

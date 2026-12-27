import { TextLink } from "@/components/compliance";
import { HEALTH, MORTGAGE } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "first-day-lost-laptop-suspicious-login";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead={`Write down the time, cut off access, then find out what was on it. Call your insurer and an attorney the same day if client ${HEALTH ? "or patient " : ""}information might be involved. Most of what follows can be done from a phone.`}
      sources={[G.ftcBreachGuide, G.irsBreach, G.irsLiaison, G.irs1345, G.safeguardsWho, G.ftcParts, G.ftcReporting, ...(HEALTH ? [G.hipaaBreach, G.hhsReport, G.hhsRansomware] : []), G.caBreachLaw, ...(HEALTH ? [G.caClinics] : []), G.caAttorneyGeneral, G.googleHacked, G.microsoftHacked]}
      related={["tax-office-data-breach-who-to-tell", "ransomware-protection-small-business", "why-your-business-needs-mfa"]}
      next={{
        title: "Get ready before you need this",
        body: "We'll go through plain questions about your office, including who you'd call and whether your laptops are encrypted. If something is happening right now, call your insurer and your IT person first.",
      }}
      sections={[
        {
          title: "Start a log",
          body: (
            <>
              <P>
                On paper or on a computer that isn&apos;t involved, write down when you found out, who noticed and what they saw. Add
                to it as you go: what you did, when, and who you spoke to.
              </P>
              <P>
                The date matters. Under {HEALTH ? "both the FTC rule and HIPAA" : "the FTC rule"}, the clock starts when anyone in the office knows, not only the
                owner. {HEALTH && "HIPAA also counts the day you should have known. "}<Cite s={[{ ...G.ftcParts, label: "16 CFR 314.4(j)" }, ...(HEALTH ? [G.hipaaBreach] : [])]} />
              </P>
            </>
          ),
        },
        {
          title: "If a laptop or phone is missing",
          body: (
            <Numbered
              items={[
                {
                  title: "Change the passwords it knew",
                  body: (
                    <p>
                      Use a different device. Start with email, because email can reset everything else. Then tax or practice
                      software, cloud storage, the password manager and remote access. Choose “sign out everywhere” wherever you
                      see it.
                    </p>
                  ),
                },
                {
                  title: "Lock it from a distance",
                  body: (
                    <p>
                      If tracking was set up, mark it lost and lock it. Take a picture of the last known place and time before you
                      erase anything. Don&apos;t go and get it yourself.
                    </p>
                  ),
                },
                {
                  title: "Find out if it was encrypted",
                  body: (
                    <>
                      <p>
                        This changes what you may have to do next. Look for a record: a saved recovery key, a device list, or a
                        note from whoever set it up. Write down what you find. Also note whether it was fully shut down or only
                        asleep.
                      </p>
                      <p>
                        {HEALTH && (
                          <>
                            For health offices, HHS says a laptop that was encrypted to its standard and fully powered off when it
                            was lost doesn&apos;t call for breach notices. <Cite s={G.hhsRansomware} />{" "}
                          </>
                        )}
                        The FTC rule is about unencrypted
                        information, and it counts encrypted information as unencrypted if the key was taken too.{" "}
                        <Cite s={G.safeguardsWho}>16 CFR 314.2(m)</Cite>
                      </p>
                    </>
                  ),
                },
                {
                  title: "List what was on it",
                  body: (
                    <p>
                      Files saved on the desktop, downloads, synced folders, email, and any paper in the same bag. Note whose
                      information it was, if you can.
                    </p>
                  ),
                },
                {
                  title: "Report it to the police",
                  body: <p>Get the report number. Your insurer will likely ask for it.</p>,
                },
              ]}
            />
          ),
        },
        {
          title: "If there's a strange login",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Don't click the alert",
                    body: (
                      <p>
                        It might be the scam. Open the account the way you normally do and look at recent activity from there.
                      </p>
                    ),
                  },
                  {
                    title: "Shut the person out",
                    body: (
                      <p>
                        From a clean device, block the account or change its password, then sign it out everywhere. In an office
                        account, your administrator can suspend it. <Cite s={[G.googleHacked, G.microsoftHacked]} />
                      </p>
                    ),
                  },
                  {
                    title: "Look for what they left behind",
                    body: (
                      <>
                        <p>A new password doesn&apos;t undo these. Check for:</p>
                        <List
                          items={[
                            "Email rules that forward, hide or delete messages",
                            "A forwarding address you don't know",
                            "A phone or app added as a second step",
                            "Other apps connected to the account",
                            "A recovery phone or email that isn't yours",
                          ]}
                        />
                      </>
                    ),
                  },
                  {
                    title: "Save the evidence",
                    body: (
                      <p>
                        Take pictures of the sign-in history, the rules and any messages before you delete them. The history
                        doesn&apos;t last forever.
                      </p>
                    ),
                  },
                  {
                    title: "See what they reached",
                    body: (
                      <p>
                        Check sent mail, and any files the account could open. If messages went out in your name, phone the people
                        who got them. Call them, because someone may still be reading the email.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If a computer itself is acting strangely, unplug it from the network and turn off its Wi-Fi, but leave it on. The
                FTC&apos;s advice is not to turn machines off until an expert has looked, since that can lose evidence.{" "}
                <Cite s={G.ftcBreachGuide} />
              </P>
            </>
          ),
        },
        {
          title: "Make these calls today",
          body: (
            <List
              items={[
                "Your insurer. Ask before you hire anyone, because some policies make you use their experts.",
                "An attorney, to tell you which notices apply to you.",
                "Your IT person, if you have one.",
                <>
                  Tax offices: your IRS Stakeholder Liaison, if client information may have been stolen. If you e-file
                  individual returns, the IRS says you must report no later than the next business day after you confirm
                  it (<Src s={G.irs1345}>Publication 1345</Src>, page 6). <Src s={G.irsLiaison}>Find the number and your state&apos;s email address</Src>, and
                  read <Src s={G.irsBreach}>what to have ready</Src>. Your tax software company should hear too.
                </>,
              ]}
            />
          ),
        },
        {
          title: "Who else may need to know, and by when",
          body: (
            <>
              <P>
                Not every lost laptop is a breach, and these don&apos;t all apply to everyone. Use the table to talk it through with
                your attorney. The days are outside limits, not targets.
              </P>
              <Table
                caption="Breach notices and deadlines"
                head={["Who", "When", "Which offices"]}
                body={[
                  [
                    "IRS",
                    <>As soon as possible, and no later than the next business day after you confirm it. <Cite s={G.irs1345} /></>,
                    "Tax offices that e-file individual returns",
                  ],
                  [
                    "California residents affected",
                    <>Within 30 days of finding out, with limited exceptions. <Cite s={G.caBreachLaw} /></>,
                    "Any business with unencrypted personal information on computers",
                  ],
                  [
                    "California Attorney General",
                    <>
                      Within 15 days of telling residents, if more than 500 were told. <Cite s={G.caBreachLaw} />{" "}
                      <Src s={G.caAttorneyGeneral}>Where to file</Src>
                    </>,
                    "Same as above",
                  ],
                  [
                    "FTC",
                    <>
                      As soon as possible, and within 30 days, if 500 or more consumers&apos; unencrypted information was taken.{" "}
                      <Src s={G.ftcReporting}>How to file</Src>
                    </>,
                    MORTGAGE ? "Tax and mortgage" : "Tax offices",
                  ],
                  ...(HEALTH ? [[
                    "Patients",
                    <>Without unreasonable delay, and within 60 days. <Cite s={G.hipaaBreach} /></>,
                    "Offices covered by HIPAA. Paper records count too",
                  ],
                  [
                    "HHS",
                    <>
                      Within 60 days for 500 or more people. For fewer, within 60 days after the end of the year.{" "}
                      <Src s={G.hhsReport}>Where to file</Src>
                    </>,
                    "Offices covered by HIPAA",
                  ],
                  [
                    "State health department",
                    <>Within 15 business days. <Cite s={G.caClinics} /></>,
                    "Some state-licensed clinics. Ask your attorney if that's you",
                  ]] : []),
                ]}
              />
              <P>
                Tax offices:{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>{" "}has the
                notices in order, with a call sheet to fill in. If clients live in other states, those states have their own rules.
                {HEALTH && " News outlets may also need a notice in a large HIPAA breach."}
              </P>
            </>
          ),
        },
        {
          title: "What not to do",
          body: (
            <List
              items={[
                "Don't wipe or repair a computer before your insurer or an expert says you can.",
                "Don't tell clients “nothing was taken” until you know.",
                "Don't blame the person who reported it. You want them to tell you next time.",
              ]}
            />
          ),
        },
        {
          title: "Do this before it happens",
          body: (
            <P>
              Encrypt every laptop and save the proof, turn on tracking, and{" "}
              <TextLink href="/blog/why-your-business-needs-mfa">add a second step to email</TextLink>. Then print one page with
              your insurer, attorney, IT person and software companies on it, and keep it by the phone.
            </P>
          ),
        },
      ]}
    />
  );
}

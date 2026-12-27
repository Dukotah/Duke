import { TextLink } from "@/components/compliance";
import { FTC_OFFICES, HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, List, Numbered, P, Src } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "ransomware-protection-small-business";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="Ransomware is software that locks up your files and asks for money to unlock them. A backup it can't reach matters most. If it's on a screen right now, go straight to the first hour."
      sources={[G.cisaRansomware, ...(HEALTH ? [G.hhsRansomware] : []), G.ftcBreachGuide, G.irs4557, G.safeguardsWho, ...(HEALTH ? [G.hipaaBreach] : []), G.fbi]}
      related={["how-to-back-up-your-small-business-data", "first-day-lost-laptop-suspicious-login", "why-your-business-needs-mfa"]}
      next={{
        title: "Check your office before you need to",
        body: "We'll go through plain questions about your backups, logins and updates. You keep the list of what's in place and what isn't yet. If something is happening right now, call your insurer and your IT person first.",
      }}
      sections={[
        {
          title: "The first hour",
          body: (
            <Numbered
              items={[
                {
                  title: "Cut the connection",
                  body: (
                    <p>
                      Unplug the network cable and turn off Wi-Fi on every computer that looks affected. If several are, unplug the
                      router or network box. CISA, the federal cybersecurity agency, says to do this first.{" "}
                      <Cite s={G.cisaRansomware} />
                    </p>
                  ),
                },
                {
                  title: "Leave the computers on, if you can",
                  body: (
                    <p>
                      Turning one off can lose evidence. CISA says to power down only if you can&apos;t get it off the network any other
                      way.
                    </p>
                  ),
                },
                {
                  title: "Keep your backups away",
                  body: <p>Don&apos;t plug in a backup drive to check it. Pause any backup or sync that&apos;s still running.</p>,
                },
                {
                  title: "Take a picture of the screen",
                  body: <p>Get the whole message. Write down the time and which computers show it.</p>,
                },
                {
                  title: "Call, don't email",
                  body: (
                    <p>
                      Whoever did this may be reading your email. Call your insurer, then your IT person and your attorney. Ask the
                      insurer who should do the cleanup before you hire anyone.
                    </p>
                  ),
                },
                {
                  title: "Report it",
                  body: (
                    <p>
                      You can file with <Src s={G.fbi} />. The IRS asks tax offices to contact the FBI and CISA, as well as the
                      IRS itself. <Cite s={G.irs4557} />
                    </p>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Should you pay?",
          body: (
            <P>
              Don&apos;t decide alone, and don&apos;t reply to the message yet. Paying doesn&apos;t mean you&apos;ll get your files back, or that
              copies weren&apos;t kept. CISA suggests asking federal law enforcement first, because for some kinds of ransomware there&apos;s
              already a way to unlock the files. <Cite s={G.cisaRansomware} />
            </P>
          ),
        },
        {
          title: "Is it a breach?",
          body: (
            <>
              <P>
                It may be, even if you get every file back.
                {HEALTH && (
                  <>
                    {" "}For offices covered by HIPAA, HHS says ransomware that locks up patient records is presumed to be a breach,
                    unless you can show a low chance that the information was compromised. <Cite s={G.hhsRansomware} />
                  </>
                )}
              </P>
              <P>
                For {FTC_OFFICES}{" "}offices, the FTC rule {HEALTH && "also "}presumes the information was taken once someone got into it without
                permission, unless you have reliable evidence that it wasn&apos;t. <Cite s={G.safeguardsWho}>16 CFR 314.2(m)</Cite>
              </P>
              <P>
                Ask your attorney. Our guide to{" "}
                <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the first day</TextLink>{" "}has a short table of
                deadlines. Tax offices have a fuller one:{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What helps most beforehand",
          body: (
            <Numbered
              items={[
                {
                  title: "A backup it can't reach",
                  body: (
                    <p>
                      Some ransomware looks for backups and scrambles them too, so keep one copy unplugged or locked against changes.
                      Test it. <TextLink href="/blog/how-to-back-up-your-small-business-data">How to set it up</TextLink>
                    </p>
                  ),
                },
                {
                  title: "A second step on logins",
                  body: (
                    <p>
                      Email and remote access first. <TextLink href="/blog/why-your-business-needs-mfa">How to turn it on</TextLink>
                    </p>
                  ),
                },
                {
                  title: "Updates that install themselves",
                  body: <p>Windows or Mac, the browser, and the router. Replace anything that no longer gets updates.</p>,
                },
                {
                  title: "No open door for remote access",
                  body: (
                    <p>
                      Ask your IT person whether anyone can reach an office computer&apos;s login screen from the internet. CISA says
                      not to leave remote desktop open that way.
                    </p>
                  ),
                },
                {
                  title: "Everyday accounts without full control",
                  body: <p>Use a regular account for daily work and a separate one for installing software.</p>,
                },
                {
                  title: "People who speak up",
                  body: <p>Show staff what a fake email looks like, and thank them for reporting one.</p>,
                },
              ]}
            />
          ),
        },
        {
          title: "Getting back to work",
          body: (
            <>
              <P>
                Find out how it got in and close that gap first. Then wipe and rebuild the affected computers, restore from a clean
                copy, and change every password from a computer you trust.
              </P>
              <List
                items={[
                  "Print this page and keep it with your list of phone numbers. You may not be able to open it later.",
                  "Decide now who makes the calls if you're away.",
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}

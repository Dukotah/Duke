import { cfr } from "@/content/compliance/sources";
import { FTC_OFFICES, HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, List, Named, Numbered, P } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "how-to-back-up-your-small-business-data";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="Keep more than one copy of your files, keep one of them where your computers can't reach it, and try getting a file back. The last part is the one that gets skipped."
      sources={[G.irs4557, ...(HEALTH ? [G.hipaaRisk, G.hhsCloud] : []), G.cisaRansomware, G.oneDriveRestore, G.ftcParts]}
      related={["ransomware-protection-small-business", "cloud-vs-local-server-small-business", "first-day-lost-laptop-suspicious-login"]}
      next={{ title: "Not sure your backup works?" }}
      sections={[
        {
          title: "Syncing isn't a backup",
          body: (
            <>
              <P>
                OneDrive, Google Drive and Dropbox keep the same files in several places. That&apos;s handy, but when a file is deleted
                or scrambled on one computer, the change can copy to all of them.
              </P>
              <P>
                These services do keep older versions for a while. OneDrive, for example, lets a work account go back to any point
                in the last 30 days. <Cite s={G.oneDriveRestore} />{" "}That helps if you notice in time. It won&apos;t help if the account
                itself is closed or taken over, or if you find out in month three.
              </P>
            </>
          ),
        },
        {
          title: "What the rules say",
          body: (
            <>
              {HEALTH && <P>
                If HIPAA covers your office, a backup you can restore from is required, and so is a plan for restoring lost data.{" "}
                <Cite s={G.hipaaRisk}>164.308(a)(7)</Cite>
              </P>}
              <P>
                The FTC rule for {FTC_OFFICES}{" "}offices doesn&apos;t name backups. The IRS does. It tells tax offices to back up to a
                secure place that isn&apos;t connected to the network full time, and to encrypt the copies. <Cite s={G.irs4557} />
              </P>
            </>
          ),
        },
        {
          title: "A setup that works for a small office",
          body: (
            <Numbered
              items={[
                {
                  title: "List what you'd miss",
                  body: (
                    <p>
                      Client {HEALTH && "or patient "}files, tax {HEALTH && "or practice "}software data, email, accounting, and{" "}
                      {HEALTH && "x-rays or "}scans if you have them. Check the computers where someone saves to the desktop.
                    </p>
                  ),
                },
                {
                  title: "Set up an automatic online backup",
                  body: (
                    <p>
                      Use a backup service, not only a synced folder. Set it to run every day by itself and to keep older versions
                      for at least a month.
                      {HEALTH && (
                        <>
                          {" "}Health offices need a signed agreement with the company, even if the files are encrypted.{" "}
                          <Cite s={G.hhsCloud} />
                        </>
                      )}
                    </p>
                  ),
                },
                {
                  title: "Keep a second copy on a drive",
                  body: (
                    <p>
                      Encrypt it. Plug it in to make the copy, then unplug it and lock it up. A drive that&apos;s always connected can be
                      scrambled along with everything else.
                    </p>
                  ),
                },
                {
                  title: "Protect the backup account",
                  body: (
                    <p>
                      Give it its own password and a second step. Someone who can log in to it can delete your copies.
                    </p>
                  ),
                },
                {
                  title: "Turn on failure alerts",
                  body: <p>Send them to a person who reads them. Backups can stop for months without anyone noticing.</p>,
                },
              ]}
            />
          ),
        },
        {
          title: "How to test it",
          body: (
            <>
              <P>
                CISA, the federal cybersecurity agency, says to test backups regularly and keep them offline. <Cite s={G.cisaRansomware} />
                {HEALTH && (
                  <>
                    {" "}For health offices, testing the plan is part of the rule, marked addressable.{" "}
                    <Cite s={{ label: "164.308(a)(7)(ii)(D)", href: cfr(45, "164.308") }} />
                  </>
                )}
              </P>
              <P>A small test takes a few minutes.</P>
              <List
                items={[
                  "Pick a file from last week and one from a few months ago.",
                  "Restore both to a new folder, so you don't write over anything.",
                  "Open them. Check that they're complete.",
                  "Write down the date, what you restored and how long it took.",
                ]}
              />
              <P>
                We suggest doing that every three months. Once a year, ask the bigger question: if every computer here were gone,
                how would we open on Monday?
              </P>
            </>
          ),
        },
        {
          title: "Easy to miss",
          body: (
            <Named
              items={[
                { name: "Cloud software", body: `Ask your tax ${HEALTH ? "or practice " : ""}software company what they back up, how far back it goes, and how you'd get a copy.` },
                { name: "The backup password", body: "Many services can't recover it for you. Keep it sealed, somewhere other than the office computers." },
                { name: "Old backup drives", body: "They hold everything the computers do. Wipe or destroy them, and note the date." },
              ]}
            />
          ),
        },
      ]}
    />
  );
}

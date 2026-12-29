import { TextLink } from "@/components/compliance";
import { HEALTH, listOpen, MORTGAGE } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "cloud-vs-local-server-small-business";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="For most offices of ten or fewer, cloud storage is less to look after. An office server still makes sense if a program you depend on needs one, or if your internet isn't reliable. Neither one is safe by itself."
      sources={[G.ftcParts, ...(HEALTH ? [G.hipaaPhysical, G.hipaaTechnical, G.hhsCloud] : [])]}
      related={["how-to-back-up-your-small-business-data", "google-workspace-vs-microsoft-365-small-business", "how-to-choose-an-it-company-sonoma-county"]}
      next={{ title: "Want a second opinion on your setup?" }}
      sections={[
        {
          title: "What each one is",
          body: (
            <>
              <P>
                An office server is a computer in your building that holds the files everyone shares. Sometimes it also runs your tax{" "}
                {HEALTH && "or practice "}software.
              </P>
              <P>
                With cloud storage, those files are on another company&apos;s computers and you reach them over the internet. Microsoft
                365, Google Workspace and a lot of tax {HEALTH && "and practice "}software work this way.
              </P>
            </>
          ),
        },
        {
          title: "Side by side",
          body: (
            <Table
              caption="Cloud storage and an office server compared"
              head={["", "Cloud", "Office server"]}
              body={[
                ["If the internet goes out", "You may be stuck until it's back", "Files in the office still open"],
                ["If there's a fire or a theft", "Your files are somewhere else", "They're gone, unless a backup is off site"],
                ["Updates and repairs", "The company does its side", "Someone you pay has to do it"],
                ["Working from home", "Built in", "Has to be set up carefully"],
                ["How you pay", "Per person, every month", "A large cost up front, then again when it wears out"],
                ["The usual weak spot", "A stolen password", "Missed updates and untested backups"],
              ]}
            />
          ),
        },
        {
          title: "What you still have to do either way",
          body: (
            <>
              <P>Moving to the cloud moves the files. It doesn&apos;t move your duty to protect them.</P>
              <List
                items={[
                  "A login for each person, with a second step",
                  "Access only to what each job needs, and old accounts shut off",
                  "A backup kept apart from the main copy, and tested",
                  "Encryption on every laptop, because synced files live there too",
                ]}
              />
            </>
          ),
        },
        {
          title: "If you choose the cloud",
          body: (
            <List
              items={[
                <>
                  {listOpen("Tax", MORTGAGE && "mortgage")}{" "}offices: the storage company is one of your vendors. Check that it can protect client
                  information, and that the contract says so. <Cite s={G.ftcParts}>314.4(f)</Cite>
                </>,
                HEALTH && <>
                  Health offices covered by HIPAA: get a business associate agreement first. HHS says you need one even if the
                  company holds only encrypted files and can&apos;t open them. <Cite s={G.hhsCloud} />
                </>,
                `Use a business account. Don't keep client ${HEALTH ? "or patient " : ""}files in someone's personal one.`,
                "Look at the sharing settings. Turn off links that anyone can open.",
              ].filter((i) => i !== false)}
            />
          ),
        },
        {
          title: "If you keep a server",
          body: (
            <List
              items={[
                <>
                  Lock the room or cabinet.
                  {HEALTH && (
                    <>
                      {" "}For health offices, limiting who can get to the equipment is part of the rule. <Cite s={G.hipaaPhysical} />
                    </>
                  )}
                </>,
                "Encrypt its drives, and the backup drives too.",
                "Name the person who installs updates, and have them write down when.",
                "Check whether the maker still supports it. If not, plan the replacement now.",
                "Don't let people sign in to it straight from the internet.",
              ]}
            />
          ),
        },
        {
          title: "How to decide",
          body: (
            <Numbered
              items={[
                { title: "Ask your main software company", body: <p>Some programs need a server. Others have an online version, and it may cost more or do less.</p> },
                { title: "Test your internet on a busy day", body: <p>If you work with {HEALTH && "x-rays or "}large scans, try opening and saving one from the cloud before you commit.</p> },
                { title: "Add up five years", body: <p>Put the monthly fees on one side. Put the server, its replacement and the person who looks after it on the other.</p> },
                { title: "Consider using both", body: <p>Keep the server for the one program that needs it, and move email and documents to the cloud.</p> },
              ]}
            />
          ),
        },
        {
          title: "If you move",
          body: (
            <P>
              Pick a quiet week, not February for a tax office. <TextLink href="/blog/how-to-back-up-your-small-business-data">Make and test a backup</TextLink>{" "}
              first. Copy the files, have each person open the ones they use, and keep the old server unplugged and locked up until
              you&apos;re sure. Then have its drives wiped or destroyed, write down the date, and update your security plan.
            </P>
          ),
        },
      ]}
    />
  );
}

import { FTC_OFFICES, HEALTH, TAX_OR_HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, H, List, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "google-workspace-vs-microsoft-365-small-business";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead={`Both can work for a small ${TAX_OR_HEALTH} office. Choose Microsoft if you live in Excel and Word, or your main software needs them. Choose Google if you mostly work in a browser and want something simpler. How you set it up matters more than which one you pick.`}
      sources={[G.googlePrices, G.microsoftPrices, G.microsoftPlans, ...(HEALTH ? [G.googleHipaa, G.microsoftHipaa] : []), G.googleTwoStep, G.microsoftTwoStep, G.ftcParts]}
      related={["why-your-business-needs-mfa", "cloud-vs-local-server-small-business", "how-to-back-up-your-small-business-data"]}
      next={{ title: "Already using one and not sure it's set up right?" }}
      sections={[
        {
          title: "What they cost",
          body: (
            <>
              <P>
                These are United States list prices for each person, each month, on a yearly plan. We read them on December 23, 2026.
                Paying month to month costs more, and there may be a sale for new accounts.
              </P>
              <Table
                caption="List prices by plan"
                head={["Plan", "Price", "What it adds"]}
                body={[
                  ["Google Business Starter", "$7", "Email, calendar and documents, with 30 GB of storage a person"],
                  ["Google Business Standard", "$14", "More storage, and recorded video meetings"],
                  ["Google Business Plus", "$22", "Vault, which keeps and searches old email, and more control over devices"],
                  ["Microsoft 365 Business Basic", "$7", "Email, Teams and storage, with Word and Excel in the browser and on phones"],
                  ["Microsoft 365 Business Standard", "$14", "Word, Excel and Outlook installed on your computers"],
                  ["Microsoft 365 Business Premium", "$22", "Control over devices, and a business version of Defender"],
                ]}
              />
              <P>
                Sources: <Src s={G.googlePrices} />, <Src s={G.microsoftPrices} />{" "}and <Src s={G.microsoftPlans} />. The Microsoft
                prices include Teams.
              </P>
            </>
          ),
        },
        {
          title: "Which one fits",
          body: (
            <>
              <H>Microsoft 365 is likely the better fit if</H>
              <List
                items={[
                  `Your tax ${HEALTH ? "or practice " : ""}software opens Word, Excel or Outlook`,
                  "You have large or complicated spreadsheets",
                  "Your computers run Windows, and you want to manage them from one place",
                ]}
              />
              <H>Google Workspace is likely the better fit if</H>
              <List
                items={[
                  "Everyone already uses Gmail and is happy with it",
                  "You often work in the same document at the same time",
                  "Nobody in the office wants to look after installed programs",
                ]}
              />
              <P>Ask your main software company before you switch. That usually settles it.</P>
            </>
          ),
        },
        ...(HEALTH ? [{
          title: "For health offices",
          body: (
            <>
              <P>
                If HIPAA covers you, you need a business associate agreement in place before patient information goes in. Both
                companies offer one, and they handle it differently.
              </P>
              <List
                items={[
                  <>
                    Google: an administrator reviews and accepts it in the Admin console. It covers some Google services and not
                    others, and it doesn&apos;t cover add-ons from other companies. <Cite s={G.googleHipaa} />
                  </>,
                  <>
                    Microsoft: it&apos;s part of the online services agreement for customers HIPAA covers. Check the list of services it
                    includes. <Cite s={G.microsoftHipaa} />
                  </>,
                ]}
              />
              <P>Save a copy with your records. The agreement doesn&apos;t set up the account safely. That part is still yours.</P>
            </>
          ),
        }] : []),
        {
          title: `For ${FTC_OFFICES} offices`,
          body: (
            <P>
              Whichever you choose goes on your vendor list. The FTC rule asks for a second login step, limits on who can open what,
              and a contract that covers security. <Cite s={G.ftcParts} />{" "}A personal Gmail or Outlook account doesn&apos;t give you a way
              to control those for the whole office.
            </P>
          ),
        },
        {
          title: "Settings to change on day one",
          body: (
            <List
              items={[
                <>
                  Turn on the second step for everyone. <Cite s={[G.googleTwoStep, G.microsoftTwoStep]} />
                </>,
                "Have two administrators, and don't use those accounts for daily email.",
                "Stop files from being shared with “anyone with the link.”",
                "Block automatic forwarding to outside addresses.",
                "Decide which AI features are on, and who can use them.",
                "Set up a separate backup. Neither one is a full backup by itself.",
              ]}
            />
          ),
        },
        {
          title: "If you switch",
          body: (
            <P>
              Email, calendars, contacts, shared folders and permissions all have to move, and permissions are the easiest to get
              wrong. Do it in a slow week. Keep the old account open until everyone has checked their mail, then close it so there
              isn&apos;t a second copy that nobody watches.
            </P>
          ),
        },
      ]}
    />
  );
}

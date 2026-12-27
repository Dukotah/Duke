import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, Checklist, List, Numbered, P } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "seasonal-staff-logins-tax-season";
export const metadata = guideMetadata(SLUG);

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="Give each seasonal person their own login, only for what they need, after they've been trained. Then shut it all off on their last day. The list you make in January is what makes that last day easy."
      sources={[G.ftcParts, G.irsTemplate, G.irs4557]}
      related={["how-to-fill-in-the-irs-security-plan-template", "mfa-for-tax-preparers-which-logins", "first-day-lost-laptop-suspicious-login"]}
      next={{ title: "Check the rest before the season starts" }}
      sections={[
        {
          title: "What the rule says about seasonal help",
          body: (
            <>
              <P>
                The FTC Safeguards Rule has no separate track for temporary staff. The parts that matter here are the same for
                everyone.
              </P>
              <List
                items={[
                  <>People see only the client information their job needs. <Cite s={G.ftcParts}>314.4(c)(1)</Cite></>,
                  <>Logins need a second step. <Cite s={G.ftcParts}>314.4(c)(5)</Cite></>,
                  <>Staff get security training. <Cite s={G.ftcParts}>314.4(e)</Cite></>,
                ]}
              />
              <P>
                The IRS sample plan adds that new people are trained before they get access. It also has them sign that they&apos;ve
                read the plan. <Cite s={G.irsTemplate} />
              </P>
            </>
          ),
        },
        {
          title: "Before their first day",
          body: (
            <Numbered
              items={[
                {
                  title: "Decide what the job needs",
                  body: (
                    <p>
                      Someone who scans and files may need the document folder and nothing else. Someone at the front desk may
                      need the calendar and the phone. Write it down before you create a login.
                    </p>
                  ),
                },
                {
                  title: "Make a login for each person",
                  body: (
                    <p>
                      Use their name, not “temp1” or “front desk.” With a shared login, you can&apos;t tell who opened a file, and
                      you can&apos;t shut one person out without changing it for all of them. The IRS says not to share passwords
                      among employees. <Cite s={G.irs4557} />
                    </p>
                  ),
                },
                {
                  title: "Set up the second step together",
                  body: (
                    <p>
                      Do it at their desk, on a phone or key that they&apos;ll have with them. Don&apos;t send every code to the
                      owner&apos;s phone. It leads to reading codes out loud, and that&apos;s the habit a scam caller wants.
                    </p>
                  ),
                },
                {
                  title: "Train them, then have them sign",
                  body: (
                    <>
                      <p>
                        Twenty minutes is enough to cover fake emails, passwords, how your office sends files, which AI tools
                        are allowed, and who to tell if something looks wrong.
                      </p>
                      <p>Attachments B and D in the IRS sample plan give you the handout and the sheet to sign.</p>
                    </>
                  ),
                },
                {
                  title: "Add them to the access list",
                  body: (
                    <p>
                      Name, role, what they can open and the date it started. Attachment F in the IRS sample is a blank version.
                      Write down keys, alarm codes and any office laptop too.
                    </p>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "During the season",
          body: (
            <List
              items={[
                "Keep client files off personal laptops, phones and memory sticks. The IRS sample plan suggests the same.",
                "If someone's job changes, change their access that day and note it on the list.",
                "Make it easy to report a mistake. A person who clicked something should tell you in the first minute, not at closing time.",
                <>
                  Once a week, compare the number of returns filed under your EFIN with the number you sent. The IRS recommends a
                  weekly check. It&apos;s in your e-Services account, under EFIN Status. <Cite s={G.irs4557} />
                </>,
              ]}
            />
          ),
        },
        {
          title: "The last day",
          body: (
            <>
              <P>
                The IRS sample plan says to shut off logins at the time someone leaves. Do it while they&apos;re still in the
                building, so they can hand things back and move over any files. Work down this list.
              </P>
              <Checklist
                items={[
                  { item: "Tax software login, including any download or update account" },
                  { item: "Office email. Sign it out of their phone, and decide who gets their messages" },
                  { item: "Client portal and cloud storage, including folders shared to a personal address" },
                  { item: "Remote access to the office" },
                  { item: "Computer login, scheduling, payroll and phone system" },
                  { item: "Any password they knew that others use, such as the Wi-Fi" },
                  { item: "Keys, badge, alarm code and office devices" },
                  { item: "End date written on the access list" },
                ]}
              />
            </>
          ),
        },
        {
          title: "If they're coming back next year",
          body: (
            <>
              <P>
                Shut the login off anyway. Most programs let you suspend an account and keep its history, so it&apos;s quick to turn
                back on. An account nobody uses from May to January is one nobody is watching.
              </P>
              <P>
                When they return, train them again before you turn it on, and have them sign a new sheet with the new date.
              </P>
            </>
          ),
        },
        {
          title: "If you missed someone",
          body: (
            <P>
              It happens. Open the user list in your email, tax software and portal today, and look for names that shouldn&apos;t be
              there. Shut them off and write down the date. Then look at when each one was last used. If it was used after the
              person left, treat it as a suspicious login.
            </P>
          ),
        },
      ]}
    />
  );
}

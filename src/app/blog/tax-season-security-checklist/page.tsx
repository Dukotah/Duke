import { TextLink } from "@/components/compliance";
import { LINK } from "@/components/compliance/styles";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, Example, List, Named, P, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "tax-season-security-checklist";
export const metadata = guideMetadata(SLUG);

const S = {
  efin: {
    label: "the IRS page on looking after your EFIN",
    href: "https://www.irs.gov/tax-professionals/how-to-maintain-monitor-and-protect-your-efin",
  },
  counts: {
    label: "the IRS picture guide to EFIN counts",
    href: "https://www.irs.gov/pub/irs-efile/check_efin_statistics.pdf",
  },
} as const satisfies Record<string, Source>;

const FTC = "FTC rule";
const EFILE = "IRS e-file rule";
const ADVICE = "IRS advice";
const OURS = "Our suggestion";

/** The printable list. The filled-in office below goes through the same jobs in the same order. */
const DAYS: { day: string; jobs: [job: string, from: string][] }[] = [
  {
    day: "Day 1: people",
    jobs: [
      ["List everyone who can get in", FTC],
      ["Shut off old logins in every program", FTC],
      ["Cut access down to what each job needs", FTC],
      ["Replace shared logins", ADVICE],
    ],
  },
  {
    day: "Day 2: logins and computers",
    jobs: [
      ["Check the second step on every login", FTC],
      ["Check encryption on every device and backup", FTC],
      ["Check automatic updates and security software", ADVICE],
    ],
  },
  {
    day: "Day 3: backup",
    jobs: [
      ["Check that the backup ran", ADVICE],
      ["Restore two files and open them", OURS],
    ],
  },
  {
    day: "Day 4: the IRS",
    jobs: [
      ["Check names, address and phone on the e-file application", EFILE],
      ["Write down the EFIN count", ADVICE],
      ["Check that websites collecting tax information are listed", EFILE],
    ],
  },
  {
    day: "Day 5: people again",
    jobs: [
      ["Fill in and print the call sheet", OURS],
      ["Train everyone, 20 minutes", FTC],
      ["Have everyone sign and date", ADVICE],
      ["File this list with the security plan", OURS],
    ],
  },
];

const PRINT_ID = "one-page-list";

/* After "Show only the list" is clicked, printing leaves out everything except the list and what holds it. */
const PRINT_CSS = `@media print {
  body:has(#${PRINT_ID}:target) *:not(:has(#${PRINT_ID})):not(#${PRINT_ID}):not(#${PRINT_ID} *) { display: none !important; }
  body:has(#${PRINT_ID}:target) *:has(#${PRINT_ID}) { display: block !important; margin: 0 !important; padding: 0 !important; border: 0 !important; max-width: none !important; }
  #${PRINT_ID}, #${PRINT_ID} * { color: #000 !important; background: #fff !important; border-color: #777 !important; }
  #${PRINT_ID} { break-inside: avoid; border: 0 !important; padding: 0 !important; }
  #${PRINT_ID} td, #${PRINT_ID} th { padding-top: 0.3rem !important; padding-bottom: 0.3rem !important; font-size: 10.5pt !important; }
}`;

const ON_PAPER = "hidden sm:table-cell print:table-cell";

function PrintableList() {
  return (
    <div id={PRINT_ID} className="scroll-mt-6 rounded-md border border-hairline px-4 py-5 sm:px-6">
      <style dangerouslySetInnerHTML={{ __html: PRINT_CSS }} />
      <p className="text-lg font-semibold text-white">The week before we open</p>
      <p className="mt-3 text-[0.9375rem] leading-loose text-zinc-300">
        Office: ____________________ We open on: ______________
        <br />
        In charge of security: ____________________
      </p>
      <table className="mt-3 w-full text-left text-[0.9375rem] leading-snug">
        <caption className="sr-only">Five days of security jobs, with room for a name and a date</caption>
        <thead>
          <tr className="border-b border-zinc-500 text-sm text-zinc-400">
            <th scope="col" className="py-2 pr-4 font-medium">Job</th>
            <th scope="col" className="py-2 pr-4 font-medium">Comes from</th>
            <th scope="col" className={`w-28 py-2 pr-4 font-medium ${ON_PAPER}`}>Who</th>
            <th scope="col" className={`w-20 py-2 font-medium ${ON_PAPER}`}>Done on</th>
          </tr>
        </thead>
        {DAYS.map((d) => (
          <tbody key={d.day}>
            <tr className="border-b border-hairline">
              <th scope="rowgroup" colSpan={4} className="pb-2 pt-4 font-semibold text-white">{d.day}</th>
            </tr>
            {d.jobs.map(([job, from]) => (
              <tr key={job} className="border-b border-hairline align-top">
                <td className="py-2.5 pr-4 text-zinc-300">{job}</td>
                <td className="py-2.5 pr-4 text-zinc-400">{from}</td>
                <td className={`border-l border-hairline ${ON_PAPER}`} />
                <td className={`border-l border-hairline ${ON_PAPER}`} />
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <p className="mt-4 text-[0.9375rem] leading-loose text-zinc-300">
        Not finished, who has it, and by when: ____________________
      </p>
    </div>
  );
}

function From({ children }: { children: string }) {
  return <strong className="text-white">{children}.</strong>;
}

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Take five days. Shut off old logins, check the second step and encryption, restore a file from your backup, check
          your details with the IRS, then train your staff. Put one person&apos;s name beside each job.
        </>
      }
      lead={
        <>
          For tax offices of 1 to 10 people. If most of this is already set up, allow 30 to 60 minutes a day. That is our
          estimate. There&apos;s a one-page list to print, and one filled in for a made-up office.
        </>
      }
      sources={[
        G.ftcParts,
        G.safeguardsWho,
        G.ftcWritten,
        G.irs4557,
        G.irsTemplate,
        S.efin,
        S.counts,
        G.irs3112,
        G.irs1345,
        G.irsLiaison,
      ]}
      read="December 28, 2026"
      related={[
        "seasonal-staff-logins-tax-season",
        "how-to-back-up-your-small-business-data",
        "efin-shows-too-many-returns",
        "wisp-example-one-person-tax-office",
      ]}
      next={{ title: "Find the gaps before you open" }}
      sections={[
        {
          title: "What the labels mean",
          body: (
            <>
              <Named
                items={[
                  {
                    name: FTC,
                    body: (
                      <>
                        The FTC Safeguards Rule requires it. <Cite s={G.ftcParts} />{" "}
                        The rule covers businesses that prepare tax returns, of any size.{" "}
                        <Cite s={[G.safeguardsWho, G.irsTemplate]} />
                      </>
                    ),
                  },
                  {
                    name: EFILE,
                    body: (
                      <>
                        The IRS requires it of firms it has approved to e-file. <Cite s={G.irs3112} />
                      </>
                    ),
                  },
                  { name: ADVICE, body: "An IRS guide, web page or sample plan suggests it." },
                  { name: OURS, body: "No rule asks for it in these words. We think it's worth doing." },
                ]}
              />
              <P>
                Neither rule names a week before tax season. The order and the timing are our suggestion. You do have to keep
                the protections working all year.
              </P>
            </>
          ),
        },
        {
          title: "Day 1: who works here, and whose login is still on",
          body: (
            <>
              <Named
                items={[
                  {
                    name: "List everyone who can get in",
                    body: (
                      <>
                        <From>{FTC}</From> You have to know which people, devices and systems your office depends on. Write down staff, seasonal
                        help, your IT person, and anyone with a key, such as a cleaner. <Cite s={G.ftcParts}>314.4(c)(2)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Shut off old logins in every program",
                    body: (
                      <>
                        <From>{FTC}</From> Only authorized people may have access, and you must review that from time to time.
                        Open the user list in your tax software, email, client portal, file storage, backup and remote access.
                        Compare each one with your list of people. <Cite s={G.ftcParts}>314.4(c)(1)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Cut access down to what each job needs",
                    body: (
                      <>
                        <From>{FTC}</From> The words are “only to customer information that they need to perform their duties and
                        functions.” Someone who books appointments probably doesn&apos;t need every return.{" "}
                        <Cite s={G.ftcParts}>314.4(c)(1)(ii)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Replace shared logins",
                    body: (
                      <>
                        <From>{ADVICE}</From> Each person should have their own password, and staff shouldn&apos;t share them.{" "}
                        <Cite s={G.irs4557}>Publication 4557, page 6</Cite>
                        {linkIsUp("/blog/tax-office-password-rules") && (
                          <>
                            {" "}
                            <TextLink href="/blog/tax-office-password-rules">What to write about passwords</TextLink>
                          </>
                        )}
                      </>
                    ),
                  },
                ]}
              />
              <P>
                Hiring for the season? Give each new person their own login, only for the work they do, and write down the day
                you&apos;ll shut it off.
                {linkIsUp("/blog/seasonal-staff-logins-tax-season") && (
                  <>
                    {" "}
                    <TextLink href="/blog/seasonal-staff-logins-tax-season">All the steps for seasonal logins</TextLink>
                  </>
                )}
              </P>
            </>
          ),
        },
        {
          title: "Day 2: second step and encryption",
          body: (
            <Named
              items={[
                {
                  name: "Check the second step on every login",
                  body: (
                    <>
                      <From>{FTC}</From> A second step is a code, app or key used after the password. The person in charge of your
                      security can approve something else, but only in writing, and it must be about as strong or stronger.{" "}
                      <Cite s={G.ftcParts}>314.4(c)(5)</Cite>{" "}
                      Sign out and back in to see whether it asks. A program may skip it on a computer it remembers, so also try
                      a private browser window. Here are the{" "}
                      <TextLink href="/blog/mfa-for-tax-preparers-which-logins">12 logins to check</TextLink>.
                      {linkIsUp("/blog/second-step-without-a-smartphone") && (
                        <>
                          {" "}There are{" "}
                          <TextLink href="/blog/second-step-without-a-smartphone">choices for someone with no smartphone</TextLink>{" "}too.
                        </>
                      )}
                    </>
                  ),
                },
                {
                  name: "Check encryption on every device and backup",
                  body: (
                    <>
                      <From>{FTC}</From> Encryption scrambles stored files so a thief can&apos;t read them. If it truly can&apos;t
                      be done, the person in charge must approve another protection that works.{" "}
                      <Cite s={G.ftcParts}>314.4(c)(3)</Cite>{" "}
                      Include laptops, desktops, phones, backup drives and your online backup. If a computer&apos;s encryption is
                      off, make a backup and save the recovery key before you{" "}
                      <TextLink href="/blog/encrypt-tax-office-computer">turn encryption on</TextLink>.
                    </>
                  ),
                },
                {
                  name: "Check automatic updates and security software",
                  body: (
                    <>
                      <From>{ADVICE}</From> Security software should be on every device and update by itself. The IRS also says
                      to install software fixes regularly. <Cite s={G.irs4557}>Publication 4557, pages 4, 5 and 16</Cite>{" "}
                      Restart each computer today so waiting updates can finish. Then open your tax software to make sure it still
                      works. If a computer runs Windows 10, check <TextLink href="/blog/windows-10-tax-office">whether it still gets updates</TextLink>.
                    </>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Day 3: restore a file from backup",
          body: (
            <>
              <Named
                items={[
                  {
                    name: "Check that the backup ran",
                    body: (
                      <>
                        <From>{ADVICE}</From> Find the date of the last good backup. The IRS says to keep a copy somewhere that isn&apos;t
                        connected to your network all the time. It suggests a monthly backup, or more often in filing season.{" "}
                        <Cite s={G.irs4557}>Publication 4557, pages 4 and 12</Cite>{" "}
                        We suggest every day while you&apos;re open.
                      </>
                    ),
                  },
                  {
                    name: "Restore two files and open them",
                    body: (
                      <>
                        <From>{OURS}</From> The FTC rule says to regularly test or monitor your main protections, but it doesn&apos;t
                        name backups. <Cite s={G.ftcParts}>314.4(d)(1)</Cite>{" "}
                        Pick one file from last week and one from last spring. Restore both to a new folder, so you don&apos;t
                        write over anything. Open them, then delete the test copies.
                      </>
                    ),
                  },
                ]}
              />
              <P>
                Do this on day 3, not day 5, so you have two days to fix a backup that failed.{" "}
                <TextLink href="/blog/how-to-back-up-your-small-business-data">How to set up and test a backup</TextLink>
              </P>
            </>
          ),
        },
        {
          title: "Day 4: EFIN details, count and website listing",
          body: (
            <>
              <P>
                Your EFIN is the number the IRS gives your firm to e-file. For all three jobs, type IRS.gov into your browser and
                sign in to e-Services from there. Don&apos;t use a link in an email. If you don&apos;t e-file under your own EFIN,
                skip today.
              </P>
              <Named
                items={[
                  {
                    name: "Check names, address and phone on the e-file application",
                    body: (
                      <>
                        <From>{EFILE}</From> Changes must be sent within 30 days. Look for people who have left, an old address or
                        an old phone number. The IRS says out-of-date details can lead it to make your EFIN inactive.{" "}
                        <Cite s={[G.irs3112, S.efin]} />{" "}
                        If yours already shows as inactive, call the e-help Desk at 866-255-0654.
                        {linkIsUp("/blog/efin-dropped-or-inactive") && (
                          <>
                            {" "}
                            <TextLink href="/blog/efin-dropped-or-inactive">How to get it back</TextLink>
                          </>
                        )}
                      </>
                    ),
                  },
                  {
                    name: "Write down the EFIN count",
                    body: (
                      <>
                        <From>{ADVICE}</From> The EFIN Status page shows how many returns the IRS has received under your number.
                        Write down today&apos;s count, the processing year beside it and the date. An IRS sample screen from
                        2016 shows totals for the year so far, with a year on each row. We found no IRS page that says which
                        day a new year&apos;s count begins, so you may still see last year&apos;s.{" "}
                        <Cite s={[S.efin, S.counts]} />{" "}
                        Once you open, check it every week. The IRS says to contact its e-help Desk, 866-255-0654, if the total is more
                        than you filed. <Cite s={G.irs4557}>Publication 4557, page 9</Cite>{" "}
                        We&apos;d call the same day about any extra returns you can&apos;t explain.
                        {linkIsUp("/blog/efin-shows-too-many-returns") && (
                          <>
                            {" "}
                            <TextLink href="/blog/efin-shows-too-many-returns">How to compare the count</TextLink>
                          </>
                        )}
                      </>
                    ),
                  },
                  {
                    name: "Check that websites collecting tax information are listed",
                    body: (
                      <>
                        <From>{EFILE}</From> If clients type or upload tax information on your website, and you e-file with it, the
                        address must be registered. A new site must be listed before it goes live, and changes are due within three
                        business days. <Cite s={G.irs3112}>Publication 3112, page 14</Cite>{" "}
                        If you link to another company&apos;s portal, the answer is less clear, so ask the e-help Desk.
                        {linkIsUp("/blog/register-tax-website-with-irs") && (
                          <>
                            {" "}
                            <TextLink href="/blog/register-tax-website-with-irs">Which websites to register</TextLink>
                          </>
                        )}
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "Day 5: call sheet and 20 minutes with staff",
          body: (
            <>
              <Named
                items={[
                  {
                    name: "Fill in and print the call sheet",
                    body: (
                      <>
                        <From>{OURS}</From> Print it, because you may not be able to open your files on the day you need it. List
                        your IT person, tax software support, insurer, attorney, the e-help Desk, and the{" "}
                        <TextLink href={G.irsLiaison.href}>IRS Stakeholder Liaison</TextLink>{" "}
                        for your state, who takes data theft reports. There&apos;s a blank contact sheet in{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell after a data breach</TextLink>.
                      </>
                    ),
                  },
                  {
                    name: "Train everyone, 20 minutes",
                    body: (
                      <>
                        <From>{FTC}</From> Security training is required. The rule doesn&apos;t set a length or a date, so the 20
                        minutes is ours. <Cite s={G.ftcParts}>314.4(e)(1)</Cite>{" "}
                        The IRS sample plan trains new people before they can open client information.{" "}
                        <Cite s={G.irsTemplate} />
                      </>
                    ),
                  },
                  {
                    name: "Have everyone sign and date",
                    body: (
                      <>
                        <From>{ADVICE}</From> The IRS sample plan has a form for this, Attachment D, and suggests the owner sign one too.{" "}
                        <Cite s={G.irsTemplate} />{" "}
                        The form says the person has been told about your security plan, so go over the plan first. No plan yet?
                        Have everyone sign and date a list of what you covered instead.
                      </>
                    ),
                  },
                  {
                    name: "File this list with the security plan",
                    body: (
                      <>
                        <From>{OURS}</From> Write what&apos;s unfinished at the bottom, with a name and a date. If the week showed
                        that something in your plan is wrong, fix the plan as well.
                        {linkIsUp("/blog/wisp-log-and-records-to-keep") && (
                          <>
                            {" "}Here&apos;s{" "}
                            <TextLink href="/blog/wisp-log-and-records-to-keep">what else to keep a record of</TextLink>{" "}
                            during the year.
                          </>
                        )}
                      </>
                    ),
                  },
                ]}
              />
              <P>For the 20 minutes, we suggest five points:</P>
              <List
                items={[
                  <>
                    <strong className="text-white">Fake emails.</strong>{" "}
                    Don&apos;t open a link or attachment in a suspicious email, even if it seems to come from a new client, the IRS
                    or the software company. Call first, using a number you looked up yourself. Here is{" "}
                    <TextLink href="/blog/new-client-email-scam-tax-preparer">a routine for new client emails</TextLink>.
                  </>,
                  <>
                    <strong className="text-white">Codes.</strong>{" "}
                    Never read a login code to someone who calls or texts you.
                  </>,
                  <>
                    <strong className="text-white">Client files.</strong>{" "}
                    Show the one way your office sends and receives them.
                  </>,
                  <>
                    <strong className="text-white">Refund accounts.</strong>{" "}
                    If a client emails new bank details, call the number already in the file before you change them.
                  </>,
                  <>
                    <strong className="text-white">Mistakes.</strong>{" "}
                    Say who to tell, and that you want to hear right away. For returns in the 1040 family, e-file providers must
                    report a confirmed security incident to the IRS no later than the next business day.{" "}
                    <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
                  </>,
                ]}
              />
              <P>
                If you work alone, go through the same points yourself and write down the date.
                {linkIsUp("/blog/wisp-training-small-tax-office") && (
                  <>
                    {" "}For a longer session, use our{" "}
                    <TextLink href="/blog/wisp-training-small-tax-office">30-minute training agenda</TextLink>.
                  </>
                )}
              </P>
            </>
          ),
        },
        {
          title: "If a check turns up a problem",
          body: (
            <Table
              caption="What to do when a check finds a problem"
              head={["What you found", "What to do first"]}
              body={[
                [
                  "A former worker's login was used after they left",
                  <>
                    Shut it off, but don&apos;t delete the account or its history. Save what the sign-in history shows. If someone
                    may have opened client files, start{" "}
                    <TextLink href="/blog/tax-office-data-breach-who-to-tell">the calls in our breach guide</TextLink>{" "}that day.
                  </>,
                ],
                [
                  "A login has no second step to turn on",
                  "Ask the maker in writing. Until there is one, keep client information out of it, or have the person in charge approve in writing something about as strong.",
                ],
                [
                  "A computer can't be encrypted",
                  <>
                    Keep client files off it. If you can&apos;t, the person in charge has to approve another protection that works.
                    {linkIsUp("/blog/encrypt-tax-office-computer") && (
                      <>
                        {" "}
                        <TextLink href="/blog/encrypt-tax-office-computer#if-you-truly-can-t-encrypt-something">How to write that down</TextLink>
                      </>
                    )}
                  </>,
                ],
                [
                  "The backup won't restore",
                  "Make a fresh encrypted copy today, then fix the regular backup and test again before you open.",
                ],
                [
                  "The IRS count shows returns you can't explain",
                  "Check your own e-file reports. If the extra returns still make no sense, call the e-help Desk that day.",
                ],
              ]}
            />
          ),
        },
        {
          title: "No plan yet?",
          body: (
            <>
              <P>
                The FTC rule requires a written security plan, often called a WISP. <Cite s={G.ftcWritten} />{" "}
                Our guide has <TextLink href="/blog/what-is-a-wisp#three-ways-to-get-one">four steps for starting today</TextLink>.
                You won&apos;t finish a good plan in an evening. Do those steps first, then use the five days above to close as many
                gaps as you can.
              </P>
              <P>
                To see where you&apos;re headed, read{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">a filled-in plan for a one-person office</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Printable list",
          body: (
            <>
              <P>
                <a href={`#${PRINT_ID}`} className={LINK}>Show only the list when I print</a>. Click that, then print from your
                browser. Write one name beside each job, even if every name is yours.
              </P>
              <PrintableList />
              <P>
                Finishing this list doesn&apos;t mean you&apos;ve done everything in the FTC rule. It leaves out jobs that
                aren&apos;t tied to opening week, such as contracts with the companies that hold your files, encrypting what
                you send, getting rid of old files, and keeping records of who opened what. <Cite s={G.ftcParts} />
              </P>
            </>
          ),
        },
        {
          title: "The list filled in for a made-up office",
          body: (
            <>
              <Example title="A made-up office: three people, opening Monday, January 11, 2027">
                <P>
                  This office is invented. Dana owns it and is in charge of security. Luis prepares returns. Priya works at the
                  front desk from January to April. Their IT person visits when called.
                </P>
              </Example>
              <Table
                caption="The five-day list filled in for a made-up three-person office"
                head={["Job", "Who and when", "What they wrote"]}
                body={[
                  ["List everyone who can get in", "Dana, Jan. 4", "Five people: the three of us, the IT person, and the cleaner, who has a key."],
                  ["Shut off old logins", "Dana, Jan. 4", "Last year's helper could still open the portal. Shut off. Last used in April, before they left."],
                  ["Cut access down", "Dana, Jan. 4", "Priya gets the calendar and the scan folder. No tax software."],
                  ["Replace shared logins", "Dana, Jan. 4", "The front desk used a login called “office.” Priya has her own now, and “office” is off."],
                  ["Second step", "Luis, Jan. 5", "On everywhere except the backup account. Turned it on."],
                  ["Encryption", "Luis, Jan. 5", "On for both laptops, all phones, the backup drive and the online backup. Off on the scanning computer. Made a backup of it, saved the recovery key, turned encryption on. Finished Jan. 6."],
                  ["Updates and security software", "Luis, Jan. 5", "All restarted. Tax software opens."],
                  ["Backup ran", "Luis, Jan. 6", "The online backup stopped on November 12. The card on the account had expired. Fixed. A full copy ran overnight."],
                  ["Restore two files", "Luis, Jan. 7", "One return from last March, one scan from last week. Both opened. Test copies deleted."],
                  ["E-file application", "Dana, Jan. 7", "We changed suites on December 14 and it had the old one. Updated, within the 30 days."],
                  ["EFIN count", "Dana, Jan. 7", "Count and date written in our log. Dana checks every Friday, starting January 15."],
                  ["Websites listed", "Dana, Jan. 7", "Clients fill in a tax form on our site. Its address is listed. Saved a copy of the page."],
                  ["Call sheet", "Dana, Jan. 8", "Printed, one by each phone. The insurance policy number is missing."],
                  ["Training", "Dana, Jan. 8", "All three of us, 9:00 to 9:20."],
                  ["Signatures", "Dana, Jan. 8", "Three signed sheets."],
                  ["File the list", "Dana, Jan. 8", "In the plan folder. Not finished: the policy number. Dana, by January 12."],
                ]}
              />
              <P>
                Six checks turned up a gap in this office&apos;s security or its IRS details: a login left on, a shared login, a backup account with no second step, a computer without encryption, a backup that had stopped, and an old address. Their notes say what was wrong as well as what was fixed. Keep yours
                the same way, and use last year&apos;s list to start next year&apos;s.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

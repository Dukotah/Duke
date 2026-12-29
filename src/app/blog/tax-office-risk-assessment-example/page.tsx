import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "tax-office-risk-assessment-example";
export const metadata = guideMetadata(SLUG);

const NIST_RISK: Source = { label: "NIST SP 800-30", href: "https://csrc.nist.gov/pubs/sp/800/30/r1/final" };

type Level = "Low" | "Medium" | "High";
type Order = "Fix first" | "Set a date" | "Keep watching";

type Risk = {
  name: string;
  where: string;
  happen: string;
  likely: [Level, string];
  bad: [Level, string];
  order: Order;
  inPlace: string;
  open: string;
  fix: string;
  who: string;
  /** Short form for the summary table. */
  date: string;
  from: React.ReactNode;
};

const risks: Risk[] = [
  {
    name: "Someone is tricked into giving up a password",
    where: "Office email, tax software and the client portal.",
    happen:
      "A thief signs in as one of us, reads client papers, and uses them to file false returns. They could also email clients in our name.",
    likely: ["High", "Fake emails reach us most weeks in tax season, and the shared inbox has only a password on it."],
    bad: ["High", "The office inbox holds tax papers from hundreds of clients."],
    order: "Fix first",
    inPlace: "The office computers, the tax software, the portal and each person's own email ask for a second step. The email service filters junk mail.",
    open: "The office inbox that Robin and Jo share has one password and no second step.",
    fix: "End the shared password. Robin and Jo will each open the inbox from their own login, with a second step. Go over fake emails with everyone before the season.",
    who: "Robin. Inbox by December 18, 2026. Training by January 19, 2027.",
    date: "January 19, 2027",
    from: <>The second step and staff training are in the rule. <Cite s={G.ftcParts}>314.4(c)(5) and (e)(1)</Cite></>,
  },
  {
    name: "A login still works after someone leaves",
    where: "Tax software and the shared client folder.",
    happen: "A former worker, or a thief who gets hold of the login, opens client files and nobody notices.",
    likely: ["Medium", "We missed the shut-off once. We trust Terry, but nobody is watching a login that nobody should be using."],
    bad: ["High", "That login can open every client's return."],
    order: "Fix first",
    inPlace: "Everyone has their own login. The tax software keeps a sign-in history.",
    open: "Terry's login from last season was still on when we did this. Terry left on April 17, 2026.",
    fix: "Shut it off today and look through its sign-in history since April. When Terry returns, give access only to the returns Terry is working on. Put the shut-off day on the calendar before the login is turned on.",
    who: "Robin. Shut off December 15, 2026. Next shut-off April 16, 2027.",
    date: "December 15, 2026",
    from: <>Limiting who can get in is in the rule. <Cite s={G.ftcParts}>314.4(c)(1)</Cite></>,
  },
  {
    name: "The laptop is lost or stolen",
    where: "The laptop Chris takes home. It has copies of returns in progress.",
    happen: "Someone finds or steals it and tries to open the files.",
    likely: ["Medium", "It leaves the office two or three times a week."],
    bad: ["Low", "The drive is encrypted, so a thief can't read the files without the login. We would lose a laptop and part of a day."],
    order: "Keep watching",
    inPlace: "Encryption is on. We looked at the setting on December 14. The screen locks after 10 minutes. It asks for a second step at sign-in.",
    open: "Nothing. If encryption were ever off, “how bad” would go up to high.",
    fix: "Accept what's left. Look at the encryption setting in each monthly check.",
    who: "Chris. Next check January 4, 2027.",
    date: "Check January 4, 2027",
    from: <>Encryption is in the rule. <Cite s={G.ftcParts}>314.4(c)(3)</Cite></>,
  },
  {
    name: "Ransomware, a dead drive or a fire takes our files",
    where: "Robin's desktop, which holds the shared client folder, and the backup drive beside it.",
    happen: "We can't open client files in the middle of tax season. With ransomware, which locks files and demands money, the thief may have copied them too.",
    likely: ["Medium", "We have antivirus and automatic updates, but any one of us could open a bad attachment. The desktop is six years old."],
    bad: ["High", "We could be closed for a week or more, and some papers can't be replaced."],
    order: "Fix first",
    inPlace: "Antivirus and automatic updates on every computer. All three desktops are encrypted. A backup runs every night to an encrypted drive.",
    open: "The backup drive is always plugged in, so ransomware could lock it too. A fire would take both. Nobody has ever tried to open a file from it.",
    fix: "Order a second encrypted drive this week. Swap them every Friday and keep the spare in the bank box. Open ten files from the backup to prove it works.",
    who: "Chris. Drive by January 8, 2027. Test by January 15, 2027.",
    date: "January 15, 2027",
    from: (
      <>
        The FTC rule doesn&apos;t mention backups. The IRS says to keep one &ldquo;not connected fulltime to a network.&rdquo;{" "}
        <Cite s={G.irs4557}>Publication 4557, page 4</Cite>
      </>
    ),
  },
  {
    name: "We send papers to the wrong person",
    where: "The portal, email and outgoing mail.",
    happen: "One client gets another client's return, with Social Security numbers and income on it.",
    likely: ["Medium", "It nearly happened in March 2026. Jo found the wrong return in an envelope before it was mailed."],
    bad: ["Medium", "It would affect one family at a time. It would still be serious for them."],
    order: "Set a date",
    inPlace: "Returns go out through the portal unless the client asks for paper.",
    open: "Nobody takes a second look before sending.",
    fix: "Before sending, check the client's name and tax year against the first page. For paper, a second person checks the envelope. Turn off the feature that fills in email addresses for us.",
    who: "Jo. January 8, 2027.",
    date: "January 8, 2027",
    from: (
      <>
        The rule covers disclosure nobody approved, but it doesn&apos;t name these steps. They are our suggestions.{" "}
        <Cite s={G.ftcParts}>314.4(b)</Cite>
      </>
    ),
  },
  {
    name: "Someone gets us to change a client's bank details",
    where: "Email, phone calls and the direct deposit page of the return.",
    happen: "A thief pretends to be a client and asks for a refund to go to a new account. We change it, and the refund is gone.",
    likely: ["Medium", "Jo turned away two odd requests last season. New people may not spot them."],
    bad: ["Medium", "It would cost one client a refund, and it would take a long time to sort out."],
    order: "Set a date",
    inPlace: "Jo asks Robin when a request looks strange.",
    open: "We have no set rule, so it depends on who picks up the phone.",
    fix: "No bank change by email or incoming call. We call the client on the number already in the file. A second person compares the bank numbers with the client's own paper before we e-file.",
    who: "Chris. January 8, 2027. Terry learns the rule on the first day.",
    date: "January 8, 2027",
    from: (
      <>
        The IRS says to review &ldquo;direct deposit information&rdquo; before e-filing.{" "}
        <Cite s={G.irs4557}>Publication 4557, page 4</Cite>{" "}The phone call is our suggestion.
      </>
    ),
  },
  {
    name: "Paper files are seen or taken",
    where: "The file room, the front desk, the printer tray and the bin of papers to shred.",
    happen: "A visitor, a cleaner or a burglar reads or takes client papers.",
    likely: ["Medium", "Papers stay on desks overnight in the busy weeks, and the cleaners are here after we leave."],
    bad: ["Medium", "A few files could go missing from a desk. The bulk of the paper is in the locked room."],
    order: "Set a date",
    inPlace: "The file room is kept locked, and the cleaners don't have that key. The building has an alarm.",
    open: "Nobody checks the desks or the printer at closing. The shred bin has no lid and sits near the front desk.",
    fix: "Move the shred bin into the file room. The last person out moves papers from the desks and the printer into the file room and locks it.",
    who: "Jo. January 8, 2027.",
    date: "January 8, 2027",
    from: (
      <>
        Client information on paper counts, and the rule asks for physical protections where they fit.{" "}
        <Cite s={G.safeguardsWho}>314.2(d)</Cite> <Cite s={G.ftcParts}>314.4(c)(1)</Cite>
      </>
    ),
  },
  {
    name: "A company that holds our files has a break-in",
    where: "The tax software, portal and email companies.",
    happen: "A thief gets our clients' papers from the company. We may find out late.",
    likely: ["Medium", "We can't see inside these companies. We don't know, so we didn't choose low."],
    bad: ["High", "The portal has returns going back to 2019."],
    order: "Fix first",
    inPlace: "We saved the security terms for the tax software and email companies. Both promise to protect client information.",
    open: "We couldn't find that promise in the portal company's terms. The portal also holds old returns nobody needs there.",
    fix: "Ask the portal company for the promise in writing. If it won't give one, choose another portal. Clear old returns off the portal after checking that we have our own copy.",
    who: "Robin. Ask by December 18, 2026. Decide by January 22, 2027.",
    date: "January 22, 2027",
    from: <>Checking outside companies and having a contract are in the rule. <Cite s={G.ftcParts}>314.4(f)</Cite></>,
  },
  {
    name: "Someone gets in through remote access",
    where: "All three desktops, through the program our outside IT person uses to connect.",
    happen: "A thief gets the IT person's password and controls our computers from anywhere, at night, as if sitting at the desk.",
    likely: ["Medium", "The program has a password, but it's always on and has no second step."],
    bad: ["High", "It opens every desktop and the shared client folder."],
    order: "Fix first",
    inPlace: "Only the IT person has the password.",
    open: "Remote access never turns off. We also have no written contract with the IT person about protecting client files.",
    fix: "Turn it off now. Turn it on only while the IT person is working, with a second step. Get a signed contract that says how client files are protected.",
    who: "Robin. Turned off by December 18, 2026. Contract by January 15, 2027.",
    date: "January 15, 2027",
    from: <>The second step and the contract are in the rule. <Cite s={G.ftcParts}>314.4(c)(5) and (f)(2)</Cite></>,
  },
  {
    name: "Old computers and old files we forgot about",
    where: "Two old desktops in the closet, the hard drive inside the leased copier, and paper from 2009 to 2018.",
    happen: "A drive leaves the building with client files still on it, or a thief gets files we had no reason to keep.",
    likely: ["Low", "The closet and file room are locked, and nothing is due to leave until the copier lease ends in June."],
    bad: ["High", "There are years of returns on those drives, and we don't know if they are encrypted."],
    order: "Set a date",
    inPlace: "Locked rooms. Nothing goes out without Robin's say.",
    open: "We have no written rule for how long we keep files. We don't know if the copier keeps copies.",
    fix: "Check tax, state and license rules, then write down how long we keep each kind of file. Move what we must keep. Wipe and destroy the old drives. Ask the copier company how its drive is cleared.",
    who: "Chris. Schedule by January 29, 2027. Old drives by February 26, 2027.",
    date: "February 26, 2027",
    from: <>Encryption and getting rid of old files are in the rule. <Cite s={G.ftcParts}>314.4(c)(3) and (c)(6)</Cite></>,
  },
];

/** One risk, written out. Labels sit beside the words on wide screens. */
function RiskEntry({ n, r }: { n: number; r: Risk }) {
  const rows: [string, React.ReactNode][] = [
    ["Where it is", r.where],
    ["What could happen", r.happen],
    ["How likely", <><strong className="font-semibold text-white">{r.likely[0]}.</strong> {r.likely[1]}</>],
    ["How bad", <><strong className="font-semibold text-white">{r.bad[0]}.</strong> {r.bad[1]}</>],
    ["In place", r.inPlace],
    ["Still open", r.open],
    ["What we'll do", r.fix],
    ["Who and when", r.who],
    ["Rule or advice", r.from],
  ];
  return (
    <div className="pt-3">
      <H>{n}. {r.name}</H>
      <p className="mt-1 text-[0.9375rem] text-zinc-400">Order: {r.order.toLowerCase()}</p>
      <dl className="mt-3 divide-y divide-hairline border-y border-hairline">
        {rows.map(([label, body]) => (
          <div key={label} className="gap-x-5 py-2.5 sm:grid sm:grid-cols-[9rem_minmax(0,1fr)]">
            <dt className="text-[0.9375rem] leading-relaxed text-zinc-400">{label}</dt>
            <dd className="leading-relaxed text-zinc-300">{body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const BLANK_FORM = `RISK ASSESSMENT

Office: [name]
Date: [date]
Done by: [names of everyone who took part]
Person in charge of security: [name]
Next full review: [date], or sooner if something important changes

What we hold and where
We hold information on about [number] people, counting past clients whose files we still have.
Computers and phones: [list]
Programs and websites: [tax software, email, portal, cloud storage, backup]
Paper: [rooms, cabinets, storage]
Outside people and companies who can see it: [list]

How we rate risks
We rate each risk as things are today, with the protections we really have. If we aren't sure, we choose the higher rating.

How likely
High: it has happened here, or people try it often, and there is a clear gap in what stops it.
Medium: it could happen in a normal year. We have some protection, but it has gaps or depends on someone remembering.
Low: several things would have to go wrong together, and we have checked that our protections work.

How bad
High: information on many clients could get out, be changed or be lost, or we couldn't work for several days.
Medium: it would affect one client or a few, or stop work for a day or two.
Low: no client information would get out, be changed or be lost, and we'd be working again within a day.

How we judge the protections we have
We list a protection as in place only after someone has checked it. It's enough if it covers every place the information is kept and would stop the problem or keep the harm low. If not, we write the gap under "Still open."

What we do with the rating
Fix first: both are high, or one is high and the other is medium. We start this week.
Set a date: both are medium, or one is high and the other is low.
Keep watching: everything else. We check that it's still true at the next review.
If the FTC rule asks for a protection and we don't have it, it gets a date whatever the rating.

How we decide to accept a risk
[Name] can accept a risk when it's very unlikely, would do little harm, or would cost far more to fix than it's worth. We write down the reason and the date. We don't use this to skip a protection the FTC rule asks for.

The risks
[Paste one risk entry here for each risk.]

What we changed in our security plan because of this
[List each change and the part of the plan it's in.]

Signed: [owner or person in charge]
Date: [date]`;

const BLANK_RISK = `Risk number [number]: [what could go wrong, in one line]
Where the information is: [device, program, room or company]
What could happen: [who would be hurt, and how]
How likely: [low, medium or high], because [reason]
How bad: [low, medium or high], because [reason]
Order: [fix first, set a date or keep watching]
In place today: [only what you have checked]
Still open: [what is missing, or "nothing"]
Decision: [fix or accept], because [reason]
What we'll do: [next step]
Until then: [what we'll do in the meantime]
Who: [one name]
Finish by: [date]
Done on: [date]
Rating after the fix: how likely [rating], how bad [rating]`;

const HEADINGS = [
  "No.", "Risk", "Where it is", "What could happen", "How likely", "How bad", "Order", "In place", "Still open",
  "What we'll do", "Who", "Finish by", "Done on",
];
// Tabs between headings, so each one lands in its own spreadsheet column.
const SPREADSHEET = [HEADINGS.join("\t"), ...risks.map((r, i) => `${i + 1}\t${r.name}`), "11\t[Your own]", "12\t[Your own]"].join("\n");

const REVIEW_NOTE = `Risk review, [date]
Done by: [names]
Why now: [yearly review, or what changed]
What changed since last time: [people, devices, programs, companies, problems]
Risks added: [list, or none]
Risks removed, and why: [list, or none]
Ratings that changed, and why: [list, or none]
Dates we missed, and the new dates: [list, or none]
Changes made to the security plan: [list, or none]
Next review: [date]
Signed: [name]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      answer={
        <>
          A risk assessment lists what could go wrong with client information, and says whether your protections are enough.
          Below is a finished one for a made-up four-person tax office, with ten risks and a blank copy for yours. If you&apos;re
          in the business of preparing tax returns, the FTC rule makes you do one. If you hold information on fewer than 5,000 people, it doesn&apos;t make you write it down.
        </>
      }
      lead={
        <>
          This is for tax offices with a few staff. If you work alone, the shorter risk list in{" "}
          <TextLink href="/blog/wisp-example-one-person-tax-office">our one-person example plan</TextLink>{" "}
          may be all you need.
        </>
      }
      sources={[
        G.ftcParts, G.ftcExempt, G.safeguardsWho, G.ftcRulemaking, G.irsTemplate, G.irs4557, NIST_RISK,
      ]}
      related={[
        "wisp-example-one-person-tax-office",
        "under-5000-clients-ftc-safeguards",
        "seasonal-staff-logins-tax-season",
        "how-to-fill-in-the-irs-security-plan-template",
      ]}
      next={{ title: "Find the gaps to put on your own list" }}
      sections={[
        {
          title: "What the rule asks for",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers businesses that prepare income tax returns.{" "}
                <Cite s={G.safeguardsWho} />{" "}It says to base your security plan on a
                risk assessment. (The plan is often called a WISP.{" "}
                <TextLink href="/blog/what-is-a-wisp">Here is what a WISP is and who needs one</TextLink>.) The assessment has
                two jobs. <Cite s={G.ftcParts}>314.4(b)</Cite>
              </P>
              <List
                items={[
                  <>
                    Find the &ldquo;reasonably foreseeable internal and external risks&rdquo; to client information. Internal
                    means your own people and habits. External means thieves, outside companies, fire and so on.
                  </>,
                  <>
                    Judge &ldquo;the sufficiency of any safeguards in place to control these risks.&rdquo; In plain words, is
                    what you already do enough?
                  </>,
                ]}
              />
              <P>
                The rule is about more than theft. It lists &ldquo;unauthorized disclosure, misuse, alteration, destruction, or
                other compromise.&rdquo; So think about a return sent to the wrong client and a changed bank number. We&apos;d include a
                drive that dies too, because the files are gone either way.
              </P>
              <P>
                The rule doesn&apos;t come with a form to fill in. The FTC wrote that the rule &ldquo;does not require any specific methodology or
                approach.&rdquo; <Cite s={G.ftcRulemaking}>86 FR 70284</Cite>{" "}The layout and ratings on this page are ours.
              </P>
            </>
          ),
        },
        {
          title: "The made-up office",
          body: (
            <>
              <Example title="Example Street Tax, a made-up office">
                <P>
                  This office is invented, and so are its people, dates and problems. It did this assessment on December 15,
                  2026. Robin, Chris and Jo sat down together, and Terry joined by phone.
                </P>
                <List
                  items={[
                    "Robin owns the office, prepares returns and is the person in charge of security.",
                    "Chris prepares returns all year and sometimes works from home.",
                    "Jo runs the front desk, the phones and the mail.",
                    "Terry prepares returns from January to April, and starts again on January 19, 2027.",
                    "They have three desktops, one laptop, a leased copier, a backup drive and a locked file room.",
                    "They use tax software, a client portal and office email. An outside IT person connects from elsewhere to fix things.",
                    "They hold information on about 1,900 people, counting past clients, spouses and dependents.",
                    "The office rule is that no client information goes into AI tools.",
                  ]}
                />
              </Example>
              <P>
                They have fewer than 5,000 people on file, so the FTC rule didn&apos;t make them write this down. They did
                it so all four could see who was fixing what.
              </P>
            </>
          ),
        },
        {
          title: "How it rates each risk",
          body: (
            <>
              <P>
                The office asks two questions about each risk: how likely is it, and how bad would it be?{" "}
                <Src s={NIST_RISK} />, a federal guide to risk assessments, combines the same two things. Its sample
                scales have five steps. We use three, because that&apos;s enough to decide what to fix first.
              </P>
              <Table
                caption="What low, medium and high mean"
                head={["Rating", "How likely", "How bad"]}
                body={[
                  [
                    "High",
                    "It has happened here, or people try it often, and there's a clear gap in what stops it.",
                    "Information on many clients could get out, be changed or be lost, or the office couldn't work for several days.",
                  ],
                  [
                    "Medium",
                    "It could happen in a normal year. There's some protection, but it has gaps or depends on someone remembering.",
                    "It would affect one client or a few, or stop work for a day or two.",
                  ],
                  [
                    "Low",
                    "Several things would have to go wrong together, and you've checked that your protections work.",
                    "No client information would get out, be changed or be lost, and you'd be working again within a day.",
                  ],
                ]}
              />
              <P>
                Rate things as they are today, with the protections you really have. If you aren&apos;t sure, choose the higher
                rating. Then use both answers to set the order.
              </P>
              <Table
                caption="How the two ratings set the order of work"
                head={["How likely", "Low harm", "Medium harm", "High harm"]}
                body={[
                  ["High", "Set a date", "Fix first", "Fix first"],
                  ["Medium", "Keep watching", "Set a date", "Fix first"],
                  ["Low", "Keep watching", "Keep watching", "Set a date"],
                ]}
              />
              <P>
                &ldquo;Fix first&rdquo; means start this week. There&apos;s one more line in the office&apos;s method: if the FTC rule asks
                for a protection and it&apos;s missing, it gets a date whatever the rating says.
              </P>
            </>
          ),
        },
        {
          title: "The ten risks on one page",
          body: (
            <>
              <P>This is the short version, for checking dates. It shows where the gaps are, so keep yours put away. The full entries are in the next part.</P>
              <Table
                caption="Ten risks for a made-up four-person tax office, with ratings, owner and date"
                head={["Risk", "How likely", "How bad", "Order", "Who", "Finish by"]}
                body={risks.map((r, i) => [
                  `${i + 1}. ${r.name}`, r.likely[0], r.bad[0], r.order, r.who.split(".")[0], r.date,
                ])}
              />
              <P>
                Five risks came out as &ldquo;fix first.&rdquo; Robin began with the quick steps: shutting off
                Terry&apos;s old login, then remote access, then fixing the shared inbox. Training, the backup, the portal company and
                the IT contract take longer, so those risks have later dates.
              </P>
            </>
          ),
        },
        {
          title: "The ten risks in full",
          body: (
            <>
              <P>
                &ldquo;In place&rdquo; lists only what someone checked. &ldquo;Rule or advice&rdquo; says whether a fix comes from
                the FTC rule, the IRS or us. Any step it doesn&apos;t mention is our suggestion.
              </P>
              {risks.map((r, i) => <RiskEntry key={r.name} n={i + 1} r={r} />)}
            </>
          ),
        },
        {
          title: "When you can leave a risk alone",
          body: (
            <>
              <P>
                Risk 3, the lost laptop, has nothing left to fix. A laptop can still be stolen, and the office accepts that. The FTC
                says you can accept a risk if the chance of it is &ldquo;very small,&rdquo; if the consequences are
                &ldquo;minimal,&rdquo; or if the cost of reducing it &ldquo;far outweighs the benefit.&rdquo;{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70284</Cite>
              </P>
              <P>Write one sentence saying why. For the laptop, Robin wrote:</P>
              <Example title="Robin's note on risk 3 (made up)">
                <P>
                  Accepted December 15, 2026. The laptop could still be stolen, but the drive is encrypted and we checked it. If
                  Chris gets a new laptop or the encryption is ever off, we rate this again.
                </P>
              </Example>
              <P>
                We don&apos;t read this as a way around protections the rule names. Encryption and the second step at login have their
                own exceptions. For encryption, it has to be unworkable, and the person in charge has to approve another protection
                that works. For the second step, that person has to approve, in writing, something reasonably equal or stronger.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3) and (c)(5)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Under 5,000 people: what drops and what stays",
          body: (
            <>
              <P>
                If you hold information on fewer than 5,000 consumers, paragraph (b)(1) doesn&apos;t apply to you.{" "}
                <Cite s={G.ftcExempt} />{" "}The FTC said this frees small offices from &ldquo;the specific requirements of
                paragraph (b)(1), and from the requirement to memorialize the risk assessment in writing.&rdquo;{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70284</Cite>{" "}The rest of (b) stays.
              </P>
              <Table
                caption="Which parts of the risk assessment rule apply under 5,000 people"
                head={["Part of the rule", "Under 5,000", "Where it is in the example"]}
                body={[
                  ["Find the risks and judge your protections, 314.4(b)", "Still required", "All ten entries"],
                  ["Put it in writing, 314.4(b)(1)", "Optional", "The whole document"],
                  ["Say how you rate and sort risks, (b)(1)(i)", "Optional", "The two rating tables"],
                  [
                    "Say how you judge your systems, your information and the protections you have, (b)(1)(ii)",
                    "Optional",
                    "The “how bad” ratings, which cover information getting out, being changed and being lost, and “in place” and “still open”",
                  ],
                  ["Say how each risk will be reduced or accepted, and how the plan will deal with it, (b)(1)(iii)", "Optional", "“Order,” “what we'll do” and the note on risk 3"],
                  ["Do it again from time to time, 314.4(b)(2)", "Still required", "The review note further down"],
                ]}
              />
              <P>
                The FTC was direct about this. Exempt offices &ldquo;will still need to conduct risk assessments.&rdquo;{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70304</Cite>{" "}Your written security plan stays required too, and it&apos;s supposed to be
                based on this thinking.
              </P>
              <P>
                We&apos;d write it down at any size. A dated page shows that you did it, and next year you start from a list. Count
                past clients whose files you still hold, not only this year&apos;s.{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count to 5,000</TextLink>{" "}
                walks through it.
              </P>
              <P>
                If you have 5,000 or more, the written version is required. Use the full blank form below, not only the
                spreadsheet, because the form also holds your rating rules. Then check yours against the (b)(1) rows in the table above.
              </P>
            </>
          ),
        },
        {
          title: "How to do yours",
          body: (
            <>
              <P>
                Our estimate for an office this size is about three and a half hours of work, including listing your equipment.
                Fixing what you find is extra.
              </P>
              <Numbered
                items={[
                  {
                    title: "List where client information is",
                    body: (
                      <p>
                        Walk through the office with a notepad. Write down computers, phones, drives, the copier, cabinets, closets,
                        programs, websites and outside companies. Include what people use at home.
                      </p>
                    ),
                  },
                  {
                    title: "Ask everyone what worries them",
                    body: (
                      <p>
                        Include the front desk and seasonal staff. Ask what nearly went wrong last season, and make it clear nobody
                        is in trouble. In the example, the envelope and the open shred bin came from Jo.
                      </p>
                    ),
                  },
                  {
                    title: "Go through each place and ask five things",
                    body: (
                      <p>
                        Could someone see it who shouldn&apos;t? Could someone take it? Could someone change it? Could we lose it?
                        Could we send it to the wrong person? Each real &ldquo;yes&rdquo; is a risk. Combine the ones with the same
                        fix.
                      </p>
                    ),
                  },
                  {
                    title: "Check your protections before you write them down",
                    body: (
                      <p>
                        Look at the encryption setting. Sign out and back in to see if it asks for a second step. Open a file from
                        the backup. Look at the list of logins. This is where the example office found most of its gaps.
                      </p>
                    ),
                  },
                  {
                    title: "Rate each one and give the reason",
                    body: (
                      <p>
                        One sentence is enough. Next year the reason will help you more than the word &ldquo;medium.&rdquo;
                      </p>
                    ),
                  },
                  {
                    title: "Give each open item one name and one date",
                    body: (
                      <p>
                        &ldquo;Everyone&rdquo; and &ldquo;soon&rdquo; don&apos;t get finished. Spread the work so it isn&apos;t all the owner&apos;s, and put
                        the dates on a calendar.
                      </p>
                    ),
                  },
                  {
                    title: "Change your security plan to match",
                    body: (
                      <p>
                        If the plan says remote access is off and you found it on, fix the setting or the plan. New rules, such as
                        calling clients about bank changes, go into the plan and into staff training.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "A blank copy for your office",
          body: (
            <>
              <P>
                There are three pieces. The first is the document itself, with the rating rules filled in. The second is one risk
                entry, which you copy once for each risk. The third is the same thing as a spreadsheet, if you like that better.
              </P>
              <CopyText title="Risk assessment form" text={BLANK_FORM} />
              <CopyText title="One risk entry" text={BLANK_RISK} />
              <H>The spreadsheet version</H>
              <P>
                Press Copy, click the first cell of an empty Excel or Google sheet, and paste. The 13 headings should land in separate
                columns, with the example&apos;s ten risks as a starting list. Delete the ones that don&apos;t fit and add your own.
              </P>
              <CopyText title="Spreadsheet headings and starting list" text={SPREADSHEET} />
              <H>Keep it somewhere private</H>
              <P>
                A finished assessment tells a thief where your gaps are. The FTC says it &ldquo;should be protected as any other
                sensitive information would be.&rdquo; <Cite s={G.ftcRulemaking}>86 FR 70284</Cite>{" "}Keep it in a folder that only
                the people doing the work can open. Leave out passwords and client names.
              </P>
              <H>Before you sign it</H>
              <Checklist
                items={[
                  { item: "Nothing from the made-up office is left in it." },
                  { item: "It covers paper, old equipment, phones and work done at home." },
                  { item: "It covers our own mistakes as well as thieves." },
                  { item: "Every outside person or company that can see client files is in it." },
                  { item: "Someone checked each protection listed as in place." },
                  { item: "Every rating has a reason." },
                  { item: "Every open item has one name and one date." },
                  { item: "Every accepted risk has a reason." },
                  { item: "Our security plan says the same thing as this does." },
                  { item: "The next review is on the calendar." },
                ]}
              />
            </>
          ),
        },
        {
          title: "How and when to redo it",
          body: (
            <>
              <P>
                The rule says &ldquo;periodically.&rdquo; <Cite s={G.ftcParts}>314.4(b)(2)</Cite>{" "}The FTC chose not to set a
                schedule, because each business &ldquo;must set its own schedule based on the needs and resources of its
                institution.&rdquo; <Cite s={G.ftcRulemaking}>86 FR 70285</Cite>{" "}The IRS sample plan says to review the whole
                plan at least once a year, so once a year is a sensible minimum.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 5</Cite>
              </P>
              <P>We&apos;d do it each fall, while there&apos;s time to fix things before the season. Do it sooner if:</P>
              <List
                items={[
                  "you hire someone, or someone leaves on bad terms",
                  "you change tax software, email, portal or IT person",
                  "you move, open a second office or let people work from home",
                  "you take over another preparer's clients",
                  "something goes wrong, or nearly does",
                  "a company you use tells you it had a break-in",
                ]}
              />
              <P>
                Start with the old list. For each risk, ask whether the fix was done, whether it worked, and whether the rating still
                fits. Then ask what&apos;s new. Keep the old version so you can see what changed.
              </P>
              <Example title="Risk 9 after the first fix (made up)">
                <P>
                  December 18, 2026. Remote access is off, and it now needs a second step when we turn it on. We tried to connect
                  from outside and couldn&apos;t.
                </P>
                <P>
                  How likely goes from medium to low. How bad stays high, because the program could still reach every desktop. The
                  order goes from &ldquo;fix first&rdquo; to &ldquo;set a date.&rdquo; The contract is still open, due January 15,
                  2027.
                </P>
              </Example>
              <P>
                A fix usually changes how likely something is. How bad changes less often. Encryption is one thing that can lower it,
                because a thief gets a laptop but no readable files.
              </P>
              <CopyText title="Review note" text={REVIEW_NOTE} />
            </>
          ),
        },
        {
          title: "Risks your office may have that this one doesn't",
          body: (
            <>
              <P>
                Ten is our number. The rule doesn&apos;t give one. The IRS sample plan suggests listing every kind of loss that could
                occur, including theft, fire and accidental sharing. <Cite s={G.irsTemplate}>Publication 5708, page 13</Cite>{" "}Check
                these too:
              </P>
              <Named
                items={[
                  {
                    name: "AI tools",
                    body: (
                      <>
                        Someone pastes a client&apos;s details into a chatbot, or an AI feature appears inside a program you already
                        use. <TextLink href="/blog/ai-for-professional-services-sonoma-county">Our AI guide</TextLink>{" "}
                        has wording for an office rule.
                      </>
                    ),
                  },
                  {
                    name: "Personal phones",
                    body: "Staff read office email on a phone with no passcode, or take photos of client papers.",
                  },
                  {
                    name: "Home offices",
                    body: "Family members share the computer, or paper files sit on a kitchen table.",
                  },
                  {
                    name: "Shared buildings",
                    body: "Another business uses the same Wi-Fi, printer, mailroom or front desk.",
                  },
                  {
                    name: "One person who holds all the keys",
                    body: "Only the owner knows how to get into the backup or shut off a login, and the owner is away or ill.",
                  },
                  {
                    name: "Misuse by someone who is allowed in",
                    body: "A worker looks up a neighbor's return or copies the client list. Limit what each person can open, and look at the sign-in history.",
                  },
                  {
                    name: "Your e-file number",
                    body: (
                      <>
                        Someone files returns under your EFIN. The IRS says to check the count weekly.{" "}
                        <Cite s={G.irs4557}>Publication 4557, page 4</Cite>
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "What isn't settled",
          body: (
            <List
              items={[
                <>
                  <strong className="font-semibold text-white">How a small office shows it did this.</strong>{" "}Under 5,000 people you
                  don&apos;t have to write it down, but you still have to do it. The rule doesn&apos;t say what would show that you did.
                  Dated notes are our suggestion.
                </>,
                <>
                  <strong className="font-semibold text-white">How many risks, and how much detail.</strong>{" "}The rule doesn&apos;t say.
                  It also doesn&apos;t list which risks are &ldquo;reasonably foreseeable.&rdquo;
                </>,
                <>
                  <strong className="font-semibold text-white">How long a gap can stay open.</strong>{" "}The rule gives no waiting period
                  for a protection it asks for. A date on a list helps you finish, but it doesn&apos;t excuse the gap.
                </>,
                <>
                  <strong className="font-semibold text-white">Whether you can accept a risk that touches a named protection.</strong>{" "}
                  We&apos;ve given our reading above. The FTC&apos;s explanation doesn&apos;t work through that case. Ask an attorney before you
                  rely on it.
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}

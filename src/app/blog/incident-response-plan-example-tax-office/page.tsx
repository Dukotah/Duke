import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "incident-response-plan-example-tax-office";
export const metadata = guideMetadata(SLUG);

const S = {
  irs5709: { label: "IRS Publication 5709", href: "https://www.irs.gov/pub/irs-pdf/p5709.pdf" },
  cisaBasics: {
    label: "CISA's incident response plan basics",
    href: "https://www.cisa.gov/sites/default/files/publications/Incident-Response-Plan-Basics_508c.pdf",
  },
} as const satisfies Record<string, Source>;

const SCRIPT = `PRACTICE SCRIPT, 30 MINUTES

Before you start: pick a day with no deadlines. Bring one printed copy of the plan. One person reads this aloud. Everyone else answers from the plan, as themselves. If your office has no backup person yet, choose one now.

Say first: "This is only practice. Don't unplug anything, sign in to anything, or call anyone outside this room."

1. TUESDAY, MARCH 9, 8:05 A.M. (5 minutes)
Read: "The front desk computer shows a note asking for money. Client files won't open. [Owner] is on a plane until 1:00."
Ask: Who does what in the next five minutes? Who is in charge? Are they allowed to stop e-filing for the day?

2. 8:20 A.M. (5 minutes)
Read: "The office drive is locked. So is the email."
Ask: Where is the plan? Put your hand on it. Who do we call first, and is that number on the page?

3. 9:40 A.M. (5 minutes)
Read: "Two calls come in at once. A client asks if her return went out. A man says he's from our tax software's support team. He heard we have a problem, and he can fix it if we let him connect."
Ask: What do you say to her, word for word? What do you say to him?

4. 3:00 P.M. (6 minutes)
Read: "Our IT company calls. Someone got in on Sunday night through a remote login and opened the folder of client returns. The files weren't encrypted. The backup looks fine."
Ask: Who has to be told, and by what day? Who makes each call? Can we restore the backup now?

5. FRIDAY, MARCH 19 (5 minutes)
Read: "We're working again. The insurer's expert has sent a report."
Ask: What has to be fixed, by whom, and by when? What do we keep in the file? What would we change in the plan?

LAST 4 MINUTES
Each person names one thing that was missing or unclear. Write each one down with a name and a date next to it.

Date: [date]     Who was here: [names]
What we'll change: [item, who, by when]`;

const BLANK = `INCIDENT RESPONSE PLAN

Office: [name]     Date of this version: [date]
Person in charge: [name, cell]     Backup: [name, cell]
Use this plan when client information, on a computer or on paper, may have been opened, taken, changed, locked or lost. If you aren't sure, start the plan.

1. GOALS, IN THIS ORDER
Stop it from spreading. Save the evidence. Find out whose information was involved. Tell everyone we have to tell, on time. Get back to work safely.

2. WHAT WE DO
a. Whoever notices writes down the time and calls [person in charge]. No answer in [10] minutes: call [backup].
b. Take the affected computer off the internet. Unplug the cable and turn off Wi-Fi. Leave it on. If more than one is affected, do this on every computer and unplug the router. Don't plug in a backup drive.
c. If a login was stolen, change it from a computer that wasn't affected, and sign it out everywhere.
d. Start the log. Photograph any message on the screen.
e. Call the insurer, then the attorney and [IT company]. Nobody erases, restores or reinstalls anything until [the insurer's expert or IT company] says the evidence is saved.
f. Find out how they got in, what they could open, whether it was encrypted, and whether they're still in.
g. Count the people involved, by the state they live in.
h. Make the reports in part 4.
i. Go back to work when the way in is closed, passwords are changed, the backup is checked, and [IT company] says in writing that it's safe.

3. WHO MAY DECIDE
Take a computer offline and call for help: anyone.
Shut off a login or remote access: [names]
Stop e-filing for the day: [name], or [backup]
Hire outside help: [name], after calling the insurer. If they can't be reached: [backup], up to [limit]
Decide what we report: [name], with the attorney. If a deadline is a day away and [name] can't be reached: [backup], with the attorney
Answer a ransom demand: nobody alone. [Name], after talking to the insurer and attorney and reporting to the FBI
Say it's safe to reopen: [name], with written word from [IT company]

4. WHO WE TELL
Inside the office: by phone or in person. No office email until [IT company] says it's safe.
Insurer, claims line: [number]     Policy number: [number]     Same day
Attorney: [name, number]     Same day
IT company: [name, after-hours number]     Same day
IRS Stakeholder Liaison: [number]     If we e-file individual returns, no later than the next business day after we confirm it
FTC, online form at ftc.gov: if someone got unencrypted information on 500 or more people, as soon as possible and no later than 30 days after discovery
Clients, and state agencies: [states where our clients live, and the deadline our attorney gives for each]
FBI, online at ic3.gov: same day, if there's a ransom demand
Police: [non-emergency number]     Tax software company: [number, account number]
What staff tell callers: "We're having a computer problem today. May I take your name and number? [Name] will call you back."

5. FIXING THE WEAK SPOT
For each one: what was wrong, the fix, who does it, by when, and how we tested it. We don't close the incident until each fix is tested or has a date.

6. WHAT WE WRITE DOWN AND KEEP
The log: date, time, what we saw, what we did, who did it. Copies of reports, letters, and what the experts sent us. Kept in: [place]. Kept until: [date rule our attorney gives us].

7. AFTERWARD
Within [two weeks] we meet and ask what worked, what was slow and what the plan got wrong. [Name] changes the plan, dates it, and replaces every printed copy.

Printed copies are kept at: [office spot], [person in charge's home], [backup's home]
Last practice: [date]     Changes made: [list]`;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          The FTC rule names seven parts: goals, steps to follow, who decides what, who gets told, how weak spots get fixed, what you
          write down, and how you update the plan afterward. If you hold information on fewer than 5,000 people, that rule doesn&apos;t
          require this plan. You can still have deadlines to report a break-in.
        </>
      }
      lead={
        <>
          For the person who writes the security plan in a small tax office. Below are a filled-in plan for a made-up office, a
          practice script and a blank version. If something is wrong right now, go to{" "}
          <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.ftcParts, G.ftcExempt, G.safeguardsWho, G.irs1345, G.irs4557, G.irsTemplate, S.irs5709, G.irsLiaison, S.cisaBasics,
        G.cisaRansomware, G.fbi,
      ]}
      related={[
        "tax-office-data-breach-who-to-tell",
        "ransomware-protection-small-business",
        "under-5000-clients-ftc-safeguards",
        "wisp-training-small-tax-office",
      ]}
      next={{ title: "See what else your security plan needs" }}
      sections={[
        {
          title: "Does your office need a written incident response plan?",
          body: (
            <>
              <P>
                The FTC Safeguards Rule requires one if you hold client information on 5,000 or more people. An office with “fewer
                than five thousand consumers” is excused from this part. <Cite s={G.ftcExempt} />{" "}Former clients count while you
                still have their files. <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count to 5,000</TextLink>.
              </P>
              <P>
                The IRS recommends “a data theft response plan” to tax professionals and doesn&apos;t mention a size.{" "}
                <Cite s={S.irs5709} />{" "}Your insurer or a contract may ask for one too, so read both.
              </P>
              <P>
                Under 5,000, we suggest a short version: parts 2, 3 and 4 of the blank plan below. Those are the steps, who decides, and
                who to call. It goes with your main security plan, called a WISP. If you don&apos;t have one yet, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Which reporting deadlines apply at any size?",
          body: (
            <>
              <P>Being excused from the written plan doesn&apos;t excuse you from these. Put them in part 4.</P>
              <Table
                caption="Break-in reporting deadlines that apply to a tax office even with fewer than 5,000 people on file"
                head={["Who to tell", "When it applies", "Last day"]}
                body={[
                  [
                    "The IRS",
                    "You e-file individual returns, and an event could expose, change or destroy taxpayer information.",
                    <>
                      As soon as possible, and no later than the next business day after you confirm it. <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
                    </>,
                  ],
                  [
                    "The FTC",
                    <>
                      Someone got unencrypted information on 500 or more consumers without permission. If they could get into it, the
                      rule presumes they took it, unless you have reliable evidence they didn&apos;t or couldn&apos;t.{" "}
                      <Cite s={G.safeguardsWho}>314.2(m)</Cite>
                    </>,
                    <>
                      As soon as possible, and within 30 days of discovery. The count starts the first day you or any employee, officer
                      or agent knows, other than the person who did it.{" "}
                      <Cite s={G.ftcParts}>314.4(j)</Cite>
                    </>,
                  ],
                  [
                    "Clients and state agencies",
                    "It depends on the law in each state where an affected client lives.",
                    "Ask an attorney now, and write the answer in the plan.",
                  ],
                ]}
              />
              <P>
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">Our breach guide</TextLink>{" "}
                has California&apos;s deadlines, the FTC form and what the IRS will ask you. It also covers offices with more than one
                IRS e-file role, which report to the IRS a different way.
              </P>
            </>
          ),
        },
        {
          title: "The seven parts the FTC rule asks for",
          body: (
            <>
              <P>
                The plan has to cover any “security event materially affecting the confidentiality, integrity, or availability of
                customer information in your control.” <Cite s={G.ftcParts}>314.4(h)</Cite>{" "}
                In plain words, that&apos;s a serious event that exposes client information, changes it, or keeps you from using it. A
                break-in to a paper file cabinet can count. <Cite s={G.safeguardsWho}>314.2(q)</Cite>
              </P>
              <Table
                caption="The seven parts of an incident response plan under 16 CFR 314.4(h), and what a small tax office writes for each"
                head={["Part", "The rule's words", "What to write"]}
                body={[
                  ["1. Goals", "“The goals of the incident response plan”", "What matters most, in order."],
                  ["2. Steps", "“The internal processes for responding to a security event”", "What you do first, second and third."],
                  [
                    "3. Who decides",
                    "“The definition of clear roles, responsibilities, and levels of decision-making authority”",
                    "Who may make each decision, and who steps in when that person is away.",
                  ],
                  [
                    "4. Who gets told",
                    "“External and internal communications and information sharing”",
                    "Names, phone numbers, deadlines, and what staff say to callers.",
                  ],
                  [
                    "5. Fixes",
                    "“Identification of requirements for the remediation of any identified weaknesses in information systems and associated controls”",
                    "How a weak spot gets a fix, a person, a date and a test.",
                  ],
                  [
                    "6. Records",
                    "“Documentation and reporting regarding security events and related incident response activities”",
                    "What goes in the log, and where it's kept.",
                  ],
                  [
                    "7. Updates",
                    "“The evaluation and revision as necessary of the incident response plan following a security event”",
                    "When you meet afterward, and who changes the plan.",
                  ],
                ]}
              />
              <P>
                The quotes are from <TextLink href={G.ftcParts.href}>16 CFR 314.4(h)</TextLink>. The last column is our reading.
              </P>
            </>
          ),
        },
        {
          title: "Filled-in example, page 1: goals, steps and who decides",
          body: (
            <>
              <P>
                This office and its people are made up. Rosa owns it. Ken is the senior preparer, Ana and Theo prepare returns, and Mia
                runs the front desk. An outside IT company looks after the computers. Counting old files, they hold information on
                about 5,600 people, so the rule requires this plan.
              </P>
              <Example title="Incident response plan, page 1 of 2 (made-up office)">
                <P>
                  Version: June 24, 2026. In charge: Rosa. Backup: Ken. Use this plan when client information, on a computer or on
                  paper, may have been opened, taken, changed, locked or lost. If you aren&apos;t sure, start the plan. Nobody gets in
                  trouble for a false alarm.
                </P>
                <H>Part 1. Goals</H>
                <P>
                  In this order: stop it from spreading, save the evidence, find out whose information was involved, tell everyone we
                  have to tell on time, and get back to work safely. We would rather lose a day of work than lose the evidence.
                </P>
                <H>Part 2. Steps</H>
                <Numbered
                  items={[
                    {
                      title: "Tell Rosa",
                      body: <p>Write down the time. Call her or walk over. If she doesn&apos;t answer in 10 minutes, call Ken.</p>,
                    },
                    {
                      title: "Cut it off",
                      body: (
                        <p>
                          Unplug the network cable and turn off Wi-Fi on the affected computer. Leave it on. If more than one is
                          affected, do this on every computer and unplug the router. Don&apos;t plug in a backup drive. If a login was stolen, Rosa or Ken changes the password from a computer that
                          wasn&apos;t affected and signs that account out everywhere.
                        </p>
                      ),
                    },
                    {
                      title: "Start the log",
                      body: <p>Mia writes in the red notebook and photographs anything odd on a screen.</p>,
                    },
                    {
                      title: "Call for help",
                      body: (
                        <p>
                          Rosa calls the insurer, then the attorney and the IT company. Nobody erases, restores or reinstalls anything until the
                          insurer&apos;s expert says the evidence is saved.
                        </p>
                      ),
                    },
                    {
                      title: "Get four answers",
                      body: (
                        <p>
                          How did they get in? What could they open? Was it encrypted, and could they have the key? Are they still in?
                        </p>
                      ),
                    },
                    {
                      title: "Count people",
                      body: (
                        <p>
                          Ana lists everyone whose information was involved, by the state they live in. She includes spouses,
                          dependents and former clients.
                        </p>
                      ),
                    },
                    { title: "Make the reports", body: <p>Rosa works down the list in part 4.</p> },
                    {
                      title: "Reopen",
                      body: (
                        <p>
                          We go back to work when the way in is closed, passwords are changed, and the IT company has checked the
                          backup and says in writing that it&apos;s safe.
                        </p>
                      ),
                    },
                  ]}
                />
                <H>Part 3. Who may decide what</H>
                <Table
                  caption="Who may make each decision during an incident at the made-up office"
                  head={["Decision", "Who", "If Rosa can't be reached"]}
                  body={[
                    ["Take a computer offline and call for help", "Anyone, without asking", "Anyone"],
                    ["Shut off a login or remote access", "Rosa or Ken", "Ken"],
                    ["Stop e-filing for the day", "Rosa", "Ken, after 10 minutes"],
                    ["Hire outside help", "Rosa, after calling the insurer", "Ken, for the first day's work only"],
                    ["Decide what gets reported", "Rosa, with the attorney", "Ken, with the attorney, if a deadline is a day away"],
                    ["Talk to clients about what happened", "Rosa", "Ken, using words the attorney has seen"],
                    ["Answer a ransom demand", "Rosa, after talking to the insurer and attorney and reporting to the FBI", "Nobody. It waits."],
                    ["Say it's safe to reopen", "Rosa, with the IT company's written word", "Ken, with the same"],
                  ]}
                />
              </Example>
              <P>
                Two steps follow federal advice. CISA, the federal cybersecurity agency, says to turn off a computer only if you
                can&apos;t disconnect it another way, because turning it off can lose evidence. <Cite s={G.cisaRansomware} />{" "}
                The IRS says to find how the thief got in and fix it before you go back to preparing returns.{" "}
                <Cite s={G.irs4557}>Publication 4557, page 12</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Filled-in example, page 2: calls, fixes, records and updates",
          body: (
            <>
              <Example title="Incident response plan, page 2 of 2 (made-up office)">
                <H>Part 4. Who gets told</H>
                <P>
                  Inside the office, we call or talk in person. We don&apos;t use office email or chat until the IT company says
                  they&apos;re safe, because the thief may be reading them.
                </P>
                <Table
                  caption="Who the made-up office tells about an incident, by when, and who makes the call"
                  head={["Who", "By when", "Who calls"]}
                  body={[
                    ["Insurer, claims line: [number], policy [number]", "Same day, first call", "Rosa"],
                    ["Attorney: [name, number]", "Same day", "Rosa"],
                    ["IT company, after-hours line: [number]", "Same day", "Rosa"],
                    [
                      "IRS Stakeholder Liaison: 202-317-4015",
                      "No later than the next business day after we confirm it",
                      "Rosa. Ken if she's away.",
                    ],
                    ["FTC, online form at ftc.gov", "If someone got unencrypted information on 500 or more people: as soon as possible, and within 30 days of discovery", "Rosa, with the attorney"],
                    ["Clients and state agencies", "The date our attorney gives for each state on Ana's list", "Rosa signs the letters"],
                    ["FBI, online at ic3.gov", "Same day, if there's a ransom demand", "Ken"],
                    ["Police: [number]", "Same day, if there was a theft or break-in", "Ken"],
                    ["Tax software company: [number], account [number]", "Same day", "Ken"],
                  ]}
                />
                <P>
                  What anyone tells a caller: “We&apos;re having a computer problem today. May I take your name and number? Rosa will
                  call you back.” We don&apos;t guess at what happened. If a caller offers to fix our computers, we hang up and call
                  the company at the number on this page.
                </P>
                <H>Part 5. Fixing weak spots</H>
                <P>
                  Each weak spot gets one line: what was wrong, the fix, who does it, the due date and how we tested it. The incident
                  stays open until every fix is tested or has a date. From the June practice:
                </P>
                <List
                  items={[
                    "The only copy of this plan was on the office drive. Fix: three printed copies. Mia, by June 24, 2026. Tested: Theo found the office copy in under a minute.",
                    "The old remote login on the front desk computer had no second step. Fix: turn it off. IT company, by June 19, 2026. Tested: Ken tried to connect from home and couldn't.",
                  ]}
                />
                <H>Part 6. What we write down</H>
                <P>
                  The log has the date and time, what we saw, what we did and who did it. With it we keep the screen photos, copies of
                  each report and letter, and what the experts sent us. If we decide not to report something, we write down why and who
                  agreed. It stays in the locked cabinet until our attorney says we can let it go. Rosa puts each incident in her
                  yearly written report on the security plan.
                </P>
                <H>Part 7. Afterward</H>
                <P>
                  Within two weeks of reopening, we meet for an hour. What worked? What was slow? Who didn&apos;t know what to do? What
                  did this plan get wrong? Rosa changes the plan, writes a new date at the top, and Mia swaps every printed copy. We
                  also practice each June.
                </P>
                <P>
                  Printed copies: red folder at the front desk, Rosa&apos;s home, Ken&apos;s home. Last practice: June 17, 2026.
                </P>
              </Example>
              <P>
                The liaison number is the one the IRS lists for every state. Check it when you update your plan.{" "}
                <Cite s={G.irsLiaison} />{" "}The FBI takes reports of online crime at its Internet Crime Complaint Center.{" "}
                <Cite s={G.fbi} />{" "}The yearly written report is a separate duty for offices with 5,000 or more people on
                file. <Cite s={G.ftcParts}>314.4(i)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Where to keep the plan when the computers are locked",
          body: (
            <>
              <P>
                Print it. CISA warns that during an incident “your internal email, chat, and document storage services may be down or
                inaccessible,” and says to give a copy to everyone with a part to play. <Cite s={S.cisaBasics} />
              </P>
              <List
                items={[
                  "Keep one copy in the office, in a spot everyone can point to.",
                  <>
                    Keep one at the home of the person in charge, and one at the backup&apos;s home. You can still get to those if the
                    office burns or is closed off.{" "}
                    <TextLink href="/blog/tax-office-fire-evacuation-plan">A separate plan for a fire or evacuation</TextLink>.
                  </>,
                  "Leave out passwords, recovery codes and client names. Whoever breaks in may find the copy on your computer.",
                  "Put the insurer's claims line and your policy number on it. Your agent's office may be closed when you need them.",
                  "When the plan changes, collect the old copies and shred them.",
                ]}
              />
            </>
          ),
        },
        {
          title: "A 30-minute practice script to read aloud",
          body: (
            <>
              <P>
                This is sometimes called a tabletop exercise. You talk through a pretend break-in and touch no computers. Print the script for the
                reader only. The answers are in the table after it. If you work alone, read each step and find your answer in the plan.
              </P>
              <CopyText title="Practice script" text={SCRIPT} />
              <Table
                caption="Answers for the person reading the practice script"
                head={["Step", "What a good answer includes"]}
                body={[
                  [
                    "1. The note on the screen",
                    "Unplug the network cable, turn off Wi-Fi, and leave the computer on. If others are affected, do the same on every computer and unplug the router. Photograph the note and write down the time. The backup person is in charge and may stop e-filing without waiting for the plane to land.",
                  ],
                  [
                    "2. The locked drive",
                    "Someone holds up the printed plan. The insurer's claims line is the first call, from a cell phone if the office phones use the internet. Nobody emails.",
                  ],
                  [
                    "3. The two calls",
                    "The client hears the sentence in part 4 and gets a call back. Nobody promises that her return went out. The man gets no access and no details. Hang up and call the software company at the number in the plan.",
                  ],
                  [
                    "4. The IT company's news",
                    <>
                      Treat this call as confirmation, because Publication 1345 doesn&apos;t define the word. For an office that e-files
                      individual returns, the last day to tell the IRS is then Wednesday, March 10. If 500 or more people are
                      involved, the last day for the FTC is April 8, counting 30 days from March 9. Report sooner if you can. The attorney gives the dates for
                      each state. Don&apos;t restore the backup until the insurer&apos;s expert says the evidence is saved and the way in is
                      closed. <Cite s={[G.irs1345, G.ftcParts]} />
                    </>,
                  ],
                  [
                    "5. Back at work",
                    "The remote login is turned off or gets a second step, with a name, a date and a test. The file has the log, the photos, the reports and the expert's findings. The plan gets a new date.",
                  ],
                ]}
              />
              <P>
                Keep the notes page. It shows you practiced and what you changed.{" "}
                <TextLink href="/blog/wisp-training-small-tax-office">Our training guide</TextLink>{" "}has a sign-in sheet you can use.
              </P>
            </>
          ),
        },
        {
          title: "What the made-up office got wrong, and fixed",
          body: (
            <>
              <P>
                Rosa&apos;s office ran the script on June 17, 2026. Rosa read it aloud and said nothing else. The plan you read above is
                the version they wrote a week later.
              </P>
              <Table
                caption="Mistakes the made-up office found in its practice, and the change made to its plan"
                head={["What happened", "What they changed"]}
                body={[
                  ["Theo went to open the plan on the office drive, which the script had just locked.", "Three printed copies, two of them outside the office."],
                  ["Ken thought he had to wait for Rosa before stopping e-filing.", "The 10-minute rule, and a column for when Rosa can't be reached."],
                  ["The insurance number in the plan was the sales agent's desk.", "The claims line and policy number, checked by calling."],
                  ["Mia would have let the “support” caller connect.", "A line about callers in part 4, and the software company's real number."],
                  ["Ken wanted to restore the backup at 3:00 to save the day.", "Nothing gets restored until the evidence is saved."],
                  ["Ana said they had 30 days to tell the IRS. She had mixed it up with the FTC's limit.", "A deadline beside every name in part 4."],
                ]}
              />
            </>
          ),
        },
        {
          title: "A blank incident response plan to copy",
          body: (
            <>
              <P>
                Fill in the brackets and change any line that isn&apos;t true in your office. If you&apos;re under 5,000 people and want
                the short version, keep the top lines and parts 2, 3 and 4.
              </P>
              <CopyText title="Incident response plan" text={BLANK} />
              <P>
                If you work alone, your backup can be someone outside the office who can make calls for you, such as your IT person or
                a preparer you trust. Give them the phone numbers, and don&apos;t give them your logins or client files.
              </P>
              <P>
                Have an attorney read it before you rely on it. CISA suggests this too, because attorneys often have their own way of
                working with outside experts and the police. <Cite s={S.cisaBasics} />
              </P>
            </>
          ),
        },
        {
          title: "What the FTC rule doesn't say about the plan",
          body: (
            <>
              <P>
                The incident plan section doesn&apos;t set a length or a form, tell you to practice, or say how long to keep the log. It does
                say to look at the plan again after a security event. <Cite s={G.ftcParts}>314.4(h)(7)</Cite>
              </P>
              <P>
                CISA suggests practicing, and reviewing the plan every three months. <Cite s={S.cisaBasics} />{" "}
                For a small office, we suggest one practice a year, plus a check of the names and phone numbers before
                tax season and whenever someone joins or leaves. The free IRS sample plan also calls for a review after any incident you had
                to report. <Cite s={G.irsTemplate}>Publication 5708, page 10</Cite>
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

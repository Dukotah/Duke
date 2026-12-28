import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "wisp-training-small-tax-office";
export const metadata = guideMetadata(SLUG);

const S = {
  irsPhishing: {
    label: "IRS news release IR-2026-85",
    href: "https://www.irs.gov/newsroom/security-summit-warns-tax-pros-to-watch-out-for-phishing-emails-and-other-attacks",
  },
  irsEmailNews: { label: "the IRS email news page", href: "https://www.irs.gov/newsroom/irs-news-bulletins" },
  cisaPhishing: {
    label: "CISA's page on teaching staff about fake messages",
    href: "https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/teach-employees-avoid-phishing",
  },
  ptinQuestions: {
    label: "the IRS questions and answers on who needs a PTIN",
    href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-do-i-need-a-ptin",
  },
} as const satisfies Record<string, Source>;

const AGENDA = `SECURITY TRAINING, 30 MINUTES

Bring: our security plan, the three practice messages, the page of numbers to call, the sign-in sheet.

0 to 4 minutes. What we protect
Show the page of the plan that lists where client information is kept.
Say: "Our biggest risks this year are [risk 1] and [risk 2]. Since last time, [what changed] is different."
Ask: "Do you keep client information anywhere that isn't on this list?"

4 to 14 minutes. Three practice messages
Read each one out loud. Before you give the answer, ask: "What would you do?"

14 to 18 minutes. Logins
Say: "Everyone uses their own login. Nobody reads a sign-in code to anyone, including me. Nobody enters a code because an email, text or caller told them to, even if the page is real. Passwords are kept in [password manager or other safe place]."
Ask: "Is there any login here that two people share?"

18 to 23 minutes. Sending and storing files
Say: "Clients send us papers through [portal or other way]. We send returns back through [same]. Client information does not go into [personal email, personal phones, AI tools we haven't approved]."
Say: "Paper files are locked in [place] at night. Lock your screen when you stand up."
Ask: "Which of these rules is hardest to follow when we're busy?"

23 to 27 minutes. When something goes wrong
Say: "Tell [name] right away, at [phone]. If you can't reach them, call [name]. Do it even if you aren't sure, and even if you clicked."
Do: everyone saves both numbers in their phone now.

27 to 30 minutes. Questions and signatures
Write down any question you can't answer, who will find out, and by when.
Everyone signs and dates the sheet, including the owner.`;

const SIGN_IN = `SECURITY TRAINING SIGN-IN SHEET

Office: [name]
Date and time: [date], [start] to [end]
Led by: [name]
Plan we used: [title], last updated [date]

What we covered
[Topic]
[Topic]
[Topic]

What's new since last time: [changes, or none]

By signing, I'm saying that I went through the topics above, that my questions were answered or written down, and that I know who to tell if something looks wrong.

Name: [name]   Job: [job]   Signature: ____________   Date: ________
Name: [name]   Job: [job]   Signature: ____________   Date: ________
Name: [name]   Job: [job]   Signature: ____________   Date: ________

Missed it: [name, and the date they'll be trained, or none]
Still to do: [task, who, by when, or none]
Next training by: [date]`;

const SOLO_NOTE = `SECURITY TRAINING NOTE

Name: [Pat Example]. I work alone.
Date: [January 8, 2027], [9:00 to 10:00].

What I read: [IRS Publication 4557, pages 9 and 10, and IRS news release IR-2026-85].
What I practiced: [three made-up messages, and the first calls I'd make after a break-in].
What I found: [my plan still named the old backup drive. The phone number for my tax software company was out of date].
What I fixed: [both, today].
Still to do: [move last year's scans off my phone, by January 11].
How I keep up during the year: [IRS e-News for Tax Professionals, by email].
Next training by: [January 7, 2028], or sooner if something changes.`;

const POLICY = `Security training. Everyone who works here is trained before they get a login or handle client information, and again every [December or January]. This includes owners, seasonal staff and contract preparers.

[Name] leads it, using this plan and our current list of risks. We also hold a short session when we change software or how we handle files, when we learn of a new scam aimed at offices like ours, or when someone here makes a mistake others could make.

After the yearly training, and after a new person is trained, each person signs and dates a sheet. For a short session, we write down the date, the topic and who was there. We keep these records with this plan.

[If you work alone, use this instead: I train myself every January, using this plan and current IRS warnings, and write a dated note of what I covered and fixed. Anyone who helps me is trained before they get a login.]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          The FTC rule says to give your staff security awareness training and keep it matched to your own risks. It
          doesn&apos;t ask for a paid course or a certificate. A 30-minute talk built on your own plan, with a signed sheet, is a
          sensible way to do it in a small office.
        </>
      }
      lead={
        <>
          For tax offices with a handful of people, and for preparers who work alone. There&apos;s an agenda to fill in,
          three practice messages, a sign-in sheet for a team and a note for one person.
        </>
      }
      sources={[
        G.safeguardsWho,
        G.ftcParts,
        G.ftcExempt,
        G.ftcRulemaking,
        G.irsTemplate,
        G.irs4557,
        S.irsPhishing,
        S.irsEmailNews,
        S.cisaPhishing,
        S.ptinQuestions,
      ]}
      read="December 27 and 28, 2026"
      related={[
        "seasonal-staff-logins-tax-season",
        "new-client-email-scam-tax-preparer",
        "wisp-log-and-records-to-keep",
        "tax-season-security-checklist",
      ]}
      next={{ title: "Check the rest of your plan before you train on it" }}
      sections={[
        {
          title: "What the rule asks for",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers paid tax preparers. <Cite s={G.safeguardsWho}>16 CFR 314.2(h)(2)(viii)</Cite>{" "}
                It tells you to provide “your personnel with security awareness
                training that is updated as necessary to reflect risks identified by the risk assessment.”{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(e)(1)</Cite>
              </P>
              <P>
                So the training has to fit your office. If your main worries are fake emails and a laptop that goes home, those
                belong in it. If you haven&apos;t listed your risks yet, start with{" "}
                <TextLink href="/blog/tax-office-risk-assessment-example">our risk assessment example</TextLink>.
              </P>
              <P>
                Being small doesn&apos;t remove this. Offices with information on fewer than 5,000 people can skip four parts of the
                rule, and training isn&apos;t one of them. <Cite s={G.ftcExempt} />
              </P>
              <P>
                The agenda below uses your written security plan, often called a WISP. If you don&apos;t have one, read{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is and where to start</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What the rule doesn't say",
          body: (
            <>
              <P>
                The rule leaves the details to you. The IRS sample plan, Publication 5708, fills in some of them. It&apos;s a
                sample to adapt, but if you copied its training section into your plan, you&apos;ve said your office does those things.
              </P>
              <Table
                caption="Training questions, the FTC rule, the IRS sample plan and our suggestion"
                head={["Question", "FTC rule", "IRS sample plan", "Our suggestion"]}
                body={[
                  [
                    "How often?",
                    "No set schedule. Update it “as necessary.”",
                    "“At least annually,” and new employees before they can open client information. Page 12",
                    "Once a year before tax season, and before anyone new gets a login.",
                  ],
                  [
                    "Who?",
                    "“Your personnel.”",
                    "Owners, managers, employees and contractors who can open client information, including temporary ones. Page 7",
                    "Everyone who works for you, including seasonal and contract help and whoever answers the phone or the office email.",
                  ],
                  ["How long?", "Doesn't say.", "Doesn't say.", "About 30 minutes. That's our estimate."],
                  [
                    "Who teaches it?",
                    "Doesn't say.",
                    "The person in charge of security. Page 7",
                    "The same person. In a small office that's often the owner.",
                  ],
                  [
                    "An outside course?",
                    "Doesn't ask for one. The FTC says you may use one if it's “appropriate” for your business.",
                    "Doesn't ask for one.",
                    "Optional. A course won't cover your own plan, so still go through that together.",
                  ],
                  [
                    "Certificates, quizzes or practice scam emails?",
                    "Not mentioned.",
                    "Not mentioned.",
                    "Optional.",
                  ],
                  [
                    "A sign-in sheet?",
                    "Not mentioned.",
                    "Yes. Attachment D, page 23, is a statement each person signs and dates.",
                    "Keep one. It's the easiest way to show the training happened.",
                  ],
                ]}
              />
              <P>
                Sources for the table:{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(e)</Cite>{" "}
                <Cite s={G.ftcRulemaking}>the FTC on outside programs, 86 FR 70294</Cite>{" "}
                <Cite s={G.irsTemplate} />
              </P>
              <P>
                A separate IRS guide lists “provide security awareness training and schedule regular refreshers” among the
                things your plan must cover. It doesn&apos;t say how often.{" "}
                <Cite s={G.irs4557}>Publication 4557, page 13</Cite>{" "}
                It also says all employees “must be educated on the dangers of phishing scams,” which are fake messages meant to
                steal logins or client files. <Cite s={G.irs4557}>Page 9</Cite>
              </P>
            </>
          ),
        },
        {
          title: "A 30-minute agenda",
          body: (
            <>
              <P>Before the day, spend about 20 minutes getting ready. That&apos;s our estimate.</P>
              <List
                items={[
                  "Pick the two risks that worry you most from your risk notes.",
                  "Look for anything that changed since last time, such as new software, a new person or a near miss.",
                  "Read the parts of your plan on logins, files and emergencies. Fix anything that isn't true before you teach it.",
                  "Fill in the blanks below, change any line that isn't true in your office, and print the practice messages.",
                ]}
              />
              <CopyText title="30-minute agenda" text={AGENDA} />
              <P>
                The part about who to tell matters most. For a break-in that has to be reported to the FTC, the
                clock starts when any employee knows about it, other than the person who did it. It doesn&apos;t wait for the owner to
                hear. <Cite s={G.ftcParts}>314.4(j)(2)</Cite>{" "}
                Thank people who speak up, even when it turns out to be nothing.
              </P>
              <P>
                Staff may ask why a code matters if the sign-in page is real. A thief can start a sign-in on their own device and send
                your staff the code for it. Typing it in can let the thief into the account. The usual code you get when you
                sign in yourself is fine, if you didn&apos;t reach the page from a message.{" "}
                <TextLink href="/blog/microsoft-code-email-scam">How this trick works with Microsoft accounts</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Three made-up messages to discuss",
          body: (
            <>
              <P>
                We wrote these, and every name and address is invented. Read one, let people answer, then go through the notes
                under it.
              </P>
              <Example title="Message 1: an email from your “tax software company”">
                <P>
                  <strong>From:</strong> Account Support, support@tax-software-login.example
                  <br />
                  <strong>Subject:</strong> Your password expires tonight
                </P>
                <P>
                  Your office password expires at 11:59 tonight. After that, you won&apos;t be able to file returns. Update it now to
                  avoid a delay: [Update my password]
                </P>
              </Example>
              <P>
                <strong>What to notice.</strong> It rushes you, and it wants you to sign in from its link. The IRS lists an urgent
                request “to update an expired password” as a warning sign. <Cite s={S.irsPhishing} />
              </P>
              <P>
                <strong>What to do.</strong> Don&apos;t click. Open the software the way you always do. If the password really needs
                changing, you should see that there. Then show the email to the person in charge.
              </P>

              <Example title="Message 2: a text from “the boss”">
                <P>
                  <strong>From:</strong> a number you don&apos;t know
                </P>
                <P>
                  Hi, it&apos;s Dana. My phone broke so I&apos;m using this one. I&apos;m with a client and need the Sample
                  family&apos;s W-2s. Can you text me photos in the next 5 minutes? Can&apos;t talk.
                </P>
              </Example>
              <P>
                <strong>What to notice.</strong> The number is new, there&apos;s a rush, and calling is ruled out. It also asks you
                to send client papers in a way your office doesn&apos;t use.
              </P>
              <P>
                <strong>What to do.</strong> Call Dana on the number you already have. If she doesn&apos;t answer, wait. The boss has
                to agree to this out loud in the meeting: “I will never be annoyed that you checked.”
              </P>

              <Example title="Message 3: an email from a real client's real address">
                <P>
                  <strong>From:</strong> a client you know, at the address in your files
                  <br />
                  <strong>Subject:</strong> New bank account
                </P>
                <P>
                  Hi, we closed our old bank account. Please put our refund into the new one. The account and routing numbers are
                  below. We&apos;re traveling, so email is best. Thank you!
                </P>
              </Example>
              <P>
                <strong>What to notice.</strong> The address is right, and there&apos;s no link. Checking the sender won&apos;t help,
                because someone may have broken into the client&apos;s email. The clue is the request itself: it moves money.
              </P>
              <P>
                <strong>What to do.</strong> Before you change anything, call the client on the number already in their file. Don&apos;t
                use a number from the email, and don&apos;t reply to ask if it&apos;s real. A thief who is in the account would be the one
                who answers.
              </P>
              <H>The habit behind all three</H>
              <P>
                Check using something you already had, such as a saved phone number or the program on your own computer. CISA, the
                federal cybersecurity agency, gives similar advice: verify the message, “but not by replying or using any phone number or link in the
                message.” <Cite s={S.cisaPhishing} />
              </P>
              <P>
                For a fourth message, use{" "}
                <TextLink href="/blog/new-client-email-scam-tax-preparer">our marked-up new client email</TextLink>. If someone says
                they already clicked on something like this, stop the meeting and go to{" "}
                <TextLink href="/blog/new-client-email-scam-tax-preparer#if-someone-already-clicked">
                  the first steps after a click
                </TextLink>.
              </P>
              <P>
                Fake messages are one topic.{" "}
                <TextLink href="/blog/small-business-cybersecurity-threats-sonoma-county">Four other common problems</TextLink>{" "}
                can fill the next session.
              </P>
            </>
          ),
        },
        {
          title: "A filled-in sign-in sheet",
          body: (
            <>
              <Example title="A made-up office: three people, one of them away">
                <P>
                  <strong>Office:</strong> Example Tax Office
                  <br />
                  <strong>Date and time:</strong> January 8, 2027, 9:00 to 9:30
                  <br />
                  <strong>Led by:</strong> Dana Example, owner
                  <br />
                  <strong>Plan we used:</strong> Security plan, last updated January 5, 2027
                </P>
                <P>
                  <strong>What we covered:</strong> where client files are kept, three practice messages, logins and codes, sending
                  files through the portal, who to call.
                </P>
                <P>
                  <strong>What&apos;s new since last time:</strong> we moved to a new client portal in November. We no longer accept
                  papers by text.
                </P>
                <P>
                  <strong>Missed it:</strong> Sam. Dana will train him January 15, before his login is turned on.
                  <br />
                  <strong>Still to do:</strong> two people share the scanner login. Dana will set up separate ones by January 12.
                  <br />
                  <strong>Next training by:</strong> January 7, 2028
                </P>
              </Example>
              <P>Once Sam has had his session, the signature part looks like this.</P>
              <Table
                caption="Signatures on the made-up sign-in sheet"
                head={["Name", "Job", "Signed", "Date"]}
                body={[
                  ["Dana Example", "Owner and preparer", "Yes", "January 8, 2027"],
                  ["Lee Example", "Front desk", "Yes", "January 8, 2027"],
                  ["Sam Example", "Seasonal preparer", "Yes, after his own session", "January 15, 2027"],
                ]}
              />
              <P>
                The sheet names the person who was away and the login problem that came up. Those lines make it a useful
                record, because they show what you did next.
              </P>
              <CopyText title="Blank sign-in sheet" text={SIGN_IN} />
              <P>
                You can use Attachment D from <Src s={G.irsTemplate}>the IRS sample plan</Src>{" "}
                instead. Read it before you hand it out. It has staff confirm they were told that breaking the plan&apos;s
                rules may lead to discipline, up to losing their job.
              </P>
              <P>
                Keep the sheets with your plan. The training part of the rule doesn&apos;t say how long.{" "}
                <TextLink href="/blog/wisp-log-and-records-to-keep">Our guide to security records</TextLink>{" "}
                suggests a period and covers what else to keep.
              </P>
            </>
          ),
        },
        {
          title: "What can interns and trainees open, and do they need a PTIN?",
          body: (
            <>
              <P>
                The FTC rule has no separate line for interns. Like anyone you let in, they may open only the client information
                their work needs. <Cite s={G.ftcParts}>314.4(c)(1)</Cite>{" "}
                We suggest starting them with practice returns for made-up clients. When they move to real ones, give them only the
                clients they&apos;re helping with. Train them first, and give them their own login.
              </P>
              <P>The IRS answers the PTIN question for paid interns by what they do:</P>
              <Table
                caption="Whether a paid intern in a tax office needs a PTIN, from IRS examples"
                head={["What the intern does", "Does the IRS say they need a PTIN?"]}
                body={[
                  ["Types in data from the client's organizer, puts papers together and calls clients for missing details, but gives no advice and answers no tax questions", "No"],
                  ["Prepares simple returns that you review and sign", "Yes, whether or not the intern signs them"],
                ]}
              />
              <P>
                <Cite s={S.ptinQuestions}>IRS, PTIN scenarios 2 and 3</Cite>{" "}
                If the work falls between those two, the IRS says the answer depends on the facts. Read its other examples before the
                intern starts.
              </P>
            </>
          ),
        },
        {
          title: "If you work alone",
          body: (
            <>
              <P>
                The rule doesn&apos;t say how staff training works when there&apos;s no staff. The FTC has said that a business with many
                employees would need training “beyond those that would be appropriate or reasonable for a sole proprietorship, such as
                an individual tax preparer.” It didn&apos;t say a person alone needs none.{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70301</Cite> If you need a firm answer, ask an attorney.
              </P>
              <P>
                There&apos;s a second part to think about. The rule also wants the people who run security to get training and keep up
                with new threats. If you look after your own security, we read that as including you. The FTC says smaller firms can do this “at little or no cost,” and
                gives “published security updates, online courses, and educational publications” as examples.{" "}
                <Cite s={G.ftcParts}>314.4(e)(3) and (4)</Cite> <Cite s={G.ftcRulemaking}>86 FR 70295</Cite>
              </P>
              <P>We suggest one hour a year and a dated note. The times are our estimate.</P>
              <Numbered
                items={[
                  {
                    title: "Read your plan at your desk, 15 minutes",
                    body: <p>Look around as you read. Mark every line that isn&apos;t true any more.</p>,
                  },
                  {
                    title: "Read what the IRS is warning about, 20 minutes",
                    body: (
                      <p>
                        Pages 9 and 10 of <Src s={G.irs4557} />{" "}
                        cover fake emails. <Src s={S.irsPhishing} />, from August 2026, is a newer list of scams and warning signs.
                      </p>
                    ),
                  },
                  {
                    title: "Work through the three messages, 10 minutes",
                    body: (
                      <p>
                        For each one, find the phone number you&apos;d use to check. If it takes more than a minute to find, save it
                        somewhere better.
                      </p>
                    ),
                  },
                  {
                    title: "Practice a bad day, 10 minutes",
                    body: (
                      <p>
                        Pretend your email was broken into this morning. Find your list of who to call and check that each number is
                        still right. If you don&apos;t have a list, make one from{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell after a breach</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Write the note, 5 minutes",
                    body: <p>Say what you read, what you found and what you fixed. Put next year&apos;s date on your calendar.</p>,
                  },
                ]}
              />
              <P>
                To keep up between sessions, sign up for e-News for Tax Professionals. The IRS describes it as weekly, with scam
                alerts included. <Cite s={S.irsEmailNews} />
              </P>
              <P>Here is a note filled in for a made-up preparer. Replace everything in brackets with what you really did.</P>
              <CopyText title="Training note for one person" text={SOLO_NOTE} />
              <P>
                If someone helps you, even for a week, train them before they can open client information and have them sign the sheet.
              </P>
            </>
          ),
        },
        {
          title: "When to repeat it",
          body: (
            <>
              <P>
                The FTC says updates to training are needed only when your office changes or new threats appear. The dates are up to you.{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70294</Cite>{" "}
                We suggest these.
              </P>
              <List
                items={[
                  <>
                    <strong>Every year before tax season.</strong> Do the full 30 minutes, with new practice messages.
                  </>,
                  <>
                    <strong>Before a new or returning person gets a login.</strong> Our{" "}
                    <TextLink href="/blog/seasonal-staff-logins-tax-season">seasonal staff guide</TextLink>{" "}
                    has the other steps for that day.
                  </>,
                  <>
                    <strong>When you change software or how files move.</strong> Cover only what&apos;s new.
                  </>,
                  <>
                    <strong>When someone clicks, or nearly does.</strong> Take the names out and use it as the next practice message.
                  </>,
                  <>
                    <strong>Once or twice during the season.</strong> Take five minutes and one message. CISA says “once-a-year training
                    isn&apos;t enough.” That&apos;s advice for businesses in general, and not part of the FTC rule.{" "}
                    <Cite s={S.cisaPhishing} />
                  </>,
                ]}
              />
              <P>For a short session, one line in your records will do: the date, the topic and who was there.</P>
            </>
          ),
        },
        {
          title: "Training wording for your plan",
          body: (
            <>
              <P>
                Your plan should say how training works in your office. Change this until it describes what you will really do,
                and delete the part that doesn&apos;t fit.
              </P>
              <CopyText title="Training section for a security plan" text={POLICY} />
            </>
          ),
        },
      ]}
    />
  );
}

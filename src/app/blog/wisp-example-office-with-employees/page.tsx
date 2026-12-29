import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "wisp-example-office-with-employees";
export const metadata = guideMetadata(SLUG);

const RETURN_COPIES: Source = { label: "26 CFR 1.6107-1", href: "https://www.ecfr.gov/current/title-26/section-1.6107-1" };

type Mark = "New when you have staff" | "Changed when you have staff" | "Nearly the same as a solo plan";

/** One part of the plan: how it differs from a solo plan, the wording to copy, then why it's there. */
function Part({ n, title, mark, differs, text, children }: {
  n: number;
  title: string;
  mark: Mark;
  differs: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4 pt-2">
      <H>{n}. {title}</H>
      <P><strong className="font-semibold text-copper-bright">{mark}.</strong> {differs}</P>
      <CopyText title={`Part ${n} wording`} text={text} />
      <P><strong className="font-semibold text-white">Why it&apos;s here:</strong> {children}</P>
    </div>
  );
}

const inCharge = `Written information security plan for [Sample & Example Tax Service]
[123 Example Street, Exampleville, California]
Written [September 15, 2026]. Last changed [December 15, 2026]. Next full review [September 15, 2027], or sooner if the office changes.

[Pat Example], the owner, is the Qualified Individual, the person in charge of keeping client information safe. [Pat] approves every new device, program and login, and puts any exception in writing.

[Sam Sample], tax preparer, covers when [Pat] is away. Part 7 says what [Sam] can and can't decide.

[Lee Specimen] works the front desk from [January to April].

[Outside help company] checks our security with us each month. It isn't the person in charge. The office stays responsible.

Everyone who works here can read this plan. It's in [the security folder on the office drive], and a printed copy is in [the locked cabinet]. [Pat or Sam] hands the printed copy to anyone who can't open those. [The online backup] holds a copy away from the office. It has no passwords or client names in it.`;

const places = `We hold information on about [1,900] people, counting past clients. We counted on [September 14, 2026].

It includes names, Social Security numbers, birth dates, income, bank account numbers and copies of returns.

Where it is, and how it's protected:
[Tax software, online]: returns and client details. Each person has their own login, with a second step.
[Client portal]: papers clients send us and returns we send back. Own logins, second step.
[Office email]: messages. Tax papers don't go by email. Own logins, second step.
[Front desk computer]: the office drive, and scans until they're moved to the portal. Encrypted. Second step to sign in.
[Two laptops], one for [Pat] and one for [Sam]: files being worked on. Encrypted. Second step to sign in.
[Pat's phone]: office email. Encrypted, with a passcode. It can be locked from another device.
[Online backup]: a copy of the office drive, kept apart from our computers. Encrypted, second step.
[Cabinet in the back room]: paper files, including past clients. Locked.

No other phone, home computer or memory stick may hold client information.`;

const risks = `We went through these together on [September 15, 2026]. We'll do it again at each full review, and when something important changes.

1. Someone is tricked into giving up a password. [Likely. Serious.]
What we do: a second step on every login. Training covers fake emails. Staff tell [Pat] right away, even if they aren't sure.
Is it enough? [Yes, for now.]

2. A laptop or phone is lost or stolen. [Could happen. Serious.]
What we do: all of them are encrypted and lock themselves. [Pat] shuts off that person's logins the same day.
Is it enough? [Yes.]

3. A login stays on after someone leaves. [It happened here. Serious.]
What we do: [Lee's] login was still on in [September], five months after the season ended. We shut it off that day. Part 6 is the new routine, and logins are now checked every month.
Is it enough? [Yes, if we keep doing it.]

4. Tax papers go to the wrong person. [Could happen. Serious.]
What we do: papers go through the portal. We check the client's name before we press send.
Is it enough? [Yes.]

5. We lose files to a broken drive or a fire. [Less likely. Serious.]
What we do: the backup is kept apart from our computers. We brought a test file back on [December 15, 2026].
Is it enough? [Yes.]

6. Old paper files are seen or taken. [Less likely. Serious.]
What we do: the cabinet stays locked.
Is it enough? [Not yet. We may be keeping files we don't need. See part 14.]

7. Someone here opens files they don't need, or takes a copy. [Less likely. Serious.]
What we do: each person's access fits their job. Everyone has their own login, so activity records point to one person.
Is it enough? [Yes, for an office of three.]

8. A company we use has a break-in, or handles our files badly. [Could happen. Serious.]
What we do: we check each company before we use it and every third month.
Is it enough? [Not yet for the shredding company. See part 14.]`;

const access = `Each person can open only what their job needs. Nobody shares a login. This list is the record of who has what.

[Pat Example], owner. Works on: returns, billing, security.
Can open: everything. Only [Pat] adds people.
Access on: [January 2, 2024]. Off: still working here.

[Sam Sample], tax preparer. Works on: returns for all our clients.
Can open: all clients in the tax software and portal, the office drive, own office email, the cabinet.
Can't open: the backup, or the settings that manage users, except when covering for [Pat]. [Sam] has a second login for that. See part 7.
Access on: [January 2, 2024]. Off: still working here.

[Lee Specimen], front desk, [January to April]. Works on: phones, appointments, checking in papers.
Can open: client details in the tax software, incoming papers in the portal, and the "Scans" folder on the front desk computer.
Can't open: office email, the rest of the office drive, the backup, the cabinet. [Lee] doesn't e-file or export client lists.
Access on: [January 12, 2026]. Off: [September 15, 2026], five months late.
Next season: on [January 11, 2027], after training.

If someone's job changes, [Pat] changes their access that day, ends the old line here and starts a new one.

[Pat] compares this list with the user list inside each program every month.`;

const joining = `This is for every new person, including temporary help and someone coming back for another season.

Before we offer the job, [Pat] checks references.

Before any login is turned on:
1. [Pat] writes down what the job needs, and adds the person to the list in part 4.
2. [Pat] trains them. [About 30 minutes on fake emails, passwords, sending files and who to tell.]
3. They read this plan, ask questions, and sign and date the sheet.
4. [Pat] makes a login in their own name for each program they need, and no others.
5. They set up the second step at their own desk, on [an app on their phone, or a security key we give them]. Codes never go to someone else's phone.
6. [Pat] writes down every login, key and device they were given, with the date.

At the end of the first week, [Pat] checks that they can do the job and can't open anything extra.

Everyone is trained again each [September], and when we learn about a new kind of scam that matters to us.

Training so far:
[Pat Example]: [September 17, 2026], signed.
[Sam Sample]: [September 17, 2026], signed.
[Lee Specimen]: not yet. Due [January 11, 2027], before the login is turned on.`;

const signoff = `SECURITY PLAN SIGN-OFF

Office: [name]
Name: [person]
Job: [job]

I've read the office's security plan and the rules everyone follows. I was trained on [date] by [name]. We covered: [topics]. I had a chance to ask questions.

I'll use only my own login. I'll tell [person in charge] right away if something looks wrong, even if I caused it.

Signed: [signature]
Date: [date]`;

const leaving = `On a person's last day, including the last day of a season, [Pat] shuts off every login while they're still here. If we're parting on bad terms, [Pat] does it before the talk.

[Pat] works down that person's line in part 4 and their list of logins, keys and devices:
[Tax software, including any download account]
[Client portal]
[Office email, signed out on every device. Their mail goes to (name).]
[Office drive and computer login]
[Remote access, scheduling, payroll and phone system, if they had any]
[Laptop, security key and door key, handed back]
[Wi-Fi password, alarm code and any other code they knew, changed]
[The IRS e-file application, if they were on it. Removed the same day.]

Before they go, they try to sign in while [Pat] watches, to make sure it's refused. If that isn't possible, [Pat] checks that each login shows as off. [Pat] writes down the date and time.

A person who's coming back next season is shut off too. Their login goes back on only after part 5 is done again.

If we find a login that should have been off, we shut it off, look at when it was last used, and treat any use after the last day as a possible break-in. See part 13.`;

const cover = `When [Pat] is away or can't be reached, [Sam] is in charge of security for the day.

[Sam] can, without asking:
take any computer off the internet
shut off anyone's login, including [Pat's]
call anyone on the list in part 13 and make a report that's due

[Sam] can't approve new software, new companies, new logins or exceptions. Those wait for [Pat].

How [Sam] gets in: [Sam] has a second login with extra rights for [the tax software, portal and email]. It has its own password and second step, and [Sam] uses it only when covering. The recovery codes for [the online backup] are in a sealed envelope in [our bank box], which [Pat] and [Sam] can both open. If the envelope is opened, [Pat] makes new codes and seals a new one.

[Sam] writes down what was done. [Pat] reads it on the first day back.

If [Pat] will be away for more than [two weeks], [Pat] first signs a dated note that puts [Sam] in charge until a set day. If [Pat] can't sign one, [Sam] calls [attorney's name and phone].

If [Sam] is away too, nobody turns on new access. [Lee] can still take a computer off the internet and call [outside help company and phone].

We practice this once a year. Last time: [December 15, 2026]. [Sam signed in with the second login, and the envelope was still sealed.]`;

const rules = `1. Use your own login. Don't share it. Don't approve a sign-in you didn't start. Don't enter a code because a message or caller told you to.
2. Send and receive tax papers through the client portal, not email or text.
3. Lock your screen when you step away. Computers also lock themselves after [10] minutes.
4. Put paper files back in the cabinet at the end of the day. If you don't have a key, hand them to [Pat or Sam].
5. Don't put client information in an AI tool unless it's on [Pat's] approved list. [Nothing is on the list today.]
6. Don't open a link or attachment you weren't expecting. Ask [Pat]. If an email asks you to change where money goes, call the person on a number we already have.
7. Check the client's name before you send anything.
8. Don't install programs, plug in memory sticks or let a caller connect to your computer. Ask [Pat] first.
9. Don't leave a laptop or client papers in a car.
10. If something looks odd, tell [Pat] right away, even if you clicked on it. If [Pat] is out, tell [Sam]. We'd much rather hear about a mistake early.`;

const protection = `Second step: every login that reaches client information takes two different kinds of proof. [A password, then an approval in an app or a security key.] It's on for each person, on [the three computers, tax software, portal, office email, password manager, IRS online accounts and backup]. Checked [December 15, 2026].

Passwords: each login has its own. They're kept in [a password manager], where each person has their own account.

Encryption: [the front desk computer, both laptops and Pat's phone] are encrypted. Checked [October 15, 2026]. [The tax software, portal, email and backup companies] say in writing that they encrypt what they store. The recovery keys, the long codes that open a locked drive, are in [Pat's password manager] and [the bank box], not in this plan.

If a client emails a tax paper, whoever gets it saves it to [the portal], deletes the email from the inbox and trash, and sends the client the portal link.

Wi-Fi: office computers use [the office Wi-Fi], which has its own password. Visitors use [the guest Wi-Fi]. We changed the password that came with the router.

Nobody can connect to our computers from somewhere else. Remote access is turned off.`;

const companies = `These companies hold or could see client information:

[Tax software company]. Security promise: [section of its terms].
[Client portal company]. Security promise: [section of its terms].
[Email company]. Security promise: [its data protection terms].
[Online backup company]. Security promise: [section of its terms].
[Outside help company]. Security promise: [section of our agreement].
[Shredding company]. Security promise: [none yet. See part 14. No files go to them.]

All checked [December 15, 2026]. We go through the list every [third month], and sooner if one tells us about a break-in.

Only [Pat] can sign up for a new company or program. First [Pat] checks that:
it has a second step at sign-in, and a separate login for each of us
it says how it encrypts what it stores
its contract or terms promise to protect client information

Staff don't sign up for free tools or trial accounts with client information.`;

const recordsNow = `We don't have a written rule for how long we keep client files yet. It's open item 1 in part 14.

Until we do, paper stays locked up and nothing gets thrown out.`;

const recordsLater = `We keep:
[Returns, client papers and signed e-file forms] until [date rule].
[Copies of IDs] until [date rule].
[Client emails] until [date rule].

Why that long: [the federal rule, our state's rule, and our business reason for keeping anything longer].

Each [month], [Pat] makes a list of what is past its date. [Sam] checks the list before anything is destroyed. We clear the tax software, portal, office drive, email and cabinet. The backup copies are gone after [number] days.

Paper is destroyed by [shredder with pieces of 1 mm x 5 mm or smaller, or shredding company]. Drives are wiped, then destroyed.

We write down the date and the kind of files, with no client names. We look at this schedule again each [month].`;

const checks = `On the [15th] of each month, [outside help company] and [Pat] check the list below. [Pat] signs in and types every password.
Who can log in: does each program's user list match part 4? Does [Pat] recognize every sign-in?
Second step: is it on for each person?
Updates: are all three computers up to date?
Antivirus: is it on, and did it find anything?
Backup: when did the last one finish?

Every third month we also bring a test file back from the backup and go through the companies in part 10.

Every week in tax season, [Pat] compares the number of returns the IRS shows under our EFIN with the number we filed.

Activity records stay turned on in every program that has them. We tell staff that we look at them.

Each check gets a dated page in [the security folder]: what we looked at, what we saw and what's next.`;

const calls = `If you think someone got into client information:

Anyone: take that computer off the internet. Leave it turned on. Don't delete anything. Tell [Pat] now, or [Sam] if [Pat] is out. Write down what you saw and when.

[Pat or Sam]: shut off the logins involved from a different computer. Write down whose information was on it. Then work down this list. Only [Pat or Sam] speaks for the office about it.

Insurance company: [phone and policy number]. Before we hire anyone.
Attorney: [name and phone].
IRS Stakeholder Liaison: 202-317-4015. As soon as possible, and no later than the next business day after we confirm it.
Police: [phone].
Tax software company: [phone].
[Outside help company]: [phone].

Federal Trade Commission: its online form, if someone got into unencrypted information on 500 or more people. As soon as possible, and no later than 30 days after anyone here finds out.

The people whose information it was, and our state: [our state's deadline and who to notify, checked with our attorney on (date)].

State tax agencies where we file: [names and phones].

This page is printed and kept by [the front desk phone].

Afterward, [Pat] writes down what happened and what we changed.`;

const notYet = `Not in place yet, as of [December 15, 2026]

1. [No written rule for how long we keep client files.]
Found: [September 15, 2026]
What's left: [Look up the record-keeping rules that apply to us. Decide how long to keep each kind of file. Write it down.]
Until then: [Paper stays locked up. Nothing gets thrown out.]
Who: [Pat Example]
Finish by: [January 8, 2027. Moved once, from November 30, to check the state rules first.]
Done on:

2. [The shredding company's contract doesn't promise to protect client files.]
Found: [December 15, 2026]
What's left: [Get the promise in writing, or pick another company.]
Until then: [No files go to them.]
Who: [Pat Example]
Finish by: [January 15, 2027]
Done on:

Changes to this plan. [Pat] approves each one, and tells everyone what changed the same week.
[September 15, 2026]: plan written.
[October 15, 2026]: [Pat's] phone added to the device list.
[November 16, 2026]: rules for AI tools added.
[December 15, 2026]: lists of logins and outside companies gone through and updated.

We also update the plan when someone joins or leaves, when we move, after a break-in, and when a check finds a problem. Before we add or replace a device or program, [Pat] asks whether it will hold client information, whether it's encrypted, whether it has a second step at sign-in, and what has to be cleared off the old one.

Signed by the person in charge: [signature]
Date: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 28, 2026"
      answer={
        <>
          A finished written information security plan (WISP) for an office with employees is a solo plan plus the parts about people: who can open what, what happens before someone starts, how their logins are shut off
          when they leave, and who covers when the owner is out. The whole plan for a made-up office of three is below, in 14 parts
          you can copy. Change every line that isn&apos;t true of your office.
        </>
      }
      lead={
        <>
          For a tax office with an owner and a few employees or seasonal helpers. Each part says whether it&apos;s new, changed or nearly
          the same as in a plan for someone who works alone.
        </>
      }
      sources={[
        G.ftcParts, G.ftcWritten, G.safeguardsWho, G.ftcExempt, G.ftcRulemaking, G.irsTemplate, G.irs4557, G.irs1345, G.irs3112,
        G.irsLiaison, RETURN_COPIES,
      ]}
      related={[
        "wisp-example-one-person-tax-office",
        "tax-office-computer-rules-for-staff",
        "how-to-fill-in-the-irs-security-plan-template",
        "tax-office-risk-assessment-example",
      ]}
      next={{ title: "See what your office's plan still needs" }}
      sections={[
        {
          title: "Who this example fits, and how to use it",
          body: (
            <>
              <Example title="Sample & Example Tax Service, a made-up office">
                <P>
                  The office, its people, its dates and its problems are all invented. Pat Example owns it and prepares returns. Sam
                  Sample is a tax preparer. Lee Specimen runs the front desk from January to April.
                </P>
                <P>
                  They have a front desk computer, two laptops, online tax software, a client portal, office email, an online backup and
                  one locked cabinet. They hold information on about 1,900 people, counting past clients.
                </P>
              </Example>
              <P>
                Everything in [brackets] belongs to this office, so replace it with yours. The words outside the brackets are promises too.
                If you copy them unchanged, your staff will be signing a plan for an office that doesn&apos;t exist, and the plan
                won&apos;t show you what your own office is missing.
              </P>
              <P>
                The FTC Safeguards Rule says the plan must be &ldquo;appropriate to your size and complexity.&rdquo;{" "}
                <Cite s={G.ftcWritten} />{" "}It doesn&apos;t approve any sample, including this one. If you&apos;re new to all this, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is and who needs one</TextLink>. If you work alone, use{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">the one-person plan</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What changes when you have employees",
          body: (
            <>
              <Table
                caption="How a security plan for a tax office with employees differs from a one-person plan"
                head={["Topic", "One-person plan", "Plan for an office with employees", "Part below"]}
                body={[
                  ["Who is in charge", "You", "One named person, with a named stand-in", "1 and 7"],
                  ["Who can open what", "Only you", "A list of each person, what they can open, and when it started and ended", "4"],
                  ["Someone starts", "A line about future helpers", "References, training and a signature before any login", "5"],
                  ["Someone leaves", "A note about past helpers", "Every login shut off that day, tested and written down", "6"],
                  ["The owner is out", "Not covered", "What the stand-in may do, and how they get in", "7"],
                  ["Everyday rules", "Your own habits", "A short page every person follows", "8"],
                  ["Outside companies", "You choose them all", "Only one person may sign up for a new one", "10"],
                  ["Monthly checks", "Was that sign-in me?", "Do the people on each user list match our list?", "12"],
                  ["Something goes wrong", "You notice and you call", "Anyone may notice. The plan says who they tell and who calls", "13"],
                ]}
              />
              <P>
                The FTC rule asks for access that fits each person&apos;s job, staff training, and a watch on what users do.{" "}
                <Cite s={G.ftcParts}>314.4(c)(1), (c)(8) and (e)(1)</Cite>{" "}It doesn&apos;t name a stand-in, a
                sign-off sheet or a last-day checklist. The sheet and the last-day shut-off are IRS advice. The stand-in is our suggestion.
              </P>
            </>
          ),
        },
        {
          title: "Plan parts 1 to 3: who is in charge, what you hold and what could go wrong",
          body: (
            <>
              <Part n={1} title="Who is in charge" mark="Changed when you have staff"
                differs="It names a stand-in and outside help, and says where staff can read the plan." text={inCharge}>
                The rule wants one &ldquo;Qualified Individual.&rdquo; It can be the owner, an employee or an outside company, but the office keeps the
                responsibility. <Cite s={G.ftcParts}>314.4(a)</Cite>{" "}The IRS sample calls this person the Data Security Coordinator.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 7</Cite>{" "}
                <TextLink href="/blog/who-can-be-the-qualified-individual">Who can be the Qualified Individual</TextLink>{" "}
                helps you choose.
              </Part>
              <Part n={2} title="What we hold and where it is" mark="Changed when you have staff"
                differs="It counts everyone's devices, and says where staff may not keep client information." text={places}>
                You have to know your information, people, devices and systems. Paper counts too.{" "}
                <Cite s={G.ftcParts}>314.4(c)(2)</Cite> <Cite s={G.safeguardsWho}>314.2(d)</Cite>{" "}Ask each person where they keep
                client files, because the owner often doesn&apos;t know all the places.{" "}
                <TextLink href="/blog/find-where-client-information-is-kept">Our 45-minute search</TextLink>{" "}helps. Keeping them off personal devices is IRS
                advice. <Cite s={G.irsTemplate}>Publication 5708, page 18</Cite>
              </Part>
              <Part n={3} title="What could go wrong" mark="Changed when you have staff"
                differs="Items 3 and 7 are about people who work, or used to work, in the office." text={risks}>
                The rule asks about &ldquo;internal and external risks&rdquo; and whether your protections are enough.{" "}
                <Cite s={G.ftcParts}>314.4(b)</Cite>{" "}With fewer than 5,000 people on file, you don&apos;t have to write this part down, but you
                still have to think it through. <Cite s={G.ftcExempt} />{" "}
                <TextLink href="/blog/tax-office-risk-assessment-example">Our risk assessment example</TextLink>{" "}
                shows how to rate each risk.
              </Part>
            </>
          ),
        },
        {
          title: "Plan part 4: who can open what",
          body: (
            <>
              <Table
                caption="Who can open each place client information is kept, in a made-up three-person tax office"
                head={["Place", "Pat, owner", "Sam, tax preparer", "Lee, front desk, January to April"]}
                body={[
                  ["Tax software", "Everything, including the user list", "All clients. User list only when covering", "Client details. No e-filing or exports"],
                  ["Client portal", "Everything", "All clients", "Incoming papers"],
                  ["Office email", "Own mailbox", "Own mailbox", "None"],
                  ["Office drive", "Everything", "Everything", "The “Scans” folder"],
                  ["Laptops", "Own laptop", "Own laptop", "None"],
                  ["Online backup", "Yes", "Only when covering", "None"],
                  ["Paper cabinet", "Key", "Key", "No key"],
                ]}
              />
              <Part n={4} title="Who can open what" mark="New when you have staff"
                differs="The solo plan has one line here, because only one person can get in." text={access}>
                People may open &ldquo;only&rdquo; the client information &ldquo;that they need to perform their duties and functions,&rdquo; and
                you have to review that from time to time. <Cite s={G.ftcParts}>314.4(c)(1)</Cite>{" "}The dates and the habit of
                starting a new line when a job changes come from the IRS sample, Attachment F.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 18</Cite>
              </Part>
              <P>
                Sam can open every client because Sam works on all of them and covers for Pat. If your preparers each have their own
                clients, limit them to those.{" "}
                <TextLink href="/blog/limit-remote-preparer-to-their-clients">How to show a preparer only their own clients</TextLink>{" "}
                covers what to look for. Some programs can&apos;t limit a front desk login the way Lee&apos;s is limited here. If yours
                can&apos;t, consider whether that person needs a login to it at all.
              </P>
            </>
          ),
        },
        {
          title: "Plan parts 5 and 6: when someone starts, comes back for the season or leaves",
          body: (
            <>
              <Part n={5} title="Starting, and coming back for the season" mark="New when you have staff"
                differs="The solo plan only says that a future helper will be trained first and sign a sheet." text={joining}>
                The rule requires security training for staff but gives no schedule. <Cite s={G.ftcParts}>314.4(e)(1)</Cite>{" "}The
                IRS sample says &ldquo;All new employees will be trained before PII access is granted,&rdquo; and that training is at least yearly.
                PII means personal details such as a Social Security number. <Cite s={G.irsTemplate}>Publication 5708, page 12</Cite>{" "}Checking references or
                doing background checks is IRS advice. <Cite s={G.irs4557}>Publication 4557, page 14</Cite>{" "}Other laws cover background
                checks, so ask an employment attorney before you run one.
              </Part>
              <CopyText title="Sign-off sheet" text={signoff} />
              <P>
                The IRS sample has its own sign-off page, Attachment D, which mentions discipline and firing.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 23</Cite>{" "}We left that out of ours. If you want it in, have an employment
                attorney read it first. Our training guide has{" "}
                <TextLink href="/blog/wisp-training-small-tax-office">a 30-minute talk you can give</TextLink>.
              </P>
              <Part n={6} title="Leaving, including the end of the season" mark="New when you have staff"
                differs="The solo plan has a line or two about past and future helpers." text={leaving}>
                IRS advice is to stop people who leave from getting in by &ldquo;immediately deactivating their passwords and user
                names.&rdquo; <Cite s={G.irs4557}>Publication 4557, page 15</Cite>{" "}If the person was on your IRS e-file application, the IRS says
                you must update it within 30 days. <Cite s={G.irs3112}>Publication 3112, page 12</Cite>{" "}Doing it the same day is our
                suggestion. <TextLink href="/blog/seasonal-staff-logins-tax-season">Our seasonal staff guide</TextLink>{" "}
                has a log to fill in and the steps for shutting off Google and Microsoft email.
              </Part>
            </>
          ),
        },
        {
          title: "Plan part 7: who covers when the owner is out",
          body: (
            <>
              <Part n={7} title="Cover" mark="New when you have staff"
                differs="A solo plan can't have this part, because there's nobody to step in." text={cover}>
                The rule doesn&apos;t ask for a stand-in. But its deadlines keep running while the owner is on a plane, and someone has to be
                able to shut off a stolen login. Exceptions wait for Pat because the rule says the Qualified Individual approves them.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3) and (c)(5)</Cite>
              </Part>
              <P>
                Don&apos;t solve this by giving the stand-in the owner&apos;s password. With one shared login, you can&apos;t tell who did
                what. If nobody on staff is the right person, an outside helper can take the calls, but name an employee who can
                reach them. For the envelope, our guide to lost admin logins has{" "}
                <TextLink href="/blog/admin-login-left-with-former-employee">a sealed account record to copy</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Plan parts 8 and 9: everyday rules, logins and encryption",
          body: (
            <>
              <Part n={8} title="Rules everyone follows" mark="New when you have staff"
                differs="In a solo plan these are one person's habits, spread through the other parts." text={rules}>
                Most of the plan is the owner&apos;s job. This is the page staff need every day, so keep it to one page and hang it
                where people work. The rules are our wording. Some of them overlap with the IRS sample, Attachment B.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, pages 20 and 21</Cite>{" "}
                <TextLink href="/blog/tax-office-computer-rules-for-staff">The staff rules guide</TextLink>{" "}
                is about this page alone.
              </Part>
              <Part n={9} title="Logins, encryption and sending files" mark="Nearly the same as a solo plan"
                differs="The second step is checked for each person, and visitors get their own Wi-Fi." text={protection}>
                The rule asks for a second step for &ldquo;any individual accessing any information system,&rdquo; and for encryption
                of client information, both stored and sent over the internet. Exceptions are narrow. The person in charge has to approve another
                strong protection, and for logins that has to be in writing.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3) and (c)(5)</Cite>{" "}If an employee doesn&apos;t want to use their own phone, there are{" "}
                <TextLink href="/blog/second-step-without-a-smartphone">other ways to do the second step</TextLink>.
              </Part>
            </>
          ),
        },
        {
          title: "Plan parts 10 to 12: outside companies, old files and monthly checks",
          body: (
            <>
              <Part n={10} title="Outside companies" mark="Changed when you have staff"
                differs="Only one person can sign up for something new." text={companies}>
                You have to choose companies that can protect client information, have a contract that requires it, and check on them
                from time to time. <Cite s={G.ftcParts}>314.4(f)</Cite>{" "}An IT helper who can see client files belongs on the list. So does a
                cleaning company that can get at paper files. The IRS sample says to list both among the people who have access.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 18</Cite>
              </Part>
              <Part n={11} title="Keeping and destroying records" mark="Nearly the same as a solo plan"
                differs="Once the schedule is written, a second person checks the list before anything is destroyed." text={recordsNow}>
                This is what the made-up plan says today, because Pat hasn&apos;t finished the job. The rule does ask for it. You need
                a procedure for getting rid of client information no later than two years after you last used it for that client, unless
                you need it for business or a law says to keep it. <Cite s={G.ftcParts}>314.4(c)(6)</Cite>
              </Part>
              <P>When you&apos;ve chosen your dates, replace that wording with this:</P>
              <CopyText title="Part 11 wording, once it's decided" text={recordsLater} />
              <P>
                The IRS has its own rule for how long a preparer keeps a copy or a list of returns (<Src s={RETURN_COPIES} />), and states
                can ask for longer.{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How long to keep each record</TextLink>{" "}
                goes through them. The shred size is the one the IRS gives e-file offices.{" "}
                <Cite s={G.irs1345}>Publication 1345, page 23</Cite>
              </P>
              <Part n={12} title="Monthly checks" mark="Changed when you have staff"
                differs="You compare people with the list in part 4, and staff know that activity is looked at." text={checks}>
                You must log and watch what users do, and regularly test your protections. The rule doesn&apos;t say how often for an office this size, so
                monthly is this office&apos;s choice. <Cite s={G.ftcParts}>314.4(c)(8) and (d)(1)</Cite>{" "}The weekly count is IRS advice.{" "}
                <Cite s={G.irs4557}>Publication 4557, page 8</Cite>{" "}If nobody outside helps you, have a second employee sit in on the
                check now and then, so the person in charge isn&apos;t the only one who ever looks. Before you go
                further than sign-in and activity records, such as reading an employee&apos;s email, ask an employment attorney.
              </Part>
            </>
          ),
        },
        {
          title: "Plan part 13: what staff do if something goes wrong",
          body: (
            <>
              <Part n={13} title="If something goes wrong" mark="Changed when you have staff"
                differs="It says what anyone may do, who they tell, and who makes the calls." text={calls}>
                The FTC treats your office as knowing about a break-in on the first day any employee, or anyone else acting for the office, knows. The person who did
                it doesn&apos;t count. <Cite s={G.ftcParts}>314.4(j)(2)</Cite>{" "}We read that to mean that if Lee learns on Monday that
                files on 500 people were taken, and tells Pat on Friday, the 30 days started on Monday. The IRS deadline is for offices
                that e-file individual returns. If yours has more than one IRS e-file role, follow &ldquo;Instructions for Reporting
                Security Incidents&rdquo; on IRS.gov.{" "}
                <Cite s={G.irs1345}>Publication 1345, page 6</Cite>{" "}The IRS lists the same liaison number for every state.{" "}
                <Cite s={G.irsLiaison} />
              </Part>
              <P>
                State notice laws have their own deadlines, so that line is blank for you and your attorney to fill in.{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who to tell, and by when</TextLink>{" "}
                is the place to start. With fewer than 5,000 people on file, the FTC rule doesn&apos;t make you write a full incident response
                plan. <Cite s={G.ftcExempt} />{" "}Keep this page anyway. For a longer one, see{" "}
                <TextLink href="/blog/incident-response-plan-example-tax-office">our incident plan guide</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Plan part 14: what isn't in place yet, and changes to the plan",
          body: (
            <>
              <Part n={14} title="Not in place yet, changes and signature" mark="Changed when you have staff"
                differs="Each open item has a person's name on it, and staff hear about changes." text={notYet}>
                Writing a gap down doesn&apos;t excuse it. Both of these are things the rule asks for now. The list keeps the plan
                truthful and shows who is fixing what. The rule also asks for a way to handle changes, and for you to update the plan when your office
                changes. <Cite s={G.ftcParts}>314.4(c)(7) and (g)</Cite>{" "}The yearly review comes from the IRS sample.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 5</Cite>
              </Part>
              <P>When an item is finished, fill in the date, fix the part it belongs to, and keep the old entry.</P>
            </>
          ),
        },
        {
          title: "Where to see this office's filled-in records",
          body: (
            <>
              <P>
                This page has the wording of the plan. <TextLink href="/sample-plan">Our sample records page</TextLink>{" "}
                shows what the same made-up office keeps alongside it: a list of 15 items with a date and proof for each, the two open items, the
                training sign-offs and one monthly check. You can print it. There, the outside help company is us.
              </P>
              <P>
                The sheets there are shorter than the wording here. The risk sheet, for example, has the first six risks from part 3. We added two here
                that an office with staff should think about.
              </P>
            </>
          ),
        },
        {
          title: "What to check before you and your staff sign",
          body: (
            <Checklist
              items={[
                { item: "No names, dates or details from the made-up office are left." },
                { item: "Each person has read the part about their own access and says it's right." },
                { item: "The user list in each program matches part 4, with no old names." },
                { item: "Every place client information is kept is in part 2, including places only one employee knew about." },
                { item: "The stand-in has signed in with their own cover login and knows where the backup codes are." },
                { item: "Everyone with a login has been trained and has signed, including the owner." },
                { item: "The rules page and the who-to-call page are printed and where people can see them." },
                { item: "The first monthly check is on the calendar." },
                { item: "Anything that isn't true yet is in part 14, with a name and a date." },
                { item: "There are no passwords, recovery codes or client names in the plan." },
              ]}
            />
          ),
        },
        {
          title: "What the rule doesn't settle",
          body: (
            <>
              <List
                items={[
                  <>
                    <strong className="font-semibold text-white">How long the plan should be.</strong>{" "}The rule lists what to cover and gives no
                    page count.
                  </>,
                  <>
                    <strong className="font-semibold text-white">Whether a stand-in can approve an exception.</strong>{" "}The rule gives
                    that to the Qualified Individual and doesn&apos;t mention a deputy. That&apos;s why Pat signs a note
                    before a long absence. We found nothing that says a note is enough.
                  </>,
                  <>
                    <strong className="font-semibold text-white">How to count spouses and dependents.</strong>{" "}The FTC says to count
                    current and former customers. <Cite s={G.ftcRulemaking}>FTC, note 344</Cite>{" "}We found nothing that settles family
                    members.{" "}
                    <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count to 5,000, and what you can skip</TextLink>.
                  </>,
                ]}
              />
              <P>
                If one of these could change what you do, ask an attorney. At 5,000 people or more, this example isn&apos;t enough. You&apos;d
                also need the written risk assessment, the heavier testing, the full incident plan and a yearly written report.{" "}
                <Cite s={[G.ftcExempt, G.ftcParts]} />
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

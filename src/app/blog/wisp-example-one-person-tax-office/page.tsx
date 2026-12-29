import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, P, Src, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "wisp-example-one-person-tax-office";
export const metadata = guideMetadata(SLUG);

const RETURN_COPIES: Source = { label: "26 CFR 1.6107-1", href: "https://www.ecfr.gov/current/title-26/section-1.6107-1" };

/** One part of the plan: the wording to copy, then why it's there. */
function Part({ n, title, text, children }: { n: number; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4 pt-2">
      <H>{n}. {title}</H>
      <CopyText title={`Part ${n} wording`} text={text} />
      <P><strong className="font-semibold text-white">Why it&apos;s here:</strong> {children}</P>
    </div>
  );
}

const inCharge = `Written information security plan for [Sample Solo Tax]
[123 Example Street, Exampleville, California]
Written [December 14, 2026]. Next full review [December 14, 2027], or sooner if something changes.

I, [Dana Sample], own this office and work alone. I am the Qualified Individual, the person in charge of keeping client information safe. I approve every new device, program and login, and I put any exception in writing.

I learned what I need for an office this size by [reading IRS Publications 4557 and 5708 and the security help pages for my tax software and email].

This plan is on [my laptop]. A printed copy is in [the locked cabinet] and another is in [my bank box]. It has no passwords or client names in it.`;

const places = `I hold information on about [640] people: current and past clients, and the spouses and dependents on their returns. I counted on [December 10, 2026].

It includes names, Social Security numbers, birth dates, income, bank account numbers and copies of returns.

Where it is:
[Work laptop]: the tax software, returns and scanned papers.
[Tax software company]: returns I have e-filed, and its online copies.
[Client portal]: papers clients send me and returns I send back.
[Work email]: messages, and papers clients send there by mistake.
[Backup drive]: a copy of the laptop's client files. It stays unplugged in the cabinet between backups.
[Locked cabinet in the home office]: paper files and signed forms.
[Old laptop, turned off, in the cabinet]: client files from 2019 to 2023. See the "not yet" list.

Other equipment I use for work:
[Phone]: calls and sign-in approvals. No client email, files or contact list on it.
[Printer and scanner]: connected to the laptop by cable. I checked, and it doesn't keep copies.
[Internet router]: carries everything I send and receive.`;

const risks = `I went through these on [December 11, 2026]. I'll do it again at each full review, and when something important changes.

1. Someone tricks me into giving up a password.
What I do: second step on every login that reaches client information. I don't sign in from links in emails.
Is it enough? [Yes, for now.]

2. The laptop is lost or stolen.
What I do: the drive is encrypted, the screen locks after [10] minutes, and I don't leave it in the car.
Is it enough? [Yes for the work laptop. No for the old one. See the "not yet" list.]

3. A broken drive, a fire or ransomware takes my files.
What I do: a backup every [Friday] to an encrypted drive that is unplugged afterward.
Is it enough? [Not sure. I haven't tested it, and it's in the same house. See the "not yet" list.]

4. I send a return to the wrong person.
What I do: returns go through the portal. I check the client's name before I send.
Is it enough? [Yes.]

5. Someone at home, a visitor or a burglar sees paper files.
What I do: papers go back in the locked cabinet at the end of the day.
Is it enough? [Yes.]

6. A company I use has a break-in.
What I do: I check each company once a year and delete papers from the portal when I'm done with them.
Is it enough? [Not yet for the portal company. See the "not yet" list.]`;

const logins = `I am the only person who can open client information here. Clients can open only their own papers in the portal[, and they need a second step to sign in too].

Every login I use takes two different kinds of proof. [I enter a password, then approve the sign-in on my phone or enter a code from it.] This is turned on for:
[Signing in to the laptop]
[Tax software]
[Client portal]
[Work email]
[Password manager]
[IRS online accounts]

Each login has its own password. They are saved in [a password manager], not on paper or in a file.

The laptop locks after [10] minutes. My family has no login on it, and I have the only cabinet key.

[Lee Specimen, who helped me in spring 2025,] no longer has a login. I shut it off on [April 18, 2025] and checked again on [December 11, 2026].

If I bring in help, they get their own login, only for the work they do. I shut it off the day they stop.`;

const encryption = `These are encrypted, which means the files can't be read without my login or password:
[Work laptop], using the encryption built into it. Checked [December 11, 2026].
[Backup drive]. Checked [December 11, 2026].

[The tax software, portal and email companies] each say in writing that they encrypt what they store. I saved a copy of each page on [December 12, 2026].

The recovery keys, the long codes that open a locked drive, are in [my password manager]. The laptop's key is also printed and kept in [my bank box]. No printed key is kept with the device it opens, and there are none in this plan.

[The old laptop may not be encrypted. It's on the "not yet" list.]`;

const sending = `Clients send me tax papers through [the portal], by hand or by mail. I send returns back through [the portal] or hand them over on paper.

I don't put Social Security numbers, bank numbers or tax papers in an ordinary email or text.

If a client emails me a tax paper, I save it to the laptop, delete the email from my inbox and trash, and send them the portal link.

If an email asks me to change a bank account, or claims to be a client I don't recognize, I call a number I already have before I do anything.

My Wi-Fi has its own password, and I changed the password that came with the router. I don't do client work on public Wi-Fi. Nobody can connect to my laptop from somewhere else, because remote access is turned off.`;

const companies = `These companies hold or can see client information:

[Tax software company]. Security promise: [section 9 of its terms]. Checked [December 12, 2026].
[Email company]. Security promise: [its data protection terms]. Checked [December 12, 2026].
[Client portal company]. Security promise: [not found yet. See the "not yet" list]. Checked [December 12, 2026].

Before I use a new company or program for client information, I check that:
it has a second step at sign-in
it says how it encrypts what it stores
its contract or terms promise to protect client information

I check all of them again every [December], and sooner if one tells me about a break-in.`;

const ai = `I don't put client names, numbers, papers or details of a client's taxes into any AI tool. That includes AI features inside programs I already use, unless I've added the tool to this list.

Approved AI tools: [none].

Before I approve one, I'll check where it keeps what I type, who can see it, whether it's used to train the tool, and what its contract promises. I'll also find out whether I need the client's written consent first.`;

const recordsText = `I keep each return, its papers and its signed e-file form until [December 31 of the fourth year after I filed it].

Why that long: [the IRS makes me keep a record of returns for about three years, and signed federal e-file forms for three years. California asks for four years on its own signed e-file forms. I keep the whole file so I can answer IRS letters and fix returns for clients. The extra months let me clear everything once a year.]

If a client still needs something older, such as the cost of a house, I keep that page and write down why.

Each [January] I go through the laptop, the portal, the backup drive and the cabinet, and clear what is past its date. I shred paper [in a shredder that makes pieces of 1 mm x 5 mm or smaller]. I wipe a drive, then have it destroyed. I never throw one out as it is.

I don't clear anything tied to an open IRS exam, a complaint or a legal dispute.

I write down the date and what kind of files I cleared, with no client names. I look at this schedule again each [January].`;

const checks = `On the first [Monday] of each month I check:
Sign-in history for email, tax software and the portal. Is there anything that wasn't me?
Updates. Are the laptop, phone and router up to date?
Antivirus. Is it on, and did it find anything?
Encryption and second steps. Are they still on?
Backup. Did it run every [Friday]?

Every third month I also open a test file from the backup.

Every week in tax season I compare the number of returns the IRS shows under my EFIN with the number I filed.

I keep a dated note of what I checked and what I fixed. Activity records stay turned on in every program that has them.`;

const training = `I am the only person here, so I train myself.

Last done: [December 13, 2026].
What I covered: [fake emails aimed at tax offices, passwords and second steps, and what to do after a break-in].
What I read: [IRS Publication 4557].

I read [IRS e-News for Tax Professionals] through the year to keep up with new scams.

Anyone who helps me, even for a week, will be trained before they get a login. They will sign and date a sheet.`;

const calls = `If I think someone got into client information, I take that device off the internet and leave it turned on. I write down what I saw, when I saw it, and whose information was on it. Then I work down this list.

Insurance company: [phone and policy number]. Before I hire anyone.
Attorney: [name and phone].

IRS Stakeholder Liaison: 202-317-4015. As soon as possible, and no later than the next business day after I confirm it.
Police: [phone].
Tax software company: [phone].

The people whose information it was, including spouses and dependents. My attorney tells me who has to get a written notice and what it must say. For [California] residents, the limit is 30 calendar days from discovery. If I have to notify more than 500 of them, I also send the Attorney General a sample copy within 15 calendar days of telling them.

Federal Trade Commission: its online form, if 500 or more people are involved. As soon as possible, and no later than 30 days after discovery.

State tax agencies where I file: [names and phones].

This page is also printed and kept in [the front of the cabinet].`;

const changes = `Before I add or replace a device, a program or a company, I ask three questions. Will it hold client information? Is it encrypted, with a second step? What has to be cleared off the old one? Then I update this plan.

I also update the plan if I hire someone, move, have a break-in, or find a problem in a monthly check.

Changes so far:
[December 14, 2026]: plan written.

Signed: [signature]
Date: [December 14, 2026]`;

const notYet = `Not in place yet, as of [December 14, 2026]

1. [The portal company's terms don't clearly promise to protect client information.]
Next step: [I asked for it in writing on December 14. If I don't get it, I'll choose another portal.]
Until then: [I delete papers from the portal as soon as they're in the tax software.]
Finish by: [January 15, 2027]
Done on:

2. [The old laptop still has client files from 2019 to 2023, and I don't know if it's encrypted.]
Next step: [Move the files I still have to keep to the work laptop. Wipe the old drive and have it destroyed.]
Until then: [It stays turned off in the locked cabinet.]
Finish by: [January 8, 2027]
Done on:

3. [I've never tested the backup, and the only copy is in the same house as the laptop.]
Next step: [Open ten files from it. Buy a second encrypted drive to keep in my bank box.]
Until then: [I check every Friday that the backup finished.]
Finish by: [January 29, 2027]
Done on:`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      answer={
        <>
          If you&apos;re in the business of preparing income tax returns, you need a written plan even if you work alone, and it can be short. Below is
          a whole one for a made-up office, in 14 parts you can copy. Change every line that isn&apos;t true of your office before you sign it.
        </>
      }
      lead={
        <>
          For a paid preparer with no staff, working from home or a small office. If you&apos;ve seen the blank IRS form and
          want to know what a finished plan looks like, start here.
        </>
      }
      sources={[
        G.safeguardsWho, G.ftcWritten, G.ftcParts, G.ftcExempt, G.ftcRulemaking, G.irsTemplate, G.irs4557, G.irs1345, G.caEfile,
        G.irsDataTheft, G.irsLiaison, RETURN_COPIES, G.taxConsent, G.caBreachLaw,
      ]}
      related={[
        "under-5000-clients-ftc-safeguards",
        "mfa-for-tax-preparers-which-logins",
        "how-to-fill-in-the-irs-security-plan-template",
        "tax-office-data-breach-who-to-tell",
        "wisp-example-office-with-employees",
      ]}
      next={{ title: "See what your own plan still needs" }}
      sections={[
        {
          title: "Why a one-person office needs one",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers anyone &ldquo;in the business of completing income tax returns.&rdquo;{" "}
                <Cite s={G.safeguardsWho} />{" "}The FTC was asked to leave out people who work alone. It said there was
                &ldquo;no basis to exclude sole proprietors.&rdquo; <Cite s={G.ftcRulemaking}>86 FR 70276</Cite>
              </P>
              <P>
                The plan has to be &ldquo;written in one or more readily accessible parts&rdquo; and fit &ldquo;your size and
                complexity.&rdquo; <Cite s={G.ftcWritten} />{" "}The rule gives no page count. The IRS says &ldquo;a sole
                practitioner can use a more abbreviated and simplified plan than a 10-partner accounting firm.&rdquo;{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 3</Cite>
              </P>
              <P>
                People call this plan a WISP.{" "}
                <TextLink href="/blog/what-is-a-wisp">Our guide to what a WISP is</TextLink>{" "}
                covers who needs one and who might not.
              </P>
            </>
          ),
        },
        {
          title: "The made-up office, and how to use its plan",
          body: (
            <>
              <Example title="Sample Solo Tax, a made-up office">
                <P>
                  Dana Sample prepares individual returns alone, from a room at home in Exampleville, California. Dana
                  isn&apos;t real, and neither are the dates or findings below.
                </P>
                <List
                  items={[
                    "One work laptop, one phone, a printer and a backup drive",
                    "Tax software, a client portal and a work email account",
                    "One locked cabinet of paper files",
                    "An old laptop Dana never dealt with",
                    "About 640 people on file, counting past clients, spouses and dependents",
                  ]}
                />
              </Example>
              <P>
                Everything in [brackets] is Dana&apos;s. Replace it with yours. The words outside the brackets are promises
                too, so change those as well if you do something different. If you copy the plan without changing it, you&apos;ll
                have a description of an office that doesn&apos;t exist.
              </P>
              <P>
                Do you have staff? Our <TextLink href="/sample-plan">sample records for a three-person office</TextLink>{" "}
                will be closer to yours.
              </P>
            </>
          ),
        },
        {
          title: "Plan parts 1 to 3: who, what and where",
          body: (
            <>
              <Part n={1} title="Who is in charge" text={inCharge}>
                The rule says to name one &ldquo;Qualified Individual.&rdquo; When you work alone, that can be you. The FTC
                says the person at a firm &ldquo;with a very small and simple information system will need less training and
                expertise.&rdquo; Keeping a copy away from the office is IRS advice.{" "}
                <Cite s={G.ftcParts}>314.4(a)</Cite> <Cite s={G.ftcRulemaking}>86 FR 70282</Cite>{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 3</Cite>
                {linkIsUp("/blog/who-can-be-the-qualified-individual") && (
                  <>
                    {" "}
                    <TextLink href="/blog/who-can-be-the-qualified-individual">Who can be the Qualified Individual</TextLink>{" "}
                    covers what the job includes and how to give it to someone else.
                  </>
                )}
              </Part>
              <Part n={2} title="What I hold and where it is" text={places}>
                You have to know your information, devices and systems before you can protect them. Paper counts, and so do
                old computers in a closet. If your phone opens client email, say so here and protect it like the laptop.{" "}
                <Cite s={G.ftcParts}>314.4(c)(2)</Cite> <Cite s={G.safeguardsWho}>314.2(d)</Cite>
              </Part>
              <Part n={3} title="What could go wrong" text={risks}>
                The rest of the plan is supposed to come from this list. The rule asks what could happen to client information
                and whether your protections are enough. Under 5,000 people, you don&apos;t have to write this part down. We&apos;d
                write it anyway, because it&apos;s one page and next year you can start from it.{" "}
                <Cite s={G.ftcParts}>314.4(b)</Cite> <Cite s={G.ftcExempt} />
              </Part>
            </>
          ),
        },
        {
          title: "Plan parts 4 to 9: everyday protections",
          body: (
            <>
              <Part n={4} title="Logins and who can get in" text={logins}>
                The rule asks for a second step for &ldquo;any individual accessing any information system.&rdquo; The one way
                around it is something about as strong, or stronger, that the person in charge approves in writing. Dana&apos;s
                laptop asks for a second step at sign-in. Check whether yours does.{" "}
                <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Our login guide</TextLink>{" "}
                goes through each login, including the computer itself. <Cite s={G.ftcParts}>314.4(c)(1) and (c)(5)</Cite>
              </Part>
              <Part n={5} title="Encryption" text={encryption}>
                Client information has to be encrypted where you store it and when you send it over the internet. If you truly
                can&apos;t, the person in charge has to approve another protection that works.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3)</Cite>{" "}The printed recovery key is our suggestion, in case Dana can&apos;t open the
                password manager. Keep it away from the device it opens. Dana wants a backup drive in the bank box later (part
                14), so that drive&apos;s key doesn&apos;t go there.
                {linkIsUp("/blog/encrypt-tax-office-computer") && (
                  <>
                    {" "}
                    <TextLink href="/blog/encrypt-tax-office-computer">Our encryption guide</TextLink>{" "}
                    shows how to check each device.
                  </>
                )}
              </Part>
              <Part n={6} title="Sending and receiving files" text={sending}>
                This is the same encryption rule, applied to email and the portal. The steps for emailed papers and strange
                requests are our suggestions. Changing the router&apos;s password and staying off public Wi-Fi are IRS advice.{" "}
                <Cite s={G.irs4557} />{" "}For messages you can send clients, see{" "}
                <TextLink href="/blog/can-clients-email-tax-documents">our guide to emailed tax papers</TextLink>.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3)</Cite>
              </Part>
              <Part n={7} title="Outside companies" text={companies}>
                The rule asks you to choose companies that can protect client information, have a contract that requires it, and
                check on them from time to time. It also asks you to check the security of the programs you use. Your{" "}
                <TextLink href="/blog/does-tax-software-cover-your-wisp">tax software company belongs on this list</TextLink>.
                If you pay someone for IT help, shredding or bookkeeping and they can see client files, add them too.{" "}
                <Cite s={G.ftcParts}>314.4(f) and (c)(4)</Cite>
              </Part>
              <Part n={8} title="AI tools" text={ai}>
                The FTC rule doesn&apos;t mention AI. But an AI tool that sees client information is an outside program like any other, so part 7 applies to it. A separate tax
                privacy rule says you need a client&apos;s written consent before you share or use their tax information, unless an
                exception fits. Ask a tax attorney whether one fits your tool.{" "}
                <Cite s={G.taxConsent} />
              </Part>
              <Part n={9} title="Keeping and destroying records" text={recordsText}>
                The FTC limit is two years after you last used the information for that client. You can keep it longer if you
                need it for business or a law says to. <Cite s={G.ftcParts}>314.4(c)(6)</Cite>{" "}The IRS rule asks for a copy
                of each return, or a list with set details, usually for three years after the June 30 that follows the day you gave
                the client the return to sign.{" "}
                <Cite s={RETURN_COPIES} />{" "}Signed Forms 8879 are kept for three years from the due date or the date the IRS
                received the return, whichever is later. <Cite s={G.irs1345}>Publication 1345</Cite>{" "}States can ask for longer.
                California&apos;s e-file handbook, <Src s={G.caEfile}>FTB Publication 1345</Src>, says four years for its own version, Form FTB 8879. Dana
                keeps whole files longer than the IRS minimum, so the plan gives a business reason. Check your state and your
                license before you copy the dates.
                {linkIsUp("/blog/how-long-tax-preparers-keep-client-files") && (
                  <>
                    {" "}
                    <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How long to keep each record</TextLink>{" "}
                    goes through them one by one.
                  </>
                )}{" "}The shred size is the one the IRS gives offices that e-file individual returns.{" "}
                <Cite s={G.irs1345}>Publication 1345, page 23</Cite>
                {linkIsUp("/blog/shred-client-files-and-wipe-computers") && (
                  <>
                    {" "}
                    <TextLink href="/blog/shred-client-files-and-wipe-computers">Our shredding guide</TextLink>{" "}
                    covers which shredder makes that size and how to wipe a drive.
                  </>
                )}
              </Part>
            </>
          ),
        },
        {
          title: "Plan parts 10 to 13: keeping it going",
          body: (
            <>
              <Part n={10} title="Monthly checks" text={checks}>
                The rule asks you to keep activity records, watch for misuse and regularly test your protections. It doesn&apos;t
                say how often, so monthly is Dana&apos;s choice. <Cite s={G.ftcParts}>314.4(c)(8) and (d)(1)</Cite>{" "}The weekly
                EFIN count and the backups come from the IRS. <Cite s={G.irs4557} />
                {linkIsUp("/blog/wisp-log-and-records-to-keep") && (
                  <>
                    {" "}
                    <TextLink href="/blog/wisp-log-and-records-to-keep">A filled-in month of these checks</TextLink>{" "}
                    shows what the dated note can look like.
                  </>
                )}
              </Part>
              <Part n={11} title="Training" text={training}>
                The person who runs security has to keep up with new threats. The rule also asks for staff training, and it
                doesn&apos;t say what that means when there are no staff. A dated note shows what you did, and it takes a minute to write.{" "}
                <Cite s={G.ftcParts}>314.4(e)</Cite>
                {linkIsUp("/blog/wisp-training-small-tax-office") && (
                  <>
                    {" "}
                    <TextLink href="/blog/wisp-training-small-tax-office">Our training guide</TextLink>{" "}
                    has a section for people who work alone, and a 30-minute talk for when you hire.
                  </>
                )}
              </Part>
              <Part n={12} title="Who I call if something happens" text={calls}>
                Under 5,000 people, the FTC rule doesn&apos;t make you write a full incident plan. The deadlines still apply. The
                IRS one is for anyone who e-files individual returns.{" "}
                <Cite s={G.irs1345}>Publication 1345</Cite> <Cite s={G.ftcParts}>314.4(j)</Cite> <Cite s={G.caBreachLaw} />{" "}The
                calls to state tax agencies, police and your insurance company are{" "}
                <Src s={G.irsDataTheft}>IRS advice</Src>. Calling your software company and an attorney is our suggestion. The FTC and California rules depend partly on whether
                the information was encrypted. Other states have their own.{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who to tell, and by when</TextLink>{" "}
                has the details. The IRS lists the same liaison number for every state (<Src s={G.irsLiaison} />). The other numbers are yours to fill in.
              </Part>
              <Part n={13} title="Changes, review and signature" text={changes}>
                The rule asks for a way to handle changes, and for you to update the plan when things change. The FTC says:
                &ldquo;A simple system may have equally simple change management procedures.&rdquo;{" "}
                <Cite s={G.ftcParts}>314.4(c)(7) and (g)</Cite> <Cite s={G.ftcRulemaking}>86 FR 70292</Cite>{" "}The rule doesn&apos;t
                say how often to review the plan. Yearly comes from the IRS sample, which says &ldquo;at least annually.&rdquo;{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 5</Cite>
                {linkIsUp("/blog/how-often-to-update-your-wisp") && (
                  <>
                    {" "}
                    <TextLink href="/blog/how-often-to-update-your-wisp">When to update your plan</TextLink>{" "}
                    has a one-page review form.
                  </>
                )}
              </Part>
            </>
          ),
        },
        {
          title: "Plan part 14: the “not yet” list",
          body: (
            <>
              <P>
                Dana found three problems while writing the plan. Each one gets a next step, something to do in the meantime
                and a date.
              </P>
              <CopyText title="Part 14 wording" text={notYet} />
              <P>
                Writing a gap down doesn&apos;t excuse it. The first two are things the rule asks for now, so they come first. But a
                plan that says &ldquo;all my devices are encrypted&rdquo; when one isn&apos;t would be untrue, and Dana might forget
                the old laptop again. The third one isn&apos;t in the FTC rule, which doesn&apos;t mention
                backups. Making them is IRS advice. Testing them and keeping one in another building are our suggestions.
              </P>
              <P>When you finish an item, fill in the date and fix the part of the plan it belongs to. Keep the old entry.</P>
            </>
          ),
        },
        {
          title: "What you can leave out of the IRS sample",
          body: (
            <>
              <P>
                The IRS sample plan, <Src s={G.irsTemplate} />, is written for an office with employees. If you started from it,
                these are lines you can usually drop or rewrite while you work alone.
              </P>
              <Table
                caption="Lines in the IRS sample plan that a solo preparer can change"
                head={["The IRS sample says", "If you work alone"]}
                body={[
                  ["A Public Information Officer speaks for the firm (page 7)", "Put your own name, or drop it. The FTC rule doesn't ask for this role."],
                  ["Background checks on new employees (page 8)", "Drop it. Decide what you'll check if you ever hire."],
                  ["Every employee gets a copy of the plan and signs for it (page 8)", "Drop the sheets. Sign and date the plan yourself."],
                  ["Warnings and firing for breaking the rules (page 9)", "Drop it."],
                  ["Logins and keys taken back when someone leaves (page 9)", "Rewrite it. List past helpers and old IT people, and the day you shut off each login."],
                  ["The firewall is looked after by the firm's IT provider (page 11)", "Rewrite it. If you update the router yourself, say so and say when."],
                  ["A full security review at least every 30 days (page 11)", "Write the check you'll really do, and how often."],
                  ["No remote access unless the office is staffed (page 12)", "If you never connect to your computer from somewhere else, say it's turned off."],
                ]}
              />
              <P>
                If you hire anyone, even for one season, put the staff parts back first.
                {linkIsUp("/blog/seasonal-staff-logins-tax-season") && (
                  <>
                    {" "}
                    <TextLink href="/blog/seasonal-staff-logins-tax-season">Our seasonal staff guide</TextLink>{" "}
                    covers their logins and training.
                  </>
                )}
                {linkIsUp("/blog/how-to-fill-in-the-irs-security-plan-template") && (
                  <>
                    {" "}To keep the IRS form and fill it in, use{" "}
                    <TextLink href="/blog/how-to-fill-in-the-irs-security-plan-template">our guide to the template</TextLink>.
                  </>
                )}
              </P>
            </>
          ),
        },
        {
          title: "What the FTC rule lets a small office skip",
          body: (
            <>
              <P>
                If you hold information on fewer than 5,000 people, you can skip the written version of the risk
                assessment, constant monitoring or yearly break-in tests, the written incident plan and the yearly written report.{" "}
                <Cite s={G.ftcExempt} />{" "}Dana still has to think through the risks (part 3), check that the protections work
                (part 10) and meet the breach deadlines (part 12).
              </P>
              <P>
                Count past clients whose files you still have, not only this year&apos;s.{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70301, note 344</Cite>{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count, and what you can skip</TextLink>{" "}
                has the full list and a worked example.
              </P>
            </>
          ),
        },
        {
          title: "Starting from nothing: a one-week order",
          body: (
            <>
              <P>
                Maybe you just <TextLink href="/blog/do-you-need-a-wisp-to-renew-your-ptin">renewed your PTIN</TextLink>{" "}
                and have nothing written. This order puts the protections that matter most early. Copy the matching parts of the
                plan as you finish each day. The times are our estimate for one person, about 10 hours in all.
              </P>
              <Table
                caption="One week of work for a solo preparer, with our time estimates"
                head={["Day", "What to do", "Plan parts", "Our estimate"]}
                body={[
                  ["1", "Name yourself in charge. List every place client information is kept. Go through what could go wrong.", "1, 2, 3", "1 hour 15 minutes"],
                  ["2", "Turn on second steps, starting with email and tax software. Shut off old logins.", "4", "1 hour 15 minutes"],
                  ["3", "Turn on encryption for the laptop, phone and backup drive. Save each recovery key somewhere safe, away from the device. Decide how files come in and go out.", "5, 6", "1 hour"],
                  ["4", "List your outside companies and find each one's security promise. Write your AI rule.", "7, 8", "1 hour 30 minutes"],
                  ["5", "Decide how long you keep records. Do your first monthly check.", "9, 10", "1 hour 30 minutes"],
                  ["6", "Do your own training. Look up the phone numbers for a bad day and print the page.", "11, 12", "1 hour"],
                  ["7", "Put the parts together. Write the “not yet” list. Read it all once, fix what isn't true, and sign.", "13, 14", "2 hours 30 minutes"],
                ]}
              />
              <P>
                Clearing out old files takes extra time, and so does waiting for companies to answer you. Put those on the
                &ldquo;not yet&rdquo; list with a date.
              </P>
            </>
          ),
        },
        {
          title: "Before you sign",
          body: (
            <Checklist
              items={[
                { item: "No made-up names, dates or details of Dana's are left." },
                { item: "I looked at each device today and saw that encryption is on." },
                { item: "I signed in to each account and it asked for a second step." },
                { item: "Every place I keep client information is in part 2, including paper and old computers." },
                { item: "Every company in part 2 is also in part 7." },
                { item: "I will really do the monthly check, and the first one is on my calendar." },
                { item: "Anything that isn't true yet is on the “not yet” list with a date." },
                { item: "There are no passwords, recovery keys or client names in the plan." },
                { item: "One copy is somewhere other than my office." },
              ]}
            />
          ),
        },
        {
          title: "What isn't settled",
          body: (
            <>
              <List
                items={[
                  <>
                    <strong className="font-semibold text-white">Staff training with no staff.</strong>{" "}The rule says to train
                    &ldquo;your personnel&rdquo; and doesn&apos;t say how that works for one person. The FTC has said a firm
                    with many employees would need training procedures beyond what&apos;s reasonable for a one-owner business,
                    &ldquo;such as an individual tax preparer.&rdquo; It didn&apos;t say you need none.{" "}
                    <Cite s={G.ftcParts}>314.4(e)(1)</Cite> <Cite s={G.ftcRulemaking}>86 FR 70301</Cite>
                  </>,
                  <>
                    <strong className="font-semibold text-white">A second step to sign in to your only computer.</strong>{" "}The
                    words &ldquo;any information system&rdquo; are broad, and we found nothing that says how they apply to one
                    computer used by one person. Dana uses a second step there, so this plan doesn&apos;t depend on the answer.
                  </>,
                  <>
                    <strong className="font-semibold text-white">Spouses and dependents.</strong>{" "}We found nothing that says
                    whether each one counts toward 5,000. Dana counts everyone, which is the careful way.
                  </>,
                  <>
                    <strong className="font-semibold text-white">How short is too short.</strong>{" "}The rule says the plan has to
                    fit your office, and it lists what to include. It doesn&apos;t approve any sample, and that includes this one.
                    The IRS says its own sample isn&apos;t a &ldquo;substitute for developing your own plan.&rdquo;{" "}
                    <Cite s={G.irsTemplate}>Publication 5708, page 2</Cite>
                  </>,
                ]}
              />
              <P>If one of these could change what you do, ask an attorney.</P>
            </>
          ),
        },
      ]}
    />
  );
}

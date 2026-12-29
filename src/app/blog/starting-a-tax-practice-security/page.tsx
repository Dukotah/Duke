import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, H, List, Named, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "starting-a-tax-practice-security";
export const metadata = guideMetadata(SLUG);

const S = {
  ptin: {
    label: "the IRS PTIN page",
    href: "https://www.irs.gov/tax-professionals/ptin-requirements-for-tax-return-preparers",
  },
  ptinQuestions: {
    label: "the IRS questions on who needs a PTIN",
    href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-do-i-need-a-ptin",
  },
  efile: {
    label: "the IRS e-file application page",
    href: "https://www.irs.gov/e-file-providers/become-an-authorized-e-file-provider",
  },
  efileRule: { label: "26 CFR 301.6011-7", href: "https://www.ecfr.gov/current/title-26/section-301.6011-7" },
  taxPrivacy: { label: "26 CFR 301.7216-1", href: "https://www.ecfr.gov/current/title-26/section-301.7216-1" },
  returnCopies: { label: "26 CFR 1.6107-1", href: "https://www.ecfr.gov/current/title-26/section-1.6107-1" },
  ctec: { label: "CTEC's page for tax preparers", href: "https://ctec.org/taxpreparers/" },
  ctecQuestions: { label: "CTEC's questions page", href: "https://ctec.org/faqs/" },
  ctecApply: { label: "CTEC's application page", href: "https://ctec.org/taxpreparers/new-application/" },
} as const satisfies Record<string, Source>;

const DAY_1 = `Written information security plan for [Sample Books and Tax]
Started [January 4, 2027]

Who is in charge: I, [Robin Sample], own this office and work alone. I am the Qualified Individual, the person in charge of keeping client information safe.

Work email: [the office's own email account]. I don't use my personal email for clients.
Passwords: every account has its own, saved in [password manager].`;

const DAY_2 = `Computer: [one laptop], used only for work. Nobody else has a login on it.
Encryption: on. Checked [January 5, 2027]. The recovery key is in [my password manager, with a printed copy in my safe].
Updates: install by themselves. Security software: [the one built into the laptop], turned on.
Screen: locks after [10] minutes.
Internet: my own Wi-Fi password, and I changed the password the router came with.
Phone: [approves sign-ins only. No client email or files on it].`;

const DAY_3 = `Every login that can reach client information needs a second step. It is on for:
[Laptop sign-in]
[Work email]
[Password manager]
[IRS and state tax accounts]
[Tax software, added January 8]
[Client portal, added January 7]

Exceptions I have approved, and what I use instead: [none].
My backup codes are [printed, in my safe].
Anyone who helps me gets their own login, only for the work they do. I shut it off the day they stop.`;

const DAY_4 = `Papers come in through [the client portal], by hand or by mail. Returns go back the same way. I don't send tax papers or Social Security numbers in ordinary email or text.

Client information is kept in:
[Laptop, in one folder called Clients]
[Tax software and its online copies]
[Client portal]
[Locked cabinet at home]
[Encrypted backup drive, unplugged between backups]

If a client emails or texts me a tax paper, I save it to the client's folder, delete the message and send the portal link.

Backup: every [Friday]. I last opened a file from it on [January 7, 2027].

How long I keep things: each return and its papers until [the end of the fourth year after I file it], because [the IRS wants a record of each return for about three years, and I need time to answer letters]. Then I [shred the paper and delete the files, portal and backup included].`;

const DAY_5 = `Companies that hold or can see client information:
[Tax software company]. Its security promise is in [section 9 of its terms]. Copy saved [January 8, 2027].
[Client portal company]. Its security promise is in [its data protection terms]. Copy saved [January 8, 2027].
[Email company]. Its security promise is in [its data protection terms]. Copy saved [January 8, 2027].

Before I use a new program for client information, I check that it has a second step, says how it encrypts what it stores, and promises in its contract to protect the information. I check them all again each [December].

Activity records are turned on in: [tax software, portal, email].`;

const DAY_6 = `What could go wrong, checked [January 9, 2027]:
1. Someone tricks me out of a password. Protection: second step everywhere, and I don't sign in from email links. Enough? [Yes.]
2. The laptop is stolen or breaks. Protection: encryption and the Friday backup. Enough? [Not yet. The backup drive is in the same house.]
3. I send a return to the wrong person. Protection: portal only, and I check the name first. Enough? [Yes.]
4. Someone at home sees client papers. Protection: locked cabinet, and I have the only key. Enough? [Yes.]
5. A company I use has a break-in. Protection: I clear papers from the portal once I've saved them. Enough? [Yes, for now.]

First [Monday] of each month: I look at sign-in history, updates, encryption, second steps and the backup, and write down what I found.
Training: I read [IRS Publication 4557] on [January 9, 2027] and get [the IRS email news for tax professionals]. Anyone who helps me is trained before they get a login.
Changes: before I add or replace a device, program or company, I check its encryption, second step and contract. Then I update this plan.

Not in place yet:
[Keep a second backup drive in my bank box]. By [January 22, 2027].

Next full review: [January 2028], or sooner if something changes.`;

const DAY_7 = `If I think someone got into client information, I take that device off the internet and leave it turned on. I write down what I saw and when. Then I call:

Insurance company: [phone and policy number]
Attorney: [name and phone]
IRS Stakeholder Liaison: [phone]. As soon as I can, and no later than the next business day after I confirm it.
Tax software company: [phone]
Police: [phone]
State tax agencies: [names and phones]

Clients: I write to the people whose information it was, by the deadline in their state. For California, that is [30 days after I find out].
Federal Trade Commission: its online form, if 500 or more people are involved. As soon as I can, and no later than 30 days after I find out.

A printed copy of this plan is in [my safe].
Signed: [signature], [January 11, 2027]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      answer={
        <>
          Set up your accounts, computer, second login step, file storage and software before you take a client&apos;s first
          document. Write a few true lines about each one as you finish it. In about a week, those lines become your
          written security plan, which the FTC rule requires.
        </>
      }
      lead={
        <>
          For someone opening a one-person tax office, or a bookkeeper about to prepare returns for pay. If you keep books now,
          see <a href="#bookkeepers-what-changes-that-day" className="text-copper-bright underline underline-offset-4">what changes that day</a>.
        </>
      }
      sources={[
        G.safeguardsWho, G.ftcWritten, G.ftcParts, G.ftcExempt, G.irsTemplate, G.irs4557, G.irs1345, G.irs3112,
        S.ptin, S.ptinQuestions, S.efile, S.efileRule, S.taxPrivacy, G.taxExceptions, S.returnCopies, G.caBreachLaw,
        S.ctec, S.ctecQuestions, S.ctecApply,
      ]}
      related={[
        "wisp-example-one-person-tax-office",
        "do-bookkeepers-need-a-wisp",
        "home-based-tax-preparer-wisp",
        "register-tax-website-with-irs",
      ]}
      next={{ title: "Before your first client, see what's still missing" }}
      sections={[
        {
          title: "Be ready for the first document",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers any business that is “in the business of completing income tax returns.” It
                protects “any record” with a customer&apos;s private information, on paper or on a computer.{" "}
                <Cite s={G.safeguardsWho}>16 CFR 314.2(d) and (h)</Cite>{" "}It requires a written security program, often called a
                WISP. <Cite s={G.ftcWritten} />{" "}
                <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>.
              </P>
              <P>
                The rule says nothing about extra time for a new office. A new client&apos;s W-2 usually arrives days or weeks before you
                finish the return, so we suggest being ready for the first document.
              </P>
              <P>
                If you&apos;re starting from nothing, it&apos;s also easier now, because there are no old files to sort. Our estimate is one to two hours a day for seven days. The days don&apos;t have to be in a row.
              </P>
            </>
          ),
        },
        {
          title: "Apply for these first, because some take weeks",
          body: (
            <>
              <P>
                These are separate from your security plan. We don&apos;t repeat the steps here. The agency pages have them.
              </P>
              <Table
                caption="Registrations to start before the seven days"
                head={["What", "When you need it", "How long it can take"]}
                body={[
                  [
                    "PTIN, your own number as a paid preparer",
                    <>
                      Before you prepare, or help prepare, a federal return for pay. For work in 2027, you need a 2027 PTIN.{" "}
                      <Cite s={S.ptin} />
                    </>,
                    "The IRS says about 15 minutes online for most first-time applicants. A paper form takes 6 weeks.",
                  ],
                  [
                    "EFIN, the firm's number for e-filing",
                    <>
                      Before you e-file for clients. A preparer or firm that expects to file more than 10 individual returns in a
                      year generally has to e-file them. <Cite s={S.efileRule} />
                    </>,
                    <>
                      Up to 45 days after you submit the application. Some applicants also need fingerprints.{" "}
                      <Cite s={S.efile} />
                    </>,
                  ],
                  [
                    "State registration, if your state has one",
                    <>
                      In California, people who prepare returns for a fee register with CTEC, unless they&apos;re exempt. CPAs,
                      enrolled agents and attorneys generally are. <Cite s={[S.ctec, S.ctecQuestions]} />
                    </>,
                    <>
                      CTEC asks for a 60-hour course, a background check and a bond. It says its background review generally
                      takes 2 to 8 weeks once it has the state&apos;s fingerprint report. <Cite s={[S.ctec, S.ctecApply]} />
                    </>,
                  ],
                ]}
              />
              <P>
                Don&apos;t use another firm&apos;s EFIN while you wait. The IRS says it will sanction a firm that rents or buys
                another firm&apos;s number, or that lets people who haven&apos;t passed the IRS check use its own.{" "}
                <Cite s={G.irs3112}>Publication 3112, page 9</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Day 1: accounts",
          body: (
            <>
              <P>
                Each day below ends with lines for your plan. They&apos;re filled in for Robin Sample, a made-up bookkeeper who
                is adding tax returns. Change everything in [brackets], and any other words that aren&apos;t true of you.
              </P>
              <List
                items={[
                  <>
                    Put yourself in charge, in writing. The rule wants one named person, and that can be you.{" "}
                    <Cite s={G.ftcParts}>314.4(a)</Cite>{" "}
                    <TextLink href="/blog/who-can-be-the-qualified-individual">What that job is</TextLink>.
                  </>,
                  <>
                    Open a business email account. The IRS advises separate personal and business accounts.{" "}
                    <Cite s={G.irs4557}>Publication 4557, page 10</Cite>{" "}Pick one whose
                    contract promises to protect client information. You&apos;ll save a copy of that promise on day 5.
                  </>,
                  <>
                    Set up a password manager, a program that makes and remembers a different password for each account.{" "}
                    <TextLink href="/blog/tax-office-password-rules">What to check before you use one</TextLink>.
                  </>,
                  "Turn on the second login step for the email and the password manager before you do anything else. Your other accounts can be reset through that email.",
                ]}
              />
              <CopyText title="Day 1 lines" text={DAY_1} />
            </>
          ),
        },
        {
          title: "Day 2: computer",
          body: (
            <>
              <List
                items={[
                  <>
                    Use a computer that only you use. If it has to be one you already own, remove other people&apos;s logins and
                    programs you don&apos;t need. Our guide to{" "}
                    <TextLink href="/blog/home-based-tax-preparer-wisp">working from home</TextLink>{" "}
                    covers family computers and Wi-Fi.
                  </>,
                  "Install every update, then set updates to install by themselves.",
                  <>
                    Turn on encryption, which scrambles the files so a thief can&apos;t read them. The rule asks for it on stored
                    client information. <Cite s={G.ftcParts}>314.4(c)(3)</Cite>{" "}
                    <TextLink href="/blog/encrypt-tax-office-computer">How to check it, and where to keep the recovery key</TextLink>.
                  </>,
                  "Check that the built-in security software and firewall are on.",
                  "Set the screen to lock by itself. Change the password your internet router came with.",
                ]}
              />
              <CopyText title="Day 2 lines" text={DAY_2} />
            </>
          ),
        },
        {
          title: "Day 3: second step",
          body: (
            <>
              <P>
                A second step is a code, an app or a key you need as well as the password. The rule asks for it from “any
                individual accessing any information system,” unless the person in charge approves something as strong in
                writing. <Cite s={G.ftcParts}>314.4(c)(5)</Cite>
              </P>
              <List
                items={[
                  "List every login that will reach client information, including the computer itself. Leave room for the software you'll add on days 4 and 5.",
                  "Turn the second step on for each one. Sign out and back in to see that it asks.",
                  <>
                    Save the backup codes somewhere other than your phone, so a lost phone doesn&apos;t lock you out.{" "}
                    <TextLink href="/blog/second-step-without-a-smartphone">Choices that need no smartphone</TextLink>.
                  </>,
                ]}
              />
              <P>
                <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Which logins need a second step</TextLink>{" "}
                goes through them one at a time.
              </P>
              <CopyText title="Day 3 lines" text={DAY_3} />
            </>
          ),
        },
        {
          title: "Day 4: files",
          body: (
            <>
              <List
                items={[
                  <>
                    Choose one safe way for papers to come in and go out. A client portal is a website where clients sign in to
                    trade files with you. Your tax software may include one, so look before you buy.
                  </>,
                  "Choose one place where client files live. One folder is easier to protect and back up than five.",
                  <>
                    Set up an encrypted backup and open a test file from it. Encrypted backups are IRS advice. The test is our suggestion.{" "}
                    <Cite s={G.irs4557}>Publication 4557, pages 4 and 7</Cite>
                  </>,
                  <>
                    Get a cabinet that locks if you&apos;ll take paper, and a shredder. The IRS gives e-file providers a piece size,
                    1 mm x 5 mm or smaller. <Cite s={G.irs1345}>Publication 1345, page 23</Cite>{" "}
                    <TextLink href="/blog/shred-client-files-and-wipe-computers">How to read the size on a shredder</TextLink>.
                  </>,
                  <>
                    Decide how long you&apos;ll keep files and how you&apos;ll destroy them. It&apos;s easier to choose before
                    there are any. <Cite s={G.ftcParts}>314.4(c)(6)</Cite>{" "}
                    <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How long to keep each record</TextLink>.
                  </>,
                ]}
              />
              <P>
                If your own website will collect tax details or files, you may have to list it with the IRS once you&apos;re
                approved to e-file.{" "}
                <TextLink href="/blog/register-tax-website-with-irs">Which websites to register</TextLink>. If you don&apos;t have a site yet, here&apos;s{" "}
                <TextLink href="/blog/how-much-does-a-website-cost-for-a-small-business">what one costs, and what to keep off it</TextLink>.
              </P>
              <CopyText title="Day 4 lines" text={DAY_4} />
            </>
          ),
        },
        {
          title: "Day 5: software",
          body: (
            <>
              <P>
                Do this before you pay for a full year. The rule asks you to choose companies that can protect client information,
                have a contract that requires it, and check the security of the programs you use.{" "}
                <Cite s={G.ftcParts}>314.4(f) and (c)(4)</Cite>
              </P>
              <List
                items={[
                  "Find where the company promises to protect client information. It may be in the terms, or in a separate data protection page. Save a copy with the date. If you can't find it, ask in writing.",
                  "Install the tax software from the company's own website. Turn on its second step.",
                  <>
                    Find the activity record, which shows who signed in and when. Make sure it&apos;s on.{" "}
                    <Cite s={G.ftcParts}>314.4(c)(8)</Cite>
                  </>,
                  "Go back to your day 3 list and add the new logins.",
                ]}
              />
              <P>
                <TextLink href="/blog/does-tax-software-cover-your-wisp">Tax software covers only part of your plan</TextLink>, so
                keep going.
              </P>
              <CopyText title="Day 5 lines" text={DAY_5} />
            </>
          ),
        },
        {
          title: "Day 6: plan",
          body: (
            <>
              <P>
                Put your lines from days 1 to 5 into one document. Then ask what could still go wrong. The rule says your
                protections should be based on that question, so change an earlier choice if the answer isn&apos;t good enough.{" "}
                <Cite s={G.ftcParts}>314.4(b)</Cite>
              </P>
              <P>
                Under 5,000 people, the rule doesn&apos;t make you write the risk part down. We&apos;d write it anyway, because
                it&apos;s half a page. <Cite s={G.ftcExempt} />
              </P>
              <CopyText title="Day 6 lines" text={DAY_6} />
              <P>
                Read the whole plan aloud. Cross out anything you haven&apos;t done, or move it to “not in place
                yet” with a date. If something on that list is required by the rule, finish it before you take client papers.
                You&apos;ll sign the plan on day 7, once the phone numbers are in.
              </P>
            </>
          ),
        },
        {
          title: "Day 7: calls and a practice run",
          body: (
            <>
              <List
                items={[
                  <>
                    Fill in the phone numbers you&apos;d need after a break-in. Our{" "}
                    <TextLink href="/blog/tax-office-data-breach-who-to-tell">breach guide</TextLink>{" "}
                    has the deadlines and a contact sheet.
                  </>,
                  <>
                    Call your business insurance company. Ask whether you&apos;re covered if client information is stolen. The IRS
                    suggests asking your professional liability insurer. <Cite s={G.irs4557}>Publication 4557, page 3</Cite>
                  </>,
                  "Sign and date the finished plan. Print it and keep a copy away from the computer.",
                ]}
              />
              <CopyText title="Day 7 lines" text={DAY_7} />
              <P>
                The IRS deadline in those lines is for approved e-file providers of individual returns.{" "}
                <Cite s={G.irs1345}>Publication 1345, page 6</Cite>{" "}The others are in <Src s={G.ftcParts}>314.4(j)</Src>{" "}
                and <Src s={G.caBreachLaw} />.
              </P>
              <H>Practice with a client who doesn&apos;t exist</H>
              <P>
                This is our suggestion. Make up a client and a W-2, with zeros for the Social Security number. Then follow the
                paper all the way through:
              </P>
              <List
                items={[
                  "Send the W-2 in as the client would. Do you get an email with the document attached, or only a notice?",
                  "Save it, and start a return in the software. Never e-file the practice return.",
                  "Send a finished copy back, and open it as the client would.",
                  "Search the computer for the made-up name. Look in the downloads folder, the desktop, the scanner and any synced cloud folder.",
                  "Delete every copy, then restore one from the backup.",
                ]}
              />
              <P>If a copy turns up somewhere you didn&apos;t expect, add that place to your day 4 lines or turn it off.</P>
              <P>
                Your first real inquiry may come by email from a stranger, and thieves pose as new clients. Read{" "}
                <TextLink href="/blog/new-client-email-scam-tax-preparer">how to answer a new client email</TextLink>{" "}
                before you open.
              </P>
            </>
          ),
        },
        {
          title: "Checklist before your first client",
          body: (
            <>
              <P>
                The FTC items come from the rule and apply to a new office with fewer than 5,000 people on file. Each one links to
                the wording.
              </P>
              <Checklist
                items={[
                  { item: "I have a PTIN for this year.", cite: "IRS", href: S.ptin.href, mark: "Before you start" },
                  { item: "One named person is in charge of security.", cite: "314.4(a)", href: G.ftcParts.href, mark: "Day 1" },
                  { item: "Client information is encrypted where I keep it and when I send it.", cite: "314.4(c)(3)", href: G.ftcParts.href, mark: "Days 2 and 4" },
                  { item: "Every login has a second step, or a written exception.", cite: "314.4(c)(5)", href: G.ftcParts.href, mark: "Day 3" },
                  { item: "Each person has their own login and sees only what they need.", cite: "314.4(c)(1)", href: G.ftcParts.href, mark: "Day 3" },
                  { item: "I have a list of devices, programs and places that hold client information.", cite: "314.4(c)(2)", href: G.ftcParts.href, mark: "Days 2 to 5" },
                  { item: "I've decided how long I keep files and how I destroy them.", cite: "314.4(c)(6)", href: G.ftcParts.href, mark: "Day 4" },
                  { item: "I've checked each program, and each company's contract requires it to protect client information.", cite: "314.4(c)(4), (f)", href: G.ftcParts.href, mark: "Day 5" },
                  { item: "Activity records are on, and I have a date to look at them and test my protections.", cite: "314.4(c)(8), (d)(1)", href: G.ftcParts.href, mark: "Days 5 and 6" },
                  { item: "I've thought through what could go wrong and whether my protections are enough.", cite: "314.4(b)", href: G.ftcParts.href, mark: "Day 6" },
                  { item: "I know how I'll handle training and changes.", cite: "314.4(c)(7), (e), (g)", href: G.ftcParts.href, mark: "Day 6" },
                  { item: "It's all in a written plan that is true today.", cite: "314.3(a)", href: G.ftcWritten.href, mark: "Days 6 and 7" },
                  { item: "I know who to tell, and by when, if information gets out.", cite: "314.4(j)", href: G.ftcParts.href, mark: "Day 7" },
                ]}
              />
              <P>
                For a longer plan with a note on every part, see{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">the filled-in plan for a one-person office</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Bookkeepers: what changes that day",
          body: (
            <>
              <P>
                We count “that day” as the day you agree to prepare someone&apos;s income tax return for pay. From then on, more
                rules apply, even if you use the same software for the same clients.
              </P>
              <Table
                caption="Before and after a bookkeeper starts preparing returns for pay"
                head={["", "Before: you only keep books", "After: you also prepare returns"]}
                body={[
                  [
                    "Written security plan",
                    <>
                      Not settled. The FTC rule doesn&apos;t name bookkeepers.{" "}
                      <TextLink href="/blog/do-bookkeepers-need-a-wisp">Which case are you?</TextLink>
                    </>,
                    <>
                      Required, even if you work alone. The rule&apos;s own example is a business that completes income tax
                      returns. <Cite s={[G.safeguardsWho, G.ftcWritten]} />
                    </>,
                  ],
                  [
                    "PTIN",
                    <>
                      The IRS says a firm&apos;s bookkeeper who records and organizes information, and leaves the tax decisions to
                      the preparer, doesn&apos;t need one. <Cite s={S.ptinQuestions} />
                    </>,
                    <>Needed before you prepare a federal return for pay. <Cite s={S.ptin} /></>,
                  ],
                  [
                    "Second step and encryption",
                    "Not settled under the FTC rule, but sensible. A client or tax office may require them in your contract.",
                    <>Required by the FTC rule, with limited exceptions. <Cite s={G.ftcParts}>314.4(c)(3) and (5)</Cite></>,
                  ],
                  [
                    "Your bookkeeping app, email and cloud storage",
                    "Not settled under the FTC rule. Your contracts with clients may set terms.",
                    <>
                      If they hold tax clients&apos; information, you need contract terms that protect it, and you check on the
                      companies from time to time. <Cite s={G.ftcParts}>314.4(f)</Cite>
                    </>,
                  ],
                  [
                    "Using what a client gave you",
                    "Mostly your contract and state law.",
                    <>
                      A federal tax privacy rule also limits how you use or share what they give you for the return. It can apply
                      even if you&apos;re paid to help a friend now and then. <Cite s={S.taxPrivacy} />
                    </>,
                  ],
                  [
                    "Records",
                    "Whatever you and the client agreed, plus any state rule.",
                    <>
                      If you sign returns as the preparer, you keep a copy or a list of them, generally for three years after the
                      yearly period ends. <Cite s={S.returnCopies} />
                    </>,
                  ],
                  [
                    "If information gets out",
                    "Tell the client whose records they are, and check state law.",
                    <>
                      State law still applies. The FTC must hear if at least 500 people are involved. Once you&apos;re an approved
                      e-file provider of individual returns, the IRS must hear by the next business day after you confirm it.{" "}
                      <Cite s={[G.ftcParts, G.irs1345]} />
                    </>,
                  ],
                ]}
              />
              <H>Selling bookkeeping to your tax clients</H>
              <P>
                The privacy rule lets you keep a contact list built from tax clients&apos; information. Without their consent, you
                can use it to offer tax preparation or to send general tax and business information, but it “may not be used to solicit any service or product other than tax
                return preparation services.” A separate part lets a preparer who is “lawfully engaged in the practice of law or
                accountancy” use return information to do other legal or accounting work for that client. One of its examples is an accountant
                preparing a client&apos;s books. It doesn&apos;t say whether a bookkeeper who isn&apos;t an accountant counts. Ask
                an attorney before you use tax clients&apos; information to sell bookkeeping.{" "}
                <Cite s={G.taxExceptions}>26 CFR 301.7216-2(h) and (n)</Cite>
              </P>
              <H>Your old bookkeeping files</H>
              <P>
                Once you prepare someone&apos;s personal return, we suggest treating everything you hold about that person as covered. The FTC
                rule doesn&apos;t clearly say what happens to books you keep for a business whose owner isn&apos;t your tax client.
                We suggest one plan for both, because they probably share a laptop and an email account.
              </P>
              <P>
                Before that day, clean up. Turn on the protections from days 1 to 3 for the computer and accounts you already use.
                Stop signing in as your clients, and ask each one to add you as a separate user. Move client files out of personal
                email and shared folders.
              </P>
            </>
          ),
        },
        {
          title: "What to buy, and what can wait",
          body: (
            <>
              <P>This is our suggestion for a one-person office. Where the IRS has said something, we link to it.</P>
              <Table
                caption="What a new one-person tax office should buy now, later or not at all"
                head={["Item", "When", "Why"]}
                body={[
                  ["A computer only you use", "Now", "Sharing one with family makes nearly every other line in your plan harder to keep."],
                  ["A business email account", "Now", "It's where client mail arrives and where your other passwords get reset."],
                  ["A password manager", "Now", "Every account needs its own password, and you're about to open several."],
                  ["Tax software", "Now", "Read its security terms before you pay."],
                  ["A client portal", "Now, unless your tax software has one", "Clients need something safer than an email attachment from the first day."],
                  ["An encrypted backup", "Now", "A drive you unplug, or an online backup service with a second step. A synced folder on its own isn't enough, because a deleted file can disappear from every copy."],
                  ["A locking cabinet and a shredder", "Now, if you take any paper", "If you plan to have no paper, you'll probably still get some."],
                  [
                    "Separate antivirus software",
                    "Can wait",
                    <>
                      The IRS notes that Windows and Mac computers come with security software and encryption. Make sure
                      they&apos;re on. <Cite s={G.irs4557}>Publication 4557, page 5</Cite>
                    </>,
                  ],
                  [
                    "A VPN, which is a private connection into an office network",
                    "Can wait",
                    <>
                      The IRS calls for one when people reach the firm&apos;s office network from outside. If you have one laptop and
                      no office network, there&apos;s nothing to connect to. <Cite s={G.irs4557}>Publication 4557, page 7</Cite>
                    </>,
                  ],
                  ["An office server", "Can wait", "It's one more computer to update, encrypt and back up."],
                  [
                    "A penetration test, where someone is paid to try to break in",
                    "Skip",
                    <>
                      The rule&apos;s testing paragraph that names it doesn&apos;t apply under 5,000 people. You still test your own
                      protections. <Cite s={G.ftcExempt} />{" "}
                      <TextLink href="/blog/penetration-test-small-tax-office">Tests you can do yourself</TextLink>.
                    </>,
                  ],
                  [
                    "A paid plan or template",
                    "Skip, if you're comfortable writing your own",
                    <>
                      The IRS sample is free, and so are the lines on this page. We sell help with this, so weigh our advice with
                      that in mind. <Cite s={G.irsTemplate} />
                    </>,
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "If you've already taken a client",
          body: (
            <Named
              items={[
                {
                  name: "Start today, and use today's date",
                  body: "Don't backdate the plan. Do days 1 to 3 first, because they protect the files you already have. Then find every client paper you've received, including email attachments and phone photos, and move them to one safe place.",
                },
                {
                  name: "If it's only a few returns",
                  body: (
                    <>
                      The rule leaves out businesses that are “not significantly engaged” in financial activities, but it
                      doesn&apos;t give a number of returns. We&apos;d plan as if you&apos;re covered. Ask an attorney if you want to
                      rely on that wording. <Cite s={G.safeguardsWho}>314.2(h)(3) and (4)</Cite>
                    </>
                  ),
                },
              ]}
            />
          ),
        },
      ]}
    />
  );
}

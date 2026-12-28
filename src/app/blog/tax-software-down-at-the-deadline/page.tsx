import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "tax-software-down-at-the-deadline";
export const metadata = guideMetadata(SLUG);

const S = {
  mefStatus: {
    label: "the IRS e-file status page",
    href: "https://www.irs.gov/e-file-providers/modernized-e-file-mef-status",
  },
  extension: {
    label: "the IRS extension page",
    href: "https://www.irs.gov/filing/get-an-extension-to-file-your-tax-return",
  },
  form4868: { label: "Form 4868", href: "https://www.irs.gov/pub/irs-pdf/f4868.pdf" },
  help7004: { label: "the Form 7004 instructions", href: "https://www.irs.gov/pub/irs-pdf/i7004.pdf" },
  form8948: { label: "Form 8948", href: "https://www.irs.gov/pub/irs-pdf/f8948.pdf" },
  calendar: { label: "IRS Publication 509", href: "https://www.irs.gov/pub/irs-pdf/p509.pdf" },
  directPay: { label: "IRS Direct Pay help", href: "https://www.irs.gov/payments/direct-pay-help" },
  postmark: { label: "26 CFR 301.7502-1", href: "https://www.ecfr.gov/current/title-26/section-301.7502-1" },
  postalRule: {
    label: "the Postal Service's 2025 notice on postmarks",
    href: "https://www.federalregister.gov/documents/2025/11/24/2025-20740/postmarks-and-postal-possession",
  },
  latePenalty: {
    label: "the IRS page on the late filing penalty",
    href: "https://www.irs.gov/payments/failure-to-file-penalty",
  },
  reasonableCause: {
    label: "the IRS page on penalty relief for reasonable cause",
    href: "https://www.irs.gov/payments/penalty-relief-for-reasonable-cause",
  },
  caExtension: {
    label: "the California Franchise Tax Board's extension page",
    href: "https://www.ftb.ca.gov/file/when-to-file/extension-to-file.html",
  },
  cisaOutage: {
    label: "CISA's alert on the July 2024 outage",
    href: "https://www.cisa.gov/news-events/alerts/2024/07/19/widespread-it-outage-due-crowdstrike-update",
  },
} as const satisfies Record<string, Source>;

const MESSAGE = `Hi [first name], the software we use to file tax returns is down today, [date]. Your return has not been filed yet.

Please call us at [office phone number] by [time] so we can decide together whether to file an extension. An extension gives you more time to file. It does not give you more time to pay, so we'll also talk about what you may owe today.

Please don't email or text us tax documents. We won't ask you for a password or bank details by email or text. If you get a message like that, call us at the number you already have.`;

const SHEET = `TAX SOFTWARE DOWN: OUR ONE-PAGE SHEET

Tax software: [name and version]
Customer number: [number]
Their status page: [address, saved as a bookmark on (which computers)]
Their support phone: [number, copied from a bill or the program's Help menu]
IRS e-file status: search IRS.gov for "MeF status"
IRS e-help desk: 866-255-0654

Our own copy: [what is exported], every [day and time], by [name]
Where it is kept: [encrypted drive or backup account]
How to open it without the tax software: [steps]
Last time we opened it to check: [date]

Who decides on extensions: [name, phone]
If we can't reach them in [30 minutes]: [name, phone]
We stop waiting and start extensions at: [time, and how many days before the deadline]
Post office counter closes at: [time, address]
Blank Forms 4868 and 7004, and the mailing addresses: [where]

Who contacts clients: [name], using the message saved at [place]
If it might be an attack, call: [IT person, phone] and [insurer, phone, policy number]

Checked by [name] on [date]`;

const LOG = `OUTAGE RECORD

Date and time we noticed: [ ]
What we saw, with a photo of the screen: [ ]
What the company's status page said, and when: [ ]
Support case number, and who we spoke to: [ ]
Working again at: [ ]

For each client with a deadline:
Client | What was due | Return, extension or payment | How and when it was sent | Proof saved | Client told`;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          File extensions without the software. An individual can get one by paying the IRS online and marking the payment as an
          extension, or you can mail a paper Form 4868 by the due date. Most businesses use Form 7004. Don&apos;t move client files
          to personal email, borrow a login or rush into a new program. If your files or passwords have changed too, treat it as
          an attack.
        </>
      }
      lead="For a small tax office that can't open its software or send returns with a deadline close. Start with the three checks. The sheet near the end is for the week before."
      read="December 28, 2026"
      sources={[
        S.mefStatus, G.irs1345, S.extension, S.form4868, S.help7004, S.form8948, S.calendar, S.directPay, S.postalRule, S.postmark,
        S.latePenalty, S.reasonableCause, S.caExtension, S.cisaOutage, G.irs3112, G.irsBreach, G.ftcParts,
      ]}
      related={[
        "ransomware-protection-small-business",
        "call-from-tax-software-support",
        "how-to-back-up-your-small-business-data",
        "incident-response-plan-example-tax-office",
      ]}
      next={{
        title: "Get ready before the next deadline",
        body: "When the rush is over, the free check asks plain questions about your office, including backups and who you'd call.",
      }}
      sections={[
        {
          title: "Is it the software company, the IRS or your office? Three checks",
          body: (
            <>
              <P>
                If you see a ransom note, files with strange new names, or a mouse moving by itself, skip these and go to{" "}
                <TextLink href="#outage-or-attack-how-to-tell">outage or attack</TextLink>.
              </P>
              <Numbered
                items={[
                  {
                    title: "Your office",
                    body: (
                      <p>
                        Open two other websites on the same computer. Then try the tax software on a second office computer. If
                        nothing loads anywhere, it&apos;s probably your internet. If only one computer has trouble, it&apos;s probably that
                        computer.
                      </p>
                    ),
                  },
                  {
                    title: "The software company",
                    body: (
                      <p>
                        Look at its status page or support page. Use your own bookmark, or call the number on a bill or in the
                        program&apos;s Help menu. Don&apos;t use a link or number from a message about the outage. Write down the case
                        number.
                      </p>
                    ),
                  },
                  {
                    title: "The IRS",
                    body: (
                      <p>
                        Open <Src s={S.mefStatus} />. MeF is the IRS system that receives e-filed returns. The page says that during
                        some IRS outages, MeF can still take in returns while acknowledgments wait until it&apos;s back. So a missing
                        acknowledgment doesn&apos;t tell you the return is lost.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                The IRS doesn&apos;t fix tax software. It tells offices to contact the company that sold it.{" "}
                <Cite s={G.irs1345}>Publication 1345, page 2</Cite>
              </P>
            </>
          ),
        },
        {
          title: "What you can still file without your tax software",
          body: (
            <>
              <P>
                Sort clients by what&apos;s due today, and call the ones who may owe first. Get each client&apos;s OK first. An
                extension gives more time to file, not more time to pay.{" "}
                <Cite s={G.irs1345}>Publication 1345, page 11</Cite>
              </P>
              <Table
                caption="Ways to meet a federal tax deadline while tax software is down, by type of client"
                head={["Who", "What you can do", "Watch for"]}
                body={[
                  [
                    "An individual who owes, due April 15, 2027",
                    <>
                      The client pays part or all of the estimated tax online and marks the payment as an extension. No separate
                      form is needed. <Cite s={[S.extension, S.form4868]} />
                    </>,
                    <>
                      Save the confirmation number. IRS Direct Pay is closed from 11:45 p.m. to midnight Eastern time.{" "}
                      <Cite s={S.directPay} />
                    </>,
                  ],
                  [
                    "An individual who isn't paying today",
                    <>
                      The client asks for an extension through IRS Free File, which has no income limit for extensions. Or you mail
                      a paper Form 4868. <Cite s={[S.extension, S.form4868]} />
                    </>,
                    "Form 4868 needs a proper estimate of the total tax, using what you have. The mailing address depends on the state and on whether a check is enclosed.",
                  ],
                  [
                    "A calendar-year business: due March 15, 2027 for partnerships and S corporations, April 15 for C corporations",
                    <>
                      Mail a paper Form 7004, one for each return. It needs no signature. Pay any tax due separately and on time.{" "}
                      <Cite s={[S.help7004, S.calendar]} />
                    </>,
                    "If you extend on paper and then e-file the return, the return may be processed before the extension. The IRS says that can cause a penalty notice, so keep proof of mailing.",
                  ],
                  [
                    "An individual already on extension, due October 15, 2027",
                    <>
                      The IRS generally can&apos;t give more than six months. File the return itself, on paper if you have to.{" "}
                      <Cite s={S.form4868} />
                    </>,
                    "You can only do this if you have a finished copy outside the software, or can prepare the return by hand.",
                  ],
                  [
                    "A finished return you can print",
                    <>
                      Print it for the client to sign and mail. Attach Form 8948, which explains why it&apos;s on paper, if you&apos;re a
                      preparer who has to e-file. That is generally one whose firm expects to file 11 or more returns for
                      individuals, estates and trusts in the year.{" "}
                      <Cite s={S.form8948} />
                    </>,
                    "Line 6c covers “other verifiable and documented technological difficulties experienced by the preparer.” Keep your screenshots and case number.",
                  ],
                  [
                    "A return you already sent",
                    "Ask the software company whether it reached them before the deadline, and whether it has an electronic postmark.",
                    <>
                      For an individual return, an electronic postmark on or before the due date can count as the filing date, even if
                      the IRS gets the return later. The rules on signing and on fixing a rejected return still apply. <Cite s={G.irs1345}>Publication 1345, page 7</Cite>
                    </>,
                  ],
                  [
                    "A state return",
                    "Check the state tax agency's own site. A federal extension may not cover the state.",
                    <>
                      California gives individuals six more months to file with no application, but the payment is still due on time.{" "}
                      <Cite s={S.caExtension} />
                    </>,
                  ],
                ]}
              />
              <H>If you mail anything today</H>
              <P>
                Take it to the post office counter before it closes and ask the clerk to postmark it by hand. It&apos;s free. Mail
                from a mailbox may not be postmarked until it reaches a processing center, which can be a later day.{" "}
                <Cite s={S.postalRule} />{" "}
                The postmark has to be on time no matter when you dropped the envelope in. With registered mail, the date of
                registration counts as the postmark date. The same rule covers one other Postal Service option, where the clerk
                postmarks your receipt. Ask about both at the counter, and keep the receipt.{" "}
                <Cite s={S.postmark}>26 CFR 301.7502-1(c)</Cite>{" "}
                FedEx, UPS and DHL count only for the services on the IRS list, and they can&apos;t deliver to a P.O. box.{" "}
                <Cite s={S.form4868}>Form 4868, page 4</Cite>
              </P>
              <H>When to stop waiting</H>
              <P>
                Pick a time and keep to it. We suggest noon on the due date, or earlier if you have many paper forms. A client who
                gets an extension can still file as soon as the software works.
              </P>
            </>
          ),
        },
        {
          title: "What to tell clients while you wait",
          body: (
            <>
              <P>
                Call first if the client may owe money. For the rest, send this. Don&apos;t say client information is safe unless you
                know it is.
              </P>
              <CopyText title="Message to clients" text={MESSAGE} />
            </>
          ),
        },
        {
          title: "Shortcuts to avoid while the software is down",
          body: (
            <Table
              caption="Shortcuts offices take during a tax software outage, the problem with each, and what to do instead"
              head={["Shortcut", "The problem", "Do this instead"]}
              body={[
                [
                  "Sending client files through personal email or text",
                  <>
                    Copies stay in accounts your office doesn&apos;t control. The FTC rule calls for encryption when client information
                    is stored or sent over outside networks. <Cite s={G.ftcParts}>16 CFR 314.4(c)(3)</Cite>
                  </>,
                  "Use your portal if it still works. If not, take papers in person or details by phone.",
                ],
                [
                  "Buying a new tax program tonight",
                  <>
                    You have to check a company that will hold client information, and have a contract that requires it to protect it.{" "}
                    <Cite s={G.ftcParts}>314.4(f)</Cite>{" "}Retyping returns in a program you don&apos;t know also invites mistakes.
                  </>,
                  "File extensions. Choose a second program in a quiet month, if you want one.",
                ],
                [
                  "Filing under another preparer's EFIN",
                  <>
                    The IRS says providers must protect their EFINs and “never share them.” <Cite s={G.irs3112} />
                  </>,
                  "A client can choose to hire another preparer, who then files under their own name and EFIN.",
                ],
                [
                  "Sharing one login, or turning off the second step",
                  <>
                    Nobody can tell who did what, and a stolen password is enough to get in. The rule lets in only authorized users
                    and calls for a second step. <Cite s={G.ftcParts}>314.4(c)(1) and (c)(5)</Cite>
                  </>,
                  "Ask the company to fix the locked account. Extend that person's clients.",
                ],
                [
                  "Following a “fix” from an email, text or caller",
                  <>
                    Criminals use outages. During the July 2024 Windows outage, CISA saw them use it for phishing and said to “only
                    follow instructions from legitimate sources.” <Cite s={S.cisaOutage} />
                  </>,
                  <>
                    Hang up and call the company yourself.{" "}
                    <TextLink href="/blog/call-from-tax-software-support">How to check a support call</TextLink>.
                  </>,
                ],
                [
                  "Turning off antivirus or the firewall to see if it helps",
                  "It opens the computer to attack and won't fix a problem on the company's side.",
                  "Leave them on unless the company's support, on a call you made, walks you through a short test. Turn them back on before you hang up.",
                ],
                [
                  "Filling in Form 4868 on a free PDF website",
                  "The client's Social Security number goes to a company you haven't checked.",
                  "Download the form from IRS.gov and fill it in on your own computer, or print it and use a pen.",
                ],
              ]}
            />
          ),
        },
        {
          title: "Outage or attack? How to tell",
          body: (
            <>
              <P>
                Go down the table. Even one thing from the last column is enough to treat it as an attack until someone who knows
                has looked.
              </P>
              <Table
                caption="Signs that tax software trouble is an ordinary outage, and signs that it is an attack"
                head={["Where to look", "Looks like an outage", "Treat it as an attack"]}
                body={[
                  [
                    "The software company",
                    "It has posted a notice about a technical problem.",
                    "It says it had a security incident, or that someone got into your account.",
                  ],
                  [
                    "The screen",
                    "“Service unavailable,” or a page that won't load.",
                    "A demand for money, or files that have new names and won't open.",
                  ],
                  [
                    "Your login",
                    "Nobody can sign in, and the error is the same for everyone.",
                    "Your password stopped working, codes arrive that you didn't ask for, or there's a user you don't know.",
                  ],
                  [
                    "Your computers",
                    "Everything except the tax software works.",
                    "The mouse moves by itself, or antivirus is off and nobody turned it off.",
                  ],
                  [
                    "Your e-file reports",
                    "The numbers match what you sent.",
                    "You have more acknowledgments than returns you filed, or several clients are rejected because a return was already filed.",
                  ],
                ]}
              />
              <P>
                The IRS lists slow computers, a cursor that moves by itself, being locked out, and extra acknowledgments among the
                signs of a data breach. <Cite s={G.irsBreach} />{" "}
                A slow computer or a lockout can have a harmless cause. Have it checked anyway.
              </P>
              <P>
                If only your office is affected and nothing in the last column fits, it may be a broken computer or a setting. Call
                your IT person before you change anything.
              </P>
              <H>If it looks like an attack on your office</H>
              <List
                items={[
                  "Unplug the network cable and turn off Wi-Fi on the affected computers. Leave them on.",
                  "Don't plug in your backup drive.",
                  "Call your IT person and your insurer by phone. Don't use office email.",
                  <>
                    Follow <TextLink href="/blog/ransomware-protection-small-business">the first-hour ransomware steps</TextLink>.
                    If you use a phone or another clean computer, you can still ask clients to pay and extend online.
                  </>,
                ]}
              />
              <P>
                IRS e-file providers of individual returns must report a security incident to the IRS no later than the next business
                day after it&apos;s confirmed. <Cite s={G.irs1345}>Publication 1345, page 6</Cite>{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who to tell after a breach</TextLink>{" "}
                lists the others.
              </P>
              <H>If the software company was attacked</H>
              <P>
                Stop signing in until the company says it&apos;s safe. Ask in writing whether your clients&apos; information was seen or
                taken, and keep the answer. If you used that password anywhere else, change it there from a computer you trust. Then
                ask an attorney which notices fall to you.
              </P>
            </>
          ),
        },
        {
          title: "What to do when the software comes back",
          body: (
            <Numbered
              items={[
                {
                  title: "Check before you resend",
                  body: (
                    <p>
                      Look up each return you sent around the time it failed. An e-filed return isn&apos;t considered filed until the
                      IRS accepts it. <Cite s={G.irs1345}>Publication 1345, page 7</Cite>{" "}
                      If you see neither an acceptance nor a rejection, ask the company before you send it again.
                    </p>
                  ),
                },
                {
                  title: "Fix rejected returns quickly",
                  body: (
                    <p>
                      An individual return sent on time and then rejected still counts as on time if you correct and resend it by the
                      fifth calendar day after the due date. If it can&apos;t be fixed, the client can still file on paper by the due
                      date or within ten calendar days of the rejection notice, whichever is later, with a note saying why. None of
                      this helps a return you never sent. <Cite s={G.irs1345}>Publication 1345, pages 21 and 22</Cite>
                    </p>
                  ),
                },
                {
                  title: "Open a few returns",
                  body: <p>Compare the last ones you worked on with your notes or your own copy. Look for missing entries.</p>,
                },
                {
                  title: "Undo anything temporary",
                  body: <p>Remove extra logins, turn settings back on, and shred spare paper copies. Keep your proof of mailing.</p>,
                },
                {
                  title: "Finish the record",
                  body: (
                    <>
                      <p>Start this on the day, while you can still take pictures of the screen.</p>
                      <CopyText title="Outage record" text={LOG} />
                    </>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "Does an outage excuse a late return?",
          body: (
            <P>
              Sometimes, but don&apos;t count on it. The IRS says all due dates apply to e-filed returns.{" "}
              <Cite s={G.irs1345}>Publication 1345, page 7</Cite>{" "}
              The late filing penalty doesn&apos;t apply if the client can show reasonable cause. <Cite s={S.latePenalty} />{" "}
              The IRS lists “system issues that delayed a timely electronic filing or payment” as an example of a reason that may
              qualify. It also says relying on a tax professional generally doesn&apos;t. <Cite s={S.reasonableCause} />{" "}
              We found no IRS statement on how it treats a tax software company&apos;s outage when paper was still possible. Save your
              proof, and ask a tax attorney about a return that went in late.
            </P>
          ),
        },
        {
          title: "The one-page sheet to fill in the week before",
          body: (
            <>
              <P>
                Allow about an hour, which is our estimate. Print it, because you may not be able to open the file on the day. Leave
                passwords off it.
              </P>
              <Example title="Filled in for a made-up two-person office">
                <P>Rosa owns this made-up office and Ben prepares returns with her. The names, numbers and times are invented.</P>
                <Table
                  caption="A filled-in tax software outage sheet for a made-up two-person office"
                  head={["Item", "What they wrote"]}
                  body={[
                    ["Software and customer number", "Our online tax program, customer 00000"],
                    ["Status page", "Bookmarked as “Tax software status” on both computers and Rosa's phone"],
                    ["Support phone", "555-0100, copied from the January bill"],
                    ["IRS checks", "Search IRS.gov for “MeF status.” IRS e-help desk, 866-255-0654"],
                    [
                      "Our own copy",
                      "Ben saves it every Friday at 4 p.m., and daily in the last week before a deadline: the client list with phone numbers and due dates, PDFs of last year's returns, and PDFs of finished returns not yet filed",
                    ],
                    ["Where it's kept", "Encrypted drive in the locked cabinet. Rosa and Ben each know how to unlock it"],
                    ["Last opened to check", "April 2, on Rosa's computer, without the tax program"],
                    ["Who decides on extensions", "Rosa. If she can't be reached in 30 minutes, Ben decides"],
                    [
                      "When we stop waiting",
                      "Noon the day before, for anyone still missing papers. Noon on the due date, for everyone else",
                    ],
                    ["Paper", "20 blank Forms 4868, 5 blank Forms 7004, the address pages and envelopes, in the top drawer"],
                    ["Post office", "Counter closes at 5 p.m. Ben leaves by 3:30"],
                    ["Client messages", "Ben calls clients who may owe. Rosa sends the saved message to the rest"],
                    ["If it might be an attack", "IT person, 555-0101. Insurer, 555-0102, policy number on the card in the drawer"],
                    ["Checked", "Rosa, April 2"],
                  ]}
                />
              </Example>
              <CopyText title="Blank outage sheet" text={SHEET} />
              <P>
                The weekly copy matters most, because without phone numbers and last year&apos;s figures you can&apos;t easily extend
                anyone. If your program can&apos;t export a whole file, save the client list and the PDFs. Keep the copy encrypted, and
                delete old ones.{" "}
                <TextLink href="/blog/how-to-back-up-your-small-business-data">Our backup guide</TextLink>{" "}
                covers where some programs keep their data and how to test a copy.
              </P>
              <P>
                Keep the sheet with your <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What to ask the software company afterward",
          body: (
            <>
              <P>
                Send these in writing and keep the reply. The FTC rule has you check from time to time on companies that hold your
                client information. <Cite s={G.ftcParts}>314.4(f)(3)</Cite>
              </P>
              <List
                items={[
                  "What failed, and when did it start and end?",
                  "Was it a security incident? Could anyone have seen, copied or changed our client files?",
                  "Which of our returns and extensions did you receive that day, at what time, and do they have electronic postmarks?",
                  "Was any of our work lost? What date were the files restored from?",
                  "Can you give us a dated letter about the outage for our records?",
                  "How can we export our clients' files ourselves, and can we open them without your program?",
                  "Where will you post news next time, and what does our contract say about outages?",
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}

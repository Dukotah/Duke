import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "new-client-email-scam-tax-preparer";
export const metadata = guideMetadata(SLUG);

const S = {
  warning2026: {
    label: "IRS news release IR-2026-85",
    href: "https://www.irs.gov/newsroom/security-summit-warns-tax-pros-to-watch-out-for-phishing-emails-and-other-attacks",
  },
  newClient2024: {
    label: "IRS news release IR-2024-05",
    href: "https://content.govdelivery.com/accounts/USIRS/bulletins/383fe95",
  },
  dirtyDozen2024: {
    label: "IRS news release IR-2024-100",
    href: "https://content.govdelivery.com/accounts/USIRS/bulletins/3955003",
  },
  reportFake: {
    label: "the IRS page on reporting fake messages",
    href: "https://www.irs.gov/help/report-fraud/report-fake-irs-treasury-or-tax-related-emails-and-messages",
  },
  gmailScan: { label: "Google on virus scanning", href: "https://support.google.com/mail/answer/25760" },
} as const satisfies Record<string, Source>;

const REPLY = `Subject: Becoming a new client

Hello [first name],

Thank you for writing. We start with a short phone call for every new client. Please call our office at [office phone number], [days and hours], and ask for [name]. You can also find our number on our website, [web address].

Please don't send any tax papers, links or ID by email. We don't open files from people we haven't spoken with. If we can take on your return, we'll send you our own secure link for your papers, or you can bring them in.

If a phone call is hard for you, you can come by the office at [address] during those hours.

[Your name]
[Office name]`;

const CALL_SHEET = `NEW CLIENT INTAKE

Name: [name]
Date first heard from: [date]     How: [email, phone, walk-in, referral]
If referred, by whom: [name]     Did we ask that person? [yes, no]

1. FIRST MESSAGE
Did it come with a file or link? [yes, no]     We did not open it: [initials]

2. CALL OR VISIT
Date: [date]     Who spoke with them: [name]
What they need: [type of return, years, states]
Why they are changing preparers: [answer]
Email address, read back to them: [address]

3. OUR LINK
We agreed to take them on: [yes, no]     Date we sent our own upload link: [date]

4. PAPERS
We checked who they are before opening papers: [how, date, initials]
File types we expected: [PDF or photos]     Anything odd? [notes]
First email, if it had a file or link: reported [date], deleted [date]`;

const STAFF_LINE = `Every new client starts with a call or a visit. Don't open a file or link from someone we haven't spoken with and agreed to help, even if the email looks normal or names someone we know. If it's only a question, send the standard reply. If it came with a file or a link, or something seems off, don't reply. Show it to [name]. If you already clicked, tell [name] right away. You won't be in trouble for speaking up.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          You can&apos;t tell from the email, so don&apos;t open its file or link. If it only asks a question, reply with your
          office phone number and ask them to call. If it came with a file or link, or looks wrong, don&apos;t reply to it.
        </>
      }
      lead={
        <>
          For small tax offices that get emails from strangers asking for help with a return. There&apos;s a reply to copy, and a
          four-step routine to use with every new client. If someone already opened the file,{" "}
          <TextLink href="#if-someone-already-clicked">start here</TextLink>.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.warning2026,
        S.newClient2024,
        S.dirtyDozen2024,
        S.reportFake,
        G.irs4557,
        G.irsTemplate,
        G.irs1345,
        G.irsLiaison,
        G.ftcParts,
        S.gmailScan,
      ]}
      related={[
        "email-asking-for-efin-letter",
        "can-clients-email-tax-documents",
        "keep-copies-of-client-id",
        "first-day-lost-laptop-suspicious-login",
      ]}
      next={{ title: "See what else your office should have in place" }}
      sections={[
        {
          title: "How the scam works",
          body: (
            <>
              <P>
                The IRS warned about this again in August 2026. The senders “pretend to be potential clients to trick
                practitioners into opening links or attachments that infect computer systems to steal client information.”{" "}
                <Cite s={S.warning2026} />
              </P>
              <P>It comes in two forms. <Cite s={S.newClient2024} /></P>
              <List
                items={[
                  "The first email already has the bad file or link in it.",
                  "The first email only asks if you're taking new clients. You answer, and the bad file or link comes in the second email.",
                ]}
              />
              <P>
                So a harmless first email proves nothing about the next one. The same notice says the link may lead to a site
                that collects your email address and password.
              </P>
            </>
          ),
        },
        {
          title: "The reply to send",
          body: (
            <>
              <P>
                Use this when the email only asks a question. It gives a real person an easy next step, and it tells them
                nothing about your clients. Type in your own office number, not one from their email.
              </P>
              <CopyText title="Reply to a possible new client" text={REPLY} />
              <P>
                If they answer with a file or a link anyway, don&apos;t open it and don&apos;t write back. They have your number.
              </P>
              <P>
                This reply is our suggestion, and the IRS is stricter in places. Publication 4557 says “Do not respond to suspicious
                or unknown emails”. It also says to make contact with potential clients “first by phone, for example.”{" "}
                <Cite s={G.irs4557}>Publication 4557, page 10</Cite>{" "}
                If you&apos;d rather follow the strict version, put the same words on your website&apos;s contact page and answer
                new people only by phone.
              </P>
            </>
          ),
        },
        {
          title: "Four steps for every new client",
          body: (
            <>
              <P>
                Do these for everyone, including people a friend sent you. Then nobody in the office has to guess which emails are
                real.
              </P>
              <Numbered
                items={[
                  {
                    title: "Sort the email without opening anything in it",
                    body: (
                      <>
                        <p>Reading the message is enough. Then pick one:</p>
                        <List
                          items={[
                            "It only asks a question. Send the reply above.",
                            "It has a file or link but seems ordinary. Don't open it. If they gave a phone number, call it. If they didn't, leave it. A real person can still find your number on your website.",
                            <>
                              It looks suspicious. The IRS says “Don&apos;t reply, click links or open attachments.” Report it, then delete
                              it. <Cite s={S.reportFake} />
                            </>,
                          ]}
                        />
                      </>
                    ),
                  },
                  {
                    title: "Talk to them",
                    body: (
                      <>
                        <p>
                          The IRS advice is to call the potential client “to confirm the email is from them.”{" "}
                          <Cite s={S.dirtyDozen2024} />{" "}
                          Ask what kind of return they need, for which years and states, why they&apos;re changing preparers, and how
                          they found you. Have them say their email address, and read it back.
                        </p>
                        <p>
                          A call helps, but a thief can use a phone too. If you called a number from the email, you only know that
                          the sender answers it. Don&apos;t open the first file because the call went well. Go to step 3.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Send your own link",
                    body: (
                      <p>
                        If you want the client, invite them to your client portal, or have them bring the papers in. Use your link
                        and never theirs. If they say everything is already in their shared folder, ask them to upload it to yours.{" "}
                        <TextLink href="/blog/can-clients-email-tax-documents">Other ways to take in papers</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Check who they are, then open the papers",
                    body: (
                      <>
                        <p>
                          Look at their photo ID, in person or on a video call, before you start work.
                          {linkIsUp("/blog/keep-copies-of-client-id") && (
                            <>
                              {" "}
                              <TextLink href="/blog/keep-copies-of-client-id">Whether to keep a copy</TextLink> is a separate question.
                            </>
                          )}
                        </p>
                        <p>
                          A portal doesn&apos;t make a file safe. Tell people to send PDFs or photos. If you get a ZIP file, a program,
                          or a document that asks you to turn something on, stop and call them. The IRS also says to scan files with
                          your security software before you download them.{" "}
                          <Cite s={G.irs4557}>Publication 4557, page 10</Cite>
                        </p>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                No rule we found sets out these four steps. They&apos;re our way of putting the IRS advice in order. This sheet keeps
                a record for each person.
              </P>
              <CopyText title="New client intake sheet" text={CALL_SHEET} />
            </>
          ),
        },
        {
          title: "A sample email, marked up line by line",
          body: (
            <>
              <Example title="A made-up email">
                <P>We wrote this one. The name and addresses are invented.</P>
                <P>
                  <strong>From:</strong> Dana Whitlock, dana.whitlock@mail.example
                  <br />
                  <strong>Replies go to:</strong> d.whitlock.files@post.example
                  <br />
                  <strong>Subject:</strong> New client for 2026 return
                </P>
                <P>Hello,</P>
                <P>
                  I found your office online. My preparer retired and I&apos;m looking for a new one. Are you taking new clients for
                  2026 returns?
                </P>
                <P>I also got an IRS letter about last year&apos;s return, and I&apos;m worried about the date on it.</P>
                <P>My W-2 and last year&apos;s return are here: [View my documents]. Sign in with your email to see them.</P>
                <P>I&apos;m traveling and can&apos;t take calls. Please look today and tell me your fee.</P>
                <P>Dana</P>
              </Example>
              <P>
                The ratings below are our judgment. Read each row as if that line were the only odd thing in the email.
              </P>
              <Table
                caption="The made-up email, line by line"
                head={["The line", "What it tells you", "What to do about it"]}
                body={[
                  [
                    "“From: Dana Whitlock”",
                    "Nothing. Anyone can type any name, and a real person's account can be stolen.",
                    "Don't look the name up and feel reassured.",
                  ],
                  [
                    "Replies go to a different address",
                    "A strong sign. You'd be writing to someone other than the address you see. Some people do have a good reason for it.",
                    "Before you send any reply, read the address in the “To” box.",
                  ],
                  [
                    "“I found your office online. My preparer retired”",
                    "Nothing. Real clients say this, and so do thieves.",
                    "Ask about it on the call.",
                  ],
                  [
                    "“Are you taking new clients?”",
                    "Nothing. On its own, this is the email that gets the standard reply.",
                    "Read on to see if there's a file or link.",
                  ],
                  [
                    "“I got an IRS letter”",
                    "Nothing yet. It's a common reason to look for help, and it also makes you curious about the file.",
                    "Ask them to read you the notice number on the call.",
                  ],
                  [
                    "“View my documents”",
                    "The strongest sign here. A stranger wants you to open something before you've spoken.",
                    "Don't click.",
                  ],
                  [
                    "“Sign in with your email”",
                    "A strong sign. You'd be typing your password into a page that a stranger picked.",
                    "Never sign in from a link in the email.",
                  ],
                  [
                    "“I can't take calls”",
                    "A strong sign next to a link. It closes off the easiest way to check. Some real people do have trouble with calls.",
                    "Offer a visit. Don't skip the step.",
                  ],
                  [
                    "“Please look today”",
                    "A mild sign. The IRS lists urgent messages that push you to open something. Real clients are in a hurry too.",
                    "Take the same four steps at the same pace.",
                  ],
                ]}
              />
              <P>
                Put the rows together and this email is suspicious. Don&apos;t reply at all, even to offer a visit. Report it
                and delete it.
              </P>
              <P>
                For a real one, the IRS has published{" "}
                <Src s={S.newClient2024}>the text of a new client scam email</Src>. It has a link labeled “HERE TO VIEW MY
                CREDENTIAL” and ends with “Kindly prompt how you plan to push ahead.”
              </P>
            </>
          ),
        },
        {
          title: "Signs that matter, and signs that don't",
          body: (
            <>
              <P>
                Besides the strong signs in the table, the IRS lists two more that should stop you. One is a web or email address that&apos;s
                one letter off from one you know. The other is a second copy of an email you already had, now with a new file or
                link. <Cite s={S.warning2026} />
              </P>
              <P>These don&apos;t make an email safe:</P>
              <List
                items={[
                  <>
                    Good spelling and real tax details. The IRS says thieves reuse real emails between a taxpayer and a preparer,
                    taken from a stolen account. <Cite s={S.newClient2024} />
                  </>,
                  "A friend's or client's name. Their account may have been broken into. Call them on a number you already had.",
                  <>
                    No virus warning. Gmail, for example, says it rejects mail when it finds “a known virus” attached.{" "}
                    <Cite s={S.gmailScan} /> A new virus may not be known yet, and a link to a fake page isn&apos;t an attachment.
                  </>,
                ]}
              />
              <P>
                And these don&apos;t prove it&apos;s fake: a free email address, clumsy English, a late-night message or a messy tax
                problem. A real client can have all four. The IRS does list poorly built sentences and odd word choices as
                warning signs, so take extra care. <Cite s={S.dirtyDozen2024} />{" "}
                If that&apos;s all you see, give them the same call as everyone else.
              </P>
            </>
          ),
        },
        {
          title: "How to report it",
          body: (
            <>
              <P>
                Send it to phishing@irs.gov with the subject line “Spearphishing.” That&apos;s the IRS word for a scam aimed at one
                person or office. Save the email as a file and attach it, or choose “Forward as attachment” if your email has
                that. Plain forwarding removes details the IRS uses to identify the scammer. The IRS page also asks you to report it to
                the Treasury inspector general, and has the link. <Cite s={S.reportFake} />
              </P>
              <P>
                Then delete it, and tell the others in your office, because they may have the same email. If anyone clicked or
                opened the file, keep the email until your IT person has seen it.
              </P>
            </>
          ),
        },
        {
          title: "If someone already clicked",
          body: (
            <>
              <P>
                Write down the time and what they did. Then use the row that fits. If you aren&apos;t sure, use the first. If two
                fit, do both. Except where a source is linked, these first steps are our suggestions.
              </P>
              <Table
                caption="First steps after someone clicked"
                head={["What happened", "Do this first"]}
                body={[
                  [
                    "They opened or ran a file",
                    <>
                      Unplug the network cable and turn off Wi-Fi on that computer. Leave the computer on, because turning it off can
                      lose evidence. Call your IT person from a phone.
                    </>,
                  ],
                  [
                    "They typed in a password",
                    "From a different computer, change that password and sign the account out everywhere. Change it anywhere else it was used. Then look for new email forwarding rules.",
                  ],
                  [
                    "They clicked, saw a page and closed it",
                    "Stop using that computer for client work until it has had a full scan with your security software. If the scan finds something or a file was downloaded, use the first row.",
                  ],
                  [
                    "They only replied",
                    "A reply alone doesn't give anyone your files. Don't open what comes next. If the reply had client information in it, treat it as a possible breach.",
                  ],
                ]}
              />
              <P>
                If client information may have been reached, call your insurer and an attorney the same day.
                {linkIsUp("/blog/first-day-lost-laptop-suspicious-login") && (
                  <>
                    {" "}Then work through <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the first-day steps</TextLink>.
                  </>
                )}
              </P>
              <P>
                If your office is an IRS e-file provider for individual returns, you must report a security incident to the IRS
                “as soon as possible but not later than the next business day after confirmation of the incident.” That covers any
                event that can expose, change or destroy taxpayer information.{" "}
                <Cite s={G.irs1345}>Publication 1345, page 6</Cite>{" "}
                An office that only e-files returns for its clients reports to its{" "}
                <Src s={G.irsLiaison}>IRS Stakeholder Liaison</Src>.{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who else to tell, and by when</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "A line for staff training",
          body: (
            <>
              <P>
                The FTC rule requires security training for your staff. <Cite s={G.ftcParts}>16 CFR 314.4(e)(1)</Cite>{" "}
                It doesn&apos;t mention this scam by name. The IRS sample plan tells staff not to open a link or attachment they
                weren&apos;t expecting, and says to train them on who to notify. <Cite s={G.irsTemplate} />
              </P>
              <CopyText title="New client emails: what we do" text={STAFF_LINE} />
              <P>
                Read it out before tax season, and give it to anyone who answers the office email. Put it in{" "}
                <TextLink href="/blog/what-is-a-wisp">your written security plan</TextLink> too, and note the date you went over it.
                {linkIsUp("/blog/wisp-training-small-tax-office") && (
                  <>
                    {" "}To cover it with your other topics, use our{" "}
                    <TextLink href="/blog/wisp-training-small-tax-office">30-minute training agenda</TextLink>.
                  </>
                )}
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "fax-client-tax-documents";
export const metadata = guideMetadata(SLUG);

const S = {
  phoneLines: { label: "NIST on phone security", href: "https://csrc.nist.gov/pubs/sp/800/58/final" },
  copiers: { label: "NIST on copiers and printers", href: "https://csrc.nist.gov/pubs/ir/8023/final" },
  irs1075: { label: "IRS Publication 1075", href: "https://www.irs.gov/pub/irs-pdf/p1075.pdf" },
  signatures: {
    label: "the IRS questions and answers on signing forms",
    href: "https://www.irs.gov/e-file-providers/frequently-asked-questions-for-irs-efile-signature-authorization",
  },
  faxAlerts: { label: "Dropbox on fax alerts", href: "https://help.dropbox.com/account-settings/fax-notification-settings" },
  faxShared: { label: "Dropbox on shared fax numbers", href: "https://help.dropbox.com/account-settings/receive-faxes-multiple-email-addresses" },
  faxManage: { label: "Dropbox on managing faxes", href: "https://help.dropbox.com/view-edit/manage-faxes-dropbox-fax" },
  faxDelete: { label: "Dropbox on deleting a fax", href: "https://help.dropbox.com/delete-restore/delete-fax-dropbox-fax" },
} as const satisfies Record<string, Source>;

const COVER = `FAX: PRIVATE INFORMATION

To: [person's full name], [office]
Fax number: [number]
From: [your name], [your office]
Call us at: [office phone number]
Date and time: [date, time]
Pages, counting this one: [number]
Our reference: [a number that means something only to us]

These pages contain private information. Please hand them straight to the person named above and keep them out of open trays.

If you are not that person, please don't read, copy or pass on these pages. Call us at the number above. We'll ask you to destroy them, delete any electronic copy, and tell us when it's done.`;

const WRONG_NUMBER = `To whoever receives faxes at this number:

On [date] at about [time] we sent [number] pages to this number by mistake. They contain private information.

Please don't read, copy or pass them on. Please call [name] at [office phone number] before you do anything else with them.

Thank you,
[Name], [office]`;

const QUESTIONS = `Subject: Security questions about our fax account

Hello,

We are a tax office and our faxes contain private client information. Please answer these in writing, or send us the page that does:

1. Do you encrypt faxes while they're stored, and when they move between your service and our computer?
2. When you email us a fax, is it attached? Can we get an alert with no attachment?
3. How long do you keep sent and received faxes, including any backup copies? Can we set them to delete on a schedule?
4. When we delete a fax, when is it gone from your systems?
5. Can each of our staff have their own login, with a second step at sign-in?
6. Can we see who opened, downloaded or deleted a fax?
7. How soon will you tell us if someone gets into our faxes?
8. If we close the account, what happens to our faxes and our fax number?
9. Which contract terms say you will protect our clients' information?

Thank you,
[Name], [office]`;

const PLAN = `FAXES

We use a fax only when the other side can't use [portal name].

Our fax number is [number]. It reaches [a machine in (place) / an online service, (company)]. [Name] can use it.

Before we fax client information, we read the number back against the one in our records. For a number we haven't used before, we call the office first, using a phone number we already have or one from its official website. We use a cover sheet with no Social Security numbers and no client names, unless the client is the person we're faxing. We stay with the machine until the pages are through, then take the pages and the confirmation with us.

[Machine: It isn't in reach of visitors. Faxes that arrive after hours are held in memory until someone enters a code. / Online service: Alerts come without the fax attached. Each person has their own login and a second step.]

The same working day, the person who gets a fax saves it to the client's file, checks that it can be read, and removes the other copies: the paper, the online copy, the email and the Downloads copy.

If a fax goes to the wrong number, whoever notices tells [name] right away. [Name] follows our wrong-number steps and keeps a record.

Before a fax machine leaves the office, its memory and any drive are cleared, and we write down the date and who did it.

Approved by [name] on [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          It can be, if you control where the pages land. With a fax machine, the main risks are a wrong number and paper left in
          the tray. With an online fax service, the fax is a stored file, so it needs the same care as email. If the other side
          can use your secure client portal, use that.
        </>
      }
      lead={
        <>
          For tax offices that still trade papers by fax with clients, lenders or other offices. If you just sent one to the
          wrong place, go to <a href="#sent-a-fax-to-the-wrong-number-do-this-now" className="text-copper-bright underline underline-offset-4">the wrong-number steps</a>.
        </>
      }
      read="December 28, 2026"
      sources={[
        G.ftcParts, G.safeguardsWho, G.ftcRulemaking, G.irs1345, G.irsLiaison, S.signatures, S.irs1075, G.irsTemplate, G.taxConsent,
        S.phoneLines, S.copiers, S.faxAlerts, S.faxShared, S.faxManage, S.faxDelete,
      ]}
      related={[
        "can-clients-email-tax-documents",
        "scan-to-email-tax-office",
        "client-fails-identity-questions-form-8879",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "See where else client papers can slip out" }}
      sections={[
        {
          title: "Which kind of fax do you have?",
          body: (
            <>
              <P>
                Look at how a fax reaches you. If you read it in an email, an app or a website, you have an online service, even if
                your fax number is years old. Some offices have both.
              </P>
              <Table
                caption="How a fax machine and an online fax service differ"
                head={["", "Fax machine", "Online fax service"]}
                body={[
                  ["How it arrives", "On paper, or held in the machine's memory.", "As a file on the company's website, and often by email too."],
                  ["Who can see it", "Anyone who walks past the tray.", "Anyone who can get into the fax account or the mailbox."],
                  ["Copies left behind", "Paper, the confirmation page, and possibly the machine's memory.", "The fax account, email, Downloads and other devices."],
                  ["What to fix first", "Where the machine sits, and faxes that print after hours.", "Email attachments, shared logins and old faxes."],
                ]}
              />
              <P>
                You control only your end. The number you dial may be a machine in a hallway or an inbox ten people share. Ask
                before you send. If they can&apos;t use your portal,{" "}
                <TextLink href="/blog/send-encrypted-email-outlook-gmail">encrypted email</TextLink>{" "}
                is another choice. If you&apos;re a taxpayer faxing your own papers, ask your preparer the same thing.
              </P>
            </>
          ),
        },
        {
          title: "Fax machine: where each copy ends up",
          body: (
            <>
              <P>Follow one client&apos;s W-2 through the machine. Each row is a place to check.</P>
              <Table
                caption="Where a fax sent or received on a fax machine can leave a copy, and what to do about each one"
                head={["Place", "What can go wrong", "What to do"]}
                body={[
                  ["The keypad", "One wrong digit sends the W-2 to a stranger.", "Read the number back against your records before you press Send. Use saved numbers for places you fax often, and check them each year."],
                  ["The glass or feeder", "The original stays behind.", "Take it with you before you leave the machine."],
                  ["The confirmation page", "Some machines print a small picture of the first page on it.", "Look at one of yours. If it shows the page, send a cover sheet first, and file or shred the confirmation."],
                  ["The tray", "A fax arrives at 7 p.m. and sits there for the cleaners, or the next client, to see.", "Move the machine out of reach of visitors. Hold after-hours faxes in memory if your machine can."],
                  ["The machine's memory", "It may be able to print a recent fax again.", "Find out from the manual what it keeps and how to clear it."],
                  ["The other office's tray", "Nobody is expecting it.", "Call first. Ask the person to stand by, and to tell you when they have every page."],
                  ["The machine when it leaves", "Whatever is stored inside goes with it.", "Clear it before it's sold, returned or repaired."],
                ]}
              />
              <P>
                NIST, the federal agency that writes security guidance, says of copiers, printers and multifunction machines with
                built-in storage that potentially everything they ever handled “could remain in the nonvolatile storage
                indefinitely.” Nonvolatile means it&apos;s still there with the power off. <Cite s={S.copiers} />{" "}
                That report doesn&apos;t cover the fax part of those machines, so ask your maker. Our{" "}
                <TextLink href="/blog/shred-client-files-and-wipe-computers">shredding and wiping guide</TextLink>{" "}
                has an email to send before a leased copier goes back.
              </P>
            </>
          ),
        },
        {
          title: "Online fax service: where each copy ends up",
          body: (
            <>
              <P>Now the same W-2 arrives through an online service. No paper prints, but one fax can leave copies in several places.</P>
              <Table
                caption="Where a fax sent or received through an online fax service can leave a copy, and what to do about each one"
                head={["Place", "What can go wrong", "What to do"]}
                body={[
                  ["The fax company's website", "Old faxes pile up, sent ones included.", "Save what you need, then delete. Turn on automatic deletion if there is any."],
                  ["The alert email", "The whole fax may be attached.", "Choose alerts with no attachment."],
                  ["Everyone's mailbox", "A shared fax number can alert several people.", "Take off anyone who doesn't need client faxes."],
                  ["Downloads", "Opening the fax can save a copy that nobody files.", "Move it to the client's file, then empty Downloads and the recycle bin."],
                  ["Phones", "The fax app or mailbox opens on a personal phone.", "Take the app off phones that don't need it. Lock the ones that do."],
                  ["The file you uploaded to send", "It's still on the desktop after the fax goes.", "Send from the client's file. Don't make a second copy."],
                ]}
              />
              <P>
                One maker&apos;s help pages show how this works. We name it only as an example. With Dropbox Fax:
              </P>
              <List
                items={[
                  <>You can choose whether alerts include a PDF of the fax. You can&apos;t turn off alerts for faxes you receive. <Cite s={S.faxAlerts} /></>,
                  <>When several people share a fax number, all of them get an email when a fax comes in. <Cite s={S.faxShared} /></>,
                  <>A team admin can see the faxes that team members sent and received. <Cite s={S.faxManage} /></>,
                  <>A fax you delete permanently can&apos;t be retrieved, so save your copy first. The button says “Delete for me,” and the page doesn&apos;t say whether a teammate still has a copy. <Cite s={S.faxDelete} /></>,
                ]}
              />
              <P>
                Those four pages don&apos;t say how long a fax stays if you never delete it. Ask that of any fax company. The
                questions to send are below.
              </P>
              <P>
                Be careful with “you have a new fax” emails, because a fake one looks much the same. Don&apos;t click the link.
                Open the fax website from your own bookmark and look there.
              </P>
            </>
          ),
        },
        {
          title: "Settings to change today",
          body: (
            <>
              <P>Menu names differ, so use the manual or help pages for yours. If a setting isn&apos;t there, write that down. An item with a link comes
                from the FTC rule or the IRS sample plan. The others are our suggestions.</P>
              <H>On a fax machine</H>
              <Checklist
                items={[
                  { item: "Faxes that arrive after hours stay in memory until someone enters a code. Look for “secure receive” or “memory receive”" },
                  { item: "The confirmation page doesn't show a picture of the fax" },
                  { item: "Saved numbers are right, and old ones are gone" },
                  { item: "The factory password is changed", cite: "IRS sample plan", href: G.irsTemplate.href },
                  { item: "Automatic forwarding to an email address is off, or goes only where you intend" },
                  { item: "The machine isn't within reach of the waiting room" },
                ]}
              />
              <H>On an online fax service</H>
              <Checklist
                items={[
                  { item: "Alert emails come without the fax attached" },
                  { item: "Each person has their own login, and former staff are removed", cite: "314.4(c)(1)", href: G.ftcParts.href },
                  { item: "A second step is on at sign-in, such as a code from an app", cite: "314.4(c)(5)", href: G.ftcParts.href },
                  { item: "Old faxes delete on a schedule, after you've saved the ones you must keep" },
                  { item: "Faxes don't copy themselves to another storage account you've forgotten about" },
                  { item: "The account belongs to the office, with an office email address for password resets" },
                ]}
              />
            </>
          ),
        },
        {
          title: "Is a phone-line fax encrypted, and does the rule require it?",
          body: (
            <>
              <P>
                Assume an ordinary fax isn&apos;t encrypted, which means scrambled so others can&apos;t read it. NIST&apos;s
                guide to phone security is about voice calls, not faxes. It says listening in on an older office phone system takes
                physical access to the lines or a break-in to the phone system itself. It also says few organizations encrypt calls
                on those lines. <Cite s={S.phoneLines} />
              </P>
              <P>
                That guide is from 2005, and many “phone lines” now run over the internet. If your phone plugs into an internet box,
                your fax may travel that way too. Ask your phone company whether it encrypts faxes.
              </P>
              <P>
                The FTC Safeguards Rule covers paid tax preparers. It says to encrypt client information you hold, and client
                information you send “over external networks.” If you decide that isn&apos;t feasible, you can use other effective
                protections that the person in charge of your security plan has reviewed and approved.{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(c)(3)</Cite>
              </P>
              <P>
                The rule doesn&apos;t say whether a phone-line fax counts. Neither the rule nor{" "}
                <TextLink href={G.ftcRulemaking.href}>the FTC&apos;s 2021 explanation of it</TextLink>{" "}
                mentions fax. If you keep faxing, we suggest a short dated note from that person saying why you need it
                and what you do to protect it. Ask an attorney if you need a firm answer.
              </P>
              <P>
                The rule is clearer after the fax arrives. It covers client records “in paper, electronic, or other form.”{" "}
                <Cite s={G.safeguardsWho}>314.2(d)</Cite>{" "}
                So the page in the tray and the file in the fax account both count.
              </P>
            </>
          ),
        },
        {
          title: "Can a client fax back a signed Form 8879?",
          body: (
            <>
              <P>
                Yes. The IRS lists fax among the ways a client can return a Form 8879 signed by hand.{" "}
                <Cite s={[S.signatures, G.irs1345]} />{" "}
                Check that the signature and date came through clearly. Keep the form for three years from the return&apos;s due date
                or the date the IRS received it, whichever is later. <Cite s={G.irs1345} />
              </P>
              <P>
                Our guide to{" "}
                <TextLink href="/blog/client-fails-identity-questions-form-8879">signing Form 8879 by hand</TextLink>{" "}
                covers which signatures count.
              </P>
              <P>
                Faxing a client&apos;s return to a lender or anyone else is a separate question. Unless an exception applies, federal
                tax privacy rules say you need the client&apos;s written consent before you disclose it.{" "}
                <Cite s={G.taxConsent}>26 CFR 301.7216-3(a)</Cite>{" "}
                Another choice is to give the client their own copy, so they can send it themselves.
              </P>
            </>
          ),
        },
        {
          title: "Sent a fax to the wrong number? Do this now",
          body: (
            <>
              <Numbered
                items={[
                  { title: "Stop the fax", body: <p>Cancel it if it&apos;s still sending. Check that the machine or service isn&apos;t set to try again.</p> },
                  { title: "Save the confirmation", body: <p>It shows the number, the time and how many pages went through. Don&apos;t delete the record in an online account yet.</p> },
                  {
                    title: "Reach whoever got it",
                    body: (
                      <p>
                        If the number belongs to a business, call the main number on its own website. If you can&apos;t find a person,
                        fax the one-page note below to the same number. Don&apos;t put a client&apos;s name in it, and don&apos;t send
                        the papers again.
                      </p>
                    ),
                  },
                  {
                    title: "Ask four things",
                    body: (
                      <p>
                        Who has seen it? Did it arrive on paper, by email or both? Has anyone copied it or passed it on? Will they
                        shred the paper, delete every electronic copy, and confirm that in writing? Don&apos;t ask them to fax it
                        back.
                      </p>
                    ),
                  },
                  { title: "Tell the person in charge of your security plan", body: <p>Do it the same day, even if the other side was helpful. Write down the client, what was on the pages, the number dialed, who you spoke to and what they said.</p> },
                  {
                    title: "Find out who has to be told",
                    body: (
                      <>
                        <p>
                          If you e-file individual returns, you must report a security incident to the IRS no later than the next
                          business day after you confirm it. That covers any event that “can result in an unauthorized disclosure” of
                          taxpayer information, and gives no minimum number of clients. <Cite s={G.irs1345} />{" "}
                          It doesn&apos;t mention a misdirected fax. Don&apos;t wait to settle that yourself. Call your{" "}
                          <TextLink href={G.irsLiaison.href}>IRS Stakeholder Liaison</TextLink>{" "}
                          within that time and ask.
                        </p>
                        <p>
                          The FTC has to be told only when at least 500 people&apos;s information is involved. <Cite s={G.ftcParts}>314.4(j)</Cite>{" "}
                          State laws differ. Ask an attorney about those, and about what to tell the client.{" "}
                          <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who a tax office may have to tell</TextLink>{" "}
                          has the contacts and deadlines.
                        </p>
                      </>
                    ),
                  },
                  { title: "Fix the number", body: <p>Correct it in the machine, the online address book and the client&apos;s file. Then send the papers to the right place.</p> },
                ]}
              />
              <CopyText title="Note to a wrong number" text={WRONG_NUMBER} />
              <P>
                If someone else&apos;s fax lands with you, call the sender at a number you look up yourself. Don&apos;t use or pass on
                what&apos;s in it. Ask what they want done, then shred or delete it and note the date.
              </P>
            </>
          ),
        },
        {
          title: "A fax cover sheet you can copy",
          body: (
            <>
              <P>
                The IRS has fax rules for government agencies that hold federal tax information. They call for trusted staff at both
                machines, up-to-date saved numbers, a machine in a secured area, and a cover sheet. The sheet has to say the
                information is sensitive and tell a wrong recipient to phone the sender and confirm it was destroyed.{" "}
                <Cite s={S.irs1075}>IRS Publication 1075, section 3.3.3</Cite>
              </P>
              <P>
                Those rules are written for agencies, not for your office. They make a good model, and this sheet follows it. Leave the
                client&apos;s name, Social Security number and the type of form off the sheet, because it&apos;s the page everyone
                sees. If you&apos;re faxing the client directly, their name in the “To” line is enough.
              </P>
              <CopyText title="Fax cover sheet" text={COVER} />
              <P>A cover sheet can&apos;t bring back a fax that went to the wrong number. Checking the number does more.</P>
            </>
          ),
        },
        {
          title: "What to ask an online fax company, and how to record it",
          body: (
            <>
              <P>
                A company that receives or stores client information for you is a “service provider” under the FTC rule.{" "}
                <Cite s={G.safeguardsWho}>314.2(r)</Cite>{" "}
                You have to choose it with care, have a contract that requires it to protect the information, and check on it from
                time to time. <Cite s={G.ftcParts}>314.4(f)</Cite>
              </P>
              <P>
                We can&apos;t tell you that eFax or any other brand is safe for your office. That depends on the plan you buy and the
                settings you use. Send these questions and keep the answers.
              </P>
              <CopyText title="Email to a fax company" text={QUESTIONS} />
              <Example title="A filled-in entry for a made-up office">
                <P>This office, the fax company and the answers are all invented. Yours will differ.</P>
                <Table
                  caption="Made-up example of a service provider entry for an online fax company"
                  head={["What to record", "Entry"]}
                  body={[
                    ["Company and plan", "Example Fax Co., small office plan"],
                    ["What it holds", "W-2s, signed Forms 8879 and letters, sent and received"],
                    ["Who can sign in", "Rosa (owner) and Glen (front desk), each with their own login"],
                    ["Second step", "On for both, using an app"],
                    ["Alerts", "To the office mailbox, with no attachment"],
                    ["Stored faxes encrypted?", "Yes, by email from the company, December 9, 2026"],
                    ["How long it keeps faxes", "Until someone deletes them. We set it to delete after 30 days"],
                    ["Backup copies", "Not answered. Rosa asked again December 16"],
                    ["Contract", "Terms saved in our vendor folder. Section on protecting customer data marked"],
                    ["If they have a break-in", "They email Rosa. No time limit given, so she asked for one"],
                    ["Decision", "Keep using it for now. Move two lenders to the portal by February 1"],
                    ["Next check", "October 2027, or sooner if the plan or terms change"],
                  ]}
                />
                <P>Two answers are still open, and the entry says so. That&apos;s more useful than a row of yeses nobody checked.</P>
              </Example>
            </>
          ),
        },
        {
          title: "A paragraph on faxes for your security plan",
          body: (
            <>
              <P>
                If your office uses a fax, your written security plan should cover it.{" "}
                <TextLink href="/blog/what-is-a-wisp">What that plan is, and who needs one</TextLink>. Keep only the lines that match
                what you really do, and pick one of the choices in brackets.
              </P>
              <CopyText title="Faxes" text={PLAN} />
            </>
          ),
        },
      ]}
    />
  );
}

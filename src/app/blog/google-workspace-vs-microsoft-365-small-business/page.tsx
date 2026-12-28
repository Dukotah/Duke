import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import { FTC_OFFICES, HEALTH, TAX_OR_HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, Example, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "google-workspace-vs-microsoft-365-small-business";
export const metadata = guideMetadata(SLUG);

const S = {
  googleBilling: { label: "Google on its payment plans", href: "https://support.google.com/a/answer/1247360" },
  googleForward: { label: "Google on automatic forwarding", href: "https://support.google.com/a/answer/2491924" },
  gmailPop: { label: "Google on mail from other accounts", href: "https://support.google.com/mail/answer/17101213?hl=en" },
  googleSmime: { label: "Google on S/MIME plans", href: "https://support.google.com/a/answer/6374496" },
  googleExtra: { label: "Google on extra encryption in Gmail", href: "https://support.google.com/mail/answer/13317990" },
  microsoftEncrypt: { label: "Microsoft's message encryption FAQ", href: "https://learn.microsoft.com/en-us/purview/ome-faq" },
  microsoftAudit: {
    label: "Microsoft on turning its activity record on",
    href: "https://learn.microsoft.com/en-us/purview/audit-log-enable-disable",
  },
  googleOutside: { label: "Google on sharing outside the office", href: "https://support.google.com/a/answer/60781" },
  microsoftWhat: {
    label: "Microsoft on what each plan includes",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/admin-overview/what-is-microsoft-365-for-business",
  },
  microsoftSecurity: {
    label: "Microsoft on security in each plan",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365b-security-overview",
  },
  microsoftForward: {
    label: "Microsoft on automatic forwarding",
    href: "https://learn.microsoft.com/en-us/defender-office-365/outbound-spam-policies-external-email-forwarding",
  },
  microsoftOutside: {
    label: "Microsoft on sharing outside the office",
    href: "https://learn.microsoft.com/en-us/sharepoint/turn-external-sharing-on-or-off",
  },
} as const satisfies Record<string, Source>;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 28, 2026"
      answer={
        <>
          Both can work for a small {TAX_OR_HEALTH}{" "}office, and the list prices match. Choose Microsoft if you live in Excel and
          Word, or your main software needs them. Choose Google if you mostly work in a browser and want something simpler. How
          you set it up matters more than which one you pick.
        </>
      }
      lead={`For a small ${TAX_OR_HEALTH} office picking its email, calendar and shared files, or thinking of switching.`}
      sources={[
        G.googlePrices, S.googleBilling, G.microsoftPrices, G.microsoftPlans, S.microsoftWhat, S.microsoftSecurity,
        ...(HEALTH ? [G.googleHipaa, G.microsoftHipaa] : []),
        G.googleTwoStep, G.microsoftTwoStep, S.googleOutside, S.microsoftOutside, S.googleForward, S.microsoftForward,
        S.microsoftEncrypt, S.googleSmime, S.googleExtra, S.microsoftAudit, S.gmailPop, G.ftcParts,
      ]}
      related={["client-tax-files-in-google-drive-or-dropbox", "why-your-business-needs-mfa", "how-to-back-up-your-small-business-data", "cloud-vs-local-server-small-business"]}
      next={{ title: "Already using one and not sure it's set up right?" }}
      sections={[
        {
          title: "What they cost",
          body: (
            <>
              <P>
                These are United States list prices for each person, each month, before tax. We checked them on December 28, 2026.
              </P>
              <Table
                caption="List prices by plan"
                head={["Plan", "Price", "What it adds"]}
                body={[
                  ["Google Business Starter", "$7", "Email, calendar and documents, with 30 GB of storage a person"],
                  ["Google Business Standard", "$14", "2 TB of storage a person, recorded video meetings, and signatures on documents"],
                  ["Google Business Plus", "$22", "5 TB a person, more control over devices, and Vault, which keeps and searches old email"],
                  ["Microsoft 365 Business Basic", "$7", "Email, Teams and 1 TB of storage a person, with Word and Excel in the browser"],
                  ["Microsoft 365 Business Standard", "$14", "Word, Excel and Outlook installed on your computers"],
                  ["Microsoft 365 Business Premium", "$22", "Control over computers and phones, stronger email filtering, a business version of Defender, and rules about who can sign in from where"],
                ]}
              />
              <P>
                Sources: <Src s={G.googlePrices} />, <Src s={G.microsoftPrices} />, <Src s={S.microsoftWhat} />{" "}and{" "}
                <Src s={S.microsoftSecurity} />. The Microsoft prices include Teams.
              </P>
              <List
                items={[
                  <>
                    Google&apos;s prices are for a one-year commitment. If you cancel early, you still owe the rest. Its Flexible plan
                    costs more, but you can add or drop people any month, which may suit seasonal help. <Cite s={S.googleBilling} />
                  </>,
                  "Google was offering new customers a discount for the first three months when we looked. Compare the full price, because that's what you'll pay after that.",
                  <>
                    Microsoft&apos;s plan page sells a yearly subscription that renews by itself. When we looked, it was showing
                    Standard and Premium bundled with Copilot, its AI assistant, at $23.50 and $32. If you don&apos;t want Copilot, ask for
                    the plan without it. <Cite s={G.microsoftPlans} />
                  </>,
                ]}
              />
              <Example title="What a made-up office of four would pay">
                <P>
                  This office is invented. On either company&apos;s $14 plan, four people cost $56 a month, or $672 a year. On either
                  $22 plan, they cost $88 a month, or $1,056 a year. The gap is $32 a month. A separate backup is extra on all of them.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "Which one fits",
          body: (
            <>
              <P>
                Ask your main software company before you switch. Its answer usually settles it. Ask which one it supports,
                and whether it needs Word, Excel or Outlook installed on the computer.
              </P>
              <H>Microsoft 365 is likely the better fit if</H>
              <List
                items={[
                  `Your tax ${HEALTH ? "or practice " : ""}software opens Word, Excel or Outlook. Business Basic doesn't include the installed versions, so you'd want Standard or Premium.`,
                  "You have large or complicated spreadsheets",
                  "Your computers run Windows, and you want to manage them from one place. Premium has the fullest tools for that.",
                ]}
              />
              <H>Google Workspace is likely the better fit if</H>
              <List
                items={[
                  "Everyone already uses Gmail and is happy with it",
                  "You often work in the same document at the same time",
                  "Nobody in the office wants to look after installed programs",
                ]}
              />
            </>
          ),
        },
        {
          title: "Can you keep client files in it?",
          body: (
            <>
              <P>
                We think so, in a business account that&apos;s set up with care.
                {linkIsUp("/blog/client-tax-files-in-google-drive-or-dropbox") && (
                  <>
                    {" "}The full answer for tax offices is in{" "}
                    <TextLink href="/blog/client-tax-files-in-google-drive-or-dropbox">client tax files in Google Drive, Dropbox or OneDrive</TextLink>.
                  </>
                )}
              </P>
              <P>
                For {FTC_OFFICES}{" "}offices, the FTC rule asks for a second login step, limits on who can open what, and a contract
                that covers security. <Cite s={G.ftcParts}>16 CFR 314.4(c) and (f)</Cite>{" "}It doesn&apos;t name either product or
                any plan. A personal Gmail or Outlook account doesn&apos;t give you a way to control those for the whole office.
                Whichever you choose goes on your list of vendors.
              </P>
              <H>Do you need the $22 plan?</H>
              <P>
                The rule doesn&apos;t say so. You can require a second step without it. Microsoft includes that setting in all three
                business plans. <Cite s={S.microsoftSecurity} />{" "}Think about the higher plan if:
              </P>
              <List
                items={[
                  "People open client files on laptops and phones that leave the office, and you want more control over those devices.",
                  <>You want to stop sign-ins from computers the office doesn&apos;t own. Microsoft puts those rules in Premium. Google lists them under Enterprise, which has no posted price. <Cite s={[S.microsoftSecurity, G.googlePrices]} /></>,
                  <>
                    You want to send encrypted email from Outlook. Microsoft includes it in Premium. Google doesn&apos;t list its
                    extra email encryption for any Business plan. <Cite s={[S.microsoftEncrypt, S.googleSmime, S.googleExtra]} />
                    {linkIsUp("/blog/send-encrypted-email-outlook-gmail") && (
                      <>
                        {" "}
                        <TextLink href="/blog/send-encrypted-email-outlook-gmail">How to send one, and what to use instead</TextLink>
                      </>
                    )}
                  </>,
                  "You need to keep and search the whole office's old email. At Google, that's Vault, in Business Plus. Ask Microsoft what each of its plans has.",
                ]}
              />
            </>
          ),
        },
        ...(HEALTH ? [{
          title: "For health offices",
          body: (
            <>
              <P>
                If HIPAA covers you, you need a business associate agreement in place before patient information goes in. Both
                companies offer one, and they handle it differently.
              </P>
              <List
                items={[
                  <>
                    Google: an administrator reviews and accepts it in the Admin console. It covers some Google services and not
                    others, and it doesn&apos;t cover add-ons from other companies. <Cite s={G.googleHipaa} />
                  </>,
                  <>
                    Microsoft: it&apos;s part of the online services agreement for customers HIPAA covers. Check the list of services it
                    includes. <Cite s={G.microsoftHipaa} />
                  </>,
                ]}
              />
              <P>Save a copy with your records. The agreement doesn&apos;t set up the account safely. That part is still yours.</P>
              <P>
                Before anyone turns on the AI features, read{" "}
                <TextLink href="/blog/ai-for-healthcare-practices-sonoma-county">AI tools and patient information</TextLink>.
              </P>
            </>
          ),
        }] : []),
        {
          title: "Settings to change on day one",
          body: (
            <>
              <P>Our estimate is an hour for an office of up to four people, not counting the second step for each person.</P>
              <Named
                items={[
                  {
                    name: "Require the second step for everyone",
                    body: (
                      <>
                        In Google, turn on enforcement, because allowing it only makes it a choice. In Microsoft, check that security
                        defaults are on. <Cite s={[G.googleTwoStep, G.microsoftTwoStep]} />{" "}
                        <TextLink href="/blog/why-your-business-needs-mfa">Where the settings are</TextLink>.
                      </>
                    ),
                  },
                  {
                    name: "Have two administrators",
                    body: (
                      <>
                        If one loses a phone, the other can let them back in. Use separate logins for administration and daily
                        email, which Microsoft recommends. <Cite s={G.microsoftTwoStep} />
                      </>
                    ),
                  },
                  {
                    name: "Stop files being shared with “anyone with the link”",
                    body: (
                      <>
                        Both let an administrator limit or block sharing outside the office. Microsoft says that with this kind of
                        link, you can&apos;t track who has opened the file. <Cite s={[S.googleOutside, S.microsoftOutside]} />
                      </>
                    ),
                  },
                  {
                    name: "Block automatic forwarding to outside addresses",
                    body: (
                      <>
                        Someone who gets into a mailbox can use it to copy every new message to themselves. Google has forwarding on
                        until you turn it off. In Microsoft, the default can behave differently from one account to another, so set it to
                        Off yourself. <Cite s={[S.googleForward, S.microsoftForward]} />
                      </>
                    ),
                  },
                  {
                    name: "In Microsoft, turn on the activity record",
                    body: (
                      <>
                        It shows who opened or changed a file, and it isn&apos;t on by default for the Business plans.{" "}
                        <Cite s={S.microsoftAudit} />
                        {linkIsUp("/blog/who-opened-client-return-activity-log") && (
                          <>
                            {" "}
                            <TextLink href="/blog/who-opened-client-return-activity-log">How to turn it on and test it</TextLink>
                          </>
                        )}
                      </>
                    ),
                  },
                  {
                    name: "Decide which AI features are on",
                    body: (
                      <>
                        Choose who can use them, and for what.{" "}
                        <TextLink href="/blog/ai-for-professional-services-sonoma-county">AI tools and client tax information</TextLink>{" "}
                        explains what a tax office has to think about first.
                        {linkIsUp("/blog/turn-off-ai-in-acrobat-windows-gmail") && (
                          <>
                            {" "}
                            <TextLink href="/blog/turn-off-ai-in-acrobat-windows-gmail">Where the switches are</TextLink>
                          </>
                        )}
                      </>
                    ),
                  },
                  {
                    name: "Set up a separate backup",
                    body: (
                      <>
                        Neither one is a full backup by itself.{" "}
                        <TextLink href="/blog/how-to-back-up-your-small-business-data">Why, and how to test one</TextLink>.
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "If you switch",
          body: (
            <>
              <P>Do it in a slow week, and never between January and the April deadline. This is the order we&apos;d use:</P>
              <Numbered
                items={[
                  { title: "List what has to move", body: <p>Email, calendars, contacts, shared folders, and any website form or scanner that sends email. Test each of those after the move.</p> },
                  { title: "Set up the new account safely first", body: <p>Do the settings above before any client information goes in.</p> },
                  { title: "Move one person and check", body: <p>Look for old email, folders, and next month&apos;s appointments.</p> },
                  { title: "Move everyone, then check who can open what", body: <p>Sharing permissions are the easiest part to get wrong. Open the top client folder and read its list of people.</p> },
                  {
                    title: "Forward or import mail from the old address",
                    body: (
                      <p>
                        Turn on forwarding at the old email company, or import the old mail once. Don&apos;t rely on Gmail&apos;s “Check mail from other accounts” setting, which collects mail from another
                        company&apos;s mailbox. Google says Gmail on the web stops doing that in January 2027. Mail it already
                        brought in stays. <Cite s={S.gmailPop} />
                      </p>
                    ),
                  },
                  { title: "Close the old account", body: <p>Keep it until everyone has checked their mail. Then save what you have to keep and close it, so there isn&apos;t a second copy that nobody watches.</p> },
                  { title: "Change your security plan", body: <p>Update the vendor list and the place where client files are kept, with the date.</p> },
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}

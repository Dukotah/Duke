import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "admin-login-left-with-former-employee";
export const metadata = guideMetadata(SLUG);

const S = {
  googleRecover: {
    label: "Google on recovering administrator access",
    href: "https://support.google.com/a/answer/33561?hl=en",
  },
  googleAdmins: {
    label: "Google on protecting administrator accounts",
    href: "https://support.google.com/a/answer/9011373?hl=en",
  },
  googleLeaver: {
    label: "Google on securing data after someone leaves",
    href: "https://support.google.com/a/answer/6329207?hl=en",
  },
  msSupport: {
    label: "Microsoft on getting support",
    href: "https://learn.microsoft.com/en-us/microsoft-365/admin/get-help-support?view=o365-worldwide",
  },
  msTakeover: {
    label: "Microsoft on admin takeover",
    href: "https://learn.microsoft.com/en-us/microsoft-365/identity/become-the-admin?view=o365-worldwide",
  },
  msLeaver: {
    label: "Microsoft on removing a former employee",
    href: "https://learn.microsoft.com/en-us/microsoft-365/identity/remove-former-employee?view=o365-worldwide",
  },
  msEmergency: {
    label: "Microsoft on emergency access accounts",
    href: "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access",
  },
  lacerte: {
    label: "Intuit on Lacerte users",
    href: "https://accountants.intuit.com/support/en-us/help-article/access-permissions/manage-users-lacerte/L59spGgXa_US_en_US",
  },
  proseries: {
    label: "Intuit on ProSeries users",
    href: "https://accountants.intuit.com/support/en-us/help-article/access-permissions/manage-users-proseries/L08oFa723_US_en_US",
  },
  drake: {
    label: "Drake on password recovery",
    href: "https://kb.drakesoftware.com/kb/Drake-Tax/14304.htm",
  },
  intuitRequest: {
    label: "Intuit on asking to be primary admin",
    href: "https://quickbooks.intuit.com/learn-support/en-us/help-article/primary-administrator/request-primary-admin-contact/L2P0XAUIT_US_en_US",
  },
  sharefile: {
    label: "ShareFile on changing the account owner",
    href: "https://docs.sharefile.com/en-us/sharefile/account_settings/admin_overview/reassign_account_owner",
  },
  irsManual: { label: "the IRS staff manual, 3.42.10.11", href: "https://www.irs.gov/irm/part3/irm_03-042-010r" },
} as const satisfies Record<string, Source>;

const HANDOVER = `Hi [first name], some of our office accounts still have you as the main administrator. Could we fix that together on a short call on [day and time]?

You would sign in yourself, add me as an administrator, and stay on while I check that I can get in. Then I'll remove your access. Please don't send any passwords by email or text.

The accounts we know of are: [list]. If you set up others for the office, please tell me which ones.

Thank you,
[your name], [office phone number]`;

const LETTER = `[Office letterhead]
[Date]

To: [company], account support
Account: [office name, web address, customer or account number]

[Former employee's name] was the administrator on this account. They stopped working here on [date] and no longer act for this office.

I am the [owner / title] of [legal name of the business]. Please make [name, office email, office phone] the administrator and remove [former employee's name].

Attached: [the documents this company asked for]

[Signature]
[Printed name and title]`;

const RECORD = `OFFICE ACCOUNT RECORD
Keep sealed in [the safe / locked place]. Second copy at [other locked place].

Fill in one block for each account: web address, email, tax software, client portal, file storage, QuickBooks, backup, password manager, and anything else that holds client information.

Account: [company and what we use it for]
Customer or account number: [number]
Account is in the name of: [the office's legal name]
First administrator: [name, sign-in name]
Second administrator: [name, sign-in name]
Recovery email and phone on file: [both belong to the office]
Second-step backup: [where the spare key or backup codes are]
Paid by: [which office card, renewal date]
Support: [phone number or page from the company's own site]
Papers they want if we're locked out: [list]

Who may open this envelope: [name] and [name]
Sealed on [date] by [name]
Opened on [date] by [name], because [reason]

Check every block on [date each year], and whenever an administrator leaves. After anyone opens the envelope, replace any password or backup codes in it and seal a new copy.`;

export default function Page() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          If you can reach the person, ask them to sign in and add you as an administrator. If you can&apos;t, take back your web
          address first, then email, then tax software, then the client portal. Each company has its own way to check that the
          office is yours, and some of them use your web address to do it.
        </>
      }
      lead={
        <>
          For the owner of a small tax office who has already lost control of an account. The table shows who to ask, what proof
          they want and how long they say it takes.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.googleRecover, S.googleAdmins, S.googleLeaver, S.msSupport, S.msTakeover, S.msLeaver, S.msEmergency,
        S.lacerte, S.proseries, S.intuitRequest, S.drake, S.sharefile, S.irsManual, G.irs3112, G.irsTemplate, G.ftcParts,
      ]}
      related={[
        "who-can-open-irs-accounts-in-your-office",
        "quickbooks-access-former-clients-and-staff",
        "efin-when-your-firm-moves-or-changes",
        "seasonal-staff-logins-tax-season",
      ]}
      next={{ title: "See who else can still get into your accounts" }}
      sections={[
        {
          title: "What to do first",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Look for a second administrator",
                    body: (
                      <p>
                        Ask everyone in the office, and your IT person if you have one, to check what they can open. Another
                        administrator can often fix this with no proof to send.
                      </p>
                    ),
                  },
                  {
                    title: "Ask the person who left",
                    body: (
                      <p>
                        If you&apos;re on good terms, set up a short call. They sign in themselves and add you. You check that you
                        can get in, then remove them. Don&apos;t ask them to send you a password.
                      </p>
                    ),
                  },
                  {
                    title: "Keep the accounts paid",
                    body: (
                      <p>
                        Find out which card pays for your web address, email and software, and when each renews. If you&apos;re
                        about to cancel a card that person used, check first. An account that lapses is harder to get back.
                      </p>
                    ),
                  },
                  {
                    title: "Start with the web address",
                    body: (
                      <p>
                        Your web address is the part after the @ in your office email. Then work down the table below. You can send the tax software
                        request on the same day, since it may take several days.
                      </p>
                    ),
                  },
                ]}
              />
              <CopyText title="Message to the person who left" text={HANDOVER} />
              <P>
                <strong className="text-white">Stop and get help if someone has used the account since they left.</strong>{" "}
                Signs are sign-ins you can&apos;t explain, changed settings, or client files opened or deleted. Write down what you
                see and don&apos;t erase anything. Then follow{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Why the web address and email come first",
          body: (
            <>
              <P>
                Password reset links usually go to email. Whoever controls the office email can often reset the other accounts. The
                web address controls where that email is delivered. Google also uses it as proof: it asks you to add a short record
                to your web address&apos;s settings before it gives you control. <Cite s={S.googleRecover} />
              </P>
              <P>
                The company that registers your web address is called a registrar. If you don&apos;t know yours, search the office&apos;s
                card statements and old email for a yearly renewal. You can also type your web address into ICANN Lookup, a public
                search tool that shows the registrar&apos;s name.
              </P>
              <P>
                When you call the registrar, ask three things: whose name the address is registered in, which email gets the reset
                link, and what they need to move the account to you. If it&apos;s registered in the former employee&apos;s own name,
                ask the registrar for its process and talk to an attorney early.
              </P>
              <P>
                Once you&apos;re in, add only the record Google or Microsoft gives you. Don&apos;t delete or change the records
                already there. A wrong change can stop your email. If the page makes no sense to you, ask the registrar&apos;s support
                to stay on the phone while you do it.
              </P>
            </>
          ),
        },
        {
          title: "Who to contact for each account, what proof they want, and how long it takes",
          body: (
            <>
              <P>
                The rows are in the order we suggest. The waits are what each company or agency has published. Go to its site by
                typing the address yourself. Search ads and unexpected calls can lead to fake support.
              </P>
              <Table
                caption="How to take back each office account when the administrator has left: who to contact, proof asked for, and stated wait"
                head={["Account", "Who to contact", "Proof they ask for", "Wait they state"]}
                body={[
                  [
                    "1. Web address",
                    "The registrar, from the number on its own site or your bill",
                    "It differs by company. Have your bills, photo ID and business papers ready, and ask for the list",
                    "Ask the registrar",
                  ],
                  [
                    "2. Google Workspace email",
                    <>
                      Google&apos;s recovery form. If your own office account still works, choose &ldquo;I am a user and cannot
                      contact my administrator.&rdquo; <Cite s={S.googleRecover} />
                    </>,
                    "A record added to your web address's settings. Google then contacts the current administrators, and makes you one if they're inactive and don't respond",
                    "The record can take up to 24 hours to show. No time is given for the steps after that",
                  ],
                  [
                    "2. Microsoft 365 email",
                    <>
                      Microsoft business support, by phone. Its support page links to the current numbers. <Cite s={S.msSupport} />
                    </>,
                    "If you call from a number that isn't on your account, they send a code to the email or phone that is. If those belong to the former employee, say so. We found no Microsoft help page that lists proof for this case, so ask",
                    "We found none for this case",
                  ],
                  [
                    "3. Lacerte or ProSeries",
                    <>
                      Intuit&apos;s request to be the primary admin or contact. Both products&apos; pages send you there.{" "}
                      <Cite s={[S.lacerte, S.proseries]} />
                    </>,
                    <>
                      Photo ID, and business papers that show the owner&apos;s name and title. The request page is written for
                      QuickBooks, so ask if your tax software needs anything else.{" "}
                      <Cite s={S.intuitRequest} />
                    </>,
                    "Typically up to 5 business days",
                  ],
                  [
                    "3. Drake Tax",
                    <>
                      If you have your own sign-in to the firm&apos;s Drake account, enter ADMIN at the Drake Tax login, then choose
                      Password Help and Online Password Recovery. If you don&apos;t, call Drake Support. <Cite s={S.drake} />
                    </>,
                    "Your own Drake account sign-in. The page doesn't say whether every user's sign-in works for this, or what Drake asks for if only the former employee had one",
                    "The code shows on screen once you sign in. No wait is given for help from support",
                  ],
                  [
                    "3. Other tax software",
                    "The maker's support line, from your bill or its site",
                    "We haven't checked every maker. Ask what they need before you send anything",
                    "Ask the maker",
                  ],
                  [
                    "4. ShareFile",
                    <>
                      ShareFile Support, if the account owner isn&apos;t available. Only the owner can hand the role over on screen.{" "}
                      <Cite s={S.sharefile} />
                    </>,
                    "Its page doesn't say. Ask",
                    "None stated",
                  ],
                  [
                    "4. Other client portals",
                    "The maker's support line",
                    "We couldn't confirm the steps for TaxDome or SmartVault. Ask the maker",
                    "Ask the maker",
                  ],
                  [
                    "5. QuickBooks",
                    <>
                      The same Intuit request, called the Business Change Request form. <Cite s={S.intuitRequest} />
                    </>,
                    "Photo ID and business papers. Other owners may have to approve",
                    "Owners have 14 calendar days to respond, or the request is declined. No time is given for Intuit's review",
                  ],
                  [
                    "6. IRS e-file application",
                    <>
                      The IRS e-help Desk, 866-255-0654. <Cite s={G.irs3112} />
                    </>,
                    "If someone else on the application has the authority, they can update it online. If the person who left was the only one listed, a signed letter on office letterhead. Details are below",
                    "None stated. Your update is due within 30 days of the change",
                  ],
                ]}
              />
              <P>
                A free Gmail, Yahoo or AOL address is different. It belongs to whoever opened it, and the office has no
                administrator to call. See{" "}
                <TextLink href="/blog/free-gmail-or-yahoo-for-tax-business">using a free address for a tax practice</TextLink>.
              </P>
              <P>
                If you bought Google Workspace through another company, Google sends you to that reseller for help with a lost
                administrator password. <Cite s={S.googleRecover} />
              </P>
              <H>Business papers Intuit lists</H>
              <P>
                For a sole proprietor, it&apos;s the business license. A corporation can use its bylaws or shareholder agreement. An
                LLC can use its articles of organization or operating agreement. If the previous owner died, Intuit wants a
                notarized document that names the executor and says you may be the primary admin. <Cite s={S.intuitRequest} />
              </P>
              <H>Microsoft&apos;s &ldquo;admin takeover&rdquo; steps are for a different problem</H>
              <P>
                You may find a Microsoft page on becoming the administrator by proving you own the web address. It covers accounts
                that have no top administrator at all. If your former employee still holds that role, call support instead.{" "}
                <Cite s={S.msTakeover} />
              </P>
              <H>If they were the only person on your IRS e-file application</H>
              <P>
                The IRS manual tells its staff what to accept when a firm has its own EIN, the one person listed has left, and the
                business structure hasn&apos;t changed. An officer of the corporation, or for another kind of business someone
                allowed to act for it in tax or legal matters, signs a letter on office letterhead. It says who to remove and who to add. For each person, it gives the full name, Social Security number, date of
                birth, email, citizenship status and job title. The IRS also asks for papers showing the firm&apos;s current officers,
                if possible. Staff can&apos;t make this change from a phone call alone. <Cite s={S.irsManual} />
              </P>
              <P>
                Call first and ask how to send it. Don&apos;t put those details in ordinary email. The new person then signs in,
                finishes the application and submits it. For the other IRS logins, see{" "}
                <TextLink href="/blog/who-can-open-irs-accounts-in-your-office">who can get into your IRS accounts</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What to gather before you call",
          body: (
            <>
              <Checklist
                items={[
                  { item: "Your driver's license or passport." },
                  { item: "The paper that shows you own or run the business, with your name and title on it." },
                  { item: "The latest bill for each account, with the customer number." },
                  { item: "The card or bank account that pays for it, and the date of the last charge." },
                  { item: "About when the account was opened, and the email used to open it. Google may ask.", cite: "Google", href: S.googleAdmins.href },
                  { item: "The person's name, sign-in name and last day." },
                  { item: "An email address and phone number they can't open, for the replies." },
                ]}
              />
              <P>
                If a company accepts a letter, this one covers the basics. Send ID only through the upload page or address the
                company gives you, never in reply to a call or email you didn&apos;t expect.
              </P>
              <CopyText title="Letter asking for the account" text={LETTER} />
            </>
          ),
        },
        {
          title: "What to check once you're back in",
          body: (
            <>
              <P>Do these in order, on each account. First make sure your own access works, so you don&apos;t lock yourself out.</P>
              <Checklist
                items={[
                  { item: "Sign out and back in as yourself, with your own second step." },
                  { item: "Change the recovery email and phone to ones the office controls." },
                  { item: "Take away the former employee's administrator role and block their sign-in." },
                  { item: "End their open sessions, and remove their phones, security keys and app passwords.", cite: "Google", href: S.googleLeaver.href },
                  { item: "Save a copy of the sign-in and activity history if the account has one. Don't delete the person's account yet." },
                  { item: "In email, look for forwarding rules and anyone else who can open a mailbox." },
                  { item: "Look at the full user list. Ask about every name you don't know." },
                  { item: "Look at connected apps, and remove any the office doesn't use." },
                  { item: "In tax software, check the bank account and fee settings, and the office's EFIN and contact details." },
                  { item: "Change any password that was shared, including Wi-Fi and the office computers' administrator password." },
                  { item: "Write down what you changed, and the date." },
                ]}
              />
              <P>
                Block the person before you delete their account. Deleting can remove mail and files you must keep. Microsoft says a
                deleted user&apos;s OneDrive and Outlook content is kept for 30 days. Move what you need first.{" "}
                <Cite s={S.msLeaver} />
              </P>
            </>
          ),
        },
        {
          title: "What to do if the person won't help",
          body: (
            <>
              <P>
                Keep going with each company&apos;s own process. None of the steps in the table needs you to sign in as the former
                employee. Don&apos;t guess their passwords or try to get into their personal email or phone.
              </P>
              <P>
                Talk to an attorney before you threaten them, hold back pay, or argue over who owns an account. Do it sooner if the
                web address is in their name, they ask for money, or they still have client files. We can&apos;t tell you what the law
                in your state allows.
              </P>
              <P>
                Save every message, and keep a short list of dates: when you asked, who you spoke to, and the case number.
              </P>
            </>
          ),
        },
        {
          title: "How to stop it happening again: two administrators and a sealed record",
          body: (
            <>
              <P>
                Put two people on every account that allows it, each with their own login. Google recommends more than one top
                administrator, each run by a different person. <Cite s={S.googleAdmins} />{" "}
                Microsoft suggests two or more emergency accounts, with their sign-in details stored in a safe place.{" "}
                <Cite s={S.msEmergency} />
              </P>
              <P>
                If you work alone, pick a spouse, partner or attorney you trust to know where the sealed record is. They don&apos;t
                need a login that opens client files.
              </P>
              <List
                items={[
                  "Put every account in the office's legal name, paid with an office card.",
                  "Use a recovery email and phone the office controls, never an employee's own.",
                  "Before an administrator's last day, make the change while they're still there to help.",
                ]}
              />
              <P>
                The FTC Safeguards Rule, which covers tax preparers, asks you to limit who can open client information and to review
                that access from time to time. It doesn&apos;t set a number of administrators.{" "}
                <Cite s={G.ftcParts}>314.4(c)(1)</Cite>{" "}
                The IRS sample plan has an office disable a former employee&apos;s logins when they leave and keep &ldquo;a highly
                secured master list of all lock combinations, passwords, and keys.&rdquo; <Cite s={G.irsTemplate} />
              </P>
              <CopyText title="Sealed account record" text={RECORD} />
              <P>
                Keep passwords in a password manager, and use the record to say how to open it. If you do put a password or backup code in the envelope,
                treat it like cash: lock it up, sign across the seal, and never store a photo or scan of it.
              </P>
              <Table
                caption="Part of a sealed account record for a made-up two-person tax office"
                head={["Account (made-up office)", "Administrators", "Recovery goes to", "Papers needed if locked out"]}
                body={[
                  ["Web address", "Ana, owner. Ben, preparer", "The owner's separate email, and the office phone", "Photo ID, last bill, business license"],
                  ["Office email", "Ana and Ben, each with a separate administrator login", "Backup codes in the envelope", "Access to the web address settings, last bill"],
                  ["Tax software", "Ana. Ben is second", "Office email and office phone", "Photo ID, business license"],
                  ["Client portal", "Ana is account owner. Ben is second", "Office email and office phone", "Asked support on March 3. Their list is attached"],
                ]}
              />
              <P>
                Add a line to your written security plan that says who the two administrators are, where the record is kept, and when
                you check it. If you don&apos;t have a plan yet, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a WISP is and who needs one</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

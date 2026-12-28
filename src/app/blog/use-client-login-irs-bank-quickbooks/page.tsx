import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "use-client-login-irs-bank-quickbooks";
export const metadata = guideMetadata(SLUG);

const S = {
  irsAccountQuestions: {
    label: "IRS questions about online accounts",
    href: "https://www.irs.gov/payments/online-account-for-individuals-frequently-asked-questions",
  },
  cp53e: { label: "the IRS page on CP53E", href: "https://www.irs.gov/individuals/understanding-your-cp53e-notice" },
  irsSignIn: { label: "the IRS sign-in page", href: "https://www.irs.gov/help/creating-an-account-for-irsgov" },
  taxPro: { label: "the IRS page on Tax Pro Account", href: "https://www.irs.gov/tax-professionals/tax-pro-account" },
  form2848: { label: "the IRS page on Form 2848", href: "https://www.irs.gov/forms-pubs/about-form-2848" },
  form2848Help: { label: "the Form 2848 instructions", href: "https://www.irs.gov/pub/irs-pdf/i2848.pdf" },
  form8821: { label: "the IRS page on Form 8821", href: "https://www.irs.gov/forms-pubs/about-form-8821" },
  form8655: { label: "the IRS page on Form 8655", href: "https://www.irs.gov/forms-pubs/about-form-8655" },
  formsOnline: {
    label: "the IRS page on sending Forms 2848 and 8821 online",
    href: "https://www.irs.gov/tax-professionals/submit-forms-2848-and-8821-online",
  },
  businessAccess: {
    label: "the IRS page on business account access",
    href: "https://www.irs.gov/businesses/manage-access-in-business-tax-account",
  },
  businessAccount: { label: "the IRS page on Business Tax Account", href: "https://www.irs.gov/businesses/business-tax-account" },
  businessManual: { label: "IRS manual 10.10.4", href: "https://www.irs.gov/irm/part10/irm_10-010-004" },
  eftps: {
    label: "the IRS page on EFTPS",
    href: "https://www.irs.gov/payments/eftps-the-electronic-federal-tax-payment-system",
  },
  eftpsBatch: { label: "IRS Publication 5301", href: "https://www.irs.gov/pub/irs-pdf/p5301.pdf" },
  idme: {
    label: "ID.me on sharing a login",
    href: "https://help.id.me/hc/en-us/articles/360060317174-Can-someone-else-use-my-ID-me-account",
  },
  loginGov: { label: "Login.gov's rules of use", href: "https://login.gov/policy/rules-of-use/" },
  ftbAccess: {
    label: "the FTB page on access for tax professionals",
    href: "https://www.ftb.ca.gov/myftb/tax-pro-online-account-access-descriptions.html",
  },
  ftbRequest: {
    label: "the FTB steps for full access",
    href: "https://www.ftb.ca.gov/myftb/help/how-to-guides/request-full-online-account-access.html",
  },
  qbInvite: {
    label: "Intuit on inviting an accountant",
    href: "https://quickbooks.intuit.com/learn-support/en-us/help-article/account-management/managing-accountant-users-quickbooks-online/L2AcdYvHw_US_en_US",
  },
  qbRoles: {
    label: "Intuit on user roles",
    href: "https://quickbooks.intuit.com/learn-support/en-us/help-article/access-permissions/user-roles-access-rights-quickbooks-online/L66POfRrI_US_en_US",
  },
  qbCopy: {
    label: "Intuit on the Accountant's Copy",
    href: "https://quickbooks.intuit.com/learn-support/en-us/help-article/company-file/create-accountant-copy-company-file-quickbooks/L7vx8V8F3_US_en_US",
  },
} as const satisfies Record<string, Source>;

const JUST_SENT = `Hi [first name], you sent us your login for [account]. We won't sign in with it, and we don't need it.

Please change that password today. If you use the same one anywhere else, change it there too. Go to the site the way you normally do, not through a link in a message.

Here's what we need instead: [invite us as a user / approve our request / download these files and upload them at (portal address)]. If you get stuck, call us at the office number you already have and we'll stay on the phone while you do it.

Please don't send us passwords or sign-in codes, even if we've used them before.`;

const OLD_LOGIN = `Hi [first name], we're changing how we work with client accounts. We no longer keep clients' passwords, and we have an old one of yours for [account].

By [date], please:
1. Check that the phone number and email on the account are yours, not ours.
2. Give us our own access: [steps for this account].
3. Once we tell you our access works, change your password.

Tell us when it's changed and we'll delete our copy. If you're not sure this message is from us, call the office at the number you already have.`;

const PLAN = `Client logins

We don't ask for, use or keep clients' passwords, PINs or sign-in codes. This covers IRS, state, bank, payroll and bookkeeping accounts.

We get into a client's account only with our own login, given by the client or the agency. Each person here uses their own. If an account has no such option, the client signs in and sends us the records through [portal name].

If a client sends a login, we don't use it. We ask the client to change it and then delete our copies.

[Name] keeps a list of the client accounts we can open, who here can open each one, and when that access was given. We check the list every [period] and end our access when a client leaves.

Old client passwords were cleared out on [date]. Any not yet cleared: [client, account, reason, date it will be done].

Approved by [name] on [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          No. Ask the client to change the password, and get in with a login of your own. For an IRS online account the IRS is
          plain: “Only the taxpayer should log into their account.” Where there&apos;s no way to give you access, the client signs
          in and sends you the records.
        </>
      }
      lead={
        <>
          For tax preparers and bookkeepers whose clients hand over passwords to be helpful. It covers what to use instead for
          each kind of account, and how to clear out passwords you already have.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.irsAccountQuestions, S.irsSignIn, S.cp53e, S.taxPro, S.form2848, S.form2848Help, S.form8821, S.formsOnline,
        S.form8655, S.businessAccount, S.businessAccess, S.businessManual, S.eftps, S.eftpsBatch, G.irs4557, G.ftcParts, S.idme, S.loginGov,
        S.ftbAccess, S.ftbRequest, S.qbInvite, S.qbRoles, S.qbCopy,
      ]}
      related={[
        "who-can-open-irs-accounts-in-your-office",
        "quickbooks-access-former-clients-and-staff",
        "fake-client-email-changed-refund-account",
        "tax-office-password-rules",
      ]}
      next={{ title: "See what your security plan should say about logins" }}
      sections={[
        {
          title: "What to use instead of the client's login, by account",
          body: (
            <>
              <Table
                caption="What clients hand over for each kind of account, the right way in for a tax office, and what to do if there isn't one"
                head={["Account", "What clients hand over", "The right way in", "If that won't work"]}
                body={[
                  [
                    "IRS, for a person",
                    "An ID.me or Login.gov password, and the code sent to their phone",
                    <>
                      Your own Tax Pro Account, or Form 8821 or 2848. The client approves or signs. To see records online, link your
                      CAF number, the one the IRS gives you for these permissions. <Cite s={S.taxPro} />
                    </>,
                    "The client signs in and downloads what you need, such as a transcript or a notice.",
                  ],
                  [
                    "IRS, for a business",
                    "The owner's own IRS sign-in",
                    <>
                      Form 8821 or 2848, signed by the business. Once the IRS processes it, the records show in your Tax Pro Account
                      if your CAF number is linked. <Cite s={S.taxPro} />
                    </>,
                    <>
                      The owner signs in to Business Tax Account and downloads the transcript or notice. It isn&apos;t open to every
                      kind of business yet. <Cite s={S.businessAccount} />
                    </>,
                  ],
                  [
                    "State tax account",
                    "A username and password",
                    <>
                      For California income tax, your own MyFTB account with a Power of Attorney or Tax Information Authorization.{" "}
                      <Cite s={S.ftbAccess} />{" "}
                      In another state, look on the tax agency&apos;s site for access for tax professionals.
                    </>,
                    "The client signs in and downloads the notice or payment list.",
                  ],
                  [
                    "EFTPS, for federal tax payments",
                    "A tax ID number, PIN and internet password",
                    <>
                      For a business, the free Batch Provider Software. It pays for several clients under your one login, with
                      each client&apos;s signed permission. <Cite s={[S.eftps, S.eftpsBatch]} />{" "}
                      Tax Pro Account now takes payments for clients too. <Cite s={S.taxPro} />
                    </>,
                    <>
                      The client makes the payment and sends you the confirmation. Individuals can no longer pay through EFTPS and
                      use their IRS Online Account or Direct Pay. <Cite s={S.eftps} />
                    </>,
                  ],
                  [
                    "Bank or credit card",
                    "An online banking password, and sometimes the code",
                    "A separate login in your name that can view and not move money, if the bank offers one. The client has to ask the bank.",
                    "The client downloads the statements and uploads them to your portal.",
                  ],
                  [
                    "Payroll service",
                    "The owner's admin login",
                    "Your own user, added by the client, with the least access that does the job. Ask the payroll company what it calls that role.",
                    "The client runs the reports and uploads them.",
                  ],
                  [
                    "QuickBooks Online",
                    "The owner's Intuit login",
                    <>
                      An invitation. The client opens Settings, Manage users, then the Accountants or Accounting Firms tab, and
                      picks Invite firm. <Cite s={S.qbInvite} />
                    </>,
                    "The client exports the reports you need.",
                  ],
                  [
                    "QuickBooks Desktop",
                    "The admin password and the whole file",
                    <>
                      An Accountant&apos;s Copy, a version of the file made for you to work in. Windows only.{" "}
                      <Cite s={S.qbCopy} />
                    </>,
                    "The client prints the reports to PDF.",
                  ],
                ]}
              />
              <P>
                For other bookkeeping programs, look in the help pages for “invite accountant” or “add user”. For a crypto
                exchange, see{" "}
                <TextLink href="/blog/crypto-client-exchange-login">what to ask a crypto client for instead of a login</TextLink>.
              </P>
              <H>Things to know before you ask</H>
              <List
                items={[
                  <>
                    <strong className="text-white">QuickBooks Online:</strong>{" "}only a primary or company admin can invite you.
                    Your seat doesn&apos;t use up one of their paid users. To add more than two accounting firms, Intuit points them to its Advanced plan. <Cite s={S.qbInvite} />{" "}
                    If you only need reports, Intuit also has a role that shows most reports and not the transactions behind them.{" "}
                    <Cite s={S.qbRoles} />{" "}
                    When the work ends,{" "}
                    <TextLink href="/blog/quickbooks-access-former-clients-and-staff">have the client remove your firm</TextLink>.
                  </>,
                  <>
                    <strong className="text-white">California:</strong>{" "}a Power of Attorney or Tax Information Authorization
                    gives you limited access. If you ask for full access, the FTB sends the client an approval code. The client may give you
                    that code, because it approves your request and isn&apos;t a sign-in code. <Cite s={S.ftbRequest} />
                  </>,
                  <>
                    <strong className="text-white">Payroll taxes:</strong>{" "}if you sign payroll returns or make deposits for a
                    client, look at Form 8655, which authorizes a reporting agent to do that. <Cite s={S.form8655} />
                  </>,
                  <>
                    <strong className="text-white">Business Tax Account:</strong>{" "}an owner may offer to add you as a Designated User. <Cite s={S.businessAccess} />{" "}
                    The IRS manual says the account isn&apos;t currently available to representatives working under Form 2848 or 8821, and
                    that tax professionals should use Tax Pro Account.{" "}
                    <Cite s={S.businessManual} />
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "Can you update a client's bank account after a CP53E notice?",
          body: (
            <>
              <P>
                No. The client has to do it, in their own IRS online account. The IRS can send CP53E when a refund is due and the bank details are missing, wrong or were rejected. IRS employees can&apos;t change the
                details over the phone either. <Cite s={S.cp53e} />
              </P>
              <P>What to tell the client:</P>
              <List
                items={[
                  "They have 30 days from the date on the notice to add an account, or to ask for a paper check if one of the IRS exceptions fits.",
                  "They get one chance to enter the account. A mistake can't be corrected.",
                  "The account must be in their own name, or a joint account they share. It can't be yours or a relative's.",
                  "If they do nothing, the IRS issues a paper check after 6 weeks.",
                ]}
              />
              <P>
                <Cite s={S.cp53e}>These are all on the IRS page</Cite>
              </P>
              <H>How to help without signing in for them</H>
              <Numbered
                items={[
                  {
                    title: "Have the client open their own account",
                    body: (
                      <p>
                        They use their own phone or computer and type www.irs.gov themselves, so a fake notice can&apos;t send them
                        to a fake site. If they don&apos;t have an account, they need a photo ID and some time. A client who has an ITIN, lives outside the U.S. or has no smartphone or tablet with a camera should choose ID.me. <Cite s={S.irsSignIn} />
                      </p>
                    ),
                  },
                  {
                    title: "Let them type the password and the code",
                    body: (
                      <p>
                        Look away while they do. Don&apos;t write either one down. If they have to use an office computer, open a
                        private browser window and say no if it offers to save the password.
                      </p>
                    ),
                  },
                  {
                    title: "Check the bank numbers together",
                    body: (
                      <p>
                        In their account, they choose the notification to add a bank account. Read the routing and account numbers
                        aloud from a check or the bank&apos;s own site while they check the screen. They press submit.
                      </p>
                    ),
                  },
                  {
                    title: "Sign out, and note what happened",
                    body: (
                      <p>
                        Write down the date, that the client made the change, and that they saw the confirmation message. Leave the
                        full account number out of the note.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                On a video call, the client can share their screen after they&apos;ve signed in, and stop sharing before they type
                the bank numbers. Don&apos;t take control of their computer.
              </P>
              <P>
                If the client can&apos;t get into an account at all, the IRS sends them to ID.me&apos;s help pages. <Cite s={S.cp53e} />{" "}
                If one sign-in service can&apos;t verify them, they can try the other. <Cite s={S.irsSignIn} />{" "}
                If that fails too, the paper check is the fallback.
              </P>
            </>
          ),
        },
        {
          title: "What Tax Pro Account and Forms 2848 and 8821 let you do",
          body: (
            <>
              <P>
                These let you see a client&apos;s IRS records under your own name. None of them lets you sign in as the client, and
                a CP53E bank change can still only be made in the client&apos;s account.
              </P>
              <Table
                caption="Comparing Tax Pro Account, Form 8821 and Form 2848 for a tax preparer"
                head={["Route", "What it's for", "Who can use it", "How the client agrees"]}
                body={[
                  [
                    "Tax Pro Account",
                    "Asking for permission online, then viewing the client's records once your CAF number is linked. New requests go to individuals only.",
                    "Anyone can ask to view records. Only attorneys, CPAs, enrolled agents and a few others can ask for power of attorney.",
                    <>
                      In their own IRS online account. They need a U.S. address the IRS has on file. <Cite s={S.taxPro} />
                    </>,
                  ],
                  [
                    "Form 8821",
                    "Seeing or receiving the tax records listed on the form. It doesn't let you speak for the client.",
                    "Any person or firm the client names.",
                    <>
                      They sign the form. No online account needed. <Cite s={S.form8821} />
                    </>,
                  ],
                  [
                    "Form 2848",
                    "Representing the client before the IRS, as well as seeing records.",
                    "Someone eligible to practice before the IRS. The instructions explain the limits for other preparers.",
                    <>
                      They sign the form. No online account needed. <Cite s={[S.form2848, S.form2848Help]} />
                    </>,
                  ],
                ]}
              />
              <P>
                Tax Pro Account works right away once the client approves. You can also upload signed forms on the IRS site, but
                those are handled in the order they arrive and can take longer. <Cite s={[S.taxPro, S.formsOnline]} />
              </P>
              <P>
                A new permission through Tax Pro Account cancels earlier ones of the same type for the same tax and years. That could
                include another preparer&apos;s, so ask the client who else has permission first. To keep an earlier one, the IRS
                says to send Form 2848 or 8821 instead, with the box for keeping it checked and a copy attached.{" "}
                <Cite s={S.taxPro} />
              </P>
            </>
          ),
        },
        {
          title: "Why not use the login if the client says it's fine?",
          body: (
            <>
              <List
                items={[
                  <>
                    <strong className="text-white">The IRS says no.</strong>{" "}Its answer to whether a taxpayer can authorize
                    someone else to access their online account is: “No. Only the taxpayer should log into their account. Credentials
                    should never be shared with others.” <Cite s={S.irsAccountQuestions} />{" "}
                    Its sign-in page, which covers business accounts too, says never to share your sign-in details.{" "}
                    <Cite s={S.irsSignIn} />
                  </>,
                  <>
                    <strong className="text-white">The client could be locked out.</strong>{" "}ID.me says sharing a login “may cause
                    your wallet to be locked or suspended.” A wallet is its name for an account. <Cite s={S.idme} />{" "}
                    Login.gov users agree to keep their login information confidential. <Cite s={S.loginGov} />
                  </>,
                  <>
                    <strong className="text-white">Nobody can tell who did what.</strong>{" "}If money moves or a number changes, the record may show only the client&apos;s login. It would be hard to show it wasn&apos;t your office.
                  </>,
                  <>
                    <strong className="text-white">Your office becomes a bigger target.</strong>{" "}Anyone who steals a list of client passwords can go straight to your clients&apos; money.
                  </>,
                ]}
              />
              <P>
                The FTC Safeguards Rule, which covers tax preparers, doesn&apos;t mention clients&apos; passwords. It does tell you
                to limit each person&apos;s access to the client information they need for their job.{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(c)(1)</Cite>{" "}
                That&apos;s hard to do when everyone shares a client&apos;s full login. If you only keep books,{" "}
                <TextLink href="/blog/do-bookkeepers-need-a-wisp">whether that rule covers you isn&apos;t settled</TextLink>, but
                the advice here is the same.
              </P>
              <H>What isn&apos;t settled</H>
              <P>
                The IRS answer is about its online account for individuals. We didn&apos;t find an IRS page that says what happens to a
                preparer who has signed in as a client, or one about sitting beside a client while they sign in. That helping from the next chair is fine is our reading: the client still does the signing in. For a bank or payroll account, the client&apos;s
                agreement with that company decides, so they should read what it says about sharing a password. If you&apos;ve
                already used a client&apos;s login and something went wrong, ask an attorney before you write to anyone about it.
              </P>
            </>
          ),
        },
        {
          title: "How to clear out client passwords you already have",
          body: (
            <>
              <P>
                These steps are our suggestion. Don&apos;t start by deleting. If your office&apos;s phone or email is on a
                client&apos;s account, or a payment runs through it, deleting first can lock the client out. If you think someone
                else has seen the list, skip to the end of this section.
              </P>
              <Numbered
                items={[
                  {
                    title: "Stop adding to the pile",
                    body: <p>From today, nobody accepts a client login. Tell everyone in the office.</p>,
                  },
                  {
                    title: "Find every copy",
                    body: (
                      <p>
                        Look in spreadsheets, client folders, notes in the tax software, email, texts, phone notes, sticky notes,
                        paper files and old intake forms. Then check the passwords saved in each person&apos;s browser and your
                        password manager.
                      </p>
                    ),
                  },
                  {
                    title: "Make one list, without the passwords",
                    body: (
                      <p>
                        Write down the client, the account, why you had it, and where each copy is. Until you&apos;re done, keep any password
                        you still need in a password manager and nowhere else.
                      </p>
                    ),
                  },
                  {
                    title: "Put the risky ones first",
                    body: (
                      <p>
                        Start with accounts that can move money: banks, payroll and EFTPS. Next do IRS and state accounts, then
                        bookkeeping. Former clients can go in the first batch, since you have no reason to get in.
                      </p>
                    ),
                  },
                  {
                    title: "Check what depends on it",
                    body: (
                      <p>
                        Ask the client to look at the phone number and email on the account. If either is your office&apos;s, they
                        change it to their own before anything else. Look for scheduled payments, payroll runs and filings that
                        someone here does by signing in as the client.
                      </p>
                    ),
                  },
                  {
                    title: "Get your own access and test it",
                    body: <p>Use the first table. Sign in as yourself and open the thing you need. If you no longer need it, skip this step.</p>,
                  },
                  {
                    title: "Have the client change the password",
                    body: (
                      <p>
                        Deleting your copy doesn&apos;t turn the old password off. The client changing it does. They should change it
                        anywhere else they used it too.
                      </p>
                    ),
                  },
                  {
                    title: "Delete and shred, then write the date",
                    body: (
                      <p>
                        Clear every copy on your list, empty the trash folders and shred the paper. Old backups may still hold the
                        file, which is why the password change comes first.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If a client doesn&apos;t answer, call them. If you still can&apos;t reach them, delete your copy once you know nothing depends on it,
                and note that the password may not have been changed.
              </P>
              <Example title="A made-up office's list, halfway through">
                <P>This office and its clients are invented. No passwords appear on the list.</P>
                <Table
                  caption="A made-up tax office's clean-up list for client passwords, with each account's status"
                  head={["Client and account", "Where the copies were", "What replaced it", "Status"]}
                  body={[
                    [
                      "Client A, bank",
                      "Spreadsheet, Ana's browser",
                      "Bank had no view-only login. Client uploads statements monthly.",
                      "Password changed January 6. Copies deleted January 6.",
                    ],
                    [
                      "Client B, QuickBooks Online",
                      "Sticky note, email from last spring",
                      "Client invited the firm. Ana and Ben each sign in as themselves.",
                      "Password changed January 7. Note shredded, email deleted January 8.",
                    ],
                    [
                      "Client C, EFTPS",
                      "Client folder",
                      "Office is setting up its own batch login. Client pays until it works.",
                      "Open. Due January 16.",
                    ],
                    [
                      "Client D, left last year, payroll",
                      "Spreadsheet",
                      "Nothing. No longer needed.",
                      "The office's phone was on the account. Client replaced it, then changed the password January 5. Copy deleted January 5.",
                    ],
                  ]}
                />
              </Example>
              <H>If someone else may have seen the list</H>
              <P>
                Call those clients today, banks and payroll first. Ask them to change the password and look for payments or
                changes they don&apos;t recognize, and to call the bank if they find any. Keep a copy of what was exposed for
                whoever helps you, and don&apos;t delete anything that shows how it happened. Then see{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who a tax office may have to tell, and by when</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What to say to the client",
          body: (
            <>
              <P>
                Send the first message when a client has just given you a login. Use the second for passwords you&apos;ve held for a
                while. Don&apos;t repeat the password in your reply. Delete the client&apos;s message once they&apos;ve changed it.
              </P>
              <CopyText title="They just sent a login" text={JUST_SENT} />
              <CopyText title="You have an old one" text={OLD_LOGIN} />
            </>
          ),
        },
        {
          title: "Wording for your security plan",
          body: (
            <>
              <P>
                IRS Publication 4557 tells tax offices not to disclose their own passwords “to anyone for any reason.”{" "}
                <Cite s={G.irs4557} />{" "}
                Your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>{" "}
                can hold clients&apos; passwords to the same standard. Change this until it matches what you do.
              </P>
              <CopyText title="Client logins" text={PLAN} />
            </>
          ),
        },
      ]}
    />
  );
}

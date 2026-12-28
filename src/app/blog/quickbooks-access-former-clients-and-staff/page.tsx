import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "quickbooks-access-former-clients-and-staff";
export const metadata = guideMetadata(SLUG);

const QB = "https://quickbooks.intuit.com/learn-support/en-us/help-article";
const TAX = "https://accountants.intuit.com/support/en-us/help-article";

const S = {
  removeFirm: {
    label: "Intuit on removing an accountant",
    href: `${QB}/accountant-access/remove-accountant-user/L2WxFaS9M_US_en_US`,
  },
  mainAdmin: {
    label: "Intuit on handing the main admin role to a client",
    href: `${QB}/manage-client/transfer-primary-admin-access-back-quickbooks/L4vCcWCAw_US_en_US`,
  },
  changeAdmin: {
    label: "Intuit on changing the main admin",
    href: `${QB}/primary-administrator/change-primary-admin-user-quickbooks-online/L9TU91iOk_US_en_US`,
  },
  billing: {
    label: "Intuit on moving the bill to a client",
    href: `${QB}/manage-client/manage-wholesale-discount-plan-wholesale-discount/L13MoEwj6_US_en_US`,
  },
  clientList: {
    label: "Intuit on the client list",
    href: `${QB}/accounting-bookkeeping/learn-new-intuit-accountant-suite-client-list/L9WyuPE6J_US_en_US`,
  },
  missing: {
    label: "Intuit on missing clients",
    href: `${QB}/manage-client/find-missing-client-companies-quickbooks-online/L84C3tcL8_US_en_US`,
  },
  team: {
    label: "Intuit on managing your team",
    href: `${QB}/access-permissions/add-manage-accounting-team-quickbooks-online/L13kRqbLq_US_en_US`,
  },
  notices: {
    label: "Intuit on access notices",
    href: `${QB}/primary-administrator/team-members-get-notifications-access-changes/L2nB2QzVN_US_en_US`,
  },
  firmLog: {
    label: "Intuit on the firm's audit log",
    href: `${QB}/audit-log/use-centralized-audit-log-intuit-accountant-suite/L2vtXilIF_US_en_US`,
  },
  clientLog: {
    label: "Intuit on the QuickBooks Online audit log",
    href: `${QB}/audit-log/use-audit-log-quickbooks-online/L2WoVnW6I_US_en_US`,
  },
  exportData: {
    label: "Intuit on exporting QuickBooks data",
    href: `${QB}/list-management/export-reports-lists-data-quickbooks-online/L1xleDrLp_US_en_US`,
  },
  shared: {
    label: "Intuit on shared sign-ins",
    href: `${QB}/manage-client/one-company-listed-multiple-times/L0c4WgLHA_US_en_US`,
  },
  suite: {
    label: "Intuit on Intuit Accountant Suite",
    href: `${QB}/product-setup/get-started-new-quickbooks-online-accountant/L86IyeoWN_US_en_US`,
  },
  taxAccess: {
    label: "Intuit on client access",
    href: `${TAX}/certified-public-accountant/managing-client-access-intuit-tax-advisor/L9Sg6m68M_US_en_US`,
  },
  taxUsers: {
    label: "Intuit on ProConnect Tax users",
    href: `${TAX}/access-permissions/add-users-manage-permissions-proconnect-tax/L2RXqj5GZ_US_en_US`,
  },
  taxInactive: {
    label: "Intuit on inactive ProConnect Tax clients",
    href: `${TAX}/manage-customers/make-client-inactive-proconnect-tax/L8Q3JsRNW_US_en_US`,
  },
  taxStatus: {
    label: "Intuit on making a ProConnect Tax client active again",
    href: `${TAX}/manage-client/change-client-status-active-inactive-proconnect/L3DCLcjHI_US_en_US`,
  },
  taxYears: {
    label: "Intuit on the years ProConnect Tax keeps",
    href: `${TAX}/accountant-access/years-proconnect-tax-support/L98Aux69A_US_en_US`,
  },
  taxAllowed: {
    label: "Intuit on ProConnect Tax user access",
    href: `${TAX}/service-items/understanding-user-access-proconnect-tax/L7bMxEt8u_US_en_US`,
  },
  taxPrint: {
    label: "Intuit on saving a ProConnect Tax return",
    href: `${TAX}/print-file/print-return-proconnect-tax/L2XKsTdoI_US_en_US`,
  },
  taxHelp: {
    label: "Intuit's ProConnect Tax contact page",
    href: `${TAX}/intuit-account-settings/contact-proconnect-tax-help/L031xWrR5_US_en_US`,
  },
  twoStep: {
    label: "Intuit on two-step verification",
    href: `${TAX}/account-management/safeguarding-online-account-two-factor/L3IentZSm_US_en_US`,
  },
} as const satisfies Record<string, Source>;

const REMOVE_US = `Hi [first name], now that we've finished our work for you, please take our firm off your QuickBooks Online. Only an admin on your account can do it.

1. Sign in to QuickBooks the way you normally do.
2. Select Settings (the gear), then Manage users.
3. Open the Accounting Firms tab.
4. Find [firm name]. In the Action column, select Delete, then Delete again to confirm.
5. While you're there, look through your other users for anyone from our office, such as [names]. Delete them too.

Please reply when it's done so we can close out our list. Your books stay in your account.

If you're not sure this message is from us, call the office at the number you already have. We won't ask for your password or a sign-in code.`;

const YEARLY = `QuickBooks access review

Date: [date]     Done by: [name]

LIST 1: CLIENTS WHO LEFT
For each client:
Client: [name]     Left on: [date]
Main admin of their QuickBooks: [client / us, handed over on (date)]
Subscription billed to: [client / us, moved on (date)]
Returns and workpapers saved and opened: [date, where]
Asked client to remove our firm: [date]
Client confirmed: [date]
Checked that we can no longer open their books: [date]
IRS power of attorney or tax information authorization withdrawn: [date, or none on file]

LIST 2: STAFF WHO LEFT
For each person:
Name: [name]     Last day: [date]
Removed from our team list and ProConnect Tax: [date]
Clients who had invited them directly: [clients, date each removed them]
Clients they led, and who has them now: [client, name]
Log checked for use after the last day: [date, result]

LIST 3: SHARED LOGINS
For each login (never write the password here):
Login: [what it opens]     Used by: [names]
Each person's own login made on: [date]
Shared password changed or login removed on: [date]
Codes go to: [whose phone or email]

CURRENT STAFF
Two-step verification seen turned on: [name, date]
Clients each person can open still match their work: [name, date]

Still open: [item, who, due date]
Next review: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Your office may still be able to open the books of any client who never removed you. Save your copies of the returns
          first, then ask the client to delete your firm under Settings, Manage users, Accounting Firms. You remove
          former staff from your own firm&apos;s user list, but a client has to remove anyone it invited by name.
        </>
      }
      lead={
        <>
          For tax preparers and bookkeepers who use QuickBooks Online with clients, and for anyone whose ProConnect Tax return has
          disappeared. There&apos;s a yearly list to copy at the end.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.removeFirm, S.mainAdmin, S.changeAdmin, S.billing, S.clientList, S.missing, S.team, S.notices, S.firmLog,
        S.clientLog, S.exportData, S.shared, S.suite, S.taxAccess, S.taxUsers, S.taxInactive, S.taxStatus, S.taxYears,
        S.taxAllowed, S.taxPrint, S.taxHelp, S.twoStep, G.ftcParts, G.irs4557, G.irsTemplate,
      ]}
      related={[
        "use-client-login-irs-bank-quickbooks",
        "admin-login-left-with-former-employee",
        "seasonal-staff-logins-tax-season",
        "how-long-tax-preparers-keep-client-files",
      ]}
      next={{ title: "See who else can still open your client files" }}
      sections={[
        {
          title: "A ProConnect return disappeared: where to look first",
          body: (
            <>
              <P>
                The return may only be hidden from your login. Intuit says a user without access to a client won&apos;t see
                that client in ProConnect Tax. <Cite s={S.taxAccess} />{" "}
                Don&apos;t delete anything or start the return over until you&apos;ve checked these:
              </P>
              <Numbered
                items={[
                  {
                    title: "The right login and tax year",
                    body: (
                      <p>
                        If you have more than one Intuit login, try the others. Access is tied to the email and user ID the client
                        invited. <Cite s={S.missing} />{" "}
                        Then check that you&apos;re in the year you prepared.
                      </p>
                    ),
                  },
                  {
                    title: "The age of the return",
                    body: (
                      <p>
                        Intuit says ProConnect Tax now keeps the current tax year and the six before it. With 2025 as the current
                        year, that means 2019 through 2025. Older returns “will be removed from our systems.”{" "}
                        <Cite s={S.taxYears} />{" "}
                        For those, go to your saved copies.
                      </p>
                    ),
                  },
                  {
                    title: "Inactive clients",
                    body: (
                      <p>
                        ProConnect Tax leaves inactive clients out of its main client list and its return lists.{" "}
                        <Cite s={S.taxInactive} />{" "}
                        Go to Clients, then View inactive clients. If the client is there, select them, then Make active.{" "}
                        <Cite s={S.taxStatus} />
                      </p>
                    ),
                  },
                  {
                    title: "Your own client access",
                    body: (
                      <>
                        <p>
                          Have a firm admin open Settings in ProConnect Tax, then Manage and invite users. Open your name, then the
                          Client access tab. If the client isn&apos;t checked, check it and save. Sign out and back in.{" "}
                          <Cite s={[S.taxAccess, S.taxUsers]} />
                        </p>
                        <p>
                          If you can see the client but can&apos;t open the return, have the admin look under View all permissions for
                          one called Tax Access. Intuit said it would start enforcing it in mid-November 2026.{" "}
                          <Cite s={S.taxAllowed} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Your saved copies",
                    body: <p>Look for the PDF in the client&apos;s folder, your portal and your backup.</p>,
                  },
                  {
                    title: "Intuit support",
                    body: (
                      <p>
                        Start from inside the program or from <TextLink href={S.taxHelp.href}>Intuit&apos;s contact page</TextLink>.
                        Give them the client name, tax year and e-file date, and ask whether they can restore your access to the
                        return. Don&apos;t give anyone your password or a sign-in code.{" "}
                        <TextLink href="/blog/call-from-tax-software-support">How to tell a real support call from a fake one</TextLink>.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                We didn&apos;t find an Intuit page that says what happens to your ProConnect returns when a client removes your firm
                from QuickBooks. Until Intuit tells you otherwise, assume you could lose sight of them, and save your copies first.
              </P>
            </>
          ),
        },
        {
          title: "Who can remove whom from QuickBooks Online",
          body: (
            <>
              <P>
                Intuit now calls the accountant side Intuit Accountant Suite. You may know it as QuickBooks Online Accountant.{" "}
                <Cite s={S.suite} />{" "}
                Menu names may differ a little on your screen.
              </P>
              <Table
                caption="Who can end each kind of QuickBooks Online access, and where they do it"
                head={["Access to end", "Who can do it", "Where"]}
                body={[
                  [
                    "Your firm's access to a client's books",
                    "The client's primary admin (the main admin) or a company admin",
                    <>
                      In the client&apos;s QuickBooks: Settings, Manage users, Accounting Firms, Delete. It takes effect
                      immediately. <Cite s={S.removeFirm} />
                    </>,
                  ],
                  [
                    "Your firm's role as the client's main admin",
                    "Your firm's primary admin",
                    <>
                      In the client&apos;s QuickBooks: Settings, Manage users, then Change primary admin beside the client&apos;s
                      name. <Cite s={S.mainAdmin} />
                    </>,
                  ],
                  [
                    "A former employee's access through your firm",
                    "Your firm's admin",
                    <>
                      In your firm&apos;s account: All Apps, Team, Users, then Delete beside their name. <Cite s={S.team} />
                    </>,
                  ],
                  [
                    "A former employee the client invited directly",
                    "The client's admin",
                    <>
                      In the client&apos;s QuickBooks: Settings, Manage users, then Delete beside their name.{" "}
                      <Cite s={S.changeAdmin} />
                    </>,
                  ],
                ]}
              />
              <H>Making a client inactive isn&apos;t enough</H>
              <P>
                It hides them from your list. If you make them active again, Intuit says to ask them for a new invitation.{" "}
                <Cite s={S.missing} />{" "}
                But we found no Intuit page that clearly says going inactive ends your access, so don&apos;t count on it.
              </P>
              <P>
                Your firm&apos;s primary admin also has a choice to permanently delete a client from the list.{" "}
                <Cite s={S.clientList} />{" "}
                That page doesn&apos;t say what happens to returns or workpapers. Don&apos;t use it until your copies are saved and
                Intuit has told you what else it removes.
              </P>
            </>
          ),
        },
        {
          title: "What to save before you lose access",
          body: (
            <>
              <P>Do this before you ask the client to remove you.</P>
              <List
                items={[
                  <>
                    <strong className="text-white">Every return you prepared, for each year.</strong>{" "}In ProConnect Tax, open the
                    File Return tab, select Print, then View/Print Return PDF, then View Return PDF. Download it from the new tab.
                    You have to do this one client at a time. If a return was never paid for, saving it this way may charge you.{" "}
                    <Cite s={S.taxPrint} />{" "}
                    If you can&apos;t print, your login may not have Intuit&apos;s Advanced User access. <Cite s={S.taxAllowed} />
                  </>,
                  <>
                    <strong className="text-white">Proof of filing.</strong>{" "}Save the e-file acknowledgments and the signed Forms
                    8879.
                  </>,
                  <>
                    <strong className="text-white">Your workpapers.</strong>{" "}Save your notes, your adjusting entries and the
                    documents you relied on. Look for anything stored only inside QuickBooks or ProConnect Tax.
                  </>,
                  <>
                    <strong className="text-white">The reports behind the return.</strong>{" "}These are usually the trial balance,
                    profit and loss, balance sheet and general ledger for each year you filed. In QuickBooks, go to Settings, then
                    Export data. Attachments export separately. <Cite s={S.exportData} />{" "}
                    If your work for the client has already ended, ask them before you export anything from their books.
                  </>,
                ]}
              />
              <P>
                Take what supports your work and leave the rest. Each extra file is one more you have to protect. Open every PDF to
                check it, then store it where you keep other client files, not in Downloads.
              </P>
              <P>
                A PDF may not be the only copy you have to keep.{" "}
                <TextLink href="/blog/how-long-tax-preparers-keep-client-files">How long to keep each record, and in what form</TextLink>.
                If you and the client disagree about who owns a file, ask an attorney before you copy or delete it.
              </P>
            </>
          ),
        },
        {
          title: "How to get off a former client's QuickBooks",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Check who the main admin is",
                    body: (
                      <p>
                        Your client list can show a Primary Admin column. <Cite s={S.clientList} />{" "}
                        If it&apos;s your firm, hand the role over first. The client must already be a company admin on the account. The change
                        takes effect right away and signs you both out. <Cite s={S.mainAdmin} />{" "}
                        On the Simple Start plan you can&apos;t transfer it yourself. Intuit has a request form for that.{" "}
                        <Cite s={S.changeAdmin} />
                      </p>
                    ),
                  },
                  {
                    title: "Check who pays",
                    body: (
                      <p>
                        If the subscription is on your firm&apos;s bill, tell the client before you move it. Their
                        price won&apos;t be the discounted one you paid. They can look at their books but not change them until they
                        update their billing details.{" "}
                        <Cite s={S.billing} />
                      </p>
                    ),
                  },
                  {
                    title: "Send the client the steps",
                    body: <p>Use the message below. They can also do it while you&apos;re on the phone.</p>,
                  },
                  {
                    title: "Check that it worked",
                    body: (
                      <p>
                        Look for the client in your list and try to open their books. You shouldn&apos;t be able to. Write down the
                        date.
                      </p>
                    ),
                  },
                ]}
              />
              <CopyText title="Please remove our firm" text={REMOVE_US} />
              <H>If the client doesn&apos;t answer</H>
              <P>
                Call them and note the dates you tried. In the meantime, take the client off the Client access list of everyone in
                your office who doesn&apos;t need it. That can also hide the client&apos;s returns from those people in ProConnect
                Tax, so leave one person who can still see them.
              </P>
              <P>
                IRS Publication 4557 also tells preparers to withdraw from any power of attorney or tax information authorization for
                people who are no longer clients. <Cite s={G.irs4557} />{" "}
                Put that on the same list.
              </P>
            </>
          ),
        },
        {
          title: "How to remove a former employee",
          body: (
            <>
              <P>
                The IRS says to keep people who leave out of client information by “immediately deactivating their passwords and user
                names.” <Cite s={G.irs4557}>Publication 4557, page 15</Cite>{" "}
                Do it on their last day. If they&apos;re already gone, do it now.
              </P>
              <Numbered
                items={[
                  {
                    title: "Make sure they aren't your firm's main admin",
                    body: (
                      <p>
                        If they are, that role has to move to someone else first.{" "}
                        <TextLink href="/blog/admin-login-left-with-former-employee">What to do when the main admin has left</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Give their clients a new lead",
                    body: <p>Note which clients they led, and choose who takes each one. Don&apos;t hold up the next step for this.</p>,
                  },
                  {
                    title: "Delete them from your team",
                    body: (
                      <p>
                        Go to All Apps, Team, Users. Select the arrow beside their name, then Delete, and confirm.{" "}
                        <Cite s={S.team} />{" "}
                        If you use ProConnect Tax, open Manage and invite users there and check that they&apos;re gone too. Intuit
                        calls deleting a user there permanent, so check the name first. <Cite s={S.taxUsers} />{" "}
                        Intuit emails a person who is made inactive, so expect them to hear about it right away.{" "}
                        <Cite s={S.notices} />
                      </p>
                    ),
                  },
                  {
                    title: "Ask clients about direct invitations",
                    body: (
                      <p>
                        A client may have invited your employee by name, as one of their own users. Your team list may not show that.
                        Ask the clients they worked with to check Manage users.
                      </p>
                    ),
                  },
                  {
                    title: "If you were late, check the log",
                    body: (
                      <p>
                        In your firm&apos;s books, open the gear, then Audit Log, then Client Audit Logs. Pick one client and you can
                        filter by person. <Cite s={S.firmLog} />{" "}
                        A client&apos;s own audit log records sign-ins and goes back two years. <Cite s={S.clientLog} />{" "}
                        If the login was used after their last day, save what you see and follow{" "}
                        <TextLink href="/blog/first-day-lost-laptop-suspicious-login">the steps for a strange login</TextLink>.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                This covers QuickBooks and ProConnect Tax only.{" "}
                <TextLink href="/blog/seasonal-staff-logins-tax-season">The full last-day list</TextLink>{" "}
                has email, the portal, keys and the rest.
              </P>
            </>
          ),
        },
        {
          title: "Shared logins, and each person's second step",
          body: (
            <>
              <P>
                If two people use one login, you can&apos;t remove one of them or tell who did what. Intuit says: “We strongly
                recommend that each user has their own sign-in to help prevent security issues in your account.”{" "}
                <Cite s={S.shared} />{" "}
                The IRS sample plan says the firm “will not have any shared passwords or accounts” to its computer systems.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 11</Cite>
              </P>
              <P>
                Add each person as their own user and have them sign in once. Then change the shared password, and check that the
                phone and email on that login belong to someone who still works for you. If the shared login belongs to a client,{" "}
                <TextLink href="/blog/use-client-login-irs-bank-quickbooks">stop using it and get your own access</TextLink>.
              </P>
              <H>How to check the second step</H>
              <P>
                Intuit asks everyone for a code on a new computer and from time to time. Two-step verification is a separate setting
                that asks at every sign-in, and each person turns it on for their own login. It then covers every Intuit product
                that uses that login. <Cite s={S.twoStep} />
              </P>
              <P>
                We didn&apos;t find an Intuit page that shows an admin who has it on. So sit down with each person. Have them open
                their Intuit Account, select Sign in &amp; Security, and show you that Two-step verification is on. Write down the
                name and date, never a code.
              </P>
              <P>
                The FTC Safeguards Rule, which covers tax preparers, calls for a second step for anyone who gets into your systems,
                unless the person in charge of your security has approved something as strong in writing.{" "}
                <Cite s={G.ftcParts}>314.4(c)(5)</Cite>{" "}
                It doesn&apos;t say how often the code must be asked for. We suggest every sign-in.
              </P>
            </>
          ),
        },
        {
          title: "The yearly QuickBooks access list, filled in",
          body: (
            <>
              <P>
                The FTC rule says to limit people to the client information they need, and to review that access “periodically.”{" "}
                <Cite s={G.ftcParts}>314.4(c)(1)</Cite>{" "}
                It doesn&apos;t say yearly. We suggest once a year after the season, and again whenever someone leaves. If you only
                keep books, <TextLink href="/blog/do-bookkeepers-need-a-wisp">see whether the rule covers you</TextLink>.
              </P>
              <Example title="A made-up office's review, May 2026">
                <P>
                  This office, its staff and its clients are invented. Rosa owns it, and Theo works there. Rosa printed the client
                  list and the user list, then marked every name she didn&apos;t expect.
                </P>
                <H>List 1: clients who left</H>
                <Table
                  caption="A made-up tax office's list of former clients whose QuickBooks it could still open"
                  head={["Client", "What Rosa found", "Saved first", "Result"]}
                  body={[
                    [
                      "Client A, bakery",
                      "Left in 2024. Firm still connected.",
                      "Returns for 2022 and 2023, workpapers. May 11.",
                      "Client removed the firm May 13. Rosa tried to open the books and couldn't.",
                    ],
                    [
                      "Client B, landscaper",
                      "Left in January. The firm was main admin and paid the bill.",
                      "Three returns and workpapers. General ledger, with the client's OK. May 11.",
                      "Main admin handed over May 14. Bill moved May 15. Client removed the firm May 18.",
                    ],
                    [
                      "Client C, shop that closed",
                      "No reply to two emails.",
                      "Final return and workpapers. May 12.",
                      "Open. Only Rosa has access now. She'll call by June 1.",
                    ],
                  ]}
                />
                <H>List 2: staff who left</H>
                <Table
                  caption="A made-up tax office's list of former employees with QuickBooks access"
                  head={["Person", "Where the name was", "Result"]}
                  body={[
                    [
                      "Jo, last day April 17",
                      "Firm user list, with 14 clients",
                      "Deleted April 17. Clients moved to Theo.",
                    ],
                    [
                      "Lee, last day in 2024",
                      "Not on the firm's list. Client D had invited Lee directly.",
                      "Client D deleted Lee May 13. Its log showed no sign-in by Lee after 2024.",
                    ],
                  ]}
                />
                <H>List 3: shared logins</H>
                <Table
                  caption="A made-up tax office's list of shared Intuit logins and what replaced them"
                  head={["Login", "Who used it", "Result"]}
                  body={[
                    [
                      "The “office” Intuit login",
                      "Rosa, Theo and Jo",
                      "Theo got his own login May 12. Password changed the same day. Codes had been going to Jo's phone. They now go to Rosa's. Rosa and Theo read the log back to April 17 and recognized every entry.",
                    ],
                    [
                      "Client E's own login",
                      "Theo, from a sticky note",
                      "Client invited the firm May 14, then changed the password. Note shredded.",
                    ],
                  ]}
                />
                <P>
                  Rosa and Theo then showed each other that two-step verification was on, and Rosa wrote down the date. Lee&apos;s
                  access turned up only because she asked the clients Lee had worked with.
                </P>
              </Example>
              <CopyText title="Yearly QuickBooks access review" text={YEARLY} />
              <P>
                Keep the finished list with your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>. It has client names on it, so store it like a
                client file. It covers QuickBooks Online only. Old QuickBooks Desktop files on your computers stay there until you
                delete them.{" "}
                <TextLink href="/blog/old-quickbooks-desktop-or-office-version">How to sort old company files</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

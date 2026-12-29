import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "limit-remote-preparer-to-their-clients";
export const metadata = guideMetadata(SLUG);

const S = {
  proconnectUsers: {
    label: "Intuit on ProConnect Tax users",
    href: "https://accountants.intuit.com/support/en-us/help-article/access-permissions/add-users-manage-permissions-proconnect-tax/L2RXqj5GZ_US_en_US",
  },
  drakeRights: { label: "Drake on user rights", href: "https://kb.drakesoftware.com/kb/Drake-Tax/10468.htm" },
  drakeManual: {
    label: "the 2025 Drake Tax manual",
    href: "https://www.drakesoftware.com/sharedassets/manuals/draketaxusersmanual.pdf",
  },
  lacerteRights: {
    label: "Intuit on Lacerte Trustee Rights",
    href: "https://accountants.intuit.com/support/en-us/help-article/access-permissions/setting-trustee-rights-grant-revoke-user-access/L1vyXsQuc_US_en_US",
  },
  lacertePath: {
    label: "Intuit on the Lacerte data path",
    href: "https://accountants.intuit.com/support/en-us/help-article/data-storage/set-change-data-path-lacerte/L89EG2VDE_US_en_US",
  },
  lacerteSend: {
    label: "Intuit on sending a Lacerte client file",
    href: "https://accountants.intuit.com/support/en-us/help-article/attach-file/e-mailing-lacerte-client-file-another-tax-preparer/L6VNvRlxr_US_en_US",
  },
  proseriesPasswords: {
    label: "Intuit on ProSeries passwords",
    href: "https://accountants.intuit.com/support/en-us/help-article/access-permissions/setting-primary-client-level-electronic-filing/L7ijZOFpX_US_en_US",
  },
  proseriesRights: {
    label: "Intuit on ProSeries Access Rights",
    href: "https://accountants.intuit.com/support/en-us/help-article/employee-management/managing-access-rights-proseries/L724rIRBw_US_en_US",
  },
  proseriesCopy: {
    label: "Intuit on copying ProSeries client files",
    href: "https://accountants.intuit.com/support/en-us/help-article/install-products/installing-proseries-new-computer/L1krO1eyV_US_en_US",
  },
  ultratax: {
    label: "Thomson Reuters on UltraTax CS security",
    href: "https://www.thomsonreuters.com/en-us/help/ultratax-cs/get-started/security-options",
  },
  sharing: {
    label: "Microsoft on sharing in OneDrive and SharePoint",
    href: "https://support.microsoft.com/en-us/onedrive/sharepoint/manage-sharing-and-permissions-in-onedrive-and-sharepoint",
  },
} as const satisfies Record<string, Source>;

const QUESTIONS = `Hello,

We use [product and version]. A remote preparer will work on some of our returns. Please answer these in writing.

1. Can we limit one user to a list of clients we choose? Which plan or license does that need?
2. Will that user still see other clients' names, Social Security numbers or return status anywhere, such as in search, recent files, reports or e-file lists?
3. Does the limit also cover prior years, attached documents, backups and exports?
4. If there is no such limit, can we keep a second data folder with only some clients in it? Can you stop a user from pointing the program at a different folder?
5. Can we send one client's file out, get it back, and have the returned file replace ours? What is left on the other computer?
6. Is there a record of which user opened, changed, printed or exported a return? How long is it kept?
7. When we remove a user, does access end at once, including where they are still signed in?

Thank you,
[name]`;

const BLANK_SHEET = `WHO CAN SEE WHAT

Person: [name]
Role: [employee, or outside contractor]
Works from: [city, state and country]
Job: [what they do]
Clients they need: [number, and where the list is kept]
How we limit them: [software permission, separate folder, or batches]

Tax software: [what they can open]
Prior-year returns: [what they can open]
Documents and portal: [what they can open]
Email: [what they can open]
Remote access: [how they connect, and from which computer]
Second login step: [method, for each login]
What they can still see beyond their clients: [be exact, or write "nothing found"]

Access given: [date] by [name]
Tested by signing in as this person: [date and result]
Next review: [date]
Changes: [date, what was added or removed, and why]
Access ended: [date and time] by [name]`;

const PLAN_PERMISSION = `Limiting access to client files

Each person can open only the client information their work requires. [Name] decides what that is and records it on our access sheet before access is given.

[Remote preparer or role] can open only the clients assigned to them. We do this with [the client access setting in our tax software / a separate data folder that only they and the owner can open / batches of client files sent through our secure portal].

[Name] signs in as that person, or watches them do it, to check the limit before they start. We check again on [dates], and whenever their client list changes.`;

const PLAN_GAP = `Known gap: client access in our tax software

On [date], [software company] told us that [product] cannot limit a user to chosen clients. The reply is saved in [place].

Because of this, [remote preparer or role] has no login to our main tax software. They work only on client files we send in batches of [number], through [secure portal].

When a batch comes back, [name] checks it and loads it. The preparer then deletes their copies and tells us so in writing. [Name] saves that note.

[Name] will ask the software company again, or look at other setups, by [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          First, see if your tax software can limit a user to clients you choose. If it can&apos;t, put that person&apos;s
          clients in a separate folder that only they and you can open. Or send them a few client files at a time, with no login
          to your main system.
        </>
      }
      lead={
        <>
          For owners of small tax offices with a preparer or data entry helper who works somewhere else. You&apos;ll find what
          each setup still leaves open, a filled-in access sheet, and wording for your plan.
        </>
      }
      sources={[
        G.ftcParts,
        G.safeguardsWho,
        G.irsTemplate,
        G.irs4557,
        G.taxExceptions,
        G.taxConsent,
        S.proconnectUsers,
        S.drakeRights,
        S.drakeManual,
        S.lacerteRights,
        S.lacertePath,
        S.lacerteSend,
        S.proseriesPasswords,
        S.proseriesRights,
        S.proseriesCopy,
        S.ultratax,
        S.sharing,
      ]}
      read="December 27, 2026"
      related={[
        "seasonal-staff-logins-tax-season",
        "does-tax-software-cover-your-wisp",
        "mfa-for-tax-preparers-which-logins",
        "home-based-tax-preparer-wisp",
      ]}
      next={{ title: "Check who can see what in your office" }}
      sections={[
        {
          title: "What the rule asks for",
          body: (
            <>
              <P>
                The FTC Safeguards Rule says to limit people&apos;s access “only to customer information that they need to perform
                their duties and functions.” You also have to review that access from time to time.{" "}
                <Cite s={G.ftcParts}>314.4(c)(1)</Cite>{" "}The IRS gives the same advice: “Limit access to taxpayer data to individuals who need
                to know.” <Cite s={G.irs4557} />
              </P>
              <P>
                This covers outside contractors as well as employees. The rule&apos;s definition of an authorized user names both.{" "}
                <Cite s={G.safeguardsWho}>314.2(a)</Cite>
              </P>
              <P>
                The rule doesn&apos;t say “client by client,” and it doesn&apos;t name a software setting. It asks what the job
                needs. Someone who prepares 35 returns needs those 35 files. Someone who reviews every return may need them all.
              </P>
              <P>
                If the person is outside the United States, or is a separate preparer, read the last part of this guide before you share
                anything. You may need the client&apos;s consent.
              </P>
              <P>
                Write your decision into your security plan.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Three setups compared",
          body: (
            <>
              <Table
                caption="Three ways to limit a remote preparer, by effort and by what each still exposes"
                head={["Setup", "Effort (our estimate)", "What they can still see", "Best when"]}
                body={[
                  [
                    "1. A client limit in the software",
                    "Under an hour to set up. A few minutes for each change.",
                    "Every file you assign, all season. Maybe other clients' names in searches or reports. Your document storage, if it has its own login.",
                    "Your program can do it, and the person works with you for months.",
                  ],
                  [
                    "2. A separate data folder",
                    "Two to four hours, often with an IT person. Then regular upkeep, because clients live in two places.",
                    "Everything in that folder. The rest too, if the main folder isn't locked or they sign in to your computer as you.",
                    "You use desktop software on an office computer or server, and their client list rarely changes.",
                  ],
                  [
                    "3. Work sent in batches",
                    "Little setup. About 15 minutes for each batch, out and back.",
                    "Only the files in the batch. But copies now sit on their computer, where you can't see or erase them.",
                    "The work is a small number of returns, or your software has no client limit.",
                  ],
                ]}
              />
              <P>
                With the first two, the files can stay on your system. You can shut the person out yourself, and you may have a
                record of what they opened. With batches, a stolen login exposes the least, but you depend more on how careful the
                other person is.
              </P>
            </>
          ),
        },
        {
          title: "Setup 1: a client limit in your software",
          body: (
            <>
              <P>
                Many programs let you turn features on and off for a user, such as e-filing or printing. That&apos;s different from
                choosing which clients the user can open. Here is what five products&apos; own help pages say.
              </P>
              <Named
                items={[
                  {
                    name: "ProConnect Tax",
                    body: (
                      <>
                        Has a client limit. An administrator opens the user and picks clients on the “Client access” tab. If the
                        person is signed in, the change starts after they sign out and back in. <Cite s={S.proconnectUsers} />
                      </>
                    ),
                  },
                  {
                    name: "Drake Tax (desktop)",
                    body: (
                      <>
                        Has a workaround. Drake says you can turn off Open/Create in that person&apos;s custom security settings. You
                        then create each return and assign it to them with Preparer Override on screen 1. They work from their
                        Personal Client Manager, and “will not see all returns that exist for the firm.” Drake says security rights
                        are limited in Single User versions. <Cite s={S.drakeRights} />{" "}Access to Drake Documents is a separate
                        setting that you can turn off for a preparer.{" "}
                        <Cite s={S.drakeManual} />
                      </>
                    ),
                  },
                  {
                    name: "Lacerte",
                    body: (
                      <>
                        Trustee Rights control program features, and need a network license. The list has no setting for choosing
                        clients. It does have one for putting passwords on clients. <Cite s={S.lacerteRights} />
                      </>
                    ),
                  },
                  {
                    name: "UltraTax CS",
                    body: (
                      <>
                        Advanced security limits “access to specific UltraTax CS features” by group. The page we read doesn&apos;t mention limiting a user to certain clients. <Cite s={S.ultratax} />
                      </>
                    ),
                  },
                  {
                    name: "ProSeries",
                    body: (
                      <>
                        Access Rights, in ProSeries Professional, give each user a role, such as Tax Preparer or Data Entry. The page
                        doesn&apos;t mention choosing clients. <Cite s={S.proseriesRights} />{" "}You can put a password on one
                        client&apos;s return. With Access Rights on, anyone with administrator access can still open it, so don&apos;t
                        give the remote person that role. <Cite s={S.proseriesPasswords} />
                      </>
                    ),
                  },
                ]}
              />
              <P>
                A help page that doesn&apos;t mention a client limit doesn&apos;t prove there isn&apos;t one. Menus and plans change too, so
                ask about your own version.
              </P>
              <H>If your only option is a password on each file</H>
              <P>
                Some desktop programs can lock one return with a password. Drake says a protected file “cannot be opened in data entry
                until it is unlocked with a password.” <Cite s={S.drakeManual} />{" "}To use this as a client limit, you&apos;d have to
                lock every file the person should <em>not</em> open, and remember each new one. Names may still show in the client
                list. We&apos;d use it as an extra step, and pick setup 2 or 3 for the real limit.
              </P>
              <H>Questions to send your software company</H>
              <P>Ask by email or support ticket, so you have the answer in writing. Save the reply with your plan.</P>
              <CopyText title="Questions for your software company" text={QUESTIONS} />
            </>
          ),
        },
        {
          title: "Setup 2: a separate data folder",
          body: (
            <>
              <P>
                Many desktop programs keep client files in a folder. Some let you choose which one. Lacerte calls this the data path.
                With a network license it can point to a shared network folder. <Cite s={S.lacertePath} />{" "}Ask your software company
                before you try this, because moving files the wrong way can break them.
              </P>
              <Numbered
                items={[
                  {
                    title: "Back up everything",
                    body: <p>Make sure you can open the backup before you move any client.</p>,
                  },
                  {
                    title: "Make the second folder and move their clients into it",
                    body: (
                      <p>
                        Use the program&apos;s own copy or restore tool. Decide which copy is the real one, so nobody works on the old
                        one. Add prior-year files only if the work needs them.
                      </p>
                    ),
                  },
                  {
                    title: "Give the person their own computer login",
                    body: (
                      <p>
                        If they connect to an office computer from home, they should sign in to Windows with their own account, without
                        administrator rights. If they connect to your screen under your account, they can open whatever you can.
                      </p>
                    ),
                  },
                  {
                    title: "Lock the main folder",
                    body: (
                      <p>
                        This is the step that sets the limit. Pointing the program at the small folder isn&apos;t enough, because a
                        person may be able to point it back. Set the main folder in Windows, or on the server, so their account
                        can&apos;t open it. Do the same for backups, scans and old years. This is a good job for your IT person.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If their documents are in OneDrive or SharePoint, share only the folders for their clients. Check for old links too.
                Microsoft says a person “keeps the highest permission they have through any source,” so removing one kind of access may
                leave another. <Cite s={S.sharing} />
              </P>
            </>
          ),
        },
        {
          title: "Setup 3: work sent in batches",
          body: (
            <>
              <P>
                The person gets no login to your main tax software. They need their own licensed copy that can open your files, so ask
                your software company what that takes.
              </P>
              <Numbered
                items={[
                  {
                    title: "Pick a small batch",
                    body: (
                      <p>
                        Five returns is a fair start. Send only what each return needs. Use the program&apos;s tool for copying chosen
                        clients. In ProSeries, for example, it&apos;s Copy/Backup under Client File Maintenance.{" "}
                        <Cite s={S.proseriesCopy} />{" "}Open the copy to check that nobody else is in it.
                      </p>
                    ),
                  },
                  {
                    title: "Send it through your portal",
                    body: (
                      <p>
                        The rule asks for client information to be encrypted when it&apos;s sent and when it&apos;s stored.{" "}
                        <Cite s={G.ftcParts}>314.4(c)(3)</Cite>{" "}Use a folder in your secure portal that only the two of you can open.
                        Lacerte can also send a client file by email, and prompts you to add a password if there isn&apos;t one.{" "}
                        <Cite s={S.lacerteSend} />{" "}That page doesn&apos;t say whether the password encrypts the file, so use the
                        portal unless Intuit tells you it does. Give any password by phone.
                      </p>
                    ),
                  },
                  {
                    title: "Log it out and back in",
                    body: <p>Write down the client numbers, the date sent and the date returned. Don&apos;t edit your copy in between.</p>,
                  },
                  {
                    title: "Close the batch before you send the next one",
                    body: (
                      <p>
                        Check the work and load it. Take the files out of the shared folder. Ask the person to delete their copies,
                        including downloads and backups, and to tell you in writing that it&apos;s done.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                Their computer now holds your clients&apos; files. It needs a second login step, an encrypted drive and its own login that
                family members don&apos;t use. Our guide to{" "}
                <TextLink href="/blog/home-based-tax-preparer-wisp">working from home</TextLink>{" "}
                has wording for that. If the person is an outside contractor, the rule also has you choose them with care, put
                the safeguards in the contract, and check on them from time to time. <Cite s={G.ftcParts}>314.4(f)</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Test it before they start",
          body: (
            <>
              <P>
                Pick a client who isn&apos;t theirs. Have the person sign in on a video call and share their screen, or sign in with a
                test user that has the same settings. Then try to find that client. It takes about 15 minutes, by our estimate.
              </P>
              <Checklist
                items={[
                  { item: "Search by last name, then by the last four digits of the Social Security number" },
                  { item: "Look at recent files, the client list and the e-file list" },
                  { item: "Run a client report, or start one and see whose names it offers" },
                  { item: "Open last year's program" },
                  { item: "Look for the client in the portal, scanned documents, shared folders and office email" },
                  { item: "Try to open the main data folder and the backup folder" },
                  { item: "Try to export or print the full client list" },
                ]}
              />
              <P>
                If the client turns up anywhere, fix it, or write down exactly what shows. Then open one return that <em>is</em>{" "}
                theirs, to be sure they can work.
              </P>
            </>
          ),
        },
        {
          title: "A filled-in access sheet",
          body: (
            <>
              <P>
                The IRS sample plan suggests a list with each person&apos;s name, role, duties, access level, and the dates access began
                and ended. <Cite s={G.irsTemplate}>Publication 5708, Attachment F</Cite>{" "}Most of its examples say “Access all digital and paper-based data.” For someone with limited access, more detail helps.
              </P>
              <P>
                This office and these people are made up. The office has 420 clients, and Marisol prepares returns for 35 of them.
              </P>
              <Table
                caption="Made-up access sheet for a remote preparer"
                head={["Line", "What the office wrote"]}
                body={[
                  ["Person and role", "Marisol Vega, seasonal employee. Prepares individual returns. Doesn't review or e-file."],
                  ["Works from", "Her home in Fresno, California, on an office laptop."],
                  ["Clients she needs", "35. The list is by client number, in the office folder called Assignments 2027."],
                  ["How we limit her", "Client access setting in the tax software."],
                  ["Tax software", "Her 35 clients. E-file, export and user settings are off."],
                  ["Prior-year returns", "2025 returns for the same 35."],
                  ["Documents and portal", "35 client folders, shared one at a time. The main folder isn't shared."],
                  ["Email", "Her own office address. She can't open the shared inbox."],
                  ["Second login step", "An app on her phone, for the software, portal and email."],
                  [
                    "What she can still see",
                    "At first, the names of all 420 clients in the scheduling calendar. She doesn't need the calendar, so we removed it on January 12. Nothing found since.",
                  ],
                  ["Access given", "January 11, 2027, by Dana Reyes, owner."],
                  ["Tested", "January 11, 2027. Searched for three clients who aren't hers. Found all three in the calendar. Tested again January 12. Found none."],
                  ["Changes", "February 16: added 4 clients and removed 2, so she now has 37. Checked the same day."],
                  ["Next review", "March 15, 2027."],
                  ["Access ended", "Blank until her last day, planned for April 20, 2027."],
                ]}
              />
              <P>
                Use client numbers in place of names, so the sheet doesn&apos;t become one more list of clients to protect. Compare it
                with the real settings once a month in the season. That timing is our suggestion. The rule only says to review from time
                to time.
              </P>
              <CopyText title="Blank access sheet" text={BLANK_SHEET} />
            </>
          ),
        },
        {
          title: "The day they finish",
          body: (
            <>
              <P>
                The IRS sample plan has logins and remote access shut off at the time a person leaves.{" "}
                <Cite s={G.irsTemplate} />{" "}If you part on good terms, do it in this order while you&apos;re on the phone together. If you don&apos;t,
                shut off access first.
              </P>
              <Numbered
                items={[
                  { title: "Get the work back", body: <p>Have them upload unfinished returns and notes. Check that you can open them.</p> },
                  {
                    title: "Shut off remote access and the tax software",
                    body: (
                      <p>
                        Sign them out everywhere if the program lets you. Before you delete a user, find out if that also erases the
                        record of what they did. If so, turn the login off instead, or save the record first.
                      </p>
                    ),
                  },
                  {
                    title: "Shut off email, the portal and shared folders",
                    body: <p>Remove the person and any links you sent them. Look at each client folder, not only the main one.</p>,
                  },
                  {
                    title: "Change anything they shared",
                    body: <p>That includes file passwords, a vendor login or a Wi-Fi password.</p>,
                  },
                  {
                    title: "Deal with the copies",
                    body: (
                      <p>
                        Get the office laptop back. If they used their own computer, ask them to delete client files, empty the recycle
                        bin and clear any backup. Get a dated note that says so. You can&apos;t check this from where you are, which is a
                        good reason to keep files off their computer in the first place.
                      </p>
                    ),
                  },
                  {
                    title: "Test, then write the end date",
                    body: <p>Have them try to sign in once. When it fails, put the date and time on the sheet.</p>,
                  },
                ]}
              />
              <P>
                For people who come back each year, see{" "}
                <TextLink href="/blog/seasonal-staff-logins-tax-season">seasonal staff logins</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "If your program can't do it: what to write",
          body: (
            <>
              <P>
                The rule lets your person in charge approve a substitute in writing for the second login step, and approve other
                controls where encryption isn&apos;t feasible. The part about limiting access has no line like that.{" "}
                <Cite s={G.ftcParts}>314.4(c)</Cite>{" "}So a note saying “our software doesn&apos;t allow it” doesn&apos;t settle the
                matter. Use setup 2 or 3, and describe what you really do.
              </P>
              <CopyText title="Plan wording, if you have a working limit" text={PLAN_PERMISSION} />
              <CopyText title="Plan wording, if your software has no client limit" text={PLAN_GAP} />
              <P>
                If someone already has a login that shows every client, decide now whether they need it. If they don&apos;t, move them to
                batches until you have a better setup, and write down the date you changed it.
              </P>
              <P>
                The rule doesn&apos;t say whether a name showing in a client list is too much when the return itself is locked. If you
                can&apos;t hide the names, write that down and ask an attorney if it worries you.
              </P>
            </>
          ),
        },
        {
          title: "Before you share: two cases that need the client's consent",
          body: (
            <>
              <P>
                Limiting what a person sees doesn&apos;t settle whether you may share the return with them. A separate federal tax privacy
                rule covers that.
              </P>
              <List
                items={[
                  <>
                    <strong className="font-semibold text-white">The person is outside the United States.</strong>{" "}You generally need the
                    client&apos;s consent first, even if the person works for your office. Looking counts as sharing. The rule&apos;s own
                    example is a worker abroad who can view a return but can&apos;t download or print it.{" "}
                    <Cite s={G.taxExceptions}>301.7216-2(c) and (d)</Cite>{" "}For Form 1040 clients, the Social Security number has to be
                    hidden from a preparer abroad too, with narrow exceptions. <Cite s={G.taxConsent}>301.7216-3(b)(4)</Cite>{" "}
                    <TextLink href="/blog/home-based-tax-preparer-wisp#living-or-working-abroad-what-isn-t-settled">What isn&apos;t settled about working abroad</TextLink>.
                  </>,
                  <>
                    <strong className="font-semibold text-white">
                      The person is a separate preparer in the United States, and makes judgment calls about the tax.
                    </strong>{" "}
                    The rule asks for consent before you share for that kind of work. It allows sharing without consent when they only enter the figures and run the calculation. <Cite s={G.taxExceptions}>301.7216-2(d)(1)</Cite>
                  </>,
                ]}
              />
              <P>
                If the client gave their information to your office in the United States, your own employees in the United States can
                help prepare the return without the client&apos;s consent.{" "}
                <Cite s={G.taxExceptions}>301.7216-2(c)(2)</Cite>{" "}The rule speaks of an
                “officer, employee, or member” of the firm. If your helper is a contractor, ask an attorney which side of the line they
                fall on before you send the first file.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "client-tax-files-in-google-drive-or-dropbox";
export const metadata = guideMetadata(SLUG);

const S = {
  // Google
  googlePolicy: { label: "Google's program policies", href: "https://support.google.com/docs/answer/148505" },
  googleEncryption: { label: "Google on how Drive stores files", href: "https://support.google.com/drive/answer/10375054" },
  googleOwnStep: { label: "Google on 2-Step Verification", href: "https://support.google.com/accounts/answer/185839" },
  googleSharing: { label: "Google on sharing Drive files", href: "https://support.google.com/drive/answer/7166529" },
  googleOutside: { label: "Google on sharing outside the office", href: "https://support.google.com/a/answer/60781" },
  googleDesktop: { label: "Google on Drive for desktop", href: "https://support.google.com/a/answer/7491144" },
  googleMirror: { label: "Google on streaming and mirroring", href: "https://support.google.com/drive/answer/10838124" },
  googleActivity: { label: "Google on file activity", href: "https://support.google.com/drive/answer/2409045" },
  googleLog: { label: "Google on Drive log events", href: "https://support.google.com/a/answer/4579696" },
  googleLogTime: { label: "Google on how long logs are kept", href: "https://support.google.com/a/answer/7061566" },
  googleTrash: { label: "Google on deleting Drive files", href: "https://support.google.com/drive/answer/2375102" },
  googleTerms: { label: "Google Workspace terms", href: "https://workspace.google.com/terms/premier_terms/" },
  googleData: { label: "Google's data processing addendum", href: "https://workspace.google.com/terms/dpa_terms.html" },
  // Dropbox
  dropboxEncryption: { label: "Dropbox on security", href: "https://www.dropbox.com/features/security" },
  dropboxOwnStep: {
    label: "Dropbox on two-factor authentication",
    href: "https://help.dropbox.com/account-access/enable-2-factor-authentication",
  },
  dropboxTeamStep: {
    label: "Dropbox on requiring a second step",
    href: "https://help.dropbox.com/security/2-factor-authentication",
  },
  dropboxLinks: { label: "Dropbox on link settings", href: "https://help.dropbox.com/share/set-link-permissions" },
  dropboxTeam: { label: "Dropbox on team security settings", href: "https://help.dropbox.com/security/customize-security" },
  dropboxFile: { label: "Dropbox on file activity", href: "https://help.dropbox.com/organize/file-activity" },
  dropboxLog: { label: "Dropbox on team activity", href: "https://help.dropbox.com/account-access/view-activity" },
  dropboxStandard: { label: "Dropbox on its Standard plan", href: "https://help.dropbox.com/plans/standard-plan" },
  dropboxDeleted: { label: "Dropbox on deleted files", href: "https://help.dropbox.com/delete-restore/deleted-files" },
  dropboxTerms: { label: "Dropbox Terms of Service", href: "https://www.dropbox.com/terms" },
  dropboxAgreement: { label: "Dropbox Services Agreement", href: "https://www.dropbox.com/business_agreement" },
  // Microsoft
  microsoftEncryption: {
    label: "Microsoft on OneDrive encryption",
    href: "https://learn.microsoft.com/en-us/purview/data-encryption-in-odb-and-spo",
  },
  oneDriveSafe: {
    label: "Microsoft on how OneDrive protects files",
    href: "https://support.microsoft.com/en-us/onedrive/how-onedrive-safeguards-your-data-in-the-cloud",
  },
  oneDriveShare: {
    label: "Microsoft on sharing OneDrive files",
    href: "https://support.microsoft.com/en-us/onedrive/share-files-and-folders-in-microsoft-onedrive",
  },
  oneDriveOutside: {
    label: "Microsoft on sharing outside the office",
    href: "https://learn.microsoft.com/en-us/sharepoint/turn-external-sharing-on-or-off",
  },
  oneDriveDevices: {
    label: "Microsoft on computers the office doesn't manage",
    href: "https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices",
  },
  microsoftLog: {
    label: "Microsoft on activity records",
    href: "https://learn.microsoft.com/en-us/purview/audit-solutions-overview",
  },
  microsoftLogOn: {
    label: "Microsoft on turning on its activity record",
    href: "https://learn.microsoft.com/en-us/purview/audit-log-enable-disable",
  },
  oneDriveDeleted: {
    label: "Microsoft on deleted OneDrive files",
    href: "https://support.microsoft.com/en-us/onedrive/restore-your-onedrive-files",
  },
  microsoftTerms: { label: "Microsoft Services Agreement", href: "https://www.microsoft.com/en-us/servicesagreement" },
  microsoftData: {
    label: "Microsoft's data protection addendum",
    href: "https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA",
  },
  // Apple
  appleCloud: { label: "Apple on iCloud security", href: "https://support.apple.com/en-us/102651" },
} as const satisfies Record<string, Source>;

const VENDOR_ENTRY = `SERVICE PROVIDER: CLOUD FILE STORAGE

Company and plan: [Google Workspace, Business Starter]
What we keep there: [Client source documents, finished returns and signed forms, 2023 to now]
What we never keep there: [Passwords, tax software backups]
Account owner: [Dana Reyes, owner]
People with access: [Dana Reyes, all folders. Lee Park, the 2026 folder only.]

1. Second step: [Required for both accounts. Checked December 14, 2026.]
2. Who can open it: [List above matches the account. The seasonal helper's login was deleted on her last day, April 17, 2026.]
3. Links: [Sharing outside the office is off. Clients get files through the portal.]
4. Computers with copies: [Two office laptops, both encrypted. No home computers.]
5. Activity history: [Log opened and searched December 14, 2026. The provider keeps six months. Lee checks it on the first Monday of each month.]
6. Contract: [Google Workspace terms and Cloud Data Processing Addendum, last modified December 15, 2026. PDF saved in the Security Plan folder.]

Why we chose it: [Business account, second step can be required, files are encrypted in storage and on the way, security duties are in the contract.]
Open problem: [2022 files are still in an old personal account. Dana will move them by January 9, 2027.]
Next check: [June 2027, or sooner if we change plans or the provider changes its terms]
Checked by: [Dana Reyes, December 21, 2026]`;

const PLAN_NOTE = `Cloud file storage

We keep electronic client files in [product and plan], in a business account owned by the office. We don't keep client files in personal cloud accounts.

Every person has their own login with a second step. [Name] gives each person only the folders they need, and removes access on the day someone leaves.

We don't use links that open for anyone who has them. We send files to clients through [portal].

Client files may be copied only to office computers that are encrypted and on our equipment list.

[Name] reviews the activity history every [month] and writes down the date and anything unusual.

[Name] checks this provider's settings and terms every [year], and before we move to a different plan or provider. The provider record is kept in [place].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Yes, if it&apos;s a business account that&apos;s set up with care and the company&apos;s own policies allow it. The federal security rule for tax offices
          doesn&apos;t name or ban any storage product. A personal account is much harder to fit to the rule, because you
          need control over who gets in and a contract that covers security.
        </>
      }
      lead={
        <>
          For small tax offices that keep client files in cloud storage, or want to. Below are six things to check and a
          filled-in provider record for your security plan. We don&apos;t sell or recommend any of these products.
        </>
      }
      sources={[G.ftcParts, G.safeguardsWho, G.ftcExempt, G.irs4557, G.taxExceptions, G.googleTwoStep, G.microsoftTwoStep, ...Object.values(S)]}
      read="December 27, 2026"
      related={[
        "can-clients-email-tax-documents",
        "encrypt-tax-office-computer",
        "how-long-tax-preparers-keep-client-files",
        "limit-remote-preparer-to-their-clients",
      ]}
      next={{ title: "See what else your office should check" }}
      sections={[
        {
          title: "What the rule asks of cloud storage",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers tax preparers. It treats a company that stores client information for you as
                your “service provider.” <Cite s={G.safeguardsWho}>314.2(r)</Cite>{" "}You must choose that company with care,
                require it “by contract to implement and maintain” safeguards, and check on it from time to time.{" "}
                <Cite s={G.ftcParts}>314.4(f)</Cite>
              </P>
              <P>
                Client information must also be encrypted, which means scrambled so that only someone with the key can read
                it. That applies while it&apos;s stored and while it travels over the internet. If that isn&apos;t workable
                somewhere, the person in charge of your plan can approve another protection that does the job.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3)</Cite>{" "}Google, Dropbox and Microsoft each say they do both.{" "}
                <Cite s={[S.googleEncryption, S.dropboxEncryption, S.microsoftEncryption]} />
              </P>
              <P>
                So encryption at the storage company is rarely what sets one account apart from another. The bigger
                differences are who can sign in, who has a link, and which computers hold copies.
              </P>
              <P>
                None of the checks below go away for small offices.{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">The exemption for fewer than 5,000 clients</TextLink>{" "}
                covers other parts of the rule. <Cite s={G.ftcExempt} />
              </P>
            </>
          ),
        },
        {
          title: "Personal account or business account",
          body: (
            <>
              <P>
                A business account is one the office owns, with an administrator who controls everyone&apos;s access. Google
                Workspace, Microsoft 365 business plans and Dropbox team plans work this way. A free Gmail account isn&apos;t
                one, and neither is Microsoft 365 Personal or Family, or Dropbox Plus.
              </P>
              <Table
                caption="Personal and business cloud storage accounts compared"
                head={["What to compare", "Personal account", "Business account"]}
                body={[
                  [
                    "Second step at sign-in",
                    <>
                      Each person can turn it on. There&apos;s no office administrator to require it.{" "}
                      <Cite s={[S.googleOwnStep, S.dropboxOwnStep, S.oneDriveSafe]} />
                    </>,
                    <>
                      The administrator can require it for everyone.{" "}
                      <Cite s={[G.googleTwoStep, S.dropboxTeamStep, G.microsoftTwoStep]} />
                    </>,
                  ],
                  [
                    "When someone leaves",
                    "If the files are in their own account, they still have them.",
                    "The administrator can shut off the login, and the files stay with the office.",
                  ],
                  [
                    "Sharing links",
                    "Each person decides, one file at a time.",
                    <>
                      The administrator can limit or block sharing outside the office.{" "}
                      <Cite s={[S.googleOutside, S.dropboxTeam, S.oneDriveOutside]} />
                    </>,
                  ],
                  [
                    "Activity history",
                    <>
                      Google and Dropbox show changes and sharing, file by file.{" "}
                      <Cite s={[S.googleActivity, S.dropboxFile]} />
                    </>,
                    <>
                      The administrator can search the whole office&apos;s activity. How much is recorded depends on the plan.{" "}
                      <Cite s={[S.googleLog, S.dropboxLog, S.microsoftLog]} />
                    </>,
                  ],
                  [
                    "Security in the contract",
                    "We didn't find a promise to maintain set security measures in the general terms.",
                    "The business terms include one. The wording is below.",
                  ],
                ]}
              />
              <P>
                The rule doesn&apos;t say “no personal accounts.” But if you use one, you&apos;d have to show how it meets the
                contract and access requirements. We don&apos;t see an easy way to do that. If you have a reason to stay on
                one, ask an attorney.
              </P>
            </>
          ),
        },
        {
          title: "Six checks for your account",
          body: (
            <>
              <P>
                Allow about an hour for an office of one to three people. That&apos;s our estimate. Sign in as the
                administrator, and write down what you find as you go.
              </P>
              <Numbered
                items={[
                  {
                    title: "Everyone has a second step",
                    body: (
                      <>
                        <p>
                          The rule requires more than a password for anyone who gets into a system with client information.
                          The person in charge of your plan can approve something equally strong in writing.{" "}
                          <Cite s={G.ftcParts}>314.4(c)(5)</Cite>
                        </p>
                        <p>
                          <strong className="text-white">Look for:</strong> a setting that says required or enforced, not
                          just allowed. In Dropbox, a team member isn&apos;t protected until they finish setting it up, so
                          check each person. <Cite s={S.dropboxTeamStep} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Only the right people can open client folders",
                    body: (
                      <>
                        <p>
                          Each person should reach only the client information they need for their work.{" "}
                          <Cite s={G.ftcParts}>314.4(c)(1)</Cite>
                        </p>
                        <p>
                          <strong className="text-white">Look for:</strong> old staff, a shared office login, a family
                          member, or an outside bookkeeper who has finished. Open the top client folder and read its list of
                          people. In Google Drive, everything inside a shared folder is shared with the same people,
                          unless you limit access to a folder inside it.{" "}
                          <Cite s={S.googleSharing} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "No link opens for just anyone",
                    body: (
                      <>
                        <p>
                          The same part of the rule says to let in only authorized users.{" "}
                          <Cite s={G.ftcParts}>314.4(c)(1)</Cite>{" "}A link marked “Anyone with the link” does the opposite.
                          Google says anyone on the internet who has it can open the file without signing in. Microsoft says
                          its “Anyone” link still works when it&apos;s forwarded.{" "}
                          <Cite s={[S.googleSharing, S.oneDriveShare]} />
                        </p>
                        <p>
                          <strong className="text-white">Look for:</strong> files shared outside the office. Change each one
                          to named people, or remove the link. Then change the office setting so new links start out limited.
                          Dropbox Professional, Essentials and the team plans can also put a password and an end date on a link.{" "}
                          <Cite s={S.dropboxLinks} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "You know which computers hold copies",
                    body: (
                      <>
                        <p>
                          The desktop apps can put client files on a computer&apos;s own drive. Google says its “mirror”
                          setting downloads a full copy. <Cite s={S.googleMirror} />{" "}The rule asks you to keep track of
                          the devices you use, and to encrypt stored client information on them.{" "}
                          <Cite s={G.ftcParts}>314.4(c)(2) and (3)</Cite>
                        </p>
                        <p>
                          <strong className="text-white">Look for:</strong> the storage app on home computers and phones.
                          Sign the app out first, then delete the copied folder. While Google&apos;s app is still connected,
                          a file you put in the trash there goes in the trash everywhere. <Cite s={S.googleTrash} />{" "}If the
                          computer needs its copies,{" "}
                          <TextLink href="/blog/encrypt-tax-office-computer">encrypt it</TextLink>{" "}
                          and add it to your equipment list.
                        </p>
                        <p>
                          A business account can help with this. Google lets an administrator allow the desktop app only on
                          approved devices. Dropbox lets one erase files from a lost device once it&apos;s back online.
                          Microsoft can limit computers the office doesn&apos;t manage, but that relies on a feature called
                          Conditional Access, so ask whether your plan has it.{" "}
                          <Cite s={[S.googleDesktop, S.dropboxTeam, S.oneDriveDevices]} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "You can see who did what",
                    body: (
                      <>
                        <p>
                          The rule asks you to log what authorized users do and to watch for access that shouldn&apos;t have
                          happened. <Cite s={G.ftcParts}>314.4(c)(8)</Cite>
                        </p>
                        <p>
                          <strong className="text-white">Look for:</strong> the activity page. Search for one file you shared
                          or changed yesterday and see what comes up. Then note how far back it goes.
                        </p>
                        <List
                          items={[
                            <>
                              Google keeps Drive records for six months. <Cite s={S.googleLogTime} />
                            </>,
                            <>
                              Microsoft&apos;s standard records last 180 days. <Cite s={S.microsoftLog} /> On the Business Basic, Standard and Premium plans, someone has to turn them on first. <Cite s={S.microsoftLogOn} />
                            </>,
                            <>
                              Dropbox Standard keeps them for 180 days. Its team reports show logins and sharing. Reports of files
                              added, edited, moved or deleted come only with Business Plus, Advanced and Enterprise.{" "}
                              <Cite s={[S.dropboxStandard, S.dropboxLog]} />
                            </>,
                          ]}
                        />
                      </>
                    ),
                  },
                  {
                    title: "The contract covers security, and you kept a copy",
                    body: (
                      <>
                        <p>
                          This is the service provider part of the rule. <Cite s={G.ftcParts}>314.4(f)</Cite>
                        </p>
                        <p>
                          <strong className="text-white">Look for:</strong> the plan name on your bill, then the terms for
                          that plan. Save them as a PDF with the date. Put a date on the calendar to look again.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                The IRS has its own short advice for cloud storage: “use a strong password, multi-factor authentication options
                and beware of thieves posing as providers.” It also says to encrypt backups of client data before you upload
                them. <Cite s={G.irs4557}>IRS Publication 4557, pages 7 and 15</Cite>{" "}That is IRS advice. The FTC rule asks for
                encryption but doesn&apos;t say who has to hold the key.
              </P>
            </>
          ),
        },
        {
          title: "What each company's terms say",
          body: (
            <>
              <P>We read these on December 27, 2026. Companies change their terms, so check the date on yours.</P>
              <Named
                items={[
                  {
                    name: "Google",
                    body: (
                      <>
                        <p>
                        The Workspace terms bring in a separate data addendum, last modified December 15, 2026. In it, Google
                        agrees to “implement and maintain technical, organizational, and physical measures to protect Customer
                        Data” and to tell the customer promptly about a breach of its security.{" "}
                        <Cite s={[S.googleTerms, S.googleData]} />{" "}A free Google account is under Google&apos;s general Terms of
                        Service instead. We didn&apos;t find that promise there.
                        </p>
                        <p className="mt-3">
                          Google also has a separate policy page for Drive, Docs, Sheets and Forms. It says “Do not collect
                          personal or confidential information,” and lists Social Security numbers as an example. It
                          doesn&apos;t say how that applies to an office storing its own clients&apos; files. Ask Google in writing
                          and keep the answer. <Cite s={S.googlePolicy} />{" "}The line matters most for Google Forms.{" "}
                          <TextLink href="/blog/collect-ssn-with-online-form">Collecting Social Security numbers with a form</TextLink>.
                        </p>
                      </>
                    ),
                  },
                  {
                    name: "Microsoft",
                    body: (
                      <>
                        The addendum for business products, November 2026 edition, says Microsoft will “implement and maintain
                        appropriate technical and organizational measures” to protect customer data, and will notify the
                        customer of a security incident. <Cite s={S.microsoftData} />{" "}Personal accounts are under a different
                        agreement for “consumer online products and services,” in effect since September 30, 2026. We didn&apos;t
                        find that promise in it. <Cite s={S.microsoftTerms} />
                      </>
                    ),
                  },
                  {
                    name: "Dropbox",
                    body: (
                      <>
                        <p>
                          New versions of both Dropbox agreements take effect January 1, 2027. The words we
                          quote are in the old and new versions. The Services Agreement says Dropbox will use “industry standard
                          technical and organizational Security Measures.” It applies only to customers who buy a service for
                          teams, and not to services “purchased by consumers or individuals.”{" "}
                          <Cite s={S.dropboxAgreement} />{" "}Other accounts are under the Terms of Service. We didn&apos;t
                          find that promise there. <Cite s={S.dropboxTerms} />
                        </p>
                        <p className="mt-3">
                          If you work alone, check which one you have. Dropbox now sells its Standard team plan with no minimum
                          number of users. The older version, Standard Classic, needs three.{" "}
                          <Cite s={S.dropboxStandard} />
                        </p>
                      </>
                    ),
                  },
                  {
                    name: "Apple iCloud",
                    body: (
                      <>
                        Apple says iCloud data is encrypted on the way and in storage. <Cite s={S.appleCloud} />{" "}An
                        ordinary iCloud account belongs to one person, so treat it as a personal account. Check whether an
                        office iPhone or Mac is copying client files or photos of tax forms there.{" "}
                        <TextLink href="/blog/client-texted-photo-of-w2">Where a texted photo ends up</TextLink>.
                      </>
                    ),
                  },
                ]}
              />
              <P>
                A good contract doesn&apos;t fix an open link, so do all six checks whichever company you use.
              </P>
            </>
          ),
        },
        {
          title: "How to move files out of a personal account",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Set up the business account first",
                    body: <p>Go through the six checks before any client file goes in. Tell everyone to stop adding to the old account.</p>,
                  },
                  {
                    title: "List what was shared from the old account",
                    body: (
                      <p>
                        Write down each outside link and who had it, then turn it off. If a stranger may have opened client
                        information, stop and read{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell about a data breach</TextLink>{" "}
                        before you delete anything.
                      </p>
                    ),
                  },
                  {
                    title: "Copy the files, then check them",
                    body: (
                      <p>
                        Use an encrypted office computer. Compare the number of files in the old and new folders, and open a few
                        from each year.
                      </p>
                    ),
                  },
                  {
                    title: "Clear the copies on computers and phones",
                    body: (
                      <p>
                        After you&apos;ve checked the new copies, sign the old account out of each device. Then delete the folder it
                        left behind, along with any downloads.
                      </p>
                    ),
                  },
                  {
                    title: "Delete the old files, then empty the trash",
                    body: (
                      <>
                        <p>
                          Be sure you aren&apos;t deleting the only copy of something you{" "}
                          <TextLink href="/blog/how-long-tax-preparers-keep-client-files">still have to keep</TextLink>.
                        </p>
                        <p>
                          Deleted files stay around for a while. Google clears its trash after 30 days unless you empty it
                          sooner. A personal OneDrive lets you restore files for 30 days. Dropbox Basic, Plus and Family also
                          allow 30 days, and Dropbox says final deletion can take 90 days more.{" "}
                          <Cite s={[S.googleTrash, S.oneDriveDeleted, S.dropboxDeleted]} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Write down the date",
                    body: <p>Note what moved, who moved it and when the old account was cleared. Keep that with your plan.</p>,
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "A filled-in provider record, and words for your plan",
          body: (
            <>
              <P>
                Your written security plan, often called a WISP, should say where client files are kept.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>. The office, people and
                dates in this record are made up, and the product is only an example. Replace everything in brackets with your
                own answers.
              </P>
              <CopyText title="Provider record" text={VENDOR_ENTRY} />
              <P>
                The record lists an open problem on purpose. Writing down a gap, a name and a date is more useful than leaving
                it out.
              </P>
              <H>The paragraph for your plan</H>
              <P>Use only the sentences that are true in your office, or make them true first.</P>
              <CopyText title="Cloud storage paragraph" text={PLAN_NOTE} />
            </>
          ),
        },
        {
          title: "What isn't settled",
          body: (
            <>
              <P>
                The FTC rule doesn&apos;t say whether a storage company&apos;s standard online terms are enough of a contract. A
                small office usually can&apos;t change them. Our suggestion is to use the business terms, save them, and write
                down why you chose that company.
              </P>
              <P>
                A separate federal tax privacy rule limits when a preparer may disclose client tax information, and it&apos;s
                stricter when the information leaves the United States. We found nothing in it that names cloud storage.{" "}
                <Cite s={G.taxExceptions} />{" "}Ask an attorney if your provider stores files abroad, or if anyone outside the
                country can open them.
              </P>
            </>
          ),
        },
        {
          title: "If you're a taxpayer reading this",
          body: (
            <P>
              This rule is for businesses, so it doesn&apos;t cover how you store your own tax papers. Turn on the second step,
              and don&apos;t share tax papers with a link that opens for anyone. If your preparer asks for files through a shared
              folder, ask who else can open it.
            </P>
          ),
        },
      ]}
    />
  );
}

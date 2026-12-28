import { TextLink } from "@/components/compliance";
import { cfr, type Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "does-tax-software-cover-your-wisp";
export const metadata = guideMetadata(SLUG);

const INTUIT = "https://accountants.intuit.com/support/en-us/help-article";
const S = {
  definitions: { label: "16 CFR 314.2", href: cfr(16, "314.2") },
  drakeLicense: {
    label: "Drake's 2026 software license",
    href: "https://www.drakesoftware.com/sharedassets/policy/drakesoftwarelicenseagreement.pdf",
  },
  drakeMfaSetup: { label: "Drake's setup steps", href: "https://kb.drakesoftware.com/kb/Drake-Tax/15895.htm" },
  drakeBackup: { label: "Drake on automatic backups", href: "https://kb.drakesoftware.com/kb/Drake-Tax/14306.htm" },
  drakeRights: { label: "Drake on user rights", href: "https://kb.drakesoftware.com/kb/Drake-Tax/10468.htm" },
  drakeTips: { label: "Drake on protecting taxpayer information", href: "https://kb.drakesoftware.com/kb/Drake-Tax/17086.htm" },
  drakeOnline: { label: "Drake Tax Online", href: "https://www.drakesoftware.com/products/drake-tax-online/" },
  intuitWisp: { label: "Intuit's WISP help page", href: `${INTUIT}/data-security/common-questions-wisp/L3DKxCYdy_US_en_US` },
  intuitMfa: {
    label: "Intuit on the second login step",
    href: `${INTUIT}/account-management/safeguarding-online-account-two-factor/L3IentZSm_US_en_US`,
  },
  proseriesBackup: {
    label: "Intuit on ProSeries backups",
    href: `${INTUIT}/back-data/copy-back-client-files-using-proseries/L5Gr8VDZ6_US_en_US`,
  },
  lacerteFiles: {
    label: "Intuit on where Lacerte keeps its files",
    href: `${INTUIT}/file-management/understanding-lacerte-data-file-structure/L0o9T6jSz_US_en_US`,
  },
  proconnect: { label: "Intuit's ProConnect Tax questions", href: "https://accountants.intuit.com/tax-software/tax-online/faqs/" },
  hosting: { label: "Intuit's hosting questions", href: "https://accountants.intuit.com/desktop-hosting/faqs/" },
} as const satisfies Record<string, Source>;

const rule = (part: string, name: string) => (
  <>
    {name} <span className="text-sm font-normal"><Src s={G.ftcParts}>{part}</Src></span>
  </>
);

const QUESTIONS = `Hello,

I use [product and version] in my tax office. I'm updating my written security plan and need six answers for my records. A link to a page that answers them is fine.

1. Which client information do you receive or store on your own systems, and which stays only on my computers? Please include returns I e-file, backups and support uploads.
2. Is client information encrypted when it is sent to you, when it is stored with you, and in the files your program keeps on my computers?
3. Is a second login step on for every user each time they sign in? Can I see who has it turned off?
4. Where in my contract or your terms do you promise to protect client information?
5. If someone gets into your systems, how will you tell me, and how soon? If someone gets into mine, who do I contact at your company, and by when?
6. What do you back up, how long do you keep it, and how do I get my files out if I stop using the product?

Please reply in writing, with the date.

[Name]
[Office]`;

const FILLED = `MADE-UP EXAMPLE. Replace every line with your own facts.

Vendor: Mapleleaf Tax Software (made up)
Product: Mapleleaf Tax Desktop, 3 users
What it's for: Preparing and e-filing returns
Client information it touches: Names, Social Security numbers, income, bank details, dependents
Where that information sits: On the front office computer. E-filed returns also pass through the company's servers. The nightly backup goes to our encrypted drive.

What the company says it does: Encrypts returns when they are e-filed and while they sit on its servers. Source: its security page, saved as a PDF on December 14, 2026.
Its promise to protect client information: Section 9 of the 2026 license. Copy saved in the Vendors folder.
What it leaves to us: Backups, computer encryption, user logins and removing people who leave. Section 4 of the license.

Second login step: On for Ana, Ben and Priya. Checked on screen December 14, 2026.
Who can change security settings: Ana only
If something goes wrong: Call the company's fraud line the same day. The number is on our breach call sheet.
Not answered yet: Whether the program encrypts the files it keeps on our computer. Asked by email December 14, 2026. Until we know, we rely on the computer's own encryption. Checked on December 14, 2026: it is on.

Checked by: Ana, the person in charge of this plan
Decision: Keep using it
Look again: October 2027, or sooner if we change versions, the terms change or the company reports a breach`;

const BLANK = `Vendor: [company]
Product: [name, desktop or online, number of users]
What it's for: [what you use it for]
Client information it touches: [list]
Where that information sits: [your computers, the company's servers, backups]

What the company says it does: [short note, with the page or document and the date you saved it]
Its promise to protect client information: [document and section, or "not found yet"]
What it leaves to us: [backups, logins, computers, with the document and section]

Second login step: [who has it on, and the date you checked]
Who can change security settings: [name]
If something goes wrong: [who calls, which number, any deadline in the contract]
Not answered yet: [question, date asked, what you do until then]

Checked by: [name]
Decision: [keep, keep for now, or replace]
Look again: [month and year]`;

const REPLACEMENT = `We share client information with our tax software company, [name], and any company that transmits our returns. We treat them as service providers. We read their security information and contract terms, note where they promise to protect client information, and keep a dated copy. We look again [once a year] and when the product or terms change. Our notes, including anything we could not confirm, are in the vendor list.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      read="December 27, 2026"
      answer={
        <>
          No. Your tax software can take care of some security inside the program and on the company&apos;s own servers. Your
          plan has to cover your whole office: people, computers, email, paper, and the software company itself.
        </>
      }
      lead={
        <>
          For small tax offices that use Drake, ProSeries, Lacerte, ProConnect or something like them, and are working on{" "}
          <TextLink href="/blog/what-is-a-wisp">a written security plan, or WISP</TextLink>.
        </>
      }
      sources={[
        S.definitions, G.ftcWritten, G.ftcParts, G.ftcExempt, G.ftcRulemaking, G.irsTemplate, G.irs1345, G.irs3112, G.irs4557,
        S.drakeLicense, S.drakeMfaSetup, S.drakeBackup, S.drakeRights, S.drakeTips, S.drakeOnline,
        S.intuitWisp, S.intuitMfa, S.proseriesBackup, S.lacerteFiles, S.proconnect, S.hosting,
      ]}
      related={[
        "mfa-for-tax-preparers-which-logins",
        "how-to-fill-in-the-irs-security-plan-template",
        "wisp-example-one-person-tax-office",
      ]}
      next={{ title: "See what your software leaves for you to do" }}
      sections={[
        {
          title: "Who does what: 12 parts of the rule",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers offices that prepare tax returns for pay. <Cite s={S.definitions}>314.2(h)</Cite> It asks for a written program with “administrative, technical, and physical safeguards.”{" "}
                <Cite s={G.ftcWritten} />{" "}In plain words, that means how you run the office, how the computers are set up, and
                how the rooms and paper are protected. A tax program can only reach part of that.
              </P>
              <P>
                In the second column, “may” means some products do it. Check yours before you write it down. The last column is our suggestion for what to keep. The rule doesn&apos;t list those papers.
              </P>
              <Table
                caption="What tax software may do and what the office still has to do, for 12 parts of the FTC rule"
                head={["Part of the rule", "Software may", "You still have to", "Save this"]}
                body={[
                  [rule("(a)", "Someone in charge"), "Remind you, but it can't fill the job", "Name the person who runs the plan", "A dated page with the name"],
                  [
                    rule("(b)", "Thinking through risks"),
                    "Publish safety tips",
                    "Look at the whole office, including email, paper and people",
                    "A dated note of what you looked at",
                  ],
                  [
                    rule("(c)(1)", "Who can see what"),
                    "Give each person a login and limit what they open",
                    "Choose the limits, end shared logins, remove people who leave, lock the cabinets",
                    "A list of who has access",
                  ],
                  [
                    rule("(c)(2)", "Knowing what you have"),
                    "List the clients inside the program",
                    "List every computer, phone, drive, account and paper file",
                    "The list, with a date",
                  ],
                  [
                    rule("(c)(3)", "Encryption"),
                    "Encrypt returns as they're sent, and on its own servers",
                    "Encrypt the computers, phones and backup drives that hold client information, and stop sending returns by plain email",
                    "A list of devices with encryption on",
                  ],
                  [
                    rule("(c)(5)", "A second login step"),
                    "Ask for a code when you open the program",
                    "Keep it on for everyone. Add it to email, storage, remote access and your other logins",
                    "A list of logins and people",
                  ],
                  [
                    rule("(c)(6)", "Getting rid of old files"),
                    "Let you delete a client",
                    "Decide how long you keep things. Clear saved PDFs, scans, old backups and paper too",
                    "Your schedule and a disposal log",
                  ],
                  [
                    rule("(c)(7), (g)", "Handling changes"),
                    "Update itself",
                    "Decide who approves a new program or device, and update the plan when the office changes",
                    "A short log of changes",
                  ],
                  [
                    rule("(c)(8), (d)(1)", "Watching and checking"),
                    "Record who signed in",
                    "Look at those records, and at the ones for email. Test that your protections work",
                    "Dates checked and what you found",
                  ],
                  [
                    rule("(e)", "Training"),
                    "Offer lessons or videos",
                    "Train each person on your office's own rules, including seasonal help",
                    "Topics, dates and names",
                  ],
                  [
                    rule("(c)(4), (f)", "Outside companies and apps"),
                    "Post its terms and security details",
                    "Read and save them. Do the same for email, portal, storage and IT help",
                    "A vendor entry for each",
                  ],
                  [
                    rule("(j)", "Telling the FTC after a breach"),
                    "Lock your account or help you look into it",
                    "Send the FTC notice if a breach involves 500 or more people. Other laws have their own notices, so list those too",
                    "A call sheet with deadlines",
                  ],
                ]}
              />
              <P>
                The letters are paragraphs of 16 CFR 314.4. We left out four parts that don&apos;t apply if you hold information
                on fewer than 5,000 consumers. <Cite s={G.ftcExempt} />{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">How to count, and what you can skip</TextLink>.
                For the row on watching and checking, see{" "}
                <TextLink href="/blog/who-opened-client-return-activity-log">what each tax program records about a return</TextLink>.
              </P>
              <P>
                A sales page may say a product meets IRS or federal security rules. Read that as a statement about the product.
                It can&apos;t speak for your email, your laptop or the box of files in the back room.
              </P>
            </>
          ),
        },
        {
          title: "Desktop or online: what changes",
          body: (
            <>
              <P>Start your plan by writing down where the client files really are. The answer moves some jobs from you to the company.</P>
              <Table
                caption="What changes between desktop and online tax software"
                head={["", "Desktop program", "Online program"]}
                body={[
                  [
                    "Where the files are",
                    "On your computer or office server",
                    "On the company's servers, plus anything you download, print or scan",
                  ],
                  [
                    "Protecting that machine",
                    "Yours: encryption, updates, antivirus and a locked room",
                    "The company looks after its servers. You look after each computer that signs in",
                  ],
                  [
                    "Biggest thing to get right",
                    "A lost or broken into computer can hold every return",
                    "A stolen login can open every return from anywhere",
                  ],
                  [
                    "Backups",
                    "Yours to set up and test",
                    "Ask what's kept and for how long. Keep your own copy of finished returns",
                  ],
                  [
                    "If you stop paying",
                    "The files are still on your computer. Ask if you can still open them",
                    "You may lose access. Download your files before the end date",
                  ],
                ]}
              />
              <P>
                Before you cancel or switch, read{" "}
                <TextLink href="/blog/old-returns-after-you-stop-paying-tax-software">whether you can still open old returns</TextLink>.
              </P>
              <H>If a desktop program is hosted for you</H>
              <P>
                Some offices run a desktop program on another company&apos;s servers. That company belongs on your vendor list as
                well. Hosting still leaves you some jobs. Intuit&apos;s page on hosted Lacerte and ProSeries, for example, says
                backups run nightly and are kept for 90 days. It also says “Customers are responsible for verifying the
                integrity of hosted data at least every 90 days.” <Cite s={S.hosting} />
              </P>
              <P>
                Backups aren&apos;t named in the FTC rule. They&apos;re IRS advice, and good advice: Publication 4557 says to
                encrypt them and consider making one monthly, or more often in filing season. <Cite s={G.irs4557} />{" "}
                <TextLink href="/blog/how-to-back-up-your-small-business-data">How to back up your files and test it</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What Drake and Intuit say about their products",
          body: (
            <>
              <P>
                This is what each maker&apos;s own pages said on December 27, 2026. We haven&apos;t tested the products. Settings
                differ by version and year, so look at your own screen before you copy anything into a plan.
              </P>
              <Named
                items={[
                  {
                    name: "Drake Tax on your computer",
                    body: (
                      <>
                        The second login step has been on by default for preparers since Drake Tax 2021. The main admin can turn it
                        off, so check. <Cite s={S.drakeMfaSetup} /> You can limit which menus each person uses.{" "}
                        <Cite s={S.drakeRights} />{" "}Automatic backups are a setting you turn on, and they only run on the computer
                        where you turned them on, while someone is logged in. <Cite s={S.drakeBackup} />
                      </>
                    ),
                  },
                  {
                    name: "Drake Tax Online",
                    body: (
                      <>
                        Drake says it uses “128-bit encryption to protect data both in transit and at rest,” a second login step,
                        and servers in the U.S. An admin can limit what each user does. The page also says there are no backups to manage. <Cite s={S.drakeOnline} /> But the license makes you responsible for backing up and keeping your data, so save your own copies. <Cite s={S.drakeLicense}>section 4(g)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "ProSeries",
                    body: (
                      <>
                        Client files sit in folders on your computer or network, and Intuit lists which ones to back up. It says
                        “ProSeries doesn&apos;t offer a cloud backup service for desktop users.” <Cite s={S.proseriesBackup} />
                      </>
                    ),
                  },
                  {
                    name: "Lacerte",
                    body: (
                      <>
                        Client files sit in a data folder. Press F10 in the program to see which drive and folder.{" "}
                        <Cite s={S.lacerteFiles} />
                      </>
                    ),
                  },
                  {
                    name: "Signing in to ProSeries and Lacerte",
                    body: (
                      <>
                        Intuit says everyone is asked for a code on a new computer, and from time to time after that. Being asked
                        at every sign-in is a separate setting. Each person turns it on in their own Intuit account. <Cite s={S.intuitMfa} />{" "}Some dates on that page are old, so go by what your own screen shows.
                      </>
                    ),
                  },
                  {
                    name: "ProConnect Tax",
                    body: (
                      <>
                        Files are stored on Intuit&apos;s servers, and Intuit says it encrypts them there. It doesn&apos;t promise
                        to keep client records forever, and closing your account ends your access. It suggests saving your files
                        to your own computer regularly. <Cite s={S.proconnect} />{" "}Those saved copies are then yours to protect.
                      </>
                    ),
                  },
                ]}
              />
              <P>
                Using something else? Look for a page called “security” or “trust” on the maker&apos;s site. If you can&apos;t
                find one, send the six questions further down.
              </P>
              <P>
                The program&apos;s login is only one of the logins the rule covers.{" "}
                <TextLink href="/blog/mfa-for-tax-preparers-which-logins">Which logins need a second step</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Your license may hand jobs back to you",
          body: (
            <>
              <P>
                Your software license says which security jobs the company expects you to do. Read it once with a pen.
                Here are parts of Drake&apos;s 2026 license, as an example. The lines without quotation marks are our plain-words reading.
              </P>
              <List
                items={[
                  <>
                    “Licensee shall implement reasonable and appropriate safeguards to protect Taxpayer Data against unauthorized
                    access.” The licensee is you. (Section 7(g))
                  </>,
                  <>
                    “Licensee is solely responsible for the backup and retention of all data, including all Taxpayer Data.”
                    (Section 4(g))
                  </>,
                  <>
                    You must promptly tell Drake about a break-in that may affect the software, and about lost or stolen passwords. After a break-in at your office, Drake may suspend or end your license without notice. It may ask for a written statement that the cause is fixed before turning it back on. (Sections 4(f) and 4(l))
                  </>,
                  <>
                    You have two business days to tell Drake, in writing, if something you promised in section 7 stops being true. Keeping
                    safeguards in place is one of those promises. (Sections 7(i) and 26)
                  </>,
                  <>
                    If you don&apos;t renew the online version, Drake may end your access right away and doesn&apos;t have to keep
                    your data. (Section 11(g))
                  </>,
                ]}
              />
              <P>
                <Src s={S.drakeLicense}>Read the whole license</Src>, last updated September 8, 2026. If you use another product,
                read its license for the year you&apos;re using. We didn&apos;t review the others for this guide.
              </P>
              <P>
                Two things to do with this. Put your software company on your{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">breach call sheet</TextLink>, with any deadline from the
                license. Drake posts a fraud number, (866) 369-9308. <Cite s={S.drakeTips} />{" "}Then plan for a few days without the
                software in filing season, in case your account is locked while you sort out a problem.
              </P>
            </>
          ),
        },
        {
          title: "The software company is a vendor too",
          body: (
            <>
              <P>
                The FTC rule has a job for you with every “service provider.” That&apos;s any company that “receives, maintains,
                processes, or otherwise is permitted access to customer information” while working for you.{" "}
                <Cite s={S.definitions}>314.2(r)</Cite> You have to take reasonable steps to choose ones that can protect the information, require that protection in the contract, and check on them periodically. <Cite s={G.ftcParts}>314.4(f)</Cite>
              </P>
              <H>Why so many plans leave it out</H>
              <P>
                The free IRS sample plan sets a security standard for outside companies, then says “The exceptions are tax software vendors and e-Filing transmitters,” along with state and federal tax authorities. <Cite s={G.irsTemplate}>page 10</Cite> Intuit&apos;s help page{" "}
                <Src s={S.intuitWisp}>repeats that line</Src>, so you may have seen it there. The FTC rule has no exception for software companies. </P>
              <P>
                The sample&apos;s reason is that these companies follow stricter rules, in IRS Publication 1345. Some of them do
                have extra duties. A company that transmits returns must “Ensure the security of all transmitted data.” But the
                first five of that publication&apos;s six security standards are for “Online Providers.”{" "}
                <Cite s={G.irs1345}>pages 4 and 24</Cite>{" "}The IRS uses that name for companies whose software lets taxpayers
                prepare their own returns. <Cite s={G.irs3112} />{" "}So don&apos;t assume those five cover the program you use.
              </P>
              <P>If your plan started from the IRS sample, take tax software and e-file companies out of that sentence. Then add this, once you&apos;ve done what it says:</P>
              <CopyText title="Vendor wording for your plan" text={REPLACEMENT} />
            </>
          ),
        },
        {
          title: "How to check a company that won't change its contract",
          body: (
            <>
              <P>
                A large software company probably won&apos;t rewrite its terms for a three-person office. When the FTC updated the rule in 2021, it wrote that firms “may have limited bargaining power in obtaining services from large service providers,” and that a hands-on
                check of their systems may not be possible. For large providers, it said, this oversight “may consist of
                reviewing public reports of insecure practices, changes in the services provided, or security failures in the
                services provided.” <Cite s={G.ftcRulemaking} />
              </P>
              <P>
                That&apos;s something you can do from your desk. Our estimate is about an hour for all the companies a one-person office
                uses.
              </P>
              <Numbered
                items={[
                  {
                    title: "Save what the company says",
                    body: <p>Find its security page, license, terms and privacy notice. Save each as a PDF with today&apos;s date in the file name.</p>,
                  },
                  {
                    title: "Find the promise, and find your jobs",
                    body: (
                      <p>
                        Search the license for “security,” “safeguards,” “backup” and “responsible.” Note the section where the
                        company promises to protect client information. Then note each job it gives you. If the company stores client files, also note where it says they&apos;re encrypted. The FTC&apos;s 2021 explanation says you must require that and check it periodically. <Cite s={G.ftcRulemaking}>note 172</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Search the news",
                    body: <p>Look up the company&apos;s name with “data breach.” Write down what you found, even if it was nothing.</p>,
                  },
                  {
                    title: "Check your own settings",
                    body: <p>Open the user list. Remove anyone who has left, and see that the second login step is on for everyone else.</p>,
                  },
                  {
                    title: "Ask about the gaps",
                    body: <p>Send the questions below. If no answer comes, keep the email you sent. It shows you asked.</p>,
                  },
                  {
                    title: "Write the entry and pick a date to look again",
                    body: (
                      <p>
                        The rule says “periodically” and gives no number. Once a year is our suggestion. We like October, because it leaves time to read the new license before filing season.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                A security badge from an outside reviewer helps, but the FTC chose not to let one settle the matter alone. It
                said a badge like that may be a “significant part” of your check. <Cite s={G.ftcRulemaking} />
              </P>
            </>
          ),
        },
        {
          title: "Six questions to send the software company",
          body: (
            <>
              <P>
                Send this to support or your sales contact. Don&apos;t attach a return or mention a client. For your other
                companies, <TextLink href="/tools/vendor-security-letter">this free tool writes the letter</TextLink>.
              </P>
              <CopyText title="Email to your tax software company" text={QUESTIONS} />
              <H>What a useful answer looks like</H>
              <List
                items={[
                  "It names your product and version. Answers about the online version don't tell you about the desktop one.",
                  "It says where files are encrypted: while being sent, on the company's servers, and on your computer. Those are three answers.",
                  "It points to a section of the contract. A sales page can change any day.",
                  "It gives a phone number or address for security problems.",
                ]}
              />
              <P>If an answer is vague, write “not answered” in your vendor entry, and what you do in the meantime.</P>
            </>
          ),
        },
        {
          title: "A filled-in vendor entry",
          body: (
            <>
              <Example title="A made-up office with a made-up product">
                <P>
                  Ana runs a tax office with two helpers, Ben and Priya. They use a desktop program on one shared office computer
                  and two laptops connected to it. The office, the people and Mapleleaf Tax Software are all made up. So are the
                  section numbers.
                </P>
                <P>
                  Notice the line for what isn&apos;t answered yet. Ana wrote down the gap, when she asked, and what protects the
                  files until she hears back.
                </P>
              </Example>
              <CopyText title="Filled-in vendor entry (made up)" text={FILLED} />
              <P>Here is the same entry with blanks. Use one for each company that handles client information.</P>
              <CopyText title="Blank vendor entry" text={BLANK} />
              <P>
                Do the tax software first, then email, client portal, cloud storage, backup and IT help. To see where the vendor
                list fits, look at the{" "}
                <TextLink href="/blog/wisp-example-one-person-tax-office">filled-in plan for a one-person office</TextLink>.
                If you have clients with crypto, there&apos;s a{" "}
                <TextLink href="/blog/crypto-client-exchange-login#vendor-entry-for-the-crypto-software">
                  vendor entry for crypto tax software
                </TextLink>{" "}
                too.
              </P>
            </>
          ),
        },
        {
          title: "What isn't settled",
          body: (
            <>
              <P>
                <strong className="text-white">A program that never sends the company anything.</strong>{" "}The rule doesn&apos;t name
                tax software companies. If yours receives your e-filed returns, backups or support files, it fits the words
                “receives” and “maintains.” If everything stays on your computer, the rule doesn&apos;t say whether the maker is
                still a service provider. You have a job either way: a separate line asks for a way to check the security of
                outside programs you use for client information. <Cite s={G.ftcParts}>314.4(c)(4)</Cite>{" "}One vendor entry can
                serve both.
              </P>
              <P>
                <strong className="text-white">A contract with no security promise.</strong>{" "}The FTC accepts that you may not be
                able to inspect a large company. The rule still says to require safeguards by contract, and it doesn&apos;t say what a small office should do when the company won&apos;t add that. The FTC&apos;s 2021 explanation speaks to one case. If a company that stores client information can&apos;t meet the encryption and contract requirements, the person in charge of your plan must work out other protections with the company or “cease doing business” with it. <Cite s={G.ftcRulemaking}>note 172</Cite>{" "}Write down what you found and what you asked for. Then ask an attorney what to do about that company.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

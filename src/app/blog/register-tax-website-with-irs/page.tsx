import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "register-tax-website-with-irs";
export const metadata = guideMetadata(SLUG);

const S = {
  websiteFaq: {
    label: "the IRS website questions page",
    href: "https://www.irs.gov/e-file-providers/faqs-for-authorized-e-file-providers-with-websites",
  },
  urlSteps: {
    label: "the IRS steps for submitting a website",
    href: "https://www.irs.gov/e-file-providers/instructions-for-submitting-a-website-uniform-resource-locator-url",
  },
  octoberReminder: {
    label: "the IRS reminder of October 1, 2026",
    href: "https://content.govdelivery.com/accounts/USIRS/bulletins/42ce2f7",
  },
  reviewReminder: {
    label: "the IRS reminder of February 20, 2025",
    href: "https://content.govdelivery.com/accounts/USIRS/bulletins/3d348f0",
  },
} as const satisfies Record<string, Source>;

const IRS_MESSAGE = `To: safeguard.data.tp@irs.gov
Subject: Does an ERO register a rented client portal under URL Collection?

Hello,

We are an Electronic Return Originator. We prepare federal returns and e-file them for our clients.

Clients send us tax documents through a portal run by [portal company]. The sign-in page our clients use is [web address]. That address belongs to [the portal company / our firm].

Clients reach it from [a link on our website, web address / a link we email them / both].

Clients use the portal to [upload documents / type answers to tax questions / sign forms]. They can't prepare or file a return there themselves. We download what they send, prepare the return in our tax software and e-file it.

Publication 3112 says to register websites from which we collect taxpayer information "either directly or through third parties." Your website FAQ says a firm that only links to another company's site doesn't register, but its example is a site where taxpayers prepare their own returns.

1. Do we need to register the portal's web address on our e-file application?
2. If so, which address do we enter: the portal's sign-in page, our own website, or both?
3. If we don't own the portal, how should we answer the "own or operate web site(s)" question under Firm Information?

Please reply in writing so we can keep the answer with our security plan.

[Name], [Principal or Responsible Official]
[Firm name]
[Phone]`;

const PLAN_LINES = `Websites that collect client information

Web address: [address]
What clients can do there: [type answers, upload documents, or read only]
Who runs it: [us, or company name]
Registered with the IRS: [yes, on date / no, because reason / asked the IRS on date, waiting]

[Repeat those four lines for each website.]

If a new website will collect client tax information and has to be registered, [name] registers it in e-Services before it goes online. If a registered address changes or closes, [name] updates e-Services within three business days.

Once a [month / quarter], we check this list against the URL Collections page in e-Services and save a copy of that page with this plan.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Yes, if you e-file for clients and they type or upload tax information on your own website. No, if your site only
          describes your firm or clients only email you. If you link to a portal another company runs, the IRS pages
          don&apos;t clearly settle it, so ask.
        </>
      }
      lead={
        <>
          For small tax offices that e-file for clients and have a website, an online form or a client portal. Find your setup
          in the table, then use the steps or the message to the IRS.
        </>
      }
      sources={[
        S.websiteFaq,
        G.irs3112,
        S.urlSteps,
        S.octoberReminder,
        S.reviewReminder,
        G.irs1345,
        G.ftcParts,
      ]}
      read="December 27, 2026"
      related={[
        "collect-ssn-with-online-form",
        "can-clients-email-tax-documents",
        "irs-visit-tax-office-security-plan",
        "efin-when-your-firm-moves-or-changes",
      ]}
      next={{ title: "See what else your office has to cover" }}
      sections={[
        {
          title: "Find your kind of website",
          body: (
            <>
              <P>
                The rule is for authorized IRS e-file providers, meaning firms the IRS has approved to e-file. They must
                register “all websites that collect taxpayer information, either directly or through third parties,” when the
                site is used for federal returns that are e-filed. <Cite s={G.irs3112}>Publication 3112, page 14</Cite>
              </P>
              <P>
                The IRS counts anything “obtained or used in the preparation of a tax return” as tax return information. Its
                examples include names, addresses, birth dates, Social Security numbers and income statements.{" "}
                <Cite s={S.websiteFaq} />
              </P>
              <Table
                caption="Which tax office websites to register with the IRS"
                head={["Your setup", "Register it?", "Why"]}
                body={[
                  [
                    "A site that only describes your firm",
                    "No",
                    <>
                      The IRS says the rule doesn&apos;t apply to a site that is only for information or marketing and
                      can&apos;t collect tax return information. <Cite s={S.websiteFaq} />
                    </>,
                  ],
                  [
                    "Clients only email you",
                    "No",
                    <>
                      The IRS leaves email out of this rule. <Cite s={S.websiteFaq} />{" "}
                      Email has its own risks. See{" "}
                      <TextLink href="/blog/can-clients-email-tax-documents">whether clients can email tax documents</TextLink>.
                    </>,
                  ],
                  [
                    "A contact form for name, phone and a message",
                    "Probably not",
                    "This is our reading. The IRS page doesn't mention contact forms. Used only to book a call, a form is close to a marketing site. If it asks tax questions, accepts files, or feeds details into returns, treat it like the next row.",
                  ],
                  [
                    "A tax organizer or intake form clients fill in on your site",
                    "Yes",
                    <>
                      The IRS gives almost this example. Clients type tax information into a “notebook” on the firm&apos;s site,
                      and the firm downloads it and prepares the return. Its answer is yes. <Cite s={S.websiteFaq} />
                    </>,
                  ],
                  [
                    "A link to a portal at another company's address",
                    <strong key="ask" className="text-white">Unclear. Ask the IRS</strong>,
                    "The IRS pages point in different directions. The next section explains.",
                  ],
                  [
                    "A portal at your own web address, such as clients.yourfirm.com",
                    "Yes, as we read it",
                    <>
                      Clients give you tax documents at your address, and you use them to e-file. The IRS doesn&apos;t name
                      upload portals, but its wording covers websites that collect information “directly or through third
                      parties.” <Cite s={G.irs3112} />
                    </>,
                  ],
                ]}
              />
              <P>
                If you have more than one setup, check each one. An office can have a plain website that doesn&apos;t need
                registering and an organizer that does. If you&apos;re still planning the plain one, see{" "}
                <TextLink href="/blog/how-much-does-a-website-cost-for-a-small-business">what a small office website costs</TextLink>.
              </P>
              <P>
                Some firms also offer a “Start Now” link where taxpayers prepare their own return in another company&apos;s
                software. In the IRS examples, the software company does the registering. <Cite s={S.websiteFaq} />
              </P>
            </>
          ),
        },
        {
          title: "Why a rented portal is unclear",
          body: (
            <>
              <P>Say your website has a “Client login” button. It opens a portal run by your software company, at that company&apos;s address.</P>
              <List
                items={[
                  <>
                    <strong className="text-white">A reason to think no.</strong>{" "}
                    The IRS says a firm that “only has a link” to another company&apos;s website doesn&apos;t register. But in that
                    example, taxpayers go to the other site to start preparing their own return. Your clients are sending
                    documents to you. <Cite s={S.websiteFaq}>Scenario 1</Cite>
                  </>,
                  <>
                    <strong className="text-white">Another reason to think no.</strong>{" "}
                    The October 2026 reminder speaks to a provider “who owns or operates” a website. You may do neither with a
                    rented portal. <Cite s={S.octoberReminder} />
                  </>,
                  <>
                    <strong className="text-white">A reason to think yes.</strong>{" "}
                    Publication 3112 asks for the addresses of “all websites from which the Provider collects information from
                    taxpayers, either directly or through third parties.” A portal company could be that third party.{" "}
                    <Cite s={G.irs3112}>Page 14</Cite>
                  </>,
                ]}
              />
              <P>
                None of these pages mentions a portal used only to upload documents. Your portal company can tell you who owns the
                address and whether it has registered it. It can&apos;t decide what the IRS wants from your firm.
              </P>
            </>
          ),
        },
        {
          title: "A message to send the IRS",
          body: (
            <>
              <P>
                The IRS takes questions about this rule at the mailbox linked from the bottom of{" "}
                <Src s={S.websiteFaq} />. The address there is safeguard.data.tp@irs.gov. Fill in the brackets, and leave out
                client names, client documents, your EFIN and any passwords.
              </P>
              <CopyText title="Question for the IRS" text={IRS_MESSAGE} />
              <P>
                Save your message, the full reply, the date and the sender&apos;s address with your security plan. If the reply
                says to register, do it that day and save proof of that too.
              </P>
              <P>
                The IRS page doesn&apos;t say how long a reply takes. If you hear nothing in two weeks, we suggest calling the IRS e-help Desk at
                866-255-0654. Write down the date, who you spoke with and what they said. If you still have no clear answer, ask an
                attorney. <Cite s={G.irs3112}>The phone number is in Publication 3112</Cite>
              </P>
            </>
          ),
        },
        {
          title: "How to register in e-Services",
          body: (
            <>
              <P>
                e-Services is the IRS site where you manage your e-file application. You need your EFIN, the number the IRS gave
                your firm for e-filing. You don&apos;t need a separate “online” EFIN. <Cite s={S.websiteFaq} />
              </P>
              <Numbered
                items={[
                  {
                    title: "Have the right person sign in",
                    body: (
                      <p>
                        The IRS page says only a Principal or Responsible Official named on the e-file application can submit
                        this. In a one-person office, that is normally the owner. <Cite s={S.websiteFaq} />{" "}
                        Publication 3112 also lets some other people with the right access change an application. Having the
                        owner do it fits both. <Cite s={G.irs3112}>Page 12</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "List the exact web addresses",
                    body: (
                      <p>
                        Write down the main address of each site and the address of the page where clients sign in, type or
                        upload. The IRS example of a web address is a main one, www.irs.gov. It doesn&apos;t say whether to list
                        single pages too. If your form is on its own page, ask the e-help Desk which to enter.{" "}
                        <Cite s={S.websiteFaq} />
                      </p>
                    ),
                  },
                  {
                    title: "Open your e-file application and choose Firm Information",
                    body: (
                      <p>
                        Answer yes to “Do you own or operate web site(s) through which taxpayer information is collected,
                        transmitted, stored or processed?” Then save. You do this step only once.{" "}
                        <Cite s={[S.websiteFaq, S.urlSteps]} />
                      </p>
                    ),
                  },
                  {
                    title: "Choose URL Collections, then Add URL",
                    body: (
                      <p>
                        URL means web address. Enter the address and save. If you don&apos;t see URL Collections, go back and check
                        that your yes answer was saved. <Cite s={[S.urlSteps, G.irs3112]} />
                      </p>
                    ),
                  },
                  {
                    title: "Check the application status, then save proof",
                    body: (
                      <p>
                        Look at the upper right corner of the summary page. If it says “Resubmission Required,” the application
                        must be signed and sent again. Then print or save the page that shows your address.{" "}
                        <Cite s={S.reviewReminder} />
                      </p>
                    ),
                  },
                ]}
              />
              <H>When to do it</H>
              <List
                items={[
                  <>
                    <strong className="text-white">New website:</strong>{" "}
                    before it is open to the public. <Cite s={G.irs3112}>Page 14</Cite>
                  </>,
                  <>
                    <strong className="text-white">Changed or closed website:</strong>{" "}
                    within three business days. <Cite s={[G.irs3112, S.websiteFaq]} />{" "}
                    Most other changes to an e-file application get 30 days, and a 2025 IRS reminder puts web addresses in that
                    group. Three business days meets both. <Cite s={S.reviewReminder} />
                  </>,
                  <>
                    <strong className="text-white">A site that should have been registered already:</strong>{" "}
                    register it now and note the date. The IRS says a provider that doesn&apos;t follow these rules may be suspended
                    or expelled from e-file. <Cite s={S.websiteFaq} />
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          title: "Do the six e-file security standards apply to you?",
          body: (
            <>
              <P>
                One does if you e-file individual returns. The other five are for Online Providers.{" "}
                <Cite s={G.irs1345}>Publication 1345, pages 4 to 6</Cite>
              </P>
              <P>
                An Online Provider lets taxpayers prepare their own returns with software. An Electronic Return Originator, or
                ERO, is the usual role for an office that prepares and e-files for clients. The IRS says an ERO that uses a website
                to collect information “is not an Online Provider.” <Cite s={G.irs3112}>Publication 3112, page 5</Cite>
              </P>
              <Table
                caption="The six IRS e-file security standards and who they apply to"
                head={["Standard", "Who it is for"]}
                body={[
                  ["1. A stronger type of website security certificate, called Extended Validation", "Online Providers"],
                  ["2. A weekly outside scan for weak spots", "Online Providers"],
                  ["3. A written privacy policy, checked by an outside privacy seal company", "Online Providers"],
                  ["4. Protection against fake returns filed in bulk", "Online Providers"],
                  ["5. A web address registered in a set way, with the owner's details public", "Online Providers"],
                  [
                    "6. Reporting security incidents to the IRS",
                    <>
                      Every e-file provider of individual returns. Report as soon as possible, and no later than the next business
                      day after you confirm the incident. If your website caused it, stop collecting client information there
                      until the cause is fixed. See{" "}
                      <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell after a breach</TextLink>.
                    </>,
                  ],
                ]}
              />
              <P>
                The IRS also has Online Providers answer a set of yearly questions. This year&apos;s opened October 1, 2026. The same
                reminder tells any e-file provider that owns or operates a site collecting taxpayer information to register it.{" "}
                <Cite s={S.octoberReminder} />
              </P>
              <P>
                Registering a site doesn&apos;t make it secure. The FTC rule still requires you to protect client information,
                normally with encryption both when it is stored and when it is sent over the internet. <Cite s={G.ftcParts}>314.4(c)(3)</Cite>{" "}
                If your form asks for Social Security numbers, read{" "}
                <TextLink href="/blog/collect-ssn-with-online-form">what to check about an online form</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "What to write in your security plan",
          body: (
            <>
              <P>
                We suggest keeping a short list of your websites in your written security plan, often called a WISP. The IRS pages
                on registering don&apos;t ask for this list. <TextLink href="/blog/what-is-a-wisp">What a WISP is, and who needs one</TextLink>.
              </P>
              <CopyText title="Website list for your plan" text={PLAN_LINES} />
              <Example title="A made-up office with three web addresses">
                <P>This office is invented. It e-files for its clients and filled in the list on January 5, 2027.</P>
                <List
                  items={[
                    <>
                      <strong className="text-white">Main website.</strong>{" "}
                      Clients can read about the firm and find the phone number. Not registered, because it collects nothing.
                    </>,
                    <>
                      <strong className="text-white">Organizer page on the same website.</strong>{" "}
                      Clients type in income and dependents. Registered January 5, before the page opened.
                    </>,
                    <>
                      <strong className="text-white">Portal at the software company&apos;s address.</strong>{" "}
                      Clients upload W-2s. Asked the IRS January 5, waiting for a reply. The owner set a reminder to call the e-help
                      Desk on January 19.
                    </>,
                  ]}
                />
              </Example>
            </>
          ),
        },
      ]}
    />
  );
}

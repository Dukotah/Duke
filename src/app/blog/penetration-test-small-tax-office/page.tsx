import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "penetration-test-small-tax-office";
export const metadata = guideMetadata(SLUG);

const S = {
  nistTesting: { label: "NIST SP 800-115", href: "https://csrc.nist.gov/pubs/sp/800/115/final" },
  cisaScan: { label: "CISA's page on its free scanning", href: "https://www.cisa.gov/cyber-hygiene-services" },
  windowsUpdate: {
    label: "Microsoft on installing Windows updates",
    href: "https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/install-windows-updates",
  },
  macUpdate: {
    label: "Apple on keeping a Mac up to date",
    href: "https://support.apple.com/guide/mac-help/keep-your-mac-up-to-date-mchlpx1065/mac",
  },
} as const satisfies Record<string, Source>;

const BLANK_RECORD = `QUARTERLY SECURITY TEST

Office: [name]
Date: [date]
Tested by: [name]
No client names, Social Security numbers, passwords or codes on this page.

1. Restore a file. We restored [kind of file and year] from [backup] to a new folder and opened it. [Pass or fail]
2. Try an old login. We checked [person or account] in [programs]. [Pass or fail]
3. Check the second step. We signed in fresh to [programs], and then found that sign-in in the history. [Pass or fail]
4. Check the locks. We left [computers] alone for [number] minutes and tried [cabinets and doors]. [Pass or fail]
5. Check the updates. We looked at [computers]. [Pass or fail]

What failed, who will fix it, and by when: [list, or "nothing"]
Fixed and tested again on: [date]
Changes to our security plan: [list, or "none"]
Next test: [date]

Signed: [name of the person in charge of security]`;

const SELLER_MESSAGE = `Thank you for the quote. Before we decide, please answer these in writing.

1. Which paragraph of 16 CFR 314.4 is this work for? We hold information on about [number] people, counting former clients. Do you believe that paragraph applies to us, and why?
2. Is this an automated scan, or will a person try to break in? If both, which parts are which?
3. Which of our computers, accounts and programs will you test? Which are off limits?
4. Some of our programs belong to other companies. Who will get their written permission?
5. Will you send our staff fake emails, call them or visit the office?
6. What dates and hours will you work? Who do we call if something stops working, and who pays to fix it?
7. Could you see or copy client information? How will you protect it, and when will you delete it? Will anyone outside the United States be able to see it?
8. What will we receive? Please send a sample report with no client information in it.
9. Is a second test after we fix things included in the price?`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Not under the FTC rule, if you hold information on fewer than 5,000 people, counting former clients. You still
          have to test regularly that your protections work. At 5,000 or more, you need either continuous monitoring, or a
          yearly penetration test plus a check for known weak spots at least every six months.
        </>
      }
      lead={
        <>
          For the owner of a small tax office who has a quote for a penetration test, where someone is paid to try to break
          in. Below are five tests you can do yourself, and questions to send the seller.
        </>
      }
      sources={[
        G.ftcParts,
        G.ftcExempt,
        G.safeguardsWho,
        G.ftcRulemaking,
        G.irs4557,
        G.irsTemplate,
        G.taxExceptions,
        S.nistTesting,
        S.cisaScan,
        S.windowsUpdate,
        S.macUpdate,
      ]}
      read="December 27, 2026"
      related={[
        "under-5000-clients-ftc-safeguards",
        "wisp-log-and-records-to-keep",
        "soc-2-report-for-tax-software",
        "what-should-a-wisp-cost",
      ]}
      next={{ title: "See what your office does have to do" }}
      sections={[
        {
          title: "What drops away, and what stays",
          body: (
            <>
              <P>
                The FTC Safeguards Rule covers tax preparers. Its testing section, 314.4(d), has two paragraphs. The
                exemption for
                small offices removes the second one and leaves the first.{" "}
                <Cite s={G.ftcExempt} />
              </P>
              <Table
                caption="Testing duties in the FTC Safeguards Rule, by number of people on file"
                head={["Part of the rule", "Fewer than 5,000 people", "5,000 or more"]}
                body={[
                  [
                    "Penetration tests and checks for known weak spots, or continuous monitoring, 314.4(d)(2)",
                    "Drops away",
                    "Required. You pick monitoring or the tests.",
                  ],
                  [
                    "“Regularly test or otherwise monitor” whether your main protections work, 314.4(d)(1)",
                    "Stays",
                    "Required",
                  ],
                  [
                    "Record what users do, and look for access that shouldn't be there, 314.4(c)(8)",
                    "Stays",
                    "Required",
                  ],
                  [
                    "Have a way to check the security of outside programs that handle client information, 314.4(c)(4)",
                    <>
                      Stays. <TextLink href="/blog/soc-2-report-for-tax-software">What to ask your software company</TextLink>
                    </>,
                    "Required",
                  ],
                  ["Change your security plan when a test shows a problem, 314.4(g)", "Stays", "Required"],
                ]}
              />
              <P>
                All five parts are in <Src s={G.ftcParts} />. The 5,000 counts people, and old clients count
                for as long as you
                have their files. If you haven&apos;t counted,{" "}
                <TextLink href="/blog/under-5000-clients-ftc-safeguards">do that first</TextLink>. The written plan is required at
                any size. <TextLink href="/blog/what-is-a-wisp">What a WISP is</TextLink>.
              </P>
              <P>
                We also searched two IRS publications on protecting client data, 4557 and 5708. Neither one mentions
                penetration tests
                or vulnerability scans. Both say to monitor and test your safeguards. <Cite s={[G.irs4557, G.irsTemplate]} />
              </P>
            </>
          ),
        },
        {
          title: "If you have 5,000 or more people on file",
          body: (
            <>
              <P>
                You have two choices. The FTC says the rule “requires one, not both.”{" "}
                <Cite s={G.ftcRulemaking}>86 FR 70293</Cite>
              </P>
              <List
                items={[
                  <>
                    <strong>Continuous monitoring.</strong> The FTC describes this as any system that
                    allows “real-time, ongoing
                    monitoring of an information system&apos;s security.” It includes watching for threats, wrong settings
                    and
                    other weak spots. <Cite s={G.ftcRulemaking}>86 FR 70293</Cite>
                  </>,
                  <>
                    <strong>Tests on a schedule.</strong> That means a penetration test every year, and a “vulnerability
                    assessment,” a check for publicly known weak spots, at least every six months. You also repeat that
                    check after
                    a big change to your business, or when something happens that could affect your security.{" "}
                    <Cite s={G.ftcParts}>314.4(d)(2)</Cite>
                  </>,
                ]}
              />
              <P>
                The rule names no products, and it doesn&apos;t say whether a particular antivirus or monitoring service is
                enough. Ask the seller to explain in writing how the service finds “changes in information systems that may
                create vulnerabilities.” Those are the rule&apos;s words. If the answer is vague, ask an attorney before you
                skip the
                tests.
              </P>
              <P>
                The monitoring or tests only have to cover systems that hold client information or connect to ones that do.
                The FTC says you can leave other computers out by putting them on a separate part of your network. The FTC
                also says free,
                automated tools exist for the six-month check. <Cite s={G.ftcRulemaking}>86 FR 70293</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Five tests you can do yourself",
          body: (
            <>
              <P>
                The rule doesn&apos;t list which tests to do or say how often “regularly” is. These five are our suggestion,
                once every three months. For an office with three computers, our estimate is about an hour. Test only your
                own office&apos;s accounts and equipment.
              </P>
              <Numbered
                items={[
                  {
                    title: "Restore a file",
                    body: (
                      <>
                        <p>
                          Pick one client file from last month and one from an older year. Restore both from your backup to
                          a new, empty folder, so nothing gets overwritten. Open them and look at every page. Then delete
                          the test copies.
                        </p>
                        <p>
                          <strong>Pass:</strong> both open and are complete. If not,{" "}
                          <TextLink href="/blog/how-to-back-up-your-small-business-data">fix the backup</TextLink>{" "}
                          before anything else on this list.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Try an old login",
                    body: (
                      <>
                        <p>
                          Think of the last person who left. Open the user list in your email, tax software, client portal,
                          file storage and remote access. Their login should be gone or turned off in each one.
                        </p>
                        <p>
                          Then try any shared password they knew, such as the one for the scanner or the Wi-Fi. If nobody
                          has left, use an account you closed. A failed sign-in proves something only if you typed the right
                          old password. A wrong password fails even when the login is still on.
                        </p>
                        <p>
                          <strong>Pass:</strong> every old login is off and every old password
                          fails. If one works, turn off the login or change the password. Then
                          look at whether it was used after the person left. If it was, go to{" "}
                          <TextLink href="/blog/first-day-lost-laptop-suspicious-login">what to do on the first day</TextLink>.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Check the second step",
                    body: (
                      <>
                        <p>
                          Open a private window in your browser, so the program doesn&apos;t recognize you. Sign in to your
                          email, then your portal and any other program that opens in a browser. For tax software on your
                          computer, sign out and back in. Some programs remember a computer and skip the second step for a
                          while, so check that setting before you call it a fail. Each person does this with their own
                          login.
                        </p>
                        <p>
                          Next, open the sign-in history in your email and find the sign-in you just made. If it isn&apos;t
                          there yet, look again the next day. This tells you whether you&apos;d be able to see a
                          stranger&apos;s sign-in.
                        </p>
                        <p>
                          <strong>Pass:</strong> a password alone never got you in, and your
                          sign-in shows in the history. If a
                          program let you straight in, see{" "}
                          <TextLink href="/blog/mfa-for-tax-preparers-which-logins">which logins need a second step</TextLink>.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Check the locks",
                    body: (
                      <>
                        <p>
                          Leave each computer alone for as long as your plan says it takes to lock, such as 10 minutes. Then
                          move the mouse. After that, pull on every file cabinet drawer and door that should be locked, and
                          count the keys. The FTC gives “testing effectiveness of physical locks” as an
                          example of this kind of testing.{" "}
                          <Cite s={G.ftcRulemaking}>86 FR 70293</Cite>
                        </p>
                        <p>
                          <strong>Pass:</strong> every screen asks for a password, PIN, face or
                          fingerprint. Every drawer and door holds, and you know who has each key.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Check the updates",
                    body: (
                      <>
                        <p>
                          In Windows 11, choose Start, Settings, Windows Update, then check for updates.{" "}
                          <Cite s={S.windowsUpdate} />{" "}On a Mac, open System Settings, General, Software Update.{" "}
                          <Cite s={S.macUpdate} />{" "}Do this on every computer, laptops at home included. Open your antivirus and see
                          when it last updated.
                        </p>
                        <p>
                          <strong>Pass:</strong> nothing is waiting to install or restart, and the
                          antivirus updated within the last
                          few days. If a computer still has Windows 10,{" "}
                          <TextLink href="/blog/windows-10-tax-office">check whether it gets security updates at all</TextLink>.
                        </p>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                If your plan depends on something else, add a line for it. Encryption is a good sixth:{" "}
                <TextLink href="/blog/encrypt-tax-office-computer">how to check that it&apos;s on</TextLink>. The rule also says to test whatever you use to spot attacks and break-ins.{" "}
                <Cite s={G.ftcParts}>314.4(d)(1)</Cite>{" "}So look through your sign-in records between these tests. Our
                guide to <TextLink href="/blog/wisp-log-and-records-to-keep">security records</TextLink>{" "}
                shows what to look for. Its monthly log already has you restore a file and check updates. If you keep that log,
                add only the other three tests.
              </P>
            </>
          ),
        },
        {
          title: "A filled-in record",
          body: (
            <>
              <Example title="A made-up office of two, October 5, 2026">
                <P>
                  This office is invented. Alma owns it, and Ray prepares returns. They have three computers and about 1,100
                  people on file. A helper named Jo left in April. Nobody connects to the office from home. This is their
                  first test.
                </P>
              </Example>
              <Table
                caption="Quarterly security test at a made-up office"
                head={["Test", "What we did", "Result", "Fixed"]}
                body={[
                  [
                    "1. Restore a file",
                    "Restored one 2025 return and one 2022 return to a new folder. Opened both.",
                    "Pass. Took 14 minutes.",
                    "Test copies deleted.",
                  ],
                  [
                    "2. Try an old login",
                    "Looked for Jo in email, tax software, portal and file storage. Tried the old Wi-Fi password.",
                    "Fail. Jo's portal login was still on. The rest were off, and the old Wi-Fi password didn't work.",
                    "Turned it off October 5. The portal shows no sign-in by Jo since April 15, her last day.",
                  ],
                  [
                    "3. Check the second step",
                    "Alma and Ray each signed in to email and the portal in a private window, and to the tax software.",
                    "Pass. All asked for a code. Both email sign-ins show in the history.",
                    "Nothing to fix.",
                  ],
                  [
                    "4. Check the locks",
                    "Left all three computers for 10 minutes. Tried both cabinets and the back door. Counted the keys.",
                    "Fail. The front desk computer never locked. The cabinets and door held, and no keys were missing.",
                    "Set to lock after 10 minutes. Tested again October 5. Pass.",
                  ],
                  [
                    "5. Check the updates",
                    "Looked at all three computers and the antivirus on each.",
                    "Fail. Ray's laptop was waiting for a restart.",
                    "Restarted October 5. Checked again. Pass.",
                  ],
                ]}
              />
              <P>
                Change to the plan: the portal is now on the list of logins to shut off when someone leaves. Next test:
                January 4,
                2027. Signed, Alma.
              </P>
              <P>
                Three things failed, and the record is better for showing them. Each has a fix and a date.
              </P>
              <CopyText title="Quarterly security test" text={BLANK_RECORD} />
            </>
          ),
        },
        {
          title: "How to read the quote",
          body: (
            <>
              <P>
                A scan and a penetration test are different jobs. A scan looks for signs that a weak spot may exist. In a
                penetration test, someone tries to use the weak spot to get in. <Cite s={S.nistTesting}>NIST SP 800-115, section 5.2</Cite>
              </P>
              <Table
                caption="A vulnerability scan compared with a penetration test"
                head={["", "Vulnerability scan", "Penetration test"]}
                body={[
                  [
                    "What happens",
                    "A program compares your systems with a list of known weak spots.",
                    "People “mimic real-world attacks” to find a way in.",
                  ],
                  [
                    "What it can find",
                    "Outdated software, missing updates and wrong settings.",
                    "How far an attacker could get, often by using several weak spots together.",
                  ],
                  [
                    "What to watch for",
                    "It can report problems that aren't there. Someone with the right skills should explain the results.",
                    "Systems “may be damaged” or stop working. It takes planning and an experienced tester.",
                  ],
                  [
                    "Under the FTC rule, at 5,000 or more",
                    "One way to do the check due at least every six months, unless you have continuous monitoring",
                    "Every year, unless you have continuous monitoring",
                  ],
                  ["Under the FTC rule, with fewer than 5,000", "Not required", "Not required"],
                ]}
              />
              <P>
                The first three rows come from <Src s={S.nistTesting}>NIST SP 800-115, sections 4.3 and
                5.2</Src>. The last two come from{" "}
                <Src s={G.ftcParts} /> and <Src s={G.ftcExempt} />.
              </P>
              <H>Claims to check</H>
              <Table
                caption="Claims that may appear in a quote, and how to check them"
                head={["If the quote says", "Check this"]}
                body={[
                  [
                    "The FTC requires every tax preparer to have a yearly penetration test",
                    "It doesn't. Offices with fewer than 5,000 people on file are exempt, and larger ones can choose continuous monitoring.",
                  ],
                  [
                    "Penetration test, but the work described is all automatic",
                    "That sounds like a scan. Ask whether a person will try to get in, and compare the price with other scans.",
                  ],
                  [
                    "This takes care of the Safeguards Rule",
                    "Testing is one part of the rule. You'd still need the written plan, staff training, vendor contracts and the rest.",
                  ],
                  [
                    "We'll test your tax software or client portal",
                    <>
                      Those systems usually belong to another company. NIST says the owner “usually
                      must also consent in writing.”{" "}
                      <Cite s={S.nistTesting}>Section 6.5</Cite>
                    </>,
                  ],
                ]}
              />
              <H>Questions to send the seller</H>
              <CopyText title="Message to the seller" text={SELLER_MESSAGE} />
              <P>
                If the tester could see client information, treat them like any other vendor. The rule tells you to choose
                them with
                care and put security promises in the contract. <Cite s={G.safeguardsWho}>314.2(r)</Cite>{" "}<Cite s={G.ftcParts}>314.4(f)</Cite>{" "}
                NIST recommends involving a legal advisor before a penetration test.{" "}
                <Cite s={S.nistTesting}>Section 6.6</Cite>
              </P>
              <P>
                Federal tax privacy rules also limit when you can show tax return information to a contractor. One exception
                covers testing equipment or software used to prepare returns. It allows only what the job needs, and each
                person who will receive the information must get a written notice about the penalties in sections 6713 and
                7216 of
                the tax code. <Cite s={G.taxExceptions}>26 CFR 301.7216-2(d)(2)</Cite>{" "}The rule doesn&apos;t mention penetration
                tests, so ask an attorney whether yours fits. The simplest course is a test that never opens client files.
              </P>
            </>
          ),
        },
        {
          title: "When to pay for one anyway",
          body: (
            <>
              <P>We&apos;d consider it for a small office in these cases:</P>
              <List
                items={[
                  "Your insurance policy or a contract you signed asks for one. Read the exact words, because a scan may be enough.",
                  "You run your own server, or staff connect from home straight to a computer in the office.",
                  "Someone built a website or program just for you, and it handles client information.",
                ]}
              />
              <P>
                Do the five tests first and fix what fails. Then a paid tester can spend the time on things you
                couldn&apos;t find
                yourself.
              </P>
              <P>
                CISA, the federal cybersecurity agency, runs a free scan of systems that can be reached from the internet.
                It&apos;s
                open to U.S. governments and “critical infrastructure organizations.” The page doesn&apos;t say whether a small tax office counts, so you&apos;d have to ask. The network scan covers only internet addresses that never change, called static addresses. Your internet company can tell you if you have one. <Cite s={S.cisaScan} />
              </P>
              <H>Check what your own plan promises</H>
              <P>
                Search your plan for the word “test.” If it promises a yearly penetration test you don&apos;t do, and you
                hold information on fewer than 5,000 people, change it to what you really do. At 5,000 or more, don&apos;t
                drop the promise unless you have continuous monitoring. The IRS sample plan has a line that&apos;s easy to
                copy without noticing. It says of the antivirus: “The system is tested weekly to ensure the protection is
                current and up to date.” If that line is in your
                plan, do the weekly check or change the line. <Cite s={G.irsTemplate}>IRS Publication 5708, page 12</Cite>
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

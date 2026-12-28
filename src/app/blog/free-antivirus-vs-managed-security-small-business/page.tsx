import { TextLink } from "@/components/compliance";
import { FTC_OFFICES, HEALTH, TAX_ONLY } from "@/content/compliance/open";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "free-antivirus-vs-managed-security-small-business";
export const metadata = guideMetadata(SLUG);

const WINDOWS = "https://support.microsoft.com/en-us/windows/security";
const S = {
  virus: {
    label: "Microsoft on virus and threat protection",
    href: `${WINDOWS}/threat-malware-protection/virus-and-threat-protection-in-the-windows-security-app`,
  },
  firewall: {
    label: "Microsoft on the Windows firewall",
    href: `${WINDOWS}/windows-security/firewall-and-network-protection-in-the-windows-security-app`,
  },
  two: {
    label: "Microsoft on using another antivirus",
    href: "https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-antivirus-compatibility",
  },
  mac: {
    label: "Apple on malware protection",
    href: "https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web",
  },
  business: {
    label: "Microsoft on Defender for Business",
    href: "https://learn.microsoft.com/en-us/defender-business/mdb-overview",
  },
} as const satisfies Record<string, Source>;

const PLAN = `Antivirus and firewall

Every office computer runs [Microsoft Defender Antivirus, or the product you use] and has its firewall on. Both update by themselves. We run one antivirus product on each computer.

Only [name] may turn protection off or tell it to skip a file or folder. [Name] writes down the reason and the date it was turned back on.

Once a month, [name] opens the security screen on every computer, including laptops used at home. [Name] checks that protection is on, that it has updated in the past week, and whether it found anything. The result goes in our security log.

If the antivirus finds something, or a warning won't go away, staff stop using that computer and tell [name] the same day.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          For one or two well-kept computers, the antivirus that comes with Windows can be enough. The FTC rule doesn&apos;t name a
          brand or tell you to buy one. You still need to check that it&apos;s on and updating, and it won&apos;t look after your
          passwords, backups or old accounts.
        </>
      }
      lead="For small offices wondering whether to pay for antivirus. Here are five settings to check first, and the point where a paid product starts to help."
      read="December 28, 2026"
      sources={[G.irs4557, G.ftcParts, G.ftcExempt, G.windows10, ...(HEALTH ? [G.hipaaRisk] : []), ...Object.values(S)]}
      related={["wisp-log-and-records-to-keep", "windows-10-tax-office", "encrypt-tax-office-computer", "what-is-managed-it-support"]}
      sections={[
        {
          title: "What the IRS and the rules ask for",
          body: (
            <>
              <P>
                IRS Publication 4557 tells tax offices to “install anti-malware/anti-virus security software on all devices
                (laptops, desktops, routers, tablets and phones)” and set it to update automatically. It also says Windows and Mac
                computers “come with factory-installed security software,” and that you “may separately purchase” more.{" "}
                <Cite s={G.irs4557}>Publication 4557, pages 4 and 5</Cite>
              </P>
              <P>
                The FTC rule doesn&apos;t mention antivirus by name. It asks you to watch for misuse of client information, and to
                regularly test or monitor that your main protections work.{" "}
                <Cite s={G.ftcParts}>314.4(c)(8) and (d)(1)</Cite>{" "}
                {HEALTH && (
                  <>
                    HIPAA talks about guarding against harmful software, and marks it addressable.{" "}
                    <Cite s={G.hipaaRisk}>164.308(a)(5)</Cite>{" "}
                  </>
                )}
                If a seller tells you a rule calls for their brand, ask them to show you where.
              </P>
            </>
          ),
        },
        {
          title: "Five settings to check in Windows",
          body: (
            <>
              <P>
                Click Start, type Windows Security and open it. The first four are under “Virus &amp; threat protection,” and they&apos;re
                for Microsoft&apos;s own antivirus. If the screen names a different product, open that one and check that it&apos;s on, paid up and
                updating. Do this on every computer. It takes about five minutes each, by our estimate.
              </P>
              <Numbered
                items={[
                  {
                    title: "Real-time protection is on",
                    body: (
                      <p>
                        Choose Manage settings. This one checks files as you open them. If someone turned it off to install a
                        program, turn it back on.
                      </p>
                    ),
                  },
                  {
                    title: "Cloud-delivered protection is on",
                    body: <p>It&apos;s on the same screen. It gets new protection from Microsoft while you&apos;re online.</p>,
                  },
                  {
                    title: "Tamper protection is on",
                    body: <p>Same screen again. It helps stop a harmful program from switching off the other settings.</p>,
                  },
                  {
                    title: "Updates are recent",
                    body: (
                      <p>
                        Go back one screen and open Protection updates. Look at the date of the last update, then choose Check for
                        updates. If the date is still old afterward, something is stopping them. <Cite s={S.virus} />
                      </p>
                    ),
                  },
                  {
                    title: "The firewall is on",
                    body: (
                      <p>
                        Open Firewall &amp; network protection. It should say on for each network listed. A firewall blocks
                        connections you didn&apos;t ask for. <Cite s={S.firewall} />
                      </p>
                    ),
                  },
                ]}
              />
              <H>While you&apos;re there, look for exclusions</H>
              <P>
                An exclusion is a file or folder the antivirus has been told to skip. On the Manage settings screen, open “Add or
                remove exclusions.” If you see your client folder there, find out who added it and why. Microsoft warns that
                exclusions can leave your device and data vulnerable. If your tax software company asked for one, save its
                instructions with your plan and exclude no more than they list. <Cite s={S.virus} />
              </P>
              <H>On a Mac</H>
              <P>
                Macs have built-in antivirus called XProtect. Apple updates it by itself, and by default the Mac checks for those
                updates daily. It doesn&apos;t have a screen like the Windows one, so your check is that the Mac is still
                getting updates. <Cite s={S.mac} />
              </P>
              <P>
                If any computer runs Windows 10, first check{" "}
                <TextLink href="/blog/windows-10-tax-office">whether it still gets security updates</TextLink>. Regular support ended
                October 14, 2025, and antivirus doesn&apos;t fix holes in Windows itself. <Cite s={G.windows10} />
              </P>
            </>
          ),
        },
        {
          title: "Why you shouldn't run two",
          body: (
            <>
              <P>
                On Windows 10 and 11, Microsoft&apos;s antivirus turns itself off when you install another compatible one. So adding
                a second product usually swaps your protection instead of doubling it. <Cite s={[S.virus, S.two]} />
              </P>
              <P>
                When the other product expires or you remove it, don&apos;t assume Microsoft&apos;s came back on. Open Windows Security that
                day and see which product is protecting the computer. If it&apos;s the expired one, renew it or remove it. Then check the
                five settings above.
              </P>
            </>
          ),
        },
        {
          title: "What antivirus won't do",
          body: (
            <>
              <List
                items={[
                  <>
                    Stop someone who has your password from signing in to your email. That takes{" "}
                    <TextLink href="/blog/why-your-business-needs-mfa">a second step at login</TextLink>
                  </>,
                  <>
                    Keep a thief from reading a stolen laptop. That takes{" "}
                    <TextLink href="/blog/encrypt-tax-office-computer">encryption</TextLink>
                  </>,
                  <>
                    Notice that your backup stopped in October. That takes{" "}
                    <TextLink href="/blog/how-to-back-up-your-small-business-data">a test</TextLink>
                  </>,
                  "Close the account of someone who left",
                  "Tell you that a computer across the room found something, unless you go and look",
                ]}
              />
              <P>
                <TextLink href="/blog/small-business-cybersecurity-threats-sonoma-county">Five security problems small offices run into</TextLink>{" "}
                has a fix for each one you can start this week.
              </P>
            </>
          ),
        },
        {
          title: "When paying makes sense",
          body: (
            <>
              <P>
                Business products often add one screen that shows every computer, and alerts that go to a person. Some companies also
                have staff who watch those alerts for you. Ask which one you&apos;re buying.
              </P>
              <Table
                caption="Which kind of protection fits"
                head={["Your office", "What we'd look at first"]}
                body={[
                  ["One or two computers, one person", "The built-in antivirus, automatic updates, encryption and a tested backup"],
                  ["Several people, or laptops you rarely see", "The same, plus a business version that shows every computer in one list"],
                  [
                    `5,000 or more consumers on file${TAX_ONLY ? "" : `, for a ${FTC_OFFICES.replace(" and ", " or ")} office`}`,
                    <>
                      The FTC rule asks for continuous monitoring, or a penetration test every year and a vulnerability check every
                      six months. It doesn&apos;t say whether antivirus alone counts. Offices with fewer than 5,000 don&apos;t have to do this part.{" "}
                      <Cite s={G.ftcParts}>314.4(d)(2)</Cite> <Cite s={G.ftcExempt} />
                      {linkIsUp("/blog/penetration-test-small-tax-office") && (
                        <>
                          {" "}
                          <TextLink href="/blog/penetration-test-small-tax-office">What a penetration test is</TextLink>
                        </>
                      )}
                    </>,
                  ],
                  ["Someone has to respond at night and on weekends", "A company that watches around the clock. We don't offer that"],
                ]}
              />
              <P>
                You may already be paying for a business version. Microsoft 365 Business Premium includes one called Defender for
                Business. It still has to be set up. <Cite s={S.business} />
              </P>
              <P>
                Before you spend money, do the five checks, add a second step to your logins and test your backup. Then decide
                what&apos;s still missing. Your insurance company may also have its own list, so read the policy.
              </P>
              <P>
                Never pick security software from a pop-up, and don&apos;t call a number that one shows you. The IRS gives the same
                warning. <Cite s={G.irs4557}>Publication 4557, pages 5 and 11</Cite>
              </P>
            </>
          ),
        },
        {
          title: "Wording for your plan, and a filled-in check",
          body: (
            <>
              <P>Change the brackets, and delete any line you don&apos;t really do.</P>
              <CopyText title="Antivirus paragraph" text={PLAN} />
              <Example title="One month's check at a made-up office">
                <P>This office is invented. It has two desktops and a laptop.</P>
                <P>
                  <strong className="text-white">December 9, 2026, checked by Marcus.</strong> Front desk: all five settings on,
                  updated today, nothing found. Back office: all five on, updated today, one unwanted program blocked on December 2 and
                  removed. Laptop: protection off. An expired antivirus trial was still installed. Removed the trial,
                  restarted, checked that all five settings were on and ran a full scan. Nothing found. Finished the same day.
                </P>
              </Example>
              <P>
                Put the result in{" "}
                <TextLink href="/blog/wisp-log-and-records-to-keep">your monthly security log</TextLink>, with no client names.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

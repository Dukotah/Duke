import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "windows-10-tax-office";
export const metadata = guideMetadata(SLUG);

const HEALTH = "https://learn.microsoft.com/en-us/windows/release-health";
const INTUIT = "https://accountants.intuit.com/support/en-us/help-article/product-system-requirements";

const S = {
  personal: {
    label: "Microsoft's page on the personal program",
    href: "https://www.microsoft.com/en-us/windows/extended-security-updates",
  },
  business: {
    label: "Microsoft's page on the business program",
    href: "https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates",
  },
  dates: {
    label: "Microsoft's table of end dates",
    href: "https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates",
  },
  turnOn: {
    label: "Microsoft's setup page for the business program",
    href: "https://learn.microsoft.com/en-us/windows/whats-new/enable-extended-security-updates",
  },
  december: {
    label: "Microsoft's notes on the December 8, 2026 update",
    href: "https://support.microsoft.com/en-us/servicing/os/windows-10/2026/12/kb5134642-windows-10-21h2-22h2-security-update",
  },
  builds: { label: "Microsoft's Windows 10 build list", href: `${HEALTH}/release-information` },
  messages: { label: "Microsoft's Windows message center", href: `${HEALTH}/windows-message-center` },
  about: {
    label: "Microsoft on finding your Windows version",
    href: "https://support.microsoft.com/en-us/windows/experience/find-information-about-your-windows-device",
  },
  healthCheck: {
    label: "Microsoft on the PC Health Check app",
    href: "https://support.microsoft.com/en-us/windows/experience/compatibility/how-to-use-the-pc-health-check-app",
  },
  drake: { label: "Drake Tax system requirements", href: "https://kb.drakesoftware.com/kb/Drake-Tax/11776.htm" },
  drakeOnline: {
    label: "Drake Tax Online system requirements",
    href: "https://www.drakesoftware.com/pdf/dtosysreq2026.pdf",
  },
  proseries: {
    label: "ProSeries system requirements",
    href: `${INTUIT}/system-requirements-proseries-fixed-asset-manager/L33ipWfgx_US_en_US`,
  },
  lacerte: {
    label: "Lacerte system requirements",
    href: `${INTUIT}/lacerte-system-requirements/L4QtkL7WO_US_en_US`,
  },
  ultratax: {
    label: "UltraTax CS system requirements",
    href: "https://www.thomsonreuters.com/en-us/help/ultratax-cs/get-started/guidelines/system-requirements",
  },
  taxact: {
    label: "TaxAct Professional system requirements",
    href: "https://www.taxact.com/professional/system-requirements",
  },
} as const satisfies Record<string, Source>;

const CHECK_SHEET = `WINDOWS CHECK, ONE SHEET FOR EACH COMPUTER

Computer: [name or place, such as front desk]
Used by: [name]
Checked on: [date]     Checked by: [name]

1. Settings, System, About
Edition: [Windows 10 Home / Windows 10 Pro / Windows 11 / other]
Version: [such as 22H2]
OS build: [number]

2. Are security updates arriving?
Newest build on Microsoft's list today: [number]
[ ] Ours matches it, or is from the latest monthly update
[ ] Ours is older. Date we fixed it: [date]

3. Which update program is it in? (Windows 10 only)
[ ] Business program. Year paid for: [One / Two / Three]. Ends: [date]
[ ] Personal program. Ends October 12, 2027. Microsoft's answer on office use: [answer and date]
[ ] None

4. Tax software
Program and tax year: [name, year]
What the maker's requirements page says about this Windows: [copy the line]
Date we read it: [date]

5. Can it move to Windows 11?
PC Health Check says: [yes / no, and why]

Decision (keep one)
[ ] Keep using it. Next check: [date]
[ ] Move it to Windows 11 by [date]
[ ] Replace it by [date]
[ ] Stop using it for client work today`;

const PLAN_LINE = `Computers still on Windows 10

As of [date], these office computers run Windows 10: [list, or "none"].

[Computer] gets Microsoft's security updates through [the business / the personal] Extended Security Updates program. That coverage ends on [date]. On [date], [name] confirmed that the newest update was installed. [Name] checks this once a month and writes down the date and the build number.

Our tax software company says this about Windows 10 for tax year [year]: [copy the line]. We read it on [date].

[Computer] will be moved to Windows 11 or replaced by [date], which is before its updates end. [Name] is responsible.

If a computer stops getting security updates before then, we stop using it for client information that day.`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Yes, for now, if two things are true for that computer. It still gets Microsoft&apos;s security updates, which now
          takes signing up for or buying extra coverage, and your tax software still supports Windows 10. If the updates have
          stopped, take client work off it.
        </>
      }
      lead={
        <>
          For small tax offices with at least one Windows 10 computer. Older articles may show earlier dates. We took these from
          Microsoft and the software makers on December 27, 2026.
        </>
      }
      sources={[
        S.personal,
        S.business,
        S.dates,
        S.turnOn,
        S.december,
        S.builds,
        S.messages,
        S.about,
        S.healthCheck,
        S.drake,
        S.drakeOnline,
        S.proseries,
        S.lacerte,
        S.ultratax,
        S.taxact,
        G.windows10,
        G.ftcParts,
        G.irs4557,
      ]}
      read="December 27, 2026"
      related={[
        "new-computer-tax-office",
        "encrypt-tax-office-computer",
        "tax-office-risk-assessment-example",
        "shred-client-files-and-wipe-computers",
        "old-quickbooks-desktop-or-office-version",
      ]}
      next={{ title: "Check the rest of your office, too" }}
      sections={[
        {
          title: "The dates that matter",
          body: (
            <>
              <P>
                Free support for Windows 10 ended on October 14, 2025. The computer still turns on and works, but without extra
                coverage it gets no more security fixes. <Cite s={G.windows10} />
              </P>
              <P>
                The extra coverage is called Extended Security Updates, or ESU. There are two versions, and they have different
                dates.
              </P>
              <Table
                caption="When Windows 10 security updates end"
                head={["Coverage", "When it ends", "What to know"]}
                body={[
                  ["None", "October 14, 2025", "Already over."],
                  [
                    "Business program, Year One",
                    "October 13, 2026",
                    <>
                      Already over. An office that bought only Year One needs Year Two to keep getting updates.{" "}
                      <Cite s={[S.dates, S.december]} />
                    </>,
                  ],
                  ["Business program, Year Two", "October 12, 2027", <>The current year. <Cite s={S.dates} /></>],
                  ["Business program, Year Three", "October 10, 2028", <>The last year there is. <Cite s={S.dates} /></>],
                  [
                    "Personal program",
                    "October 12, 2027",
                    <>
                      Already signed up? Microsoft says you&apos;re covered through this date with “no action needed.”{" "}
                      <Cite s={S.personal} />
                    </>,
                  ],
                ]}
              />
              <P>
                Both programs bring security fixes only. They don&apos;t add features, and they don&apos;t come with general
                technical support. <Cite s={[S.personal, S.business]} />
              </P>
            </>
          ),
        },
        {
          title: "Check each computer",
          body: (
            <>
              <P>Do this at every computer that opens client files, including the laptop at home. Our estimate is 10 minutes each.</P>
              <Numbered
                items={[
                  {
                    title: "Find the edition, version and build",
                    body: (
                      <p>
                        Right-click Start and choose Settings, then System, then About. Under “Windows specifications,” write down
                        the edition, the version and the OS build. <Cite s={S.about} />{" "}
                        For Windows 10 Home or Pro, the version
                        must be 22H2 to get the extra updates. <Cite s={[S.personal, S.business]} />
                      </p>
                    ),
                  },
                  {
                    title: "See if updates are really arriving",
                    body: (
                      <>
                        <p>
                          Compare your OS build with the newest one on <Src s={S.builds} />, in the rows for version 22H2. The
                          part after the dot goes up with each update, and there is a new security update each month.
                        </p>
                        <p>
                          When we looked, the regular December 2026 update was build 19045.7940. An extra fix two days later was
                          19045.7943. Either number, or a higher one, means December&apos;s security update is installed.{" "}
                          <Cite s={[S.december, S.builds]} />
                        </p>
                        <p>
                          If yours is lower, go to Settings, then Update &amp; Security, then Windows Update, and choose Check for
                          updates. Restart if it asks. If the number still doesn&apos;t change, this computer may not be
                          covered. The next step helps you find out.
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Find out which program it's in",
                    body: (
                      <>
                        <p>
                          For the personal program, the same Windows Update page shows whether the computer is enrolled. If it
                          qualifies and isn&apos;t enrolled, you&apos;ll see a link to enroll. <Cite s={S.personal} />
                        </p>
                        <p>
                          For the business program, ask whoever set it up which year was paid for, and to show you it&apos;s active.
                          They can run <strong className="text-white">slmgr.vbs /dlv</strong>{" "}
                          from an administrator Command Prompt.
                          It should name the ESU program and say “Licensed.” <Cite s={S.turnOn} />{" "}
                          Until October 12, 2027, you need the
                          Year Two license. <Cite s={[S.december, S.dates]} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Look up your tax software",
                    body: (
                      <p>
                        Find the maker&apos;s system requirements page for the tax year you&apos;re about to prepare. The table
                        below has the ones we could open.
                      </p>
                    ),
                  },
                  {
                    title: "See if the computer can move to Windows 11",
                    body: (
                      <p>
                        Type PC Health Check in the search box and open it. Microsoft has a free download if it isn&apos;t there.
                        Choose Check now. It tells you whether the computer qualifies, and why if it doesn&apos;t.{" "}
                        <Cite s={S.healthCheck} />{" "}
                        The move is free for a version 22H2 computer that meets the hardware
                        requirements. <Cite s={G.windows10} />
                      </p>
                    ),
                  },
                ]}
              />
              <CopyText title="Windows check sheet" text={CHECK_SHEET} />
              <P>
                Look at your Windows 11 computers as well. Windows 11 Home and Pro version 24H2 stopped getting updates on October
                13, 2026. Microsoft says to move those to 25H2 or 26H2. <Cite s={S.messages} />
              </P>
            </>
          ),
        },
        {
          title: "Business program or personal program?",
          body: (
            <>
              <P>
                An office should plan on the business program. Microsoft says the personal one “can&apos;t be used in commercial
                scenarios.” <Cite s={S.personal} />
              </P>
              <Table
                caption="The two Extended Security Updates programs"
                head={["", "Personal", "Business"]}
                body={[
                  [
                    "Who it's for",
                    <>
                      Home, Pro and two other editions, outside “commercial scenarios.” It isn&apos;t offered on computers joined to
                      an office domain or Microsoft Entra, or managed by an IT company&apos;s device management system.{" "}
                      <Cite s={S.personal} />
                    </>,
                    <>
                      “Enterprise, Education, and Pro in Commercial use.” Home isn&apos;t on that list. <Cite s={S.dates} />
                    </>,
                  ],
                  [
                    "Cost",
                    <>
                      Free if you sync your PC settings to a Microsoft account, 1,000 Microsoft Rewards points, or $30 once, plus
                      tax. One license covers up to 10 computers. <Cite s={S.personal} />
                    </>,
                    <>
                      $61 a computer for Year One, and the price “doubles every consecutive year.” If you start in Year Two, you
                      pay for Year One too. <Cite s={S.business} />
                    </>,
                  ],
                  [
                    "How to get it",
                    <>The Enroll now link in Windows Update. You sign in with a Microsoft account. <Cite s={S.personal} /></>,
                    <>
                      Through Microsoft volume licensing. You can buy just one. <Cite s={S.business} />{" "}
                      Ask your IT person or
                      whoever sells you Microsoft licenses.
                    </>,
                  ],
                ]}
              />
              <P>
                By that price rule, one computer starting today would cost $61 plus $122, or $183, for coverage through October 12,
                2027. That&apos;s our arithmetic from Microsoft&apos;s listed price, so get a quote. Weigh it against the cost of a
                new computer.
              </P>
              <P>
                <strong className="text-white">What isn&apos;t clear.</strong>{" "}
                Microsoft&apos;s page doesn&apos;t define “commercial scenarios.” It doesn&apos;t say what happens with a one-person
                office on an ordinary laptop with no domain, or a home computer that also does tax work. Its business page sends
                “individuals or Windows 10 Home customers” to the personal program, without mentioning a Home computer used for
                work. <Cite s={S.business} />{" "}
                The Enroll now link may
                appear on a computer like that. We wouldn&apos;t read that as Microsoft&apos;s permission for office use. Ask
                Microsoft or your license seller, and keep the answer in writing. If the office computer runs Windows 10 Home,
                moving to Windows 11 or replacing it is the simpler way out.
              </P>
              <P>
                If the computer is already in the personal program, don&apos;t drop it while you sort this out. The security fixes
                are still worth having.
              </P>
            </>
          ),
        },
        {
          title: "What the tax software makers say",
          body: (
            <>
              <P>
                Security updates from Microsoft don&apos;t oblige a software company to support Windows 10. These are the makers&apos;
                own pages, as we read them on December 27, 2026. They can change during the season.
              </P>
              <Table
                caption="Windows 10 support by tax program"
                head={["Program", "What its maker says", "What it means"]}
                body={[
                  [
                    "Drake Tax, on your computer",
                    <>
                      Windows 10 is “no longer supported after Drake Tax 2024.” The 2024 program and years back to 2015 are listed
                      as compatible with it. Page updated November 20, 2026. <Cite s={S.drake} />
                    </>,
                    "Use Windows 11 for tax years 2025 and 2026.",
                  ],
                  [
                    "Drake Tax Online",
                    <>
                      The requirements sheet lists “Windows 10 or newer” with “the latest updates installed.” If you use it with
                      the desktop program, the desktop requirements apply. <Cite s={S.drakeOnline} />
                    </>,
                    "Windows 10 is accepted if it's up to date and you don't connect it to the desktop program.",
                  ],
                  [
                    "ProSeries",
                    <>
                      Windows 10 is “not recommended.” You “will be able to install the tax year 2026 product on Windows 10,” but
                      “future years will not be supported.” If other computers open ProSeries files from a main computer, that main
                      computer needs Windows 11 or a listed Windows Server version. <Cite s={S.proseries} />
                    </>,
                    "Tax year 2026 is the last one Intuit will support on Windows 10.",
                  ],
                  [
                    "Lacerte",
                    <>
                      For tax year 2026, the only version of Windows listed for a desk computer is “Windows 11 (recommended).”{" "}
                      <Cite s={S.lacerte} />
                    </>,
                    "Plan on Windows 11. The page doesn't say outright whether the 2026 program installs on Windows 10, so ask Intuit.",
                  ],
                  [
                    "UltraTax CS",
                    <>
                      Says your system “needs to be” Windows 11 or one of the listed Windows Server versions. Windows 10 isn&apos;t listed.{" "}
                      <Cite s={S.ultratax} />
                    </>,
                    "Use Windows 11.",
                  ],
                  [
                    "TaxAct Professional",
                    <>
                      Windows 11 is the listed minimum. The page says that “for the best experience and security of your data, you
                      will need to update your system to Windows 11.” <Cite s={S.taxact} />
                    </>,
                    "Use Windows 11.",
                  ],
                ]}
              />
              <P>
                We couldn&apos;t find or open a current requirements page for TaxSlayer Pro, ATX, TaxWise or the CCH programs, so we left them
                out. Ask support this: “Do you support tax year 2026 on Windows 10 version 22H2 with Extended Security Updates, and
                will you support tax year 2027 on it?” Save the reply.
              </P>
            </>
          ),
        },
        {
          title: "What the security rules say",
          body: (
            <>
              <P>
                The FTC Safeguards Rule doesn&apos;t name Windows 10 or ban old systems. It does tell you to look for “reasonably
                foreseeable” risks to client information, judge whether your protections are enough, and “regularly test or
                otherwise monitor” your main protections. <Cite s={G.ftcParts}>16 CFR 314.4(b) and (d)(1)</Cite>
              </P>
              <P>
                IRS advice is more direct about updates. Its checklist for tax offices says to “check with software vendors regularly
                to get and install patches that resolve software vulnerabilities.” <Cite s={G.irs4557} />{" "}
                A patch is a security
                fix. You can&apos;t install one that&apos;s no longer sent to your computer.
              </P>
              <P>
                Our reading is that a Windows 10 computer with working updates and an end date can be explained in your{" "}
                <TextLink href="/blog/what-is-a-wisp">written security plan</TextLink>. One with no updates that still opens client
                files is very hard to explain.
              </P>
            </>
          ),
        },
        {
          title: "If you can't replace it yet",
          body: (
            <>
              <P>These steps are our suggestions. Which list you use depends on whether updates still arrive.</P>
              <Named
                items={[
                  {
                    name: "Updates still arrive",
                    body: (
                      <List
                        items={[
                          "Set an end date now. Make it earlier than the last day of coverage, and outside tax season. If you use ProSeries, finish before you install the tax year 2027 program.",
                          "Check the build number once a month and write it down.",
                          <>
                            Keep the drive encrypted. Our guide shows{" "}
                            <TextLink href="/blog/encrypt-tax-office-computer">how to check that</TextLink>.
                          </>,
                          "Use it for work only. No personal email, games or extra programs.",
                          <>
                            Before you upgrade or replace it, make a backup and test it. Then follow{" "}
                            <TextLink href="/blog/new-computer-tax-office">our steps for a new office computer</TextLink>.
                          </>,
                        ]}
                      />
                    ),
                  },
                  {
                    name: "Updates have stopped",
                    body: (
                      <List
                        items={[
                          "Stop opening client files, email, the client portal and tax software on it today.",
                          "Try the quick fixes: get the right update coverage, or back it up and move it to Windows 11 if it qualifies.",
                          "If neither works, move the client files to a supported computer and check that they open there.",
                          <>
                            Unplug it from the internet and the office network, and turn off its Wi-Fi. Lock it up until you{" "}
                            <TextLink href="/blog/shred-client-files-and-wipe-computers">erase it and have the drive destroyed</TextLink>.
                          </>,
                        ]}
                      />
                    ),
                  },
                  {
                    name: "You only need it for old tax years",
                    body: (
                      <>
                        First see if the old program runs on Windows 11. Drake lists Windows 11 as compatible with Drake Tax 2022 and
                        later. <Cite s={S.drake} />{" "}
                        For ProSeries and Lacerte, Intuit says you&apos;ll “no longer be able to sign in
                        to prior-year programs on unsupported operating systems.”{" "}
                        <Cite s={[S.proseries, S.lacerte]} />{" "}
                        Neither page says whether that includes Windows 10 with extra
                        updates, so ask Intuit before you count on an old computer. For older years, save the returns you must keep as PDFs on a supported, encrypted
                        computer. If you still need the old program and it opens without the internet, keep that computer offline, encrypted and locked away, and
                        write down why you have it.
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "What to write in your plan",
          body: (
            <>
              <P>
                Name the computer, how it gets updates, when that ends, and who replaces it by what date. Here is one filled in.
              </P>
              <Example title="A made-up office with ProSeries and two old computers">
                <P>
                  <strong className="text-white">Computers still on Windows 10.</strong>{" "}
                  As of December 21, 2026, two office computers run Windows 10: the front desk computer and the one in the storage
                  room.
                </P>
                <P>
                  The front desk computer runs Windows 10 Pro, version 22H2. It gets security updates through Microsoft&apos;s
                  business Extended Security Updates program. We paid for Years One and Two, and coverage ends October 12, 2027. On
                  December 21, Dana confirmed that build 19045.7943 was installed. Dana checks this on the first Monday of each
                  month and writes down the build number.
                </P>
                <P>
                  Intuit says the tax year 2026 ProSeries program can be installed on Windows 10, that Windows 10 is not
                  recommended, and that future years won&apos;t be supported. We read that on December 21, 2026.
                </P>
                <P>
                  PC Health Check says the front desk computer can&apos;t run Windows 11. Dana will replace it by June 30, 2027.
                </P>
                <P>
                  The storage room computer was getting no updates. On December 21 we moved its client files to the owner&apos;s
                  Windows 11 computer, checked that they opened, and disconnected it. Its drive will be destroyed by January 15,
                  2027, and we&apos;ll write that in our disposal log.
                </P>
              </Example>
              <CopyText title="Windows 10 paragraph for your plan" text={PLAN_LINE} />
              <P>
                Add the same computer to your risk list, with the same end date. Our{" "}
                <TextLink href="/blog/tax-office-risk-assessment-example">risk assessment example</TextLink>{" "}
                shows the layout. When the computer is gone, change the paragraph and keep the old copy with its dates.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

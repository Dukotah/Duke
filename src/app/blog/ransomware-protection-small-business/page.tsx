import { TextLink } from "@/components/compliance";
import { FTC_OFFICES, HEALTH } from "@/content/compliance/open";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { linkIsUp } from "../_guides/posting";
import { G } from "../_guides/sources";

const SLUG = "ransomware-protection-small-business";
export const metadata = guideMetadata(SLUG);

const CARD = `IF A COMPUTER SHOWS A RANSOM NOTE

1. Unplug the network cable and turn off Wi-Fi on that computer. If more than one shows it, unplug the router.
2. Leave the computers on.
3. Don't plug in the backup drive. Don't reply to the note. Don't pay.
4. Take a picture of the screen with your phone. Write down the time.
5. Call. Don't email.

Who makes the calls: [name, cell]     Backup person: [name, cell]
Insurance company, claims line: [number]     Policy number: [number]
IT person or company: [name, after-hours number]
Attorney: [name, number]
IRS Stakeholder Liaison: 202-317-4015 (if we e-file individual returns, by the next business day after we confirm it)
CISA: 844-729-2472, or cisa.gov/report
FBI: www.ic3.gov
Tax software company: [number]     Account number: [number]

Where the unplugged backup is kept: [place]
Who can open the online backup account: [names]
Last time we tested a backup: [date]

This card is kept: [by the phone] and [somewhere outside the office]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      lead="Ransomware is software that locks up your files and asks for money to unlock them. A backup it can't reach matters most. There's a card at the end to fill in and print before you need it."
      answer={
        <>
          If a ransom note is on a screen now, take that computer off the network and leave it on. Then phone your insurer, your IT
          person and an attorney. Don&apos;t pay, plug in a backup or wipe anything until you&apos;ve talked to them.
        </>
      }
      read="December 27, 2026"
      sources={[
        G.cisaRansomware, ...(HEALTH ? [G.hhsRansomware] : []), G.irs4557, G.irs1345, G.irsLiaison,
        G.safeguardsWho, G.ftcParts, G.caBreachLaw, ...(HEALTH ? [G.hipaaBreach] : []), G.fbi, G.oneDriveRestore,
      ]}
      related={[
        "how-to-back-up-your-small-business-data",
        "tax-office-data-breach-who-to-tell",
        "first-day-lost-laptop-suspicious-login",
        "why-your-business-needs-mfa",
      ]}
      next={{
        title: "Check your office before you need to",
        body: "We'll go through plain questions about your backups, logins and updates. You keep the list of what's in place and what isn't yet. If something is happening right now, call your insurer and your IT person first.",
      }}
      sections={[
        {
          title: "The first hour",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Cut the connection",
                    body: (
                      <p>
                        Unplug the network cable and turn off Wi-Fi on every computer that looks affected. If several are, unplug the
                        router or network box. CISA, the federal cybersecurity agency, puts this first.{" "}
                        <Cite s={G.cisaRansomware} />
                      </p>
                    ),
                  },
                  {
                    title: "Leave the computers on, if you can",
                    body: (
                      <p>
                        Turning one off can lose evidence. CISA says to power down only if you can&apos;t get it off the network any other
                        way.
                      </p>
                    ),
                  },
                  {
                    title: "Keep your backups away",
                    body: <p>Don&apos;t plug in a backup drive to check it. Pause any backup or sync that&apos;s still running.</p>,
                  },
                  {
                    title: "Take a picture of the screen",
                    body: <p>Get the whole message. Write down the time and which computers show it.</p>,
                  },
                  {
                    title: "Call, don't email",
                    body: (
                      <p>
                        Whoever did this may be reading your email. Call your insurer, then your IT person and your attorney. Ask the
                        insurer who should do the cleanup before you hire anyone.
                      </p>
                    ),
                  },
                  {
                    title: "Report it",
                    body: (
                      <p>
                        The IRS asks tax offices hit by ransomware to contact the FBI and CISA, as well as the IRS.{" "}
                        <Cite s={G.irs4557}>Publication 4557, page 11</Cite>{" "}You can file with <Src s={G.fbi} />, call CISA at
                        844-729-2472, and reach the IRS through your <Src s={G.irsLiaison}>Stakeholder Liaison</Src>.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                Some scary screens are only web pages. If a browser window says you have a virus and gives a number to call, don&apos;t
                call it or click anything in it. The IRS gives the same advice.{" "}
                <Cite s={G.irs4557}>Publication 4557, page 11</Cite>{" "}Ask your IT person to look. If your files won&apos;t open or have
                strange new names, treat it as real.
              </P>
            </>
          ),
        },
        {
          title: "What else to check that day",
          body: (
            <>
              <P>
                Use a phone or a computer that was never on the office network. For each place, write down what you saw and the time.
              </P>
              <Table
                caption="Places to check after ransomware, and what to look for"
                head={["Place", "What to look for", "What to do"]}
                body={[
                  [
                    "Other office computers and the server",
                    "Files that won't open, new file names, a note in the folders",
                    "Keep each one off the network until your IT person clears it, even if it looks fine.",
                  ],
                  [
                    "Synced folders, such as OneDrive",
                    "Many files changed at the same time",
                    <>
                      Don&apos;t delete anything. Your IT person may be able to go back to an earlier day. Microsoft lets you restore
                      a whole OneDrive to a date in the last 30 days, with a paid plan. <Cite s={G.oneDriveRestore} />
                    </>,
                  ],
                  [
                    "Email",
                    "Logins or sent messages you don't recognize",
                    <>
                      From a clean phone or computer, change the password and sign out every other device. Delete any forwarding rule
                      you didn&apos;t set, after you take a picture of it.
                      {linkIsUp("/blog/first-day-lost-laptop-suspicious-login") && (
                        <>
                          {" "}
                          <TextLink href="/blog/first-day-lost-laptop-suspicious-login#if-there-s-a-strange-login">All the steps for a
                          strange login</TextLink>
                        </>
                      )}
                    </>,
                  ],
                  [
                    "Tax software and your EFIN",
                    "Returns you didn't send",
                    <>
                      <TextLink href="/blog/efin-shows-too-many-returns">Compare your EFIN&apos;s count</TextLink> in e-Services with the
                      returns you sent, and tell the software company.
                    </>,
                  ],
                  [
                    "Online backup account",
                    "Whether copies from before that day are still there",
                    "Change the password from a clean computer. Don't start a restore yet.",
                  ],
                ]}
              />
            </>
          ),
        },
        {
          title: "Should you pay?",
          body: (
            <P>
              Don&apos;t decide alone, and don&apos;t reply to the message yet. Paying doesn&apos;t mean you&apos;ll get your files back, or that
              copies weren&apos;t kept. CISA suggests asking federal law enforcement first, because for some kinds of ransomware there may
              already be a way to unlock the files. <Cite s={G.cisaRansomware} />{" "}Talk to your insurer and attorney before anyone
              sends money, because a payment can raise legal and coverage questions.
            </P>
          ),
        },
        {
          title: "Is it a breach?",
          body: (
            <>
              <P>
                It may be, even if you get every file back. CISA says attackers sometimes copy the files before they lock them.{" "}
                <Cite s={G.cisaRansomware} />{" "}
                Encrypting your own computer doesn&apos;t settle it either. While someone is signed in, files open normally, for the
                ransomware too.
              </P>
              {HEALTH && (
                <P>
                  For offices covered by HIPAA, HHS says ransomware that locks up patient records is presumed to be a breach,
                  unless you can show a low chance that the information was compromised. <Cite s={[G.hhsRansomware, G.hipaaBreach]} />
                </P>
              )}
              <Named
                items={[
                  {
                    name: "The IRS, for tax offices that e-file individual returns",
                    body: (
                      <>
                        What you must report includes an event that can result in “misuse, modification, or destruction of taxpayer
                        information.” So tell your liaison about locked-up client files even if you don&apos;t think anyone copied them.
                        The limit is the next business day after you confirm it. <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
                      </>
                    ),
                  },
                  {
                    name: `The FTC, for ${FTC_OFFICES} offices`,
                    body: (
                      <>
                        This covers unencrypted information. The rule presumes it was taken once someone got into it without permission,
                        unless you have reliable evidence that it wasn&apos;t or couldn&apos;t reasonably have been. <Cite s={G.safeguardsWho}>16 CFR 314.2(m)</Cite>{" "}
                        If that covers 500 or more people, you must report it as soon as possible, and within 30 days of finding out.{" "}
                        <Cite s={G.ftcParts}>314.4(j)</Cite>
                      </>
                    ),
                  },
                  {
                    name: "Clients in California",
                    body: (
                      <>
                        You must tell residents whose unencrypted information was taken, or is reasonably believed to have been. The
                        limit is 30 days, with limited exceptions. The law doesn&apos;t mention ransomware, so ask your attorney how
                        it reads for you. <Cite s={G.caBreachLaw}>Civil Code 1798.82(a)</Cite>
                      </>
                    ),
                  },
                ]}
              />
              <P>
                Ask the experts your insurer sends to put in writing whether files were copied, and how they know. You&apos;ll need that
                answer for each notice. Tax offices can find the deadlines, the FTC form and what California&apos;s letter has to cover in{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "A made-up office, start to finish",
          body: (
            <Example title="Three people, one shared computer full of client files">
              <P>This office and its dates are invented. It e-files individual returns and holds files on about 900 people.</P>
              <List
                items={[
                  <><strong>Tuesday, February 9, 2027, 8:10.</strong>{" "}A preparer finds a note on her screen, and client files won&apos;t open. She unplugs her network cable, then the router. She leaves everything on.</>,
                  <><strong>8:20.</strong>{" "}She photographs the note, writes down the time and calls the owner, who has the printed card.</>,
                  <><strong>8:40.</strong>{" "}The owner calls the insurer. It names the company that will do the cleanup and an attorney to call.</>,
                  <><strong>11:00.</strong>{" "}From his phone, the owner checks the EFIN count and the online backup. Monday night&apos;s copy is there. He changes that password and restores nothing.</>,
                  <><strong>Same afternoon.</strong>{" "}The cleanup company confirms that someone got into the client folder. The owner calls the IRS liaison that day. The limit would have been Wednesday.</>,
                  <><strong>Friday, February 12.</strong>{" "}The company finds that the way in was a remote login with no second step. It turns that login off and starts rebuilding the computers.</>,
                  <><strong>Tuesday, February 16.</strong>{" "}The rebuilt computers get Monday night&apos;s copy, after the company checks it. The staff type in the work they did on paper that week.</>,
                  <><strong>Thursday, March 11.</strong>{" "}The last day for the FTC form and the California letters, counting 30 days from February 9. The company couldn&apos;t rule out that files were copied, so the office sent both the week before. More than 500 letters went to Californians, so the Attorney General got a sample within 15 days of mailing.</>,
                ]}
              />
            </Example>
          ),
        },
        {
          title: "Getting back to work",
          body: (
            <>
              <P>
                Wait for the insurer&apos;s experts to say they have the evidence they need. Then go in this order.
              </P>
              <Numbered
                items={[
                  {
                    title: "Find out how it got in, and close that gap",
                    body: (
                      <p>
                        The IRS tells offices to do this before they go back to preparing returns or get a new EFIN.{" "}
                        <Cite s={G.irs4557}>Publication 4557, page 12</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Wipe and rebuild the affected computers",
                    body: (
                      <p>
                        Deleting the ransom note or running a virus scan isn&apos;t enough, because other harmful software may have
                        come in first. Install Windows or macOS fresh, then your programs, then every update.
                      </p>
                    ),
                  },
                  {
                    title: "Change every password from a clean computer",
                    body: <p>Include email, tax software, the backup account, the router and remote access. Turn on the second step for each.</p>,
                  },
                  {
                    title: "Restore from a copy made before it happened",
                    body: (
                      <p>
                        Connect only computers that have been rebuilt or cleared. CISA warns against infecting clean systems again
                        during recovery. <Cite s={G.cisaRansomware} />{" "}Open returns from this year and last year to check them.
                      </p>
                    ),
                  },
                  {
                    title: "List what's missing",
                    body: (
                      <p>
                        If the backup has holes,{" "}
                        <TextLink href="/blog/first-day-lost-laptop-suspicious-login#getting-your-files-back">other places to look
                        for prior-year returns</TextLink>{" "}include your software company and IRS transcripts.
                      </p>
                    ),
                  },
                  {
                    title: "Update your security plan",
                    body: <p>Write down what happened, what you changed and who checked it. Keep it with your log of the day.</p>,
                  },
                ]}
              />
              {linkIsUp("/blog/efin-dropped-or-inactive") && (
                <P>
                  If returns are due while you&apos;re down, or the IRS turns your EFIN off,{" "}
                  <TextLink href="/blog/efin-dropped-or-inactive#if-returns-are-due-now">read what you can do about the deadline</TextLink>.
                </P>
              )}
            </>
          ),
        },
        {
          title: "What helps most beforehand",
          body: (
            <Numbered
              items={[
                {
                  title: "A backup it can't reach",
                  body: (
                    <p>
                      Some ransomware looks for backups and scrambles them too, so keep one copy unplugged or locked against changes.{" "}
                      <Cite s={G.cisaRansomware} />{" "}The IRS calls encrypted copies on a separate drive or in the cloud “your best
                      protection against ransomware attacks.” <Cite s={G.irs4557}>Publication 4557, page 7</Cite>{" "}
                      <TextLink href="/blog/how-to-back-up-your-small-business-data">How to set one up and test it</TextLink>
                    </p>
                  ),
                },
                {
                  title: "A second step on logins",
                  body: (
                    <p>
                      Email and remote access first. <TextLink href="/blog/why-your-business-needs-mfa">How to turn it on</TextLink>
                    </p>
                  ),
                },
                {
                  title: "Updates that install themselves",
                  body: (
                    <p>
                      Windows or Mac, the browser, and the router. Replace anything that no longer gets updates.
                      {linkIsUp("/blog/windows-10-tax-office") && (
                        <>
                          {" "}
                          <TextLink href="/blog/windows-10-tax-office">What that means for Windows 10</TextLink>
                        </>
                      )}
                    </p>
                  ),
                },
                {
                  title: "No open door for remote access",
                  body: (
                    <p>
                      Ask your IT person, “Can anyone on the internet reach the login screen of an office computer?” CISA says not to
                      leave remote desktop open that way. <Cite s={G.cisaRansomware} />
                    </p>
                  ),
                },
                {
                  title: "Everyday accounts without full control",
                  body: <p>Use a regular account for daily work and a separate one for installing software.</p>,
                },
                {
                  title: "People who speak up",
                  body: (
                    <p>
                      Show staff what a fake email looks like, and thank them for reporting one.
                      {linkIsUp("/blog/wisp-training-small-tax-office") && (
                        <>
                          {" "}
                          <TextLink href="/blog/wisp-training-small-tax-office">A 30-minute training to run</TextLink>
                        </>
                      )}
                    </p>
                  ),
                },
              ]}
            />
          ),
        },
        {
          title: "A card to fill in and print",
          body: (
            <>
              <P>
                Your files, and this page, may be out of reach that day. Filling this in takes about 15 minutes, by our estimate. Tax
                offices can add the longer{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell#a-contact-sheet-to-fill-in-and-print">breach contact
                sheet</TextLink>.
              </P>
              <CopyText title="Ransomware card" text={CARD} />
              <P>Check the phone numbers once a year, and tell everyone in the office where the card is.</P>
            </>
          ),
        },
      ]}
    />
  );
}

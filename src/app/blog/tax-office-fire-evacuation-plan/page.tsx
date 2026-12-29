import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Src, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "tax-office-fire-evacuation-plan";
export const metadata = guideMetadata(SLUG);

const S = {
  readyWildfires: { label: "Ready.gov on wildfires", href: "https://www.ready.gov/wildfires" },
  readyEvacuation: { label: "Ready.gov on evacuation", href: "https://www.ready.gov/evacuation" },
  readyRecovering: { label: "Ready.gov on recovering from a disaster", href: "https://www.ready.gov/recovering-disaster" },
  readyPapers: {
    label: "the Ready.gov sheet on saving wet papers",
    href: "https://www.ready.gov/sites/default/files/2026-08/ready-gov_rsl_save-your-family-treasures_documents-papers.pdf",
  },
  irsList: {
    label: "the IRS list of disaster tax relief",
    href: "https://www.irs.gov/newsroom/tax-relief-in-disaster-situations",
  },
  irsReminder: {
    label: "IRS news release IR-2026-104",
    href: "https://www.irs.gov/newsroom/irs-reminder-disaster-preparedness-starts-with-tax-records",
  },
  irsFaq: {
    label: "IRS questions and answers for disaster victims",
    href: "https://www.irs.gov/businesses/small-businesses-self-employed/faqs-for-disaster-victims",
  },
  irsBulk: {
    label: "the IRS page on bulk requests from practitioners",
    href: "https://www.irs.gov/tax-professionals/bulk-requests-from-practitioners-for-disaster-relief",
  },
  irsAffected: { label: "26 CFR 301.7508A-1", href: "https://www.ecfr.gov/current/title-26/section-301.7508A-1" },
  ftbRelief: {
    label: "the FTB's emergency tax relief page",
    href: "https://www.ftb.ca.gov/file/when-to-file/emergency-tax-relief.html",
  },
  ftbStorms: {
    label: "FTB answers on the 2022 to 2023 winter storms",
    href: "https://www.ftb.ca.gov/file/when-to-file/help-with-disaster-relief.html",
  },
} as const satisfies Record<string, Source>;

const CLIENT_NOTE = `Subject: Our office is closed because of the [fire / evacuation]

[Office name] had to close its office on [date]. Everyone here is safe. We are working from another place and can be reached at [office phone number] and through [portal name].

Please don't come to the office or leave papers there. Send documents through [portal name]. If you mailed something in the last week, please tell us what it was.

Your tax deadlines may not have changed. Please don't assume you have more time. We will tell you if yours moves.

We will not email or text you to ask for a password or to change where a refund or payment goes. If you get a message like that, call us at the number you already have.

Our next update will be on [day].`;

const PLAN = `IF WE HAVE TO LEAVE THE OFFICE

Last checked: [date], by [name]
Copies are kept: [at the office exit], [at each person's home], [online at ...]

Leave first
We leave at once if officials say to or if there is any danger. Nobody stays for files, and nobody goes back in. After leaving, everyone texts [name and phone]. If [name] doesn't answer, text [second person and phone].

Who decides to close early: [name]. Backup: [name].
We close early when: [an evacuation warning covers our address / roads are closing / the smoke makes it hard to work].

Grab list, only if there is time
1. [Work laptops and chargers]: [who]
2. [Phones or security keys used to sign in]: [who]
3. [Encrypted backup drive, kept in ...]: [who]
4. [Folder of client originals and signed forms not yet scanned, kept in ...]: [who]
5. [This page and the contact list]: [who]

Leave-locked list
[Client file cabinets]: locked. Key goes with [who].
[Desktops and server]: shut down.
[File room, windows and outside doors]: closed. Locked or unlocked, as our fire department advises: [which].
We do not take: [closed files, desktops, printers].

Where we work next
First choice: [place]. Second choice, in another direction: [place].
We use: [office laptops only].
Internet: [phone hotspot, or the home's password-protected Wi-Fi].
Nobody signs in to client systems on a family or borrowed computer.
Paper we carried out stays in [locked box or room] and never in a car.

Phone and mail
Office phone is sent to [number] by [who, how].
Mail is held or forwarded by [who].

Telling clients
[Name] sends the closure message through [portal or email] on day one. The [website and voicemail] say only that we are closed and how to reach us.
[Name] lists every deadline in the next 30 days, with the client's address and who holds the records.

Tax relief
[Name] checks the IRS disaster relief list and the state tax agency every [day or week].
IRS disaster hotline: 866-562-5227.

Going back
Nobody goes in until officials say it is safe. [Name] takes photos, then checks the cabinets, drives and computers against our lists.
If anything is missing, burned or was left open, [name] starts our data breach steps the same day.

Contacts
Tax software support: [phone]
IT help: [phone]
Insurer and policy number: [phone, number]
Landlord or building manager: [phone]
IRS Stakeholder Liaison: [phone or email]
Attorney: [phone]

Practice
We tested working away from the office and restoring a backup on [date]. What we fixed: [note].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          If you&apos;re told to leave, go now and leave the files. If you have ten safe minutes, take the work laptops, the
          phones you sign in with, the encrypted backup drive and any client originals, then lock up the rest. Work from an
          office laptop somewhere else, never from a family computer, and check the IRS disaster list before you tell anyone a
          deadline has moved.
        </>
      }
      lead={
        <>
          For small tax offices in fire country, or anywhere a building can close without warning. If it&apos;s happening today,
          start with the first section. If it isn&apos;t, copy the blank plan near the end.
        </>
      }
      read="December 28, 2026"
      sources={[
        S.readyWildfires, S.readyEvacuation, S.readyRecovering, S.readyPapers,
        S.irsList, S.irsReminder, S.irsFaq, S.irsBulk, S.irsAffected, S.ftbRelief, S.ftbStorms,
        G.irs4557, G.irs1345, G.irsTemplate, G.irsLiaison, G.safeguardsWho, G.ftcParts,
      ]}
      related={[
        "how-to-back-up-your-small-business-data",
        "home-based-tax-preparer-wisp",
        "paper-tax-files-security",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "Check the rest of your office before fire season" }}
      sections={[
        {
          title: "Ten minutes: what to grab, what to lock, when to leave",
          body: (
            <>
              <P>
                Ready.gov, the federal preparedness site, says: “Evacuate immediately if authorities tell you to do so.” If
                you&apos;re trapped, call 911. <Cite s={S.readyWildfires} />{" "}
                The lists below are only for when nobody has told you to go yet and there&apos;s no fire or smoke in the building.
                They&apos;re our suggestions.
              </P>
              <Table
                caption="What to take from a tax office in an evacuation, in order, and why"
                head={["Grab, in this order", "Why"]}
                body={[
                  ["Work laptops and chargers", "You can keep working, and nobody has to use a family computer."],
                  [
                    "The phone or security key you sign in with",
                    "Without it you may not get in to your tax software, email or portal.",
                  ],
                  [
                    "The encrypted backup drive",
                    "It may be the only copy of files kept on office computers. If it isn't encrypted, keep it with you the whole time.",
                  ],
                  [
                    "Client originals, and signed forms you haven't scanned",
                    "Passports, birth certificates and signed e-file forms are hard to replace. Keep them in one folder so you can pick it up.",
                  ],
                  ["Your printed contact list and plan", "The office computer and internet may be off."],
                ]}
              />
              <Table
                caption="What to lock or shut down in a tax office before an evacuation"
                head={["Leave it, but secure it", "How"]}
                body={[
                  ["Client file cabinets", "Clear the desks into them, lock them and take the key. Don't start packing boxes."],
                  [
                    "Desktops and the server",
                    "Shut them down fully. A locked screen isn't the same thing. Then unplug them if you can reach the plug safely.",
                  ],
                  [
                    "The file room, windows and outside doors",
                    <>
                      Close them all. Ready.gov tells people leaving home to lock up too. <Cite s={S.readyEvacuation} />{" "}
                      Some fire crews may want doors left unlocked so they can get in. Ask your fire department now, and follow
                      any order on the day. The locked cabinets matter either way.
                    </>,
                  ],
                ]}
              />
              <P>
                Take the papers with you into wherever you&apos;re staying. The IRS sample security plan says papers and
                devices with client information shouldn&apos;t be left unattended in an employee&apos;s car or home. <Cite s={G.irsTemplate}>Publication 5708, page 9</Cite>
              </P>
              <P>
                If you left without any of this, don&apos;t go back for it. Ready.gov says not to return until authorities say
                it&apos;s safe. <Cite s={S.readyWildfires} />
              </P>
            </>
          ),
        },
        {
          title: "How to work from a relative's house without spreading client files",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Use an office computer",
                    body: (
                      <p>
                        Don&apos;t sign in to tax software, email or your portal on the family computer, and don&apos;t copy files to
                        it. You can&apos;t tell what else is on it, and downloads and saved passwords can stay behind.
                      </p>
                    ),
                  },
                  {
                    title: "If you have no office computer, get one first",
                    body: (
                      <p>
                        Buy one or have your IT person bring one, and{" "}
                        <TextLink href="/blog/new-computer-tax-office">set it up before client files go on it</TextLink>. Until then
                        you can still call clients, write down deadlines and watch for IRS news.
                      </p>
                    ),
                  },
                  {
                    title: "Choose the internet connection",
                    body: (
                      <p>
                        Use your phone&apos;s hotspot, or the home&apos;s Wi-Fi if it has a password. The IRS says not to use public
                        Wi-Fi, such as at a coffee shop, for business email or sensitive documents.{" "}
                        <Cite s={G.irs4557}>Publication 4557, page 7</Cite>{" "}
                        Treat a shelter or hotel network as public too.
                      </p>
                    ),
                  },
                  {
                    title: "Check what you can reach",
                    body: (
                      <p>
                        Online tax software should open as usual. If your files are on an office computer that&apos;s off or has no
                        power, you can&apos;t connect to it from outside. You&apos;ll need your backup.{" "}
                        <TextLink href="/blog/how-to-back-up-your-small-business-data">How to set one up and test it</TextLink>
                      </p>
                    ),
                  },
                  {
                    title: "Keep papers, screens and calls private",
                    body: (
                      <p>
                        Pick one room, or one box that locks. Lock the screen when you get up. Take client calls behind a closed door.
                        Our <TextLink href="/blog/home-based-tax-preparer-wisp">guide to working from home</TextLink>{" "}
                        covers this in more detail.
                      </p>
                    ),
                  },
                  {
                    title: "Redirect the phone and the mail",
                    body: (
                      <p>
                        Send the office line to a phone you have with you. Ask the post office to hold or forward the mail, because
                        W-2s and IRS letters may sit in an unwatched box.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If you e-file, the IRS still expects you to be able to reach certain records while you&apos;re closed. It lets you
                keep them “at a location that allows the Responsible Official to readily access the material during any period the
                office is closed.” Those records include signed Forms 8879 and copies of W-2s. The Responsible Official is
                named on your IRS e-file application. The IRS also accepts scanned copies if they&apos;re complete and easy to
                read. <Cite s={G.irs1345}>Publication 1345, page 20</Cite>{" "}
                Scans in secure online storage can be opened from anywhere.
              </P>
            </>
          ),
        },
        {
          title: "What to tell clients when the office is closed",
          body: (
            <>
              <P>
                Send one short message on the first day. If you email it, send it to each client separately or use the Bcc line, so
                clients don&apos;t see each other&apos;s addresses. Take out anything that isn&apos;t true for you.
              </P>
              <CopyText title="Message to clients" text={CLIENT_NOTE} />
              <P>
                On your website and voicemail, say only that the office is closed and how to reach you. Don&apos;t announce that the
                building is empty or that files are inside.
              </P>
              <P>
                Then list every client with a deadline in the next 30 days. Beside each name, write where the client lives, where
                the records are, and whether you can still file on time. You&apos;ll need that list for the next section.
              </P>
            </>
          ),
        },
        {
          title: "Do clients get more time if their preparer is in the disaster area?",
          body: (
            <>
              <P>
                They can, but only after the IRS announces relief for your area, and only for deadlines inside the dates it
                gives. Being evacuated doesn&apos;t move a deadline by itself. Look for your county and the dates on{" "}
                <Src s={S.irsList} />.
              </P>
              <Table
                caption="Who gets IRS disaster relief when a tax office is in a covered disaster area, and what to do"
                head={["The situation", "What the IRS says", "What to do"]}
                body={[
                  [
                    "The client's IRS address is in the covered area",
                    <>
                      Relief is automatic “in many cases.” The client generally doesn&apos;t have to contact the IRS.{" "}
                      <Cite s={S.irsReminder} />
                    </>,
                    "Check that the client's county, form and deadline are covered. If a penalty notice comes anyway, call the number on it.",
                  ],
                  [
                    "The client is outside the covered area, but the preparer is inside it and can't file or pay for them",
                    <>
                      The client may qualify, but has to ask. <Cite s={S.irsFaq} />
                    </>,
                    "The client calls 866-562-5227, says the needed records are in a covered disaster area, and gives the FEMA disaster number for your area. Send them that number.",
                  ],
                  [
                    "The preparer wants to ask for up to nine clients who live outside the area",
                    <>
                      You can call for them. The IRS will check that you have a power of attorney for each one.{" "}
                      <Cite s={S.irsBulk} />
                    </>,
                    "Call 866-562-5227. If a power of attorney isn't on file yet, ask whether you can fax it.",
                  ],
                  [
                    "The preparer wants to ask for ten or more clients who live outside the area",
                    <>
                      You can send one list of their tax ID numbers with a cover letter. <Cite s={S.irsBulk} />
                    </>,
                    "Follow the IRS page exactly, and leave out clients who live inside the area. Read our warning about unencrypted drives first.",
                  ],
                  [
                    "No relief has been announced",
                    <>
                      The IRS publishes a notice when it moves deadlines for a disaster.{" "}
                      <Cite s={S.irsAffected}>26 CFR 301.7508A-1(e)</Cite>
                    </>,
                    <>
                      Treat the normal deadlines as unchanged. File on time from where you are, or{" "}
                      <TextLink href="/blog/tax-software-down-at-the-deadline">see what you can file without your software</TextLink>.
                    </>,
                  ],
                ]}
              />
              <P>
                The regulation behind this counts someone as affected if records they need to meet a tax deadline are in the covered
                area, even if they live elsewhere. <Cite s={S.irsAffected}>26 CFR 301.7508A-1(d)(1)</Cite>{" "}
                The IRS questions and answers add that the preparer is “unable to file returns or make payments” because of the
                disaster. <Cite s={S.irsFaq} />{" "}
                So if you have the records and can work, the safe course is to file on time.
              </P>
              <H>Before you mail a list of Social Security numbers</H>
              <P>
                For ten or more clients, the IRS asks for a spreadsheet on a USB drive, CD or DVD, and says: “Make sure media devices
                are not encrypted or password protected.” The page also gives a fax number, 855-863-1257, and says the IRS
                doesn&apos;t confirm that a fax arrived. <Cite s={S.irsBulk} />
              </P>
              <P>
                An unencrypted drive can be read by anyone who finds it. The FTC rule tells you to encrypt client information. Where
                that isn&apos;t feasible, you may use another effective protection that the person in charge of your security plan has
                reviewed and approved.{" "}
                <Cite s={G.ftcParts}>16 CFR 314.4(c)(3)</Cite>{" "}
                We suggest calling the hotline first to ask about other ways. Clients can also call for themselves. If you do mail a
                drive, use a new one, put only the two columns the IRS asks for on it, send it with tracking, and write down who
                approved it and why.
              </P>
              <H>California returns</H>
              <P>
                Check the state separately. The Franchise Tax Board (FTB) says California may give more time after a disaster
                declared by the federal or state government. <Cite s={S.ftbRelief} />{" "}
                After the 2022 to 2023 winter storms, it said a client outside the area still qualified if the needed records were
                with a preparer inside it, and suggested keeping proof. <Cite s={S.ftbStorms}>Question 4</Cite>{" "}
                That answer was about those storms, so look for the one about yours.
              </P>
            </>
          ),
        },
        {
          title: "What to do with smoke or water damaged client files",
          body: (
            <>
              <P>
                Wait until officials say you can go in. After a wildfire the ground can hold pockets of heat that burn you, so
                Ready.gov says to avoid hot ash and smoldering debris. <Cite s={S.readyWildfires} />{" "}
                If you smell gas or see damaged wiring, stay out and report it. If a safe has been through a fire, ask the fire
                department before you open it.
              </P>
              <Numbered
                items={[
                  {
                    title: "Take photos before you clean up",
                    body: (
                      <p>
                        Your insurer will want them. Make a list of the damage too. <Cite s={S.readyRecovering} />{" "}
                        Keep client names and numbers out of the pictures.
                      </p>
                    ),
                  },
                  {
                    title: "Don't pull wet pages apart",
                    body: (
                      <p>
                        Wet sheets tear easily. If you have a few, dry them flat, in piles no more than a quarter inch thick. If you
                        have many, put freezer or wax paper between quarter-inch piles, wrap them and freeze them. They dry slowly
                        there, over weeks or months. Wear gloves, and a mask if there&apos;s mold. <Cite s={S.readyPapers} />{" "}
                        Keep them, freezer included, where only your staff can get at them.
                      </p>
                    ),
                  },
                  {
                    title: "Get help with charred or sooty originals",
                    body: (
                      <p>
                        The federal sheet covers water, not soot. Ask a document restoration company before you wipe anything. It
                        will be handling client information, so check how it protects papers and put that in the contract. The FTC
                        rule requires this for any service provider that gets access.{" "}
                        <Cite s={G.ftcParts}>16 CFR 314.4(f)</Cite>
                      </p>
                    ),
                  },
                  {
                    title: "Leave damaged computers off",
                    body: (
                      <p>
                        Don&apos;t plug in or turn on a computer or drive that got hot, wet or sooty. Ask an IT or data recovery company
                        to look at it. A dead computer may still hold readable files, so don&apos;t put it out with the debris.
                      </p>
                    ),
                  },
                  {
                    title: "List what's gone, then replace it",
                    body: (
                      <p>
                        Write down whose files were lost and which ones. The IRS says disaster victims or their authorized
                        preparer can get a fast, free tax return transcript through its disaster hotline, 866-562-5227. <Cite s={S.irsFaq} />{" "}
                        Ask clients for new copies of the rest.
                      </p>
                    ),
                  },
                  {
                    title: "Shred what you can't save",
                    body: (
                      <p>
                        Don&apos;t put it in a dumpster or debris pile. First check that you don&apos;t still have to keep it. Then{" "}
                        <TextLink href="/blog/shred-client-files-and-wipe-computers">destroy it the way you would any client file</TextLink>.
                      </p>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "What if client files were stolen, lost or burned while you were out?",
          body: (
            <>
              <P>
                On your first visit back, compare the cabinets, computers and drives with your lists. Look for forced locks, open
                drawers and anything that moved. If a computer looks tampered with, leave it alone and call your IT person.
              </P>
              <Named
                items={[
                  {
                    name: "Something is missing, or a stranger could have gone through the files",
                    body: (
                      <>
                        Start your data breach steps that day. The FTC must be told if someone got unencrypted information about 500
                        or more people without permission. Paper counts. If someone had access to the files, the rule presumes they
                        got the information, unless you have reliable evidence that they didn&apos;t.{" "}
                        <Cite s={[G.safeguardsWho, G.ftcParts]} />{" "}
                        State rules are separate.{" "}
                        <TextLink href="/blog/tax-office-data-breach-who-to-tell">Who to tell, and by when</TextLink>
                      </>
                    ),
                  },
                  {
                    name: "You e-file individual returns and confirm a security incident",
                    body: (
                      <>
                        Report it to the IRS as soon as you can, and no later than the next business day after you confirm it. The
                        IRS counts any event that can result in an unauthorized “disclosure, misuse, modification, or destruction of
                        taxpayer information.” <Cite s={G.irs1345}>Publication 1345, page 6</Cite>
                      </>
                    ),
                  },
                  {
                    name: "The files burned, and nobody took anything",
                    body: (
                      <>
                        We found no IRS statement on whether a wildfire alone counts as an incident to report. IRS
                        advice elsewhere is to report “data losses or thefts immediately.”{" "}
                        <Cite s={G.irs4557}>Publication 4557, page 11</Cite>{" "}
                        So call or email your <Src s={G.irsLiaison}>IRS Stakeholder Liaison</Src>, the local IRS contact for tax
                        professionals. Say what was lost and ask if it needs a report. Write down the answer. Ask an attorney
                        about state law.
                      </>
                    ),
                  },
                ]}
              />
            </>
          ),
        },
        {
          title: "An evacuation plan for a tax office, filled in and blank",
          body: (
            <>
              <Example title="Example: Manzanita Tax, a made-up office">
                <P>
                  This office and its people are invented. Three people work in a rented suite in a Northern California foothill
                  town. They use online tax software, and they still have eight cabinets of paper.
                </P>
                <P><strong className="text-white">Last checked:</strong>{" "}June 1, by Ana. Copies are by the back door, at all three homes and in online storage.</P>
                <P>
                  <strong className="text-white">Leave first.</strong>{" "}We go at once if officials say so or if there&apos;s any danger. Nobody
                  goes back in. Everyone texts Ana after leaving. If she doesn&apos;t answer, they text Ben.
                </P>
                <P>
                  <strong className="text-white">Closing early.</strong>{" "}Ana decides, or Ben if she&apos;s away. We close when an
                  evacuation warning covers our address, without waiting for the order.
                </P>
                <P><strong className="text-white">Grab list, if there&apos;s time</strong></P>
                <List
                  items={[
                    "Three work laptops and chargers: each person takes their own",
                    "Sign-in phones: each person. Ana also takes the spare security key from the lockbox",
                    "Encrypted backup drive, in the lockbox: Ana",
                    "Red folder, in the top drawer by the back door, with client passports and signed forms not yet scanned: Carol",
                    "This page and the contact card, in the front of the red folder: Carol",
                  ]}
                />
                <P><strong className="text-white">Leave-locked list</strong></P>
                <List
                  items={[
                    "Eight file cabinets: Ben clears the desks into them and locks them. The key goes with him",
                    "Front desk computer and scanner computer: Carol shuts them down",
                    "File room, windows and both outside doors: Ben closes them, last one out. We asked our fire department in May whether to lock the outside doors. The answer is on the contact card",
                    "We don't take closed files, desktops or the printer",
                  ]}
                />
                <P>
                  <strong className="text-white">Where we work next.</strong>{" "}Ana&apos;s sister&apos;s spare room, down in the valley. If
                  that way is closed, Ben&apos;s house on the other side of the ridge. We use our own laptops and phone hotspots.
                  Nobody signs in on a family computer. The red folder and drive stay in a locking file box indoors, never in a car.
                </P>
                <P>
                  <strong className="text-white">Phone and mail.</strong>{" "}Carol forwards the office line to her work phone and asks the
                  post office to hold the mail.
                </P>
                <P>
                  <strong className="text-white">Clients.</strong>{" "}Carol sends the closure message through the portal on day one. Ben lists
                  every deadline in the next 30 days, with each client&apos;s county.
                </P>
                <P>
                  <strong className="text-white">Tax relief.</strong>{" "}Ben checks the IRS disaster list and the FTB each morning. For clients
                  outside the area, he first sees if we can file on time. If not, he calls the IRS at 866-562-5227.
                </P>
                <P>
                  <strong className="text-white">Going back.</strong>{" "}Only when officials say it&apos;s safe. Ana takes photos and checks the
                  cabinets and computers against our device and file lists. If anything is missing, burned or was left open, she starts
                  our data breach steps that day.
                </P>
                <P>
                  <strong className="text-white">Practice.</strong>{" "}On May 20 we all worked from home for a morning, and Ana restored one file from the backup. Carol couldn&apos;t sign in
                  because her code went to a desk phone. We moved it to her work phone and tested again on May 22.
                </P>
              </Example>
              <CopyText title="Blank evacuation plan" text={PLAN} />
              <P>
                Allow about an hour to fill it in, by our estimate. Print it on one sheet, front and back. Don&apos;t write passwords, sign-in codes or client names on
                it. Check it each year before fire season, and when someone joins or leaves. For the practice run, have everyone work
                away from the office for a morning and restore one file from the backup.
              </P>
            </>
          ),
        },
        {
          title: "Does a tax office have to have a disaster plan?",
          body: (
            <>
              <P>
                The FTC Safeguards Rule, which covers tax preparers, never mentions fires or evacuations. It does say to base your
                security program on the risks you can reasonably foresee, including ones that could lead to the “destruction” of
                client information. <Cite s={G.ftcParts}>16 CFR 314.4(b)</Cite>{" "}
                If your office is in fire country, we think fire belongs on that list.
              </P>
              <P>
                IRS publications say more. A checklist of FTC suggestions that the IRS reprints includes protecting storage areas from
                “physical hazards, like fire or floods.”{" "}
                <Cite s={G.irs4557}>Publication 4557, page 15</Cite>{" "}
                The IRS sample plan booklet recommends keeping a copy of your written security plan away from the office or online, in case of a disaster.{" "}
                <Cite s={G.irsTemplate}>Publication 5708, page 3</Cite>
              </P>
              <P>
                Keep the evacuation page with that plan. If you don&apos;t have one yet, start with{" "}
                <TextLink href="/blog/what-is-a-wisp">what a written security plan is and who needs one</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

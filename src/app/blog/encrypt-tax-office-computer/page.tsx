import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Cite, CopyText, Example, H, List, Named, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "encrypt-tax-office-computer";
export const metadata = guideMetadata(SLUG);

const BITLOCKER = "https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker";
const WINDOWS = "https://support.microsoft.com/en-us/windows/security/encryption";

const S = {
  deviceEncryption: { label: "Microsoft on Device Encryption", href: `${WINDOWS}/device-encryption-in-windows` },
  bitlocker: { label: "Microsoft on BitLocker Drive Encryption", href: `${WINDOWS}/bitlocker-drive-encryption` },
  backUpKey: { label: "Microsoft on backing up the key", href: `${WINDOWS}/back-up-your-bitlocker-recovery-key` },
  findKey: { label: "Microsoft on finding the key", href: `${WINDOWS}/find-your-bitlocker-recovery-key` },
  windowsEdition: {
    label: "Microsoft on finding your Windows edition",
    href: "https://support.microsoft.com/en-us/windows/experience/find-information-about-your-windows-device",
  },
  overview: { label: "Microsoft's BitLocker overview", href: `${BITLOCKER}/` },
  questions: { label: "Microsoft's BitLocker questions", href: `${BITLOCKER}/faq` },
  operations: { label: "Microsoft's BitLocker operations guide", href: `${BITLOCKER}/operations-guide` },
  recovery: { label: "Microsoft on BitLocker recovery", href: `${BITLOCKER}/recovery-overview` },
  secureBoot: {
    label: "Microsoft on new Secure Boot certificates",
    href: "https://support.microsoft.com/en-us/servicing/os/secure-boot/2025/06/windows-devices-for-home-users-businesses-and-schools-with-microsoft-managed-updates",
  },
  server: { label: "Microsoft on BitLocker for Windows Server", href: `${BITLOCKER}/install-server` },
  fileVault: {
    label: "Apple on FileVault",
    href: "https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac",
  },
  timeMachine: {
    label: "Apple on Time Machine backup disks",
    href: "https://support.apple.com/guide/mac-help/choose-a-backup-disk-set-encryption-options-mh11421/mac",
  },
  iphone: { label: "Apple on iPhone passcodes", href: "https://support.apple.com/guide/iphone/set-a-passcode-iph14a867ae/ios" },
  pixel: { label: "Google on Pixel encryption", href: "https://support.google.com/pixelphone/answer/2844831" },
  lacerteError: {
    label: "Intuit on the Lacerte “encrypted” error",
    href: "https://accountants.intuit.com/support/en-us/help-article/data-security/troubleshooting-error-unable-access-encrypted-tax/L1esPxDJY_US_en_US",
  },
} as const satisfies Record<string, Source>;

const DEVICE_LIST = `ENCRYPTION LIST

Office: [name]
Checked by: [name]    Date: [date]
Next check: [date], and whenever we add or replace a device

For each device, write:
Device and who uses it: [for example, front desk laptop, Dana]
Client information on it: [what]
Encryption: [name of the feature, and on / off / suspended]
How we checked: [screen we looked at, and the date]
Where the key is kept: [the place or account. Never write the key itself here]
Who can get to the key: [names]
Key checked from another device: [date]
Exception, if not encrypted: [date the exception was approved]`;

const EXCEPTION = `ENCRYPTION EXCEPTION (16 CFR 314.4(c)(3))

Device: Shared storage box in the back office. It holds scanned client documents for [years].

Why encryption isn't feasible now: The maker's instructions for this model say it can't encrypt stored files. [Name] checked this on [date]. A replacement that can encrypt them is ordered and due on [date].

What we do instead:
1. The box is in a locked closet. Only [names] have a key.
2. Each person has their own login and can open only the folders they need.
3. The box can't be reached from the internet.
4. Its backup copy is encrypted and kept in [place].
5. No new client files are saved to it after [date].

Why we think this works: [what could still go wrong, and how these steps deal with it]

When this ends: The files move to the encrypted replacement by [date]. Then we erase the old box and have its drives destroyed.

Reviewed and approved by our Qualified Individual: [name]
Signed: [signature]    Date: [date]
Next look at this exception: [date]`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Yes. The FTC Safeguards Rule covers client files sitting on a computer as well as files you send, and having fewer
          than 5,000 clients doesn&apos;t change that. The one exception is where encryption isn&apos;t feasible and your
          Qualified Individual, the person in charge of security, approves other protection that works.
        </>
      }
      lead={
        <>
          For small tax offices that keep client files on their own computers. You may already have what you need, switched
          off. The part to be careful with is the recovery key.
        </>
      }
      sources={[
        G.ftcParts,
        G.ftcExempt,
        G.safeguardsWho,
        G.ftcRulemaking,
        G.irs4557,
        ...Object.values(S),
      ]}
      read="December 27, 2026"
      related={[
        "first-day-lost-laptop-suspicious-login",
        "how-to-back-up-your-small-business-data",
        "mfa-for-tax-preparers-which-logins",
        "under-5000-clients-ftc-safeguards",
      ]}
      next={{ title: "Find out what else your office needs" }}
      sections={[
        {
          title: "What the rule says",
          body: (
            <>
              <P>
                Encryption scrambles files so they can&apos;t be read without a key. The rule tells you to “protect by
                encryption all customer information held or transmitted by you both in transit over external networks and at
                rest.” At rest means stored: on a laptop, a desktop, a server or a backup drive.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3)</Cite>
              </P>
              <P>
                The exemption for offices with information on fewer than 5,000 consumers lists the parts it removes, and this
                isn&apos;t one of them. <Cite s={G.ftcExempt} />{" "}
                The IRS gives the same advice: “Use drive encryption to lock
                files and all devices.” <Cite s={G.irs4557} />
              </P>
              <P>
                A Windows password alone doesn&apos;t do this. Microsoft warns that a thief can move the drive to a different
                computer to get at the data. Encryption is what stops that. <Cite s={S.overview} />
              </P>
              <P>
                Your tax software may encrypt its own files. That doesn&apos;t cover the PDFs, scans and downloads saved
                elsewhere on the computer. Encrypting the whole drive does.
              </P>
            </>
          ),
        },
        {
          title: "Is it already on?",
          body: (
            <>
              <P>
                Checking one computer takes about five minutes, by our estimate. On Windows, first find out which edition you
                have. Right-click Start, choose Settings, then System, then About, and look under Windows specifications.{" "}
                <Cite s={S.windowsEdition} />
              </P>
              <Named
                items={[
                  {
                    name: "Windows Home",
                    body: (
                      <>
                        Sign in with an administrator account. Open Settings, then Privacy &amp; security, then Device
                        encryption. If the switch is on, the built-in drives are covered, unless
                        everyone signs in with a local account (explained below). If you don&apos;t see the page, the
                        feature isn&apos;t available on that computer, or your account isn&apos;t an administrator. Windows 10 menus look a
                        little different, so type “device encryption” in the search box there.{" "}
                        <Cite s={S.deviceEncryption} />
                      </>
                    ),
                  },
                  {
                    name: "Windows Pro",
                    body: (
                      <>
                        Sign in with an administrator account. Click Start, type BitLocker and choose Manage BitLocker. Look for “On” beside every drive.
                        “Suspended” and “Waiting for activation” mean the drive isn&apos;t protected yet.{" "}
                        <Cite s={[S.bitlocker, S.operations]} />
                      </>
                    ),
                  },
                  {
                    name: "Mac",
                    body: (
                      <>
                        Open the Apple menu, then System Settings, then Privacy &amp; Security, then FileVault. Newer Macs
                        encrypt the drive automatically, but Apple says turning on FileVault is what keeps someone from getting
                        to your data without your password. <Cite s={S.fileVault} />
                      </>
                    ),
                  },
                ]}
              />
              <H>If Windows Home doesn&apos;t offer it</H>
              <P>
                Click Start, type System Information, right-click it and choose Run as administrator. Find the line “Automatic
                Device Encryption Support” or “Device Encryption Support.” It gives the reason, such as a security chip (TPM)
                that is missing or turned off. <Cite s={S.deviceEncryption} />{" "}
                Show that line to your IT person, because some
                of these are settings they can change. If not, the choices include moving to Windows Pro, or{" "}
                <TextLink href="/blog/new-computer-tax-office">moving client files to a computer</TextLink>{" "}
                that can be encrypted. Before you pay for Pro, ask whether BitLocker will work on that
                computer.
              </P>
              <P>
                Check how you sign in, too. Device Encryption doesn&apos;t turn on by itself with a local account, meaning one that
                isn&apos;t a Microsoft, work or school account. Microsoft says a device with only local accounts “remains
                unprotected even though the data is encrypted.” Signing in as an administrator with a Microsoft account fixes
                that. <Cite s={[S.deviceEncryption, S.overview]} />
              </P>
            </>
          ),
        },
        {
          title: "Turn it on in a safe order",
          body: (
            <>
              <P>
                The recovery key is a long code that opens the drive when the computer can&apos;t unlock it the normal way. On
                Windows it has 48 digits. Microsoft says it can&apos;t “retrieve, provide, or recreate” a lost one. If you
                can&apos;t find the key or undo the change that caused the lockout, you have to reset the computer, which
                removes your files. <Cite s={S.findKey} />{" "}
                On a Mac, if you lose both your login password and your recovery key, Apple says your files are lost for good.{" "}
                <Cite s={S.fileVault} />
              </P>
              <P>So the backup comes first, and the key gets saved somewhere other than the computer.</P>
              <Numbered
                items={[
                  {
                    title: "Pick a quiet day and make a backup",
                    body: (
                      <p>
                        Back up your client files and tax software data. Open a few files from the backup to prove it works.{" "}
                        <TextLink href="/blog/how-to-back-up-your-small-business-data">How to back up and test it</TextLink>.
                      </p>
                    ),
                  },
                  {
                    title: "Decide where the key will live",
                    body: (
                      <p>
                        Use an account the owner controls, plus a printed copy in a locked place away from the computer.
                        Don&apos;t use a former helper&apos;s account. Don&apos;t tape the key to the laptop or keep it in the
                        laptop bag.
                      </p>
                    ),
                  },
                  {
                    title: "Plug the computer in and turn encryption on",
                    body: (
                      <>
                        <p>
                          On Windows Home, sign in with the owner&apos;s Microsoft account, as an administrator, and turn on the
                          Device encryption switch. The key goes to that account. <Cite s={S.overview} />
                        </p>
                        <p>
                          On Windows Pro, choose Turn on BitLocker beside the drive. It asks where to back up the key before it
                          starts. <Cite s={S.bitlocker} />
                        </p>
                        <p>
                          On a Mac, turn on FileVault and choose either your iCloud account or a recovery key you write down.{" "}
                          <Cite s={S.fileVault} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Prove you can get the key without that computer",
                    body: (
                      <>
                        <p>
                          For a Microsoft account, go to aka.ms/myrecoverykey on a different device and sign in. A work or school
                          account uses aka.ms/aadrecoverykey. If someone else set up the computer, the key may be in their
                          account. <Cite s={S.findKey} />
                        </p>
                        <p>
                          Print the key or copy it exactly, and put it in the locked place. On Windows Pro you can make another copy at any
                          time: open Manage BitLocker and choose “Back up your recovery key.” <Cite s={S.backUpKey} />
                        </p>
                      </>
                    ),
                  },
                  {
                    title: "Let it finish",
                    body: (
                      <p>
                        You can keep working on Windows while the drive is encrypted. If the computer is turned off, BitLocker
                        picks up where it stopped. <Cite s={[S.bitlocker, S.questions]} />
                      </p>
                    ),
                  },
                  {
                    title: "Restart and test your tax software",
                    body: (
                      <p>
                        Open the program, open a return from this year and one from last year, print one to PDF, and run a
                        backup. Then check the encryption screen again and write the result on your device list.
                      </p>
                    ),
                  },
                ]}
              />
              <P>
                If encryption was already on when you checked, do steps 1, 2 and 4 today. You may have a key you&apos;ve never seen.
              </P>
            </>
          ),
        },
        {
          title: "Will it break your tax software?",
          body: (
            <>
              <P>
                We don&apos;t know of a tax program that drive encryption breaks, but we can&apos;t promise yours is fine. In a
                web search on December 27, 2026, we found no help page from Intuit, Drake or Thomson Reuters that answers the
                question. We didn&apos;t check every page on their sites. Ask your software&apos;s support line, and save the
                answer.
              </P>
              <P>
                BitLocker unlocks the data as programs ask for it, so you open files the usual way. Microsoft describes the
                slowdown as typically small. <Cite s={S.questions} />
              </P>
              <P>
                In public forum threads for ProSeries and Lacerte users, some people say they use BitLocker with no trouble.
                One describes being locked out of a computer and its files. Another quotes a support reply from a different
                tax software company, saying it might ask a customer to turn BitLocker off while it looks into a problem.
                We haven&apos;t confirmed any of these accounts.
              </P>
              <P>
                One Lacerte message sounds related: “Unable to access encrypted Lacerte Tax data.” Intuit&apos;s list of
                common causes includes ransomware, file syncing, antivirus scanning and damaged files. It
                doesn&apos;t mention BitLocker. If you see that message, call your IT person before you blame drive encryption.{" "}
                <Cite s={S.lacerteError} />
              </P>
            </>
          ),
        },
        {
          title: "Check every device, not only the laptop",
          body: (
            <>
              <P>
                Go through everything that holds client files. The key column matters as much as the check.
              </P>
              <Table
                caption="How to check encryption on each device, and where its key is kept"
                head={["Device", "How to check", "Where the key is"]}
                body={[
                  [
                    "Windows laptop or desktop",
                    "Device encryption in Settings on Home, or Manage BitLocker on Pro. A desktop needs it too, because the rule covers all stored client information.",
                    <>
                      A Microsoft, work or school account, a printout, a file or a USB stick. <Cite s={S.findKey} />
                    </>,
                  ],
                  [
                    "Mac",
                    "FileVault, under Privacy & Security.",
                    <>
                      Your iCloud account, or a recovery key you wrote down. <Cite s={S.fileVault} />
                    </>,
                  ],
                  [
                    "iPhone",
                    <>
                      Make sure it asks for a passcode. Setting one turns on encryption, though Apple says some apps may opt
                      out. <Cite s={S.iphone} />
                    </>,
                    "Your passcode opens it. There's no separate key to file.",
                  ],
                  [
                    "Android phone",
                    <>
                      Google says all Pixel phones are encrypted by default. On another brand, search Settings for
                      “encryption” or ask the maker. Set a screen lock either way. <Cite s={S.pixel} />
                    </>,
                    "Your PIN, pattern or password opens it.",
                  ],
                  [
                    "Backup drive or USB stick, Windows",
                    <>
                      Device Encryption doesn&apos;t cover external drives. On Pro, plug the drive in and look under “Removable
                      data drives” in Manage BitLocker. On Home, you need a different tool or a drive with its own encryption.{" "}
                      <Cite s={[S.overview, S.bitlocker]} />
                    </>,
                    "The password you set, plus a recovery key in your Microsoft account, a file or a printout.",
                  ],
                  [
                    "Backup drive, Mac",
                    <>
                      Time Machine asks whether to encrypt when you set up the disk. Read any erase warning before you click.{" "}
                      <Cite s={S.timeMachine} />
                    </>,
                    "The backup password you chose. Keep it somewhere other than that Mac.",
                  ],
                  [
                    "Office server",
                    <>
                      Ask your IT person to show you. Windows Server doesn&apos;t come with BitLocker installed, so don&apos;t
                      assume. <Cite s={S.server} />
                    </>,
                    "Ask where it is, and get your own copy. Your IT company shouldn't hold the only one.",
                  ],
                  [
                    "Client portal, online tax software or cloud storage",
                    <>
                      Look for the company&apos;s written statement that stored files are encrypted. The FTC says you must
                      require this of a company that stores client information for you, and check from time to time that it
                      still does it. <Cite s={G.ftcRulemaking}>The FTC&apos;s 2021 explanation</Cite>
                    </>,
                    "The company usually holds it. Your part is a strong login with a second step.",
                  ],
                ]}
              />
              <Example title="A filled-in list for a made-up office">
                <P>This two-person office is invented. It lists where each key is kept, and never the key itself.</P>
                <List
                  items={[
                    "Owner's laptop, Windows Pro: BitLocker on. Key in the owner's Microsoft account and printed in the home safe. Opened from the owner's phone on January 4.",
                    "Front desk computer, Windows Home: Device encryption was off, turned on January 4. Key in the owner's Microsoft account and printed in the home safe.",
                    "Owner's iPhone: six-digit passcode on. No separate key.",
                    "Backup drive: BitLocker on, set up from the owner's laptop. Password in the password manager. Recovery key printed in the home safe.",
                    "Old storage box: not encrypted. Exception approved January 5. Files move by May 30.",
                    "Client portal: the company's security page says stored files are encrypted. Page saved January 4.",
                  ]}
                />
              </Example>
              <CopyText title="Blank encryption list" text={DEVICE_LIST} />
            </>
          ),
        },
        {
          title: "If support asks you to turn it off",
          body: (
            <>
              <P>
                Ask first whether suspending it is enough. On Windows Pro, Manage BitLocker has a “Suspend protection” choice
                for the drive Windows is on.
                It leaves the drive scrambled but puts an unprotected key on it, so nothing has to be encrypted again later.
                The drive isn&apos;t protected while it&apos;s suspended. Protection normally comes back at the next restart, but
                check. <Cite s={[S.questions, S.operations, S.recovery]} />
              </P>
              <P>
                Turning BitLocker off is a bigger step. Microsoft says decryption “should occur when protection is no longer
                required, and not as a troubleshooting step.” <Cite s={S.operations} />{" "}
                If protection does have to go off or be suspended, we suggest:
              </P>
              <List
                items={[
                  "Make sure you have the key and a current backup.",
                  "Keep the computer in the office while protection is off or suspended.",
                  "Write down who asked, why, and when it went off.",
                  "Turn it back on or choose Resume protection the same day, then look at the screen to confirm.",
                  "Don't move client files to an unencrypted drive to get around the problem.",
                ]}
              />
              <P>
                Also suspend BitLocker before someone updates the computer&apos;s built-in startup software (the BIOS or UEFI) outside of Windows Update.
                Skipping that is one way to end up at the recovery key screen. Ordinary Windows updates don&apos;t need it.{" "}
                <Cite s={[S.questions, S.recovery]} />
              </P>
              <H>If Windows asks for the recovery key after an update</H>
              <P>
                Microsoft is replacing the 2011 security certificates that Windows checks at startup, because they were set to
                start running out in June 2026. The new ones arrive through Windows Update, and Microsoft says most people don&apos;t have to do
                anything. In “a few cases,” it says, the computer may ask for the BitLocker recovery key or may not start.{" "}
                <Cite s={S.secureBoot} />
              </P>
              <P>
                If you see that screen, type in the 48-digit key you saved. Don&apos;t reset the computer to get past it, because that
                removes your files. If you can&apos;t find the key, or the computer won&apos;t start, stop and call your IT person.
              </P>
            </>
          ),
        },
        {
          title: "If you truly can't encrypt something",
          body: (
            <>
              <P>
                The rule lets you use “effective alternative compensating controls” when you determine that encryption is
                infeasible. Your Qualified Individual has to review and approve them.{" "}
                <Cite s={G.ftcParts}>314.4(c)(3)</Cite>
              </P>
              <P>
                The rule doesn&apos;t say what counts as infeasible, or whether cost is enough. In 2021 the FTC
                called encryption “a feasible solution in most situations.” For stored data, it said, encryption is “now cheaper, more flexible, and easier than ever before.” <Cite s={G.ftcRulemaking} />{" "}
                We
                wouldn&apos;t rely on “it&apos;s a hassle.” If you plan to leave a main computer unencrypted, ask an
                attorney first.
              </P>
              <P>
                This part of the rule doesn&apos;t say the approval must be in writing. We suggest writing it down, so you can show
                what you decided. Here is an example for a made-up office. Change every line to match yours, and use it only if
                it&apos;s true.
              </P>
              <CopyText title="Sample encryption exception" text={EXCEPTION} />
              <P>
                Keep the exception with your written security plan.{" "}
                <TextLink href="/blog/what-is-a-wisp">What that plan is, and who needs one</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "Why it matters if a laptop is stolen",
          body: (
            <>
              <P>
                You must notify the FTC when “unencrypted customer information” about 500 or more consumers is taken without
                permission. If only encrypted
                files were taken, and the key wasn&apos;t, that notice generally isn&apos;t triggered. If an unauthorized person got the key too, the
                rule treats the information as unencrypted. <Cite s={G.safeguardsWho}>314.2(m)</Cite>{" "}
                <Cite s={G.ftcParts}>314.4(j)</Cite>
              </P>
              <P>
                That&apos;s why the key can&apos;t be in the laptop bag, and why a dated device list is worth keeping. Without
                one, it&apos;s hard to show that a missing laptop was encrypted.
              </P>
              <P>
                Encryption has limits. It protects a drive that is locked. Once someone is signed in, files open normally, for that person and
                for harmful software running on the computer. It also does nothing for a file you email. Set the screen to lock
                quickly, and shut the laptop down before you travel.
              </P>
              <P>
                State laws and the IRS have their own reporting rules, so don&apos;t decide alone that nobody needs to be told.
                Start with <TextLink href="/blog/first-day-lost-laptop-suspicious-login">what to do on the first day</TextLink>,
                then read <TextLink href="/blog/tax-office-data-breach-who-to-tell">who to tell, and by when</TextLink>.
              </P>
            </>
          ),
        },
      ]}
    />
  );
}

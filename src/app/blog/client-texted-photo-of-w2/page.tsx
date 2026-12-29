import { TextLink } from "@/components/compliance";
import type { Source } from "@/content/compliance/sources";
import GuidePage, { guideMetadata } from "../_guides/GuidePage";
import { Checklist, Cite, CopyText, Example, H, List, Numbered, P, Table } from "../_guides/pieces";
import { G } from "../_guides/sources";

const SLUG = "client-texted-photo-of-w2";
export const metadata = guideMetadata(SLUG);

const S = {
  appleDelete: {
    label: "Apple on deleting messages",
    href: "https://support.apple.com/guide/iphone/delete-messages-and-attachments-iph2c9c4bfcb/ios",
  },
  appleRecover: { label: "Apple on recovering messages", href: "https://support.apple.com/en-us/102615" },
  appleSaved: {
    label: "Apple on recently saved photos",
    href: "https://support.apple.com/guide/iphone/find-recently-saved-photos-and-videos-iph120bd1b3b/ios",
  },
  applePhotos: { label: "Apple on deleting photos", href: "https://support.apple.com/en-us/104967" },
  appleForward: { label: "Apple on texts on other devices", href: "https://support.apple.com/en-us/102545" },
  appleBackup: { label: "Apple on what iCloud backs up", href: "https://support.apple.com/en-us/108770" },
  appleBackupNow: { label: "Apple on backing up to iCloud", href: "https://support.apple.com/en-us/108366" },
  appleOldBackups: { label: "Apple on deleting old backups", href: "https://support.apple.com/en-us/108922" },
  appleKinds: { label: "Apple on the kinds of text message", href: "https://support.apple.com/en-us/104972" },
  applePasscode: {
    label: "Apple on setting a passcode",
    href: "https://support.apple.com/guide/iphone/set-a-passcode-iph14a867ae/ios",
  },
  appleErase: { label: "Apple on erasing an old iPhone", href: "https://support.apple.com/en-us/109511" },
  googleMessages: { label: "Google on managing messages", href: "https://support.google.com/messages/answer/7028817?hl=en" },
  googleTrash: { label: "Google on the Messages trash", href: "https://support.google.com/messages/answer/16962293?hl=en" },
  googlePhotos: {
    label: "Google on deleting photos",
    href: "https://support.google.com/photos/answer/6128858?hl=en&co=GENIE.Platform%3DAndroid",
  },
  googleFolders: {
    label: "Google on photo backup",
    href: "https://support.google.com/photos/answer/6193313?hl=en&co=GENIE.Platform%3DAndroid",
  },
  googlePartner: { label: "Google on partner sharing", href: "https://support.google.com/photos/answer/7378858?hl=en" },
  googleWeb: { label: "Google on messages on a computer", href: "https://support.google.com/messages/answer/7611075" },
  googleBackup: { label: "Google on Android backup", href: "https://support.google.com/android/answer/2819582" },
  googleLocks: { label: "Google on message encryption", href: "https://support.google.com/messages/answer/10252671?hl=en" },
  googleReset: { label: "Google on resetting a phone", href: "https://support.google.com/android/answer/6088915" },
  googleWipe: { label: "Google on removing a work account", href: "https://support.google.com/a/answer/173390?hl=en" },
  microsoftWipe: {
    label: "Microsoft on clearing a phone from a distance",
    href: "https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/exchange-activesync/remote-wipe-on-mobile-phone",
  },
  googleCodes: { label: "Google on moving Authenticator", href: "https://support.google.com/accounts/answer/1066447" },
  microsoftCodes: {
    label: "Microsoft on moving Authenticator",
    href: "https://support.microsoft.com/en-us/authenticator/restore-account-credentials-from-microsoft-authenticator",
  },
} as const satisfies Record<string, Source>;

const REPLY = `Hi [first name], we got the photo of your W-2 and saved it to your file. We've deleted it from our phone. You may want to delete it from your messages and photos too.

For anything else, please use [portal address] instead of texting. You can take the picture with your phone there. If it gives you trouble, call [office phone number] and we'll do it together.`;

const RETAKE = `Hi [first name], the picture you sent is hard to read, so we can't use it. Please take a new one with the whole page flat and in good light, and upload it at [portal address]. Please don't text it. If you get stuck, call [office phone number].`;

const PLAN = `PHONES AND TEXTED DOCUMENTS

We ask clients not to text tax documents. They can use [portal name] or [other way].

These phones and tablets can receive client texts or approve office sign-ins: [device, who uses it, office-owned or personal]. Each one locks with a passcode, gets updates, and is on our device list. Nobody outside the office shares its Apple or Google account.

When a client texts a document, the person who got it saves it to the client's file the same day and checks that it can be read. They then delete it from the text thread, the photo library, both trash folders, and any other device that shows it. [Name] checks each phone for missed copies on [day] every [month/week].

Photo backup on these phones is [off / on, to (account)]. Phone backup goes to [account], which only [name] can open.

Before a phone is replaced, we move its sign-in app to the new phone and test every login. Then we erase the old phone, delete its old backups, and write the date in our log.

A lost phone is reported to [name] at once.

Approved by [name] on [date].`;

export default function Guide() {
  return (
    <GuidePage
      slug={SLUG}
      answer={
        <>
          Save the photo to the client&apos;s file and check that you can read every box. Then delete it from the text thread,
          your photo library, the trash folder in each, and any tablet, computer or online backup that has a copy. Ask the client
          to use your portal next time.
        </>
      }
      lead={
        <>
          For tax preparers whose phone gets client texts, whether it&apos;s an office phone or your own. The table below lists
          where copies end up on iPhone and Android.
        </>
      }
      read="December 27, 2026"
      sources={[
        G.ftcParts, G.safeguardsWho, G.irsTemplate, G.irs4557, G.irs1345,
        S.appleDelete, S.appleRecover, S.appleSaved, S.applePhotos, S.appleForward, S.appleBackup, S.appleBackupNow,
        S.appleOldBackups, S.appleKinds, S.applePasscode, S.appleErase,
        S.googleMessages, S.googleTrash, S.googlePhotos, S.googleFolders, S.googlePartner, S.googleWeb, S.googleBackup,
        S.googleLocks, S.googleReset, S.googleCodes, S.microsoftCodes, S.googleWipe, S.microsoftWipe,
      ]}
      related={[
        "can-clients-email-tax-documents",
        "second-step-without-a-smartphone",
        "shred-client-files-and-wipe-computers",
        "tax-office-data-breach-who-to-tell",
      ]}
      next={{ title: "See what else your plan should cover" }}
      sections={[
        {
          title: "Do this now",
          body: (
            <>
              <Numbered
                items={[
                  {
                    title: "Make sure it came from your client",
                    body: (
                      <p>
                        If you don&apos;t know the number, or the message also asks you to change a bank account, call the client
                        at the number already in their file.
                      </p>
                    ),
                  },
                  {
                    title: "Put the photo in the client's file",
                    body: (
                      <p>
                        The shortest way is to open your portal or document system on the phone and upload the photo there. You may
                        have to save it to your photos first. Step 4 clears that copy. Don&apos;t email it to yourself. That leaves
                        more copies, in your sent mail and your inbox.
                      </p>
                    ),
                  },
                  {
                    title: "Open the saved copy and read it",
                    body: (
                      <p>
                        Do this on the computer, before you delete anything. You should see all four edges of the form, the
                        employer&apos;s number, the Social Security number (some forms show only the last four digits), every dollar
                        box, the codes in box 12, and any state lines at the bottom. If you can&apos;t, ask for a new picture. The IRS tells
                        offices that e-file to keep copies of W-2s until the end of the calendar year, so the saved copy has to be
                        a good one. <Cite s={G.irs1345} />
                      </p>
                    ),
                  },
                  {
                    title: "Delete the other copies",
                    body: (
                      <p>
                        Work down the table in the next section. You can delete the one message and keep the rest of the
                        conversation.
                      </p>
                    ),
                  },
                  {
                    title: "Reply to the client",
                    body: <p>Tell them you have it and where to send the next one. There&apos;s wording below.</p>,
                  },
                ]}
              />
              <P>
                The FTC Safeguards Rule, which covers tax preparers, doesn&apos;t mention texts. It does cover any record
                with a client&apos;s private information that you handle or keep, on paper or in electronic form. So once the photo is on your phone, you have to
                protect it like the rest of the file. <Cite s={G.safeguardsWho}>16 CFR 314.2(d)</Cite>
              </P>
              <P>
                The rule also sets an outer limit for getting rid of client information you no longer need, generally two years
                after you last used it to serve that client. <Cite s={G.ftcParts}>314.4(c)(6)</Cite>{" "}
                Clearing the phone the same day is our suggestion.
              </P>
            </>
          ),
        },
        {
          title: "Where the copies are, and how to clear them",
          body: (
            <>
              <P>
                Check every row, even if you never tapped Save. Menu names change between versions. If your Android phone uses a
                different app for texts or photos, look for the same places in that app.
              </P>
              <Table
                caption="Where a texted photo can be copied on iPhone and Android, and how to clear each copy"
                head={["Place", "iPhone", "Android, with Google's apps"]}
                body={[
                  [
                    "The text thread",
                    <>
                      Touch and hold the photo, tap More, then tap the trash button. <Cite s={S.appleDelete} />
                    </>,
                    <>
                      In Google Messages, touch and hold the photo, then tap Delete. <Cite s={S.googleMessages} />
                    </>,
                  ],
                  [
                    "Deleted messages",
                    <>
                      Deleted texts can be recovered for 30 days or a little longer. Above the conversation list, tap the
                      filter button, then Recently Deleted. Select the conversation and delete it there too.{" "}
                      <Cite s={[S.appleDelete, S.appleRecover]} />
                    </>,
                    <>
                      A deleted conversation stays in Trash for 30 days. Tap your profile picture, then Trash, and delete it
                      there. Look there even if you deleted only one message. <Cite s={S.googleTrash} />
                    </>,
                  ],
                  [
                    "Your photo library",
                    <>
                      In Photos, tap Collections, then Recently Saved. It shows pictures you saved from Messages and other
                      apps. Delete the photo. <Cite s={S.appleSaved} />
                    </>,
                    <>
                      Open Google Photos and look under Collections, On this device, as well as the main view. Move the photo to
                      the trash. <Cite s={S.googlePhotos} />
                    </>,
                  ],
                  [
                    "Deleted photos",
                    <>
                      They stay for 30 days. In Photos, tap Collections, then Recently Deleted, and delete the photo again.{" "}
                      <Cite s={S.applePhotos} />
                    </>,
                    <>
                      They stay for 30 days. In Google Photos, tap Collections, then Trash, and delete the photo again.{" "}
                      <Cite s={S.googlePhotos} />
                    </>,
                  ],
                  [
                    "The online photo copy",
                    <>
                      With iCloud Photos on, deleting the photo on one device deletes it from iCloud and your other devices.
                      Check at iCloud.com. <Cite s={S.applePhotos} />
                    </>,
                    <>
                      With backup on, deleting it in the Google Photos app also deletes the backed-up copy. Check at
                      photos.google.com. <Cite s={S.googlePhotos} />
                    </>,
                  ],
                  [
                    "A tablet or computer that shows your texts",
                    <>
                      With Messages in iCloud on, a deleted text disappears from your other Apple devices that have it on. If
                      it&apos;s off, open Messages on each iPad and Mac, and delete the photo there and in Recently Deleted.{" "}
                      <Cite s={[S.appleDelete, S.appleForward]} />
                    </>,
                    <>
                      Google Messages on the web keeps recent threads in the browser. Open it and make sure the photo is gone.
                      On the phone, tap your account picture, then Device Pairing, and unpair any computer you don&apos;t use. <Cite s={S.googleWeb} />
                    </>,
                  ],
                  [
                    "The phone's own backup",
                    <>
                      If you use iCloud Backup and Messages in iCloud is off, your texts are in that backup. Your photos may be too
                      if iCloud Photos is off. After you clear the phone, go to Settings, your name, iCloud, iCloud Backup, and tap Back
                      Up Now. <Cite s={[S.appleBackup, S.appleBackupNow]} />
                    </>,
                    <>
                      Google&apos;s backup includes texts. After you clear the phone, go to Settings, Google, All services,
                      Backup, and tap Back up now. <Cite s={S.googleBackup} />
                    </>,
                  ],
                  [
                    "The old phone in a drawer",
                    <>
                      A phone that&apos;s turned off can&apos;t get the change. It still has whatever was on it when you stopped
                      using it. Erase it, using the steps below.
                    </>,
                    "The same is true here. Erase it, using the steps below.",
                  ],
                ]}
              />
              <P>
                We didn&apos;t find a statement from Apple or Google on how long a deleted text stays in an earlier phone backup.
                Treat the backup account as a place where client information may be. Give it a strong password and a second step at
                sign-in, and don&apos;t share it.
              </P>
              <H>Three more places to look</H>
              <List
                items={[
                  <>
                    <strong className="text-white">Family sharing.</strong>{" "}A shared photo library or album can show the picture
                    to other people. In Google Photos, deleting your copy doesn&apos;t delete one your partner already saved.{" "}
                    <Cite s={[S.applePhotos, S.googlePartner]} />
                  </>,
                  <>
                    <strong className="text-white">Other apps that copy photos.</strong>{" "}Look in OneDrive, Dropbox or any other
                    storage app on the phone for a setting that uploads your camera or photos. If it&apos;s on, delete the picture
                    there too.
                  </>,
                  <>
                    <strong className="text-white">A group text.</strong>{" "}Everyone in the group got the photo. You can&apos;t
                    delete it from their phones, so tell the client who else has it.
                  </>,
                ]}
              />
              <Example title="Example: one texted W-2 at a made-up office">
                <P>
                  Dana&apos;s office is made up. She works alone and uses one iPhone for everything. A client texts a W-2 on a
                  Saturday. Dana uploads it to the client&apos;s portal folder and reads it on her computer.
                </P>
                <P>
                  She deletes the photo from the thread and from Recently Deleted. She had tapped Save, so she deletes it twice in
                  Photos as well. Then she checks the family iPad, which is signed in to her Apple account. iCloud Photos is
                  on, so the picture is gone from Photos there. The text is still there, because Messages in iCloud is off. She
                  deletes it, empties Recently Deleted, and signs the iPad out of her account.
                </P>
                <P>
                  Her texts are also in her iCloud backup, so she taps Back Up Now on the phone. Then she texts the client the first
                  message below.
                </P>
              </Example>
            </>
          ),
        },
        {
          title: "What to text back",
          body: (
            <>
              <P>Use the first message if the photo is readable, and send it after you&apos;ve cleared your phone. Use the second if
                it isn&apos;t. Change the line about taking a picture if your portal doesn&apos;t allow that.</P>
              <CopyText title="We got it" text={REPLY} />
              <CopyText title="Please send it again" text={RETAKE} />
              <P>
                If you don&apos;t have a portal, offer a drop-off time.{" "}
                <TextLink href="/blog/can-clients-email-tax-documents">Our guide to emailed tax documents</TextLink>{" "}
                covers other ways to send files.
              </P>
            </>
          ),
        },
        {
          title: "Is it safe to text a W-2?",
          body: (
            <>
              <P>
                It depends on the kind of text, and your client may not know which kind they&apos;re sending. Ordinary texts,
                called SMS and MMS, aren&apos;t encrypted from phone to phone. Apple says they&apos;re “not protected from a
                third-party reading them while they&apos;re sent between devices.” <Cite s={S.appleKinds} />
              </P>
              <P>
                Texts between two iPhones that show in blue are encrypted from end to end. So are some newer texts between iPhone
                and Android, and chats between Google Messages users with the RCS setting on. Look for a lock icon in the
                conversation. <Cite s={[S.appleKinds, S.googleLocks]} />
              </P>
              <P>
                A lock only protects the photo on its way. The copies in the table are still there after it arrives. That&apos;s
                why we suggest asking every client to use the portal, whatever phone they have.
              </P>
              <P>
                The FTC rule says to encrypt client information “held or transmitted by you.”{" "}
                <Cite s={G.ftcParts}>314.4(c)(3)</Cite>{" "}
                It allows another protection only when encryption isn&apos;t workable and the person in charge of your plan has
                approved the other method. Our advice is not to text a W-2 or a return back to a client.
              </P>
            </>
          ),
        },
        {
          title: "One phone for work and home, or two",
          body: (
            <>
              <P>
                The FTC rule doesn&apos;t say you need a separate work phone. It says to identify and manage the devices your
                business relies on. <Cite s={G.ftcParts}>314.4(c)(2)</Cite>{" "}
                If clients text your phone, put it on your device list.
              </P>
              <P>
                The IRS sample security plan goes further. This is advice, and you can decide how to use it. It lists as a best
                practice: “Set a policy that no client PII can be stored on any personal employee devices such as personal (not
                firm owned) memory sticks, home computers, and cell phones that are not under the direct control of the firm.” PII
                means personal details such as a Social Security number. It also says: “Use separate personal and business
                computers, mobile devices, and email accounts”. <Cite s={G.irsTemplate} />
              </P>
              <Table
                caption="Comparing one phone with two"
                head={["", "One phone", "A separate work phone"]}
                body={[
                  [
                    "Where client photos land",
                    "In with your family photos, and in the same online account.",
                    "In an account used only for work.",
                  ],
                  [
                    "Who else can see them",
                    "Anyone who uses the phone or shares its account.",
                    "Only people at the office, if you keep it that way.",
                  ],
                  [
                    "When an employee leaves",
                    "The photos leave with them unless you both clear the phone first.",
                    "The office keeps the phone and erases it.",
                  ],
                  [
                    "The catch",
                    "You have to check for copies every time.",
                    "It costs more, and clients who know your personal number may keep using it.",
                  ],
                ]}
              />
              <P>
                If employees get client texts, we suggest an office phone. If you work alone and keep one phone, set it up like
                this:
              </P>
              <Checklist
                items={[
                  { item: "It locks with a passcode. On an iPhone, setting one also turns on encryption", cite: "Apple", href: S.applePasscode.href },
                  { item: "Message previews are hidden on the lock screen" },
                  { item: "Nobody else is signed in to your Apple or Google account, including on the family tablet" },
                  { item: "Google Photos isn't backing up folders it doesn't need to", cite: "Google", href: S.googleFolders.href },
                  { item: "Automatic updates are on" },
                  { item: "You know how to erase the phone from another device if it's lost" },
                ]}
              />
              <H>When someone leaves and used their own phone</H>
              <P>
                Do this with them on their last day, while you&apos;re both there. Clear client texts and photos using the table
                above. Then have them remove the work account from the phone, and check that work email no longer opens. Shut off
                their login too. <TextLink href="/blog/seasonal-staff-logins-tax-season">The full last-day list</TextLink>.
              </P>
              <P>
                If they&apos;ve already gone, an administrator may be able to remove the work account from a distance. That
                won&apos;t reach texts or photos in their own accounts, so ask them to clear those. Read the maker&apos;s page
                first, because the wrong choice can erase their whole phone:
              </P>
              <List
                items={[
                  <>
                    <strong className="text-white">Google Workspace:</strong>{" "}the choice for a personal phone is Wipe Account, not
                    Wipe Device. On some Android phones, such as one set up as work only, even Wipe Account resets everything.{" "}
                    <Cite s={S.googleWipe} />
                  </>,
                  <>
                    <strong className="text-white">Microsoft 365:</strong>{" "}if they used the Outlook app, Wipe Data clears only what
                    is in Outlook. If they used the phone&apos;s own mail app, Wipe Data erases the whole phone, family photos
                    included. The choice for that app is Account Only Remote Wipe Device. <Cite s={S.microsoftWipe} />
                  </>,
                ]}
              />
              <P>
                If you aren&apos;t sure which app they used, have your IT person look before anyone presses anything. If the person
                won&apos;t clear client information, ask an attorney what to do next.
              </P>
              <P>
                If a phone with client photos is lost or stolen,{" "}
                <TextLink href="/blog/tax-office-data-breach-who-to-tell">here&apos;s who a tax office may have to tell</TextLink>.
              </P>
            </>
          ),
        },
        {
          title: "When you get a new phone",
          body: (
            <>
              <P>
                Your phone may also be how you sign in to your tax software and email. If you erase it too early, you can lock
                yourself out. Go in this order:
              </P>
              <Numbered
                items={[
                  {
                    title: "Clear client photos and texts first",
                    body: <p>Otherwise they may be copied to the new phone with everything else.</p>,
                  },
                  {
                    title: "Move your sign-in app",
                    body: (
                      <>
                        <p>
                          <strong className="text-white">Google Authenticator:</strong>{" "}codes saved to your Google Account appear
                          when you sign in to the app on the new phone. If you use the app without an account, choose Transfer codes on the
                          old phone. You need both phones for that. <Cite s={S.googleCodes} />
                        </p>
                        <p>
                          <strong className="text-white">Microsoft Authenticator:</strong>{" "}work or school accounts don&apos;t carry
                          over in a backup. You have to sign in and add each one again. Microsoft says to keep the old phone until
                          that&apos;s done. <Cite s={S.microsoftCodes} />
                        </p>
                        <p>For any other app, read its maker&apos;s instructions before you start.</p>
                      </>
                    ),
                  },
                  {
                    title: "Test every login with the new phone",
                    body: (
                      <p>
                        Sign out and back in to your tax software, email, portal and IRS account. Put the old phone in another room
                        while you do it.
                      </p>
                    ),
                  },
                  {
                    title: "Erase the old phone",
                    body: (
                      <>
                        <p>
                          Use the phone&apos;s own full reset. Don&apos;t delete things one by one. Our wiping guide has{" "}
                          <TextLink href="/blog/shred-client-files-and-wipe-computers">the steps for iPhone and Android</TextLink>.
                          On Android, know your Google password first. <Cite s={S.googleReset} />
                        </p>
                        <p>Do this before you trade it in, give it to a child or put it in a drawer.</p>
                      </>
                    ),
                  },
                  {
                    title: "Delete the old phone's backups",
                    body: (
                      <>
                        <p>
                          <strong className="text-white">iPhone:</strong>{" "}erasing the phone doesn&apos;t erase what&apos;s in
                          iCloud. Once the new phone has everything you need, look under Settings, your name, iCloud, Storage,
                          Backups, and delete the old phone&apos;s backup. <Cite s={[S.appleErase, S.appleOldBackups]} />
                        </p>
                        <p>
                          <strong className="text-white">Android:</strong>{" "}Google lists your backups in your Google Account
                          dashboard. Be careful with Delete all data there. It deletes the backups for every device on the account,
                          including your new phone. <Cite s={S.googleBackup} />
                        </p>
                        <p>If you ever backed up the phone to a computer, look for that copy too.</p>
                      </>
                    ),
                  },
                  { title: "Write it down", body: <p>Note the phone, the date and who erased it. Update your device list.</p> },
                ]}
              />
              <P>
                IRS advice for tax offices also lists phones and tablets among the things to physically destroy.{" "}
                <Cite s={G.irs4557} />{" "}
                Weigh that before you trade one in or give it away. Don&apos;t break it up yourself, because the battery can catch
                fire. The wiping guide covers who can destroy it for you.
              </P>
            </>
          ),
        },
        {
          title: "A paragraph for your security plan",
          body: (
            <>
              <P>
                If clients text you, your written plan should say what happens to those photos.{" "}
                <TextLink href="/blog/what-is-a-wisp">What a written security plan is, and who needs one</TextLink>. Change this
                wording until it matches what you really do.
              </P>
              <CopyText title="Phones and texted documents" text={PLAN} />
            </>
          ),
        },
      ]}
    />
  );
}

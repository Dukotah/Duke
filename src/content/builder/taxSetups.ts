// The settings to turn on in the programs a tax office really uses. This is the
// only place these steps are kept. The plan builder, the full folder and
// /tools/fix-my-setup all read it.
//
// A note has steps only if the maker's own page has them. `read` is the day we
// read that page. Where we couldn't confirm something, there are no steps:
// `ask` says what to ask the maker. Read every page again each fall. Makers move
// their menus, and the steps go stale before the links do.

import type { Link, Setup, SetupNote } from "@/lib/plan-builder/types";

const DAY = "December 28, 2026";
const link = (label: string, href: string): Link => ({ label, href });
const guide = (slug: string, title: string) => ({ slug, title });

const G = {
  second: guide("mfa-for-tax-preparers-which-logins", "Which logins in a tax office need a second step?"),
  free: guide("free-gmail-or-yahoo-for-tax-business", "Can you run a tax practice from a free Gmail, Yahoo or AOL address?"),
  encrypted: guide("send-encrypted-email-outlook-gmail", "How do you send an encrypted email from Outlook or Gmail?"),
  records: guide("who-opened-client-return-activity-log", "Can you see who opened or changed a client's return?"),
  clients: guide("limit-remote-preparer-to-their-clients", "How do you show a remote preparer only their own clients?"),
  seasonal: guide("seasonal-staff-logins-tax-season", "Seasonal staff logins: before, during and after tax season"),
  backup: guide("how-to-back-up-your-small-business-data", "How to back up your office files, and test it"),
  encrypt: guide("encrypt-tax-office-computer", "Do you have to encrypt the computer your client files are on?"),
  ten: guide("windows-10-tax-office", "Can your tax office still use Windows 10?"),
  drive: guide("client-tax-files-in-google-drive-or-dropbox", "Can you keep client tax files in Google Drive, Dropbox or OneDrive?"),
  covers: guide("does-tax-software-cover-your-wisp", "Does your tax software cover your WISP?"),
  log: guide("wisp-log-and-records-to-keep", "What records show you follow your WISP? A filled-in month"),
};

const INTUIT = "https://accountants.intuit.com/support/en-us/help-article";
const ULTRATAX = "https://www.thomsonreuters.com/en-us/help/ultratax-cs";
const MICROSOFT = "https://support.microsoft.com/en-us";

/** Lacerte, ProSeries and ProConnect share one sign-in. */
const intuitSecond: SetupNote = {
  for: "second_step",
  title: "Ask for a code at every sign-in",
  steps: ["Sign in to your Intuit account.", "Select “Sign in & Security.”", "Under “Two-step verification,” select “Turn on.”", "Choose how to get the code, and confirm with your password."],
  note: "Intuit already asks for a code on a new computer and from time to time. This setting asks at each sign-in. Each person does it for their own login.",
  maker: link("Intuit on two-step verification", `${INTUIT}/account-management/safeguarding-online-account-two-factor/L3IentZSm_US_en_US`),
  guide: G.second,
  read: DAY,
};

// Email and storage from the same company share one sign-in, so they share these.
const googleSecond: SetupNote = {
  for: "second_step",
  title: "Turn on 2-Step Verification",
  steps: ["Open your Google Account.", "Select “Security & sign-in.”", "Under “How you sign in to Google,” select “Turn on 2-Step Verification.”", "Follow the steps on the screen."],
  maker: link("Google on 2-Step Verification", "https://support.google.com/accounts/answer/185839"),
  guide: G.second,
  read: DAY,
};

const googleAll: SetupNote = {
  for: "second_step",
  title: "On Google Workspace, require it for everyone",
  steps: ["Sign in to the Google Admin console as a super administrator.", "Go to Security, then Authentication, then 2-step verification.", "Check “Allow users to turn on 2-Step Verification.”", "Leave Enforcement “Off” for now, and select Save.", "Have everyone set up their second step.", "Come back, set Enforcement to “On” or to a start date, and select Save."],
  note: "This is for the paid business version. A free Gmail account has no Admin console.",
  maker: link("Google on requiring 2-Step Verification", "https://knowledge.workspace.google.com/admin/security/deploy-2-step-verification"),
  guide: G.second,
  read: DAY,
};

const microsoftAll: SetupNote = {
  for: "second_step",
  title: "On Microsoft 365 for business, turn on security defaults",
  steps: ["Sign in to the Microsoft Entra admin center as an administrator.", "Go to Entra ID, then Overview, then Properties.", "Select “Manage security defaults.”", "Set security defaults to “Enabled,” and select Save."],
  note: "This makes everyone register for a second step. Microsoft asks for it when it decides it's needed, not at every sign-in. Old mail programs and some scanners may stop working. If you already use Conditional Access, don't change this. Ask your IT person.",
  maker: link("Microsoft on security defaults", "https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults"),
  guide: G.second,
  read: DAY,
};

const microsoftSecond: SetupNote = {
  for: "second_step",
  title: "On an Outlook.com or personal account, turn on two-step verification",
  steps: ["Sign in to your Microsoft account and open “Manage how I sign in.”", "Under “Additional security” and “Two-step verification,” choose “Turn on.”", "Follow the steps on the screen."],
  maker: link("Microsoft on two-step verification", `${MICROSOFT}/accounts-billing/security/how-to-use-two-step-verification-with-your-microsoft-account`),
  guide: G.free,
  read: DAY,
};

/** For programs whose help pages we couldn't open or that don't say. */
const unconfirmed = (why: string): SetupNote[] => [
  {
    for: "second_step",
    title: "Ask for a second step at every sign-in",
    note: why,
    ask: "Where do we turn on a second step for each user, does it ask at every sign-in, and can one person see who has it turned off?",
    guide: G.second,
    read: DAY,
  },
  { for: "access", title: "Give each person their own login", ask: "How do we add and remove a user, and limit what each one can open?", guide: G.seasonal, read: DAY },
  { for: "backups", title: "Back up your returns", ask: "What do you back up for us, how long do you keep it, and how do we get a return back?", guide: G.backup, read: DAY },
  { for: "monitoring", title: "Find the sign-in and activity records", ask: "Where can we see who signed in and who opened or changed a return, and how long is it kept?", guide: G.records, read: DAY },
];

export const setupKinds: { id: Setup["kind"]; ask: string }[] = [
  { id: "email", ask: "Email" },
  { id: "software", ask: "Tax software" },
  { id: "computer", ask: "Computers" },
  { id: "phone", ask: "Phones" },
  { id: "storage", ask: "Cloud storage" },
];

export const setups: Setup[] = [
  {
    id: "google",
    kind: "email",
    name: "Gmail or Google Workspace",
    notes: [
      googleSecond,
      googleAll,
      {
        for: "access",
        title: "Make sure your mail isn't being copied to someone else",
        steps: ["On a computer, open Gmail and select Settings, then “See all settings.”", "Open the “Forwarding and POP/IMAP” tab.", "If it forwards to an address you don't know, select “Disable forwarding,” then “Save Changes.”", "Look at your filters too. A filter can forward mail on its own."],
        maker: link("Google on forwarding", "https://support.google.com/mail/answer/10957"),
        read: DAY,
      },
      {
        for: "sending",
        title: "Send client papers through a portal, not Gmail",
        note: "Gmail's confidential mode makes a message harder to forward, copy or print. Google's page doesn't say that it encrypts the message.",
        maker: link("Google on confidential mode", "https://support.google.com/mail/answer/7674059"),
        guide: G.encrypted,
        read: DAY,
      },
      {
        for: "monitoring",
        title: "Look at who signed in",
        steps: ["On a computer, open Gmail.", "At the bottom right, select “Details.” It lists the dates, times and internet addresses.", "On Google Workspace, an administrator can see everyone: in the Admin console, go to Reporting, then Audit and investigation, then User log events."],
        maker: link("Google on last account activity", "https://support.google.com/mail/answer/45938"),
        guide: G.log,
        read: DAY,
      },
    ],
  },
  {
    id: "microsoft",
    kind: "email",
    name: "Outlook or Microsoft 365",
    notes: [
      microsoftAll,
      microsoftSecond,
      {
        for: "access",
        title: "Make sure your mail isn't being copied to someone else",
        steps: ["In new Outlook or Outlook on the web, open Settings. It may be under File.", "Select Mail, then Forwarding. On Outlook.com, it's called “Forwarding and IMAP.”", "If it forwards to an address you don't know, choose “Disable forwarding,” then Save.", "Look through your rules too. A rule can forward mail on its own. In classic Outlook, they're under Home, then Rules."],
        maker: link("Microsoft on forwarding", `${MICROSOFT}/outlook/mail/turn-automatic-forwarding-on-or-off-in-outlook`),
        read: DAY,
      },
      {
        for: "sending",
        title: "Encrypt a message that has client papers in it",
        steps: ["Start a new message.", "Select Options, then “Encrypt,” and pick the kind of encryption if it asks.", "Send yourself a test at another address first, to see what a client will see."],
        note: "Your Microsoft 365 plan has to include it. If you don't see the button, use a portal.",
        maker: link("Microsoft on encrypted email", `${MICROSOFT}/outlook/mail/send-s-mime-or-microsoft-purview-encrypted-emails-in-outlook`),
        guide: G.encrypted,
        read: DAY,
      },
      {
        for: "monitoring",
        title: "On Microsoft 365 for business, turn on the activity record",
        steps: ["Sign in to the Microsoft Purview portal as an administrator.", "Select Audit. If you don't see it, select “View all solutions” first.", "If a banner says “Start recording user and admin activity,” select it. If there's no banner, it should already be on."],
        note: "It can take an hour to turn on, and it only shows what happens after that.",
        maker: link("Microsoft on turning auditing on", "https://learn.microsoft.com/en-us/purview/audit-log-enable-disable"),
        guide: G.records,
        read: DAY,
      },
      {
        for: "monitoring",
        title: "On an Outlook.com or personal account, look at who signed in",
        steps: ["Sign in to your Microsoft account.", "Open the “Recent activity” page. It shows the last 30 days."],
        maker: link("Microsoft on recent activity", `${MICROSOFT}/accounts-billing/security/what-is-the-recent-activity-page`),
        guide: G.log,
        read: DAY,
      },
    ],
  },
  {
    id: "yahoo",
    kind: "email",
    name: "Yahoo or AOL",
    notes: [
      {
        for: "second_step",
        title: "On Yahoo, turn on 2-step verification",
        steps: ["Sign in to your Yahoo account security page.", "Under “Ways of signing in,” select “2-step verification.”", "Choose a method, and follow the steps on the screen."],
        note: "Yahoo asks for the extra code on a new device or browser, not every time.",
        maker: link("Yahoo on 2-step verification", "https://help.yahoo.com/kb/SLN5013.html"),
        guide: G.free,
        read: DAY,
      },
      {
        for: "second_step",
        title: "On AOL, look for the same setting",
        note: "AOL's help page on 2-step verification wouldn't open for us, so we can't give you its steps.",
        unread: true,
        ask: "Where is 2-step verification on my account security page?",
        maker: link("AOL on 2-step verification", "https://help.aol.com/articles/2-step-verification-stronger-than-your-password-alone"),
        guide: G.free,
        read: DAY,
      },
      {
        for: "sending",
        title: "Send client papers through a portal, not this email",
        ask: "Does my account have a way to encrypt a message from end to end? We didn't find one, so we'd use a portal.",
        guide: G.free,
        read: DAY,
      },
      {
        for: "monitoring",
        title: "On Yahoo, look at who signed in",
        steps: ["Sign in to your Yahoo account security page.", "Look at “Current sign-ins,” “External connections” and “Recent account activity.”", "Sign out any device you don't know, then change your password."],
        maker: link("Yahoo on unusual activity", "https://help.yahoo.com/kb/SLN2073.html"),
        guide: G.log,
        read: DAY,
      },
    ],
  },
  {
    id: "webmail",
    kind: "email",
    name: "From our internet or web company",
    notes: [
      {
        for: "second_step",
        title: "Find out if your email has a second step",
        note: "There are too many of these companies for us to check. Some have no second step at all.",
        ask: "Can each mailbox have a second step at sign-in? If not, when will it?",
        guide: G.second,
        read: DAY,
      },
      { for: "access", title: "Make sure your mail isn't being copied to someone else", ask: "Is any of our mail forwarded to another address, and who can change that?", read: DAY },
      { for: "monitoring", title: "Find the sign-in records", ask: "Where can we see who signed in to each mailbox, and how long do you keep it?", guide: G.log, read: DAY },
    ],
  },

  {
    id: "drake",
    kind: "software",
    name: "Drake Tax",
    notes: [
      {
        for: "second_step",
        title: "Make sure nobody has the second step turned off",
        steps: ["Sign in as ADMIN.", "Go to Setup, then “Preparers and Users.”", "Pick a person and select “Edit User.”", "If “Disable Multi-Factor Authentication (MFA)” is checked, uncheck it and save.", "Do the same for each person, and in each year's program you still open."],
        note: "It has been on for everyone by default since Drake Tax 2021, but the main administrator can turn it off.",
        maker: link("Drake on multi-factor authentication", "https://kb.drakesoftware.com/kb/Drake-Tax/15895.htm"),
        guide: G.second,
        read: DAY,
      },
      {
        for: "access",
        title: "Limit what each person can open",
        steps: ["Sign in as ADMIN.", "Go to Setup, then “Preparers and Users.”", "Pick a person and select “Edit User.”", "Select Security, then “Custom Security.”", "Mark only what they need, and save."],
        note: "Drake says this is limited in its single-user version.",
        maker: link("Drake on user rights", "https://kb.drakesoftware.com/kb/Drake-Tax/10468.htm"),
        guide: G.clients,
        read: DAY,
      },
      {
        for: "backups",
        title: "Turn on automatic backups",
        steps: ["From the main page, go to Tools, then File Maintenance, then Backup.", "Check “Enable Automatic Backup.”", "Pick a time and a place. Somewhere away from this computer is best.", "Select Save."],
        note: "It runs only on the computer where you set it up, while that computer is on and signed in.",
        maker: link("Drake on automatic backups", "https://kb.drakesoftware.com/kb/Drake-Tax/14306.htm"),
        guide: G.backup,
        read: DAY,
      },
      {
        for: "monitoring",
        title: "Ask what the program records",
        note: "We didn't find a page that says Drake Tax keeps a list of who opened or changed a return.",
        ask: "Where can we see who signed in and who opened or changed a return, and how long is it kept?",
        guide: G.records,
        read: DAY,
      },
    ],
  },
  {
    id: "ultratax",
    kind: "software",
    name: "UltraTax CS",
    notes: [
      {
        for: "second_step",
        title: "Add a second step to each Thomson Reuters account",
        note: "The maker's page lists the choices: a fingerprint or face, an app, a phone or a security key. It has used no email codes since November 2025. It doesn't give the clicks, so we don't either.",
        ask: "Does UltraTax CS ask for a second step every time someone opens it, or only for e-filing?",
        maker: link("Thomson Reuters on two-factor authentication", "https://www.thomsonreuters.com/en-us/help/account-management/set-up-two-factor-authentication/security-changes-to-the-thomson-reuters-account"),
        guide: G.second,
        read: DAY,
      },
      {
        for: "access",
        title: "Limit what each person can open",
        steps: ["In UltraTax CS, open the Setup menu and choose Security.", "The first time, make a master password.", "Choose advanced security if you want different limits for different people. Make groups, and put each person in one."],
        maker: link("Thomson Reuters on security options", `${ULTRATAX}/get-started/security-options`),
        guide: G.clients,
        read: DAY,
      },
      { for: "backups", title: "Back up your returns", note: "We couldn't find the maker's page on this.", ask: "How do we back up our client files, and how do we get one back?", guide: G.backup, read: DAY },
      {
        for: "monitoring",
        title: "Look at who opened what",
        steps: ["Open the Utilities menu and choose “Client Listing Reports.”", "Pick “User Activity,” which is sorted by person, or “Client Status History.”"],
        maker: link("Thomson Reuters on client reports", `${ULTRATAX}/clients/analyze-and-print-client-listing-reports`),
        guide: G.records,
        read: DAY,
      },
    ],
  },
  {
    id: "lacerte",
    kind: "software",
    name: "Lacerte",
    notes: [
      intuitSecond,
      {
        for: "access",
        title: "Limit what each person can do",
        steps: ["From the Settings menu, select “Primary Options.”", "Open the “Trustee Rights” tab.", "Pick a person, turn off what they don't need, and select OK."],
        note: "You'll see this tab only with a network license.",
        maker: link("Intuit on Trustee Rights", `${INTUIT}/access-permissions/setting-trustee-rights-grant-revoke-user-access/L1vyXsQuc_US_en_US`),
        guide: G.clients,
        read: DAY,
      },
      {
        for: "backups",
        title: "Back up your returns",
        steps: ["Open the Clients tab and select the clients.", "Select Client, then Backup.", "Choose where it goes, such as a drive you can unplug, and select OK."],
        note: "Intuit says it doesn't keep a copy of your Lacerte files anywhere else, so this one is up to you.",
        maker: link("Intuit on backing up Lacerte", `${INTUIT}/back-data/backing-client-files-lacerte/L0nJ7Tpfd_US_en_US`),
        guide: G.backup,
        read: DAY,
      },
      {
        for: "monitoring",
        title: "Look at who changed a return",
        steps: ["Open the Clients tab and highlight a client.", "Press F4, then open the “Client Log” tab."],
        note: "It shows who made changes and when, but not which fields. “Clear Log” erases it for good.",
        maker: link("Intuit on the Client Log", `${INTUIT}/client-letters/viewing-printing-client-log-lacerte/L9eZWp6eA_US_en_US`),
        guide: G.records,
        read: DAY,
      },
    ],
  },
  {
    id: "proseries",
    kind: "software",
    name: "ProSeries",
    notes: [
      intuitSecond,
      {
        for: "access",
        title: "Give each person a role",
        steps: ["From the Tools menu, select “Users & Access Rights,” then “Enable/Disable Access Rights Feature,” and turn it on.", "Go back to “Users & Access Rights” and select “Manage Users.”", "Choose a role for each person, such as Tax Preparer or Data Entry."],
        maker: link("Intuit on access rights", `${INTUIT}/employee-management/managing-access-rights-proseries/L724rIRBw_US_en_US`),
        guide: G.seasonal,
        read: DAY,
      },
      {
        for: "backups",
        title: "Back up your returns",
        steps: ["In HomeBase, select the client files.", "From the File menu, select “Client File Maintenance,” then “Copy / Backup.”", "Choose where they go, and select “Backup client(s).”"],
        note: "Intuit says desktop ProSeries has no cloud backup of its own.",
        maker: link("Intuit on backing up ProSeries", `${INTUIT}/back-data/copy-back-client-files-using-proseries/L5Gr8VDZ6_US_en_US`),
        guide: G.backup,
        read: DAY,
      },
      {
        for: "monitoring",
        title: "Ask what the program records",
        note: "We didn't find an Intuit page that says ProSeries keeps a list of who opened or changed a return.",
        ask: "Where can we see who signed in and who opened or changed a return, and how long is it kept?",
        guide: G.records,
        read: DAY,
      },
    ],
  },
  {
    id: "proconnect",
    kind: "software",
    name: "ProConnect",
    notes: [
      intuitSecond,
      {
        for: "access",
        title: "Show each person only their own clients",
        steps: ["From the menu in the upper right, select “Manage and Invite Users.”", "Open the person's settings and go to the “Client access” tab.", "Take away the clients they don't work on, and select “Save changes.”", "Have them sign out and back in."],
        maker: link("Intuit on ProConnect users", `${INTUIT}/access-permissions/add-users-manage-permissions-proconnect-tax/L2RXqj5GZ_US_en_US`),
        guide: G.clients,
        read: DAY,
      },
      { for: "backups", title: "Ask how your returns are backed up", note: "Your returns are kept on Intuit's servers. We didn't find a page that says how long copies are kept.", ask: "How long do you keep copies of our returns, and how do we save our own?", guide: G.backup, read: DAY },
      {
        for: "monitoring",
        title: "Use the Audit Log",
        note: "It shows who changed a return and lets you bring back an earlier version. Intuit says it covers returns for tax year 2025 and later. Its page doesn't say which menu it's under.",
        ask: "Where do I open the Audit Log, and does it show who only opened a return?",
        maker: link("Intuit on the Audit Log", "https://accountants.intuit.com/taxprocenter/practice-management/workflow-tools/managing-tax-return-review-and-approvals-across-offices-on-cloud-tax-software/"),
        guide: G.records,
        read: DAY,
      },
    ],
  },
  {
    id: "taxslayer",
    kind: "software",
    name: "TaxSlayer Pro",
    notes: unconfirmed("TaxSlayer Pro's help pages wouldn't open for us, so we can't give you its steps."),
  },
  {
    id: "taxact",
    kind: "software",
    name: "TaxAct Professional",
    notes: [
      {
        for: "second_step",
        title: "Choose a second step in your TaxAct account",
        steps: ["Sign in to your TaxAct account.", "Open the “My Preferences” tile.", "Choose a code by phone, or the Google Authenticator app."],
        note: "TaxAct's page doesn't say whether it asks at every sign-in, or whether this covers the program on your computer.",
        maker: link("TaxAct on sign-in security", "https://www.taxact.com/professional/security"),
        guide: G.second,
        read: DAY,
      },
      {
        for: "backups",
        title: "Back up your returns",
        steps: ["Select File, then Backup, then “Client Return(s).”", "Select “Local,” then Next.", "Check the returns, and select Next.", "Select Browse to pick a place that isn't this computer, then select Finish."],
        maker: link("TaxAct on backups", "https://support.taxact.com/support/20668/professional-editions-backing-up-client-returns-and-or-preparer-information"),
        guide: G.backup,
        read: DAY,
      },
      ...unconfirmed("").filter((n) => n.for === "access" || n.for === "monitoring").map((n) => ({ ...n, note: "We didn't find TaxAct's page on this." })),
    ],
  },
  { id: "axcess", kind: "software", name: "CCH Axcess", notes: unconfirmed("CCH's support pages wouldn't open for us, so we can't give you its steps.") },
  { id: "atx", kind: "software", name: "ATX", notes: unconfirmed("We didn't find an ATX help page that would open for us, so we can't give you its steps.") },
  { id: "taxwise", kind: "software", name: "TaxWise", notes: unconfirmed("TaxWise's support pages wouldn't open for us, so we can't give you its steps.") },

  {
    id: "windows",
    kind: "computer",
    name: "Windows",
    notes: [
      {
        for: "updates",
        title: "Install updates, and check antivirus",
        steps: ["Select Start, then Settings, then Windows Update, then “Check for updates.” Install what it finds, and restart.", "Open Windows Security and select “Virus & threat protection.”", "Under its settings, select “Manage settings” and make sure “Real-time protection” is on. If you use another antivirus, open that one and check it."],
        maker: link("Microsoft on Windows updates", `${MICROSOFT}/windows/deployment/updates-lifecycle/install-windows-updates`),
        guide: G.ten,
        read: DAY,
      },
      {
        for: "encryption",
        title: "Turn on encryption",
        steps: ["Sign in as an administrator. Go to Settings, then “Privacy & security,” then “Device encryption,” and turn it on.", "Don't see it? On Windows Pro, search for “Manage BitLocker,” then select “Turn on BitLocker.”", "Save the recovery key somewhere away from this computer. Without it, you could lose the files."],
        note: "Not every computer has device encryption. BitLocker isn't in Windows Home.",
        maker: link("Microsoft on device encryption", `${MICROSOFT}/windows/security/encryption/device-encryption-in-windows`),
        guide: G.encrypt,
        read: DAY,
      },
    ],
  },
  {
    id: "mac",
    kind: "computer",
    name: "Mac",
    notes: [
      {
        for: "updates",
        title: "Turn on automatic updates",
        note: "Apple's help page wouldn't open for us, so we can't give you its steps.",
        ask: "Where do I turn on automatic updates, including the security ones?",
        unread: true,
        maker: link("Apple on updates", "https://support.apple.com/guide/mac-help/keep-your-mac-up-to-date-mchlpx1065/mac"),
        read: DAY,
      },
      {
        for: "encryption",
        title: "Turn on FileVault",
        steps: ["Open the Apple menu, then System Settings, then “Privacy & Security,” then FileVault.", "Turn it on.", "Choose how to unlock it if you forget your password. If you get a recovery key, write it down and keep it away from the Mac."],
        note: "Newer Macs are encrypted already. FileVault adds the lock that needs your password.",
        maker: link("Apple on FileVault", "https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac"),
        guide: G.encrypt,
        read: DAY,
      },
    ],
  },
  {
    id: "iphone",
    kind: "phone",
    name: "iPhone",
    notes: [
      {
        for: "encryption",
        title: "Set a passcode",
        steps: ["Open Settings, then “Face ID & Passcode.” On some models it's “Touch ID & Passcode.”", "Tap “Turn Passcode On.”", "For a longer one, tap “Passcode Options.”"],
        note: "Apple says a passcode also turns on encryption for what's on the phone.",
        maker: link("Apple on passcodes", "https://support.apple.com/guide/iphone/set-a-passcode-iph14a867ae/ios"),
        guide: G.encrypt,
        read: DAY,
      },
    ],
  },
  {
    id: "android",
    kind: "phone",
    name: "Android phone",
    notes: [
      {
        for: "encryption",
        title: "Set a screen lock",
        steps: ["Open Settings, then tap Security.", "Tap “Screen lock.”", "Choose a PIN of six numbers or more, or a password. “Swipe” gives no protection."],
        note: "The menu names change from brand to brand.",
        ask: "Is what's on this phone encrypted when it's locked?",
        maker: link("Google on screen locks", "https://support.google.com/android/answer/9079129"),
        guide: G.encrypt,
        read: DAY,
      },
    ],
  },

  {
    id: "onedrive",
    kind: "storage",
    name: "OneDrive or SharePoint",
    notes: [
      microsoftAll,
      microsoftSecond,
      {
        for: "access",
        title: "Stop sharing with people who are done",
        steps: ["Select the client folder, then select Share.", "Look at who has access. Select the X next to anyone who shouldn't.", "Under “Other links,” remove links you no longer need.", "Under “File link settings,” choose “Only people added.”"],
        maker: link("Microsoft on sharing", `${MICROSOFT}/onedrive/sharepoint/manage-sharing-and-permissions-in-onedrive-and-sharepoint`),
        guide: G.drive,
        read: DAY,
      },
    ],
  },
  {
    id: "googledrive",
    kind: "storage",
    name: "Google Drive",
    notes: [
      googleSecond,
      googleAll,
      {
        for: "access",
        title: "Stop sharing with people who are done",
        steps: ["Select the client folder, then select Share.", "Under “General access,” choose “Restricted.”", "Next to anyone who shouldn't be there, select the down arrow, then “Remove access,” then Save."],
        maker: link("Google on sharing in Drive", "https://support.google.com/drive/answer/7166529"),
        guide: G.drive,
        read: DAY,
      },
    ],
  },
  {
    id: "dropbox",
    kind: "storage",
    name: "Dropbox",
    notes: [
      {
        for: "second_step",
        title: "Turn on 2-factor authentication",
        steps: ["Sign in at dropbox.com and select your picture or initials.", "Select Settings, then the Security tab.", "Turn on “2-factor authentication,” and follow the steps on the screen.", "Save the recovery codes somewhere safe."],
        maker: link("Dropbox on 2-factor authentication", "https://help.dropbox.com/account-access/enable-2-factor-authentication"),
        guide: G.second,
        read: DAY,
      },
      {
        for: "access",
        title: "Stop sharing with people who are done",
        steps: ["On dropbox.com, hover over the client folder and open its menu.", "Select “Manage permissions.”", "Select the menu next to the person, then Remove."],
        note: "Dropbox may let them keep a copy. Look at that choice before you confirm.",
        maker: link("Dropbox on unsharing", "https://help.dropbox.com/share/unshare-folder"),
        guide: G.drive,
        read: DAY,
      },
    ],
  },
];

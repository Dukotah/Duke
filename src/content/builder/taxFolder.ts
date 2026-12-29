// The papers that go beside the plan in the full folder. The rules, the training
// page and the check log are the ones in our guides, made shorter, so an office
// that has read the guide sees the same words here:
//   tax-office-computer-rules-for-staff, wisp-training-small-tax-office,
//   wisp-log-and-records-to-keep and does-tax-software-cover-your-wisp.
// /tools/vendor-security-letter uses the same letter.

import type { FolderWords } from "@/lib/plan-builder/types";

export const taxFolder: FolderWords = {
  staff: {
    title: "Our computer and client file rules",
    start: "Something wrong, lost or sent to the wrong person? Tell {lead} right away at {phone}. Do it even if you aren't sure, and even if you clicked.",
    rules: [
      "Use your own login. Never give anyone a password or a sign-in code. Don't approve a sign-in you didn't start.",
      "Lock your screen every time you stand up. On Windows, hold the Windows key and press L. On a Mac, press Control, Command and Q.",
      "Put client papers away when you leave your desk, and lock them up at the end of the day in {lockedPlace}. Don't leave papers or a laptop in a car.",
      "Send and receive client papers only through {portal}. Check the client's name before you send.",
      "Keep client information out of your own email, phone and online storage, unless {lead} has approved it.",
      "Don't put client information in an AI tool unless it's on this list: {aiTools}.",
      "Ask {lead} before you add any program, app or browser add-on.",
      "Plug in only the drives and devices the office gave you, never one a client hands you.",
      "Don't open a link or file you weren't expecting. Call the sender first, at a number we already have.",
      "If someone asks for client information or a new bank account, stop. Call the client at the number already in their file.",
      "Don't call a number in a pop-up, and don't let a caller connect to your computer.",
      "Don't share client information outside the office or post it online. That includes photos that show a screen or papers.",
    ],
    sign: "By signing, I'm saying I read these rules, my questions were answered, and I know who to tell if something looks wrong. Signing doesn't change the terms of my job.",
  },
  letter: {
    title: "Letters to outside companies",
    intro: "We use you for {does}, and that can involve our clients' information. The FTC Safeguards Rule (16 CFR 314.4(f)) asks us to check how the companies we use protect it, and to have contracts that require them to. Could you please answer these questions in writing, with the date? A link to a page that answers one is fine. This letter only asks questions. It doesn't change any agreement we have with you.",
    asks: {
      where: "Which client information do you receive or keep, and where is it kept?",
      encrypt: "Is it encrypted when it's sent to you, and while you keep it?",
      second: "Is there a second step at login for every user, and can we see who has it turned off?",
      promise: "Which part of our contract or your terms requires you to protect client information? If none does, could you send wording we could add?",
      breach: "If someone gets into your systems, how will you tell us, and how soon?",
    },
    kinds: [
      { id: "software", does: "preparing and e-filing tax returns", more: ["What do you back up, how long do you keep it, and how do we get our files out if we stop using you?"] },
      { id: "email", does: "our office email", more: ["Who at your company can open our mailboxes, and is that written down each time?"] },
      { id: "portal", does: "trading files with our clients", more: ["Can clients turn on a second step too?", "How do we get our files out, and have your copies deleted, if we stop using you?"] },
      { id: "cloud", does: "storing files", more: ["How do we get our files out, and have your copies deleted, if we stop using you?"] },
      { id: "backup", does: "backing up our files", more: ["Who holds the key that unlocks our backup?", "How do we test that we can get a file back?"] },
      { id: "esign", does: "getting forms signed", more: ["How long do you keep signed forms, and how do we delete them?"] },
      { id: "books", does: "bookkeeping or payroll", more: ["How do we remove a former client or employee from the account?"] },
      { id: "remote", does: "connecting to our office computers from outside", more: ["Do you keep a list of who connected and when, and can we see it?"] },
      { id: "ai", does: "AI help with office work", more: ["Do you use what we type or upload to train your tool, and can we turn that off?", "Can people at your company read what we type or upload?"] },
      { id: "it", does: "looking after our computers", more: ["Who at your company can sign in to our systems, and does each person have their own login?", "How do you connect to us from outside, and do you keep a record of it?"] },
      { id: "shred", does: "destroying old papers and drives", more: ["Who handles our papers between our door and the shredder?", "Will you give us a dated receipt each time?"], leave: ["encrypt", "second"] },
      { id: "help", does: "help with client work", more: ["Will anyone besides you see the files?", "What do you do with client files when the work is finished?"] },
    ],
    // A letter goes to the company, not to its product. An empty one prints as a blank.
    makers: {
      Lacerte: "Intuit, maker of Lacerte",
      ProSeries: "Intuit, maker of ProSeries",
      ProConnect: "Intuit, maker of ProConnect",
      "UltraTax CS": "Thomson Reuters, maker of UltraTax CS",
      "Drake Tax": "Drake Software, maker of Drake Tax",
      "Gmail or Google Workspace": "Google",
      "Outlook or Microsoft 365": "Microsoft",
      "OneDrive or SharePoint": "Microsoft",
      "Google Drive": "Google",
      "Yahoo or AOL": "Yahoo",
      "From our internet or web company": "",
    },
    close: "Thank you,",
    tracker: "Send one to each company. Write down the day, and ask again if you hear nothing in two weeks. A big company may not answer a letter. Then look for its security page and terms, and save a dated copy of what you find.",
  },
  training: {
    title: "Security training record",
    topics: [
      "What client information we hold, and where it's kept",
      { staff: "Fake emails, texts and calls: three practice messages, and what each of us would do", solo: "Fake emails, texts and calls: three practice messages, and what I'd do" },
      "Logins: your own login, a second step, and never reading out a code",
      "Sending and storing client papers the safe way",
      "What to do first when something goes wrong, and who to call",
    ],
    cover: "Cross out anything that wasn't covered.",
    solo: "Fill this in once the training is done, and write the date above. Until then, this page doesn't say that any training happened.",
    signing: "Sign only after the training. By signing, I'm saying I went through the topics that aren't crossed out, my questions were answered or written down, and I know who to tell if something looks wrong.",
  },
  log: {
    title: "Monthly check log",
    note: "Copy this page for each month, or more often if your plan says so. Write something on every line, even when nothing was wrong. No client names, Social Security numbers, passwords or codes.",
    names: { email: "our email", portal: "the portal", software: "the tax software" },
    rows: [
      { what: "Does {email} show any sign-in we don't recognize?" },
      { what: "Does {portal} show any sign-in we don't recognize?", places: ["portal"] },
      { what: "Does {software} show any activity we don't recognize?" },
      { what: "Does the number of returns the IRS shows for our EFIN match our own count? The IRS says to look every week." },
      { what: "Is the second step on for every login?", only: "second_step" },
      { what: { staff: "Does everyone with a login still work here and need it?", solo: "Does any old helper or company still have a login?" }, only: "access" },
      { what: "Is every computer up to date, with antivirus on?", only: "updates" },
      { what: "Is encryption on for every computer, phone and drive?", only: "encryption" },
      { what: "Does a file from the backup open?", only: "backups" },
      { what: "Are paper files locked up, and is the shred box empty?", only: "paper" },
    ],
  },
  equipment: {
    title: "Equipment list",
    note: "One line for each thing that holds or opens client information. Add new ones before they're used. When one leaves, write down how it was wiped or destroyed, and keep the line.",
  },
};

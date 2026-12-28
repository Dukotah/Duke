// The words in the sample records. Everything here is made up: the office, the
// people, the dates and the findings. The 15 items, their names and their rule
// numbers come from the WISP Check, so the sample can't drift from it.
//
// The dates have to agree from sheet to sheet. samplePlan.test.ts checks that.

import { QUESTIONS, type QuestionId } from "@/lib/wisp/questions";

export const OFFICE = "Sample & Example Tax Service";
export const OFFICE_ADDRESS = "123 Example Street, Exampleville, California";
export const RECORD_DATE = "December 15, 2026";
const PLAN_DATE = "September 15, 2026";

export type Table = { caption: string; head: string[]; rows: string[][] };

export const coverFacts: [string, string][] = [
  ["Office", `${OFFICE}, ${OFFICE_ADDRESS}`],
  ["People", "Pat Example, owner. Sam Sample, tax preparer. Lee Specimen, front desk, January to April."],
  ["Person in charge of security", "Pat Example"],
  ["People whose information we hold", "About 1,900, counting past clients. Counted September 14, 2026."],
  ["Plan written", PLAN_DATE],
  ["Last changed", RECORD_DATE],
  ["Next full review", "September 15, 2027, or sooner if the office changes"],
  ["Where it's kept", "Security folder on the office drive. Printed copy in the locked cabinet."],
];

export const inCharge: string[] = [
  "Pat Example is in charge of security. Pat approves new devices, software and logins, and approves any exception in writing.",
  "Sam Sample covers when Pat is away.",
  "Copper Bay Tech is outside help. It wrote this plan with us and checks it with us each month. It isn't the person in charge. The office stays responsible.",
];

export const changeLog: Table = {
  caption: "Changes to this plan",
  head: ["Date", "What changed", "Approved by"],
  rows: [
    [PLAN_DATE, "Plan written", "Pat Example"],
    ["October 15, 2026", "Pat's phone added to the device list", "Pat Example"],
    ["November 16, 2026", "Rules for AI tools added", "Pat Example"],
    [RECORD_DATE, "Lists of logins and outside companies gone through and updated", "Pat Example"],
  ],
};

export const places: Table = {
  caption: "Where client information is kept",
  head: ["Place", "What's there", "Who can open it", "How it's protected"],
  rows: [
    ["Tax software, online", "Returns and client details", "Pat, Sam. Lee from January to April", "Own login for each person. Second step on"],
    ["Client portal", "Papers clients send us, and returns we send back", "Pat, Sam. Lee from January to April", "Own login for each person. Second step on"],
    ["Office email", "Messages. Tax papers don't go by email", "Pat, Sam", "Own login for each person. Second step on"],
    ["Front desk computer", "The office drive, and scans until they're moved to the portal", "Each person signs in as themselves", "Second step to sign in. Encrypted. Locks after 10 minutes. Updates itself"],
    ["Two laptops", "Files being worked on", "Pat has one, Sam has the other", "Second step to sign in. Encrypted. Lock after 10 minutes. Update themselves"],
    ["Pat's phone", "Office email", "Pat", "Encrypted, with a passcode. The email login has a second step. Can be locked from another device"],
    ["Online backup", "A copy of the office drive", "Pat", "Encrypted. Kept apart from our computers. Second step on"],
    ["Cabinet in the back room", "Paper files, including past clients", "Pat and Sam have keys", "Locked. Keys are on the key list"],
  ],
};

export const risks: Table = {
  caption: "What could go wrong, and what we do about it",
  head: ["What could go wrong", "How we rate it", "What we do about it"],
  rows: [
    ["Someone is tricked into giving up a password", "Likely. Serious", "Our computers, tax software, portal, email and backup all ask for a second step. Training covers fake emails. Tell Pat right away, even if you're not sure."],
    ["A laptop or phone is lost or stolen", "Could happen. Serious", "All of them are encrypted and lock themselves. Pat can shut off that person's logins the same day."],
    ["A login stays on after someone leaves", "It happened here. Serious", "Lee's login was still on in September, five months after the season ended. We shut it off that day. Logins are now checked every month."],
    ["Tax papers go to the wrong person", "Could happen. Serious", "Papers go through the portal, not email. Check the client's name before you press send."],
    ["We lose files to a broken drive or a fire", "Less likely. Serious", `The backup is kept apart from our computers. We brought a test file back on ${RECORD_DATE}.`],
    ["Old paper files are seen or taken", "Less likely. Serious", "The cabinet stays locked. We still need a written rule for how long we keep files. See sheet 6."],
  ],
};

export const staffRules: string[] = [
  "Use your own login. Don't share it, and never approve or enter a login code you didn't ask for.",
  "Send and receive tax papers through the client portal, not email.",
  "Lock your screen when you step away. Put paper files back in the cabinet at the end of the day.",
  "Don't put client information in an AI tool unless it's on Pat's approved list. Nothing is on the list today.",
  "If an email asks you to change where money goes, call the person on a number we already have.",
  "If something looks odd, tell Pat right away, even if you clicked on it.",
  "Pat shuts off every login on the day someone leaves.",
];

export const training: Table = {
  caption: "Training sign-offs",
  head: ["Name", "Trained", "What we covered", "Signed"],
  rows: [
    ["Pat Example", "September 17, 2026", "Fake emails, passwords, sending files, who to tell", "Yes"],
    ["Sam Sample", "September 17, 2026", "Fake emails, passwords, sending files, who to tell", "Yes"],
    ["Lee Specimen", "Not yet. Due January 11, 2027", "Trained on the first day back, before the login is turned on", "Not yet"],
  ],
};

export type Status = "In place" | "Not yet" | "Optional";
type Record15 = { status: Status; date: string; proof: string };

const records: Record<QuestionId, Record15> = {
  lead: { status: "In place", date: PLAN_DATE, proof: "Sheet 1 of this plan" },
  plan: { status: "In place", date: RECORD_DATE, proof: "This plan and its list of changes" },
  inventory: { status: "In place", date: RECORD_DATE, proof: "Sheets 2 and 3" },
  second_step: { status: "In place", date: RECORD_DATE, proof: "Security folder, “Logins”" },
  access: { status: "In place", date: RECORD_DATE, proof: "Security folder, “Logins”" },
  encryption: { status: "In place", date: "October 15, 2026", proof: "Security folder, “Devices”" },
  disposal: { status: "Not yet", date: RECORD_DATE, proof: "Open item 1, sheet 6" },
  monitoring: { status: "In place", date: RECORD_DATE, proof: "Monthly records" },
  training: { status: "In place", date: "September 17, 2026", proof: "Signed sheets, listed on sheet 4" },
  vendors: { status: "Not yet", date: RECORD_DATE, proof: "Open item 2, sheet 6" },
  ai_tools: { status: "In place", date: "November 16, 2026", proof: "Security folder, “AI rules,” signed" },
  breach_contacts: { status: "In place", date: PLAN_DATE, proof: "Printed page by the front desk phone" },
  written_risk: { status: "Optional", date: PLAN_DATE, proof: "Under 5,000 people. We still went through our risks, on sheet 3" },
  outside_testing: { status: "Optional", date: PLAN_DATE, proof: "Under 5,000 people. We still check every month" },
  incident_plan: { status: "Optional", date: PLAN_DATE, proof: "Under 5,000 people. We still keep the who-to-call page" },
};

export const checklist = QUESTIONS.map((q) => ({ id: q.id, title: q.title, rule: q.rule, ...records[q.id] }));
export const countOf = (status: Status) => checklist.filter((c) => c.status === status).length;

export const openItems: { title: string; facts: [string, string][] }[] = [
  {
    title: "1. No written rule for how long we keep client files",
    facts: [
      ["Found", PLAN_DATE],
      ["What's left", "Look up the record-keeping rules that apply to us. Decide how long to keep each kind of file. Write it down."],
      ["Until then", "Paper stays locked up. Nothing gets thrown out."],
      ["Who", "Pat Example"],
      ["Target date", "January 8, 2027. Moved once, from November 30, because Pat wanted to check the state rules first."],
    ],
  },
  {
    title: "2. The shredding company's contract doesn't promise to protect client files",
    facts: [
      ["Found", RECORD_DATE],
      ["What's left", "Get the promise in writing, or pick another company."],
      ["Until then", "No files go to them."],
      ["Who", "Pat Example. Pat will ask the company for its own security terms, and a lawyer to look at them."],
      ["Target date", "January 15, 2027"],
    ],
  },
];

export const closedItems: Table = {
  caption: "Closed since the plan was written",
  head: ["Item", "Found", "Closed", "Where the proof is"],
  rows: [
    ["Lee's login was still on after the season", PLAN_DATE, PLAN_DATE, "Security folder, “Logins”"],
    ["Pat and Sam had no security training on file", PLAN_DATE, "September 17, 2026", "Signed sheets"],
    ["Pat's phone had office email but no passcode", PLAN_DATE, "October 15, 2026", "Security folder, “Devices”"],
    ["No rules for AI tools", PLAN_DATE, "November 16, 2026", "Security folder, “AI rules”"],
  ],
};

export const monthlyFacts: [string, string][] = [
  ["Date of check", RECORD_DATE],
  ["Checked by", "Copper Bay Tech"],
  ["Signed in by", "Pat Example. Pat typed every password."],
  ["Changes since last month", "Nobody started or left. No new computers, phones or software."],
];

export const monthlyChecks: Table = {
  caption: "Monthly checks",
  head: ["What we checked", "What we saw", "What's next"],
  rows: [
    ["Who can log in", "Tax software, portal and email: Pat and Sam only. Lee's login is off. Pat recognized every sign-in on the last month's list.", "Nothing"],
    ["Second step at login", "On for Pat and Sam on the front desk computer, both laptops, the tax software, portal and email. On for the backup.", "Nothing"],
    ["Updates", "Both laptops were up to date. The front desk computer was waiting for a restart.", "Restarted and checked again the same day. Done"],
    ["Antivirus", "On and up to date on all three computers.", "Nothing"],
    ["Backup", "Last one finished December 14, 2026.", "Nothing"],
  ],
};

export const quarterlyChecks: Table = {
  caption: "Extra checks, every third month",
  head: ["What we checked", "What we saw", "What's next"],
  rows: [
    ["Bring a file back from the backup", "We brought back one made-up test file, and it opened. That shows the backup worked for that file on that day.", "Test again in March 2027"],
    ["Outside companies", "Went through the list with Pat. The shredding company's contract says nothing about protecting client files.", "Added as open item 2"],
  ],
};

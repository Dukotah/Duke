// How the two federal rules compare, topic by topic. Taken from the rule text:
// 16 CFR Part 314 and 45 CFR Part 164, Subpart C, read December 22 and 23, 2026.
// They differ on purpose here. Don't smooth them into one list.

import { cfr } from "@/content/compliance/sources";

type Side = { says: string; cite: string; href: string };

const ftc = (says: string, cite: string): Side => ({ says, cite: `16 CFR ${cite}`, href: cfr(16, cite.split("(")[0]) });
const hipaa = (says: string, cite: string): Side => ({ says, cite: `45 CFR ${cite}`, href: cfr(45, cite.split("(")[0]) });

export const SAFEGUARDS_VS_HIPAA: { topic: string; ftc: Side; hipaa: Side }[] = [
  {
    topic: "Put it in writing",
    ftc: ftc("A written security program that fits the size of the office.", "314.3(a)"),
    hipaa: hipaa("Written policies, and a written record of your risk analysis.", "164.316(b)(1)"),
  },
  {
    topic: "One person in charge",
    ftc: ftc("Name a qualified person. It can be the owner or an outside firm, and your office stays responsible.", "314.4(a)"),
    hipaa: hipaa("Name one person responsible for security.", "164.308(a)(2)"),
  },
  {
    topic: "A second step at login",
    ftc: ftc("Needed for anyone getting into your systems, unless the person in charge approves something as strong, in writing.", "314.4(c)(5)"),
    hipaa: hipaa("Not named. You have to check that people are who they say they are. We recommend a second step.", "164.312(d)"),
  },
  {
    topic: "Encryption",
    ftc: ftc("Needed for stored files and for files you send out. If that isn't workable, the person in charge can approve another control.", "314.4(c)(3)"),
    hipaa: hipaa("Marked “addressable,” which doesn't mean optional. Do it, or write down why it doesn't fit and use another safeguard where that's reasonable.", "164.306(d)"),
  },
  {
    topic: "Backups",
    ftc: ftc("Not named. IRS Publication 4557 tells tax offices to keep one.", "314.4"),
    hipaa: hipaa("Keep copies of patient information that you can restore.", "164.308(a)(7)"),
  },
  {
    topic: "Training",
    ftc: ftc("Train your staff, and update the training as your risks change.", "314.4(e)"),
    hipaa: hipaa("Train everyone who works there, managers included.", "164.308(a)(5)"),
  },
  {
    topic: "Outside companies",
    ftc: ftc("Pick ones that can protect the information, put it in the contract, and check on them again.", "314.4(f)"),
    hipaa: hipaa("Have a written contract with each one that handles patient information for you.", "164.308(b)"),
  },
];

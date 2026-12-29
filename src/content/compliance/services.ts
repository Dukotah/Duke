// What we sell, how it goes, what the office keeps, and what we don't do.
// These lists are used on several pages. Don't retype them in a page.

import { HEALTH } from "./open";

export type NamedText = { name: string; body: string };
export type Step = { title: string; body: string };

/** The three services, as short descriptions. */
export const services: NamedText[] = [
  {
    name: "Setup",
    body: "We go through how your office works, write the plan with you, and set up what's in it. We train your staff, collect the sign-offs, and save proof for each item. Anything not in place yet is written down as “not yet,” with a date.",
  },
  {
    name: "Gap Visit",
    body: "For offices that have a written plan and three or fewer open items. We work through them with you and update the plan.",
  },
  {
    name: "Upkeep",
    body: "Optional. Each month we check that things are still in place and keep your records current. Once a year we go through the whole plan with you.",
  },
];

/** What the written plan covers. */
export const planCovers: string[] = [
  "Who is in charge of security in your office",
  `Where client ${HEALTH ? "or patient " : ""}information is kept, and who can open it`,
  "What could go wrong, and what you do about each thing",
  "How your staff log in, send files and get rid of old ones",
  "Who to call if a laptop or a file goes missing",
  "What isn't in place yet, with a date for each item",
];

/** What we set up with the office. */
export const setupIncludes: string[] = [
  "A second step on logins, like a code on a phone",
  "Encryption on laptops and computers, so a thief can't read the files",
  "A separate login for each person, and old accounts shut off",
  "A safer way to send and receive private files than plain email",
  "A backup kept apart from your computers, and tested",
  "Staff training, with a signed and dated sheet for each person",
];

/** The whole job, first call to handover. /process shows `body`, the home page shows `short`. */
export const stages: (Step & { short: string })[] = [
  {
    title: "Intake, by phone",
    short: "Plain questions about logins, laptops, backups and your plan. If you want help, you get a price in writing before any work starts. You can say no and keep the list.",
    body: "We ask plain questions about logins, laptops, backups and your plan. “Not sure” is a fine answer. You keep the list. If you want help, you get the work and the price in writing.",
  },
  {
    title: "The visit",
    short: "We go through how your office works, so the plan describes your office and not a sample one.",
    body: "We sit down with whoever runs the office. We go through who works there, what computers you use, where private files are kept and which outside companies see them. Then we agree on what to do first.",
  },
  {
    title: "Setup",
    short: "We write the plan and turn things on with you, one at a time. When something needs a password, you type it. We don't need to know it.",
    body: "We write the plan around what we saw, and turn things on with you, one at a time. When something needs a password, you type it. If you have an IT person, we do this with them.",
  },
  {
    title: "Proof",
    short: "You keep a dated record for each item. Everyone who handles private files does the training and signs for it.",
    body: "For each item we save a dated record that shows it's on. No passwords, codes or client details go in it. Your staff do the training and sign for it.",
  },
  {
    title: "Handover",
    short: "You check the plan and sign it. After that you keep it current yourself, or we check it each month as part of Upkeep.",
    body: "We go through the finished plan with you. You check that it matches what the office does, then sign and date it. Everything stays at your office, along with a list of what's still open.",
  },
];

/** What stays with the office when we're done. */
export const keeps: NamedText[] = [
  { name: "The written plan", body: "With your office's name on it, and a review date." },
  { name: "Your lists", body: "The devices, programs and outside companies that hold private information, and who can open what." },
  { name: "Proof for each item", body: "Dated records that show a setting is on. No passwords or client details in them." },
  { name: "Training sign-offs", body: "One for each person, with the date and what was covered." },
  { name: "The “not yet” list", body: "What is still open, and the date you mean to have it done." },
  { name: "A page of who to call", body: "To print and keep by the phone." },
];

/** What we don't do. Say it plainly on /services, /about and the home page. */
export const wontDo: NamedText[] = [
  { name: "Give legal advice", body: "We can't tell you that you've met the law. Ask an attorney how a rule applies to your office." },
  { name: "Ask for your passwords", body: "You type them in yourself." },
  { name: "Watch your systems around the clock", body: "Upkeep is a monthly check. If something looks odd, call us." },
  { name: "Replace your IT person", body: "If you have one, we work with them." },
];

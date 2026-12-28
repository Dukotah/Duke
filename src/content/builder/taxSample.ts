// Answers from a made-up tax office. The page shows the plan the builder makes
// from them, so the sample is always what the tool really gives. Kept out of
// tax.ts so the tool doesn't load it.

import { readAnswers } from "@/lib/plan-builder/file";
import { taxContent } from "./tax";

export const SAMPLE_DAY = "2026-12-28";

const yes = (note: string, proof: string, checked = "2026-12-21") => ({ answer: "yes", note, proof, checked, date: "", who: "" });

export const taxSample = readAnswers(taxContent, {
  office: { name: "Sample Street Tax", address: "123 Example Street, Exampleville, California", size: "small", lead: "Jamie Example", opens: "all", outside: "no", senior: "", backup: "Riley Sample" },
  count: { under: "yes", number: "1,250", date: "2026-12-14" },
  people: [
    { name: "Riley Sample", job: "Tax preparer", opens: "own" },
    { name: "Casey Specimen", job: "Seasonal front desk", opens: "basic" },
  ],
  kinds: ["names", "ssn", "birth", "income", "bank", "returns", "papers", "family"],
  otherKinds: "",
  places: [
    { id: "tax_online", name: "The program we file with", who: "Jamie and Riley" },
    { id: "portal", name: "Comes with the tax software", who: "Everyone" },
    { id: "email", name: "One mailbox for each person", who: "Each person, their own" },
    { id: "computers", name: "Shared folder on the front desk computer", who: "Jamie and Riley" },
    { id: "backup", name: "Drive kept in the cabinet", who: "Jamie" },
    { id: "paper", name: "Cabinet in the back room", who: "Jamie and Riley have keys" },
    { id: "old", name: "Laptop from 2019, in the closet", who: "Jamie" },
  ],
  keepFor: "until December 31 of the fourth year after we file the return, so we can answer tax notices",
  devices: [
    { id: "desktop", name: "Front desk. Casey, and Jamie when needed", encrypted: "yes" },
    { id: "laptop", name: "Two. Jamie has one, Riley has the other", encrypted: "yes" },
    { id: "phone", name: "Jamie's phone, with work email", encrypted: "yes" },
    { id: "backup", name: "One drive, unplugged between backups", encrypted: "yes" },
    { id: "old", name: "Laptop from 2019", encrypted: "unsure" },
    { id: "printer", name: "Printer and scanner at the front desk", encrypted: "" },
    { id: "router", name: "From the internet company", encrypted: "" },
  ],
  companies: [
    { id: "software", name: "The program we file with", second: "yes", promise: "yes" },
    { id: "email", name: "Business email account", second: "yes", promise: "yes" },
    { id: "portal", name: "Comes with the tax software", second: "yes", promise: "yes" },
    { id: "shred", name: "Picks up twice a year", second: "", promise: "no" },
  ],
  records: {
    second_step: yes("An app on each person's phone", "Security folder, list of logins"),
    access: { answer: "partly", note: "Everyone has their own login", who: "", date: "2027-01-11", proof: "" },
    training: { answer: "partly", note: "Jamie and Riley trained on December 16", who: "", date: "2027-01-18", proof: "Signed sheets in the security folder" },
    ai_tools: yes("None approved for client work", "Signed rule in the security folder"),
    encryption: { ...yes("Built-in encryption on each computer", "Security folder, list of devices"), date: "2027-01-11" },
    sending: yes("The portal, or on paper", "Note to clients in the security folder"),
    paper: yes("Locked cabinet in the back room", "Key list in the security folder"),
    updates: yes("Automatic on all computers and phones", "Check log"),
    network: { answer: "unsure", note: "", who: "Riley Sample", date: "2027-01-11", proof: "" },
    backups: { answer: "partly", note: "Backed up every Friday, never tested", who: "", date: "2027-01-11", proof: "" },
    vendors: { answer: "partly", note: "Saved the terms for three of the four", who: "", date: "2027-01-29", proof: "" },
    disposal: { answer: "no", note: "", who: "", date: "2027-02-26", proof: "" },
    changes: yes("Jamie says yes first", "Changes page in this plan"),
    monitoring: { answer: "partly", note: "We looked at the email sign-ins once, in December", who: "", date: "2027-01-29", proof: "" },
    contacts: { answer: "", note: "", who: "", date: "2027-01-11", proof: "" },
    risks: { answer: "", note: "", who: "", date: "", proof: "" },
  },
  cadence: "Every month",
  risks: {
    trick: { rating: "high" }, old_login: { rating: "medium" }, lost: { rating: "medium" }, files: { rating: "high" }, wrong: { rating: "medium" },
    fake: { rating: "medium" }, break_in: { rating: "low" }, company: { rating: "medium" }, forgotten: { rating: "medium" },
  },
  ownRisk: "",
  incident: {
    decider: "Jamie Example", states: ["ca"], otherStates: "",
    phones: { insurer: "On the policy, front of the cabinet", attorney: "", it: "None. Jamie calls the software company", police: "On the printed page by the phone", software: "On the printed page by the phone", state_tax: "On the printed page by the phone" },
  },
  review: "2027-12-28",
  keptAt: "Security folder on the front desk computer, and a printed copy at Jamie's home",
});

// The booking form on /schedule: its choices, its checks, and the message it sends.
// The form posts to /api/contact, which hands the lead to the CRM.

import { OFFICE_KINDS } from "@/content/compliance/open";

/** `sent` goes to the inbox and the CRM. Change `label` and `hint` freely, not `sent`. */
export const TOPICS = [
  { id: "it-support", sent: "IT Support & Setup", label: "IT support", hint: "Computers, Wi-Fi, email, or busywork you'd like gone." },
  { id: "website", sent: "Website Design / Rebuild", label: "Website help", hint: "A new one, or a fix." },
  { id: "security-compliance", sent: "Security compliance", label: "A written security plan or setup", hint: `For ${OFFICE_KINDS} offices.` },
  { id: "general", sent: "General Consultation", label: "Something else", hint: "Or you're not sure yet." },
] as const;
export type TopicId = (typeof TOPICS)[number]["id"];

export const TIMES = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
];

export const TIMELINES = ["As soon as we can", "In the next 1 to 3 months", "Just looking for now"];

export const NO_PREFERENCE = "No preference";

const isHoliday = (day: Date) => ["11-25", "0-1"].includes(`${day.getUTCMonth()}-${day.getUTCDate()}`);

/** The next weekdays after today, by the calendar in California. Skips Christmas and New Year's Day. */
export function weekdaysAhead(now: Date, count: number): string[] {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now).split("-").map(Number);
  const days: string[] = [];
  for (let i = 1; days.length < count; i++) {
    const day = new Date(Date.UTC(y, m - 1, d + i));
    if (day.getUTCDay() === 0 || day.getUTCDay() === 6 || isHoliday(day)) continue;
    days.push(day.toLocaleDateString("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }));
  }
  return days;
}

export type CallRequest = {
  topic: TopicId;
  day: string;
  time: string;
  timeline: string;
  name: string;
  business: string;
  email: string;
  phone: string;
  notes: string;
};

export type CallProblems = Partial<Record<"name" | "business" | "email", string>>;

/** The name and email checks. The chat on the home page uses them too. */
export function contactProblems(r: Pick<CallRequest, "name" | "email">): Pick<CallProblems, "name" | "email"> {
  const p: CallProblems = {};
  if (!r.name.trim()) p.name = "Enter your name";
  if (!r.email.trim()) p.email = "Enter your email";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email.trim())) p.email = "Check the email address";
  return p;
}

export function callProblems(r: CallRequest): CallProblems {
  return { ...contactProblems(r), ...(r.business.trim() ? {} : { business: "Enter your business name" }) };
}

export const topicOf = (id: TopicId) => TOPICS.find((t) => t.id === id)!;

/** What /api/contact gets. The first line of the message is how it knows this is a booking. */
export function callBody(r: CallRequest) {
  const service = topicOf(r.topic).sent;
  const lines = [
    "Consultation Request",
    "",
    `Service: ${service}`,
    `Date: ${r.day || NO_PREFERENCE}`,
    `Time: ${r.time ? `${r.time} Pacific` : NO_PREFERENCE}`,
    ...(r.timeline ? [`Timeline: ${r.timeline}`] : []),
    ...(r.notes.trim() ? ["", `Notes: ${r.notes.trim()}`] : []),
  ];
  return {
    name: r.name.trim(),
    business: r.business.trim(),
    email: r.email.trim(),
    phone: r.phone.trim(),
    service,
    message: lines.join("\n"),
  };
}

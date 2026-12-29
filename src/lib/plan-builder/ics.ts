// A calendar file with the target dates and the yearly review (RFC 5545).

import { openItems } from "./answers";
import type { Answers, BuilderContent } from "./types";
import { addDays, isDay, today as localDay } from "./words";

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/[;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, "\\n");

/** Lines may be 75 bytes long. Longer ones carry on after a line break and a space. */
export function foldLine(line: string): string {
  const out: string[] = [];
  let part = "";
  let size = 0;
  for (const ch of line) {
    const bytes = new TextEncoder().encode(ch).length;
    if (size + bytes > 74) {
      out.push(part);
      part = "";
      size = 0;
    }
    part += ch;
    size += bytes;
  }
  return [...out, part].join("\r\n ");
}

const compact = (day: string) => day.replace(/-/g, "");

/** Null when there is no date to put in it. */
export function buildCalendar(c: BuilderContent, a: Answers, now = new Date()): string | null {
  const stamp = `${now.toISOString().slice(0, 19).replace(/[-:]/g, "")}Z`;
  const event = (uid: string, day: string, summary: string, description: string, extra: string[] = []) => [
    "BEGIN:VEVENT",
    `UID:${uid}-${compact(day)}@written-plan`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${compact(day)}`,
    `DTEND;VALUE=DATE:${compact(addDays(day, 1))}`,
    ...extra,
    `SUMMARY:${esc(summary)}`,
    `DESCRIPTION:${esc(description)}`,
    "TRANSP:TRANSPARENT",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(summary)}`,
    "TRIGGER:PT9H",
    "END:VALARM",
    "END:VEVENT",
  ];
  const events = [
    ...openItems(c, a, localDay(now))
      .map((i) => event(i.id, i.date, `Security plan: ${i.title}`, `${i.suggested ? "Suggested date" : "Target date"} from your “not yet” list. When it's done, write the date on the list and change the plan.`)),
    ...(isDay(a.review)
      ? [event("review", a.review, "Security plan: yearly review", "Read the whole plan and change what is no longer true. Then sign and date it.", ["RRULE:FREQ=YEARLY"])]
      : []),
  ];
  if (!events.length) return null;
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Written plan builder//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    ...events.flat(),
    "END:VCALENDAR", "",
  ].map(foldLine).join("\r\n");
}

// The reminder box on the Check result. The browser and the server both read
// this file, so the wording on screen is the wording that gets saved.

/** Shown word for word. To change it, add the old full text to OLDER_WORDINGS. */
export const REMINDER_BOX = {
  title: "Email me reminders about this check.",
  detail:
    "Four at most: my saved result now, one nudge in about two weeks, a tax-season check, and a review in a year. They may mention Duke's paid help. I can stop anytime.",
  saved:
    "Duke will save your name, office name, email, phone if you give one, and number of open items. He'll also save when and where you ticked this box, and its wording. He won't get your answers.",
} as const;

export const REMINDER_WORDING = `${REMINDER_BOX.title} ${REMINDER_BOX.detail}\n\n${REMINDER_BOX.saved}`;

/** Someone may still have the page open from before a wording change. */
const OLDER_WORDINGS: readonly string[] = [];

/** The only page that shows the box. */
export const REMINDER_PAGE = "/tools/wisp";

/** What the CRM shows Duke, so this isn't mistaken for a request to call. */
export const REMINDER_SERVICE = "Reminder emails only";

/** What the browser sends. The time isn't in it: the server adds that. */
export type ReminderTick = { reminders: true; page: string; wording: string };

export const REMINDER_TICK: ReminderTick = { reminders: true, page: REMINDER_PAGE, wording: REMINDER_WORDING };

/** Null unless it's a real tick, from our page, with wording we have shown. */
export function readReminderTick(raw: unknown): ReminderTick | null {
  if (typeof raw !== "object" || raw === null) return null;
  const { reminders, page, wording } = raw as Record<string, unknown>;
  if (reminders !== true || page !== REMINDER_PAGE || typeof wording !== "string") return null;
  if (wording !== REMINDER_WORDING && !OLDER_WORDINGS.includes(wording)) return null;
  return { reminders, page, wording };
}

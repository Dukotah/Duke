// Contact facts and the links every page uses. Phone, email and address come
// from config/site.ts, so they stay the same everywhere.

import { BOOKING_URL, EMAIL, OPENING_HOURS, PHONE, PHONE_HREF } from "@/config/site";

export { BOOKING_URL, EMAIL, PHONE, PHONE_HREF };

/** The security plan side of the site. */
export const TAX_URL = "/tax";
/** The free online check. Its questions are for tax offices only. */
export const CHECK_URL = "/tools/wisp";
/** The longer tool, which writes a draft plan. */
export const BUILDER_URL = "/tools/wisp-builder";
/** Three small tools. Each answers one question and hands its answer to the builder. */
export const COUNT_URL = "/tools/5000-client-count";
export const LETTER_URL = "/tools/vendor-security-letter";
export const SETUP_URL = "/tools/fix-my-setup";

export const OWNER = "Duke Hutcheon";
export const HOME_BASE = "Santa Rosa, California";
export const REPLY_TIME = "within one business day";
export const VISIT_AREA = "We visit offices in Sonoma and Marin. For the rest of California we work over screen share.";

const clock = (t: string) => {
  const h = Number(t.split(":")[0]);
  return `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;
};
export const HOURS = `Monday to Friday, ${clock(OPENING_HOURS.opens)} to ${clock(OPENING_HOURS.closes)}`;

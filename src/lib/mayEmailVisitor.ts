import { getSuppressedEmails } from "@/lib/db";
import { isPlainEmail } from "@/lib/emailText";
import { withTimeout } from "@/lib/withTimeout";

/**
 * May a public form send its automatic email to this address?
 *
 * Anyone can type anyone's address into a form, so an address that opted out
 * gets nothing. If the opt-out list can't be read, we don't guess: the
 * auto-reply is skipped. Callers still notify the owner either way.
 */
export async function mayEmailVisitor(email: string): Promise<boolean> {
  if (!isPlainEmail(email)) return false;
  try {
    const optedOut = await withTimeout(getSuppressedEmails(), 3000, "opt-out list");
    return !optedOut.some((e) => e.trim().toLowerCase() === email.trim().toLowerCase());
  } catch (err) {
    console.error("Opt-out list unavailable; skipping visitor email:", err);
    return false;
  }
}

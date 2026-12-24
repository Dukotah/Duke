import { BOOKING_URL, CHECK_URL, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { H2, LEAD, WIDTH } from "./styles";
import { ButtonLink, ButtonRow } from "./links";

const words = {
  // The online questions are written for tax offices.
  online: "Answer plain questions about your office and see what's in place and what isn't yet. Fix the rest yourself, or ask us to.",
  phone: "Call and we'll go through plain questions about your office. You keep the list of what's in place and what isn't yet. Please don't tell us any passwords, or anything about a client or patient.",
};

/**
 * The last thing on a page. `check="online"` sends people to the WISP Check, so
 * use it on tax pages only. Every other page uses `check="phone"`.
 */
export default function CallToAction({
  check,
  title = "Find out what you already have",
  body,
}: {
  check: "online" | "phone";
  title?: string;
  body?: React.ReactNode;
}) {
  return (
    <section className="bg-ink-1">
      <div className={`${WIDTH} grid gap-x-16 gap-y-8 py-14 sm:py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center`}>
        <div>
          <h2 className={H2}>{title}</h2>
          <p className={`${LEAD} mt-4`}>{body ?? words[check]}</p>
        </div>
        <ButtonRow>
          {check === "online" ? (
            <>
              <ButtonLink href={CHECK_URL}>Start the free check</ButtonLink>
              <ButtonLink href={PHONE_HREF} look="second">Call {PHONE}</ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
              <ButtonLink href={BOOKING_URL} look="second">Book a call</ButtonLink>
            </>
          )}
        </ButtonRow>
      </div>
    </section>
  );
}

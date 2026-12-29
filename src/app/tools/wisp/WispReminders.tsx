"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PHONE, PHONE_HREF } from "@/config/site";
import {
  HANDOFF_LABELS,
  buildHandoff,
  contactProblems,
  sendHandoff,
  type Contact,
  type HandoffBody,
  type SendResult,
} from "@/lib/wisp/handoff";
import { REMINDER_BOX, REMINDER_PAGE, REMINDER_TICK } from "@/lib/wisp/reminders";
import ContactFields, { focusFirstProblem } from "./ContactFields";
import { CARD, HEADING, MAIN_BUTTON } from "./styles";

/** Asking for reminder emails. Kept apart from WispHandoff, which asks for a call. */
export default function WispReminders({ openItems }: { openItems: number }) {
  const [contact, setContact] = useState<Contact>({ name: "", business: "", email: "", phone: "" });
  const [ticked, setTicked] = useState(false);
  const [checked, setChecked] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | SendResult>("idle");
  const boxRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const body = buildHandoff(contact, openItems);
  const problems = checked ? contactProblems(contact) : {};
  const needsTick = checked && !ticked;

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  async function send() {
    if (status === "sending") return;
    setChecked(true);
    if (!ticked) {
      boxRef.current?.focus();
      return;
    }
    if (focusFirstProblem("wisp-remind", contactProblems(contact))) return;
    setStatus("sending");
    setStatus(await sendHandoff({ ...body, consent: REMINDER_TICK }));
  }

  const card = `${CARD} pt-8 print:hidden`;

  if (status === "sent") {
    return (
      <section className={card}>
        <h2 ref={doneRef} tabIndex={-1} className={`${HEADING} outline-none`}>
          Your request is saved
        </h2>
        <p className="mt-2 text-zinc-300">
          If you told us to stop emailing you before, that still counts, and you won&apos;t get reminders. This
          isn&apos;t a request for a call.
        </p>
        <p className="mt-2 text-zinc-300">
          We don&apos;t have your answers, so print or save this page if you want to keep them.
        </p>
      </section>
    );
  }

  const sent: [string, string][] = [
    ...(Object.keys(body) as (keyof HandoffBody)[]).map((k): [string, string] => [HANDOFF_LABELS[k], body[k] || "(blank)"]),
    ["Reminder box", ticked ? "Ticked" : "Not ticked yet"],
    ["Page", REMINDER_PAGE],
    ["Wording", "The text of the box above, word for word"],
  ];

  return (
    <section className={card} aria-labelledby="wisp-remind-title">
      <h2 id="wisp-remind-title" className={HEADING}>
        Want email reminders?
      </h2>
      <p className="mt-2 text-zinc-300">
        This isn&apos;t a request for a call. Nothing is sent until you press the button below.
      </p>

      <div className="mt-5 rounded-md border border-zinc-500 p-4">
        <label className="flex cursor-pointer items-start gap-3 text-zinc-300">
          <input
            ref={boxRef}
            id="wisp-remind-box"
            type="checkbox"
            checked={ticked}
            onChange={(e) => setTicked(e.target.checked)}
            aria-invalid={needsTick}
            aria-describedby={`wisp-remind-saved${needsTick ? " wisp-remind-box-error" : ""}`}
            className="mt-0.5 h-5 w-5 shrink-0 accent-copper outline-none focus-visible:ring-4 focus-visible:ring-copper/60"
          />
          <span className="min-w-0">
            <strong className="font-semibold text-white">{REMINDER_BOX.title}</strong> {REMINDER_BOX.detail}
          </span>
        </label>
        <p id="wisp-remind-saved" className="mt-3 text-zinc-300">
          {REMINDER_BOX.saved}
        </p>
        {needsTick && (
          <p id="wisp-remind-box-error" className="mt-3 text-sm font-semibold text-copper-bright">
            Tick the box if you want the reminders.
          </p>
        )}
      </div>

      <ContactFields idPrefix="wisp-remind" contact={contact} problems={problems} autoFill onChange={setContact} />

      <div className="mt-6 rounded-md border border-copper-dim bg-ink-1 p-4">
        <h3 className="font-semibold text-white">This is everything that gets sent</h3>
        <dl className="mt-3 space-y-1.5 text-sm">
          {sent.map(([label, value]) => (
            <div key={label} className="flex flex-wrap gap-x-2">
              <dt className="text-zinc-300">{label}:</dt>
              <dd className="min-w-0 break-words font-medium text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
        Our server adds the time and puts it all in our customer records. Your answers and list of open items are not
        sent. Your details aren&apos;t deleted automatically, but you can ask us to delete them. See our{" "}
        <Link href="/privacy" className="text-copper-bright underline">
          privacy policy
        </Link>
        .
      </p>

      {/* aria-disabled, not disabled: disabling it would drop keyboard focus. send() ignores a second press. */}
      <button type="button" onClick={send} aria-disabled={status === "sending"} className={`${MAIN_BUTTON} mt-5`}>
        {status === "sending" ? "Saving" : "Email me reminders"}
      </button>
      <div role="alert">
        {(status === "busy" || status === "failed") && (
          <p className="mt-3 text-sm font-semibold text-copper-bright">
            {status === "busy"
              ? "Too many tries just now, so this wasn't saved. Wait a few minutes, or call "
              : "We couldn't confirm that this was saved, so don't count on any reminders. Try again, or call "}
            <a href={PHONE_HREF} className="underline">
              {PHONE}
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}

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
import ContactFields, { focusFirstProblem } from "./ContactFields";
import { CARD, HEADING, MAIN_BUTTON } from "./styles";

export default function WispHandoff({ openItems, mode }: { openItems: number; mode: "public" | "call" }) {
  const call = mode === "call";
  const [contact, setContact] = useState<Contact>({ name: "", business: "", email: "", phone: "" });
  const [checked, setChecked] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | SendResult>("idle");
  const doneRef = useRef<HTMLHeadingElement>(null);

  const body = buildHandoff(contact, openItems);
  const problems = checked ? contactProblems(contact) : {};

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  async function send() {
    if (status === "sending") return;
    setChecked(true);
    if (focusFirstProblem("wisp", contactProblems(contact))) return;
    setStatus("sending");
    setStatus(await sendHandoff(body));
  }

  const card = `${CARD} ${call ? "pt-5" : "pt-8"} print:hidden`;

  if (status === "sent") {
    return (
      <section className={card}>
        <h2 ref={doneRef} tabIndex={-1} className={`${HEADING} outline-none`}>
          Sent
        </h2>
        <p className="mt-2 text-zinc-300">
          {call
            ? "It's in the inbox. Tell them you'll write back within one business day, and to call if they don't hear from you."
            : "Duke will write back within one business day. If you don't hear from him, call "}
          {!call && <><a href={PHONE_HREF} className="whitespace-nowrap text-copper-bright underline">{PHONE}</a>.</>}
        </p>
      </section>
    );
  }

  return (
    <section className={card}>
      <h2 className={HEADING}>
        {call ? "Send their details in" : "Want Duke to get in touch?"}
      </h2>
      <p className="mt-2 text-zinc-300">
        {call
          ? "Only if they ask. Read them the box below before you press send."
          : "Only if you want to. Nothing is sent until you press the button below."}
      </p>

      <ContactFields idPrefix="wisp" contact={contact} problems={problems} autoFill={!call} onChange={setContact} />

      <div className="mt-6 rounded-md border border-copper-dim bg-ink-1 p-4">
        <h3 className="font-semibold text-white">This is everything that gets sent</h3>
        <dl className="mt-3 space-y-1.5 text-sm">
          {(Object.keys(body) as (keyof HandoffBody)[]).map((k) => (
            <div key={k} className="flex flex-wrap gap-x-2">
              <dt className="text-zinc-300">{HANDOFF_LABELS[k]}:</dt>
              <dd className="min-w-0 break-words font-medium text-white">{body[k] || "(blank)"}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
        {call ? "Their" : "Your"}{" "}
        answers and list of open items are not sent. This goes through our normal contact form, by
        email and into our customer records. It isn&apos;t deleted automatically, so we leave the sensitive part out.{" "}
        {call ? "They" : "You"} can ask us to delete it. See our{" "}
        <Link href="/privacy" className="text-copper-bright underline">
          privacy policy
        </Link>
        .
      </p>

      {/* aria-disabled, not disabled: disabling it would drop keyboard focus. send() ignores a second press. */}
      <button type="button" onClick={send} aria-disabled={status === "sending"} className={`${MAIN_BUTTON} mt-5`}>
        {status === "sending" ? "Sending" : "Send this to Duke"}
      </button>
      <div role="alert">
        {(status === "busy" || status === "failed") && (
          <p className="mt-3 text-sm font-semibold text-copper-bright">
            {status === "busy" ? "Too many tries just now. Wait a few minutes, or call " : "That didn't go through. Try again, or call "}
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

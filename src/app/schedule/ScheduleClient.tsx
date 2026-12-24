"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { TextLink } from "@/components/compliance/links";
import { BODY, H3 } from "@/components/compliance/styles";
import { EMAIL, PHONE, PHONE_HREF, REPLY_TIME } from "@/content/compliance/contact";
import { track } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import {
  NO_PREFERENCE,
  TIMELINES,
  TIMES,
  TOPICS,
  callBody,
  callProblems,
  topicOf,
  weekdaysAhead,
  type CallProblems,
  type CallRequest,
} from "@/lib/callRequest";

// Outside the component, so the render stays pure.
const nowMs = () => Date.now();
// Starts a weekday late, so no one picks a time that passes before Duke has replied.
const nextDays = () => weekdaysAhead(new Date(), 11).slice(1);
const never = () => () => {};

const input =
  "w-full min-h-12 rounded-md border border-zinc-500 bg-ink-0 px-4 py-3 text-base text-white outline-none transition-colors focus-visible:border-copper-bright focus-visible:ring-2 focus-visible:ring-copper-bright";
const label = "mb-1.5 block text-[0.9375rem] font-medium text-white";
const hint = "mt-1.5 text-sm leading-relaxed text-zinc-400";

const EMPTY: CallRequest = {
  topic: "security-compliance", day: "", time: "", timeline: "", name: "", business: "", email: "", phone: "", notes: "",
};

function Field({
  id, title, problem, note, children,
}: {
  id: string; title: string; problem?: string; note?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={label}>{title}</label>
      {children}
      {note && <p id={`${id}-hint`} className={hint}>{note}</p>}
      {problem && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-400">{problem}</p>}
    </div>
  );
}

export default function ScheduleClient() {
  const [form, setForm] = useState<CallRequest>(EMPTY);
  const [problems, setProblems] = useState<CallProblems>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "busy" | "failed">("idle");
  const [honeypot, setHoneypot] = useState("");
  const [startedAt] = useState(() => Date.now());
  const doneRef = useRef<HTMLHeadingElement>(null);

  // The page is built ahead of time, so the days are only worked out in the browser.
  const inBrowser = useSyncExternalStore(never, () => true, () => false);
  const days = useMemo(() => (inBrowser ? nextDays() : []), [inBrowser]);

  useEffect(() => {
    track("schedule_started");
  }, []);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  function set<K extends keyof CallRequest>(key: K, value: CallRequest[K]) {
    const next = { ...form, [key]: value };
    setForm(next);
    if (key === "topic") track("schedule_service_selected", { service: next.topic });
    if ((key === "day" || key === "time") && next.day && next.time) {
      track("schedule_datetime_selected", { service: next.topic, time: next.time });
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const found = callProblems(form);
    setProblems(found);
    const first = (["name", "business", "email"] as const).find((k) => found[k]);
    if (first) {
      document.getElementById(`call-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const body = callBody(form);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...body,
          company_website: honeypot,
          elapsedMs: nowMs() - startedAt,
          attribution: getAttribution(),
        }),
        // Never wait forever if the server hangs.
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) {
        setStatus(res.status === 429 ? "busy" : "failed");
        return;
      }
      track("schedule_booked", { service: body.service });
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    const when = form.day || form.time
      ? `${form.day || "Any day"}, ${form.time ? `${form.time} Pacific` : "any time"}`
      : NO_PREFERENCE;
    return (
      <div className="max-w-2xl">
        <h3 ref={doneRef} tabIndex={-1} className="font-[family-name:var(--font-body)] text-2xl font-medium text-white outline-none">
          Request received
        </h3>
        <p className={`${BODY} mt-3`}>
          The time isn&apos;t set yet. Duke will write to <span className="break-words font-medium text-white">{form.email}</span>{" "}
          {REPLY_TIME}{" "}
          to agree on one.
        </p>
        <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
          {[["About", topicOf(form.topic).label], ["Time you asked for", when]].map(([k, v]) => (
            <div key={k} className="grid gap-x-8 gap-y-1 py-3.5 sm:grid-cols-[13rem_minmax(0,1fr)]">
              <dt className="font-medium text-white">{k}</dt>
              <dd className="text-zinc-300">{v}</dd>
            </div>
          ))}
        </dl>
        <p className={`${BODY} mt-6`}>
          Need it sooner, or didn&apos;t hear from him? Call <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink>.
        </p>
      </div>
    );
  }

  const text = (key: "name" | "business" | "email" | "phone", described?: string) => ({
    id: `call-${key}`,
    name: key,
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => set(key, e.target.value),
    className: input,
    ...(key === "phone" ? {} : { "aria-required": true }),
    ...(key !== "phone" && problems[key] ? { "aria-invalid": true } : {}),
    "aria-describedby": key !== "phone" && problems[key] ? `call-${key}-error` : described,
  });

  return (
    <form onSubmit={submit} noValidate className="max-w-2xl space-y-8">
      <noscript>
        <p className={BODY}>This form needs JavaScript. Please call or email instead.</p>
      </noscript>
      {/* Honeypot: hidden from people and screen readers. Bots fill it in. */}
      <input
        type="text" name="company_website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1} autoComplete="off" aria-hidden="true"
        className="absolute left-[-9999px] top-[-9999px] h-0 w-0 opacity-0"
      />

      <fieldset>
        <legend className={`${H3} mb-3`}>What is the call about?</legend>
        <div className="divide-y divide-hairline border-y border-hairline">
          {TOPICS.map((t) => (
            <label key={t.id} className="flex min-h-14 cursor-pointer items-start gap-3.5 py-3.5">
              <input
                type="radio" name="topic" value={t.id} checked={form.topic === t.id} onChange={() => set("topic", t.id)}
                className="mt-1 h-5 w-5 shrink-0 accent-[var(--copper)]"
              />
              <span>
                <span className="block font-medium text-white">{t.label}</span>
                <span className="block text-[0.9375rem] text-zinc-400">{t.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={`${H3} mb-3`}>What time works for you?</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="call-day" title="Day">
            <select id="call-day" value={form.day} onChange={(e) => set("day", e.target.value)} className={input}>
              <option value="">{NO_PREFERENCE}</option>
              {days.map((d) => <option key={d}>{d}</option>)}
            </select>
          </Field>
          <Field id="call-time" title="Time (Pacific)">
            <select id="call-time" value={form.time} onChange={(e) => set("time", e.target.value)} className={input}>
              <option value="">{NO_PREFERENCE}</option>
              {TIMES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
        </div>
        <p className={hint}>This is a request. The time is set once Duke confirms it by email.</p>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className={`${H3} mb-3`}>How do we reach you?</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="call-name" title="Your name" problem={problems.name}>
            <input type="text" autoComplete="name" {...text("name")} />
          </Field>
          <Field id="call-business" title="Office name" problem={problems.business}>
            <input type="text" autoComplete="organization" {...text("business")} />
          </Field>
          <Field id="call-email" title="Email" problem={problems.email}>
            <input type="email" inputMode="email" autoComplete="email" {...text("email")} />
          </Field>
          <Field id="call-phone" title="Phone (optional)" note="The number to call you on.">
            <input type="tel" inputMode="tel" autoComplete="tel" {...text("phone", "call-phone-hint")} />
          </Field>
        </div>
        <Field id="call-timeline" title="How soon do you want the work done? (optional)">
          <select id="call-timeline" value={form.timeline} onChange={(e) => set("timeline", e.target.value)} className={input}>
            <option value="">Choose one</option>
            {TIMELINES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field id="call-notes" title="Anything we should know? (optional)" note="Please don't send passwords, or anything about a client or patient.">
          <textarea
            id="call-notes" rows={3} value={form.notes} onChange={(e) => set("notes", e.target.value)}
            aria-describedby="call-notes-hint" className={input}
          />
        </Field>
      </fieldset>

      {(status === "busy" || status === "failed") && (
        <div role="alert" className="rounded-md border border-red-400 p-4">
          <p className="font-semibold text-red-400">Your request wasn&apos;t sent</p>
          <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-300">
            {status === "busy" ? "There were too many tries just now. Wait a few minutes, or call " : "Please try again, or call "}
            <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink> or email{" "}
            <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink>.
          </p>
        </div>
      )}

      <div>
        <button
          type="submit" aria-disabled={status === "sending"}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-copper px-8 py-3 text-base font-semibold transition-colors hover:bg-copper-bright aria-disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? "Sending" : "Ask for this call"}
        </button>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          See our <TextLink href="/privacy">privacy policy</TextLink> for what we keep.
        </p>
      </div>
    </form>
  );
}

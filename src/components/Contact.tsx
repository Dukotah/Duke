"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { track } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import Section from "@/components/compliance/Section";
import { TextLink } from "@/components/compliance/links";
import { BOOKING_URL, EMAIL, HOURS, PHONE, PHONE_HREF, REPLY_TIME } from "@/content/compliance/contact";

// Module-level so the purity linter doesn't flag a Date.now() call inside the
// component (it's only ever called from the submit event handler, not render).
const nowMs = () => Date.now();

type FormData = {
  name: string;
  business: string;
  email: string;
  phone?: string;
  service: string;
  message?: string;
  // Honeypot — must stay empty. Bots that auto-fill every field trip this.
  company_website?: string;
};

/** The contact form. A page can change the heading and the first line. */
export default function Contact({
  title = "Contact us",
  lead = "Ask a question, or tell us a little about your business and what you'd like help with.",
}: {
  title?: string;
  lead?: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  // Captured once at mount; a near-instant submit (< 2s) is almost certainly a bot.
  const [startedAt] = useState(() => Date.now());
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsedMs: nowMs() - startedAt, attribution: getAttribution() }),
        // Never let the UI spin forever if the API hangs — surface an error instead.
        signal: AbortSignal.timeout(15000),
      });
      if (res.ok) {
        track("contact_form_submit");
        router.push("/thank-you");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full min-h-12 rounded-md border border-zinc-500 bg-ink-0 px-4 py-3 text-base text-white placeholder:text-zinc-500 outline-none transition-colors focus-visible:border-copper-bright focus-visible:ring-2 focus-visible:ring-copper-bright";
  const labelClass = "mb-1.5 block text-[0.9375rem] font-medium text-white";
  const errorClass = "mt-1.5 text-sm font-medium text-red-400";

  return (
    <Section
      id="contact"
      title={title}
      lead={
        <>
          <p>{lead}</p>
          <p>
            Call <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink>, {HOURS}. Email{" "}
            <TextLink href={`mailto:${EMAIL}`} className="break-words">{EMAIL}</TextLink>. Or{" "}
            <TextLink href={BOOKING_URL}>book a call</TextLink>.
          </p>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-5" noValidate>
        {/* Honeypot: hidden from people and screen readers. Bots fill it in. */}
        <input
          type="text"
          {...register("company_website")}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] top-[-9999px] h-0 w-0 opacity-0"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className={labelClass}>Your name</label>
            <input id="contact-name" autoComplete="name" {...register("name", { required: true })} className={inputClass} aria-required="true" aria-invalid={errors.name ? "true" : undefined} aria-describedby={errors.name ? "contact-name-error" : undefined} />
            {errors.name && <p id="contact-name-error" role="alert" className={errorClass}>Enter your name</p>}
          </div>
          <div>
            <label htmlFor="contact-business" className={labelClass}>Business name</label>
            <input id="contact-business" autoComplete="organization" {...register("business", { required: true })} className={inputClass} aria-required="true" aria-invalid={errors.business ? "true" : undefined} aria-describedby={errors.business ? "contact-business-error" : undefined} />
            {errors.business && <p id="contact-business-error" role="alert" className={errorClass}>Enter your business name</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className={labelClass}>Email</label>
            <input id="contact-email" autoComplete="email" {...register("email", { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })} type="email" inputMode="email" className={inputClass} aria-required="true" aria-invalid={errors.email ? "true" : undefined} aria-describedby={errors.email ? "contact-email-error" : undefined} />
            {errors.email && <p id="contact-email-error" role="alert" className={errorClass}>{errors.email.type === "pattern" ? "Check the email address" : "Enter your email"}</p>}
          </div>
          <div>
            <label htmlFor="contact-phone" className={labelClass}>Phone (optional)</label>
            <input id="contact-phone" autoComplete="tel" {...register("phone")} type="tel" inputMode="tel" className={inputClass} />
          </div>
        </div>

        <div>
          <label htmlFor="contact-service" className={labelClass}>What can we help with?</label>
          <select id="contact-service" {...register("service", { required: true })} className={inputClass} aria-required="true" aria-invalid={errors.service ? "true" : undefined} aria-describedby={errors.service ? "contact-service-error" : undefined}>
            <option value="">Choose one</option>
            {/* The values go to the inbox and the CRM. Change the words, not the values. */}
            <option value="it-support">IT support or automation</option>
            <option value="website">Website help</option>
            <option value="security-compliance">Security plan or setup</option>
            <option value="other">Something else</option>
          </select>
          {errors.service && <p id="contact-service-error" role="alert" className={errorClass}>Choose one from the list</p>}
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>Your message (optional)</label>
          <textarea
            id="contact-message"
            {...register("message")}
            rows={4}
            aria-describedby="contact-message-hint"
            className={inputClass}
          />
          <p id="contact-message-hint" className="mt-1.5 text-sm leading-relaxed text-zinc-400">
            Please don&apos;t send passwords, or anything about a client or patient.
          </p>
        </div>

        {status === "error" && (
          <div role="alert" className="rounded-md border border-red-400 p-4">
            <p className="font-semibold text-red-400">Your message wasn&apos;t sent</p>
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-300">
              Please email <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink> or call{" "}
              <TextLink href={PHONE_HREF} className="whitespace-nowrap">{PHONE}</TextLink>.
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-copper px-8 py-3 text-base font-semibold transition-colors hover:bg-copper-bright disabled:opacity-60 sm:w-auto"
        >
          {status === "loading" ? "Sending" : "Send message"}
        </button>
        <p className="text-sm leading-relaxed text-zinc-400">
          Duke replies {REPLY_TIME}. See our <TextLink href="/privacy">privacy policy</TextLink> for what we keep.
        </p>
      </form>
    </Section>
  );
}

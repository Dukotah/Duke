"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Phone } from "lucide-react";
import { contactProblems } from "@/lib/callRequest";

type Message = {
  from: "user" | "bot";
  text: string;
};

// Which kind of request each starter button sends with the message.
const QUICK_REPLIES = {
  "Help with a security plan": "security-compliance",
  "Price for my office": "security-compliance",
  "IT or website help": "it-support",
  "Something else": "other",
} as const;
const serviceFor = (text: string) => QUICK_REPLIES[text as keyof typeof QUICK_REPLIES] ?? "other";

const BOT_INTROS: Message[] = [
  {
    from: "bot",
    text: "Leave a question for Duke here. He replies himself, within one business day. Please don't send passwords, or anything about a client or patient.",
  },
];

const FIELD =
  "w-full min-w-0 min-h-11 rounded-md border border-zinc-500 bg-ink-0 px-3 py-2 text-base text-white placeholder:text-zinc-500 focus:outline-none focus:border-copper focus-visible:ring-2 focus-visible:ring-copper aria-invalid:border-red-400";

const problemText = "mt-1 text-sm font-medium text-red-400";

type Problems = Partial<Record<"name" | "email", string>>;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(BOT_INTROS);
  const [input, setInput] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [problems, setProblems] = useState<Problems>({});
  const [step, setStep] = useState<"chat" | "collect" | "done">("chat");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open && messages.length > 1) bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, open, failed]);

  // Each step takes away the button that was just pressed, so say where the
  // keyboard goes next. Otherwise it drops to the top of the page.
  useEffect(() => {
    if (!open) return;
    (step === "collect" ? nameRef : panelRef).current?.focus({ preventScroll: true });
  }, [open, step]);

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [
      ...prev,
      { from: "user", text },
      { from: "bot", text: "Thanks. What's your name, and where should Duke reply?" },
    ]);
    setInput("");
    setStep("collect");
  };

  const submitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const { name: nameProblem, email: emailProblem } = contactProblems({ name, email });
    setProblems({ name: nameProblem, email: emailProblem });
    if (nameProblem || emailProblem) {
      (nameProblem ? nameRef : emailRef).current?.focus();
      return;
    }
    const userMessage = messages.find((m) => m.from === "user")?.text || "";
    setSending(true);
    setFailed(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          business: "Chat Widget",
          service: serviceFor(userMessage),
          message: userMessage,
        }),
        // Never wait forever if the API hangs. Show the error instead.
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error(`Contact request failed: ${res.status}`);
    } catch {
      // Keep the form and what they typed so they can try again.
      setFailed(true);
      return;
    } finally {
      setSending(false);
    }
    setMessages((prev) => [
      ...prev,
      {
        from: "bot",
        text: `Thanks ${name.trim()}. Duke will reply within one business day. If it can't wait, call (707) 239-6725.`,
      },
    ]);
    setStep("done");
  };

  // On a phone the button would cover the first screen's own buttons, so it waits
  // until the visitor scrolls.
  // It also steps aside for the contact form, which does the same job.
  const [formInView, setFormInView] = useState(false);
  useEffect(() => {
    const form = document.getElementById("contact");
    if (!form) return;
    const seen = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting));
    seen.observe(form);
    return () => seen.disconnect();
  }, []);

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const unreadCount = !open && messages.length > BOT_INTROS.length ? 1 : 0;

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) close();
      }}
      className={`fixed font-[family-name:var(--font-heading)] bottom-24 right-6 flex-col items-end gap-3 md:bottom-6 md:flex ${
        // Open, it sits above the header. Closed, the phone menu covers it.
        open ? "z-[60]" : "z-40"
      } ${open || (scrolled && !formInView) ? "flex" : "hidden"}`}
    >
      {open && (
        <div
          id="chat-panel"
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-labelledby="chat-header"
          // Never taller than the space above the toggle button, or the close X
          // ends up off screen. The message list shrinks first, then the panel scrolls.
          className="outline-none flex max-h-[calc(100dvh-11rem)] w-80 max-w-[calc(100vw-3rem)] flex-col overflow-x-hidden overflow-y-auto rounded-lg border border-hairline shadow-xl sm:w-96 md:max-h-[calc(100dvh-6.5rem)]"
          style={{ backgroundColor: "var(--bg-1)" }}
        >
          {/* Header */}
          <div id="chat-header" className="sticky top-0 z-10 shrink-0 bg-ink-2 border-b border-hairline px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-copper flex items-center justify-center">
                <span className="text-ink-0 text-sm font-bold">D</span>
              </div>
              <div>
                <p className="text-white text-sm font-semibold">
                  Message Duke
                </p>
                <p className="text-xs text-zinc-300">Replies within one business day</p>
              </div>
            </div>
            <button type="button" onClick={close} aria-label="Close chat" className="-mr-2 flex h-11 w-11 items-center justify-center text-zinc-300 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div role="log" aria-label="Messages" tabIndex={0} className="h-64 min-h-20 shrink overflow-y-auto p-4 space-y-3 bg-ink-1">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-lg text-sm leading-relaxed ${
                    msg.from === "user"
                      ? "bg-copper text-ink-0"
                      : "bg-ink-2 border border-hairline text-zinc-300"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Quick replies */}
          {messages.length === 1 && (
            <div className="shrink-0 px-4 pb-2 pt-1 flex flex-wrap gap-2 bg-ink-1">
              {Object.keys(QUICK_REPLIES).map((r) => (
                <button
                  key={r}
                  data-quick-reply
                  onClick={() => sendMessage(r)}
                  className="min-h-9 px-3 py-1.5 text-sm rounded-md border border-zinc-500 text-zinc-300 hover:border-copper-dim hover:text-white transition-colors bg-ink-2"
                >
                  {r}
                </button>
              ))}
            </div>
          )}

          {/* Contact collect */}
          {step === "collect" && (
            <form onSubmit={submitContact} noValidate className="shrink-0 p-4 border-t border-hairline bg-ink-1 space-y-2">
              {failed && (
                <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3">
                  <p className="mb-1 text-sm font-medium text-white">
                    Message couldn&apos;t be sent
                  </p>
                  <p className="text-sm text-zinc-300">
                    Please try again, email{" "}
                    <a href="mailto:contact@copperbaytech.com" className="font-medium text-copper-bright underline">contact@copperbaytech.com</a>
                    {" "}or call{" "}
                    <a href="tel:+17072396725" className="whitespace-nowrap font-medium text-copper-bright underline">(707) 239-6725</a>.
                  </p>
                </div>
              )}
              <div>
                <input
                  ref={nameRef}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                  aria-required="true"
                  aria-invalid={problems.name ? true : undefined}
                  aria-describedby={problems.name ? "chat-name-error" : undefined}
                  autoComplete="name"
                  className={FIELD}
                />
                {problems.name && <p id="chat-name-error" role="alert" className={problemText}>{problems.name}</p>}
              </div>
              <div>
                <input
                  ref={emailRef}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  aria-label="Your email"
                  aria-required="true"
                  aria-invalid={problems.email ? true : undefined}
                  aria-describedby={problems.email ? "chat-email-error" : undefined}
                  autoComplete="email"
                  type="email"
                  className={FIELD}
                />
                {problems.email && <p id="chat-email-error" role="alert" className={problemText}>{problems.email}</p>}
              </div>
              <div className="flex gap-2">
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone (optional)"
                  aria-label="Your phone (optional)"
                  autoComplete="tel"
                  type="tel"
                  className={FIELD}
                />
                {/* aria-disabled, not disabled: disabling it would drop keyboard focus. */}
                <button
                  type="submit"
                  aria-disabled={sending}
                  aria-label="Submit contact details"
                  className="min-w-11 inline-flex items-center justify-center px-3 py-2 bg-copper rounded-md hover:bg-copper-bright transition-colors aria-disabled:opacity-40"
                >
                  <Send size={15} aria-hidden="true" />
                </button>
              </div>
            </form>
          )}

          {/* Chat input */}
          {step === "chat" && (
            <div className="shrink-0 p-4 border-t border-hairline bg-ink-1 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question"
                aria-label="Your question"
                className={FIELD}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                aria-label="Send message"
                className="min-w-11 inline-flex items-center justify-center px-3 py-2 bg-copper rounded-md hover:bg-copper-bright transition-colors disabled:opacity-40"
              >
                <Send size={15} />
              </button>
            </div>
          )}

          {/* Done state */}
          {step === "done" && (
            <div className="shrink-0 p-4 border-t border-hairline bg-ink-1 text-center">
              <a
                href="tel:+17072396725"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
              >
                <Phone size={14} /> (707) 239-6725
              </a>
            </div>
          )}
        </div>
      )}

      {/* Toggle button */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        className="relative h-12 w-12 md:h-14 md:w-14 rounded-full bg-copper text-ink-0 shadow-lg hover:bg-copper-bright transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-ink-0"
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        aria-controls="chat-panel"
      >
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-700 rounded-full text-[#fff] text-[10px] flex items-center justify-center font-bold">
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  );
}

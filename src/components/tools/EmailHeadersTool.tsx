"use client";

import { useState } from "react";
import { BODY, H3 } from "@/components/compliance/styles";
import { EXAMPLE, foundHeaders, parseHeaders, type AuthResult, type ParsedHeaders } from "@/lib/emailHeaders";

const CHECKS: { key: "spf" | "dkim" | "dmarc"; name: string; asks: string }[] = [
  { key: "spf", name: "SPF", asks: "Did it come from a server the sender allows?" },
  { key: "dkim", name: "DKIM", asks: "Is it signed, and unchanged since?" },
  { key: "dmarc", name: "DMARC", asks: "Does it match the domain in the From address?" },
];

function outcome(status: AuthResult["spf"]) {
  if (status === "pass") return { words: "Passed", color: "text-green-400" };
  if (status === "fail" || status === "softfail") return { words: "Did not pass", color: "text-red-400" };
  return { words: "No result shown", color: "text-zinc-300" };
}

const row = "grid gap-x-8 gap-y-1 py-3.5 sm:grid-cols-[13rem_minmax(0,1fr)]";
const rows = "divide-y divide-hairline border-y border-hairline";

export default function EmailHeadersTool() {
  const [input, setInput] = useState("");
  const [parsed, setParsed] = useState<ParsedHeaders | null>(null);

  return (
    <div className="max-w-3xl text-white">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) setParsed(parseHeaders(input));
        }}
      >
        <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-4">
          <label htmlFor="headers-input" className="text-[0.9375rem] font-medium">Paste the headers here</label>
          <button
            type="button"
            onClick={() => { setInput(EXAMPLE); setParsed(null); }}
            className="min-h-11 text-[0.9375rem] font-medium text-copper-bright underline underline-offset-4"
          >
            Fill in an example
          </button>
        </div>
        <textarea
          id="headers-input"
          value={input}
          onChange={(e) => { setInput(e.target.value); setParsed(null); }}
          rows={8}
          spellCheck={false}
          autoComplete="off"
          aria-describedby="headers-hint"
          className="w-full rounded-md border border-zinc-500 bg-ink-0 px-4 py-3 font-mono text-sm outline-none focus-visible:border-copper-bright focus-visible:ring-2 focus-visible:ring-copper-bright"
        />
        <p id="headers-hint" className="mt-1.5 text-sm leading-relaxed text-zinc-400">
          What you paste stays in your browser. It isn&apos;t sent to us.
        </p>
        <button
          type="submit"
          disabled={!input.trim()}
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-copper px-8 py-3 text-base font-semibold transition-colors hover:bg-copper-bright disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          Read the headers
        </button>
      </form>

      <div aria-live="polite">
        {parsed && !foundHeaders(parsed) && (
          <p className={`${BODY} mt-8`}>
            We couldn&apos;t find any email headers in that. The steps below show where to find them. Copy everything you
            see there, then paste it here.
          </p>
        )}
        {parsed && foundHeaders(parsed) && (
          <div className="mt-10 space-y-10">
            <div>
              <h3 className={`${H3} mb-3`}>What the headers say</h3>
              <dl className={rows}>
                {CHECKS.map((c) => {
                  const o = outcome(parsed.auth[c.key]);
                  const detail = parsed.auth[`${c.key}Detail`];
                  return (
                    <div key={c.key} className={row}>
                      <dt>
                        <span className="font-semibold">{c.name}</span>
                        <span className="block text-sm leading-relaxed text-zinc-400">{c.asks}</span>
                      </dt>
                      <dd>
                        <span className={`font-semibold ${o.color}`}>{o.words}</span>
                        {detail && <span className="mt-1 block break-all font-mono text-sm text-zinc-400">{detail}</span>}
                      </dd>
                    </div>
                  );
                })}
              </dl>
              <p className={`${BODY} mt-4`}>
                A pass doesn&apos;t make an email safe. It only means the message came from the domain it names, and
                anyone can buy a domain. If it asks for money, a login or a client&apos;s file, call the person first.
              </p>
            </div>

            {parsed.warnings.length > 0 && (
              <div className="rounded-md border border-red-400 px-5 py-5">
                <h3 className={H3}>Look twice</h3>
                <ul className="mt-2 space-y-2">
                  {parsed.warnings.map((w) => <li key={w} className="break-words leading-relaxed text-zinc-300">{w}</li>)}
                </ul>
              </div>
            )}

            <div>
              <h3 className={`${H3} mb-3`}>The message</h3>
              <dl className={rows}>
                {([
                  ["From", parsed.from],
                  ["To", parsed.to],
                  ["Subject", parsed.subject],
                  ["Date", parsed.date],
                  ["Bounced mail goes to", parsed.returnPath],
                ] as const).map(([k, v]) => (
                  <div key={k} className={row}>
                    <dt className="font-medium">{k}</dt>
                    <dd className="break-all font-mono text-sm leading-relaxed text-zinc-300">{v || "Not shown"}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {parsed.hops.length > 0 && (
              <div>
                <h3 className={`${H3} mb-3`}>The servers it passed through, first to last</h3>
                <ol className={rows}>
                  {parsed.hops.map((h, i) => (
                    <li key={i} className="py-3 text-zinc-300">
                      <span className="break-all font-mono text-sm">
                        {h.from === "unknown" ? "" : `${h.from} to `}{h.by}
                      </span>
                      {h.delay && <span className="block text-sm text-zinc-400">{h.delay} after the one before</span>}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

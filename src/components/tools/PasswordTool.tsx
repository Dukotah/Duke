"use client";

import { useRef, useState } from "react";
import { BODY } from "@/components/compliance/styles";
import { checkLeaks, passwordStrength, type LeakResult } from "@/lib/passwordCheck";

export default function PasswordTool() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [leak, setLeak] = useState<LeakResult | null>(null);
  const [checking, setChecking] = useState(false);
  const latest = useRef("");
  const strength = password ? passwordStrength(password) : null;

  async function check(e: React.FormEvent) {
    e.preventDefault();
    if (!password || checking) return;
    setChecking(true);
    const result = await checkLeaks(password);
    // They may have typed something else while we waited.
    if (latest.current === password) setLeak(result);
    setChecking(false);
  }

  return (
    <div className="max-w-2xl text-white">
      <form onSubmit={check}>
        <label htmlFor="password-input" className="mb-1.5 block text-[0.9375rem] font-medium">Password to test</label>
        <div className="flex gap-2">
          <input
            id="password-input"
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => {
              latest.current = e.target.value;
              setPassword(e.target.value);
              setLeak(null);
            }}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-describedby="password-hint"
            className="min-h-12 w-full min-w-0 rounded-md border border-zinc-500 bg-ink-0 px-4 py-3 text-base outline-none focus-visible:border-copper-bright focus-visible:ring-2 focus-visible:ring-copper-bright"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-pressed={show}
            aria-label="Show password"
            className="min-h-12 w-20 shrink-0 rounded-md border border-zinc-500 px-4 font-medium hover:border-copper-bright"
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>
        <p id="password-hint" className="mt-1.5 text-sm leading-relaxed text-zinc-400">
          It stays in your browser. We never see it.
        </p>

        <div aria-live="polite">
          {strength && (
            <div className="mt-6">
              <div aria-hidden="true" className="flex gap-1.5">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`h-1.5 flex-1 ${i <= strength.score ? "bg-copper" : "bg-ink-3"}`} />
                ))}
              </div>
              <p className="mt-2.5 font-semibold">{strength.label}</p>
              {strength.tips.length > 0 && (
                <ul className="mt-1 space-y-1 text-zinc-300">{strength.tips.map((t) => <li key={t}>{t}</li>)}</ul>
              )}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={!password}
          aria-disabled={checking}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-copper px-8 py-3 text-base font-semibold transition-colors hover:bg-copper-bright disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {checking ? "Looking" : "Look for it in known leaks"}
        </button>
      </form>

      <div aria-live="polite">
        {leak && (
          <div className="mt-8 border-t border-hairline pt-6">
            {leak.kind === "found" && (
              <>
                <p className="text-lg font-semibold text-red-400">Found in leaked lists</p>
                <p className={`${BODY} mt-1.5`}>
                  It appears {leak.times.toLocaleString("en-US")} {leak.times === 1 ? "time" : "times"} in the lists Have I
                  Been Pwned has collected. Stop using it, and change it anywhere you use it now.
                </p>
              </>
            )}
            {leak.kind === "clear" && (
              <>
                <p className="text-lg font-semibold text-green-400">Not in the lists</p>
                <p className={`${BODY} mt-1.5`}>
                  Have I Been Pwned doesn&apos;t have this one. That doesn&apos;t make it a good password, so check the
                  strength above too.
                </p>
              </>
            )}
            {leak.kind === "error" && (
              <>
                <p className="text-lg font-semibold">We couldn&apos;t look it up</p>
                <p className={`${BODY} mt-1.5`}>The lookup service didn&apos;t answer. Try again in a minute.</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

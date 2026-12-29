"use client";

import { useId, useState } from "react";
import { FIELD } from "@/app/tools/wisp/styles";
import { COUNT_ROWS, SIDES, countUp, readCount, type CountId } from "@/lib/wisp/count";
import ToBuilder from "../_small/ToBuilder";

const show = (n: number) => n.toLocaleString("en-US");

export default function Counter() {
  const [typed, setTyped] = useState<Partial<Record<CountId, string>>>({});
  const id = useId();
  const r = countUp(typed);
  const blank = COUNT_ROWS.filter((x) => !(typed[x.id] ?? "").trim());
  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <fieldset className="min-w-0">
        <legend className="text-lg font-semibold text-white">Count each person once</legend>
        <div className="mt-2 divide-y divide-hairline">
          {COUNT_ROWS.map((row) => {
            const text = typed[row.id] ?? "";
            const bad = !!text.trim() && readCount(text) === null;
            return (
              <div key={row.id} className="grid items-center gap-x-4 gap-y-2 sm:grid-cols-[minmax(0,1fr)_7rem] py-3">
                <div>
                  <label htmlFor={`${id}-${row.id}`} className="font-medium leading-snug text-white">{row.label}</label>
                  <p id={`${id}-${row.id}-help`} className="mt-0.5 text-[0.9375rem] leading-snug text-zinc-300">{row.help}</p>
                  {bad && <p id={`${id}-${row.id}-bad`} className="mt-0.5 text-[0.9375rem] font-semibold text-copper-bright">Type a whole number, such as 640.</p>}
                </div>
                <input
                  id={`${id}-${row.id}`}
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={9}
                  value={text}
                  onChange={(e) => setTyped({ ...typed, [row.id]: e.target.value })}
                  aria-describedby={`${id}-${row.id}-help${bad ? ` ${id}-${row.id}-bad` : ""}`}
                  aria-invalid={bad || undefined}
                  className={`${FIELD} min-h-12 max-w-32 tabular-nums sm:text-right`}
                />
              </div>
            );
          })}
        </div>
      </fieldset>
      <div className="min-w-0 border-t border-hairline pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <div role="status">
          {r ? (
            <>
              <p className="text-zinc-300">Clients: <span className="font-semibold tabular-nums text-white">{show(r.clients)}</span></p>
              <p className="text-zinc-300">Everyone on file: <span className="font-semibold tabular-nums text-white">{show(r.everyone)}</span></p>
              <p className="mt-3 text-xl font-semibold leading-snug text-white">{SIDES[r.side].title}</p>
              <p className="mt-2 leading-relaxed text-zinc-300">{SIDES[r.side].body}</p>
              {blank.length > 0 && r.side !== "over" && <p className="mt-2 leading-relaxed text-zinc-300">Still blank, and counted as nobody: {blank.map((x) => x.label.charAt(0).toLowerCase() + x.label.slice(1)).join("; ")}.</p>}
            </>
          ) : (
            <p className="leading-relaxed text-zinc-300">Your two totals show up here. Guess if you have to, and count properly later.</p>
          )}
        </div>
        <div className="mt-5">
          <ToBuilder bring={r && { from: "count", under: r.side === "under" ? "yes" : r.side === "over" ? "no" : "unsure", number: r.side === "between" ? undefined : r.side === "under" ? r.everyone : r.clients }}>
            {r ? "Use this in my security plan" : "Write my security plan"}
          </ToBuilder>
        </div>
      </div>
    </div>
  );
}

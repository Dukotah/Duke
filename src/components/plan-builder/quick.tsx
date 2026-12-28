"use client";

import { isSolo, needOf, recordOf, sizeOf } from "@/lib/plan-builder/answers";
import type { Answers, BuilderContent } from "@/lib/plan-builder/types";
import { say } from "@/lib/plan-builder/words";
import { BLOCK, Pick, TextField, Ticks } from "./fields";
import { NOTE, words } from "./steps";

// The short way through: three screens, mostly taps, and nothing is required.

type Props = { c: BuilderContent; a: Answers; change: (edit: (a: Answers) => Answers) => void };

export function QuickOffice({ c, a, change }: Props) {
  const w = words(c, a);
  const office = (patch: Partial<Answers["office"]>) => change((x) => ({ ...x, office: { ...x.office, ...patch } }));
  return (
    <>
      <Pick
        label={w("size").label}
        options={c.sizes}
        value={a.office.size}
        clear={false}
        onChange={(v) => office({ size: v as Answers["office"]["size"] })}
      />
      {a.office.size === "large" && <p className={NOTE}>This tool is made for offices of up to 10 people. You can still use it, but a bigger office usually needs more than this plan covers.</p>}
      <div className={BLOCK}>
        <Pick
          label={w("under").label}
          why={c.countHow}
          columns={3}
          clear={false}
          options={[{ id: "yes", label: `Fewer than ${c.sizeLine.toLocaleString("en-US")}` }, { id: "no", label: `${c.sizeLine.toLocaleString("en-US")} or more` }, { id: "unsure", label: "Not sure" }]}
          value={a.count.under}
          onChange={(under) => change((x) => ({ ...x, count: { ...x.count, under: under as Answers["count"]["under"] } }))}
        />
        <p role="status" className={a.count.under ? "mt-3 text-[0.9375rem] leading-relaxed text-zinc-300" : "sr-only"}>
          {a.count.under === "yes" && "Four parts of the rule are optional for you. Your plan marks them."}
          {a.count.under === "no" && "Nothing is optional because of size."}
          {a.count.under === "unsure" && "That's fine. We treat nothing as optional, and counting goes on your list."}
        </p>
      </div>
      <div className={`${BLOCK} grid gap-x-6 gap-y-4 sm:grid-cols-2`}>
        <TextField small label="Office name (you can skip this)" value={a.office.name} onChange={(name) => office({ name })} />
        <TextField small label={isSolo(a) ? "Your name (you can skip this)" : "Person in charge of security (you can skip this)"} value={a.office.lead} onChange={(lead) => office({ lead })} />
      </div>
    </>
  );
}

const OTHER = "other";

export function QuickFiles({ c, a, change }: Props) {
  /** One row of `companies`, named by a tap. */
  const setCompany = (id: string, name: string | null) =>
    change((x) => {
      const rest = x.companies.filter((r) => r.id !== id);
      if (name === null) return { ...x, companies: rest };
      const row = x.companies.find((r) => r.id === id) ?? { id, name: "", second: "" as const, promise: "" as const };
      return { ...x, companies: [...rest, { ...row, name }] };
    });
  return (
    <>
      <Ticks
        label={c.quick.places}
        why="Tick every one that's true. Paper counts, and so do old computers in a closet."
        options={c.places}
        value={a.places.map((p) => p.id)}
        onChange={(ids) => change((x) => ({ ...x, places: [...ids.map((id) => x.places.find((p) => p.id === id) ?? { id, name: "", who: "" }), ...x.places.filter((p) => !c.places.some((o) => o.id === p.id))] }))}
      />
      {c.brands.map((b) => {
        const row = a.companies.find((r) => r.id === b.company);
        const other = !!row && !b.names.includes(row.name);
        return (
          <div key={b.company} className={BLOCK}>
            <Pick
              label={say(b.ask, isSolo(a))}
              columns={3}
              tight
              clear={false}
              options={[...b.names.map((n) => ({ id: n, label: n })), { id: OTHER, label: "Other" }]}
              value={!row ? "" : other ? OTHER : row.name}
              onChange={(v) => setCompany(b.company, v === "" ? null : v === OTHER ? "" : v)}
            />
            {other && <div className="mt-3 max-w-sm"><TextField small label="Its name (you can skip this)" value={row.name} onChange={(name) => setCompany(b.company, name)} /></div>}
          </div>
        );
      })}
    </>
  );
}

export function QuickChecklist({ c, a, change }: Props) {
  const solo = isSolo(a);
  const under = sizeOf(c, a) === "under";
  const set = (id: string, on: boolean) =>
    change((x) => ({ ...x, records: { ...x.records, [id]: { ...recordOf(x, id), answer: on ? "yes" : "" } } }));
  const skipped = c.safeguards.flatMap((g) => { const n = needOf(c, a, g); return n.kind === "skip" ? [`${g.title}: ${n.reason}`] : []; });
  return (
    <>
      {c.groups.map((group) => {
        const mine = c.safeguards.filter((g) => g.group === group.id && needOf(c, a, g).kind !== "skip");
        return (
          <fieldset key={group.id} className="min-w-0">
            <legend className="text-lg font-semibold leading-snug text-white">{group.label}</legend>
            <ul className="mt-2 space-y-2">
              {mine.map((g) => {
                const on = recordOf(a, g.id).answer === "yes";
                return (
                  <li key={g.id}>
                    <label className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-md border px-3.5 py-3 text-base leading-snug text-white transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-copper-bright ${on ? "border-copper-bright bg-ink-2" : "border-zinc-500 hover:border-copper"}`}>
                      <input type="checkbox" checked={on} onChange={() => set(g.id, !on)} className="mt-0.5 h-5 w-5 shrink-0 accent-copper outline-none" />
                      <span>
                        {say(g.tick, solo)}
                        {g.need === "small" && under && <span className="text-zinc-300"> (optional for you)</span>}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        );
      })}
      {skipped.map((s) => <p key={s} className="text-sm text-zinc-400">Not asked. {s}</p>)}
    </>
  );
}

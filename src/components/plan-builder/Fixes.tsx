"use client";

import type { OpenItem } from "@/lib/plan-builder/answers";
import { ROW, fixesFor, kindsToAsk, setupsOf } from "@/lib/plan-builder/setups";
import type { Answers, BuilderContent, Setup } from "@/lib/plan-builder/types";
import { listed } from "@/lib/plan-builder/words";
import { Select } from "./fields";
import SetupSteps from "./SetupSteps";

/** Steps for one open item, for the programs and devices this office uses. Closed until asked for. */
export function Fixes({ c, a, change, item }: { c: BuilderContent; a: Answers; change: (edit: (a: Answers) => Answers) => void; item: OpenItem }) {
  const ask = kindsToAsk(c, a, item.id);
  const fixes = fixesFor(c, a, item.id);
  if (!fixes.length && !ask.length) return null;
  const names = [...new Set(fixes.map((f) => f.setup.name))];
  const of = (kind: Setup["kind"]) => c.setups.filter((s) => s.kind === kind);
  const toggle = (id: string) => change((x) => ({ ...x, uses: x.uses.includes(id) ? x.uses.filter((u) => u !== id) : [...x.uses, id] }));
  const store = (name: string) =>
    change((x) => {
      const id = ROW.storage!;
      const row = x.companies.find((r) => r.id === id) ?? { id, name: "", second: "" as const, promise: "" as const };
      return { ...x, companies: x.companies.some((r) => r.id === id) ? x.companies.map((r) => (r.id === id ? { ...r, name } : r)) : [...x.companies, { ...row, name }] };
    });
  return (
    <details className="mt-1">
      <summary className="cursor-pointer py-2 font-semibold text-copper-bright underline decoration-1 underline-offset-4 hover:decoration-2">
        {names.length ? `Steps for ${listed(names)}` : "Steps for what you use"}<span className="sr-only">: {item.title}</span>
      </summary>
      <div className="mb-2 mt-1 space-y-5 border-l border-zinc-500 pl-4">
        {ask.map((kind) => {
          const label = c.setupKinds.find((k) => k.id === kind)!.ask;
          if (kind === "storage") {
            const now = setupsOf(c, a).find((s) => s.kind === kind)?.name ?? "";
            return <div key={kind} className="max-w-xs"><Select label={label} value={now} options={of(kind).map((s) => ({ id: s.name, label: s.name }))} onChange={store} /></div>;
          }
          return (
            <fieldset key={kind} className="min-w-0">
              <legend className="text-[0.9375rem] font-medium text-white">{label} you use</legend>
              <div className="flex flex-wrap gap-x-6">
                {of(kind).map((s) => (
                  <label key={s.id} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-white">
                    <input type="checkbox" checked={a.uses.includes(s.id)} onChange={() => toggle(s.id)} className="h-5 w-5 shrink-0 accent-copper" />
                    {s.name}
                  </label>
                ))}
              </div>
            </fieldset>
          );
        })}
        {fixes.map((f) => <SetupSteps key={`${f.setup.id}-${f.note.title}`} from={f.setup.name} note={f.note} newTab />)}
      </div>
    </details>
  );
}

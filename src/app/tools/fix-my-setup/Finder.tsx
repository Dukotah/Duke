"use client";

import { useState } from "react";
import { Select } from "@/components/plan-builder/fields";
import SetupSteps from "@/components/plan-builder/SetupSteps";
import { taxContent as c } from "@/content/builder/tax";
import { fixesIn } from "@/lib/plan-builder/setups";
import type { Setup } from "@/lib/plan-builder/types";
import ToBuilder from "../_small/ToBuilder";

export default function Finder() {
  const [picked, setPicked] = useState<Partial<Record<Setup["kind"], string>>>({});
  const mine = c.setupKinds.flatMap((k) => c.setups.filter((s) => s.id === picked[k.id]));
  const fixes = fixesIn(c, mine);
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {c.setupKinds.map((k) => (
          <Select
            key={k.id}
            label={k.ask}
            value={picked[k.id] ?? ""}
            options={c.setups.filter((s) => s.kind === k.id).map((s) => ({ id: s.id, label: s.name }))}
            onChange={(id) => setPicked({ ...picked, [k.id]: id })}
          />
        ))}
      </div>
      <p role="status" className="mt-5 leading-relaxed text-zinc-300">
        {fixes.length ? `${fixes.length} ${fixes.length === 1 ? "thing" : "things"} to do, in this order. The first ones help the most.` : "Pick at least one. Your list shows up here, in the order we'd do it."}
      </p>
      {fixes.length > 0 && (
        <>
          <ol className="mt-2 divide-y divide-hairline border-y border-hairline">
            {fixes.map(({ setup, note }, i) => (
              <li key={`${setup.id}-${note.title}`} className="grid grid-cols-[1.75rem_minmax(0,1fr)] py-5">
                <span aria-hidden="true" className="font-semibold tabular-nums text-copper-bright">{i + 1}</span>
                <SetupSteps from={setup.name} note={note} newTab />
              </li>
            ))}
          </ol>
          <div className="mt-5"><ToBuilder bring={{ from: "setup", setups: mine.map((s) => s.id) }}>Put these in my security plan</ToBuilder></div>
        </>
      )}
    </div>
  );
}

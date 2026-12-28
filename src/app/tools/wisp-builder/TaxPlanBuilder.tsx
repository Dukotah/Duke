"use client";

import { useSyncExternalStore } from "react";
import PlanBuilder, { type Bring } from "@/components/plan-builder/PlanBuilder";
import { taxContent } from "@/content/builder/tax";
import { recordOf } from "@/lib/plan-builder/answers";
import type { Answers } from "@/lib/plan-builder/types";
import { QUESTIONS } from "@/lib/wisp/questions";
import { EMPTY_STATE, type CheckState } from "@/lib/wisp/score";
import { publicStore } from "@/lib/wisp/store";

/** The short check's answers, in the builder's words. */
export function fromCheck(s: CheckState): Bring | null {
  const given = taxContent.safeguards.flatMap((g) => {
    const answer = (s.answers as Record<string, Answers["records"][string]["answer"] | undefined>)[g.id];
    // A Yes counts only where both tools ask the very same thing.
    const same = QUESTIONS.find((q) => q.id === g.id)?.ask === (typeof g.ask === "string" ? g.ask : g.ask.staff);
    return answer && (answer !== "yes" || same) ? [{ id: g.id, answer }] : [];
  });
  if (!given.length && !s.size && !s.under5k) return null;
  return {
    from: "You took the short check in this browser.",
    add: (a) => ({
      ...a,
      office: { ...a.office, size: s.size ?? a.office.size },
      count: { ...a.count, under: s.under5k ?? a.count.under },
      records: { ...a.records, ...Object.fromEntries(given.map(({ id, answer }) => [id, { ...recordOf(a, id), answer }])) },
    }),
  };
}

export default function TaxPlanBuilder() {
  const check = useSyncExternalStore(publicStore.subscribe, publicStore.get, () => EMPTY_STATE);
  return <PlanBuilder content={taxContent} bring={fromCheck(check)} />;
}

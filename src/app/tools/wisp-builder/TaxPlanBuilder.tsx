"use client";

import { useSyncExternalStore } from "react";
import PlanBuilder, { type Bring } from "@/components/plan-builder/PlanBuilder";
import { taxContent } from "@/content/builder/tax";
import { recordOf } from "@/lib/plan-builder/answers";
import type { Answers } from "@/lib/plan-builder/types";
import { today } from "@/lib/plan-builder/words";
import { carried, dropCarry, fromCarry, parseCarry } from "@/lib/wisp/carry";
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

/** The check first, then what a small tool handed over, which is newer. */
export function bringBoth(check: Bring | null, small: { from: string; add: Bring["add"] } | null): Bring | null {
  if (!small) return check;
  if (!check) return { ...small, done: dropCarry };
  return { from: `${check.from} ${small.from}`, add: (a) => small.add(check.add(a)), done: dropCarry };
}

const still = () => () => {};

export default function TaxPlanBuilder() {
  const check = useSyncExternalStore(publicStore.subscribe, publicStore.get, () => EMPTY_STATE);
  const small = parseCarry(useSyncExternalStore(still, carried, () => ""));
  return <PlanBuilder content={taxContent} bring={bringBoth(fromCheck(check), small && fromCarry(small, today()))} />;
}

// What the small tools hand to the plan builder: a count, or the names of the
// programs someone picked. It stays in this browser's session, never in the
// address, analytics or a request, and only the values we know come back out.
// The builder asks before using it, and forgets it either way.

import { taxContent as c } from "@/content/builder/tax";
import { ROW } from "@/lib/plan-builder/setups";
import type { Answers, Setup } from "@/lib/plan-builder/types";

const KEY = "cbt_plan_carry";

export type Carry = {
  from: "count" | "setup" | "letter";
  under?: "yes" | "no" | "unsure";
  number?: number;
  /** Ids from the setups list. */
  setups?: string[];
  /** A company the letter was for. */
  company?: { id: string; name: string };
};

const storage = () => {
  try {
    return typeof window === "undefined" ? undefined : window.sessionStorage;
  } catch {
    return undefined; // blocked
  }
};

export function parseCarry(raw: string | null | undefined): Carry | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw) as Record<string, unknown> | null;
    const from = (["count", "setup", "letter"] as const).find((x) => x === d?.from);
    if (!d || !from) return null;
    const out: Carry = { from };
    const under = (["yes", "no", "unsure"] as const).find((x) => x === d.under);
    if (under) out.under = under;
    if (typeof d.number === "number" && Number.isInteger(d.number) && d.number > 0 && d.number < 10_000_000) out.number = d.number;
    const ids = c.setups.filter((s) => Array.isArray(d.setups) && d.setups.includes(s.id)).map((s) => s.id);
    if (ids.length) out.setups = ids;
    const company = d.company as { id?: unknown; name?: unknown } | null | undefined;
    const row = c.companies.find((x) => x.id === company?.id);
    if (row) out.company = { id: row.id, name: typeof company?.name === "string" ? company.name.replace(/[\u0000-\u001f⟦⟧]/g, " ").slice(0, 120) : "" };
    return out;
  } catch {
    return null;
  }
}

/** The raw text, so a component can tell when it has changed. */
export const carried = (): string => {
  try {
    return storage()?.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};
export function carry(x: Carry): void {
  try {
    storage()?.setItem(KEY, JSON.stringify(x));
  } catch {
    // Full or blocked. The builder just starts empty.
  }
}
export function dropCarry(): void {
  try {
    storage()?.removeItem(KEY);
  } catch {
    // Nothing was kept.
  }
}

const FROM: Record<Carry["from"], string> = {
  count: "You used the client counter in this browser.",
  setup: "You picked your programs in this browser.",
  letter: "You wrote a letter to a company in this browser.",
};

/** Puts what was carried into the plan's answers, without touching anything else. */
export function fromCarry(x: Carry, today: string): { from: string; add: (a: Answers) => Answers } {
  return {
    from: FROM[x.from],
    add: (a) => {
      const named = (x.setups ?? []).flatMap((id) => {
        const s = c.setups.find((y) => y.id === id) as Setup;
        const row = ROW[s.kind];
        return row ? [{ id: row, name: s.name }] : [];
      });
      const rows = [...named, ...(x.company ? [x.company] : [])];
      const companies = [...a.companies.filter((r) => !rows.some((n) => n.id === r.id)), ...rows.map((n) => ({ ...(a.companies.find((r) => r.id === n.id) ?? { second: "" as const, promise: "" as const }), ...n }))];
      // The builder keeps cloud storage, the portal and phones only when their place is ticked.
      const uses = (x.setups ?? []).filter((id) => !ROW[c.setups.find((s) => s.id === id)!.kind]);
      const phone = uses.some((id) => c.setups.find((s) => s.id === id)?.kind === "phone");
      const places = c.places.filter((p) => (p.company && rows.some((r) => r.id === p.company)) || (p.device === "phone" && phone)).map((p) => p.id);
      return {
        ...a,
        count: { ...a.count, ...(x.under ? { under: x.under } : {}), ...(x.number ? { number: x.number.toLocaleString("en-US"), date: today } : {}) },
        companies,
        places: [...a.places, ...places.filter((id) => !a.places.some((p) => p.id === id)).map((id) => ({ id, name: "", who: "" }))],
        uses: [...new Set([...a.uses, ...uses])],
      };
    },
  };
}

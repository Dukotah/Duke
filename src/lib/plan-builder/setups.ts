// The settings steps that fit the programs and devices this office picked.

import type { Answers, BuilderContent, Setup, SetupNote } from "./types";

/** The row in the company list that each kind of program is named in. */
export const ROW: Partial<Record<Setup["kind"], string>> = { email: "email", software: "software", storage: "cloud" };

export function setupsOf(c: BuilderContent, a: Answers): Setup[] {
  return c.setups.filter((s) => {
    const row = ROW[s.kind];
    return row ? a.companies.some((r) => r.id === row && r.name === s.name) : a.uses.includes(s.id);
  });
}

export type Fix = { setup: Setup; note: SetupNote };

/** Notes from these setups, in the order we'd do them. Two programs with one sign-in share a note, so it shows once. */
export function fixesIn(c: BuilderContent, setups: Setup[]): Fix[] {
  const order = (id: string) => c.safeguards.find((s) => s.id === id)?.order ?? 99;
  const seen = new Set<SetupNote>();
  return setups
    .flatMap((setup) => setup.notes.map((note) => ({ setup, note })))
    .filter(({ note }) => !seen.has(note) && seen.add(note))
    .sort((x, y) => order(x.note.for) - order(y.note.for));
}
export const fixesFor = (c: BuilderContent, a: Answers, id: string): Fix[] => fixesIn(c, setupsOf(c, a)).filter((f) => f.note.for === id);

/** The kinds of device or storage to ask about before we can show steps for an open item. */
export function kindsToAsk(c: BuilderContent, a: Answers, id: string): Setup["kind"][] {
  const has = (x: string) => a.places.some((p) => p.id === x) || a.devices.some((d) => d.id === x) || a.companies.some((r) => r.id === x);
  return c.setupKinds
    .map((k) => k.id)
    .filter((kind) => c.setups.some((s) => s.kind === kind && s.notes.some((n) => n.for === id)))
    .filter((kind) => kind === "computer" || (kind === "phone" && has("phone")) || (kind === "storage" && has("cloud")));
}

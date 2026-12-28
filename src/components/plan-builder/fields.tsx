"use client";

import { useId, useRef, useState } from "react";
import { FIELD, GHOST_BUTTON } from "@/app/tools/wisp/styles";
import { looksPrivate } from "@/lib/plan-builder/answers";
import { MAX_ROWS, MAX_TEXT } from "@/lib/plan-builder/file";
import type { Choice } from "@/lib/plan-builder/types";

const ASK = "block text-lg font-semibold leading-snug text-white";
const WHY = "mt-1 text-[0.9375rem] leading-relaxed text-zinc-300";
const SMALL_ASK = "block text-[0.9375rem] font-medium text-white";
export const BLOCK = "border-t border-hairline pt-6";
const PICK =
  "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2 text-[0.9375rem] font-medium text-white transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-copper-bright";
const PICKED = "border-copper-bright bg-ink-2 shadow-[inset_0_0_0_1px_var(--copper-bright)]";
const NOT_PICKED = "border-zinc-500 hover:border-copper";

/** One question: what we ask, why, and the box to type in. */
export function TextField({
  label, why, value, onChange, example, hint, type = "text", small = false, suggest, max, inputMode,
}: {
  label: string;
  why?: string;
  value: string;
  onChange: (v: string) => void;
  example?: string;
  /** A small line under the box, printed as it is. */
  hint?: string;
  type?: "text" | "date";
  small?: boolean;
  /** The id of a <datalist> with common answers. */
  suggest?: string;
  max?: string;
  inputMode?: "numeric" | "tel";
}) {
  const id = useId();
  const warning = type === "text" ? looksPrivate(value) : null;
  const about = [why && `${id}-why`, (example || hint) && `${id}-eg`, warning && `${id}-warn`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={small ? SMALL_ASK : ASK}>{label}</label>
      {why && <p id={`${id}-why`} className={WHY}>{why}</p>}
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={type === "text" ? MAX_TEXT : undefined}
        max={max}
        list={suggest}
        inputMode={inputMode}
        autoComplete="off"
        aria-describedby={about}
        className={`${FIELD} min-h-11 ${small ? "mt-1" : "mt-3"} ${type === "date" ? "max-w-56" : ""}`}
      />
      {(example || hint) && <p id={`${id}-eg`} className="mt-1 text-sm text-zinc-400">{hint ?? `For example: ${example}`}</p>}
      <p id={`${id}-warn`} role="status" className={warning ? "mt-1.5 text-sm font-semibold text-copper-bright" : "sr-only"}>{warning}</p>
    </div>
  );
}

export function Select({ label, value, options, onChange }: { label: string; value: string; options: Choice[]; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={SMALL_ASK}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${FIELD} mt-1 min-h-11 cursor-pointer`}>
        <option value="">Choose one</option>
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </div>
  );
}

/** Pick one. Where there is no "Don't know", an answer can be cleared. */
export function Pick({
  label, why, note, options, value, onChange, columns = 4, tight = false, clear = true,
}: {
  label: string;
  why?: string;
  note?: React.ReactNode;
  options: Choice[];
  value: string;
  onChange: (v: string) => void;
  columns?: 2 | 3 | 4;
  /** Two columns on phones, for short names. */
  tight?: boolean;
  clear?: boolean;
}) {
  const id = useId();
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "grid-cols-2 sm:grid-cols-4" }[columns];
  const phone = tight ? "grid-cols-2" : "";
  return (
    <fieldset className="min-w-0" aria-describedby={why ? `${id}-why` : undefined}>
      <legend className={`${ASK} float-left w-full`}>{label}</legend>
      <div className="clear-both">
        {why && <p id={`${id}-why`} className={WHY}>{why}</p>}
        {note}
        <div className={`pt-3 grid gap-2 ${phone} ${cols}`}>
          {options.map((o) => (
            <label key={o.id} className={`${PICK} ${value === o.id ? PICKED : NOT_PICKED}`}>
              <input type="radio" name={id} checked={value === o.id} onChange={() => onChange(o.id)} className="h-4 w-4 shrink-0 accent-copper outline-none" />
              {o.label}
            </label>
          ))}
        </div>
        {clear && value && !options.some((o) => o.id === "unsure") && (
          <button type="button" onClick={() => onChange("")} className="mt-1 inline-flex min-h-11 items-center text-sm text-zinc-300 underline underline-offset-4 hover:text-copper-bright">
            Clear this answer<span className="sr-only">: {label}</span>
          </button>
        )}
      </div>
    </fieldset>
  );
}

/** Tick any that fit. */
export function Ticks({ label, why, options, value, onChange }: { label: string; why?: string; options: Choice[]; value: string[]; onChange: (v: string[]) => void }) {
  const id = useId();
  return (
    <fieldset className="min-w-0" aria-describedby={why ? `${id}-why` : undefined}>
      <legend className={`${ASK} float-left w-full`}>{label}</legend>
      <div className="clear-both">
        {why && <p id={`${id}-why`} className={WHY}>{why}</p>}
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {options.map((o) => {
            const on = value.includes(o.id);
            return (
              <label key={o.id} className={`${PICK} ${on ? PICKED : NOT_PICKED}`}>
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => onChange(options.map((x) => x.id).filter((x) => (x === o.id ? !on : value.includes(x))))}
                  className="h-4 w-4 shrink-0 accent-copper outline-none"
                />
                {o.label}
              </label>
            );
          })}
        </div>
      </div>
    </fieldset>
  );
}

/** Tick a line and it opens a few short boxes about that one. Lines can be added. */
export function RowPicker<R extends { id: string; name: string }>({
  label, why, options, rows, empty, onChange, children,
}: {
  label: string;
  why: string;
  options: Choice[];
  rows: R[];
  empty: (id: string) => R;
  onChange: (rows: R[]) => void;
  children: (row: R, edit: (patch: Partial<R>) => void, own: boolean) => React.ReactNode;
}) {
  const id = useId();
  // What was typed on a line comes back if it's unticked by mistake.
  const [put, setPut] = useState<Record<string, R>>({});
  const addRef = useRef<HTMLButtonElement>(null);
  const place = (r: R) => { const i = options.findIndex((o) => o.id === r.id); return i < 0 ? options.length : i; };
  const save = (next: R[]) => onChange([...next].sort((a, b) => place(a) - place(b)));
  const edit = (rowId: string) => (patch: Partial<R>) => onChange(rows.map((r) => (r.id === rowId ? { ...r, ...patch } : r)));
  const remove = (r: R) => { setPut({ ...put, [r.id]: r }); save(rows.filter((x) => x.id !== r.id)); };
  const own = rows.filter((r) => !options.some((o) => o.id === r.id));
  const box = "grid gap-x-4 gap-y-3 border-t border-hairline px-3 pb-4 pt-3 sm:pl-10";

  return (
    <fieldset className="min-w-0" aria-describedby={`${id}-why`}>
      <legend className={`${ASK} float-left w-full`}>{label}</legend>
      <div className="clear-both">
        <p id={`${id}-why`} className={WHY}>{why}</p>
        <div className="mt-3 space-y-2">
          {options.map((o) => {
            const row = rows.find((r) => r.id === o.id);
            return (
              <div key={o.id} role={row ? "group" : undefined} aria-label={row ? o.label : undefined} className={`rounded-md border ${row ? "border-copper-bright bg-ink-1" : "border-zinc-500"}`}>
                <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-[0.9375rem] font-medium text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-copper-bright">
                  <input type="checkbox" checked={!!row} onChange={() => (row ? remove(row) : save([...rows, put[o.id] ?? empty(o.id)]))} className="h-4 w-4 shrink-0 accent-copper outline-none" />
                  {o.label}
                </label>
                {row && <div className={box}>{children(row, edit(o.id), false)}</div>}
              </div>
            );
          })}
          {own.map((row, i) => (
            <div key={row.id} role="group" aria-label={`One you added, ${i + 1}`} className="rounded-md border border-copper-bright bg-ink-1">
              <div className={`${box} border-t-0 sm:pl-3`}>
                {children(row, edit(row.id), true)}
                <div>
                  <button type="button" onClick={() => { save(rows.filter((x) => x.id !== row.id)); addRef.current?.focus(); }} className="inline-flex min-h-11 items-center text-sm font-semibold text-copper-bright underline underline-offset-4">
                    Remove this one<span className="sr-only">: {row.name || "no name yet"}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {rows.length < MAX_ROWS && (
          <button
            ref={addRef}
            type="button"
            onClick={() => save([...rows, empty(`own-${1 + Math.max(0, ...own.map((r) => Number(r.id.slice(4)) || 0))}`)])}
            className={`${GHOST_BUTTON} mt-3`}
          >
            Add another
          </button>
        )}
      </div>
    </fieldset>
  );
}

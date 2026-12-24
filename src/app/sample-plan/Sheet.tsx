import type { Table } from "./content";
import { OFFICE } from "./content";

export const SHEETS = 7;

/** One page of the sample. Says SAMPLE at the top and the bottom, on screen and on paper. */
export function Sheet({
  n,
  record,
  title,
  children,
}: {
  n: number;
  /** Which of the three records this page belongs to. */
  record: string;
  title: string;
  children: React.ReactNode;
}) {
  const id = `sheet-${n}`;
  return (
    <article id={id} aria-labelledby={`${id}-title`} className={`sample-sheet ${n === SHEETS ? "sample-sheet-last" : ""} scroll-mt-6 rounded-sm border border-hairline border-t-4 border-t-copper bg-ink-0`}>
      <div className="flex items-start justify-between gap-4 border-b border-hairline px-5 py-4 text-sm leading-snug text-zinc-400 sm:px-9">
        <p>
          <span className="font-semibold text-white">{OFFICE}</span>
          <span className="block">{record}</span>
        </p>
        <Stamp />
      </div>
      <div className="space-y-8 px-5 py-7 sm:px-9 sm:py-9 print:space-y-5 print:py-5">
        <h3 id={`${id}-title`} className="font-[family-name:var(--font-body)] text-2xl font-medium leading-tight text-white">
          {title}
        </h3>
        {children}
      </div>
      <div className="flex justify-between gap-4 border-t border-hairline px-5 py-3 text-sm text-zinc-400 sm:px-9">
        <p>
          <strong className="font-semibold text-white">Sample.</strong> The office, people and findings are made up.
        </p>
        <p className="shrink-0 tabular-nums">Sheet {n} of {SHEETS}</p>
      </div>
    </article>
  );
}

function Stamp() {
  return (
    <span className="shrink-0 border-2 border-copper-bright px-2.5 py-1 text-base font-bold leading-none tracking-wide text-copper-bright">
      SAMPLE
    </span>
  );
}

export function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className="mb-3 text-base font-semibold text-white">{title}</h4>
      {children}
    </section>
  );
}

/** Label and value rows, like the front of a form. */
export function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="divide-y divide-hairline border-y border-hairline text-[0.9375rem] leading-relaxed">
      {items.map(([k, v]) => (
        <div key={k} className="grid gap-x-6 py-2.5 print:py-1.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
          <dt className="font-medium text-white">{k}</dt>
          <dd className="text-zinc-300">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * A real table from the sm width up. On phones each row stacks, with the column
 * name in front of each value. The roles keep it a table for screen readers,
 * because changing `display` would drop them.
 */
export function RecordTable({
  table,
  cols,
}: {
  table: Omit<Table, "rows"> & { rows: React.ReactNode[][] };
  /** Column widths from sm up, such as "sm:[&_th:nth-child(1)]:w-1/4". */
  cols?: string;
}) {
  return (
    <table role="table" className={`block w-full text-left text-[0.9375rem] leading-relaxed sm:table ${cols ?? ""}`}>
      <caption className="sr-only">{table.caption}</caption>
      <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group">
        <tr role="row" className="border-b border-zinc-500 text-sm text-zinc-400">
          {table.head.map((h) => (
            <th key={h} role="columnheader" scope="col" className="py-2 pr-4 font-medium last:pr-0">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block sm:table-row-group">
        {table.rows.map((row, r) => (
          <tr key={r} role="row" className="block border-b border-hairline py-3 align-top sm:table-row sm:py-0">
            {row.map((cell, c) => {
              const cls = "block sm:table-cell sm:py-2.5 sm:pr-4 sm:last:pr-0 print:py-1.5";
              return c === 0 ? (
                <th key={c} role="rowheader" scope="row" className={`${cls} font-medium text-white`}>
                  {cell}
                </th>
              ) : (
                <td key={c} role="cell" className={`${cls} mt-1 text-zinc-300 sm:mt-0`}>
                  <span aria-hidden="true" className="text-zinc-400 sm:hidden">{table.head[c]}: </span>
                  {cell}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

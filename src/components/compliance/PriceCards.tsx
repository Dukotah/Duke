import type { PriceRow } from "@/content/compliance/prices";
import type { NamedText } from "@/content/compliance/services";
import { SMALL } from "./styles";

/**
 * Each service once, with what it is and what it costs. Reads the same rows as
 * PriceTable, from content/compliance/prices.ts. Never type a price into a page.
 */
export default function PriceCards({ rows, services }: { rows: PriceRow[]; services: NamedText[] }) {
  const other = rows.filter((r) => !services.some((s) => s.name === r.name));
  return (
    <div>
      <ul className="grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline lg:grid-cols-3 lg:grid-rows-[auto_auto]">
        {services.map((s, i) => (
          <li key={s.name} className={`bg-ink-0 px-5 py-6 sm:px-7 sm:py-8 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-y-6 ${i === 0 ? "shadow-[inset_0_4px_0_var(--copper)]" : ""}`}>
            <div>
              <h3 className="font-[family-name:var(--font-body)] text-2xl font-medium text-white">{s.name}</h3>
              <p className="mt-2 leading-relaxed text-zinc-300">{s.body}</p>
            </div>
            <dl className="mt-6 divide-y divide-hairline border-t border-hairline lg:mt-0">
              {rows.filter((r) => r.name === s.name).map((r) => (
                <div key={r.who} className="flex items-baseline justify-between gap-x-4 py-3">
                  <dt className="text-[0.9375rem] leading-snug text-zinc-300">{r.who}</dt>
                  <dd className="shrink-0 text-right">
                    <span className={`font-semibold tabular-nums text-white ${/\d/.test(r.price) ? "text-2xl" : ""}`}>{r.price}</span>
                    {r.unit && <span className="ml-1.5 text-sm text-zinc-400">{r.unit}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <p className={`${SMALL} mt-4`}>
        {other.map((r) => `${r.who}: ask for a quote. `)}
        You get the exact price in writing before any work starts.
      </p>
    </div>
  );
}

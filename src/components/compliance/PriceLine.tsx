import type { PriceRow } from "@/content/compliance/prices";

/** The prices of one service, large, where the page talks about it. Rows come from prices.ts. */
export default function PriceLine({ rows }: { rows: PriceRow[] }) {
  return (
    <dl className="flex flex-wrap gap-x-12 gap-y-5">
      {rows.map((r) => (
        <div key={r.who} className="flex flex-col-reverse">
          <dt className="mt-0.5 text-[0.9375rem] text-zinc-400">{r.who}</dt>
          <dd>
            <span className={`font-semibold tabular-nums text-white ${/\d/.test(r.price) ? "text-3xl" : "text-lg"}`}>{r.price}</span>
            {r.unit && <span className="ml-2 text-[0.9375rem] text-zinc-400">{r.unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

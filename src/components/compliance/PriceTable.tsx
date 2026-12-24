import type { PriceRow } from "@/content/compliance/prices";
import { SMALL } from "./styles";

/** Prices, from content/compliance/prices.ts. Never type a price into a page. */
export default function PriceTable({ rows, caption = "Prices" }: { rows: PriceRow[]; caption?: string }) {
  return (
    <div>
      <table className="w-full text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-zinc-500 text-sm text-zinc-400">
            <th scope="col" className="py-2.5 pr-3 font-medium">Service</th>
            <th scope="col" className="py-2.5 pr-3 font-medium">For</th>
            <th scope="col" className="py-2.5 text-right font-medium">Price</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p, i) => {
            const repeat = i > 0 && rows[i - 1].name === p.name;
            return (
              <tr key={`${p.name} ${p.who}`} className="border-b border-hairline align-baseline">
                <th scope="row" className="py-3.5 pr-3 font-semibold text-white">
                  {/* The name shows once per service, but stays for screen readers. */}
                  <span className={repeat ? "sr-only" : ""}>{p.name}</span>
                </th>
                <td className="py-3.5 pr-3 text-zinc-300">{p.who}</td>
                <td className="py-3.5 text-right">
                  <span className={`font-semibold tabular-nums text-white ${/\d/.test(p.price) ? "text-xl" : ""}`}>
                    {p.price}
                  </span>
                  {p.unit && <span className="block text-sm text-zinc-400 sm:ml-1.5 sm:inline">{p.unit}</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className={`${SMALL} mt-4`}>You get the exact price in writing before any work starts.</p>
    </div>
  );
}

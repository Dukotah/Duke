import type { Source } from "@/content/compliance/sources";
import { TextLink } from "./links";

export type Fact = { label: string; answer: string; source?: Source };

/** Two columns: a situation, and what it means. A row that states a rule needs its source. */
export default function FactTable({ caption, head, rows }: { caption: string; head: [string, string]; rows: Fact[] }) {
  return (
    <table className="w-full table-fixed text-left">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-zinc-500 text-sm text-zinc-400">
          <th scope="col" className="w-[40%] py-2.5 pr-4 font-medium sm:pr-8">{head[0]}</th>
          <th scope="col" className="py-2.5 font-medium">{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="border-b border-hairline align-top">
            <th scope="row" className="py-4 pr-4 font-semibold leading-snug text-white sm:pr-8">{r.label}</th>
            <td className="py-4 leading-relaxed text-zinc-300">
              {r.answer}
              {r.source && (
                <span className="mt-1 block text-sm">
                  <TextLink href={r.source.href}>{r.source.label}</TextLink>
                </span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

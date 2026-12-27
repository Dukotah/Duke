// The parts guides are written with. They take links and other elements, which
// the shared lists don't. Everything else comes from components/compliance.

import { SourceList, TextLink } from "@/components/compliance";
import { BODY, H3 } from "@/components/compliance/styles";
import CopyText from "./CopyText";
import type { Source } from "@/content/compliance/sources";

export { CopyText };

const rows = "divide-y divide-hairline border-y border-hairline";

export function P({ children }: { children: React.ReactNode }) {
  return <p className={BODY}>{children}</p>;
}

export function H({ children }: { children: React.ReactNode }) {
  return <h3 className={`${H3} pt-2`}>{children}</h3>;
}

/** A link to a source. Uses its label unless you give other words. */
export function Src({ s, children }: { s: Source; children?: React.ReactNode }) {
  return <TextLink href={s.href}>{children ?? s.label}</TextLink>;
}

/** Where the sentence before it comes from, in parentheses after the full stop. */
export function Cite({ s, children }: { s: Source | Source[]; children?: React.ReactNode }) {
  const all = Array.isArray(s) ? s : [s];
  return (
    <span className="text-[0.9375rem]">
      (
      {children ? <TextLink href={all[0].href}>{children}</TextLink> : <SourceList sources={all} />}
      )
    </span>
  );
}

export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="grid max-w-[65ch] grid-cols-[0.375rem_minmax(0,1fr)] gap-x-3.5 text-[1.0625rem] leading-relaxed text-zinc-300">
          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 bg-copper" />
          <div>{item}</div>
        </li>
      ))}
    </ul>
  );
}

/** Things to do in order. */
export function Numbered({ items }: { items: { title: string; body: React.ReactNode }[] }) {
  return (
    <ol className="space-y-6">
      {items.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3">
          <span aria-hidden="true" className="text-lg font-semibold leading-snug tabular-nums text-copper-bright">{i + 1}.</span>
          <div>
            <h3 className={H3}>{s.title}</h3>
            <div className={`${BODY} mt-1.5 space-y-3`}>{s.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** A name, and what to know about it. */
export function Named({ items }: { items: { name: string; body: React.ReactNode }[] }) {
  return (
    <dl className={rows}>
      {items.map((s) => (
        <div key={s.name} className="py-4">
          <dt className={H3}>{s.name}</dt>
          <dd className={`${BODY} mt-1`}>{s.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export type Check = {
  item: string;
  /** The part of the rule it comes from, and a link to it. */
  cite?: string;
  href?: string;
  mark?: string;
};

/** A checklist to print or work down. The empty box is for a pen. */
export function Checklist({ items }: { items: Check[] }) {
  return (
    <ul className={rows}>
      {items.map((c) => (
        <li key={c.item} className="grid grid-cols-[1.125rem_minmax(0,1fr)] gap-x-4 py-3.5">
          <span aria-hidden="true" className="mt-1 h-[1.125rem] w-[1.125rem] rounded-[2px] border border-zinc-500" />
          <div className="gap-x-6 sm:flex sm:items-baseline sm:justify-between">
            <p className="text-[1.0625rem] leading-relaxed text-zinc-300">{c.item}</p>
            {c.cite && c.href && (
              <p className="mt-0.5 shrink-0 text-sm text-zinc-400 sm:text-right">
                <TextLink href={c.href}>{c.cite}</TextLink>
                {c.mark && <span className="ml-2 sm:ml-0 sm:block">{c.mark}</span>}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A table on wide screens. On a phone each row becomes a small labeled block. */
export function Table({ caption, head, body }: { caption: string; head: string[]; body: React.ReactNode[][] }) {
  return (
    <table role="table" className="block w-full text-left sm:table">
      <caption className="sr-only">{caption}</caption>
      <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group">
        <tr role="row" className="border-b border-zinc-500 text-sm text-zinc-400">
          {head.map((h) => (
            <th key={h} role="columnheader" scope="col" className="py-2.5 pr-5 font-medium">{h || <span className="sr-only">What to compare</span>}</th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block border-t border-hairline sm:table-row-group sm:border-0">
        {body.map((row, r) => (
          <tr key={r} role="row" className="block border-b border-hairline py-4 align-top sm:table-row sm:py-0">
            {row.map((cell, i) =>
              i === 0 ? (
                <th key={i} role="rowheader" scope="row" className="block font-semibold leading-snug text-white sm:table-cell sm:py-3.5 sm:pr-5">{cell}</th>
              ) : (
                <td key={i} role="cell" className="mt-1.5 block leading-relaxed text-zinc-300 sm:mt-0 sm:table-cell sm:py-3.5 sm:pr-5">
                  <span aria-hidden="true" className="text-sm text-zinc-400 sm:hidden">{head[i]}: </span>
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A made-up office worked through start to finish. Always say it is made up. */
export function Example({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <aside aria-label={title} className="space-y-3 border-l-4 border-copper bg-ink-1 px-5 py-5 sm:px-7">
      <h3 className={H3}>{title}</h3>
      {children}
    </aside>
  );
}

// Draws a plan on the page and on paper. The Word file is drawn from the same
// list of parts, in src/lib/plan-builder/docx.ts.

import type { Block, PlanDoc } from "@/lib/plan-builder/plan";
import { runs } from "@/lib/plan-builder/words";
import { TextLink } from "@/components/compliance/links";

function Say({ text }: { text: string }) {
  return runs(text).map((r, i) =>
    r.blank ? (
      <mark key={i} className="plan-blank rounded-[2px] bg-ink-3 px-1 text-white">{r.text}</mark>
    ) : (
      <span key={i}>{r.text}</span>
    ),
  );
}

/** A cell, line by line. */
function Lines({ text, lead }: { text: string; lead?: true }) {
  return text.split("\n").map((line, i) => (
    <span key={i} className={`${i || lead ? "block" : ""} ${lead && i === 0 ? "font-semibold text-white" : ""}`}><Say text={line} /></span>
  ));
}

function PlanTable({ block }: { block: Extract<Block, { kind: "table" }> }) {
  const { name, head, rows, widths, lead } = block;
  const all = widths.reduce((a, b) => a + b, 0);
  // Real columns from sm up and on paper. On phones each row stacks, with the
  // column name first. The roles keep it a table for screen readers.
  return (
    <table role="table" className="block w-full table-fixed text-left text-[0.9375rem] leading-relaxed sm:table print:table">
      <caption className="sr-only">{name}</caption>
      <colgroup>{widths.map((w, i) => <col key={i} style={{ width: `${(w / all) * 100}%` }} />)}</colgroup>
      <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group print:not-sr-only print:table-header-group">
        <tr role="row" className="border-b border-zinc-500 text-sm text-zinc-400">
          {head.map((h) => <th key={h} role="columnheader" scope="col" className="py-2 pr-3 align-bottom font-medium last:pr-0">{h}</th>)}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block sm:table-row-group print:table-row-group">
        {rows.map((row, r) => {
          const byHand = row.every((x) => x === "");
          return (
            <tr key={r} role="row" className={`border-b border-hairline py-3 align-top sm:table-row sm:py-0 print:table-row ${byHand ? "hidden h-9" : "block"}`}>
              {row.map((cell, i) => {
                const byPen = cell === "\u00a0";
                const cls = `${byPen ? "hidden" : "block"} break-words sm:table-cell sm:py-2.5 sm:pr-3 sm:last:pr-0 print:table-cell print:py-1.5 print:pr-3`;
                return i === 0 && cell ? (
                  <th key={i} role="rowheader" scope="row" className={`${cls} ${lead ? "font-normal text-zinc-300" : "font-medium text-white"}`}><Lines text={cell} lead={lead} /></th>
                ) : (
                  <td key={i} role="cell" className={`${cls} mt-1 text-zinc-300 sm:mt-0`}>
                    <span aria-hidden="true" className="text-zinc-400 sm:hidden print:hidden">{head[i]}: </span>
                    <Lines text={cell} />
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function Part({ block, top }: { block: Block; top: 2 | 3 | 4 }) {
  switch (block.kind) {
    case "heading": {
      const Tag = `h${Math.min(6, top + block.level)}` as "h3";
      return block.level === 1 ? (
        <Tag className="plan-part pt-6 font-[family-name:var(--font-body)] text-2xl font-medium leading-tight text-white">{block.text}</Tag>
      ) : (
        <Tag className="pt-2 text-lg font-semibold leading-snug text-white">{block.text}</Tag>
      );
    }
    case "text":
      return <p>{block.strong && <strong className="font-semibold text-white">{block.strong} </strong>}<Say text={block.text} /></p>;
    case "note":
      return <p className="border-l-4 border-copper pl-4 text-white"><Say text={block.text} /></p>;
    case "list": {
      const items = block.items.map((t, i) => <li key={i} className="pl-1"><Say text={t} /></li>);
      return block.ordered ? <ol className="list-decimal space-y-1.5 pl-6">{items}</ol> : <ul className="list-disc space-y-1.5 pl-6">{items}</ul>;
    }
    case "facts":
      return (
        <dl className="divide-y divide-hairline border-y border-hairline text-[0.9375rem]">
          {block.rows.map(([k, v]) => (
            <div key={k} className="grid gap-x-6 py-2 sm:grid-cols-[9.5rem_minmax(0,1fr)] print:grid-cols-[9.5rem_minmax(0,1fr)] print:py-1">
              <dt className="font-medium text-white">{k}</dt>
              <dd className="min-w-0 break-words"><Say text={v} /></dd>
            </div>
          ))}
        </dl>
      );
    case "table":
      return <PlanTable block={block} />;
    case "links":
      return <ul className="space-y-1.5">{block.items.map((l) => <li key={l.href}><TextLink href={l.href}>{l.label}</TextLink></li>)}</ul>;
    case "pageBreak":
      return <div aria-hidden="true" className="plan-break" />;
  }
}

/** `top` is the heading level of the title, so it fits under the headings around it. */
export default function PlanView({ doc, top }: { doc: PlanDoc; top: 2 | 3 | 4 }) {
  const Title = `h${top}` as "h2";
  return (
    <div className={`plan-doc space-y-4 leading-relaxed text-zinc-300 ${doc.compact ? "plan-compact" : ""}`}>
      <div>
        <Title className="font-[family-name:var(--font-body)] text-3xl font-medium leading-tight text-white">{doc.title}</Title>
        <p className="mt-1 text-lg"><Say text={doc.office} /></p>
      </div>
      {doc.blocks.map((b, i) => <Part key={i} block={b} top={top} />)}
      <p className="border-t border-hairline pt-3 text-sm text-zinc-400">{doc.footer}</p>
    </div>
  );
}

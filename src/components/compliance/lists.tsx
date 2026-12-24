import type { NamedText, Step } from "@/content/compliance/services";
import type { QA } from "@/content/compliance/questions";
import type { Source } from "@/content/compliance/sources";
import { BODY, H3 } from "./styles";
import { SourceList, TextLink } from "./links";

const rows = "divide-y divide-hairline border-y border-hairline";

export type Rule = {
  title: string;
  body: string;
  /** Shown as the link text, such as "314.4(c)(5)". */
  cite: string;
  /** The page that says it. Use cfr() or SOURCES. */
  href: string;
};

/** What a rule asks for, item by item. Every item links to the text of the rule. */
export function RuleList({ items }: { items: Rule[] }) {
  return (
    <ul className={rows}>
      {items.map((r) => (
        <li key={r.title} className="grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[minmax(0,1fr)_9rem]">
          <div>
            <h3 className={H3}>{r.title}</h3>
            <p className={`${BODY} mt-1.5`}>{r.body}</p>
          </div>
          <p className="text-sm sm:pt-1 sm:text-right">
            <TextLink href={r.href}>{r.cite}</TextLink>
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Name on the left, a sentence on the right. For services, "what we don't do" and the like. */
export function NamedList({ items }: { items: NamedText[] }) {
  return (
    <dl className={rows}>
      {items.map((s) => (
        <div key={s.name} className="grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[13rem_minmax(0,1fr)]">
          <dt className={H3}>{s.name}</dt>
          <dd className={BODY}>{s.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** What the office has in hand when the work is done. */
export function KeepList({ items }: { items: NamedText[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
      {items.map((k) => (
        <div key={k.name} className="border-t border-hairline pt-4">
          <dt className={H3}>{k.name}</dt>
          <dd className="mt-1 leading-relaxed text-zinc-300">{k.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Things that happen in order. Don't use it for a list that has no order. */
export function Steps({ items }: { items: Step[] }) {
  return (
    <ol>
      {items.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-5">
          <div aria-hidden="true" className="flex flex-col items-center">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-copper-bright text-base font-semibold tabular-nums text-copper-bright">
              {i + 1}
            </span>
            {i < items.length - 1 && <span className="w-px flex-1 bg-hairline" />}
          </div>
          <div className={i < items.length - 1 ? "pb-8" : ""}>
            <h3 className={`${H3} pt-1`}>{s.title}</h3>
            <p className={`${BODY} mt-1.5`}>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** A plain list with small square markers. */
export function PlainList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="grid grid-cols-[0.375rem_minmax(0,1fr)] gap-x-3.5 leading-relaxed text-zinc-300">
          <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 bg-copper" />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Questions and answers, all open. Give the same list to faqSchema(). */
export function QuestionList({ items }: { items: (QA & { sources?: readonly Source[] })[] }) {
  return (
    <dl className={rows}>
      {items.map((f) => (
        <div key={f.q} className="py-6">
          <dt className={H3}>{f.q}</dt>
          <dd className={`${BODY} mt-2`}>
            {f.a}
            {f.sources && <span className="mt-1.5 block text-sm">Source: <SourceList sources={f.sources} /></span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

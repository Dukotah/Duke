import { WIDTH } from "./styles";

/** Four short facts under a page header. Each must be true today and said again further down. */
export default function FactStrip({ items }: { items: { name: string; body: string }[] }) {
  return (
    <div className="border-b border-hairline bg-ink-1">
      <dl className={`${WIDTH} grid grid-cols-2 gap-x-8 gap-y-5 py-6 lg:grid-cols-4 lg:py-7`}>
        {items.map((i) => (
          <div key={i.name}>
            <dt className="text-sm text-zinc-400">{i.name}</dt>
            <dd className="mt-0.5 font-semibold leading-snug text-white">{i.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

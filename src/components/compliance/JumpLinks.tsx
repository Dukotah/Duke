import { WIDTH } from "./styles";

/** The parts of a long page, in one row under its header. Each `id` is a Section on the page. */
export default function JumpLinks({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="border-b border-hairline bg-ink-1">
      <ul className={`${WIDTH} flex flex-wrap gap-x-7 gap-y-1 py-3 text-[0.9375rem]`}>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="inline-flex min-h-9 items-center text-zinc-300 underline-offset-4 hover:text-copper-bright hover:underline">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

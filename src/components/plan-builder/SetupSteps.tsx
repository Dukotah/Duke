// One setting to turn on: the steps from the maker's own page, or what to ask
// the maker when we couldn't confirm them. Drawn in the builder and on
// /tools/fix-my-setup, so it has no script of its own.

import { TextLink } from "@/components/compliance/links";
import type { SetupNote } from "@/lib/plan-builder/types";

function Go({ href, newTab, children }: { href: string; newTab?: boolean; children: string }) {
  if (!newTab) return <TextLink href={href}>{children}</TextLink>;
  return (
    <a href={href} target="_blank" rel="noopener" className="text-copper-bright underline decoration-1 underline-offset-4 hover:decoration-2">
      {children}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** `from` is the program or device, unless a heading already says it. `newTab` keeps their place in the builder. */
export default function SetupSteps({ from, note, newTab }: { from?: string; note: SetupNote; newTab?: boolean }) {
  return (
    <div>
      <p className="font-semibold text-white">{from && <span className="text-copper-bright">{from}: </span>}{note.title}</p>
      {note.steps && <ol className="mt-1.5 list-decimal space-y-1 pl-6 leading-relaxed text-zinc-300">{note.steps.map((s) => <li key={s} className="pl-1">{s}</li>)}</ol>}
      {note.note && <p className="mt-1.5 leading-relaxed text-zinc-300">{note.note}</p>}
      {note.ask && <p className="mt-1.5 leading-relaxed text-zinc-300"><strong className="font-semibold text-white">{note.steps ? "One thing to ask the maker:" : "We couldn't confirm the steps. Ask the maker:"}</strong> “{note.ask}”</p>}
      <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-400">
        {note.maker && <>From the maker: <Go href={note.maker.href} newTab={newTab}>{note.maker.label}</Go>{note.unread ? ". It wouldn't open for us. " : `, read ${note.read}. `}</>}
        {!note.maker && <>Last looked for on {note.read}. </>}
        {note.guide && <>Our guide: <Go href={`/blog/${note.guide.slug}`} newTab={newTab}>{note.guide.title}</Go></>}
      </p>
    </div>
  );
}

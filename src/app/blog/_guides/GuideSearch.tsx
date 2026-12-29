"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { H3, LINK } from "@/components/compliance/styles";
import { findGuides, type Findable } from "./find";

/** Type a few words, get the guides about them. The full list stays below, so nothing depends on this. */
export default function GuideSearch({ guides }: { guides: Findable[] }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const asked = query.trim().length > 1;
  const found = asked ? findGuides(guides, query) : [];
  const shown = found.slice(0, 8);
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-white">What are you trying to work out?</label>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Try EFIN, W-2, password or laptop"
        autoComplete="off"
        className="mt-2 h-12 w-full max-w-xl rounded-md border border-zinc-500 bg-ink-0 px-4 text-[1.0625rem] text-white placeholder:text-zinc-400 focus:border-copper-bright focus:outline-2 focus:outline-offset-2 focus:outline-copper-bright"
      />
      <p role="status" className="mt-2 min-h-6 text-zinc-300">
        {!asked ? "" : found.length === 0 ? "No guide matches that. Try one word, or look through the list below." : found.length > shown.length ? `The first ${shown.length} of ${found.length} guides` : found.length === 1 ? "1 guide" : `${found.length} guides`}
      </p>
      {shown.length > 0 && (
        <ul className="mt-2 divide-y divide-hairline border-y border-hairline">
          {shown.map((g) => (
            <li key={g.slug} className="py-4">
              <p className={H3}><Link href={`/blog/${g.slug}`} className={LINK}>{g.title}</Link></p>
              <p className="mt-1 leading-relaxed text-zinc-300">{g.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

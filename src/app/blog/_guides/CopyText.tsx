"use client";

import { useState } from "react";

/** Wording an office can paste into its own plan. Blanks are in [brackets]. */
export default function CopyText({ title, text }: { title: string; text: string }) {
  const [said, setSaid] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setSaid("Copied");
    } catch {
      setSaid("Select the text to copy it");
    }
  }
  return (
    <figure className="overflow-hidden rounded-md border border-hairline">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-hairline bg-ink-1 px-5 py-2.5">
        <span className="font-semibold text-white">{title}</span>
        <span className="flex items-center gap-3">
          <span role="status" className="text-sm text-zinc-400">{said}</span>
          <button
            type="button"
            onClick={copy}
            className="inline-flex min-h-11 items-center rounded-md border border-zinc-500 px-4 text-[0.9375rem] font-semibold text-white hover:border-copper-bright hover:text-copper-bright print:hidden"
          >
            Copy<span className="sr-only"> {title}</span>
          </button>
        </span>
      </figcaption>
      <p className="whitespace-pre-line px-5 py-4 text-[1.0625rem] leading-relaxed text-zinc-300">{text}</p>
    </figure>
  );
}

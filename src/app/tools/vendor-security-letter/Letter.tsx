"use client";

import { useState } from "react";
import { GHOST_BUTTON, MAIN_BUTTON } from "@/app/tools/wisp/styles";
import { Select, TextField } from "@/components/plan-builder/fields";
import { taxContent as c } from "@/content/builder/tax";
import { letterBlocks, letterText } from "@/lib/plan-builder/folder";
import { longDate, today } from "@/lib/plan-builder/words";
import ToBuilder from "../_small/ToBuilder";

/** What a tax office most often shares with a company. The rest is one tap away in the builder. */
export const HOLDS = c.kinds;
const KINDS = c.companies.filter((x) => c.folder.letter.kinds.some((k) => k.id === x.id));

function save(file: string, data: Blob) {
  const url = URL.createObjectURL(data);
  const a = document.createElement("a");
  a.href = url;
  a.download = file;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export default function Letter() {
  const [x, setX] = useState({ kind: "software", company: "", office: "", from: "" });
  const [holds, setHolds] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);
  const [said, setSaid] = useState("");
  const set = (patch: Partial<typeof x>) => { setX({ ...x, ...patch }); setTouched(true); setSaid(""); };
  // The page is made ahead of time, so the date goes in only when someone copies or saves.
  const letter = (date: string) => ({ ...x, date, holds: HOLDS.filter((h) => holds.includes(h.id)).map((h) => h.label) });
  const now = () => longDate(today());

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(letterText(c, letter(now())));
      setSaid("Copied. Paste it into an email, and fill in anything in [brackets].");
    } catch {
      setSaid("We couldn't copy it. Select the letter and copy it yourself.");
    }
  };
  const word = async () => {
    setSaid("Making your file.");
    try {
      const { planToDocx } = await import("@/lib/plan-builder/docx");
      save("letter-about-client-information.docx", await planToDocx({ title: "Letter about client information", office: x.office, header: "", footer: "", letter: true, blocks: letterBlocks(c, letter(now())) }));
      setSaid("Your letter is in your Downloads folder. Fill in anything that's marked.");
    } catch {
      setSaid("The file didn't work. Use Copy instead.");
    }
  };

  return (
    <div className="grid gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="min-w-0 space-y-5">
        <Select label="What does the company do for you?" value={x.kind} options={KINDS} onChange={(kind) => set({ kind: kind || "software" })} />
        <TextField small label="Company name" value={x.company} onChange={(company) => set({ company })} />
        <fieldset className="min-w-0">
          <legend className="text-[0.9375rem] font-medium text-white">What do they have? Tick any you know.</legend>
          <div className="mt-1">
            {HOLDS.map((h) => (
              <label key={h.id} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-[0.9375rem] leading-snug text-white">
                <input
                  type="checkbox"
                  checked={holds.includes(h.id)}
                  onChange={() => { setHolds(holds.includes(h.id) ? holds.filter((i) => i !== h.id) : [...holds, h.id]); setTouched(true); setSaid(""); }}
                  className="h-5 w-5 shrink-0 accent-copper"
                />
                {h.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField small label="Your name" value={x.from} onChange={(from) => set({ from })} />
          <TextField small label="Your office" value={x.office} onChange={(office) => set({ office })} />
        </div>
      </div>
      <div className="min-w-0">
        <h2 className="text-lg font-semibold text-white">Your letter</h2>
        <p className="mt-2 whitespace-pre-line break-words rounded-md border border-hairline bg-ink-0 px-4 py-4 leading-relaxed text-zinc-300 sm:px-6">{letterText(c, letter(""))}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className={MAIN_BUTTON} onClick={() => void copy()}>Copy the letter</button>
          <button type="button" className={GHOST_BUTTON} onClick={() => void word()}>Download as Word</button>
          <ToBuilder bring={touched ? { from: "letter", company: { id: x.kind, name: x.company.trim() } } : null}>Add it to my security plan</ToBuilder>
        </div>
        <p role="status" className={said ? "mt-3 border-l-4 border-copper pl-4 text-white" : "sr-only"}>{said}</p>
      </div>
    </div>
  );
}

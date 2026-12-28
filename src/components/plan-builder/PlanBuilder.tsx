"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal, flushSync } from "react-dom";
import { GHOST_BUTTON, MAIN_BUTTON } from "@/app/tools/wisp/styles";
import { track } from "@/lib/analytics";
import { EMPTY, isSolo } from "@/lib/plan-builder/answers";
import { MAX_FILE, OPEN_PROBLEMS, openFile, saveFile } from "@/lib/plan-builder/file";
import { buildCalendar } from "@/lib/plan-builder/ics";
import { buildList, buildPlan, planText, voice, type PlanDoc } from "@/lib/plan-builder/plan";
import { FIRST, planStore } from "@/lib/plan-builder/store";
import type { BuilderContent } from "@/lib/plan-builder/types";
import { addYear, longDate, runs, say, today as dayNow } from "@/lib/plan-builder/words";
import PlanView from "./PlanView";
import { EquipmentStep, InformationStep, Names, OfficeStep, ReviewStep, SafeguardStep, TroubleStep } from "./steps";
import "./builder.css";

// The only two things we count. No answer, name or number goes with them.
const OPENED = "wisp_builder_opened";
const DOWNLOADED = "wisp_builder_downloaded";

const QUIET = "inline-flex min-h-11 items-center text-[0.9375rem] text-zinc-300 underline underline-offset-4 hover:text-copper-bright";
const HASH = "#plan-";

type Screen = { id: string; step: number; group?: string; part?: string };

/** One screen for each step. The protections step has one for each group. */
function screensOf(c: BuilderContent): Screen[] {
  return c.steps.flatMap((s, step): Screen[] =>
    s.id === "safeguards"
      ? c.groups.map((g, i) => ({ id: `${s.id}-${i + 1}`, step, group: g.id, part: g.label }))
      : [{ id: s.id, step }],
  );
}

function download(name: string, data: Blob) {
  const url = URL.createObjectURL(data);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/** Asks again in the page, not in a pop-up. */
function Erase({ label, onErase }: { label: string; onErase: () => void }) {
  const [asking, setAsking] = useState(false);
  const no = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  if (!asking)
    return (
      <button ref={first} type="button" className={QUIET} onClick={() => { flushSync(() => setAsking(true)); no.current?.focus(); }}>
        {label}
      </button>
    );
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <p className="font-semibold text-white">Erase everything you typed?</p>
      <button type="button" className={`${GHOST_BUTTON} min-h-11! px-4! py-2!`} onClick={onErase}>Yes, erase it</button>
      <button ref={no} type="button" className={QUIET} onClick={() => { flushSync(() => setAsking(false)); first.current?.focus(); }}>No, keep it</button>
    </div>
  );
}

function StepNav({ c, screens, at, go }: { c: BuilderContent; screens: Screen[]; at: number; go: (i: number) => void }) {
  const step = screens[at].step;
  return (
    <nav aria-label="Steps">
      <p className="text-sm font-medium text-zinc-300">Step {step + 1} of {c.steps.length}</p>
      <ol className="mt-2 grid grid-cols-6 gap-1 sm:grid-cols-3 sm:gap-2 lg:grid-cols-6">
        {c.steps.map((s, i) => (
          <li key={s.id} className="min-w-0">
            <button
              type="button"
              aria-current={i === step ? "step" : undefined}
              aria-label={`Step ${i + 1}: ${s.title}`}
              onClick={() => go(screens.findIndex((x) => x.step === i))}
              className={`flex min-h-11 w-full items-center justify-center gap-1.5 border-t-4 px-1 py-2 text-center text-sm leading-tight transition-colors hover:border-copper-bright hover:text-white sm:h-full sm:items-start sm:justify-start sm:text-left ${
                i === step ? "border-copper-bright font-semibold text-white" : i < step ? "border-copper text-zinc-300" : "border-zinc-500 text-zinc-300"
              }`}
            >
              <span>{i + 1}<span className="hidden sm:inline">.</span></span>
              <span className="hidden sm:inline">{s.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function PlanBuilder({ content: c, short }: { content: BuilderContent; short?: { href: string; label: string } }) {
  const store = planStore(c);
  const state = useSyncExternalStore(store.subscribe, store.get, () => FIRST);
  const { answers: a, started } = state;
  const screens = useMemo(() => screensOf(c), [c]);
  const [at, setAt] = useState(0);
  const [message, setMessage] = useState("");
  const [printing, setPrinting] = useState<PlanDoc | null>(null);
  const [reading, setReading] = useState(false);
  const [busy, setBusy] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const startHeading = useRef<HTMLHeadingElement>(null);
  const picker = useRef<HTMLInputElement>(null);

  const day = started ? dayNow() : "";
  const solo = isSolo(a);

  const show = (i: number) => {
    flushSync(() => { setAt(i); setMessage(""); setReading(false); });
    top.current?.scrollIntoView({ block: "start" });
    heading.current?.focus({ preventScroll: true });
  };
  const go = (i: number) => {
    window.history.pushState(null, "", `${HASH}${screens[i].id}`);
    show(i);
  };

  // The browser's Back button goes back a step. The address says which step, never an answer.
  useEffect(() => {
    const back = () => {
      if (!store.get().started) return;
      const i = screens.findIndex((s) => `${HASH}${s.id}` === window.location.hash);
      show(i < 0 ? 0 : i);
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, [store, screens]);

  // The browser's own "leave this page?" question, only when closing would lose answers.
  useEffect(() => {
    if (!state.unsaved) return;
    const ask = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [state.unsaved]);

  const open = () => {
    track(OPENED);
    window.history.replaceState(null, "", `${HASH}${screens[0].id}`);
    show(0);
  };
  const erase = () => {
    flushSync(() => { store.erase(); setAt(0); setMessage("Your answers are erased from this page and this device. Files you downloaded are still where you saved them."); });
    window.history.replaceState(null, "", window.location.pathname);
    top.current?.scrollIntoView({ block: "start" });
    startHeading.current?.focus({ preventScroll: true });
  };
  const reopen = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > MAX_FILE) return setMessage(OPEN_PROBLEMS.big);
    let text = "";
    try {
      text = await file.text();
    } catch {
      return setMessage(OPEN_PROBLEMS.notOurs);
    }
    const r = openFile(c, text);
    if (!r.ok) return setMessage(r.problem);
    store.start(r.answers);
    open();
    setMessage(
      `Your answers are back${r.savedOn ? `. You saved them on ${longDate(r.savedOn)}` : ""}.${r.leftOut ? " We left out a few things in the file that we couldn't read, so look through each step." : ""}`,
    );
  };

  const name = (what: string, end: string) => `${what}-${day}.${end}`;
  const word = async (doc: PlanDoc, file: string) => {
    setBusy(true);
    setMessage("Making your file.");
    try {
      const { planToDocx } = await import("@/lib/plan-builder/docx");
      download(file, await planToDocx(doc));
      track(DOWNLOADED);
      setMessage("Your file is ready. Look in your Downloads folder.");
    } catch {
      setMessage("The Word file didn't work. Check your connection and try again, or use Print.");
    }
    setBusy(false);
  };
  const print = (doc: PlanDoc) => {
    flushSync(() => setPrinting(doc));
    window.addEventListener("afterprint", () => setPrinting(null), { once: true });
    window.print();
  };
  const saveAnswers = () => {
    download(name(c.fileName, "answers.json"), new Blob([saveFile(c, a, day)], { type: "application/json" }));
    store.saved();
    setMessage("Your answers are saved in your Downloads folder. To carry on later, come back here and press “Reopen my saved answers.”");
  };
  const calendar = () => {
    const ics = buildCalendar(c, a);
    if (!ics) return setMessage("There are no dates yet. Add one above first.");
    download(name(`${c.fileName}-dates`, "ics"), new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    setMessage("Your calendar file is ready. Open it to add the dates.");
  };

  const tell = voice(c, a);
  const status = <p role="status" className={message ? "mt-4 border-l-4 border-copper pl-4 text-white" : "sr-only"}>{message}</p>;

  if (!started) {
    return (
      <div ref={top} className="scroll-mt-20 rounded-md border border-hairline bg-ink-1 px-5 py-6 sm:px-8 sm:py-8">
        <h3 ref={startHeading} tabIndex={-1} className="text-2xl font-semibold leading-tight text-white outline-none">Before you start</h3>
        <ul className="mt-4 max-w-[65ch] list-disc space-y-2 pl-5 leading-relaxed text-zinc-300">
          <li>Your answers stay on your computer. We never see them.</li>
          <li>Don&apos;t type passwords, client names or Social Security numbers. The plan doesn&apos;t need them.</li>
          <li>You can skip anything. What you skip prints as a blank to fill in.</li>
          <li>Closing this page loses your answers, unless you save them first. There is a button for that on every step.</li>
        </ul>
        {state.found && (
          <div className="mt-6 rounded-md bg-ink-2 px-5 py-4">
            <p className="font-semibold text-white">There is a draft on this device</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="button" className={MAIN_BUTTON} onClick={() => (store.resume() ? open() : setMessage("We couldn't open that draft. You can erase it and start again, or reopen a saved file."))}>Carry on with it</button>
              <Erase label="Erase the draft" onErase={erase} />
            </div>
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className={state.found ? GHOST_BUTTON : MAIN_BUTTON}
            onClick={() => { store.start({ ...EMPTY, review: addYear(dayNow()) }); open(); }}
          >
            {state.found ? "Start a new plan" : "Start my plan"}
          </button>
          <button type="button" className={GHOST_BUTTON} onClick={() => picker.current?.click()}>Reopen my saved answers</button>
          <input
            ref={picker}
            type="file"
            accept=".json,application/json"
            hidden
            aria-label="Saved answers file"
            onChange={(e) => { void reopen(e.target.files?.[0]); e.target.value = ""; }}
          />
        </div>
        {status}
        {short && <p className="mt-5 text-[0.9375rem] text-zinc-300">Only have a few minutes? <a href={short.href} className="text-copper-bright underline underline-offset-4">{short.label}</a></p>}
      </div>
    );
  }

  const screen = screens[at];
  const step = c.steps[screen.step];
  const last = at === screens.length - 1;
  const props = { c, a, change: store.change, today: day, tell };
  const next = screens[at + 1];
  const blanks = last ? runs(planText(buildPlan(c, a, day))).filter((r) => r.blank).length : 0;

  return (
    <div ref={top} data-plan-tool="open" className="scroll-mt-20 rounded-md border border-hairline bg-ink-1 px-4 py-5 sm:px-8 sm:py-7">
      <StepNav c={c} screens={screens} at={at} go={go} />
      <Names c={c} a={a} />
      <h3 ref={heading} tabIndex={-1} className="mt-6 text-2xl font-semibold leading-tight text-white outline-none sm:text-3xl">
        {step.title}{screen.part && `: ${screen.part.charAt(0).toLowerCase()}${screen.part.slice(1)}`}
      </h3>
      {screen.part && <p className="mt-1 text-sm text-zinc-400">Part {c.groups.findIndex((g) => g.id === screen.group) + 1} of {c.groups.length} in this step</p>}
      <p className="mt-2 max-w-[65ch] leading-relaxed text-zinc-300">{say(step.lead, solo)}</p>
      {status}

      <div key={screen.id} className="mt-7 space-y-7">
        {step.id === "office" && <OfficeStep {...props} />}
        {step.id === "information" && <InformationStep {...props} />}
        {step.id === "equipment" && <EquipmentStep {...props} />}
        {screen.group && <SafeguardStep {...props} group={screen.group} />}
        {step.id === "trouble" && <TroubleStep {...props} />}
        {step.id === "review" && (
          <>
            <ReviewStep {...props} />
            <section className="border-t border-hairline pt-6" aria-labelledby="plan-take">
              <h4 id="plan-take" className="text-lg font-semibold leading-snug text-white">Take your plan with you</h4>
              {blanks > 0 && (
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-300">
                  {`Your plan has ${blanks === 1 ? "1 blank" : `${blanks} blanks`} to fill in, marked in [brackets]. You can go back and answer more, or fill them in later in Word or by hand.`}
                </p>
              )}
              <details className="mt-3" open={reading} onToggle={(e) => setReading(e.currentTarget.open)}>
                <summary className="cursor-pointer py-2.5 font-semibold text-white hover:text-copper-bright">Read the plan here first</summary>
                {reading && <div className="mt-2 rounded-md border border-hairline bg-ink-0 px-4 py-6 sm:px-8"><PlanView doc={buildPlan(c, a, day)} top={4} /></div>}
              </details>
              <div className="mt-4 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                <div>
                  <p className="font-semibold text-white">The whole plan</p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <button type="button" className={MAIN_BUTTON} aria-disabled={busy} onClick={() => !busy && void word(buildPlan(c, a, day), name(c.fileName, "docx"))}>Download the plan for Word</button>
                    <button type="button" className={GHOST_BUTTON} onClick={() => print(buildPlan(c, a, day))}>Print the plan</button>
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-white">Your “not yet” list, on its own</p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <button type="button" className={GHOST_BUTTON} aria-disabled={busy} onClick={() => !busy && void word(buildList(c, a, day), name("not-yet-list", "docx"))}>Download the list for Word</button>
                    <button type="button" className={GHOST_BUTTON} onClick={() => print(buildList(c, a, day))}>Print the list</button>
                    <button type="button" className={GHOST_BUTTON} onClick={calendar}>Put the dates on my calendar</button>
                  </div>
                </div>
              </div>
              <div className="mt-6 max-w-[65ch] space-y-2 text-[0.9375rem] leading-relaxed text-zinc-300">
                <p><strong className="font-semibold text-white">What to do next:</strong> read every line, fix what isn&apos;t true, fill in the blanks, then sign it. Work through the list and write down each date you finish something.</p>
                <p>These files show your weak spots, so keep them somewhere safe. Think twice before you put the dates on a calendar other people can see.</p>
                <p>The Word file also opens in Google Docs and Pages. To get a PDF, press Print and choose “Save as PDF.”</p>
              </div>
            </section>
          </>
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-3 border-t border-hairline pt-6">
        {at > 0 && <button type="button" className={GHOST_BUTTON} onClick={() => go(at - 1)}>Back</button>}
        {next && <button type="button" className={MAIN_BUTTON} onClick={() => go(at + 1)}>Next: {next.part ?? c.steps[next.step].title}</button>}
      </div>

      <div className="mt-6 border-t border-hairline pt-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <button type="button" className={QUIET} onClick={saveAnswers}>Save my answers as a file</button>
          <Erase label="Erase my answers" onErase={erase} />
        </div>
        <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-2.5 text-[0.9375rem] text-zinc-300">
          <input
            type="checkbox"
            checked={state.keeping}
            onChange={(e) => { if (!store.keep(e.target.checked)) setMessage("This browser won't keep a draft. Save your answers as a file instead."); }}
            className="h-4 w-4 shrink-0 accent-copper"
          />
          Keep a draft on this device
        </label>
        <p className="max-w-[65ch] text-sm leading-relaxed text-zinc-400">
          Don&apos;t turn this on if other people use this computer. The draft stays until you erase it or untick the box.
          {state.found && !state.keeping && " It will replace the older draft that is here now."}
        </p>
      </div>

      {printing && createPortal(<div data-print-doc><PlanView doc={printing} top={2} /></div>, document.body)}
    </div>
  );
}

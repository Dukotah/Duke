"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal, flushSync } from "react-dom";
import { GHOST_BUTTON, MAIN_BUTTON } from "@/app/tools/wisp/styles";
import { track } from "@/lib/analytics";
import { fillIn, needOf, nextStep, openItems, standing, worthLosing } from "@/lib/plan-builder/answers";
import { MAX_FILE, OPEN_PROBLEMS, openFile, saveFile } from "@/lib/plan-builder/file";
import { buildFolder, folderHolds } from "@/lib/plan-builder/folder";
import { buildCalendar } from "@/lib/plan-builder/ics";
import { buildList, buildPlan, guessList, voice, type PlanDoc } from "@/lib/plan-builder/plan";
import { checklistLine, filesLine, officeLine } from "@/lib/plan-builder/shape";
import { FIRST, planStore } from "@/lib/plan-builder/store";
import type { Answers, BuilderContent, DetailId, Pace } from "@/lib/plan-builder/types";
import { listed, longDate, plain, today as dayNow } from "@/lib/plan-builder/words";
import { Fixes } from "./Fixes";
import PlanView from "./PlanView";
import { Pick } from "./fields";
import { QuickChecklist, QuickFiles, QuickOffice } from "./quick";
import { EquipmentStep, Help, InformationStep, Names, OfficeStep, ReviewStep, SafeguardStep, TroubleStep, type StepProps } from "./steps";
import "./builder.css";

// The only two things we count. No answer, name or number goes with them.
const OPENED = "wisp_builder_opened";
const DOWNLOADED = "wisp_builder_downloaded";

const QUIET = "inline-flex min-h-11 items-center text-[0.9375rem] text-zinc-300 underline underline-offset-4 hover:text-copper-bright";
const HASH = "#plan-";

/** Where to change each guess. */
const GUESS_AT: Record<keyof BuilderContent["guesses"], DetailId> = {
  kinds: "information", devices: "equipment", risks: "trouble", cadence: "protections-4", review: "dates", dates: "dates",
};
const QUICK = ["office", "files", "checklist"] as const;
const PLAN = "ready";
type ScreenId = (typeof QUICK)[number] | typeof PLAN | `more-${DetailId}`;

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

const TITLE = "text-2xl font-semibold leading-tight text-white outline-none sm:text-[1.75rem]";
const SMALL_TITLE = "text-lg font-semibold leading-snug text-white";
const PACES: { id: Pace; label: string }[] = [{ id: "fast", label: "Faster" }, { id: "steady", label: "About one a week" }, { id: "slow", label: "Slower" }];

/** `done` runs once they have used, declined or erased the answers. */
export type Bring = { from: string; add: (a: Answers) => Answers; done?: () => void };

export default function PlanBuilder({ content: c, bring }: { content: BuilderContent; bring?: Bring | null }) {
  const store = planStore(c);
  const state = useSyncExternalStore(store.subscribe, store.get, () => FIRST);
  const { answers: a, started } = state;
  const [at, setAt] = useState<ScreenId>("office");
  const [{ text: message, place }, setNews] = useState({ text: "", place: "top" });
  /** One message at a time, shown beside the button that caused it. */
  const setMessage = (text: string, at: "top" | "take" | "keep" = "top") => setNews({ text, place: at });
  const [offer, setOffer] = useState(true);
  const [printing, setPrinting] = useState<PlanDoc | null>(null);
  const [reading, setReading] = useState(false);
  const [more, setMore] = useState(false);
  const [rest, setRest] = useState(false);
  const [busy, setBusy] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const counted = useRef(false);

  const day = started ? dayNow() : "";

  const begin = () => {
    if (!counted.current) track(OPENED);
    counted.current = true;
  };
  const change = (edit: (x: Answers) => Answers) => {
    begin();
    store.change(edit);
  };
  const show = (id: ScreenId, say = "") => {
    if (id !== "office" && id !== "files" && id !== "checklist") store.fill((x) => fillIn(c, x, dayNow()));
    flushSync(() => { setAt(id); setMessage(say); setReading(false); });
    // Move only when the top of the tool is out of sight.
    if ((top.current?.getBoundingClientRect().top ?? 0) < 0) top.current?.scrollIntoView({ block: "start" });
    heading.current?.focus({ preventScroll: true });
  };
  const go = (id: ScreenId, say?: string) => {
    window.history.pushState(null, "", `${HASH}${id}`);
    show(id, say);
  };

  // The browser's Back button goes back a screen. The address says which one, never an answer.
  useEffect(() => {
    const ids: ScreenId[] = [...QUICK, PLAN, ...c.details.map((d) => `more-${d.id}` as const)];
    const back = () => {
      const hash = window.location.hash;
      if (hash && !hash.startsWith(HASH)) return;
      const id = ids.find((x) => `${HASH}${x}` === hash) ?? "office";
      show(store.get().started ? id : "office");
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `show` only uses setters and refs
  }, [store, c]);

  // The browser's own "leave this page?" question, only when there's a fair bit to lose.
  const warn = state.unsaved && worthLosing(a);
  useEffect(() => {
    if (!warn) return;
    const ask = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [warn]);

  const erase = () => {
    store.erase();
    bring?.done?.();
    window.history.replaceState(null, "", window.location.pathname);
    show("office", "Your answers are erased from this page and this device. Files you downloaded are still where you saved them.");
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
    begin();
    store.start(r.answers);
    go(PLAN, `Your answers are back${r.savedOn ? `. You saved them on ${longDate(r.savedOn)}` : ""}.${r.leftOut ? " We left out a few things in the file that we couldn't read, so look through your answers." : ""}`);
  };
  const resume = () => {
    if (!store.resume()) return setMessage("We couldn't open that draft. You can erase it, or reopen a saved file.");
    begin();
    go(PLAN, "Your draft is open.");
  };

  const name = (what: string, end: string) => `${what}-${day}.${end}`;
  const word = async (doc: PlanDoc, file: string, whole: boolean) => {
    if (busy) return;
    setBusy(true);
    setMessage("Making your file.", "take");
    try {
      const { planToDocx } = await import("@/lib/plan-builder/docx");
      download(file, await planToDocx(doc));
      track(DOWNLOADED);
      if (whole) store.saved();
      setMessage("Your file is ready. Look in your Downloads folder. Next, read it, fix anything that isn't true, and fill in the blanks listed on page one.", "take");
    } catch {
      setMessage("The Word file didn't work. Check your connection and try again, or use Print.", "take");
    }
    setBusy(false);
  };
  const folder = async () => {
    if (busy) return;
    setBusy(true);
    setMessage("Making your folder.", "take");
    try {
      const [{ planToDocx }, { makeZip }] = await Promise.all([import("@/lib/plan-builder/docx"), import("@/lib/plan-builder/zip")]);
      const files: { name: string; data: Uint8Array }[] = [];
      for (const { name: file, doc } of buildFolder(c, a, day)) files.push({ name: `${files.length + 1}-${file}.docx`, data: new Uint8Array(await (await planToDocx(doc)).arrayBuffer()) });
      const ics = buildCalendar(c, a);
      if (ics) files.push({ name: `${files.length + 1}-dates-for-your-calendar.ics`, data: new TextEncoder().encode(ics) });
      download(name("security-folder", "zip"), new Blob([makeZip(files)], { type: "application/zip" }));
      track(DOWNLOADED);
      store.saved();
      setMessage("Your folder is ready. Look in your Downloads folder and open the .zip file. Start with number 1. Anything we didn't know is a marked blank.", "take");
    } catch {
      setMessage("The folder didn't work. Check your connection and try again, or download the plan on its own.", "take");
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
    setMessage("Your answers are saved in your Downloads folder. To carry on later, come back here and press “Reopen saved answers.”", "keep");
  };
  const calendar = () => {
    const ics = buildCalendar(c, a);
    if (!ics) return setMessage("There are no dates to add.");
    download(name(`${c.fileName}-dates`, "ics"), new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    setMessage("Your calendar file is ready. Open it to add the dates. Think twice before you put them on a calendar other people can see.", "take");
  };

  const tell = voice(c, a);
  const news = (at: string) => {
    const text = place === at ? message : "";
    return <p role="status" className={text ? "mt-4 max-w-[65ch] border-l-4 border-copper pl-4 text-white" : "sr-only"}>{text}</p>;
  };
  const frame = (children: React.ReactNode) => (
    <div ref={top} data-plan-tool={started ? "open" : "ready"} className="scroll-mt-20 rounded-md border border-hairline bg-ink-1 px-4 py-5 sm:px-8 sm:py-7">
      {children}
      {printing && createPortal(<div data-print-doc><PlanView doc={printing} top={2} /></div>, document.body)}
    </div>
  );
  const keep = (
    <div className="mt-8 border-t border-hairline pt-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
        <button type="button" className={QUIET} onClick={saveAnswers}>Save my answers as a file</button>
        <Erase label="Erase my answers" onErase={erase} />
      </div>
      {news("keep")}
      <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-2.5 text-[0.9375rem] text-zinc-300">
        <input
          type="checkbox"
          checked={state.keeping}
          onChange={(e) => { if (!store.keep(e.target.checked)) setMessage("This browser won't keep a draft. Save your answers as a file instead.", "keep"); }}
          className="h-4 w-4 shrink-0 accent-copper"
        />
        Keep a draft on this device
      </label>
      <p className="max-w-[65ch] text-sm leading-relaxed text-zinc-400">
        Closing this page loses your answers unless you save them. Don&apos;t keep a draft here if other people use this computer. It stays until you erase it or untick the box.
        {state.found && !state.keeping && " It will replace the older draft that is here now."}
      </p>
    </div>
  );

  const quick = QUICK.findIndex((x) => x === at);
  if (quick >= 0) {
    const titles = [c.quick.office, c.quick.files, c.quick.checklist];
    const props = { c, a, change };
    const line = !started ? "" : at === "office" ? officeLine(c, a) : at === "files" ? filesLine(c, a) : checklistLine(c, a, day);
    return frame(
      <>
        <Dots n={quick} of={QUICK.length} />
        <h3 ref={heading} tabIndex={-1} className={`${TITLE} mt-3`}>{titles[quick]}</h3>
        {at === "checklist" && <p className="mt-1.5 max-w-[65ch] leading-relaxed text-zinc-300">Tick a line only if all of it is true. Not sure? Leave it. It goes on your “not yet” list with a first step.</p>}
        {news("top")}
        {at === "office" && state.found && !started && (
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 rounded-md bg-ink-2 px-4 py-2">
            <p className="text-white">There is a draft on this device.</p>
            <button type="button" className={`${QUIET} font-semibold`} onClick={resume}>Open it</button>
            <Erase label="Erase it" onErase={erase} />
          </div>
        )}
        {at === "office" && bring && offer && !state.found && (
          <div className="mt-4 rounded-md bg-ink-2 px-4 py-3">
            <p className="text-white">{bring.from} Use those answers here?</p>
            <div className="mt-1 flex flex-wrap gap-x-6">
              <button type="button" className={`${QUIET} font-semibold`} onClick={() => { change(bring.add); setOffer(false); bring.done?.(); setMessage("Your answers are in. Check them as you go."); heading.current?.focus({ preventScroll: true }); }}>Yes, use them</button>
              <button type="button" className={QUIET} onClick={() => { setOffer(false); bring.done?.(); heading.current?.focus({ preventScroll: true }); }}>No, start fresh</button>
            </div>
          </div>
        )}
        <div key={at} className="mt-5 space-y-6">
          {at === "office" && <QuickOffice {...props} />}
          {at === "files" && <QuickFiles {...props} />}
          {at === "checklist" && <QuickChecklist {...props} />}
        </div>
        <p role="status" className={line ? "mt-6 border-t border-hairline pt-3 text-[0.9375rem] leading-relaxed text-zinc-300" : "sr-only"}>
          {line && <><span className="font-semibold text-white">In your plan: </span>{line}</>}
        </p>
        <div className={`${line ? "mt-4" : "mt-7"} flex flex-wrap items-center gap-3`}>
          {quick > 0 && <button type="button" className={GHOST_BUTTON} onClick={() => go(QUICK[quick - 1])}>Back</button>}
          <button type="button" className={MAIN_BUTTON} onClick={() => { change((x) => x); go(QUICK[quick + 1] ?? PLAN); }}>{QUICK[quick + 1] ? "Next" : "Show my plan"}</button>
          {!started && (
            <>
              <button type="button" className={`${QUIET} sm:ml-3`} onClick={() => picker.current?.click()}>Reopen saved answers</button>
              <input
                ref={picker}
                type="file"
                accept=".json,application/json"
                hidden
                aria-label="Saved answers file"
                onChange={(e) => { void reopen(e.target.files?.[0]); e.target.value = ""; }}
              />
            </>
          )}
        </div>
        {state.keeping && keep}
      </>,
    );
  }

  if (at !== PLAN) {
    const n = c.details.findIndex((d) => `more-${d.id}` === at);
    const detail = c.details[n];
    const next = c.details[n + 1];
    const props: StepProps = { c, a, change, today: day, tell };
    const group = detail.id.startsWith("protections-") ? c.groups[Number(detail.id.slice(12)) - 1] : null;
    return frame(
      <>
        <Names c={c} a={a} />
        <button type="button" className={QUIET} onClick={() => go(PLAN)}>Back to my plan</button>
        <h3 ref={heading} tabIndex={-1} className={`${TITLE} mt-1`}>{detail.title}</h3>
        <p className="mt-1.5 max-w-[65ch] leading-relaxed text-zinc-300">{detail.adds} Answer only what helps.</p>
        {news("top")}
        <div key={detail.id} className="mt-6 space-y-7">
          {detail.id === "office" && <OfficeStep {...props} />}
          {detail.id === "information" && <InformationStep {...props} />}
          {detail.id === "equipment" && <EquipmentStep {...props} />}
          {group && <SafeguardStep {...props} group={group.id} />}
          {detail.id === "trouble" && <TroubleStep {...props} />}
          {detail.id === "dates" && <ReviewStep {...props} />}
        </div>
        <div className="mt-8 flex flex-wrap gap-3 border-t border-hairline pt-6">
          <button type="button" className={MAIN_BUTTON} onClick={() => go(PLAN)}>Done, back to my plan</button>
          {next && <button type="button" className={GHOST_BUTTON} onClick={() => go(`more-${next.id}`)}>Next: {next.title}</button>}
        </div>
        {keep}
      </>,
    );
  }

  const open = openItems(c, a, day);
  const done = c.safeguards.filter((g) => needOf(c, a, g).kind !== "skip" && standing(c, a, g.id) === "yes");
  const plan = buildPlan(c, a, day);
  const suggested = open.some((i) => i.suggested);
  const guesses = guessList(c, a, false);
  const late = open.some((i) => i.suggested && i.date < day);
  const repace = (pace: Pace) => change((x) => ({ ...x, pace, from: dayNow() }));
  return frame(
    <>
      <h3 ref={heading} tabIndex={-1} className={TITLE}>Your draft plan is ready</h3>
      {news("top")}

      <div className="mt-5 grid gap-x-10 gap-y-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section aria-labelledby="plan-done">
          <h4 id="plan-done" className={SMALL_TITLE}>In place, going by your answers</h4>
          {done.length ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-300">{done.map((g) => <li key={g.id}>{g.title}</li>)}</ul>
          ) : (
            <p className="mt-2 text-zinc-300">Nothing yet, and that&apos;s a normal place to start. Your plan sets the rules and gives each one a first step.</p>
          )}
        </section>
        <section aria-labelledby="plan-first">
          <h4 id="plan-first" className={SMALL_TITLE}>{open.length > 3 ? "Do these three first" : open.length ? "Still to do" : "Nothing is on your “not yet” list"}</h4>
          {open.length === 0 && <p className="mt-2 text-zinc-300">Before you sign, look at each line again and make sure it&apos;s true today.</p>}
          <ol className="mt-2 space-y-4">
            {open.slice(0, 3).map((i, n) => (
              <li key={i.id}>
                <p className="font-semibold text-white">{n + 1}. {i.title}</p>
                <p className="mt-0.5 leading-relaxed text-zinc-300">{plain(tell(nextStep(i)))}</p>
                <Help item={i} />
                <Fixes c={c} a={a} change={change} item={i} />
              </li>
            ))}
          </ol>
          {open.length > 3 && (
            <details className="mt-3" open={rest} onToggle={(e) => setRest(e.currentTarget.open)}>
              <summary className={SUMMARY}>{`See the other ${open.length - 3}, with steps`}</summary>
              {rest && (
                <ol className="mt-1 space-y-4">
                  {open.slice(3).map((i, n) => (
                    <li key={i.id}>
                      <p className="font-semibold text-white">{n + 4}. {i.title}</p>
                      <p className="mt-0.5 leading-relaxed text-zinc-300">{plain(tell(nextStep(i)))}</p>
                      <Help item={i} />
                      <Fixes c={c} a={a} change={change} item={i} />
                    </li>
                  ))}
                </ol>
              )}
            </details>
          )}
        </section>
      </div>

      <div className="mt-7 border-t border-hairline pt-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <button type="button" className={`${MAIN_BUTTON} w-full sm:w-auto`} aria-disabled={busy} onClick={() => void word(plan, name(c.fileName, "docx"), true)}>Download my plan</button>
          <button type="button" className={`${GHOST_BUTTON} w-full sm:w-auto`} aria-disabled={busy} onClick={() => void folder()}>Get the full folder</button>
          <button type="button" className={QUIET} onClick={() => print(plan)}>Print it</button>
          <button type="button" className={QUIET} onClick={() => go("office")}>Change my answers</button>
        </div>
        {news("take")}
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">The plan is a Word file. It also opens in Google Docs and Pages. The folder is a .zip with {folderHolds(a)}. They list your weak spots, so keep them somewhere safe.</p>
        <details className="mt-3" open={reading} onToggle={(e) => setReading(e.currentTarget.open)}>
          <summary className={SUMMARY}>Read it here first</summary>
          {reading && <div className="mt-2 rounded-md border border-hairline bg-ink-0 px-4 py-6 sm:px-8"><PlanView doc={plan} top={4} /></div>}
        </details>
        {open.length > 0 && (
          <details>
            <summary className={SUMMARY}>Take the “not yet” list on its own, or add it to your calendar</summary>
            <div className="flex flex-wrap gap-x-6 pb-2">
              <button type="button" className={QUIET} onClick={() => void word(buildList(c, a, day), name("not-yet-list", "docx"), false)}>Download the list</button>
              <button type="button" className={QUIET} onClick={() => print(buildList(c, a, day))}>Print the list</button>
              <button type="button" className={QUIET} onClick={calendar}>Download the dates for my calendar</button>
            </div>
          </details>
        )}
      </div>

      {suggested && (
        <div className="mt-5 border-t border-hairline pt-6">
          <Pick
            label="How fast do you want to go?"
            why={`We suggested a finish date for each item. The first is ${longDate(open[0].date)} and the last is ${longDate(open[open.length - 1].date)}.`}
            columns={3}
            clear={false}
            options={PACES}
            value={a.pace || "steady"}
            onChange={(v) => repace(v as Pace)}
          />
          {late && <button type="button" className={QUIET} onClick={() => repace(a.pace || "steady")}>Some of these dates have passed. Start them again from today.</button>}
        </div>
      )}

      {guesses.length > 0 && (
        <section className="mt-7 border-t border-hairline pt-6" aria-labelledby="plan-guess">
          <h4 id="plan-guess" className={SMALL_TITLE}>We assumed a few things to save you time</h4>
          <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-300">Your plan marks them as guesses. Change any that are wrong.</p>
          <ul className="mt-2">
            {guesses.map((g) => (
              <li key={g.id} className="flex items-center gap-x-4 py-0.5 leading-snug text-zinc-300">
                <span className="min-w-0 flex-1 sm:flex-none sm:max-w-[60ch]">{g.label}: <span className="text-white">{guessed(c, a, g.id)}</span></span>
                <button type="button" className={QUIET} onClick={() => go(`more-${GUESS_AT[g.id]}`)}>Change<span className="sr-only"> {g.label}</span></button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <details className="mt-7 border-t border-hairline pt-4" open={more} onToggle={(e) => setMore(e.currentTarget.open)}>
        <summary className="cursor-pointer py-2.5 text-lg font-semibold text-white hover:text-copper-bright">Add more detail, if you want to</summary>
        <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-300">Your plan works without this. Pick any part, then download again.</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {c.details.map((d) => (
            <li key={d.id}>
              <button type="button" onClick={() => go(`more-${d.id}`)} className="h-full w-full rounded-md border border-zinc-500 px-4 py-3 text-left transition-colors hover:border-copper focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-copper/40">
                <span className="block font-semibold text-white">{d.title}</span>
                <span className="mt-0.5 block text-[0.9375rem] leading-relaxed text-zinc-300">{d.adds}</span>
              </button>
            </li>
          ))}
        </ul>
      </details>
      {keep}
    </>,
  );
}

const SUMMARY = "cursor-pointer py-2.5 font-semibold text-white hover:text-copper-bright";

function Dots({ n, of }: { n: number; of: number }) {
  return (
    <div className="flex items-center gap-3">
      <p className="text-sm font-medium text-zinc-300">Step {n + 1} of {of}</p>
      <span aria-hidden="true" className="flex gap-1.5">
        {Array.from({ length: of }, (_, i) => <span key={i} className={`h-1 w-8 rounded-sm ${i <= n ? "bg-copper-bright" : "bg-zinc-500"}`} />)}
      </span>
    </div>
  );
}

/** What we assumed, in a few words. */
function guessed(c: BuilderContent, a: Answers, id: keyof BuilderContent["guesses"]): string {
  if (id === "kinds") return `${a.kinds.length} kinds`;
  if (id === "devices") return listed(a.devices.map((d) => (c.devices.find((x) => x.id === d.id)?.label ?? d.name).toLowerCase()));
  if (id === "risks") return "rated for a typical small office";
  if (id === "cadence") return a.cadence.toLowerCase();
  return longDate(a.review);
}

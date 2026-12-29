"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { QUESTIONS, type Question } from "@/lib/wisp/questions";
import {
  EMPTY_STATE,
  applies,
  isExempt,
  unanswered,
  type Answer,
  type CheckState,
  type Size,
  type Under5k,
} from "@/lib/wisp/score";
import { callStore, publicStore } from "@/lib/wisp/store";
import WispResult from "./WispResult";
import { CARD, GHOST_BUTTON, HEADING, MAIN_BUTTON } from "./styles";

// No track() calls anywhere in this tool, on purpose: the answers show where an
// office is weak, so nothing about them goes to analytics.

const ANSWER_OPTIONS: { value: Answer; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "partly", label: "Partly" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
];

const UNDER_5K_OPTIONS: { value: Under5k; label: string }[] = [
  { value: "yes", label: "Yes, fewer" },
  { value: "no", label: "No, 5,000 or more" },
  { value: "unsure", label: "Not sure" },
];

const SIZE_OPTIONS: { value: Size; label: string }[] = [
  { value: "solo", label: "Just me" },
  { value: "small", label: "2 or 3" },
  { value: "mid", label: "4 to 10" },
  { value: "large", label: "More than 10" },
];

function Choices<T extends string>({
  id,
  label,
  legend,
  hint,
  options,
  value,
  compact,
  missing,
  onChange,
}: {
  id: string;
  label?: string;
  legend: string;
  hint?: string;
  options: { value: T; label: string }[];
  value: T | null | undefined;
  compact: boolean;
  missing: boolean;
  onChange: (v: T) => void;
}) {
  const describedBy = [hint && `${id}-hint`, missing && `${id}-missing`].filter(Boolean).join(" ") || undefined;
  return (
    <fieldset
      id={`q-${id}`}
      aria-describedby={describedBy}
      className={`${CARD} min-w-0 scroll-mt-20 ${compact ? "py-4" : "py-6"} ${missing ? "border-copper-bright" : ""}`}
    >
      <legend className="float-left mb-1 w-full">
        {label && <span className="mb-1 block text-xs font-semibold text-copper-bright">{label}</span>}
        <span className={`block font-semibold text-white ${compact ? "text-base" : "text-lg"} leading-snug`}>
          {legend}
        </span>
      </legend>
      {hint && (
        <p id={`${id}-hint`} className="clear-both text-sm leading-relaxed text-zinc-300">
          {hint}
        </p>
      )}
      <div
        className={`clear-both grid grid-cols-2 gap-2 pt-3 ${options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"}`}
      >
        {options.map((o) => (
          <label
            key={o.value}
            className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2 text-sm font-medium text-white transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-copper-bright ${
              value === o.value ? "border-copper-bright bg-ink-2 shadow-[inset_0_0_0_1px_var(--copper-bright)]" : "border-zinc-500 hover:border-copper"
            }`}
          >
            <input
              type="radio"
              name={id}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="h-4 w-4 shrink-0 accent-copper outline-none"
            />
            {o.label}
          </label>
        ))}
      </div>
      {missing && (
        <p id={`${id}-missing`} className="pt-2 text-sm font-semibold text-copper-bright">
          Pick an answer. &ldquo;Not sure&rdquo; is fine where you see it.
        </p>
      )}
    </fieldset>
  );
}

export default function WispCheck({ mode, reminders = false }: { mode: "public" | "call"; reminders?: boolean }) {
  const compact = mode === "call";
  const store = compact ? callStore : publicStore;
  const state = useSyncExternalStore(store.subscribe, store.get, () => EMPTY_STATE);
  const [showMissing, setShowMissing] = useState(false);
  const [notice, setNotice] = useState("");
  const topRef = useRef<HTMLHeadingElement>(null);
  // Move focus only after a button press, never on first load or refresh.
  const moveFocus = useRef(false);

  const missing = unanswered(state);
  // A saved result with a gap in it (edited storage) falls back to the questions.
  const showResult = state.view === "result" && missing.length === 0;

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    topRef.current?.focus({ preventScroll: true });
    topRef.current?.scrollIntoView({ block: "start" });
  }, [showResult, notice]);

  function goTo(view: CheckState["view"]) {
    moveFocus.current = true;
    setNotice("");
    store.set({ view });
  }

  function finish() {
    if (missing.length === 0) {
      setShowMissing(false);
      goTo("result");
      return;
    }
    setShowMissing(true);
    document.querySelector<HTMLInputElement>(`#q-${missing[0]} input`)?.focus();
  }

  function clear() {
    if (!window.confirm("Clear every answer on this page?")) return;
    moveFocus.current = true;
    setShowMissing(false);
    store.clear();
    setNotice("Your answers are cleared.");
  }

  const exempt = isExempt(state);
  const solo = state.size === "solo";
  const answered = QUESTIONS.filter((q) => state.answers[q.id]).length;

  const question = (q: Question, i: number) => {
    const optional = !applies(q, exempt);
    return (
      <Choices
        key={q.id}
        id={q.id}
        label={`Question ${i + 1} of ${QUESTIONS.length}${optional ? ". Optional for your office" : ""}`}
        legend={(solo && q.askSolo) || q.ask}
        hint={compact ? undefined : q.why}
        options={ANSWER_OPTIONS}
        value={state.answers[q.id]}
        compact={compact}
        missing={showMissing && missing.includes(q.id)}
        onChange={(a) => store.set({ answers: { ...store.get().answers, [q.id]: a } })}
      />
    );
  };

  return (
    <div>
      <p role="status" className={notice ? "mb-4 text-sm font-semibold text-copper-bright" : "sr-only"}>
        {notice}
      </p>

      {showResult ? (
        <WispResult
          state={state}
          mode={mode}
          reminders={reminders}
          headingRef={topRef}
          onHourly={(hourly) => store.set({ hourly })}
          onBack={() => goTo("questions")}
          onClear={clear}
        />
      ) : (
        <div>
          <h2 ref={topRef} tabIndex={-1} className={`${HEADING} mb-4 scroll-mt-6 outline-none`}>
            {compact ? "Ask these first" : "First, two quick ones"}
          </h2>
          <Choices
            id="under5k"
            legend="Counting current and former clients, do you hold information on fewer than 5,000 people?"
            hint={
              compact
                ? undefined
                : "Count everyone in the files you still have, not only this year's returns. Under 5,000, a few things become optional."
            }
            options={UNDER_5K_OPTIONS}
            value={state.under5k}
            compact={compact}
            missing={showMissing && missing.includes("under5k")}
            onChange={(under5k) => store.set({ under5k })}
          />
          <Choices
            id="size"
            legend="How many people work in the office, counting you?"
            options={SIZE_OPTIONS}
            value={state.size}
            compact={compact}
            missing={showMissing && missing.includes("size")}
            onChange={(size) => store.set({ size })}
          />

          {/* Stays under the menu while the questions scroll by. The count at the end is the one read aloud. */}
          <div aria-hidden="true" className="sticky top-16 z-30 -mx-1 border-b border-hairline bg-ink-0 px-1 py-3 print:hidden">
            <div className="flex items-center gap-4">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-3">
                <div
                  className="h-full rounded-full bg-copper transition-[width] duration-300"
                  style={{ width: `${(answered / QUESTIONS.length) * 100}%` }}
                />
              </div>
              <p className="text-sm font-medium tabular-nums text-zinc-300">
                {answered} of {QUESTIONS.length}
              </p>
            </div>
          </div>
          <h2 className={`${HEADING} mb-4 pt-8`}>The 15 questions</h2>
          {!compact && (
            <p className="mb-6 text-zinc-300">Only &ldquo;yes&rdquo; counts as in place. If you don&apos;t know, say so.</p>
          )}
          {QUESTIONS.map(question)}

          <div className="border-t border-hairline pt-6">
            <p className="mb-3 text-sm text-zinc-300">
              {answered} of {QUESTIONS.length} answered.
              {exempt && " The last three are optional for your office. You can leave them blank."}
            </p>
            {showMissing && missing.length > 0 && (
              <p role="alert" className="mb-3 text-sm font-semibold text-copper-bright">
                {missing.length === 1
                  ? "One question still needs an answer."
                  : `${missing.length} questions still need an answer.`}
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={finish} className={MAIN_BUTTON}>
                See the result
              </button>
              <button type="button" onClick={clear} className={GHOST_BUTTON}>
                Clear answers
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

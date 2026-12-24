// Answers live in sessionStorage, so they survive a refresh. Closing the tab is
// not a reliable wipe: browsers bring sessionStorage back when they restore a
// session. Only clear() removes it, and the page says so. The answers list an
// office's weak spots, so they never go in the URL, analytics, logs or a request.

import { QUESTIONS, type QuestionId } from "./questions";
import { ANSWERS, EMPTY_STATE, SIZES, UNDER_5K, type Answer, type CheckState } from "./score";

type Storage = Pick<globalThis.Storage, "getItem" | "setItem" | "removeItem">;

const pick = <T extends string>(allowed: readonly T[], v: unknown): T | null =>
  allowed.find((a) => a === v) ?? null;

/** Read saved text back, dropping anything we don't recognise. */
export function parseState(raw: string | null): CheckState {
  if (!raw) return EMPTY_STATE;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return EMPTY_STATE;
  }
  if (typeof data !== "object" || data === null) return EMPTY_STATE;
  const d = data as Record<string, unknown>;
  const saved = (typeof d.answers === "object" && d.answers !== null ? d.answers : {}) as Record<string, unknown>;
  const answers: Partial<Record<QuestionId, Answer>> = {};
  for (const q of QUESTIONS) {
    const a = pick(ANSWERS, saved[q.id]);
    if (a) answers[q.id] = a;
  }
  return {
    under5k: pick(UNDER_5K, d.under5k),
    size: pick(SIZES, d.size),
    answers,
    hourly: typeof d.hourly === "string" ? d.hourly.slice(0, 12) : "",
    view: d.view === "result" ? "result" : "questions",
  };
}

export type CheckStore = {
  get: () => CheckState;
  set: (patch: Partial<CheckState>) => void;
  clear: () => void;
  subscribe: (fn: () => void) => () => void;
};

/** `storage` may throw or be missing (private mode). Then it works until refresh. */
export function createStore(key: string, storage: () => Storage | undefined): CheckStore {
  let state: CheckState | null = null;
  const listeners = new Set<() => void>();
  const attempt = <T,>(fn: (s: Storage) => T): T | null => {
    try {
      const s = storage();
      return s ? fn(s) : null;
    } catch {
      return null;
    }
  };
  const get = () => (state ??= parseState(attempt((s) => s.getItem(key))));
  const emit = () => listeners.forEach((fn) => fn());
  return {
    get,
    set(patch) {
      state = { ...get(), ...patch };
      attempt((s) => s.setItem(key, JSON.stringify(state)));
      emit();
    },
    clear() {
      state = EMPTY_STATE;
      attempt((s) => s.removeItem(key));
      emit();
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

const browserStorage = () => (typeof window === "undefined" ? undefined : window.sessionStorage);

// Separate, so a call never mixes with a visitor's own answers.
export const publicStore = createStore("cbt_wisp_check", browserStorage);
export const callStore = createStore("cbt_wisp_call", browserStorage);

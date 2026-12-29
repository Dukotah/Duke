// Where the answers are while someone works. In this page's memory, and nowhere
// else, unless they turn on "keep a draft on this device." The answers list an
// office's weak spots, so they never go in the address, analytics, logs or a request.

import { EMPTY, settle } from "./answers";
import { readAnswers } from "./file";
import type { Answers, BuilderContent } from "./types";

type Storage = Pick<globalThis.Storage, "getItem" | "setItem" | "removeItem">;

export type PlanState = {
  answers: Answers;
  /** False until they answer something or reopen a file. */
  started: boolean;
  /** True while a draft is kept on this device. */
  keeping: boolean;
  /** A draft from an earlier visit, waiting to be opened or erased. */
  found: boolean;
  /** Something changed since the last saved file or kept draft. */
  unsaved: boolean;
};

export const FIRST: PlanState = { answers: EMPTY, started: false, keeping: false, found: false, unsaved: false };

export function createPlanStore(c: BuilderContent, storage: () => Storage | undefined) {
  const key = `cbt_plan_draft_${c.trade}`;
  let state = FIRST;
  let looked = false;
  const listeners = new Set<() => void>();
  const attempt = <T,>(fn: (s: Storage) => T): T | null => {
    try {
      const s = storage();
      return s ? fn(s) : null;
    } catch {
      return null; // blocked or full
    }
  };
  const set = (patch: Partial<PlanState>) => {
    state = { ...state, ...patch };
    listeners.forEach((fn) => fn());
  };
  /** True only if the browser really kept it. */
  const write = (answers: Answers) => {
    const text = JSON.stringify(answers);
    return attempt((s) => {
      s.setItem(key, text);
      return s.getItem(key) === text;
    }) === true;
  };

  return {
    get(): PlanState {
      if (!looked) {
        looked = true;
        if (attempt((s) => s.getItem(key))) state = { ...state, found: true };
      }
      return state;
    },
    start(answers: Answers) {
      set({ answers, started: true, unsaved: false });
      if (state.keeping) set({ keeping: write(answers) });
    },
    /** Opens the draft kept on this device. False if it can't be read. */
    resume(): boolean {
      const text = attempt((s) => s.getItem(key));
      try {
        if (!text) return false;
        set({ answers: readAnswers(c, JSON.parse(text)), started: true, keeping: true, found: false, unsaved: false });
        return true;
      } catch {
        return false;
      }
    },
    change(edit: (a: Answers) => Answers) {
      const answers = settle(state.answers, edit(state.answers));
      const kept = state.keeping && write(answers);
      set({ answers, started: true, keeping: kept, unsaved: !kept });
    },
    /** Adds our guesses. They stay marked as guesses, which `change` would undo. */
    fill(edit: (a: Answers) => Answers) {
      const answers = edit(state.answers);
      const kept = state.keeping && write(answers);
      set({ answers, started: true, keeping: kept, unsaved: state.unsaved && !kept });
    },
    /** Returns false if this browser won't keep a draft. */
    keep(on: boolean): boolean {
      if (!on) {
        attempt((s) => s.removeItem(key));
        set({ keeping: false, found: false, unsaved: state.started });
        return true;
      }
      const kept = write(state.answers);
      set({ keeping: kept, found: false, unsaved: kept ? false : state.unsaved });
      return kept;
    },
    saved() {
      set({ unsaved: false });
    },
    /** Forgets the answers, here and on this device. */
    erase() {
      attempt((s) => s.removeItem(key));
      set(FIRST);
    },
    subscribe(fn: () => void) {
      listeners.add(fn);
      return () => void listeners.delete(fn);
    },
  };
}
export type PlanStore = ReturnType<typeof createPlanStore>;

const stores = new Map<string, PlanStore>();
/** One store for each kind of office, kept while the visitor moves around the site. */
export function planStore(c: BuilderContent): PlanStore {
  let s = stores.get(c.trade);
  if (!s) stores.set(c.trade, (s = createPlanStore(c, () => (typeof window === "undefined" ? undefined : window.localStorage))));
  return s;
}

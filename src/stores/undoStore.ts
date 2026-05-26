import { create } from "zustand";

export interface UndoEntry {
  kind: string;
  payload: unknown;
}

interface UndoState {
  stack: UndoEntry[];
  push: (e: UndoEntry) => void;
  pop: () => UndoEntry | null;
  clear: () => void;
}

const MAX = 5;

export const useUndoStore = create<UndoState>((set, get) => ({
  stack: [],
  push: (e) => {
    const next = [...get().stack, e];
    set({ stack: next.length > MAX ? next.slice(next.length - MAX) : next });
  },
  pop: () => {
    const s = get().stack;
    if (s.length === 0) return null;
    const last = s[s.length - 1];
    set({ stack: s.slice(0, -1) });
    return last;
  },
  clear: () => set({ stack: [] }),
}));

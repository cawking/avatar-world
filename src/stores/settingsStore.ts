import { create } from "zustand";

interface SettingsState {
  soundOn: boolean;
  volume: number;
  parentMode: boolean;
  onboardingDone: boolean;
  toggleSound: () => void;
  setVolume: (v: number) => void;
  setParentMode: (on: boolean) => void;
  setOnboardingDone: (done: boolean) => void;
  hydrate: (
    s: Partial<Pick<SettingsState, "soundOn" | "volume" | "parentMode" | "onboardingDone">>,
  ) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  soundOn: true,
  volume: 0.7,
  parentMode: false,
  onboardingDone: false,
  toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
  setVolume: (v) => set({ volume: Math.max(0, Math.min(1, v)) }),
  setParentMode: (on) => set({ parentMode: on }),
  setOnboardingDone: (done) => set({ onboardingDone: done }),
  hydrate: (s) => set(s),
}));

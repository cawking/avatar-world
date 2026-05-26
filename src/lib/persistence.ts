import { debounce } from "./debounce";
import { getValue, putValue } from "./storage";
import { type Character, useCharactersStore } from "../stores/charactersStore";
import { useSettingsStore } from "../stores/settingsStore";

const SAVE_KEY = "state-v1";
const SAVE_DEBOUNCE_MS = 2000;

interface SavedState {
  characters: Character[];
  selectedId: string | null;
  settings: {
    soundOn: boolean;
    volume: number;
    parentMode: boolean;
    onboardingDone: boolean;
  };
}

const save = debounce(async () => {
  const c = useCharactersStore.getState();
  const s = useSettingsStore.getState();
  const data: SavedState = {
    characters: c.characters,
    selectedId: c.selectedId,
    settings: {
      soundOn: s.soundOn,
      volume: s.volume,
      parentMode: s.parentMode,
      onboardingDone: s.onboardingDone,
    },
  };
  await putValue(SAVE_KEY, data);
}, SAVE_DEBOUNCE_MS);

export async function hydrate(): Promise<void> {
  const data = await getValue<SavedState>(SAVE_KEY);
  if (!data) return;
  useCharactersStore.getState().hydrate(data.characters, data.selectedId);
  useSettingsStore.getState().hydrate(data.settings);
}

let unsubs: Array<() => void> = [];

export function startAutoSave(): void {
  unsubs.push(useCharactersStore.subscribe(save));
  unsubs.push(useSettingsStore.subscribe(save));
}

export function stopAutoSave(): void {
  unsubs.forEach((u) => u());
  unsubs = [];
}

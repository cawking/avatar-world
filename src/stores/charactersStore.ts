import { create } from "zustand";

export type ClothesSlot = "hair" | "top" | "bottom" | "shoes" | "hanbok";

export interface Character {
  id: string;
  name: string;
  baseId: number;
  outfit: Record<ClothesSlot, string | null>;
  hue: number;
  position: { x: number; y: number };
}

interface CharactersState {
  characters: Character[];
  selectedId: string | null;
  createCharacter: (name: string) => string;
  setName: (id: string, name: string) => void;
  setBase: (id: string, baseId: number) => void;
  setOutfit: (id: string, slot: ClothesSlot, itemId: string | null) => void;
  setHue: (id: string, hue: number) => void;
  setPosition: (id: string, x: number, y: number) => void;
  deleteCharacter: (id: string) => void;
  selectCharacter: (id: string | null) => void;
  hydrate: (characters: Character[], selectedId: string | null) => void;
}

const newId = (): string =>
  `c_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export const useCharactersStore = create<CharactersState>((set) => ({
  characters: [],
  selectedId: null,
  createCharacter: (name) => {
    const id = newId();
    set((s) => ({
      characters: [
        ...s.characters,
        {
          id,
          name,
          baseId: 1,
          outfit: { hair: null, top: null, bottom: null, shoes: null, hanbok: null },
          hue: 0,
          position: { x: 400, y: 500 },
        },
      ],
    }));
    return id;
  },
  setName: (id, name) =>
    set((s) => ({
      characters: s.characters.map((c) => (c.id === id ? { ...c, name } : c)),
    })),
  setBase: (id, baseId) =>
    set((s) => ({
      characters: s.characters.map((c) => (c.id === id ? { ...c, baseId } : c)),
    })),
  setOutfit: (id, slot, itemId) =>
    set((s) => ({
      characters: s.characters.map((c) =>
        c.id === id ? { ...c, outfit: { ...c.outfit, [slot]: itemId } } : c,
      ),
    })),
  setHue: (id, hue) =>
    set((s) => ({
      characters: s.characters.map((c) => (c.id === id ? { ...c, hue } : c)),
    })),
  setPosition: (id, x, y) =>
    set((s) => ({
      characters: s.characters.map((c) =>
        c.id === id ? { ...c, position: { x, y } } : c,
      ),
    })),
  deleteCharacter: (id) =>
    set((s) => ({
      characters: s.characters.filter((c) => c.id !== id),
      selectedId: s.selectedId === id ? null : s.selectedId,
    })),
  selectCharacter: (id) => set({ selectedId: id }),
  hydrate: (characters, selectedId) => set({ characters, selectedId }),
}));

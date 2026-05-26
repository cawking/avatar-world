// BASE_URL: dev = "/", prod = "/avatar-world/" (per vite.config.ts base setting)
const BASE = import.meta.env.BASE_URL;

const asset = (p: string) => `${BASE}${p.replace(/^\//, "")}`;

export const CHARACTER_BASES = [
  { id: 1, src: asset("assets/characters/base-1.svg"), label: "여자아이" },
  { id: 2, src: asset("assets/characters/base-2.svg"), label: "남자아이" },
  { id: 3, src: asset("assets/characters/base-3.svg"), label: "엄마" },
  { id: 4, src: asset("assets/characters/base-4.svg"), label: "아빠" },
  { id: 5, src: asset("assets/characters/base-5.svg"), label: "할머니" },
  { id: 6, src: asset("assets/characters/base-6.svg"), label: "동생" },
  { id: 7, src: asset("assets/characters/base-7.svg"), label: "친구 1" },
  { id: 8, src: asset("assets/characters/base-8.svg"), label: "친구 2" },
] as const;

export interface ClothesItem {
  id: string;
  src: string;
  label: string;
}

const make = (cat: string, count: number): ClothesItem[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `${cat}-${i + 1}`,
    src: asset(`assets/clothes/${cat}/${cat}-${i + 1}.png`),
    label: `${cat} ${i + 1}`,
  }));

export const HAIR: ClothesItem[] = make("hair", 6);
export const TOP: ClothesItem[] = make("top", 6);
export const BOTTOM: ClothesItem[] = make("bottom", 6);
export const SHOES: ClothesItem[] = make("shoes", 4);
export const HANBOK: ClothesItem[] = make("hanbok", 4);

export const ROOM_HOME = asset("assets/rooms/home-bg.png");

export const SFX = {
  sit: asset("assets/sfx/sit.mp3"),
  sleep: asset("assets/sfx/sleep.mp3"),
  eat: asset("assets/sfx/eat.mp3"),
  tv: asset("assets/sfx/tv.mp3"),
  water: asset("assets/sfx/water.mp3"),
  bell: asset("assets/sfx/bell.mp3"),
};

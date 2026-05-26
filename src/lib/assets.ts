// V1.5 — illustrated assets via DALL-E 3 + SCENES map
// BASE_URL: dev = "/", prod = "/avatar-world/" (per vite.config.ts)
const BASE = import.meta.env.BASE_URL;
const asset = (p: string) => `${BASE}${p.replace(/^\//, "")}`;

export interface CharacterBase {
  id: number;
  src: string;
  label: string;
}

export const CHARACTER_BASES: CharacterBase[] = [
  { id: 1, src: asset("assets/characters/base-1.png"), label: "여자아이" },
  { id: 2, src: asset("assets/characters/base-2.png"), label: "남자아이" },
  { id: 3, src: asset("assets/characters/base-3.png"), label: "엄마" },
  { id: 4, src: asset("assets/characters/base-4.png"), label: "아빠" },
  { id: 5, src: asset("assets/characters/base-5.png"), label: "할머니" },
  { id: 6, src: asset("assets/characters/base-6.png"), label: "동생" },
  { id: 7, src: asset("assets/characters/base-7.png"), label: "친구 1" },
  { id: 8, src: asset("assets/characters/base-8.png"), label: "친구 2" },
];

export type SceneId = "home" | "kitchen" | "bathroom";

export interface SceneObject {
  id: string;
  src: string;
  label: string;
  position: { xPct: number; yPct: number };
  sound: string;
  interaction: string;
}

export interface Scene {
  label: string;
  emoji: string;
  background: string;
  objects: SceneObject[];
}

export const SCENES: Record<SceneId, Scene> = {
  home: {
    label: "우리 집",
    emoji: "🏠",
    background: asset("assets/rooms/home.png"),
    objects: [
      {
        id: "sofa",
        src: asset("assets/objects/home/sofa.png"),
        label: "소파",
        position: { xPct: 0.4, yPct: 0.65 },
        sound: asset("assets/sfx/sit.mp3"),
        interaction: "푹신푹신, 앉아서 쉬자",
      },
      {
        id: "bed",
        src: asset("assets/objects/home/bed.png"),
        label: "침대",
        position: { xPct: 0.12, yPct: 0.62 },
        sound: asset("assets/sfx/sleep.mp3"),
        interaction: "잘 자요, 좋은 꿈 꿔",
      },
      {
        id: "tv",
        src: asset("assets/objects/home/tv.png"),
        label: "티비",
        position: { xPct: 0.78, yPct: 0.52 },
        sound: asset("assets/sfx/tv.mp3"),
        interaction: "재밌는 만화 시작",
      },
      {
        id: "bookshelf",
        src: asset("assets/objects/home/bookshelf.png"),
        label: "책장",
        position: { xPct: 0.15, yPct: 0.32 },
        sound: asset("assets/sfx/bell.mp3"),
        interaction: "오늘은 무슨 책 읽을까",
      },
      {
        id: "plant",
        src: asset("assets/objects/home/plant.png"),
        label: "화분",
        position: { xPct: 0.88, yPct: 0.4 },
        sound: asset("assets/sfx/bell.mp3"),
        interaction: "쑥쑥 잘 자라요",
      },
    ],
  },
  kitchen: {
    label: "주방",
    emoji: "🍳",
    background: asset("assets/rooms/kitchen.png"),
    objects: [
      {
        id: "fridge",
        src: asset("assets/objects/kitchen/fridge.png"),
        label: "냉장고",
        position: { xPct: 0.12, yPct: 0.5 },
        sound: asset("assets/sfx/fridge-open.mp3"),
        interaction: "냉장고를 열어볼까",
      },
      {
        id: "stove",
        src: asset("assets/objects/kitchen/stove.png"),
        label: "가스레인지",
        position: { xPct: 0.82, yPct: 0.52 },
        sound: asset("assets/sfx/kitchen-sizzle.mp3"),
        interaction: "치이익, 맛있는 요리",
      },
      {
        id: "kimchi",
        src: asset("assets/objects/kitchen/kimchi.png"),
        label: "김치",
        position: { xPct: 0.38, yPct: 0.72 },
        sound: asset("assets/sfx/eat.mp3"),
        interaction: "김치 맛있다",
      },
      {
        id: "ramen",
        src: asset("assets/objects/kitchen/ramen.png"),
        label: "라면",
        position: { xPct: 0.52, yPct: 0.72 },
        sound: asset("assets/sfx/eat.mp3"),
        interaction: "후루룩, 라면이다",
      },
      {
        id: "tteokbokki",
        src: asset("assets/objects/kitchen/tteokbokki.png"),
        label: "떡볶이",
        position: { xPct: 0.66, yPct: 0.72 },
        sound: asset("assets/sfx/eat.mp3"),
        interaction: "매콤달콤 떡볶이",
      },
      {
        id: "kettle",
        src: asset("assets/objects/kitchen/kettle.png"),
        label: "주전자",
        position: { xPct: 0.88, yPct: 0.32 },
        sound: asset("assets/sfx/kettle.mp3"),
        interaction: "물 끓는 소리",
      },
    ],
  },
  bathroom: {
    label: "욕실",
    emoji: "🛁",
    background: asset("assets/rooms/bathroom.png"),
    objects: [
      {
        id: "bathtub",
        src: asset("assets/objects/bathroom/bathtub.png"),
        label: "욕조",
        position: { xPct: 0.18, yPct: 0.62 },
        sound: asset("assets/sfx/splash.mp3"),
        interaction: "첨벙첨벙 목욕",
      },
      {
        id: "sink",
        src: asset("assets/objects/bathroom/sink.png"),
        label: "세면대",
        position: { xPct: 0.55, yPct: 0.55 },
        sound: asset("assets/sfx/water.mp3"),
        interaction: "손 깨끗이 씻자",
      },
      {
        id: "toilet",
        src: asset("assets/objects/bathroom/toilet.png"),
        label: "변기",
        position: { xPct: 0.86, yPct: 0.62 },
        sound: asset("assets/sfx/flush.mp3"),
        interaction: "쉬야 다 했어요",
      },
      {
        id: "toothbrush",
        src: asset("assets/objects/bathroom/toothbrush.png"),
        label: "칫솔",
        position: { xPct: 0.6, yPct: 0.3 },
        sound: asset("assets/sfx/brush.mp3"),
        interaction: "이 깨끗이 닦자",
      },
      {
        id: "towel",
        src: asset("assets/objects/bathroom/towel.png"),
        label: "수건",
        position: { xPct: 0.4, yPct: 0.45 },
        sound: asset("assets/sfx/bell.mp3"),
        interaction: "보송보송 수건",
      },
    ],
  },
};

export const SCENE_IDS: SceneId[] = ["home", "kitchen", "bathroom"];

// Backwards-compat (V1 clothes layer system kept for now; redesigned in V2)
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

// Backwards-compat SFX map (used by deprecated home/objects/*.tsx until removed)
export const SFX = {
  sit: asset("assets/sfx/sit.mp3"),
  sleep: asset("assets/sfx/sleep.mp3"),
  eat: asset("assets/sfx/eat.mp3"),
  tv: asset("assets/sfx/tv.mp3"),
  water: asset("assets/sfx/water.mp3"),
  bell: asset("assets/sfx/bell.mp3"),
};

export const ROOM_HOME = SCENES.home.background;

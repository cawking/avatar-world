#!/usr/bin/env node
/**
 * Avatar World V1 — DiceBear avatar generator
 *
 * 8개의 다양한 캐릭터 base를 avataaars 스타일로 SVG 생성.
 * 가족(엄마/아빠/아이/아기)부터 친구까지 다양하게 커버.
 */
import { createAvatar } from "@dicebear/core";
import { avataaars } from "@dicebear/collection";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "public", "assets", "characters");

const CHARACTERS = [
  {
    id: 1,
    seed: "yuna-kid",
    config: {
      topType: ["LongHairCurly"],
      hairColor: ["BrownDark"],
      skinColor: ["Light"],
      eyeType: ["Happy"],
      mouthType: ["Smile"],
      facialHairType: ["Blank"],
      accessoriesType: ["Blank"],
      clotheType: ["Hoodie"],
      clotheColor: ["PastelOrange"],
    },
  },
  {
    id: 2,
    seed: "minho-boy",
    config: {
      topType: ["ShortHairShortFlat"],
      hairColor: ["Black"],
      skinColor: ["Light"],
      eyeType: ["Happy"],
      mouthType: ["Smile"],
      facialHairType: ["Blank"],
      accessoriesType: ["Blank"],
      clotheType: ["ShirtCrewNeck"],
      clotheColor: ["Blue03"],
    },
  },
  {
    id: 3,
    seed: "mom",
    config: {
      topType: ["LongHairStraight"],
      hairColor: ["Black"],
      skinColor: ["Light"],
      eyeType: ["Default"],
      mouthType: ["Smile"],
      facialHairType: ["Blank"],
      accessoriesType: ["Blank"],
      clotheType: ["BlazerSweater"],
      clotheColor: ["PastelRed"],
    },
  },
  {
    id: 4,
    seed: "dad",
    config: {
      topType: ["ShortHairShortCurly"],
      hairColor: ["Black"],
      skinColor: ["Light"],
      eyeType: ["Default"],
      mouthType: ["Default"],
      facialHairType: ["BeardLight"],
      facialHairColor: ["Black"],
      accessoriesType: ["Prescription02"],
      clotheType: ["ShirtCrewNeck"],
      clotheColor: ["Gray02"],
    },
  },
  {
    id: 5,
    seed: "grandma",
    config: {
      topType: ["LongHairBun"],
      hairColor: ["SilverGray"],
      skinColor: ["Light"],
      eyeType: ["Default"],
      mouthType: ["Smile"],
      facialHairType: ["Blank"],
      accessoriesType: ["Round"],
      clotheType: ["ShirtScoopNeck"],
      clotheColor: ["PastelGreen"],
    },
  },
  {
    id: 6,
    seed: "baby-sister",
    config: {
      topType: ["ShortHairShortRound"],
      hairColor: ["BrownDark"],
      skinColor: ["Light"],
      eyeType: ["Happy"],
      mouthType: ["Smile"],
      facialHairType: ["Blank"],
      accessoriesType: ["Blank"],
      clotheType: ["GraphicShirt"],
      clotheColor: ["PastelYellow"],
    },
  },
  {
    id: 7,
    seed: "friend-boy",
    config: {
      topType: ["ShortHairTheCaesar"],
      hairColor: ["Brown"],
      skinColor: ["Pale"],
      eyeType: ["Surprised"],
      mouthType: ["Twinkle"],
      facialHairType: ["Blank"],
      accessoriesType: ["Blank"],
      clotheType: ["Overall"],
      clotheColor: ["Blue02"],
    },
  },
  {
    id: 8,
    seed: "friend-girl",
    config: {
      topType: ["LongHairBigHair"],
      hairColor: ["Auburn"],
      skinColor: ["Pale"],
      eyeType: ["Wink"],
      mouthType: ["Smile"],
      facialHairType: ["Blank"],
      accessoriesType: ["Blank"],
      clotheType: ["ShirtVNeck"],
      clotheColor: ["PastelBlue"],
    },
  },
];

await mkdir(OUT_DIR, { recursive: true });

for (const { id, seed, config } of CHARACTERS) {
  const avatar = createAvatar(avataaars, {
    seed,
    ...config,
    size: 400,
    backgroundColor: ["transparent"],
  });
  const svg = avatar.toString();
  const out = join(OUT_DIR, `base-${id}.svg`);
  await writeFile(out, svg);
  console.log(`✓ base-${id}.svg — ${seed}`);
}

console.log(`\nGenerated ${CHARACTERS.length} avatars to ${OUT_DIR}`);

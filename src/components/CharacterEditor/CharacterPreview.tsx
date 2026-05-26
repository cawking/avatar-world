import {
  BOTTOM,
  CHARACTER_BASES,
  type ClothesItem,
  HAIR,
  HANBOK,
  SHOES,
  TOP,
} from "../../lib/assets";
import type { Character, ClothesSlot } from "../../stores/charactersStore";

const lookup: Record<ClothesSlot, ClothesItem[]> = {
  hair: HAIR,
  top: TOP,
  bottom: BOTTOM,
  shoes: SHOES,
  hanbok: HANBOK,
};

// DiceBear avataaars are square (400x400 viewBox)
const SIZE = 280;

export function CharacterPreview({ character }: { character: Character }) {
  const base = CHARACTER_BASES.find((b) => b.id === character.baseId);
  return (
    <div
      style={{
        position: "relative",
        width: SIZE,
        height: SIZE,
        filter: `hue-rotate(${character.hue}deg)`,
        background: "#FFF",
        borderRadius: 16,
        border: "3px solid #5C3D1E",
        overflow: "hidden",
      }}
    >
      {base && (
        <img
          src={base.src}
          width={SIZE}
          height={SIZE}
          style={{ position: "absolute", inset: 0 }}
          alt={base.label}
        />
      )}
      {/* Outfit accessories overlay as small badges (corner of avatar) */}
      <div
        style={{
          position: "absolute",
          bottom: 4,
          right: 4,
          display: "flex",
          gap: 4,
          flexWrap: "wrap",
          maxWidth: 100,
        }}
      >
        {(["hanbok", "bottom", "top", "shoes", "hair"] as ClothesSlot[]).map((slot) => {
          const id = character.outfit[slot];
          if (!id) return null;
          const item = lookup[slot].find((x) => x.id === id);
          if (!item) return null;
          return (
            <img
              key={slot}
              src={item.src}
              width={28}
              height={28}
              title={item.label}
              style={{
                border: "2px solid #FFF",
                borderRadius: 6,
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
              alt={slot}
            />
          );
        })}
      </div>
    </div>
  );
}

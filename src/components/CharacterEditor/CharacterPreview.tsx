import { BOTTOM, CHARACTER_BASES, HAIR, HANBOK, SHOES, TOP } from "../../lib/assets";
import type { Character, ClothesSlot } from "../../stores/charactersStore";

const lookup: Record<ClothesSlot, { id: string; src: string }[]> = {
  hair: HAIR,
  top: TOP,
  bottom: BOTTOM,
  shoes: SHOES,
  hanbok: HANBOK,
};

export function CharacterPreview({ character }: { character: Character }) {
  const base = CHARACTER_BASES.find((b) => b.id === character.baseId);
  return (
    <div
      style={{
        position: "relative",
        width: 200,
        height: 400,
        filter: `hue-rotate(${character.hue}deg)`,
      }}
    >
      {base && (
        <img
          src={base.src}
          width={200}
          height={400}
          style={{ position: "absolute", inset: 0 }}
          alt=""
        />
      )}
      {(["hanbok", "bottom", "top", "shoes", "hair"] as ClothesSlot[]).map((slot) => {
        const id = character.outfit[slot];
        if (!id) return null;
        const item = lookup[slot].find((x) => x.id === id);
        if (!item) return null;
        return (
          <img
            key={slot}
            src={item.src}
            width={200}
            height={400}
            style={{ position: "absolute", inset: 0 }}
            alt=""
          />
        );
      })}
    </div>
  );
}

import { CHARACTER_BASES } from "../../lib/assets";
import type { Character } from "../../stores/charactersStore";

interface Props {
  character: Character;
  onTap: () => void;
}

export function CharacterCard({ character, onTap }: Props) {
  const base = CHARACTER_BASES.find((b) => b.id === character.baseId);
  return (
    <button
      onClick={onTap}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        padding: 12,
        background: "#FFF",
        border: "3px solid #5C3D1E",
        borderRadius: 16,
        cursor: "pointer",
        minWidth: 140,
        minHeight: 200,
      }}
    >
      {base && (
        <img
          src={base.src}
          width={120}
          height={120}
          style={{ filter: `hue-rotate(${character.hue}deg)` }}
          alt=""
        />
      )}
      <div style={{ fontSize: 22, fontWeight: 600, color: "#5C3D1E" }}>
        {character.name}
      </div>
    </button>
  );
}

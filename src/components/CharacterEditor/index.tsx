import { useState } from "react";
import type { Screen } from "../../App";
import { BOTTOM, HAIR, HANBOK, SHOES, TOP } from "../../lib/assets";
import { useCharactersStore, type ClothesSlot } from "../../stores/charactersStore";
import { useUndoStore } from "../../stores/undoStore";
import { BigButton } from "../common/BigButton";
import { BasePicker } from "./BasePicker";
import { CategoryTabs } from "./CategoryTabs";
import { CharacterPreview } from "./CharacterPreview";
import { ClothesPicker } from "./ClothesPicker";
import { ColorSlider } from "./ColorSlider";

interface Props {
  characterId: string;
  onNavigate: (s: Screen) => void;
}

const CATALOG = { hair: HAIR, top: TOP, bottom: BOTTOM, shoes: SHOES, hanbok: HANBOK };

export function CharacterEditor({ characterId, onNavigate }: Props) {
  const [tab, setTab] = useState<ClothesSlot>("hair");
  const character = useCharactersStore((s) =>
    s.characters.find((c) => c.id === characterId),
  );
  const setBase = useCharactersStore((s) => s.setBase);
  const setOutfit = useCharactersStore((s) => s.setOutfit);
  const setHue = useCharactersStore((s) => s.setHue);
  const pushUndo = useUndoStore((s) => s.push);

  if (!character) {
    return <div style={{ padding: 24 }}>친구를 찾을 수 없어요</div>;
  }

  const handleOutfit = (slot: ClothesSlot, itemId: string | null) => {
    pushUndo({ kind: "outfit", payload: { slot, prev: character.outfit[slot] } });
    setOutfit(characterId, slot, itemId);
  };

  const handleUndo = () => {
    const last = useUndoStore.getState().pop();
    if (!last) return;
    if (last.kind === "outfit") {
      const { slot, prev } = last.payload as { slot: ClothesSlot; prev: string | null };
      setOutfit(characterId, slot, prev);
    } else if (last.kind === "base") {
      setBase(characterId, last.payload as number);
    } else if (last.kind === "hue") {
      setHue(characterId, last.payload as number);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "grid",
        gridTemplateColumns: "320px 1fr",
        gap: 24,
        padding: 24,
        background: "#FFF7E6",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <CharacterPreview character={character} />
        <BasePicker
          selected={character.baseId}
          onChange={(id) => {
            pushUndo({ kind: "base", payload: character.baseId });
            setBase(characterId, id);
          }}
        />
        <ColorSlider
          value={character.hue}
          onChange={(v) => {
            pushUndo({ kind: "hue", payload: character.hue });
            setHue(characterId, v);
          }}
        />
        <div style={{ display: "flex", gap: 8 }}>
          <BigButton variant="ghost" onClick={handleUndo}>↶ 되돌리기</BigButton>
          <BigButton onClick={() => onNavigate({ name: "room" })}>완성!</BigButton>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <CategoryTabs active={tab} onChange={setTab} />
        <ClothesPicker
          items={CATALOG[tab]}
          selectedId={character.outfit[tab]}
          onPick={(id) => handleOutfit(tab, id)}
        />
      </div>
    </div>
  );
}

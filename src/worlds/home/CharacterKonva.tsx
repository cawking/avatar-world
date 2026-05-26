import { useEffect, useRef } from "react";
import Konva from "konva";
import { Group, Image as KImage } from "react-konva";
import useImage from "use-image";
import {
  BOTTOM,
  CHARACTER_BASES,
  HAIR,
  HANBOK,
  SHOES,
  TOP,
} from "../../lib/assets";
import { useCharactersStore } from "../../stores/charactersStore";

const lookup = { hair: HAIR, top: TOP, bottom: BOTTOM, shoes: SHOES, hanbok: HANBOK };

function OutfitLayer({ slot, itemId }: { slot: keyof typeof lookup; itemId: string | null }) {
  const item = itemId ? lookup[slot].find((x) => x.id === itemId) : undefined;
  const [img] = useImage(item?.src ?? "");
  if (!img) return null;
  return <KImage image={img} width={100} height={200} />;
}

interface Props {
  characterId: string;
  maxX: number;
  maxY: number;
}

export function CharacterKonva({ characterId, maxX, maxY }: Props) {
  const character = useCharactersStore((s) =>
    s.characters.find((c) => c.id === characterId),
  );
  const setPosition = useCharactersStore((s) => s.setPosition);
  const base = character && CHARACTER_BASES.find((b) => b.id === character.baseId);
  const [baseImg] = useImage(base?.src ?? "");
  const groupRef = useRef<Konva.Group>(null);

  // Apply Konva HSL filter so hue customization shows in room scene too.
  // node.cache() rasterizes the group; filters operate on cached pixels.
  // Re-cache when base/outfit images load or hue changes.
  useEffect(() => {
    const node = groupRef.current;
    if (!node || !baseImg) return;
    node.cache();
    node.filters([Konva.Filters.HSL]);
    node.hue(character?.hue ?? 0);
    node.getLayer()?.batchDraw();
  }, [baseImg, character?.hue, character?.outfit]);

  if (!character || !base) return null;

  return (
    <Group
      ref={groupRef}
      x={character.position.x}
      y={character.position.y}
      draggable
      dragBoundFunc={(pos) => ({
        x: Math.max(0, Math.min(maxX, pos.x)),
        y: Math.max(0, Math.min(maxY, pos.y)),
      })}
      onDragEnd={(e) => setPosition(characterId, e.target.x(), e.target.y())}
    >
      {baseImg && <KImage image={baseImg} width={100} height={200} />}
      {(["hanbok", "bottom", "top", "shoes", "hair"] as const).map((slot) => (
        <OutfitLayer key={slot} slot={slot} itemId={character.outfit[slot]} />
      ))}
    </Group>
  );
}

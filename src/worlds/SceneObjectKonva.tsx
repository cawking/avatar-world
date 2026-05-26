import { useState } from "react";
import { Group, Image as KImage } from "react-konva";
import useImage from "use-image";
import type { SceneObject } from "../lib/assets";
import { playSfx, speak } from "../lib/audio";

interface Props {
  obj: SceneObject;
  x: number;
  y: number;
  size?: number;
}

export function SceneObjectKonva({ obj, x, y, size = 140 }: Props) {
  const [img] = useImage(obj.src);
  const [bouncing, setBouncing] = useState(false);

  const tap = () => {
    setBouncing(true);
    setTimeout(() => setBouncing(false), 250);
    playSfx(obj.sound);
    speak(obj.interaction);
  };

  if (!img) return null;

  return (
    <Group
      x={x - size / 2}
      y={y - size / 2}
      scaleX={bouncing ? 1.15 : 1}
      scaleY={bouncing ? 1.15 : 1}
      offsetX={bouncing ? -size * 0.075 : 0}
      offsetY={bouncing ? -size * 0.075 : 0}
      onClick={tap}
      onTap={tap}
    >
      <KImage image={img} width={size} height={size} listening />
    </Group>
  );
}

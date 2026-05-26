import { useState } from "react";
import { Group, Image as KImage, Text } from "react-konva";
import useImage from "use-image";

interface Props {
  x: number;
  y: number;
  emoji: string;
  label: string;
  width?: number;
  height?: number;
  onTap: () => void;
}

export function InteractiveObject({
  x,
  y,
  emoji,
  label,
  width = 140,
  height = 140,
  onTap,
}: Props) {
  const [bouncing, setBouncing] = useState(false);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" rx="20" fill="#FFD180" stroke="#5C3D1E" stroke-width="4"/><text x="50%" y="65%" font-size="80" text-anchor="middle">${emoji}</text></svg>`;
  const dataUri = "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  const [bg] = useImage(dataUri);

  const tap = () => {
    setBouncing(true);
    setTimeout(() => setBouncing(false), 200);
    onTap();
  };

  return (
    <Group
      x={x}
      y={y}
      scaleX={bouncing ? 1.1 : 1}
      scaleY={bouncing ? 1.1 : 1}
      onClick={tap}
      onTap={tap}
    >
      {bg && <KImage image={bg} width={width} height={height} listening />}
      <Text
        text={label}
        y={height + 4}
        width={width}
        align="center"
        fontSize={18}
        fill="#5C3D1E"
        listening={false}
      />
    </Group>
  );
}

import { useEffect, useState } from "react";
import { Image as KImage, Layer, Stage } from "react-konva";
import useImage from "use-image";
import type { Screen } from "../../App";
import { BigButton } from "../../components/common/BigButton";
import { ROOM_HOME } from "../../lib/assets";
import { useCharactersStore } from "../../stores/charactersStore";
import { CharacterKonva } from "./CharacterKonva";
import { Bathtub } from "./objects/Bathtub";
import { Bed } from "./objects/Bed";
import { Fridge } from "./objects/Fridge";
import { Sofa } from "./objects/Sofa";
import { TV } from "./objects/TV";

interface Props {
  onNavigate: (s: Screen) => void;
}

export function RoomScene({ onNavigate }: Props) {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const characters = useCharactersStore((s) => s.characters);
  const setPosition = useCharactersStore((s) => s.setPosition);

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setSize({ width: w, height: h });
      // 회전/리사이즈로 캐릭터가 화면 밖에 갇히지 않게 클램프
      characters.forEach((c) => {
        const cx = Math.max(0, Math.min(w - 100, c.position.x));
        const cy = Math.max(0, Math.min(h - 200, c.position.y));
        if (cx !== c.position.x || cy !== c.position.y) {
          setPosition(c.id, cx, cy);
        }
      });
    };
    onResize(); // mount 시에도 클램프 적용
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [characters, setPosition]);

  const [bg] = useImage(ROOM_HOME);

  return (
    <div style={{ position: "fixed", inset: 0, background: "#FFF7E6" }}>
      <Stage width={size.width} height={size.height}>
        <Layer>
          {bg && (
            <KImage
              image={bg}
              width={size.width}
              height={size.height}
              listening={false}
            />
          )}
          <Sofa x={size.width * 0.05} y={size.height * 0.55} />
          <Bed x={size.width * 0.7} y={size.height * 0.55} />
          <Fridge x={size.width * 0.05} y={size.height * 0.2} />
          <TV x={size.width * 0.35} y={size.height * 0.2} />
          <Bathtub x={size.width * 0.78} y={size.height * 0.2} />
          {characters.map((c) => (
            <CharacterKonva
              key={c.id}
              characterId={c.id}
              maxX={size.width - 100}
              maxY={size.height - 200}
            />
          ))}
        </Layer>
      </Stage>
      <div style={{ position: "absolute", top: 16, left: 16 }}>
        <BigButton variant="ghost" onClick={() => onNavigate({ name: "picker" })}>
          ← 친구들
        </BigButton>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Image as KImage, Layer, Stage } from "react-konva";
import useImage from "use-image";
import type { Screen } from "../App";
import { BigButton } from "../components/common/BigButton";
import { SCENE_IDS, SCENES, type SceneId } from "../lib/assets";
import { useCharactersStore } from "../stores/charactersStore";
import { CharacterKonva } from "./home/CharacterKonva";
import { SceneObjectKonva } from "./SceneObjectKonva";

interface Props {
  sceneId: SceneId;
  onNavigate: (s: Screen) => void;
  onSceneChange: (s: SceneId) => void;
}

const CHAR_SIZE = 140;

export function SceneRoom({ sceneId, onNavigate, onSceneChange }: Props) {
  const scene = SCENES[sceneId];
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const characters = useCharactersStore((s) => s.characters);
  const setPosition = useCharactersStore((s) => s.setPosition);
  const [bg] = useImage(scene.background);

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setSize({ width: w, height: h });
      // Clamp characters into new viewport
      characters.forEach((c) => {
        const cx = Math.max(0, Math.min(w - CHAR_SIZE, c.position.x));
        const cy = Math.max(0, Math.min(h - CHAR_SIZE, c.position.y));
        if (cx !== c.position.x || cy !== c.position.y) {
          setPosition(c.id, cx, cy);
        }
      });
    };
    onResize();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [characters, setPosition]);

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
          {scene.objects.map((obj) => (
            <SceneObjectKonva
              key={obj.id}
              obj={obj}
              x={size.width * obj.position.xPct}
              y={size.height * obj.position.yPct}
            />
          ))}
          {characters.map((c) => (
            <CharacterKonva
              key={c.id}
              characterId={c.id}
              maxX={size.width - CHAR_SIZE}
              maxY={size.height - CHAR_SIZE}
            />
          ))}
        </Layer>
      </Stage>

      {/* Top bar: back + scene tabs */}
      <div
        style={{
          position: "absolute",
          top: 16,
          left: 16,
          right: 16,
          display: "flex",
          gap: 8,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <BigButton variant="ghost" onClick={() => onNavigate({ name: "picker" })}>
          ← 친구들
        </BigButton>
        <div style={{ flex: 1 }} />
        {SCENE_IDS.map((id) => (
          <BigButton
            key={id}
            variant={sceneId === id ? "primary" : "ghost"}
            silent={sceneId === id}
            onClick={() => onSceneChange(id)}
          >
            {SCENES[id].emoji} {SCENES[id].label}
          </BigButton>
        ))}
      </div>
    </div>
  );
}

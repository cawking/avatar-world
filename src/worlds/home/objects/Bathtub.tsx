import { SFX } from "../../../lib/assets";
import { playSfx, speak } from "../../../lib/audio";
import { InteractiveObject } from "./InteractiveObject";

export function Bathtub({ x, y }: { x: number; y: number }) {
  return (
    <InteractiveObject
      x={x}
      y={y}
      emoji="🛁"
      label="욕조"
      onTap={() => {
        playSfx(SFX.water);
        speak("따뜻한 물 첨벙첨벙");
      }}
    />
  );
}

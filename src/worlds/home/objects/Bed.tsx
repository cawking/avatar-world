import { SFX } from "../../../lib/assets";
import { playSfx, speak } from "../../../lib/audio";
import { InteractiveObject } from "./InteractiveObject";

export function Bed({ x, y }: { x: number; y: number }) {
  return (
    <InteractiveObject
      x={x}
      y={y}
      emoji="🛏️"
      label="이불"
      onTap={() => {
        playSfx(SFX.sleep);
        speak("잘 자요");
      }}
    />
  );
}

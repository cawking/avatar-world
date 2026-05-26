import { SFX } from "../../../lib/assets";
import { playSfx, speak } from "../../../lib/audio";
import { InteractiveObject } from "./InteractiveObject";

export function Sofa({ x, y }: { x: number; y: number }) {
  return (
    <InteractiveObject
      x={x}
      y={y}
      emoji="🛋️"
      label="소파"
      onTap={() => {
        playSfx(SFX.sit);
        speak("앉아서 쉴까요");
      }}
    />
  );
}

import { SFX } from "../../../lib/assets";
import { playSfx, speak } from "../../../lib/audio";
import { InteractiveObject } from "./InteractiveObject";

export function TV({ x, y }: { x: number; y: number }) {
  return (
    <InteractiveObject
      x={x}
      y={y}
      emoji="📺"
      label="티비"
      onTap={() => {
        playSfx(SFX.tv);
        speak("재밌는 만화 시작");
      }}
    />
  );
}

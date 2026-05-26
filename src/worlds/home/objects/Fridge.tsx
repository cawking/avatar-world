import { SFX } from "../../../lib/assets";
import { playSfx, speak } from "../../../lib/audio";
import { InteractiveObject } from "./InteractiveObject";

const FOODS = ["김치", "라면", "떡볶이", "밥", "김밥", "떡"];

export function Fridge({ x, y }: { x: number; y: number }) {
  return (
    <InteractiveObject
      x={x}
      y={y}
      emoji="🧊"
      label="냉장고"
      onTap={() => {
        const food = FOODS[Math.floor(Math.random() * FOODS.length)];
        playSfx(SFX.eat);
        speak(`${food} 맛있다`);
      }}
    />
  );
}

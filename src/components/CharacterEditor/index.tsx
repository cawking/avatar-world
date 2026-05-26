// STUB — final implementation in worktree feat/editor (Phase G)
import type { Screen } from "../../App";
import { BigButton } from "../common/BigButton";

interface Props {
  characterId: string;
  onNavigate: (s: Screen) => void;
}

export function CharacterEditor({ characterId, onNavigate }: Props) {
  return (
    <div style={{ padding: 24, color: "#5C3D1E" }}>
      <h1>캐릭터 에디터 (STUB)</h1>
      <p>characterId: {characterId}</p>
      <p>Phase G에서 채워집니다. feat/editor worktree에서 작업.</p>
      <BigButton onClick={() => onNavigate({ name: "room" })}>완성! (stub)</BigButton>
    </div>
  );
}

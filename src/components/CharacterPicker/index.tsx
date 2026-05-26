// STUB — final implementation in worktree feat/editor (Phase F+G)
import type { Screen } from "../../App";
import { BigButton } from "../common/BigButton";

interface Props {
  onNavigate: (s: Screen) => void;
}

export function CharacterPicker({ onNavigate }: Props) {
  return (
    <div style={{ padding: 24, color: "#5C3D1E" }}>
      <h1>우리 가족 (STUB)</h1>
      <p>Phase F+G에서 채워집니다. feat/editor worktree에서 작업.</p>
      <BigButton onClick={() => onNavigate({ name: "editor", characterId: "stub" })}>
        ＋ 새 친구 만들기 (stub)
      </BigButton>
    </div>
  );
}

// STUB — final implementation in worktree feat/room (Phase H)
import type { Screen } from "../../App";
import { BigButton } from "../../components/common/BigButton";

interface Props {
  onNavigate: (s: Screen) => void;
}

export function RoomScene({ onNavigate }: Props) {
  return (
    <div style={{ padding: 24, color: "#5C3D1E" }}>
      <h1>우리 집 (STUB)</h1>
      <p>Phase H에서 채워집니다. feat/room worktree에서 작업.</p>
      <BigButton variant="ghost" onClick={() => onNavigate({ name: "picker" })}>
        ← 친구들
      </BigButton>
    </div>
  );
}

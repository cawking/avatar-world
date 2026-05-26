import type { Screen } from "../../App";
import { speak } from "../../lib/audio";
import { useCharactersStore } from "../../stores/charactersStore";
import { BigButton } from "../common/BigButton";
import { CharacterCard } from "./CharacterCard";

interface Props {
  onNavigate: (s: Screen) => void;
}

export function CharacterPicker({ onNavigate }: Props) {
  const characters = useCharactersStore((s) => s.characters);
  const createCharacter = useCharactersStore((s) => s.createCharacter);
  const selectCharacter = useCharactersStore((s) => s.selectCharacter);

  const handleNew = () => {
    const id = createCharacter("새 친구");
    speak("새 친구를 만들어 볼까요");
    onNavigate({ name: "editor", characterId: id });
  };

  const handleTap = (id: string) => {
    selectCharacter(id);
    onNavigate({ name: "room" });
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 24,
        background: "#FFF7E6",
      }}
    >
      <h1 style={{ margin: 0, fontSize: 36, color: "#5C3D1E" }}>우리 가족</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: 16,
          flex: 1,
          overflowY: "auto",
        }}
      >
        {characters.map((c) => (
          <CharacterCard key={c.id} character={c} onTap={() => handleTap(c.id)} />
        ))}
        <BigButton onClick={handleNew} width="100%">
          ＋ 새 친구 만들기
        </BigButton>
      </div>
    </div>
  );
}

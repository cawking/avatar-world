import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CharacterEditor } from "../../src/components/CharacterEditor";
import { _setAudioFactory } from "../../src/lib/audio";
import { useCharactersStore } from "../../src/stores/charactersStore";
import { useUndoStore } from "../../src/stores/undoStore";

describe("CharacterEditor", () => {
  beforeEach(() => {
    useCharactersStore.setState({ characters: [], selectedId: null });
    useUndoStore.setState({ stack: [] });
    _setAudioFactory(
      () =>
        ({
          play: vi.fn().mockResolvedValue(undefined),
          volume: 0,
        }) as unknown as HTMLAudioElement,
    );
  });

  it("renders category tabs (머리/상의/하의/신발/한복)", () => {
    const id = useCharactersStore.getState().createCharacter("테스트");
    render(<CharacterEditor characterId={id} onNavigate={() => {}} />);
    expect(screen.getByText("머리")).toBeInTheDocument();
    expect(screen.getByText("한복")).toBeInTheDocument();
    expect(screen.getByText("완성!")).toBeInTheDocument();
    expect(screen.getByText(/되돌리기/)).toBeInTheDocument();
  });

  it("clicking 완성 navigates to room", () => {
    const id = useCharactersStore.getState().createCharacter("테스트");
    let nav = "";
    render(
      <CharacterEditor
        characterId={id}
        onNavigate={(s) => {
          nav = s.name;
        }}
      />,
    );
    fireEvent.click(screen.getByText("완성!"));
    expect(nav).toBe("room");
  });

  it("returns 'not found' for unknown characterId", () => {
    render(<CharacterEditor characterId="nonexistent" onNavigate={() => {}} />);
    expect(screen.getByText("친구를 찾을 수 없어요")).toBeInTheDocument();
  });

  it("undo pops from undoStore", () => {
    const id = useCharactersStore.getState().createCharacter("테스트");
    useUndoStore
      .getState()
      .push({ kind: "outfit", payload: { slot: "top", prev: null } });
    render(<CharacterEditor characterId={id} onNavigate={() => {}} />);
    expect(useUndoStore.getState().stack).toHaveLength(1);
    fireEvent.click(screen.getByText(/되돌리기/));
    expect(useUndoStore.getState().stack).toHaveLength(0);
  });
});

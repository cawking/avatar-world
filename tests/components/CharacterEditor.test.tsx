import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CharacterEditor } from "../../src/components/CharacterEditor";
import { _setAudioFactory } from "../../src/lib/audio";
import { useCharactersStore } from "../../src/stores/charactersStore";
import { useUndoStore } from "../../src/stores/undoStore";

// NOTE: CharacterEditor is still a STUB (Phase G work happens in feat/editor worktree).
// These tests cover only the stub surface area: render + navigation.
// Once the real editor lands, replace with the Phase L plan tests (category tabs, undo).
describe("CharacterEditor (stub)", () => {
  beforeEach(() => {
    useCharactersStore.setState({ characters: [], selectedId: null });
    useUndoStore.setState({ stack: [] });
    // BigButton in stub calls playSfx; supply a safe factory so it doesn't throw.
    _setAudioFactory(
      () =>
        ({
          play: vi.fn().mockResolvedValue(undefined),
          volume: 0,
        }) as unknown as HTMLAudioElement,
    );
  });

  it("renders the stub with characterId", () => {
    const id = useCharactersStore.getState().createCharacter("테스트");
    render(<CharacterEditor characterId={id} onNavigate={() => {}} />);
    expect(screen.getByText(new RegExp(id))).toBeInTheDocument();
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
    fireEvent.click(screen.getByText(/완성!/));
    expect(nav).toBe("room");
  });
});

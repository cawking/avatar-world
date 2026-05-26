import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { useCharactersStore } from "../../src/stores/charactersStore";

describe("character position clamping logic", () => {
  beforeEach(() => {
    useCharactersStore.setState({ characters: [], selectedId: null });
  });

  it("store accepts any position; clamping is consumer responsibility", () => {
    const id = useCharactersStore.getState().createCharacter("X");
    useCharactersStore.getState().setPosition(id, 9999, 9999);
    const c = useCharactersStore.getState().characters.find((x) => x.id === id);
    expect(c?.position).toEqual({ x: 9999, y: 9999 });
  });

  it("clamp helper produces in-bounds coords", () => {
    const clamp = (x: number, y: number, maxX: number, maxY: number) => ({
      x: Math.max(0, Math.min(maxX, x)),
      y: Math.max(0, Math.min(maxY, y)),
    });
    expect(clamp(9999, -50, 800, 600)).toEqual({ x: 800, y: 0 });
    expect(clamp(400, 300, 800, 600)).toEqual({ x: 400, y: 300 });
  });
});

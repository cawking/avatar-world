import { beforeEach, describe, expect, it } from "vitest";
import { useCharactersStore } from "../../src/stores/charactersStore";

describe("charactersStore", () => {
  beforeEach(() => {
    useCharactersStore.setState({ characters: [], selectedId: null });
  });

  it("creates a character with default values", () => {
    const id = useCharactersStore.getState().createCharacter("엄마");
    const ch = useCharactersStore.getState().characters.find((c) => c.id === id);
    expect(ch?.name).toBe("엄마");
    expect(ch?.baseId).toBe(1);
    expect(ch?.outfit).toEqual({
      hair: null,
      top: null,
      bottom: null,
      shoes: null,
      hanbok: null,
    });
    expect(ch?.hue).toBe(0);
  });

  it("updates outfit", () => {
    const id = useCharactersStore.getState().createCharacter("아이");
    useCharactersStore.getState().setOutfit(id, "top", "top-3");
    const ch = useCharactersStore.getState().characters.find((c) => c.id === id);
    expect(ch?.outfit.top).toBe("top-3");
  });

  it("deletes a character", () => {
    const id = useCharactersStore.getState().createCharacter("X");
    useCharactersStore.getState().deleteCharacter(id);
    expect(useCharactersStore.getState().characters).toHaveLength(0);
  });

  it("selects a character", () => {
    const id = useCharactersStore.getState().createCharacter("X");
    useCharactersStore.getState().selectCharacter(id);
    expect(useCharactersStore.getState().selectedId).toBe(id);
  });

  it("updates position", () => {
    const id = useCharactersStore.getState().createCharacter("X");
    useCharactersStore.getState().setPosition(id, 100, 200);
    const ch = useCharactersStore.getState().characters.find((c) => c.id === id);
    expect(ch?.position).toEqual({ x: 100, y: 200 });
  });
});

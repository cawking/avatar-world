import { beforeEach, describe, expect, it } from "vitest";
import { useUndoStore } from "../../src/stores/undoStore";

describe("undoStore", () => {
  beforeEach(() => useUndoStore.setState({ stack: [] }));

  it("pushes entries, drops oldest after 5", () => {
    for (let i = 0; i < 7; i++) {
      useUndoStore.getState().push({ kind: "test", payload: i });
    }
    const stack = useUndoStore.getState().stack;
    expect(stack).toHaveLength(5);
    expect(stack[0].payload).toBe(2);
    expect(stack[4].payload).toBe(6);
  });

  it("pops the latest entry", () => {
    useUndoStore.getState().push({ kind: "a", payload: 1 });
    useUndoStore.getState().push({ kind: "b", payload: 2 });
    const popped = useUndoStore.getState().pop();
    expect(popped?.payload).toBe(2);
    expect(useUndoStore.getState().stack).toHaveLength(1);
  });

  it("returns null on pop when empty", () => {
    expect(useUndoStore.getState().pop()).toBeNull();
  });
});

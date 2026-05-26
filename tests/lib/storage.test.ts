import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { db, deleteValue, getValue, putValue } from "../../src/lib/storage";

describe("storage", () => {
  beforeEach(async () => {
    const d = await db();
    await d.clear("kv");
  });

  it("stores and retrieves a value", async () => {
    await putValue("hello", { x: 1 });
    const got = await getValue<{ x: number }>("hello");
    expect(got).toEqual({ x: 1 });
  });

  it("returns undefined for missing key", async () => {
    expect(await getValue("missing")).toBeUndefined();
  });

  it("deletes a value", async () => {
    await putValue("k", 42);
    await deleteValue("k");
    expect(await getValue("k")).toBeUndefined();
  });
});

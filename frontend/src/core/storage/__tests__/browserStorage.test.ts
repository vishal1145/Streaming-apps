import { readStored, removeStored, writeStored } from "../browserStorage";

describe("browserStorage", () => {
  it("writes, reads and removes a value", () => {
    writeStored("kissa:test", "42");
    expect(readStored("kissa:test")).toBe("42");

    removeStored("kissa:test");
    expect(readStored("kissa:test")).toBeNull();
  });

  it("returns nothing instead of throwing when storage is blocked", () => {
    const blocked = jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });

    expect(readStored("kissa:test")).toBeNull();
    blocked.mockRestore();
  });
});

import { describe, expect, it } from "vitest";
import { moveItem } from "../moveItem";

describe("moveItem", () => {
  it("swaps an item with its neighbour", () => {
    expect(moveItem(["first", "second", "third"], 1, -1)).toEqual(["second", "first", "third"]);
  });

  it("leaves the order alone at either end", () => {
    expect(moveItem(["first", "second"], 0, -1)).toEqual(["first", "second"]);
    expect(moveItem(["first", "second"], 1, 1)).toEqual(["first", "second"]);
  });
});

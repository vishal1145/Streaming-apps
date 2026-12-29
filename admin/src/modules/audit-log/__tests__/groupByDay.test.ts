import { describe, expect, it } from "vitest";
import { groupByDay } from "../lib/groupByDay";

const NOW = new Date(2026, 5, 10, 12).getTime();

function entryAt(id: string, day: number) {
  return { id, adminName: "Asha", action: "edited", subject: "Salt Road", at: new Date(2026, 5, day, 9).toISOString() };
}

describe("groupByDay", () => {
  it("names today and yesterday, and dates anything older", () => {
    const days = groupByDay([entryAt("1", 10), entryAt("2", 10), entryAt("3", 9), entryAt("4", 2)], NOW);

    expect(days.map((day) => day.entries.length)).toEqual([2, 1, 1]);
    expect(days.slice(0, 2).map((day) => day.name)).toEqual(["Today", "Yesterday"]);
    expect(days[2]?.name).toContain("2");
  });
});

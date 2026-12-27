import { describe, expect, it } from "vitest";
import { formatBytes, formatClock, formatCount, formatDateTime, formatDuration } from "../formatters";

describe("formatters", () => {
  it("writes a file size the way people say it", () => {
    expect(formatBytes(0)).toBe("0 B");
    expect(formatBytes(900)).toBe("900 B");
    expect(formatBytes(1_500_000)).toBe("1.4 MB");
    expect(formatBytes(1.42 * 1024 ** 4)).toBe("1.4 TB");
  });

  it("writes a running time in hours and minutes", () => {
    expect(formatDuration(6720)).toBe("1 h 52 min");
    expect(formatDuration(840)).toBe("14 min");
    expect(formatDuration(45)).toBe("45 s");
  });

  it("writes a timecode", () => {
    expect(formatClock(724)).toBe("12:04");
    expect(formatClock(6724)).toBe("1:52:04");
  });

  it("shortens a large count", () => {
    expect(formatCount(9640)).toBe("9.6K");
  });

  it("shows nothing for a date it cannot read", () => {
    expect(formatDateTime("not a date")).toBe("");
    expect(formatDateTime("2026-12-27T09:30:00Z")).toContain("2026");
  });
});

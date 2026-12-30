import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { errorReporter } from "../errorReporter";

const _AFTER_THE_WINDOW_MS = 31_000;

describe("errorReporter", () => {
  let written: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.useFakeTimers();
    written = vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.useRealTimers();
    written.mockRestore();
  });

  it("reports a repeating error once, whatever numbers it carries", () => {
    errorReporter.capture(new Error("Chunk 12 failed"), null, "player");
    errorReporter.capture(new Error("Chunk 13 failed"), null, "player");

    expect(written).toHaveBeenCalledTimes(1);
  });

  it("reports it again once the quiet window has passed", () => {
    errorReporter.capture(new Error("Slow shelf"), null, "home");
    vi.advanceTimersByTime(_AFTER_THE_WINDOW_MS);
    errorReporter.capture(new Error("Slow shelf"), null, "home");

    expect(written).toHaveBeenCalledTimes(2);
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getStatus, reportServerResponded, reportSuspiciousFailure, subscribeToConnectivity } from "../index";

const _BACKEND_HEALTH = "/health";
const _LONG_ENOUGH_TO_RETRY_MS = 3000;

let isBackendUp = false;
let isInternetUp = true;

async function settle(): Promise<void> {
  await vi.advanceTimersByTimeAsync(0);
}

describe("connectivity", () => {
  let stopWatching: () => void;

  beforeEach(() => {
    vi.useFakeTimers();
    isBackendUp = false;
    isInternetUp = true;
    globalThis.fetch = vi.fn(async (address: string) => {
      const isUp = address.endsWith(_BACKEND_HEALTH) ? isBackendUp : isInternetUp;
      if (!isUp) throw new TypeError("Failed to fetch");
      return { ok: true } as Response;
    }) as unknown as typeof fetch;
    AbortSignal.timeout ??= () => new AbortController().signal;
    stopWatching = subscribeToConnectivity(() => undefined);
    reportServerResponded();
    vi.advanceTimersByTime(1);
  });

  afterEach(() => {
    stopWatching();
    vi.useRealTimers();
  });

  it("follows the browser going offline and coming back", () => {
    window.dispatchEvent(new Event("offline"));
    expect(getStatus()).toBe("offline");
    window.dispatchEvent(new Event("online"));
    expect(getStatus()).toBe("online");
  });

  it("needs two failed requests before it calls the server down", async () => {
    reportSuspiciousFailure();
    await settle();
    expect(getStatus()).toBe("online");

    reportSuspiciousFailure();
    await settle();
    expect(getStatus()).toBe("serverDown");
  });

  it("blames the viewer's own internet when nothing answers", async () => {
    isInternetUp = false;
    reportSuspiciousFailure();
    reportSuspiciousFailure();
    await settle();

    expect(getStatus()).toBe("offline");
  });

  it("recovers by itself once the server answers", async () => {
    reportSuspiciousFailure();
    reportSuspiciousFailure();
    await settle();
    isBackendUp = true;
    await vi.advanceTimersByTimeAsync(_LONG_ENOUGH_TO_RETRY_MS);

    expect(getStatus()).toBe("online");
  });
});

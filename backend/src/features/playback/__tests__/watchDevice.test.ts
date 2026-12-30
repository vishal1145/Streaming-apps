import { describe, expect, it } from "vitest";
import { readWatchDevice } from "../watchDevice";

describe("readWatchDevice", () => {
  it.each([
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148", "PHONE"],
    ["Mozilla/5.0 (Linux; Android 15; Pixel 9) Chrome/130 Mobile Safari/537.36", "PHONE"],
    ["Mozilla/5.0 (Linux; Android 15; SM-X710) Chrome/130 Safari/537.36", "TABLET"],
    ["Mozilla/5.0 (SMART-TV; Linux; Tizen 8.0)", "TV"],
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130", "COMPUTER"],
    [undefined, "COMPUTER"],
  ])("reads %s as %s", (userAgent, device) => {
    expect(readWatchDevice(userAgent)).toBe(device);
  });
});

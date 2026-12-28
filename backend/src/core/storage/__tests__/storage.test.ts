import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { env } from "@/core/config";
import { resolveInside } from "../resolveInside";
import { isLinkSignatureValid, signLink } from "../signedLink";

const SIGNING_KEY = env.SESSION_SECRET;
const PATH = "/media/video-1/720p/segment-4.ts";
const NOW = new Date("2026-01-01T00:00:00Z");
const IN_ONE_HOUR = new Date("2026-01-01T01:00:00Z");

describe("resolveInside", () => {
  it("returns a path inside the folder", () => {
    expect(resolveInside("/srv/media", "video-1", "master.m3u8")).toBe(resolve("/srv/media/video-1/master.m3u8"));
  });

  it("refuses a path that climbs out of the folder", () => {
    expect(() => resolveInside("/srv/media", "..", "secrets.env")).toThrow("not allowed");
    expect(() => resolveInside("/srv/media", "video-1/../../etc/passwd")).toThrow("not allowed");
    expect(() => resolveInside("/srv/media", "/etc/passwd")).toThrow("not allowed");
  });

  it("refuses a neighbour folder that only shares the name's start", () => {
    expect(() => resolveInside("/srv/media", "../media-private/file")).toThrow("not allowed");
  });
});

describe("signed links", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"], now: NOW });
  });

  afterEach(() => {
    vi.useRealTimers();
    env.SESSION_SECRET = SIGNING_KEY;
  });

  it("accepts its own signature until it expires", () => {
    const signature = signLink(PATH, IN_ONE_HOUR);

    expect(isLinkSignatureValid(PATH, signature)).toBe(true);
    vi.setSystemTime(new Date("2026-01-01T01:00:01Z"));
    expect(isLinkSignatureValid(PATH, signature)).toBe(false);
  });

  it("refuses a signature moved to another file or made with another key", () => {
    const signature = signLink(PATH, IN_ONE_HOUR);

    expect(isLinkSignatureValid("/media/video-2/master.m3u8", signature)).toBe(false);
    env.SESSION_SECRET = "another-key";
    expect(isLinkSignatureValid(PATH, signature)).toBe(false);
  });

  it("refuses a signature whose expiry was pushed later", () => {
    const [, linkHash] = signLink(PATH, IN_ONE_HOUR).split(".");

    expect(isLinkSignatureValid(PATH, `9999999999.${linkHash}`)).toBe(false);
    expect(isLinkSignatureValid(PATH, "not-a-signature")).toBe(false);
  });
});

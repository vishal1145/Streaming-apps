import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { resolveInside } from "../resolveInside";
import { isLinkSignatureValid, signLink } from "../signedLink";

const SIGNING_KEY = "a-signing-key-used-only-in-this-test";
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
  it("accepts its own signature until it expires", () => {
    const signature = signLink(PATH, IN_ONE_HOUR, SIGNING_KEY);

    expect(isLinkSignatureValid(PATH, signature, SIGNING_KEY, NOW)).toBe(true);
    expect(isLinkSignatureValid(PATH, signature, SIGNING_KEY, new Date("2026-01-01T01:00:01Z"))).toBe(false);
  });

  it("refuses a signature moved to another file or made with another key", () => {
    const signature = signLink(PATH, IN_ONE_HOUR, SIGNING_KEY);

    expect(isLinkSignatureValid("/media/video-2/master.m3u8", signature, SIGNING_KEY, NOW)).toBe(false);
    expect(isLinkSignatureValid(PATH, signature, "another-key", NOW)).toBe(false);
  });

  it("refuses a signature whose expiry was pushed later", () => {
    const [, linkHash] = signLink(PATH, IN_ONE_HOUR, SIGNING_KEY).split(".");

    expect(isLinkSignatureValid(PATH, `9999999999.${linkHash}`, SIGNING_KEY, NOW)).toBe(false);
    expect(isLinkSignatureValid(PATH, "not-a-signature", SIGNING_KEY, NOW)).toBe(false);
  });
});

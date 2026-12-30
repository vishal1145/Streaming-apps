import { readSafeNextPath } from "../readSafeNextPath";

describe("readSafeNextPath", () => {
  it("keeps a path on our own site", () => {
    expect(readSafeNextPath("/my-list")).toBe("/my-list");
    expect(readSafeNextPath("/title/tea-hill?from=home")).toBe("/title/tea-hill?from=home");
  });

  it("falls back to home for anything that could leave the site", () => {
    expect(readSafeNextPath(undefined)).toBe("/");
    expect(readSafeNextPath("https://evil.example/steal")).toBe("/");
    expect(readSafeNextPath("//evil.example")).toBe("/");
    expect(readSafeNextPath("/\\evil.example")).toBe("/");
    expect(readSafeNextPath("/\t/evil.example")).toBe("/");
    expect(readSafeNextPath("javascript:alert(1)")).toBe("/");
    expect(readSafeNextPath("my-list")).toBe("/");
  });
});

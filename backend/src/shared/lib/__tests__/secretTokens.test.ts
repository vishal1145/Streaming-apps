import { describe, expect, it } from "vitest";
import { createSecretToken, createSignInCode, hashSecret, matchesSecretHash } from "../secretTokens";

const SIGNING_KEY = "a-signing-key-used-only-in-this-test";

describe("secret tokens", () => {
  it("creates a different token every time", () => {
    expect(createSecretToken()).not.toBe(createSecretToken());
  });

  it("creates a sign-in code of six digits", () => {
    expect(createSignInCode()).toMatch(/^\d{6}$/u);
  });

  it("matches a secret only against its own hash", () => {
    const token = createSecretToken();
    const storedHash = hashSecret(token, SIGNING_KEY);

    expect(matchesSecretHash(token, storedHash, SIGNING_KEY)).toBe(true);
    expect(matchesSecretHash(createSecretToken(), storedHash, SIGNING_KEY)).toBe(false);
    expect(matchesSecretHash(token, storedHash, "another-signing-key")).toBe(false);
  });

  it("never stores the secret itself", () => {
    expect(hashSecret("123456", SIGNING_KEY)).not.toContain("123456");
  });
});

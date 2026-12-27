import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

const _TOKEN_BYTES = 32;
const _SIGN_IN_CODE_DIGITS = 6;

export function createSecretToken(): string {
  return randomBytes(_TOKEN_BYTES).toString("base64url");
}

export function createSignInCode(): string {
  return randomInt(0, 10 ** _SIGN_IN_CODE_DIGITS)
    .toString()
    .padStart(_SIGN_IN_CODE_DIGITS, "0");
}

export function hashSecret(secret: string, signingKey: string): string {
  return createHmac("sha256", signingKey).update(secret).digest("hex");
}

export function matchesSecretHash(secret: string, expectedHash: string, signingKey: string): boolean {
  const actualHash = Buffer.from(hashSecret(secret, signingKey));
  const storedHash = Buffer.from(expectedHash);
  return actualHash.length === storedHash.length && timingSafeEqual(actualHash, storedHash);
}

export function codeChallengeOf(codeVerifier: string): string {
  return createHash("sha256").update(codeVerifier).digest("base64url");
}

export function isSameSecret(given: string, expected: string): boolean {
  const givenBytes = Buffer.from(given);
  const expectedBytes = Buffer.from(expected);
  return givenBytes.length === expectedBytes.length && timingSafeEqual(givenBytes, expectedBytes);
}

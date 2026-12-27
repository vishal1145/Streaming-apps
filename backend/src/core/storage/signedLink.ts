import { hasExpired, hashSecret, matchesSecretHash } from "@/shared/lib";

const _MS_PER_SECOND = 1000;
const _SIGNATURE_PARTS = 2;

function _signedText(path: string, expiresAtSeconds: number): string {
  return `${path}\n${expiresAtSeconds}`;
}

export function signLink(path: string, expiresAt: Date, signingKey: string): string {
  const expiresAtSeconds = Math.floor(expiresAt.getTime() / _MS_PER_SECOND);
  return `${expiresAtSeconds}.${hashSecret(_signedText(path, expiresAtSeconds), signingKey)}`;
}

export function isLinkSignatureValid(
  path: string,
  signature: string,
  signingKey: string,
  now: Date = new Date(),
): boolean {
  const parts = signature.split(".");
  const [expiryText, linkHash] = parts;
  if (parts.length !== _SIGNATURE_PARTS || expiryText === undefined || linkHash === undefined) return false;
  const expiresAtSeconds = Number(expiryText);
  if (!Number.isSafeInteger(expiresAtSeconds) || hasExpired(new Date(expiresAtSeconds * _MS_PER_SECOND), now))
    return false;
  return matchesSecretHash(_signedText(path, expiresAtSeconds), linkHash, signingKey);
}

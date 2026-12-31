import { createHmac } from "node:crypto";
import { env } from "@/core/config";
import { hasExpired, isSameSecret } from "@/shared/lib";

const _MS_PER_SECOND = 1000;
const _SIGNATURE_PARTS = 2;
const _HASH_LETTERS = 22;

function _linkHash(path: string, expiresAtSeconds: number): string {
  return createHmac("sha256", env.SESSION_SECRET)
    .update(`${path}\n${expiresAtSeconds}`)
    .digest("base64url")
    .slice(0, _HASH_LETTERS);
}

export function signLink(path: string, expiresAt: Date): string {
  const expiresAtSeconds = Math.floor(expiresAt.getTime() / _MS_PER_SECOND);
  return `${expiresAtSeconds}.${_linkHash(path, expiresAtSeconds)}`;
}

export function isLinkSignatureValid(path: string, signature: string): boolean {
  const parts = signature.split(".");
  const [expiryText, linkHash] = parts;
  if (parts.length !== _SIGNATURE_PARTS || expiryText === undefined || linkHash === undefined) return false;
  const expiresAtSeconds = Number(expiryText);
  if (!Number.isSafeInteger(expiresAtSeconds) || hasExpired(new Date(expiresAtSeconds * _MS_PER_SECOND))) return false;
  return isSameSecret(linkHash, _linkHash(path, expiresAtSeconds));
}

import type { FastifyReply, FastifyRequest } from "fastify";
import { env } from "@/core/config";
import { daysInSeconds } from "@/shared/lib";

export const SESSION_COOKIE = "kissa_session";

const _COOKIE_RULES = {
  httpOnly: true,
  sameSite: "lax",
  secure: env.NODE_ENV === "production",
  path: "/",
  signed: true,
} as const;

export function setSessionCookie(reply: FastifyReply, sessionToken: string): void {
  reply.setCookie(SESSION_COOKIE, sessionToken, { ..._COOKIE_RULES, maxAge: daysInSeconds(env.SESSION_DAYS) });
}

export function clearSessionCookie(reply: FastifyReply): void {
  reply.clearCookie(SESSION_COOKIE, _COOKIE_RULES);
}

export function readSessionToken(request: FastifyRequest): string | null {
  const signedCookie = request.cookies[SESSION_COOKIE];
  if (signedCookie === undefined) return null;
  const cookie = request.unsignCookie(signedCookie);
  return cookie.valid ? cookie.value : null;
}

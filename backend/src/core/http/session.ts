import type { FastifyReply, FastifyRequest } from "fastify";
import type { Env } from "@/core/config";
import { daysInSeconds } from "@/shared/lib";
import type { SessionResolver } from "./interfaces/SessionResolver";
import type { ApiServer } from "./types/server";

export const SESSION_COOKIE = "kissa_session";

function _cookieRules(env: Env) {
  return { httpOnly: true, sameSite: "lax" as const, secure: env.NODE_ENV === "production", path: "/", signed: true };
}

export function setSessionCookie(reply: FastifyReply, sessionToken: string, env: Env): void {
  reply.setCookie(SESSION_COOKIE, sessionToken, { ..._cookieRules(env), maxAge: daysInSeconds(env.SESSION_DAYS) });
}

export function clearSessionCookie(reply: FastifyReply, env: Env): void {
  reply.clearCookie(SESSION_COOKIE, _cookieRules(env));
}

export function readSessionToken(request: FastifyRequest): string | null {
  const signedCookie = request.cookies[SESSION_COOKIE];
  if (signedCookie === undefined) return null;
  const cookie = request.unsignCookie(signedCookie);
  return cookie.valid ? cookie.value : null;
}

export function registerSession(server: ApiServer, resolveSession: SessionResolver | undefined): void {
  server.decorateRequest("session", null);
  if (resolveSession === undefined) return;

  server.addHook("onRequest", async function identifyCaller(request) {
    const sessionToken = readSessionToken(request);
    request.session = sessionToken === null ? null : await resolveSession(sessionToken);
  });
}

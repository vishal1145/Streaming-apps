import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import type { Env } from "@/core/config";
import { clearSessionCookie, readSessionToken, setSessionCookie, SIGN_IN_RATE_LIMIT } from "@/core/http";
import {
  REQUEST_CODE_BODY_SCHEMA,
  SESSION_REPLY_SCHEMA,
  SIGN_IN_OPTIONS_REPLY_SCHEMA,
  SIGNED_IN_REPLY_SCHEMA,
  VERIFY_CODE_BODY_SCHEMA,
} from "./authSchemas";
import type { AuthService } from "./interfaces/AuthService";

const _NO_CONTENT = 204;
const _GUARDED_AGAINST_GUESSING = { rateLimit: SIGN_IN_RATE_LIMIT };

export const AUTH_PATHS = {
  session: "/auth/session",
  signOut: "/auth/sign-out",
  options: "/auth/options",
  requestCode: "/auth/email/request-code",
  verifyCode: "/auth/email/verify-code",
  googleStart: "/auth/google/start",
};

export function createAuthRoutes(authService: AuthService, env: Env): FastifyPluginAsyncZod {
  return async function authRoutes(server) {
    server.get(
      AUTH_PATHS.options,
      { schema: { response: { 200: SIGN_IN_OPTIONS_REPLY_SCHEMA } } },
      async function listSignInOptions() {
        return { googleSignIn: authService.offersGoogleSignIn };
      },
    );

    server.post(
      AUTH_PATHS.requestCode,
      { config: _GUARDED_AGAINST_GUESSING, schema: { body: REQUEST_CODE_BODY_SCHEMA } },
      async function sendSignInCode(request, reply) {
        await authService.requestSignInCode(request.body.email);
        return reply.status(_NO_CONTENT).send();
      },
    );

    server.post(
      AUTH_PATHS.verifyCode,
      {
        config: _GUARDED_AGAINST_GUESSING,
        schema: { body: VERIFY_CODE_BODY_SCHEMA, response: { 200: SIGNED_IN_REPLY_SCHEMA } },
      },
      async function signInWithCode(request, reply) {
        const { user, sessionToken } = await authService.verifySignInCode(request.body.email, request.body.code);
        setSessionCookie(reply, sessionToken, env);
        return { user };
      },
    );

    server.get(
      AUTH_PATHS.session,
      { schema: { response: { 200: SESSION_REPLY_SCHEMA } } },
      async function readCurrentSession(request) {
        const sessionToken = readSessionToken(request);
        return { user: sessionToken === null ? null : await authService.readSessionUser(sessionToken) };
      },
    );

    server.post(AUTH_PATHS.signOut, async function endSession(request, reply) {
      const sessionToken = readSessionToken(request);
      if (sessionToken !== null) await authService.signOut(sessionToken);
      clearSessionCookie(reply, env);
      return reply.status(_NO_CONTENT).send();
    });
  };
}

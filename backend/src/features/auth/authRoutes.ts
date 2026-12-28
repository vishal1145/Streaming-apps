import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { clearSessionCookie, readSessionToken, setSessionCookie, SIGN_IN_RATE_LIMIT } from "@/core/http";
import { isGoogleSetUp } from "./authGoogle";
import {
  REQUEST_CODE_BODY_SCHEMA,
  SESSION_REPLY_SCHEMA,
  SIGN_IN_OPTIONS_REPLY_SCHEMA,
  SIGNED_IN_REPLY_SCHEMA,
  VERIFY_CODE_BODY_SCHEMA,
} from "./authSchemas";
import * as authService from "./authService";

const _NO_CONTENT = 204;
const _GUARDED_AGAINST_GUESSING = { rateLimit: SIGN_IN_RATE_LIMIT };

export const authRoutes: FastifyPluginAsyncZod = async function authRoutes(server) {
  server.get(
    "/auth/options",
    { schema: { response: { 200: SIGN_IN_OPTIONS_REPLY_SCHEMA } } },
    async function listSignInOptions() {
      return { googleSignIn: isGoogleSetUp() };
    },
  );

  server.post(
    "/auth/email/request-code",
    { config: _GUARDED_AGAINST_GUESSING, schema: { body: REQUEST_CODE_BODY_SCHEMA } },
    async function sendSignInCode(request, reply) {
      await authService.requestSignInCode(request.body.email);
      return reply.status(_NO_CONTENT).send();
    },
  );

  server.post(
    "/auth/email/verify-code",
    {
      config: _GUARDED_AGAINST_GUESSING,
      schema: { body: VERIFY_CODE_BODY_SCHEMA, response: { 200: SIGNED_IN_REPLY_SCHEMA } },
    },
    async function signInWithCode(request, reply) {
      const { user, sessionToken } = await authService.verifySignInCode(request.body.email, request.body.code);
      setSessionCookie(reply, sessionToken);
      return { user };
    },
  );

  server.get(
    "/auth/session",
    { schema: { response: { 200: SESSION_REPLY_SCHEMA } } },
    async function readCurrentSession(request) {
      const sessionToken = readSessionToken(request);
      return { user: sessionToken === null ? null : await authService.readSessionUser(sessionToken) };
    },
  );

  server.post("/auth/sign-out", async function endSession(request, reply) {
    const sessionToken = readSessionToken(request);
    if (sessionToken !== null) await authService.signOut(sessionToken);
    clearSessionCookie(reply);
    return reply.status(_NO_CONTENT).send();
  });
};

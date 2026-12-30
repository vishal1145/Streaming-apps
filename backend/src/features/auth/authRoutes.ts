import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import {
  clearSessionCookie,
  dataReply,
  NOTHING_REPLY,
  readSessionToken,
  sendData,
  sendNothing,
  setSessionCookie,
  SIGN_IN_RATE_LIMIT,
} from "@/core/http";
import { readSettings } from "@/features/settings";
import { isGoogleSetUp } from "./authGoogle";
import { REQUEST_CODE_BODY_SCHEMA, SIGN_IN_OPTIONS_SCHEMA, USER_SCHEMA, VERIFY_CODE_BODY_SCHEMA } from "./authSchemas";
import * as authService from "./authService";

const _GUARDED_AGAINST_GUESSING = { rateLimit: SIGN_IN_RATE_LIMIT };

export const authRoutes: FastifyPluginAsyncZod = async function authRoutes(server) {
  server.get(
    "/auth/options",
    { schema: { response: dataReply(SIGN_IN_OPTIONS_SCHEMA) } },
    async function listSignInOptions(_request, reply) {
      const { offersGoogleSignIn, offersEmailSignIn } = await readSettings();
      return sendData(reply, {
        googleSignIn: offersGoogleSignIn && isGoogleSetUp(),
        emailSignIn: offersEmailSignIn,
      });
    },
  );

  server.post(
    "/auth/email/request-code",
    { config: _GUARDED_AGAINST_GUESSING, schema: { response: NOTHING_REPLY, body: REQUEST_CODE_BODY_SCHEMA } },
    async function sendSignInCode(request, reply) {
      await authService.requestSignInCode(request.body.email);
      sendNothing(reply);
    },
  );

  server.post(
    "/auth/email/verify-code",
    {
      config: _GUARDED_AGAINST_GUESSING,
      schema: { body: VERIFY_CODE_BODY_SCHEMA, response: dataReply(USER_SCHEMA) },
    },
    async function signInWithCode(request, reply) {
      const { user, sessionToken } = await authService.verifySignInCode(request.body.email, request.body.code);
      setSessionCookie(reply, sessionToken);
      return sendData(reply, user);
    },
  );

  server.get(
    "/auth/session",
    { schema: { response: dataReply(USER_SCHEMA.nullable()) } },
    async function readCurrentSession(request, reply) {
      const sessionToken = readSessionToken(request);
      return sendData(reply, sessionToken === null ? null : await authService.readCurrentUser(sessionToken));
    },
  );

  server.post("/auth/sign-out", { schema: { response: NOTHING_REPLY } }, async function endSession(request, reply) {
    const sessionToken = readSessionToken(request);
    if (sessionToken !== null) await authService.signOut(sessionToken);
    clearSessionCookie(reply);
    sendNothing(reply);
  });
};

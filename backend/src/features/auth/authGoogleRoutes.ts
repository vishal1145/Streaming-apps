import type { FastifyReply, FastifyRequest } from "fastify";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import type { Env } from "@/core/config";
import { describeError } from "@/core/error-handling";
import { setSessionCookie, SIGN_IN_RATE_LIMIT } from "@/core/http";
import { isSameSecret } from "@/shared/lib";
import { googleSignInFailed } from "./authErrors";
import { GOOGLE_CALLBACK_PATH } from "./authGoogle";
import { AUTH_PATHS } from "./authRoutes";
import { GOOGLE_CALLBACK_QUERY_SCHEMA, GOOGLE_START_QUERY_SCHEMA, GOOGLE_TICKET_SCHEMA } from "./authSchemas";
import type { AuthService } from "./interfaces/AuthService";
import type { GoogleSignInTicket, SignInDestination } from "./types/auth";

const _TICKET_COOKIE = "kissa_google";
const _TICKET_WORKS_FOR_SECONDS = 600;
const _GOOGLE_ROUTES_PATH = "/auth/google";
const _SIGN_IN_PAGE = "/sign-in";
const _GUARDED_AGAINST_GUESSING = { rateLimit: SIGN_IN_RATE_LIMIT };

function _ticketCookieRules(env: Env) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: env.NODE_ENV === "production",
    path: _GOOGLE_ROUTES_PATH,
    signed: true,
  };
}

function _readTicket(request: FastifyRequest): GoogleSignInTicket | null {
  const signedCookie = request.cookies[_TICKET_COOKIE];
  if (signedCookie === undefined) return null;
  const cookie = request.unsignCookie(signedCookie);
  if (!cookie.valid) return null;
  try {
    const ticket = GOOGLE_TICKET_SCHEMA.safeParse(JSON.parse(cookie.value));
    return ticket.success ? ticket.data : null;
  } catch {
    return null;
  }
}

function _siteOf(destination: SignInDestination, env: Env): string {
  return destination === "admin" ? env.ADMIN_ORIGIN : env.WEB_ORIGIN;
}

function _sendBackWithProblem(reply: FastifyReply, site: string, error: unknown) {
  const signInPage = new URL(_SIGN_IN_PAGE, site);
  signInPage.searchParams.set("problem", describeError(error).code);
  return reply.redirect(signInPage.toString());
}

export function createAuthGoogleRoutes(authService: AuthService, env: Env): FastifyPluginAsyncZod {
  return async function authGoogleRoutes(server) {
    server.get(
      AUTH_PATHS.googleStart,
      { config: _GUARDED_AGAINST_GUESSING, schema: { querystring: GOOGLE_START_QUERY_SCHEMA } },
      async function sendToGoogle(request, reply) {
        const { consentUrl, state, codeVerifier } = authService.startGoogleSignIn();
        const ticket: GoogleSignInTicket = { state, codeVerifier, destination: request.query.destination };
        reply.setCookie(_TICKET_COOKIE, JSON.stringify(ticket), {
          ..._ticketCookieRules(env),
          maxAge: _TICKET_WORKS_FOR_SECONDS,
        });
        return reply.redirect(consentUrl);
      },
    );

    server.get(
      GOOGLE_CALLBACK_PATH,
      { config: _GUARDED_AGAINST_GUESSING, schema: { querystring: GOOGLE_CALLBACK_QUERY_SCHEMA } },
      async function returnFromGoogle(request, reply) {
        const ticket = _readTicket(request);
        const site = _siteOf(ticket?.destination ?? "web", env);
        const { code, state } = request.query;
        reply.clearCookie(_TICKET_COOKIE, _ticketCookieRules(env));

        const isOurOwnRequest = ticket !== null && state !== undefined && isSameSecret(state, ticket.state);
        if (!isOurOwnRequest || code === undefined) return _sendBackWithProblem(reply, site, googleSignInFailed());

        try {
          const { sessionToken } = await authService.finishGoogleSignIn(code, ticket.codeVerifier);
          setSessionCookie(reply, sessionToken, env);
          return await reply.redirect(site);
        } catch (error) {
          request.log.warn(error, "Google sign-in did not complete.");
          return _sendBackWithProblem(reply, site, error);
        }
      },
    );
  };
}

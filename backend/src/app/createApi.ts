import type { Env } from "@/core/config";
import { createDatabase } from "@/core/database";
import { buildServer } from "@/core/http";
import { createLogger } from "@/core/logging";
import { createMailer } from "@/core/mail";
import {
  createAuthGoogleRoutes,
  createAuthRepository,
  createAuthRoutes,
  createAuthService,
  createGoogleIdentity,
} from "@/features/auth";
import type { ApiParts } from "./types/api";

function _realParts(env: Env): ApiParts {
  const database = createDatabase(env);

  return {
    authRepository: createAuthRepository(database),
    mailer: createMailer(env, createLogger(env)),
    googleIdentity: createGoogleIdentity(env),
    release: () => database.$disconnect(),
  };
}

export async function createApi(env: Env, parts: ApiParts = _realParts(env)) {
  const authService = createAuthService({
    env,
    repository: parts.authRepository,
    mailer: parts.mailer,
    googleIdentity: parts.googleIdentity,
    readClock: parts.readClock,
  });
  const server = await buildServer(env, { resolveSession: authService.resolveSession });

  await server.register(createAuthRoutes(authService, env));
  await server.register(createAuthGoogleRoutes(authService, env));
  server.addHook("onClose", parts.release);

  return server;
}

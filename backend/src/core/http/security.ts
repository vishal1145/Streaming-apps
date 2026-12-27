import fastifyCookie from "@fastify/cookie";
import fastifyCors from "@fastify/cors";
import fastifyHelmet from "@fastify/helmet";
import fastifyRateLimit from "@fastify/rate-limit";
import type { Env } from "@/core/config";
import { requestFromUnknownSite } from "@/core/error-handling";
import type { ApiServer } from "./types/server";

const _READ_ONLY_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
const _ALLOWED_METHODS = ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"];

export const EVERYDAY_RATE_LIMIT = { max: 300, timeWindow: "1 minute" };

export const SIGN_IN_RATE_LIMIT = { max: 10, timeWindow: "10 minutes" };

export async function registerSecurity(server: ApiServer, env: Env): Promise<void> {
  const trustedOrigins = [env.WEB_ORIGIN, env.ADMIN_ORIGIN];

  await server.register(fastifyHelmet, { crossOriginResourcePolicy: { policy: "cross-origin" } });
  await server.register(fastifyCors, { origin: trustedOrigins, credentials: true, methods: _ALLOWED_METHODS });
  await server.register(fastifyRateLimit, EVERYDAY_RATE_LIMIT);
  await server.register(fastifyCookie, { secret: env.SESSION_SECRET });

  server.addHook("onRequest", async function rejectUnknownSite(request) {
    const { origin } = request.headers;
    const changesData = !_READ_ONLY_METHODS.has(request.method);
    if (changesData && origin !== undefined && !trustedOrigins.includes(origin)) throw requestFromUnknownSite();
  });
}

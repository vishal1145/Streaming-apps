import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { HEALTH_REPLY_SCHEMA } from "./schemas/healthSchemas";

const _HEALTH_ENDPOINT = "/health";

export const healthRoutes: FastifyPluginAsyncZod = async function healthRoutes(server) {
  server.get(
    _HEALTH_ENDPOINT,
    { schema: { response: { 200: HEALTH_REPLY_SCHEMA } } },
    async function replyWithHealth() {
      return { status: "ok" as const, uptimeSeconds: Math.round(process.uptime()) };
    },
  );
};

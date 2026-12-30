import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, sendData } from "./replies";
import { HEALTH_SCHEMA } from "./schemas";

const _HEALTH_ENDPOINT = "/health";

export const healthRoutes: FastifyPluginAsyncZod = async function healthRoutes(server) {
  server.get(
    _HEALTH_ENDPOINT,
    { schema: { response: dataReply(HEALTH_SCHEMA) } },
    async function replyWithHealth(_request, reply) {
      return sendData(reply, { status: "ok" as const, uptimeSeconds: Math.round(process.uptime()) });
    },
  );
};

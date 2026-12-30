import { randomUUID } from "node:crypto";
import fastifySwagger from "@fastify/swagger";
import Fastify, { type FastifyBaseLogger } from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import * as zod from "zod";
import { env } from "@/core/config";
import { sendErrorReply, sendUnknownAddressReply } from "@/core/error-handling";
import { logger } from "@/core/logging";
import { ERROR_REPLY_SCHEMA } from "./schemas";
import type { ApiServer } from "./types/server";

const _LARGEST_JSON_BODY_BYTES = 1_048_576;
const _API_DESCRIPTION = {
  openapi: "3.1.0",
  info: { title: "Kissa Originals API", version: "0.1.0" },
  components: { schemas: { ErrorReply: zod.toJSONSchema(ERROR_REPLY_SCHEMA) as Record<string, unknown> } },
};
const _STOP_SIGNALS = ["SIGINT", "SIGTERM"] as const;

export function createServer(): ApiServer {
  const server: ApiServer = Fastify({
    loggerInstance: logger as FastifyBaseLogger,
    trustProxy: env.TRUST_PROXY,
    bodyLimit: _LARGEST_JSON_BODY_BYTES,
    genReqId: () => randomUUID(),
  }).withTypeProvider<ZodTypeProvider>();

  server.setValidatorCompiler(validatorCompiler);
  server.setSerializerCompiler(serializerCompiler);
  server.decorateRequest("session", null);
  return server;
}

export function addErrorReplies(server: ApiServer): void {
  server.setErrorHandler((error, request, reply) => sendErrorReply(error, request, reply));
  server.setNotFoundHandler((request, reply) => sendUnknownAddressReply(request, reply));
}

export async function addApiDescription(server: ApiServer): Promise<void> {
  await server.register(fastifySwagger, { openapi: _API_DESCRIPTION, transform: jsonSchemaTransform });
}

export function closeOnStopSignal(server: ApiServer): void {
  for (const signal of _STOP_SIGNALS) {
    process.once(signal, function finishOpenRequestsThenStop() {
      void server.close();
    });
  }
}

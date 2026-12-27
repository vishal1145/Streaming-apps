import { randomUUID } from "node:crypto";
import fastifySwagger from "@fastify/swagger";
import Fastify from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import type { Env } from "@/core/config";
import { sendErrorReply, sendUnknownAddressReply } from "@/core/error-handling";
import { loggerOptions } from "@/core/logging";
import { healthRoutes } from "./healthRoutes";
import { registerSecurity } from "./security";
import { registerSession } from "./session";
import type { ApiServer, ServerOptions } from "./types/server";

const _API_TITLE = "Kissa Originals API";
const _API_VERSION = "0.1.0";
const _LARGEST_JSON_BODY_BYTES = 1_048_576;
const _STOP_SIGNALS = ["SIGINT", "SIGTERM"] as const;

export async function buildServer(env: Env, options: ServerOptions = {}): Promise<ApiServer> {
  const server = Fastify({
    logger: env.NODE_ENV === "test" ? false : loggerOptions(env),
    trustProxy: env.TRUST_PROXY,
    bodyLimit: _LARGEST_JSON_BODY_BYTES,
    genReqId: () => randomUUID(),
  }).withTypeProvider<ZodTypeProvider>();

  server.setValidatorCompiler(validatorCompiler);
  server.setSerializerCompiler(serializerCompiler);
  server.setErrorHandler((error, request, reply) => sendErrorReply(error, request, reply));
  server.setNotFoundHandler((request, reply) => sendUnknownAddressReply(request, reply));
  await registerSecurity(server, env);
  registerSession(server, options.resolveSession);

  await server.register(fastifySwagger, {
    openapi: { info: { title: _API_TITLE, version: _API_VERSION } },
    transform: jsonSchemaTransform,
  });
  await server.register(healthRoutes);

  return server;
}

export function closeOnStopSignal(server: ApiServer): void {
  for (const signal of _STOP_SIGNALS) {
    process.once(signal, function finishOpenRequestsThenStop() {
      void server.close();
    });
  }
}

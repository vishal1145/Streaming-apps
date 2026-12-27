import fastifySwagger from "@fastify/swagger";
import Fastify from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import type { Env } from "@/platform/config";
import { loggerOptions } from "@/platform/logging";
import { healthRoutes } from "./healthRoutes";

const _API_TITLE = "Kissa Originals API";
const _API_VERSION = "0.1.0";

export async function buildServer(env: Env) {
  const server = Fastify({
    logger: env.NODE_ENV === "test" ? false : loggerOptions(env),
  }).withTypeProvider<ZodTypeProvider>();

  server.setValidatorCompiler(validatorCompiler);
  server.setSerializerCompiler(serializerCompiler);

  await server.register(fastifySwagger, {
    openapi: { info: { title: _API_TITLE, version: _API_VERSION } },
    transform: jsonSchemaTransform,
  });
  await server.register(healthRoutes);

  return server;
}

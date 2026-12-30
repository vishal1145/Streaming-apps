import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, NOTHING_REPLY, sendData, sendNothing, signedInSession } from "@/core/http";
import { SITE_SETTINGS_SCHEMA } from "./settingsSchemas";
import * as settingsService from "./settingsService";

export const settingsRoutes: FastifyPluginAsyncZod = async function settingsRoutes(server) {
  server.get(
    "/settings",
    { schema: { response: dataReply(SITE_SETTINGS_SCHEMA) } },
    async function readSettings(_request, reply) {
      return sendData(reply, await settingsService.readSettings());
    },
  );

  server.put(
    "/settings",
    { schema: { body: SITE_SETTINGS_SCHEMA, response: NOTHING_REPLY } },
    async function changeSettings(request, reply) {
      await settingsService.changeSettings(request.body, signedInSession(request).userId);
      sendNothing(reply);
    },
  );
};

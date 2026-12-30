import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, sendData } from "@/core/http";
import { SITE_NOTICE_SCHEMA } from "./settingsSchemas";
import * as settingsService from "./settingsService";

export const siteRoutes: FastifyPluginAsyncZod = async function siteRoutes(server) {
  server.get(
    "/site",
    { schema: { response: dataReply(SITE_NOTICE_SCHEMA) } },
    async function readSiteNotice(_request, reply) {
      return sendData(reply, await settingsService.readSiteNotice());
    },
  );
};

import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, NOTHING_REPLY, sendData, sendNothing, signedInSession } from "@/core/http";
import { HOME_ROW_LIST_SCHEMA, HOME_ROWS_BODY_SCHEMA } from "./homeRowSchemas";
import * as homeRowService from "./homeRowService";

export const homeRowRoutes: FastifyPluginAsyncZod = async function homeRowRoutes(server) {
  server.get(
    "/home-rows",
    { schema: { response: dataReply(HOME_ROW_LIST_SCHEMA) } },
    async function listRows(_request, reply) {
      return sendData(reply, await homeRowService.listRows());
    },
  );

  server.put(
    "/home-rows",
    { schema: { body: HOME_ROWS_BODY_SCHEMA, response: NOTHING_REPLY } },
    async function saveRows(request, reply) {
      await homeRowService.saveRows(request.body.rows, signedInSession(request).userId);
      sendNothing(reply);
    },
  );
};

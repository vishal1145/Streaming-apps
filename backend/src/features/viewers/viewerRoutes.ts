import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { NOTHING_REPLY, pageReply, sendNothing, sendPage, signedInSession } from "@/core/http";
import { VIEWER_CHANGE_SCHEMA, VIEWER_PARAMS_SCHEMA, VIEWERS_QUERY_SCHEMA, VIEWER_SCHEMA } from "./viewerSchemas";
import * as viewerService from "./viewerService";

export const viewerRoutes: FastifyPluginAsyncZod = async function viewerRoutes(server) {
  server.get(
    "/viewers",
    { schema: { querystring: VIEWERS_QUERY_SCHEMA, response: pageReply(VIEWER_SCHEMA) } },
    async function listViewers(request, reply) {
      return sendPage(reply, await viewerService.listViewers(request.query.search, request.query));
    },
  );

  server.patch(
    "/viewers/:viewerId",
    { schema: { response: NOTHING_REPLY, params: VIEWER_PARAMS_SCHEMA, body: VIEWER_CHANGE_SCHEMA } },
    async function setBlocked(request, reply) {
      const { userId } = signedInSession(request);
      await viewerService.setBlocked(request.params.viewerId, request.body.isBlocked, userId);
      sendNothing(reply);
    },
  );
};

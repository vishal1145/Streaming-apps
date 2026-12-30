import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, NOTHING_REPLY, sendData, sendNothing, signedInSession } from "@/core/http";
import { COMMENT_PARAMS_SCHEMA, DECISION_BODY_SCHEMA, MODERATION_LIST_SCHEMA } from "./commentSchemas";
import * as moderationService from "./moderationService";

export const moderationRoutes: FastifyPluginAsyncZod = async function moderationRoutes(server) {
  server.get(
    "/comments",
    { schema: { response: dataReply(MODERATION_LIST_SCHEMA) } },
    async function listComments(_request, reply) {
      return sendData(reply, await moderationService.listComments());
    },
  );

  server.post(
    "/comments/:commentId/decision",
    { schema: { response: NOTHING_REPLY, params: COMMENT_PARAMS_SCHEMA, body: DECISION_BODY_SCHEMA } },
    async function decideOnComment(request, reply) {
      const { userId } = signedInSession(request);
      await moderationService.decideOnComment(request.params.commentId, request.body.decision, userId);
      sendNothing(reply);
    },
  );
};

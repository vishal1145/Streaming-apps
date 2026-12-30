import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import {
  createdReply,
  NOTHING_REPLY,
  pageReply,
  sendCreated,
  sendNothing,
  sendPage,
  signedInSession,
} from "@/core/http";
import {
  COMMENT_PARAMS_SCHEMA,
  COMMENTS_QUERY_SCHEMA,
  COMMENT_SCHEMA,
  NEW_COMMENT_SCHEMA,
  REPORT_BODY_SCHEMA,
  TITLE_PARAMS_SCHEMA,
} from "./commentSchemas";
import * as commentService from "./commentService";

const _AGAINST_SPAM = { rateLimit: { max: 10, timeWindow: "1 minute" } };

export const titleCommentRoutes: FastifyPluginAsyncZod = async function titleCommentRoutes(server) {
  server.get(
    "/catalog/title-comments/:titleId",
    {
      schema: {
        params: TITLE_PARAMS_SCHEMA,
        querystring: COMMENTS_QUERY_SCHEMA,
        response: pageReply(COMMENT_SCHEMA),
      },
    },
    async function listComments(request, reply) {
      return sendPage(
        reply,
        await commentService.listComments(request.params.titleId, request.session?.userId ?? null, request.query),
      );
    },
  );
};

export const commentRoutes: FastifyPluginAsyncZod = async function commentRoutes(server) {
  server.post(
    "/comments",
    { config: _AGAINST_SPAM, schema: { body: NEW_COMMENT_SCHEMA, response: createdReply(COMMENT_SCHEMA) } },
    async function addComment(request, reply) {
      const comment = await commentService.addComment({ ...request.body, userId: signedInSession(request).userId });
      return sendCreated(reply, comment);
    },
  );

  server.delete(
    "/comments/:commentId",
    { schema: { response: NOTHING_REPLY, params: COMMENT_PARAMS_SCHEMA } },
    async function removeOwnComment(request, reply) {
      await commentService.removeOwnComment(request.params.commentId, signedInSession(request).userId);
      sendNothing(reply);
    },
  );

  server.post(
    "/comments/:commentId/report",
    {
      config: _AGAINST_SPAM,
      schema: { response: NOTHING_REPLY, params: COMMENT_PARAMS_SCHEMA, body: REPORT_BODY_SCHEMA },
    },
    async function reportComment(request, reply) {
      await commentService.reportComment({
        commentId: request.params.commentId,
        reportedById: signedInSession(request).userId,
        reason: request.body.reason,
      });
      sendNothing(reply);
    },
  );
};

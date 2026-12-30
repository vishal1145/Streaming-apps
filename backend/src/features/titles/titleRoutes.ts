import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import {
  createdReply,
  dataReply,
  NOTHING_REPLY,
  requireRole,
  sendCreated,
  sendData,
  sendNothing,
  signedInSession,
} from "@/core/http";
import {
  NEW_TITLE_SCHEMA,
  TITLE_CHANGE_SCHEMA,
  TITLE_PARAMS_SCHEMA,
  TITLE_CREATED_SCHEMA,
  TITLE_SCHEMA,
  TITLE_LIST_SCHEMA,
} from "./titleSchemas";
import * as titleService from "./titleService";

const _ONE_TITLE = "/titles/:titleId";

export const titleRoutes: FastifyPluginAsyncZod = async function titleRoutes(server) {
  server.get(
    "/titles",
    { schema: { response: dataReply(TITLE_LIST_SCHEMA) } },
    async function listTitles(_request, reply) {
      return sendData(reply, await titleService.listTitles());
    },
  );

  server.get(
    _ONE_TITLE,
    { schema: { params: TITLE_PARAMS_SCHEMA, response: dataReply(TITLE_SCHEMA) } },
    async function readTitle(request, reply) {
      return sendData(reply, await titleService.readTitle(request.params.titleId));
    },
  );

  server.post(
    "/titles",
    { schema: { body: NEW_TITLE_SCHEMA, response: createdReply(TITLE_CREATED_SCHEMA) } },
    async function createTitle(request, reply) {
      const title = await titleService.createTitle(request.body, signedInSession(request).userId);
      return sendCreated(reply, title);
    },
  );

  server.patch(
    _ONE_TITLE,
    { schema: { params: TITLE_PARAMS_SCHEMA, body: TITLE_CHANGE_SCHEMA, response: NOTHING_REPLY } },
    async function changeTitle(request, reply) {
      await titleService.changeTitle(request.params.titleId, request.body, signedInSession(request).userId);
      sendNothing(reply);
    },
  );

  server.delete(
    _ONE_TITLE,
    { onRequest: requireRole("SUPER_ADMIN"), schema: { response: NOTHING_REPLY, params: TITLE_PARAMS_SCHEMA } },
    async function deleteTitle(request, reply) {
      await titleService.deleteTitle(request.params.titleId, signedInSession(request).userId);
      sendNothing(reply);
    },
  );
};

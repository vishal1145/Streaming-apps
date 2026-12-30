import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import {
  createdReply,
  dataReply,
  NOTHING_REPLY,
  sendCreated,
  sendData,
  sendNothing,
  signedInSession,
} from "@/core/http";
import { NEW_UPLOAD_SCHEMA, UPLOAD_STARTED_SCHEMA, UPLOAD_PARAMS_SCHEMA, UPLOAD_LIST_SCHEMA } from "./uploadSchemas";
import * as uploadService from "./uploadService";

export const uploadRoutes: FastifyPluginAsyncZod = async function uploadRoutes(server) {
  server.get(
    "/uploads",
    { schema: { response: dataReply(UPLOAD_LIST_SCHEMA) } },
    async function listUploads(_request, reply) {
      return sendData(reply, await uploadService.listUploads());
    },
  );

  server.post(
    "/uploads",
    { schema: { body: NEW_UPLOAD_SCHEMA, response: createdReply(UPLOAD_STARTED_SCHEMA) } },
    async function startUpload(request, reply) {
      const started = await uploadService.startUpload(request.body, signedInSession(request).userId);
      return sendCreated(reply, started);
    },
  );

  server.delete(
    "/uploads/:uploadId",
    { schema: { response: NOTHING_REPLY, params: UPLOAD_PARAMS_SCHEMA } },
    async function removeUpload(request, reply) {
      await uploadService.removeUpload(request.params.uploadId);
      sendNothing(reply);
    },
  );
};

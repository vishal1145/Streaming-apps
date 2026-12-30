import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, NOTHING_REPLY, sendData, sendNothing, signedInSession } from "@/core/http";
import { PLACE_LIST_SCHEMA, TITLE_ID_LIST_SCHEMA, TITLE_PARAMS_SCHEMA, VIDEO_PARAMS_SCHEMA } from "./historySchemas";
import * as historyService from "./historyService";

const _ONE_TITLE = { schema: { params: TITLE_PARAMS_SCHEMA, response: NOTHING_REPLY } };
const _TITLE_IDS = { schema: { response: dataReply(TITLE_ID_LIST_SCHEMA) } };

export const historyRoutes: FastifyPluginAsyncZod = async function historyRoutes(server) {
  server.get("/my-list", _TITLE_IDS, async function listSavedTitles(request, reply) {
    return sendData(reply, await historyService.listSavedTitles(signedInSession(request).userId));
  });

  server.put("/my-list/:titleId", _ONE_TITLE, async function addToList(request, reply) {
    await historyService.addToList(signedInSession(request).userId, request.params.titleId);
    sendNothing(reply);
  });

  server.delete("/my-list/:titleId", _ONE_TITLE, async function removeFromList(request, reply) {
    await historyService.removeFromList(signedInSession(request).userId, request.params.titleId);
    sendNothing(reply);
  });

  server.get("/likes", _TITLE_IDS, async function listLikedTitles(request, reply) {
    return sendData(reply, await historyService.listLikedTitles(signedInSession(request).userId));
  });

  server.put("/likes/:titleId", _ONE_TITLE, async function likeTitle(request, reply) {
    await historyService.likeTitle(signedInSession(request).userId, request.params.titleId);
    sendNothing(reply);
  });

  server.delete("/likes/:titleId", _ONE_TITLE, async function removeLike(request, reply) {
    await historyService.removeLike(signedInSession(request).userId, request.params.titleId);
    sendNothing(reply);
  });

  server.get(
    "/places",
    { schema: { response: dataReply(PLACE_LIST_SCHEMA) } },
    async function listPlaces(request, reply) {
      return sendData(reply, await historyService.listPlaces(signedInSession(request).userId));
    },
  );

  server.delete(
    "/places/:videoId",
    { schema: { response: NOTHING_REPLY, params: VIDEO_PARAMS_SCHEMA } },
    async function forgetPlace(request, reply) {
      await historyService.forgetPlace(signedInSession(request).userId, request.params.videoId);
      sendNothing(reply);
    },
  );
};

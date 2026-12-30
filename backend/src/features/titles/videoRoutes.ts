import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, NOTHING_REPLY, sendData, sendNothing, signedInSession } from "@/core/http";
import {
  SCENES_BODY_SCHEMA,
  SUBTITLE_PARAMS_SCHEMA,
  SUBTITLE_QUERY_SCHEMA,
  TITLE_VIDEOS_PARAMS_SCHEMA,
  VIDEO_CHANGE_SCHEMA,
  VIDEO_PARAMS_SCHEMA,
  VIDEO_LIST_SCHEMA,
} from "./videoSchemas";
import * as videoService from "./videoService";

const _LARGEST_SUBTITLE_BYTES = 2_097_152;
const _SUBTITLE_TYPES = ["text/vtt", "application/x-subrip"];

export const videoRoutes: FastifyPluginAsyncZod = async function videoRoutes(server) {
  server.addContentTypeParser(
    _SUBTITLE_TYPES,
    { parseAs: "string", bodyLimit: _LARGEST_SUBTITLE_BYTES },
    (_request, text, done) => done(null, text),
  );

  server.get(
    "/titles/:titleId/videos",
    { schema: { params: TITLE_VIDEOS_PARAMS_SCHEMA, response: dataReply(VIDEO_LIST_SCHEMA) } },
    async function listVideos(request, reply) {
      return sendData(reply, await videoService.listVideos(request.params.titleId));
    },
  );

  server.patch(
    "/videos/:videoId",
    { schema: { response: NOTHING_REPLY, params: VIDEO_PARAMS_SCHEMA, body: VIDEO_CHANGE_SCHEMA } },
    async function changeVideo(request, reply) {
      await videoService.changeVideo(request.params.videoId, request.body, signedInSession(request).userId);
      sendNothing(reply);
    },
  );

  server.delete(
    "/videos/:videoId",
    { schema: { response: NOTHING_REPLY, params: VIDEO_PARAMS_SCHEMA } },
    async function deleteVideo(request, reply) {
      await videoService.deleteVideo(request.params.videoId, signedInSession(request).userId);
      sendNothing(reply);
    },
  );

  server.put(
    "/videos/:videoId/scenes",
    { schema: { response: NOTHING_REPLY, params: VIDEO_PARAMS_SCHEMA, body: SCENES_BODY_SCHEMA } },
    async function replaceScenes(request, reply) {
      const { videoId } = request.params;
      await videoService.replaceScenes(videoId, request.body.scenes, signedInSession(request).userId);
      sendNothing(reply);
    },
  );

  server.put(
    "/videos/:videoId/subtitles/:language",
    { schema: { response: NOTHING_REPLY, params: SUBTITLE_PARAMS_SCHEMA, querystring: SUBTITLE_QUERY_SCHEMA } },
    async function saveSubtitle(request, reply) {
      const text = typeof request.body === "string" ? request.body : "";
      const subtitle = { ...request.params, label: request.query.label, text };
      await videoService.saveSubtitle(subtitle, signedInSession(request).userId);
      sendNothing(reply);
    },
  );

  server.delete(
    "/videos/:videoId/subtitles/:language",
    { schema: { response: NOTHING_REPLY, params: SUBTITLE_PARAMS_SCHEMA } },
    async function deleteSubtitle(request, reply) {
      const { videoId, language } = request.params;
      await videoService.deleteSubtitle(videoId, language, signedInSession(request).userId);
      sendNothing(reply);
    },
  );
};

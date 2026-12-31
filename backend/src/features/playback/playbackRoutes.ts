import type { FastifyRequest } from "fastify";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { dataReply, NOTHING_REPLY, sendData, sendNothing } from "@/core/http";
import {
  BEAT_BODY_SCHEMA,
  PLAYBACK_SCHEMA,
  PREPARED_PLAYBACK_SCHEMA,
  VIDEO_PARAMS_SCHEMA,
  WATCH_SESSION_PARAMS_SCHEMA,
} from "./playbackSchemas";
import * as playbackService from "./playbackService";
import { readWatchDevice } from "./watchDevice";

const _COUNTRY_CODE = /^[A-Z]{2}$/u;
const _UNKNOWN_COUNTRY = "XX";

function _countryOf(request: FastifyRequest): string | null {
  const country = request.headers["cf-ipcountry"];
  if (typeof country !== "string" || country === _UNKNOWN_COUNTRY) return null;
  return _COUNTRY_CODE.test(country) ? country : null;
}

export const playbackRoutes: FastifyPluginAsyncZod = async function playbackRoutes(server) {
  server.get(
    "/playback/videos/:videoId/prepared",
    { schema: { params: VIDEO_PARAMS_SCHEMA, response: dataReply(PREPARED_PLAYBACK_SCHEMA) } },
    async function preparePlayback(request, reply) {
      return sendData(reply, await playbackService.preparePlayback(request.params.videoId, request.session));
    },
  );

  server.post(
    "/playback/videos/:videoId/start",
    { schema: { params: VIDEO_PARAMS_SCHEMA, response: dataReply(PLAYBACK_SCHEMA) } },
    async function startPlayback(request, reply) {
      return sendData(
        reply,
        await playbackService.startPlayback(request.params.videoId, {
          session: request.session,
          country: _countryOf(request),
          device: readWatchDevice(request.headers["user-agent"]),
        }),
      );
    },
  );

  server.post(
    "/playback/sessions/:sessionId/beat",
    { schema: { response: NOTHING_REPLY, params: WATCH_SESSION_PARAMS_SCHEMA, body: BEAT_BODY_SCHEMA } },
    async function recordBeat(request, reply) {
      await playbackService.recordBeat(request.params.sessionId, request.body.positionSeconds, request.session);
      sendNothing(reply);
    },
  );
};

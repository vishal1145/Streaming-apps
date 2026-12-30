import fastifyStatic from "@fastify/static";
import type { FastifyReply } from "fastify";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { artworkFolder, videoFolder } from "@/core/storage";
import { MEDIA_FILE_PARAMS_SCHEMA, MEDIA_PARAMS_SCHEMA, SUBTITLE_PARAMS_SCHEMA } from "./playbackSchemas";
import * as playbackService from "./playbackService";

const _PLAYLIST_TYPE = "application/vnd.apple.mpegurl";
const _CHUNK_TYPE = "video/iso.segment";
const _CHANGES_SOON = "private, max-age=10";
const _NEVER_CHANGES = { maxAge: "1y", immutable: true };
const _NOT_COUNTED = { rateLimit: false as const };

function _sendPlaylist(reply: FastifyReply, playlist: string) {
  return reply.type(_PLAYLIST_TYPE).header("cache-control", _CHANGES_SOON).send(playlist);
}

export const mediaRoutes: FastifyPluginAsyncZod = async function mediaRoutes(server) {
  await server.register(fastifyStatic, { serve: false, root: artworkFolder() });

  server.get(
    "/media/:signature/:videoId/main.m3u8",
    { config: _NOT_COUNTED, schema: { params: MEDIA_PARAMS_SCHEMA } },
    async function sendMainPlaylist(request, reply) {
      const { signature, videoId } = request.params;
      playbackService.checkStreamLink(signature, videoId);
      return _sendPlaylist(reply, await playbackService.readMainPlaylist(videoId));
    },
  );

  server.get(
    "/media/:signature/:videoId/subtitles/:subtitleId.m3u8",
    { config: _NOT_COUNTED, schema: { params: SUBTITLE_PARAMS_SCHEMA } },
    async function sendSubtitlePlaylist(request, reply) {
      const { signature, videoId, subtitleId } = request.params;
      playbackService.checkStreamLink(signature, videoId);
      return _sendPlaylist(reply, await playbackService.readSubtitlePlaylist(subtitleId, videoId));
    },
  );

  server.get(
    "/media/:signature/:videoId/files/*",
    { config: _NOT_COUNTED, schema: { params: MEDIA_FILE_PARAMS_SCHEMA } },
    async function sendVideoFile(request, reply) {
      const { signature, videoId, "*": filePath } = request.params;
      playbackService.checkStreamLink(signature, videoId);
      if (filePath.endsWith(".m3u8")) reply.type(_PLAYLIST_TYPE);
      if (filePath.endsWith(".m4s")) reply.type(_CHUNK_TYPE);
      return reply.sendFile(filePath, videoFolder(videoId), _NEVER_CHANGES);
    },
  );

  server.get("/artwork/*", { config: _NOT_COUNTED }, async function sendArtwork(request, reply) {
    const { "*": fileName } = request.params as { "*": string };
    return reply.sendFile(fileName, _NEVER_CHANGES);
  });
};

import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { NOTHING_REPLY, sendNothing, signedInSession } from "@/core/http";
import * as artworkService from "./artworkService";
import { ARTWORK_PARAMS_SCHEMA } from "./titleSchemas";

const _LARGEST_IMAGE_BYTES = 15_728_640;
const _IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const artworkRoutes: FastifyPluginAsyncZod = async function artworkRoutes(server) {
  server.addContentTypeParser(
    _IMAGE_TYPES,
    { parseAs: "buffer", bodyLimit: _LARGEST_IMAGE_BYTES },
    (_request, image, done) => done(null, image),
  );

  server.put(
    "/titles/:titleId/artwork/:kind",
    { bodyLimit: _LARGEST_IMAGE_BYTES, schema: { response: NOTHING_REPLY, params: ARTWORK_PARAMS_SCHEMA } },
    async function replaceArtwork(request, reply) {
      const { titleId, kind } = request.params;
      const image = Buffer.isBuffer(request.body) ? request.body : Buffer.alloc(0);
      await artworkService.replaceArtwork(titleId, kind, image, signedInSession(request).userId);
      sendNothing(reply);
    },
  );
};

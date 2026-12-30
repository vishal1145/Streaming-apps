import type { FastifyReply, FastifyRequest } from "fastify";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { uploadReceiver } from "./uploadReceiver";

const _FILE_CHUNK_TYPE = "application/offset+octet-stream";
const _METHODS: ("HEAD" | "POST" | "PATCH" | "DELETE")[] = ["HEAD", "POST", "PATCH", "DELETE"];
const _NOT_COUNTED = { rateLimit: false as const };

async function _passToReceiver(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  reply.hijack();
  await uploadReceiver.handle(request.raw, reply.raw);
}

export const uploadFileRoutes: FastifyPluginAsyncZod = async function uploadFileRoutes(server) {
  server.addContentTypeParser(_FILE_CHUNK_TYPE, (_request, _chunk, done) => done(null));

  for (const url of ["/upload-files", "/upload-files/:uploadId"]) {
    server.route({ method: _METHODS, url, config: _NOT_COUNTED, handler: _passToReceiver });
  }
};

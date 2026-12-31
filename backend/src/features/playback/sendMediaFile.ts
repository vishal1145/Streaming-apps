import type { FastifyReply } from "fastify";
import { env } from "@/core/config";
import { openStoredFile, resolveInside } from "@/core/storage";

const _NEVER_CHANGES = { maxAge: "1y", immutable: true };
const _NEVER_CHANGES_HEADER = "public, max-age=31536000, immutable";

export async function sendMediaFile(reply: FastifyReply, folder: string, fileName: string) {
  if (env.STORAGE_PROVIDER === "local") return reply.sendFile(fileName, folder, _NEVER_CHANGES);
  const { contents, contentType, sizeBytes } = await openStoredFile(resolveInside(folder, fileName));
  return reply
    .type(contentType)
    .headers({ "cache-control": _NEVER_CHANGES_HEADER, "content-length": sizeBytes })
    .send(contents);
}

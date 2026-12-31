import { Readable } from "node:stream";
import { GetObjectCommand, NoSuchKey } from "@aws-sdk/client-s3";
import { notFound } from "@/core/error-handling";
import { logger } from "@/core/logging";
import { contentTypeOf } from "./contentType";
import { keepFile, readKeptFile } from "./keptFiles";
import { s3Client, s3Settings } from "./s3Client";
import { s3KeyOf } from "./s3Key";
import type { OpenedFile } from "./types/media";

async function* _keepWhileSending(filePath: string, contents: Readable): AsyncGenerator<Buffer> {
  const parts: Buffer[] = [];
  for await (const part of contents) {
    const bytes = Buffer.from(part);
    parts.push(bytes);
    yield bytes;
  }
  keepFile(filePath, Buffer.concat(parts)).catch((error: unknown) =>
    logger.warn({ error, filePath }, "Could not keep a copy of a media file"),
  );
}

async function _openFromS3(filePath: string): Promise<OpenedFile> {
  try {
    const { Body: contents, ContentLength: sizeBytes } = await s3Client().send(
      new GetObjectCommand({ Bucket: s3Settings().bucket, Key: s3KeyOf(filePath) }),
    );
    if (!(contents instanceof Readable)) throw notFound("That file");
    return {
      contents: Readable.from(_keepWhileSending(filePath, contents), { objectMode: false }),
      sizeBytes,
      contentType: contentTypeOf(filePath),
    };
  } catch (error) {
    if (error instanceof NoSuchKey) throw notFound("That file");
    throw error;
  }
}

export async function openStoredFile(filePath: string): Promise<OpenedFile> {
  const kept = await readKeptFile(filePath);
  if (kept === null) return _openFromS3(filePath);
  return { contents: Readable.from(kept), sizeBytes: kept.length, contentType: contentTypeOf(filePath) };
}

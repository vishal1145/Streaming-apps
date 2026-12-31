import { Readable } from "node:stream";
import { GetObjectCommand, NoSuchKey } from "@aws-sdk/client-s3";
import { notFound } from "@/core/error-handling";
import { contentTypeOf } from "./contentType";
import { s3Client, s3Settings } from "./s3Client";
import { s3KeyOf } from "./s3Key";
import type { OpenedFile } from "./types/media";

export async function openStoredFile(filePath: string): Promise<OpenedFile> {
  try {
    const { Body: contents, ContentLength: sizeBytes } = await s3Client().send(
      new GetObjectCommand({ Bucket: s3Settings().bucket, Key: s3KeyOf(filePath) }),
    );
    if (!(contents instanceof Readable)) throw notFound("That file");
    return { contents, sizeBytes, contentType: contentTypeOf(filePath) };
  } catch (error) {
    if (error instanceof NoSuchKey) throw notFound("That file");
    throw error;
  }
}

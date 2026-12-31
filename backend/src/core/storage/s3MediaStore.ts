import { readdir, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { DeleteObjectCommand, DeleteObjectsCommand, paginateListObjectsV2, PutObjectCommand } from "@aws-sdk/client-s3";
import { contentTypeOf } from "./contentType";
import type { MediaStore } from "./interfaces/MediaStore";
import { forgetKeptFiles } from "./keptFiles";
import { s3Client, s3Settings } from "./s3Client";
import { s3KeyOf } from "./s3Key";

const _FILES_AT_ONCE = 8;
const _NEVER_CHANGES = "private, max-age=31536000, immutable";

async function _send(filePath: string, contents: Buffer | string): Promise<void> {
  await s3Client().send(
    new PutObjectCommand({
      Bucket: s3Settings().bucket,
      Key: s3KeyOf(filePath),
      Body: contents,
      ContentType: contentTypeOf(filePath),
      CacheControl: _NEVER_CHANGES,
    }),
  );
}

async function _sendFromDisk(filePath: string): Promise<void> {
  await _send(filePath, await readFile(filePath));
}

async function _removeKeys(keys: readonly string[]): Promise<void> {
  if (keys.length === 0) return;
  const { Errors: problems = [] } = await s3Client().send(
    new DeleteObjectsCommand({
      Bucket: s3Settings().bucket,
      Delete: { Objects: keys.map((key) => ({ Key: key })), Quiet: true },
    }),
  );
  const [firstProblem] = problems;
  if (firstProblem) throw new Error(`S3 did not delete ${problems.length} files: ${firstProblem.Message}`);
}

async function _removeMatching(folderPath: string, isUnwanted: (pathInFolder: string) => boolean): Promise<void> {
  const prefix = `${s3KeyOf(folderPath)}/`;
  const pages = paginateListObjectsV2({ client: s3Client() }, { Bucket: s3Settings().bucket, Prefix: prefix });
  for await (const { Contents: files = [] } of pages) {
    const keys = files.flatMap(({ Key: key }) => key ?? []);
    await _removeKeys(keys.filter((key) => isUnwanted(key.slice(prefix.length))));
  }
}

export const s3MediaStore: MediaStore = {
  saveFile: _send,

  publishFile: _sendFromDisk,

  async publishFolder(folderPath) {
    const entries = await readdir(folderPath, { recursive: true, withFileTypes: true });
    const filePaths = entries.filter((entry) => entry.isFile()).map((entry) => join(entry.parentPath, entry.name));
    for (let sent = 0; sent < filePaths.length; sent += _FILES_AT_ONCE) {
      await Promise.all(filePaths.slice(sent, sent + _FILES_AT_ONCE).map(_sendFromDisk));
    }
    return filePaths.length;
  },

  async removeWorkingCopy(folderPath) {
    await rm(folderPath, { recursive: true, force: true });
  },

  async removeFile(filePath) {
    await s3Client().send(new DeleteObjectCommand({ Bucket: s3Settings().bucket, Key: s3KeyOf(filePath) }));
    await forgetKeptFiles(filePath);
    await rm(filePath, { force: true });
  },

  async removeFolder(folderPath) {
    await _removeMatching(folderPath, () => true);
    await forgetKeptFiles(folderPath);
    await rm(folderPath, { recursive: true, force: true });
  },

  async removeOtherFolders(folderPath, namesToKeep) {
    await _removeMatching(folderPath, (pathInFolder) => !namesToKeep.includes(pathInFolder.split("/")[0] ?? ""));
    await forgetKeptFiles(folderPath);
  },
};

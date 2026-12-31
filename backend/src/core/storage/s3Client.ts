import { S3Client } from "@aws-sdk/client-s3";
import { env } from "@/core/config";
import type { S3Settings } from "./types/media";

const _MOST_CONNECTIONS = 500;
const _WAIT_FOR_ADDRESS_MS = 3000;

let _client: S3Client | null = null;

function _required(value: string | undefined, name: string): string {
  if (value === undefined) throw new Error(`${name} is missing. It is needed when STORAGE_PROVIDER is s3.`);
  return value;
}

export function s3Client(): S3Client {
  _client ??= new S3Client({
    region: _required(env.S3_REGION, "S3_REGION"),
    requestHandler: {
      httpsAgent: { maxSockets: _MOST_CONNECTIONS, autoSelectFamilyAttemptTimeout: _WAIT_FOR_ADDRESS_MS },
    },
    credentials: {
      accessKeyId: _required(env.S3_ACCESS_KEY_ID, "S3_ACCESS_KEY_ID"),
      secretAccessKey: _required(env.S3_SECRET_ACCESS_KEY, "S3_SECRET_ACCESS_KEY"),
    },
  });
  return _client;
}

export function s3Settings(): S3Settings {
  return { bucket: _required(env.S3_BUCKET, "S3_BUCKET"), folder: env.S3_FOLDER };
}

import { env } from "@/core/config";
import type { MediaStore } from "./interfaces/MediaStore";
import { localMediaStore } from "./localMediaStore";
import { s3MediaStore } from "./s3MediaStore";

export function mediaStore(): MediaStore {
  return env.STORAGE_PROVIDER === "s3" ? s3MediaStore : localMediaStore;
}

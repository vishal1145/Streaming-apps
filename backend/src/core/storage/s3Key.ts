import { relative, resolve, sep } from "node:path";
import { env } from "@/core/config";
import { invalidInput } from "@/core/error-handling";
import { s3Settings } from "./s3Client";

const _ONE_FOLDER_UP = "..";

export function s3KeyOf(mediaPath: string): string {
  const pathParts = relative(resolve(env.MEDIA_ROOT), resolve(mediaPath)).split(sep);
  const isInsideMedia = pathParts[0] !== "" && pathParts[0] !== _ONE_FOLDER_UP;
  if (!isInsideMedia) throw invalidInput("That file path is not allowed.");
  return [s3Settings().folder, ...pathParts].join("/");
}

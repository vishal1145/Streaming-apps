import { extname } from "node:path";

const _UNKNOWN_TYPE = "application/octet-stream";

const _TYPE_BY_ENDING: Readonly<Record<string, string>> = {
  ".m3u8": "application/vnd.apple.mpegurl",
  ".m4s": "video/iso.segment",
  ".mp4": "video/mp4",
  ".vtt": "text/vtt; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

export function contentTypeOf(filePath: string): string {
  return _TYPE_BY_ENDING[extname(filePath).toLowerCase()] ?? _UNKNOWN_TYPE;
}

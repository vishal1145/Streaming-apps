import { env } from "@/core/config";
import { resolveInside } from "./resolveInside";

export function videoFolder(videoId: string): string {
  return resolveInside(env.MEDIA_ROOT, "videos", videoId);
}

export function artworkFolder(): string {
  return resolveInside(env.MEDIA_ROOT, "artwork");
}

export function uploadFolder(): string {
  return resolveInside(env.UPLOAD_ROOT);
}

export function artworkAddress(fileName: string | null): string | null {
  return fileName === null ? null : `${env.API_PUBLIC_URL}/artwork/${fileName}`;
}

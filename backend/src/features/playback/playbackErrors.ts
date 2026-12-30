import { AppError } from "@/core/error-handling";

export function videoNotReady(): AppError {
  return new AppError("conflict", "VIDEO_NOT_READY", "This video is still being prepared. Please try again soon.");
}

export function streamLinkExpired(): AppError {
  return new AppError("authorization", "STREAM_LINK_EXPIRED", "This link has expired. Reload the page to go on.");
}

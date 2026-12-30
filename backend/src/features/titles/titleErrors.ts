import { AppError } from "@/core/error-handling";

export function titleNeedsVideo(): AppError {
  return new AppError("conflict", "TITLE_NEEDS_VIDEO", "Add a video that has finished converting before publishing.");
}

export function imageNotAccepted(): AppError {
  return new AppError("validation", "IMAGE_NOT_ACCEPTED", "Use a JPG, PNG or WebP picture.");
}

export function subtitleNotAccepted(): AppError {
  return new AppError("validation", "SUBTITLE_NOT_ACCEPTED", "Use a WebVTT or SRT subtitle file.");
}

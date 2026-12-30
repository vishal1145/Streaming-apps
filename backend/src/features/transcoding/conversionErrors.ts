import { AppError } from "@/core/error-handling";

export function videoCouldNotBeRead(): AppError {
  return new AppError("validation", "VIDEO_NOT_READABLE", "This file could not be read as a video.");
}

export function videoTrackMissing(): AppError {
  return new AppError("validation", "VIDEO_TRACK_MISSING", "This file has no video in it.");
}

export function encodingStopped(quality: string, reason: string): AppError {
  return new AppError("internal", "ENCODING_STOPPED", `Making ${quality} stopped: ${reason}`);
}

export function encoderNotInstalled(program: string): AppError {
  return new AppError("unavailable", "ENCODER_NOT_INSTALLED", `${program} is not installed on the worker.`);
}

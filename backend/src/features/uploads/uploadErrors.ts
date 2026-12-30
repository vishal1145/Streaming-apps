import { AppError } from "@/core/error-handling";

export function diskAlmostFull(): AppError {
  return new AppError("unavailable", "DISK_ALMOST_FULL", "The disk is almost full. Remove old videos first.");
}

export function fileDoesNotMatch(): AppError {
  return new AppError("validation", "FILE_DOES_NOT_MATCH", "This file is not the one this upload was started for.");
}

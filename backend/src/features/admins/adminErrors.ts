import { AppError } from "@/core/error-handling";

export function cannotChangeYourself(): AppError {
  return new AppError("conflict", "CANNOT_CHANGE_YOURSELF", "Ask another super admin to change your own access.");
}

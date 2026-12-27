import { AppError } from "@/core/error-handling";

export function signInCodeNotValid(): AppError {
  return new AppError(
    "authentication",
    "AUTH_CODE_NOT_VALID",
    "That code is not valid or has expired. Ask for a new one.",
  );
}

export function accountBlocked(): AppError {
  return new AppError("authorization", "AUTH_ACCOUNT_BLOCKED", "This account has been blocked.");
}

export function googleSignInNotSetUp(): AppError {
  return new AppError("unavailable", "AUTH_GOOGLE_NOT_SET_UP", "Google sign-in is not available right now.");
}

export function googleSignInFailed(): AppError {
  return new AppError("authentication", "AUTH_GOOGLE_FAILED", "Google sign-in did not complete. Please try again.");
}

export function googleEmailNotVerified(): AppError {
  return new AppError(
    "authentication",
    "AUTH_GOOGLE_EMAIL_NOT_VERIFIED",
    "Google has not verified that email address yet. Verify it with Google, or sign in with a code.",
  );
}

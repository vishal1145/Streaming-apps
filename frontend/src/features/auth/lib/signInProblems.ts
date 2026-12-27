const _MESSAGE_BY_PROBLEM: Readonly<Record<string, string>> = {
  AUTH_GOOGLE_FAILED: "Google sign-in did not complete. Please try again.",
  AUTH_GOOGLE_EMAIL_NOT_VERIFIED: "Google has not verified that email address yet. Sign in with a code instead.",
  AUTH_GOOGLE_NOT_SET_UP: "Google sign-in is not available right now. Sign in with a code instead.",
  AUTH_ACCOUNT_BLOCKED: "This account has been blocked.",
};

const _UNKNOWN_PROBLEM = "Sign-in did not complete. Please try again.";

export function readSignInProblem(problemCode: string | undefined): string | undefined {
  if (problemCode === undefined || problemCode.length === 0) return undefined;
  return _MESSAGE_BY_PROBLEM[problemCode] ?? _UNKNOWN_PROBLEM;
}

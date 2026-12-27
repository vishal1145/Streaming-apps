const _FALLBACK_MESSAGE = "Something went wrong.";

export function readErrorMessage(error: unknown, fallback: string = _FALLBACK_MESSAGE): string {
  return error instanceof Error && error.message.length > 0 ? error.message : fallback;
}

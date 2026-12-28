import { reportError } from "./reportError";

const _SHUT_DOWN_WITHIN_MS = 10_000;
const _FAILURE_EXIT_CODE = 1;

export function stopOnUnexpectedFailure(shutDown: () => Promise<unknown>): void {
  async function reportThenStop(error: unknown): Promise<void> {
    reportError(error, "The process hit a failure that nothing else handled.");
    setTimeout(() => process.exit(_FAILURE_EXIT_CODE), _SHUT_DOWN_WITHIN_MS).unref();
    await shutDown().catch(() => undefined);
    process.exit(_FAILURE_EXIT_CODE);
  }

  process.on("uncaughtException", (error) => void reportThenStop(error));
  process.on("unhandledRejection", (reason) => void reportThenStop(reason));
}

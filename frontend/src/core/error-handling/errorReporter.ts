import { createRepeatGate } from "@/shared/lib/repeatGate";

const _DEDUP_WINDOW_MS = 30_000;
const _MAX_TRACKED_SIGNATURES = 200;
const _SIGNATURE_LENGTH = 200;

const _reportedRecently = createRepeatGate(_DEDUP_WINDOW_MS, _MAX_TRACKED_SIGNATURES);

function _signatureOf(error: unknown, componentName = ""): string {
  const message = error instanceof Error ? `${error.name}:${error.message}` : String(error);
  return `${componentName}|${message.slice(0, _SIGNATURE_LENGTH).replaceAll(/\d+/gu, "#")}`;
}

export const errorReporter = {
  capture(error: unknown, componentStack?: string | null, componentName?: string): void {
    if (_reportedRecently(_signatureOf(error, componentName))) return;
    console.error("[errorReporter]", componentName ?? "", error, componentStack ?? "");
  },
};

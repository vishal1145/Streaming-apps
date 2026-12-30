import { runQuietly } from "@/shared/lib/runQuietly";
import { writeStoredValue } from "@/shared/lib/safeStorage";
import type { SessionEndListener, SessionEndReason } from "./types/sessionEnd";

const _SESSION_ENDED_STORAGE_KEY = "kissa-admin:session-ended";
const _sessionEndListeners = new Set<SessionEndListener>();

let _alreadyEnded = false;

export function onSessionEnded(listener: SessionEndListener): () => void {
  _sessionEndListeners.add(listener);
  return function stopListening() {
    _sessionEndListeners.delete(listener);
  };
}

export function armSessionGuard(): void {
  _alreadyEnded = false;
}

function _announceEnd(reason: SessionEndReason): void {
  if (_alreadyEnded) return;
  _alreadyEnded = true;
  _sessionEndListeners.forEach((listener) => runQuietly(() => listener(reason)));
}

export function endSession(reason: SessionEndReason): void {
  if (_alreadyEnded) return;
  writeStoredValue(_SESSION_ENDED_STORAGE_KEY, `${reason}:${Date.now()}`);
  _announceEnd(reason);
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", function followOtherTabs({ key, newValue }) {
    if (key !== _SESSION_ENDED_STORAGE_KEY || !newValue) return;
    _announceEnd(newValue.startsWith("logout") ? "logout" : "expired");
  });
}

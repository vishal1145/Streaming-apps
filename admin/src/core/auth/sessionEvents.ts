import type { SessionEvent, SessionListener } from "./types/session";

const _CHANNEL_NAME = "kissa-admin-session";
const _listeners = new Set<SessionListener>();
let _channel: BroadcastChannel | null = null;

function _notify(event: SessionEvent): void {
  _listeners.forEach((listener) => listener(event));
}

function _isSessionEvent(value: unknown): value is SessionEvent {
  if (typeof value !== "object" || value === null) return false;
  const type = (value as Record<string, unknown>)["type"];
  return type === "started" || type === "ended";
}

function _openChannel(): BroadcastChannel | null {
  if (typeof BroadcastChannel === "undefined") return null;
  if (_channel) return _channel;
  _channel = new BroadcastChannel(_CHANNEL_NAME);
  _channel.onmessage = function receiveFromOtherTab(message: MessageEvent<unknown>) {
    if (_isSessionEvent(message.data)) _notify(message.data);
  };
  return _channel;
}

export function onSessionEvent(listener: SessionListener): () => void {
  _openChannel();
  _listeners.add(listener);
  return function stopListening() {
    _listeners.delete(listener);
  };
}

export function announceSessionEvent(event: SessionEvent): void {
  _openChannel()?.postMessage(event);
  _notify(event);
}

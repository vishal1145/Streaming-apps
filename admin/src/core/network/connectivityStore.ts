import { queryClient } from "@/core/query/queryClient";
import { pingBackend, probeConnectivity } from "./connectivityProbe";
import type { Connectivity, ConnectivityStatus } from "./types/connectivity";

export const ONLINE: Connectivity = { status: "online" };

const _SUSPICION_WINDOW_MS = 45_000;
const _SUSPICIONS_BEFORE_PROBE = 2;
const _RETRY_DELAYS_MS = [2000, 4000, 8000, 15_000];
const _LONGEST_RETRY_DELAY_MS = 30_000;
const _RETRY_JITTER = 0.2;
const _MAX_RECOVERY_REFETCH_DELAY_MS = 3000;

const _listeners = new Set<() => void>();
let _state: Connectivity = ONLINE;
let _suspicionTimes: number[] = [];
let _lastResponseAt = 0;
let _isProbing = false;
let _retryTimer: ReturnType<typeof setTimeout> | undefined;
let _retryCount = 0;

function _updateStatus(status: ConnectivityStatus): void {
  if (status === _state.status) return;
  _state = { status };
  _listeners.forEach((notifyListener) => notifyListener());
}

function _stopRetrying(): void {
  clearTimeout(_retryTimer);
  _retryCount = 0;
}

function _withJitter(delayMs: number): number {
  return Math.round(delayMs * (1 - _RETRY_JITTER + Math.random() * 2 * _RETRY_JITTER));
}

function _scheduleRetry(firstDelayMs?: number): void {
  clearTimeout(_retryTimer);
  const planned = firstDelayMs ?? _RETRY_DELAYS_MS[_retryCount] ?? _LONGEST_RETRY_DELAY_MS;
  _retryCount += 1;
  _retryTimer = setTimeout(() => void _retryWhileDown(), _withJitter(planned));
}

function _refetchAfterRecovery(): void {
  setTimeout(
    () => void queryClient.invalidateQueries({ type: "active" }),
    Math.random() * _MAX_RECOVERY_REFETCH_DELAY_MS,
  );
}

function _recover(): void {
  const wasDown = _state.status === "serverDown";
  _stopRetrying();
  _suspicionTimes = [];
  _updateStatus("online");
  if (wasDown) _refetchAfterRecovery();
}

function _enterServerDown(): void {
  _suspicionTimes = [];
  _updateStatus("serverDown");
  _scheduleRetry();
}

async function _retryWhileDown(): Promise<void> {
  const isAnswering = await pingBackend();
  if (_state.status !== "serverDown") return;
  if (isAnswering) _recover();
  else _scheduleRetry();
}

async function _confirmOutage(): Promise<void> {
  if (_isProbing) return;
  _isProbing = true;
  const startedAt = Date.now();
  const verdict = await probeConnectivity();
  _isProbing = false;
  if (_lastResponseAt > startedAt || _state.status !== "online") return;
  if (verdict === "serverDown") _enterServerDown();
  else _updateStatus(verdict);
}

function _onBrowserOnline(): void {
  if (_state.status === "offline") _updateStatus("online");
}

function _onBrowserOffline(): void {
  _stopRetrying();
  _updateStatus("offline");
}

function _startListening(): void {
  window.addEventListener("online", _onBrowserOnline);
  window.addEventListener("offline", _onBrowserOffline);
  if (!navigator.onLine) _updateStatus("offline");
}

function _stopListening(): void {
  window.removeEventListener("online", _onBrowserOnline);
  window.removeEventListener("offline", _onBrowserOffline);
}

export function subscribeToConnectivity(listener: () => void): () => void {
  if (_listeners.size === 0) _startListening();
  _listeners.add(listener);
  return function unsubscribe() {
    _listeners.delete(listener);
    if (_listeners.size === 0) _stopListening();
  };
}

export function readConnectivity(): Connectivity {
  return _state;
}

export function getStatus(): ConnectivityStatus {
  return _state.status;
}

export function reportServerResponded(): void {
  _lastResponseAt = Date.now();
  _suspicionTimes = [];
  if (_state.status !== "online") _recover();
}

export function reportSuspiciousFailure(): void {
  if (_state.status !== "online" || typeof window === "undefined") return;
  const now = Date.now();
  _suspicionTimes = [..._suspicionTimes.filter((time) => now - time < _SUSPICION_WINDOW_MS), now];
  if (_suspicionTimes.length >= _SUSPICIONS_BEFORE_PROBE) void _confirmOutage();
}

export function retryConnectionNow(): void {
  if (_state.status === "serverDown") _scheduleRetry(0);
}

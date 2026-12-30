import { environment } from "@/core/config/environment";
import type { ErrorReply } from "@/core/error-handling/types/error";
import type { ConnectivityStatus } from "./types/connectivity";

const _PROBE_TIMEOUT_MS = 4000;
const _INTERNET_PROBE_URL = "/api/connectivity";
const _BACKEND_PROBE_URL = `${environment.apiBaseUrl}/health`;
const _GATEWAY_STATUSES = new Set([502, 503, 504]);

export function isServerDownStatus(status: number, body: unknown): boolean {
  const wasWrittenByOurServer = (body as ErrorReply | null | undefined)?.error?.code !== undefined;
  return _GATEWAY_STATUSES.has(status) && !wasWrittenByOurServer;
}

async function _reply(url: string, method: "HEAD" | "GET"): Promise<Response | null> {
  try {
    return await fetch(url, { method, cache: "no-store", signal: AbortSignal.timeout(_PROBE_TIMEOUT_MS) });
  } catch {
    return null;
  }
}

async function _probeInternet(): Promise<boolean> {
  const response = await _reply(_INTERNET_PROBE_URL, "HEAD");
  return response?.ok ?? false;
}

export async function pingBackend(): Promise<boolean> {
  const response = await _reply(_BACKEND_PROBE_URL, "GET");
  return response?.ok ?? false;
}

export async function probeConnectivity(): Promise<ConnectivityStatus> {
  if (await pingBackend()) return "online";
  return (await _probeInternet()) ? "serverDown" : "offline";
}

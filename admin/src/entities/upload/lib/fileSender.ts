import * as tus from "tus-js-client";
import { environment } from "@/core/config/environment";
import type { FileForUpload } from "../types/upload";

const _FILES_ADDRESS = `${environment.apiBaseUrl}/admin/upload-files`;
const _CHUNK_BYTES = 52_428_800;
const _WAITS_BEFORE_RETRY_MS = [0, 1000, 3000, 5000, 10_000, 30_000];

const _senders = new Map<string, tus.Upload>();
const _sendingIds = new Set<string>();

function _sendCookies(request: tus.HttpRequest): void {
  const browserRequest: unknown = request.getUnderlyingObject();
  if (browserRequest instanceof XMLHttpRequest) browserRequest.withCredentials = true;
}

export function sendFile({ uploadId, file }: FileForUpload, hasStartedBefore = false): void {
  const sender = new tus.Upload(file, {
    endpoint: _FILES_ADDRESS,
    uploadUrl: hasStartedBefore ? `${_FILES_ADDRESS}/${uploadId}` : undefined,
    metadata: { uploadId },
    chunkSize: _CHUNK_BYTES,
    retryDelays: _WAITS_BEFORE_RETRY_MS,
    storeFingerprintForResuming: false,
    onBeforeRequest: _sendCookies,
    onError: () => _sendingIds.delete(uploadId),
    onSuccess() {
      _sendingIds.delete(uploadId);
      _senders.delete(uploadId);
    },
  });
  _senders.set(uploadId, sender);
  _sendingIds.add(uploadId);
  sender.start();
}

export function isSending(uploadId: string): boolean {
  return _sendingIds.has(uploadId);
}

export function hasFile(uploadId: string): boolean {
  return _senders.has(uploadId);
}

export async function pauseSending(uploadId: string): Promise<void> {
  _sendingIds.delete(uploadId);
  await _senders.get(uploadId)?.abort();
}

export function resumeSending(uploadId: string): void {
  _sendingIds.add(uploadId);
  _senders.get(uploadId)?.start();
}

export async function stopSending(uploadId: string): Promise<void> {
  await pauseSending(uploadId);
  _senders.delete(uploadId);
}

window.addEventListener("beforeunload", function warnBeforeLeaving(event) {
  if (_sendingIds.size > 0) event.preventDefault();
});

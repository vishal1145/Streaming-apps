import type { AxiosInstance } from "axios";
import { announceSessionEvent } from "@/core/auth/sessionEvents";
import { useSessionStore } from "@/core/auth/sessionStore";
import type { AppError } from "@/core/error/AppError";
import { normalizeError } from "@/core/error/normalizeError";

function _endSessionIfExpired(error: AppError): void {
  const isSignedIn = useSessionStore.getState().status === "signedIn";
  if (error.kind === "authentication" && isSignedIn) announceSessionEvent({ type: "ended", reason: "expired" });
}

export function registerHttpInterceptors(client: AxiosInstance): void {
  client.interceptors.response.use(
    (response) => response,
    (failure: unknown) => {
      const error = normalizeError(failure);
      _endSessionIfExpired(error);
      return Promise.reject(error);
    },
  );
}

import axios from "axios";
import type { AxiosError, AxiosInstance } from "axios";
import { endSession } from "@/core/auth/sessionEnded";
import { toAppError } from "@/core/error-handling/toAppError";
import { isServerDownStatus, reportServerResponded, reportSuspiciousFailure } from "@/core/network";
import { isPublicEndpoint } from "./publicEndpoints";

const _SESSION_EXPIRED_STATUS = 401;

function _noteServerReach(failure: AxiosError): void {
  if (axios.isCancel(failure)) return;
  const status = failure.response?.status;
  if (status === undefined || isServerDownStatus(status, failure.response?.data)) reportSuspiciousFailure();
  else reportServerResponded();
}

export function registerHttpInterceptors(client: AxiosInstance): void {
  client.interceptors.response.use(
    (response) => {
      reportServerResponded();
      return response;
    },
    (failure: AxiosError) => {
      _noteServerReach(failure);
      const sessionExpired = failure.response?.status === _SESSION_EXPIRED_STATUS;
      if (sessionExpired && !isPublicEndpoint(failure.config?.url)) endSession("expired");
      return Promise.reject(toAppError(failure));
    },
  );
}

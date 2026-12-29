import type { AxiosInstance } from "axios";
import { toAppError } from "@/core/error-handling/toAppError";

export function registerHttpInterceptors(client: AxiosInstance): void {
  client.interceptors.response.use(
    (response) => response,
    (failure: unknown) => Promise.reject(toAppError(failure)),
  );
}

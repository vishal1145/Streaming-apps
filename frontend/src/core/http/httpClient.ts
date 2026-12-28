import { PUBLIC_ENV } from "@/core/config/publicEnv";
import { ApiError } from "@/core/error-handling/ApiError";
import type { RequestOptions } from "./types/request";

const _JSON_HEADERS = { "Content-Type": "application/json" };

async function _readBody(reply: Response): Promise<unknown> {
  const text = await reply.text();
  if (text.length === 0) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

async function _send(method: string, path: string, options: RequestOptions = {}): Promise<unknown> {
  const hasBody = options.body !== undefined;
  const reply = await fetch(`${PUBLIC_ENV.NEXT_PUBLIC_API_URL}${path}`, {
    method,
    credentials: "include",
    headers: hasBody ? _JSON_HEADERS : undefined,
    body: hasBody ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  });

  if (!reply.ok) throw new ApiError(reply.status, await reply.text());
  return _readBody(reply);
}

export const httpClient = {
  get(path: string, options?: RequestOptions) {
    return _send("GET", path, options);
  },
  post(path: string, options?: RequestOptions) {
    return _send("POST", path, options);
  },
  put(path: string, options?: RequestOptions) {
    return _send("PUT", path, options);
  },
  patch(path: string, options?: RequestOptions) {
    return _send("PATCH", path, options);
  },
  delete(path: string, options?: RequestOptions) {
    return _send("DELETE", path, options);
  },
};

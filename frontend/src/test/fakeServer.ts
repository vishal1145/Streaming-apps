import { AxiosError } from "axios";
import type { AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { httpClient } from "@/core/http";

type FakeReply = Readonly<{ status: number; data: unknown }>;

export const requestMock = jest.fn<Promise<FakeReply>, [InternalAxiosRequestConfig]>();

httpClient.defaults.adapter = async function answerFromTheTest(config) {
  const { status, data } = await requestMock(config);
  const response: AxiosResponse = { status, data, statusText: "", headers: {}, config };
  if (status >= 400) throw new AxiosError("Refused by the test", undefined, config, undefined, response);
  return response;
};

export function replyWith(status: number, data: unknown = ""): FakeReply {
  return { status, data };
}

export function answerRequests(replyByPath: Readonly<Record<string, FakeReply>>): void {
  requestMock.mockReset();
  requestMock.mockImplementation(async ({ url = "" }) => replyByPath[url] ?? replyWith(500));
}

export function leaveRequestsUnanswered(): void {
  requestMock.mockReset();
  requestMock.mockImplementation(() => new Promise(() => undefined));
}

export function requestsTo(path: string): InternalAxiosRequestConfig[] {
  return requestMock.mock.calls.map(([request]) => request).filter(({ url }) => url === path);
}

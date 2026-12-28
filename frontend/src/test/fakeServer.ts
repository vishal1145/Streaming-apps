export const fetchMock = jest.fn();

export function replyWith(status: number, body?: unknown) {
  const text = body === undefined ? "" : JSON.stringify(body);
  return { ok: status < 400, status, text: () => Promise.resolve(text) };
}

export function answerRequests(replyByPath: Readonly<Record<string, ReturnType<typeof replyWith>>>): void {
  fetchMock.mockReset();
  fetchMock.mockImplementation((address: string) =>
    Promise.resolve(replyByPath[new URL(address).pathname] ?? replyWith(500)),
  );
  global.fetch = fetchMock;
}

export function leaveRequestsUnanswered(): void {
  fetchMock.mockReset();
  fetchMock.mockImplementation(() => new Promise(() => undefined));
  global.fetch = fetchMock;
}

export function requestsTo(path: string): RequestInit[] {
  return fetchMock.mock.calls
    .filter(([address]) => new URL(String(address)).pathname === path)
    .map(([, request]) => request as RequestInit);
}

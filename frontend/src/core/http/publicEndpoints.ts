const _PUBLIC_ENDPOINTS = new Set([
  "/auth/options",
  "/auth/session",
  "/auth/email/request-code",
  "/auth/email/verify-code",
]);

function _pathOf(url = ""): string {
  return url.split("?")[0] ?? "";
}

export function isPublicEndpoint(url: string | undefined): boolean {
  return _PUBLIC_ENDPOINTS.has(_pathOf(url));
}

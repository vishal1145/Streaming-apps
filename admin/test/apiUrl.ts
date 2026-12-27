const TEST_API_URL = "http://localhost:4000";

export function apiUrl(path: string): string {
  return `${TEST_API_URL}${path}`;
}

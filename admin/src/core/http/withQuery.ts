import type { QueryValues } from "./types/request";

export function withQuery(path: string, query: QueryValues): string {
  const search = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") search.set(name, String(value));
  }
  const queryText = search.toString();
  return queryText.length > 0 ? `${path}?${queryText}` : path;
}

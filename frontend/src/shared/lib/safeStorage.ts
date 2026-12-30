import { runQuietly } from "./runQuietly";

export function readStoredValue(key: string): string | null {
  return runQuietly(() => window.localStorage.getItem(key)) ?? null;
}

export function writeStoredValue(key: string, value: string): void {
  runQuietly(() => window.localStorage.setItem(key, value));
}

export function removeStoredValue(key: string): void {
  runQuietly(() => window.localStorage.removeItem(key));
}

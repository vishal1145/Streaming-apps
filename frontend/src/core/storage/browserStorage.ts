function _storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function readStored(key: string): string | null {
  try {
    return _storage()?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

export function writeStored(key: string, value: string): void {
  try {
    _storage()?.setItem(key, value);
  } catch {
    return;
  }
}

export function removeStored(key: string): void {
  try {
    _storage()?.removeItem(key);
  } catch {
    return;
  }
}

export function createRepeatGate(windowMs: number, maxSignatures: number) {
  const lastSeenAt = new Map<string, number>();

  return function wasSeenRecently(signature: string, now = Date.now()): boolean {
    const previous = lastSeenAt.get(signature);
    if (previous !== undefined && now - previous < windowMs) return true;
    lastSeenAt.delete(signature);
    if (lastSeenAt.size >= maxSignatures) {
      const oldest = lastSeenAt.keys().next().value;
      if (oldest !== undefined) lastSeenAt.delete(oldest);
    }
    lastSeenAt.set(signature, now);
    return false;
  };
}

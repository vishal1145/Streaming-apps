const _STEP_BY_KEY: Readonly<Record<string, number>> = { arrowleft: -10, arrowright: 10 };

export function arrowStep(key: string): number | null {
  return _STEP_BY_KEY[key] ?? null;
}

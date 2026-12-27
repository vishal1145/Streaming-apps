import { useEffect, useState } from "react";

export function useDebouncedValue<Value>(value: Value, delayMs: number): Value {
  const [settledValue, setSettledValue] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setSettledValue(value), delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return settledValue;
}

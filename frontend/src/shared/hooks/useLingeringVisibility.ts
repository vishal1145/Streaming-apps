import { useEffect, useState } from "react";

export function useLingeringVisibility(isActive: boolean, lingerMs: number): boolean {
  const [isLingering, setIsLingering] = useState(false);

  useEffect(() => {
    if (!isActive) return undefined;
    return function lingerAfterwards() {
      setIsLingering(true);
      setTimeout(() => setIsLingering(false), lingerMs);
    };
  }, [isActive, lingerMs]);

  return isActive || isLingering;
}

import type { CanProps } from "./types/access";
import { useCapability } from "./useCapability";

export function Can({ capability, children, fallback = null }: CanProps) {
  const isAllowed = useCapability(capability);
  return <>{isAllowed ? children : fallback}</>;
}

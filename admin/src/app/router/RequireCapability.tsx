import { Navigate } from "react-router";
import { useCapability } from "@/core/rbac";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import type { RequireCapabilityProps } from "../types/props";

export function RequireCapability({ capability, children }: RequireCapabilityProps) {
  const isAllowed = useCapability(capability);

  if (!isAllowed) return <Navigate to={APP_ROUTES.dashboard} replace />;
  return <>{children}</>;
}

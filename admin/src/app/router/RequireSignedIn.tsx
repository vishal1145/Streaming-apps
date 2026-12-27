import { Navigate } from "react-router";
import { useSessionStore } from "@/core/auth";
import { grantsAdminAccess } from "@/core/rbac";
import { AppShellSkeleton } from "@/shared/components/feedback/AppShellSkeleton";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import type { RequireSignedInProps } from "../types/props";

export function RequireSignedIn({ children }: RequireSignedInProps) {
  const status = useSessionStore((session) => session.status);
  const user = useSessionStore((session) => session.user);

  if (status === "unknown") return <AppShellSkeleton />;
  if (!user || !grantsAdminAccess(user.role)) return <Navigate to={APP_ROUTES.signIn} replace />;
  return <>{children}</>;
}

import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router";
import { Skeleton } from "@/shared/components/feedback/Skeleton";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

const _DashboardPage = lazy(async function loadDashboardPage() {
  const page = await import("./pages/DashboardPage");
  return { default: page.DashboardPage };
});

export const DASHBOARD_ROUTES: RouteObject[] = [
  {
    path: APP_ROUTES.dashboard,
    element: (
      <Suspense fallback={<Skeleton className="h-40" />}>
        <_DashboardPage />
      </Suspense>
    ),
  },
];

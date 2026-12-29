import { Outlet } from "react-router";
import type { RouteObject } from "react-router";
import type { AdminModule } from "@/core/navigation";
import { AppShellSkeleton } from "@/shared/components/feedback/AppShellSkeleton";
import { ADMIN_MODULES, PUBLIC_MODULES } from "../adminModules";
import { StudioShell } from "../shell/StudioShell";
import { NotFoundPage } from "./NotFoundPage";
import { RequireCapability } from "./RequireCapability";
import { RequireSignedIn } from "./RequireSignedIn";

function _guardedRoutesOf({ capability, routes }: AdminModule): RouteObject {
  if (capability === undefined) return { children: [...routes] };
  return {
    element: (
      <RequireCapability capability={capability}>
        <Outlet />
      </RequireCapability>
    ),
    children: [...routes],
  };
}

export const ROUTE_TREE: RouteObject[] = [
  {
    hydrateFallbackElement: <AppShellSkeleton />,
    children: [
      ...PUBLIC_MODULES.flatMap((publicModule) => publicModule.routes),
      {
        element: (
          <RequireSignedIn>
            <StudioShell />
          </RequireSignedIn>
        ),
        children: ADMIN_MODULES.map(_guardedRoutesOf),
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

import type { RouteObject } from "react-router";
import type { AdminModule } from "@/core/navigation";
import { AdminShell } from "@/layouts/AdminShell";
import { ADMIN_MODULES, PUBLIC_MODULES } from "../adminModules";
import { NotFoundPage } from "./NotFoundPage";
import { RequireCapability } from "./RequireCapability";
import { RequireSignedIn } from "./RequireSignedIn";

function _routesOf(adminModule: AdminModule): RouteObject[] {
  const capability = adminModule.capability;
  if (capability === undefined) return [...adminModule.routes];
  return adminModule.routes.map((route) => ({
    ...route,
    element: <RequireCapability capability={capability}>{route.element}</RequireCapability>,
  }));
}

export const ROUTE_TREE: RouteObject[] = [
  ...PUBLIC_MODULES.flatMap((publicModule) => publicModule.routes),
  {
    element: (
      <RequireSignedIn>
        <AdminShell adminModules={ADMIN_MODULES} />
      </RequireSignedIn>
    ),
    children: ADMIN_MODULES.flatMap(_routesOf),
  },
  { path: "*", element: <NotFoundPage /> },
];
